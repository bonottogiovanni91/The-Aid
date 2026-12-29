# Project memory

## Product intent & audience

- Project is "THE AID", a marketplace connecting families with care/cleaning professionals.
- Three service categories: babysitter, caregiver, and cleaning services (pulizie).
- Two distinct user types with separate dashboards: families (clients) and professionals (providers).
- Pages rebuilt from original specs: home, search with filters, professional detail profile with booking, appointments calendar, and per-role dashboards.
- Original project used an external service for login/registration; now replaced with native auth pages backed by the project database.
- Database is Supabase, pre-seeded with 12 sample professionals.

## Brand personality & voice

- No explicit brand voice established yet.

## Visual design & UX direction

- No explicit design direction stated; standard web app layout with navbar and multi-page structure is in place.

## Decisions, constraints & rationale

- Vite + React framework.
- Environment variables must use the `VITE_` prefix to reach the client; Supabase keys follow this convention (values stored in `.env`, never in code).
- Vite project root is `client/`; the `.env` file location was corrected so Vite resolves env vars from the right directory — a previous blank-page crash was caused by env vars not reaching the app.
- Auth is implemented natively (login/registration pages) instead of relying on the original external auth service.
- Typecheck and build are kept passing as a quality gate.

## Open questions & assumptions

- Actual visual branding (colors, typography) not yet defined.
- Exact scope of booking/calendar/dashboard features beyond what exists may still need clarification.