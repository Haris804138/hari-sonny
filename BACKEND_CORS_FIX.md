# Backend CORS preflight fix (for the API team)

## Symptom
The admin dashboard (localhost:3000) reports **"Failed to fetch"** on every
authenticated call. It is *not* a connectivity problem — the backend at
`http://3.218.7.19:8080` is up and returns 200.

## Root cause
The browser sends an anonymous `OPTIONS` **CORS preflight** before any request
that carries an `Authorization: Bearer` header. Preflights never include
credentials. Spring Security is intercepting these preflights on secured routes
and rejecting them with **401** *before* CORS headers are applied, so the browser
blocks the real request.

Reproduce:

```bash
# Public route → preflight OK
curl -i -X OPTIONS http://3.218.7.19:8080/api/auth/login \
  -H "Origin: http://localhost:3000" \
  -H "Access-Control-Request-Method: POST"        # => 200

# Secured route → preflight rejected
curl -i -X OPTIONS http://3.218.7.19:8080/api/admin/orders \
  -H "Origin: http://localhost:3000" \
  -H "Access-Control-Request-Method: GET"         # => 401  <-- the bug
```

A correct preflight must return **200/204** with the `Access-Control-Allow-*`
headers and **no** authentication requirement.

## Fix (Spring Security)
Register CORS on the security chain and permit all preflights:

```java
http
    .cors(Customizer.withDefaults())   // ensure the CorsFilter runs first
    .authorizeHttpRequests(auth -> auth
        // Let CORS preflight through without authentication:
        .requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()
        // ... existing rules ...
        .anyRequest().authenticated()
    );
```

Keep the existing `CorsConfigurationSource` (allowed origin
`http://localhost:3000`, methods `GET,POST,PUT,DELETE,PATCH,OPTIONS`, allowed
headers including `Authorization` and `Content-Type`, `allowCredentials=true`).
Note: the current preflight only echoes `content-type` in
`Access-Control-Allow-Headers` — make sure `Authorization` is included too.

## Frontend status (no backend dependency to unblock)
The dashboard already works around this by routing browser requests through a
**same-origin Next.js rewrite proxy** (`/api-proxy/*` → backend, see
`next.config.ts` and `lib/api.ts`). Server-to-server calls have no CORS
preflight, so the dashboard loads today. Once the backend fix above ships, the
proxy can stay (it also avoids http/https mixed-content issues) or be removed by
pointing `lib/api.ts` back at `API_BASE_URL` directly in the browser.
