## Code Assessment Frontend

React + TypeScript frontend for the Code Assessment platform, talking to the existing TypeScript/Express backend at `http://localhost:4000`.

### Stack

- **React 18 + TypeScript + Vite**
- **Styling**: Tailwind CSS (+ typography) with a dark, VS Code–like UI
- **UI primitives**: lightweight shadcn-style components (button, input, card, badge, skeleton)
- **Routing**: React Router v6
- **Data fetching**: TanStack Query (React Query v5)
- **State**: Zustand for auth
- **HTTP**: Axios with JWT interceptors (`src/api/axios.ts`)
- **Editor**: Monaco via `@monaco-editor/react`
- **Markdown**: `react-markdown` + `remark-gfm`
- **Forms & validation**: React Hook Form + Zod
- **Icons/Toasts**: `lucide-react` (ready to use) and `sonner`

### Prerequisites

- Node.js 18+ and npm
- Backend running locally on `http://localhost:4000`
  - Make sure CORS allows `http://localhost:5173`

### Setup & Scripts

```bash
cd code-assessment-frontend
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The app runs at `http://localhost:5173`.

### Auth Flow

- Click **Sign in** to be redirected to `GET /auth/google` on the backend.
- After Google login, backend redirects to `/auth/callback` with a JWT (query `token` or body).
- The frontend:
  - Stores the token in `localStorage` as `auth_token`
  - Fetches `/user/profile` and saves the user in Zustand (`useAuth`)
  - Attaches `Authorization: Bearer <token>` via Axios interceptors

### Key Routes

- `/` – Landing page with hero + CTAs
- `/login` – Google sign-in button (redirects to backend)
- `/auth/callback` – Handles OAuth callback, stores token, loads profile
- `/questions` – Paginated questions list with search + difficulty filter
- `/questions/:slug` – Question detail:
  - Markdown description, constraints, limits, allowed languages
  - Visible test cases
  - Monaco editor with language selector and Run/Submit (toast placeholders)
- `/profile` – User profile (protected)
- `/admin` – Admin dashboard with stats + recent questions
- `/admin/questions/new` – Create question
- `/admin/questions/:id/edit` – Edit question
- `/admin/questions/:id/test-cases` – Manage test cases (CRUD + bulk JSON import)
- `/admin/questions/:id/solutions` – Manage reference solutions with Monaco previews

### Notes

- All API calls use the backend base URL `http://localhost:4000`.
- 401 responses clear the token and redirect to `/login`.
- Judge0 integration is not yet wired; Run/Submit currently show toasts only.
