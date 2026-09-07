# Backend CORS problems (for the API team)

Measured against `http://3.218.7.19:8080` on **2026-09-02**. The dashboard is
unblocked (see "Frontend status" below) — this is the backend-side work that
would let a browser talk to the API directly.

## Symptom 1 — the CORS allow-list does not include the dashboard origin

Any request that arrives carrying an unknown `Origin` is refused by Spring's
`DefaultCorsProcessor` with `403 Invalid CORS request` **before the controller
runs**, so even the public login route never executes:

```bash
# No Origin → the request is processed (401 = credentials were actually checked)
curl -i -X POST http://3.218.7.19:8080/api/auth/login \
  -H 'Content-Type: application/json' \
  --data '{"email":"nobody@example.invalid","password":"wrong"}'
# => 401 {"success":false,"statusCode":401,"message":"...Invalid credentials"}

# With Origin → rejected before the login endpoint is reached
curl -i -X POST http://3.218.7.19:8080/api/auth/login \
  -H 'Content-Type: application/json' -H 'Origin: http://localhost:3000' \
  --data '{"email":"nobody@example.invalid","password":"wrong"}'
# => 403 Invalid CORS request        <-- this is what the browser saw
```

`http://localhost:3000` therefore is **not** in the allowed-origin list today
(an earlier revision of this note assumed it was).

## Symptom 2 — preflights are rejected on secured routes

```bash
curl -i -X OPTIONS http://3.218.7.19:8080/api/auth/login \
  -H 'Origin: http://localhost:3000' -H 'Access-Control-Request-Method: POST'
# => 403 Invalid CORS request   (symptom 1 again)

curl -i -X OPTIONS http://3.218.7.19:8080/api/admin/orders \
  -H 'Origin: http://localhost:3000' -H 'Access-Control-Request-Method: GET'
# => 401  — Spring Security authenticates the preflight, which never carries
#           credentials, so the browser blocks the real request
```

A correct preflight must return 200/204 with the `Access-Control-Allow-*`
headers and no authentication requirement.

## Fix (Spring)

1. Add the dashboard origins to `CorsConfigurationSource` (`http://localhost:3000`
   plus the deployed admin origin), with methods `GET,POST,PUT,PATCH,DELETE,OPTIONS`
   and allowed headers including **`Authorization`** and `Content-Type` (the
   preflight currently echoes only `content-type`).
2. Let preflights through the security chain:

```java
http
    .cors(Customizer.withDefaults())   // ensure the CorsFilter runs first
    .authorizeHttpRequests(auth -> auth
        .requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()
        // ... existing rules ...
        .anyRequest().authenticated()
    );
```

## Frontend status (no backend dependency to unblock)

Browser calls go through a same-origin proxy route,
`app/api-proxy/[...path]/route.ts`, which re-issues each request from the Node
process with an allow-list of headers (`Authorization`, `Content-Type`, `Accept`,
`Accept-Language`) and **no `Origin`** — the shape CORS expects of a non-browser
client. That is why the proxy is a route handler and not a `next.config.ts`
rewrite: a rewrite replays the incoming headers verbatim, `Origin` included, so
it hit symptom 1 as well.

Nothing is disabled or loosened on either side: the browser hop is same-origin,
and the server hop is simply not a CORS request. Once the backend fix ships the
proxy can stay (it also avoids http/https mixed-content blocking) or be removed
by having `buildUrl()` in `lib/api.ts` target `API_BASE_URL` directly in the
browser.
