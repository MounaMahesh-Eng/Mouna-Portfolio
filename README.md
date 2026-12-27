# MOUNA.AI — Portfolio

A personal portfolio for **Mouna Mahesh**, an aspiring software developer and AI/ML enthusiast. It presents her background, skills and projects, provides a résumé and contact form, and includes a portfolio assistant and interactive project demos.

## Features

- Responsive layouts for phones, tablets and laptops, with light and dark themes.
- About, skills, education, projects, AI Lab, research and contact sections.
- Résumé preview and download, project case studies, and interactive portrait.
- Two illustrative demos: an automotive showcase and a streaming interface. These are new fictional demos inspired by the BMW and Netflix projects; they are not the original projects or affiliated with either company.
- A portfolio assistant with local rule-based quick answers. A configured AI provider enables model-generated answers based on the portfolio knowledge files.
- A contact form that can deliver notifications through Web3Forms or the optional Gmail backend. The visitor's email is used as the reply-to address.
- Project search with a keyword fallback and an optional semantic search path using PostgreSQL and pgvector.
- AI Lab interfaces and API contracts for sentiment analysis, gesture recognition and image classification. **Model runtimes are not included**: these endpoints return an unavailable response until real inference implementations are added.

## Architecture

```mermaid
flowchart LR
    Visitor["Visitor's browser"] --> Web["Next.js frontend"]
    Web -->|"Optional contact notification"| Forms["Web3Forms"]
    Web -->|"Contact, search, AI and ML requests"| API["FastAPI backend"]
    API -->|"Contact notification"| Gmail["Gmail SMTP"]
    API -->|"Optional: contact records and vectors"| DB[("PostgreSQL + pgvector")]
    API -->|"Optional: assistant and embeddings"| Model["OpenAI-compatible provider"]
    API --> Knowledge["Portfolio knowledge files"]
```

The site and demos can be viewed without the backend. The assistant falls back to local quick answers when the AI service is unavailable. Web3Forms can handle contact submissions without the backend; API search and model-backed functionality require a running, correctly configured backend.

### Technology

| Layer | Technology |
| --- | --- |
| Frontend | Next.js 16, React 19, TypeScript, CSS, Tailwind CSS |
| Visuals | Three.js, React Three Fiber, Drei, Lucide icons |
| Backend | Python 3.12, FastAPI, Pydantic, Uvicorn |
| Optional services | Web3Forms, Gmail SMTP, PostgreSQL with pgvector, OpenAI-compatible API |
| Development tools | pnpm, ESLint, Vitest, Playwright, pytest |

### Project structure

```text
.
├── frontend/
│   ├── public/                 # Portfolio image and résumé served by the site
│   ├── src/app/                # Pages, layouts, styling and demo routes
│   ├── src/components/         # Navigation, assistant, contact form and more
│   ├── src/data/               # Frontend portfolio content
│   └── e2e/                    # Browser tests
├── backend/
│   ├── app/api/                # API routes
│   ├── app/core/               # Configuration and rate limiting
│   ├── app/data/               # Backend portfolio data
│   ├── app/rag/                # Assistant retrieval and provider integration
│   ├── app/services/           # Email and project search
│   ├── database/               # Database schema and seed data
│   └── tests/                  # Backend tests
├── knowledge_base/             # Documents used by the assistant
├── docs/                       # API, database and deployment guides
├── package.json                # Root development commands
└── pnpm-lock.yaml              # Frontend dependency lockfile
```

`portfolio-files/` can be used locally for source uploads and is excluded from Git. The portfolio uses the copies in `frontend/public/`.

### Running the same portfolio on another laptop

The repository includes the actual website assets: `frontend/public/images/mouna-profile.png`, the portrait mask, and `frontend/public/documents/mouna-resume.pdf`. A clone includes these files; no separate image or résumé upload is needed. The original copies in `portfolio-files/` are local uploads and are not required to run the site.

Install the versions listed below, follow the local setup steps, and start both services. Each browser stores its own theme choice, so choose the same light or dark mode to match another device. The site loads Google Fonts over the internet and uses local fallback fonts if they are unavailable.

Private `.env` files are deliberately not included in Git. On the new laptop, create them from the examples and separately configure Web3Forms or a Gmail app password, plus any AI provider and database needed for those features. A clone alone does not enable contact email or model-backed AI.

## Requirements

- **Node.js 24.x** and **pnpm 10.17.1**.
- **Python 3.12** and `pip` for the backend.
- A Gmail account with 2-Step Verification and an app password to send contact emails.
- Optional: PostgreSQL with pgvector and an OpenAI-compatible provider for the relevant features.

Install Node.js and pnpm using your preferred version manager. The root `.nvmrc` selects Node.js 24; the root `package.json` records the pnpm version.

## Run locally

### 1. Get the code and install dependencies

```bash
git clone https://github.com/MounaMahesh-Eng/Mouna-Portfolio.git
cd Mouna-Portfolio
pnpm install --frozen-lockfile
python3.12 -m venv backend/.venv
backend/.venv/bin/python -m pip install -r backend/requirements.lock
```

If Python 3.12 is installed under a different command, use that command to create the virtual environment. The commands below use macOS/Linux paths; on Windows the environment's Python is typically `backend\.venv\Scripts\python.exe`.

### 2. Create local configuration

```bash
cp -n frontend/.env.example frontend/.env.local
cp -n backend/.env.example backend/.env
```

The examples configure the frontend to use `http://127.0.0.1:8000/api/v1`. The backend's optional service credentials are blank by default. `cp -n` preserves an existing file. Edit `backend/.env` privately to enable email or an AI provider; never commit or share it.

### 3. Start the backend

In one terminal:

```bash
cd backend
.venv/bin/python -m uvicorn app.main:app --reload --env-file .env
```

The API runs at `http://127.0.0.1:8000`. Visit `http://127.0.0.1:8000/api/v1/health` for its liveness check and `http://127.0.0.1:8000/docs` for interactive API documentation.

### 4. Start the frontend

In a second terminal, from the repository root:

```bash
pnpm dev
```

Open **http://localhost:3000**. Stop either server with `Ctrl + C`. Restart the relevant server after changing its environment file.

### Windows PowerShell

After cloning, run these commands from the project root:

```powershell
pnpm install --frozen-lockfile
py -3.12 -m venv backend\.venv
.\backend\.venv\Scripts\python.exe -m pip install -r backend\requirements.lock
if (!(Test-Path frontend\.env.local)) { Copy-Item frontend\.env.example frontend\.env.local }
if (!(Test-Path backend\.env)) { Copy-Item backend\.env.example backend\.env }
```

Start the backend in one PowerShell window:

```powershell
cd backend
.\.venv\Scripts\python.exe -m uvicorn app.main:app --reload --env-file .env
```

In a second PowerShell window, open the project folder and run `pnpm dev`, then visit `http://localhost:3000`. Configure private service credentials separately as described below. The optional `uvloop` dependency is skipped on Windows; Uvicorn uses Python's built-in event loop there.

## Contact form

### Web3Forms (frontend-only deployment)

1. Create a free access key at [Web3Forms](https://web3forms.com/) using the email address that should receive notifications.
2. Set `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` in the frontend environment, including the Vercel Production environment if deployed there. This is a public form identifier: it is included in browser code and must not be treated as a secret.
3. Redeploy or rebuild the frontend. Send a message using an address you control, check the recipient inbox and spam folder, and confirm Reply-To works.

The free plan has usage limits and direct browser submissions are handled by Web3Forms. Visitors' form details are processed by that provider. Its free form key can be used by third parties, so monitor the provider dashboard for spam or unexpected usage.

### Gmail through the optional backend

1. Sign in to the Gmail account used to send notifications, enable 2-Step Verification, and create an app password using [Google's instructions](https://support.google.com/accounts/answer/185833). An app password is different from your regular sign-in password and is not available for every Google account.
2. In `backend/.env`, set `GMAIL_ADDRESS` to the sender's Gmail address and `GMAIL_APP_PASSWORD` to the app password. The recipient defaults to Mouna's portfolio email, `1mouna.mahesh@gmail.com`. Set `CONTACT_RECIPIENT_EMAIL` only if a different recipient is needed.
3. Restart the backend using `--env-file .env`. Ensure the frontend's API URL points to the running backend, and restart the frontend after changing it.
4. Submit a message using an email address you can access. Check the recipient's inbox and spam folder, then reply to confirm the visitor's address is used for replies.

The backend reports success when Gmail accepts the message; that does not guarantee inbox delivery. PostgreSQL is **not required** to send email. If a database is configured, the backend attempts to store a copy after email acceptance; storage failure does not cause a second email to be sent. If sending is interrupted, check the inbox before retrying.

If the form says the service is not configured, check the frontend API URL and backend credentials. If delivery is temporarily unavailable, check the backend logs, Gmail app password and SMTP connectivity. Keep passwords and log output containing private data out of chat and public issues.

## Portfolio assistant

Without an API key, the widget provides labeled, rule-based quick answers from portfolio data. For conversational AI:

1. Set `LLM_PROVIDER`, `LLM_API_KEY`, `LLM_BASE_URL` and `LLM_MODEL` in the backend's private environment. The provider must support the OpenAI-compatible chat-completions API.
2. Restart the backend and make sure the frontend API URL reaches it.
3. Questions and retrieved portfolio context are sent to the configured provider. Review its privacy terms before use; generated answers may be incorrect.

The assistant retrieves context from `knowledge_base/`. Keep those documents and the portfolio data accurate and avoid adding unverified personal claims.

## Configuration reference

| Variable | Where | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_API_BASE_URL` | Frontend | Public API base URL ending in `/api/v1`; set before production builds. |
| `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` | Frontend | Public Web3Forms form identifier used for direct browser submissions. |
| `ENVIRONMENT` | Backend | Runtime environment; use `production` for deployment. |
| `CORS_ORIGINS` | Backend | Comma-separated allowed frontend origins. |
| `GMAIL_ADDRESS`, `GMAIL_APP_PASSWORD` | Backend | Gmail sender and private app password for contact delivery. |
| `CONTACT_RECIPIENT_EMAIL` | Backend | Optional notification recipient; defaults to the portfolio email. |
| `DATABASE_URL` | Backend | Optional PostgreSQL connection for contact records and vector search. |
| `LLM_PROVIDER`, `LLM_API_KEY`, `LLM_BASE_URL`, `LLM_MODEL` | Backend | Optional OpenAI-compatible assistant provider settings. |
| `EMBEDDING_MODEL` | Backend | Optional embedding model used with configured vector search. |
| `SENTIMENT_MODEL`, `GESTURE_MODEL`, `IMAGE_MODEL` | Backend | Reserved model settings; setting these alone does not install inference runtimes. |

See the example environment files for defaults. All `NEXT_PUBLIC_` variables are visible to website visitors. The Web3Forms form identifier is intentionally public; never put passwords, private API keys or database credentials in frontend variables. Store production secrets in the backend host's secret manager. Never commit `.env`, `.env.local`, app passwords or private API keys.

## Optional database and semantic search

Public profile data and contact email work without a database. To add optional contact-message persistence or semantic search, provision PostgreSQL with pgvector, apply `backend/database/schema.sql` and `backend/database/seed.sql`, and set `DATABASE_URL` privately. Semantic search additionally needs a compatible 384-dimensional embeddings endpoint and populated embeddings; keyword search is the fallback. Setup, data handling and embedding commands are in [docs/database.md](docs/database.md).

## Development commands

Run these from the repository root:

```bash
pnpm dev        # Frontend development server
pnpm lint       # ESLint
pnpm typecheck  # TypeScript
pnpm test       # Frontend unit tests
pnpm build      # Production frontend build
pnpm e2e        # Playwright browser tests
```

For browser tests, install Playwright's Chromium once with `pnpm --dir frontend exec playwright install chromium`. The E2E configuration starts local frontend and backend servers and requires the backend virtual environment above. Run backend tests with:

```bash
cd backend
.venv/bin/python -m pytest
```

## Deploying

The frontend can be deployed on its own with Web3Forms for contact messages. To use the backend, deploy it as a separate service and set the frontend's `NEXT_PUBLIC_API_BASE_URL` to its public **HTTPS** address ending in `/api/v1` before building; `localhost` on a published site refers to the visitor's device. Set `ENVIRONMENT=production`, exact `CORS_ORIGINS` and private service credentials on the backend host. Include `knowledge_base/` in the backend deployment and use `/api/v1/health` as a liveness check.

Gmail delivery requires outbound TLS access to `smtp.gmail.com:465`. The built-in rate limit is per process, so use shared rate limiting at the edge when running multiple workers or instances. After deploying, check the site on actual phones and laptops, try both themes and résumé links, and verify email delivery and Reply-To using addresses you control. See [docs/deployment.md](docs/deployment.md) for the full checklist.

## Further documentation

- [API routes and request formats](docs/api.md)
- [Database setup and privacy](docs/database.md)
- [Deployment guide](docs/deployment.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Technology stack](docs/TECH_STACK.md)
- [Testing](docs/testing.md)
- [Security report](docs/SECURITY_REPORT.md)

## Contact

**Mouna Mahesh** · [LinkedIn](https://www.linkedin.com/in/mouna-m-5b77572a6) · [GitHub](https://github.com/MounaMahesh-Eng) · [Email](mailto:1mouna.mahesh@gmail.com)
