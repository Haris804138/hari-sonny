// Same-origin server proxy to the Java (Spring Boot) backend.
//
// The browser calls "/api-proxy/<backend path>" (see CLIENT_PROXY_PREFIX in
// lib/api.ts) and this handler replays the call to API_BASE_URL from the Node
// process, then hands the backend's own response straight back.
//
// Why a route handler instead of the `rewrites()` rule this replaces: a rewrite
// forwards the incoming request headers verbatim, `Origin` included. The backend
// only allow-lists its own deployed origins, and Spring's CORS processor answers
// any request carrying an unknown `Origin` with `403 Invalid CORS request`
// *before* the controller runs — so `POST /api-proxy/api/auth/login` from
// localhost:3000 never reached the login endpoint. Rebuilding the request here
// means the server-to-server hop carries no `Origin` at all, which is what CORS
// requires of a non-browser client: nothing on the backend is loosened, and the
// browser hop stays same-origin so CORS never enters into it.

import type { NextRequest } from "next/server";
import { API_BASE_URL } from "@/lib/api";

// Every call is a live pass-through, so nothing here may be prerendered.
export const dynamic = "force-dynamic";

const PROXY_PREFIX = "/api-proxy";

// Sits above the 20s client-side abort in lib/api.ts, so the browser reports the
// timeout first and this only catches a genuinely wedged upstream connection.
const UPSTREAM_TIMEOUT_MS = 25000;

// Allow-lists, not deny-lists: anything unnamed is dropped. That is what keeps
// `Origin` off the upstream request, along with `Referer`, `Cookie`, `Host` and
// the `Sec-Fetch-*` family. A deny-list would quietly start leaking every new
// header browsers learn to send.
const FORWARDED_REQUEST_HEADERS = [
  "authorization",
  "content-type",
  "accept",
  "accept-language",
];

// `content-encoding` / `content-length` are deliberately absent: fetch has
// already decoded the payload, so the upstream values would describe bytes this
// response no longer carries.
const FORWARDED_RESPONSE_HEADERS = ["content-type", "content-disposition"];

const BACKEND = new URL(API_BASE_URL);

// Mirrors the backend's ApiResponseDto envelope so apiFetch surfaces `message`
// the same way it does for a real backend error.
function proxyError(status: number, message: string) {
  return Response.json({ success: false, statusCode: status, message }, { status });
}

// Maps "/api-proxy/api/admin/orders?page=1" onto the backend URL. The path is
// read straight off nextUrl rather than from the matched `[...path]` segments so
// that percent-encoding survives the hop unchanged (order ids, e-mail path
// variables) instead of being decoded and re-encoded.
function upstreamUrl(request: NextRequest): URL | null {
  const { pathname, search } = request.nextUrl;
  if (pathname !== PROXY_PREFIX && !pathname.startsWith(`${PROXY_PREFIX}/`)) {
    return null;
  }

  const suffix = pathname.slice(PROXY_PREFIX.length) || "/";
  // "//example.com/x" parses as a protocol-relative URL. Assigning `pathname`
  // below cannot actually retarget the request, but reject it up front so the
  // guarantee does not rest on a subtlety of the URL parser.
  if (suffix.startsWith("//")) return null;

  const target = new URL(BACKEND);
  target.pathname = suffix;
  target.search = search;

  // Invariant check: only ever talk to the configured backend.
  return target.origin === BACKEND.origin ? target : null;
}

async function proxy(request: NextRequest): Promise<Response> {
  const target = upstreamUrl(request);
  if (!target) {
    return proxyError(400, "Invalid proxy path.");
  }

  const headers = new Headers();
  for (const name of FORWARDED_REQUEST_HEADERS) {
    const value = request.headers.get(name);
    if (value) headers.set(name, value);
  }

  const method = request.method;
  const body =
    method === "GET" || method === "HEAD"
      ? undefined
      : await request.arrayBuffer();

  let upstream: Response;
  try {
    upstream = await fetch(target, {
      method,
      headers,
      body,
      // The JSON API is not expected to redirect; surface a 3xx as-is rather
      // than following it and re-sending the caller's credentials elsewhere.
      redirect: "manual",
      cache: "no-store",
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    });
  } catch (error) {
    const timedOut = error instanceof Error && error.name === "TimeoutError";
    return timedOut
      ? proxyError(504, "The server took too long to respond. Please try again.")
      : proxyError(502, "Can't reach the server right now. Please try again in a moment.");
  }

  const responseHeaders = new Headers();
  for (const name of FORWARDED_RESPONSE_HEADERS) {
    const value = upstream.headers.get(name);
    if (value) responseHeaders.set(name, value);
  }

  // 204/205/304 must not carry a payload, and a HEAD response has none.
  const bodyless =
    method === "HEAD" ||
    upstream.status === 204 ||
    upstream.status === 205 ||
    upstream.status === 304;

  return new Response(bodyless ? null : await upstream.arrayBuffer(), {
    status: upstream.status,
    statusText: upstream.statusText,
    headers: responseHeaders,
  });
}

export const GET = proxy;
export const POST = proxy;
export const PUT = proxy;
export const PATCH = proxy;
export const DELETE = proxy;
export const HEAD = proxy;
