# Deployment Preparation

The repository is prepared for separate frontend and backend deployments but has not been deployed.

## Frontend

- Deploy the Next.js frontend from the monorepo with Node.js 24 and pnpm 10.17.1. The workspace and lockfile are at the repository root; `frontend/` contains the Next.js app.
- Install dependencies from the repository root with `pnpm install --frozen-lockfile`, then build with `pnpm build`. The application output is in `frontend/.next`.
- Set `NEXT_PUBLIC_API_BASE_URL` **before building** to the public HTTPS API base ending in `/api/v1`, for example `https://api.example.com/api/v1`. Do not use `localhost` or `127.0.0.1` in the published site: those addresses point to each visitor's own device.
- Redeploy or rebuild the frontend whenever `NEXT_PUBLIC_API_BASE_URL` changes. Do not put private keys in `NEXT_PUBLIC_` variables.
- The site, project demos and portfolio-based quick answers can be viewed without a backend. The message form can use Web3Forms directly when configured; project search, AI model responses and configured AI demonstrations require a reachable backend and the appropriate services.
- For the free Web3Forms option, set `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` to the form identifier before building and leave `NEXT_PUBLIC_API_BASE_URL` unset. The form identifier is visible in the browser. If both variables are set, the contact form uses the backend instead. Web3Forms processes visitor submissions and its free plan has usage limits.

## Backend

- Install `backend/requirements.lock` in Python 3.12 and start the application from `backend/`: `cd backend && python -m uvicorn app.main:app --host 0.0.0.0 --port "$PORT"`.
- Include the repository's `knowledge_base/` directory alongside `backend/` in the deployed filesystem. The assistant reads these files on the backend; deploying the backend directory by itself omits that information.
- Set `ENVIRONMENT=production` and exact production `CORS_ORIGINS` to the public frontend origin, for example `https://portfolio.example.com` (no path or trailing slash). Use a comma-separated list if multiple frontend origins are needed.
- Set `GMAIL_ADDRESS` and `GMAIL_APP_PASSWORD` in the backend host's secret manager to enable contact email. Optionally set `CONTACT_RECIPIENT_EMAIL`; otherwise the portfolio owner's configured email receives the message. The host must permit outbound TLS to `smtp.gmail.com:465`. Gmail acceptance is not a guarantee of inbox delivery.
- `DATABASE_URL` is optional for contact email. When configured with verified TLS, the backend attempts to store a copy after Gmail accepts a message; database failures are logged but do not trigger a duplicate email retry. Configure model settings in the host's secret manager for AI features.
- The built-in contact rate limit is per process. Use shared rate limiting at the edge for production deployments with multiple workers or instances.
- Configure `/api/v1/health` as the health check.

## Before sharing

- Open the published HTTPS URL on an iPhone, an Android phone and a laptop. Check both themes, navigation, résumé preview, project demos and touch controls.
- Submit a contact message from an address you control. Confirm that it reaches the inbox and that Reply-To works; also check database storage if using the backend with a database. If the backend is configured, check project search. Verify that any model-backed features are configured before presenting them as available.
- If a service is unavailable, check its environment values and the browser's network errors. Mobile devices must be able to reach the public HTTPS API URL.

No cloud credentials, database instance, domain, or deployment target was supplied, so production verification and rollback instructions remain pending deployment selection.
