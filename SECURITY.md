# Security notes for Tensor Ukraine website

The current website is a static front-end. There is no server-side API, database, admin panel, payment processing or credential storage in this build.

Implemented in this static version:

- No user data is stored on the website. The consultation form only composes a Telegram message.
- A per-form `idempotencyKey` is generated client-side and included in the Telegram message to help identify duplicate requests.
- Local submit throttling prevents repeated form submissions within 10 seconds in the same browser.
- External links use `rel="noopener"`.
- User-entered text rendered by JavaScript is escaped before insertion into HTML.

Recommended for a future production backend/API:

1. Use server-side rate limiting by IP, user-agent and route, for example 5 order attempts per minute and a stricter burst limit.
2. Require an `Idempotency-Key` header for order creation and store request hashes for at least 24 hours.
3. Add CSRF protection if authenticated forms or cookies are introduced.
4. Validate and sanitize all form fields on the server; never trust client-side validation only.
5. Add bot protection for public forms if spam appears.
6. Use HTTPS only and add security headers: `Content-Security-Policy`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`.
7. Keep Telegram bot tokens, payment keys and API credentials only in server environment variables.
