# Architecture

## Goal

Render a list of trending companies with search and locale support, while keeping the code readable and modular.

## High-level structure

- `app/`: UI layer (layout, page, loading/error boundaries, components).
- `lib/companies/`: domain/data utilities (types, repository, query/schema parsing).
- `lib/i18n/`: locale and dictionary utilities.
- `pages/api/companies.ts`: API boundary for companies endpoint.
- `middleware.ts`: request-time locale resolution and propagation.

## Request flow

1. Middleware resolves locale from query/cookie/headers.
2. Middleware sets `x-locale` request header and optional locale cookie.
3. App Router page resolves dictionary and fetches company data.
4. UI renders header, search form, locale control, and company list.

## Design principles

- Keep domain/data concerns in `lib`.
- Keep components focused on rendering and interaction.
- Validate API query/response at boundaries.
- Prefer explicit typed interfaces over implicit object shapes.
