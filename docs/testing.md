# Testing

## Test layers

- Unit tests (Vitest): utilities and rendering behavior.
- API tests (Vitest): endpoint behavior and status handling.
- E2E tests (Playwright): user flows in a browser.

## Scope by layer

1. Unit/API:
   - Query parsing and validation.
   - Locale resolution logic.
   - Company list item/list rendering behavior.
   - API success/error paths.
2. E2E:
   - Home rendering.
   - Search flow.
   - Locale switching.
   - Empty/error state behavior.

## Reliability guidance

- Keep e2e assertions focused on user-visible outcomes.
- Avoid coupling e2e to brittle implementation details when possible.
- Prefer detailed permutation coverage in unit tests over heavy e2e expansion.
