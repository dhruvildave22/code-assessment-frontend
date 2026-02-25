import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="flex flex-col items-center gap-10 py-10 text-center">
      <div className="max-w-2xl space-y-4">
        <h1 className="text-4xl font-semibold tracking-tight text-slate-50 md:text-5xl">
          Code assessments, done the <span className="text-primary">developer-first</span> way.
        </h1>
        <p className="text-sm text-slate-400 md:text-base">
          Solve algorithm challenges, verify solutions across multiple languages, and manage
          questions with role-based access control — all powered by a modern TypeScript stack.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            to="/questions"
            className="rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-white shadow hover:bg-blue-500/90"
          >
            Get Started
          </Link>
          <Link
            to="/login"
            className="rounded-md border border-slate-700 px-5 py-2.5 text-sm font-medium text-slate-100 hover:bg-slate-900"
          >
            Login with Google
          </Link>
        </div>
      </div>

      <div className="grid max-w-3xl grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-lg border border-slate-800 bg-slate-900/40 p-4 text-left">
          <h2 className="text-sm font-semibold text-slate-100">Multi-language support</h2>
          <p className="mt-1 text-xs text-slate-400">JavaScript, Python, C++, Go, Rust and more.</p>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900/40 p-4 text-left">
          <h2 className="text-sm font-semibold text-slate-100">Role-based workflows</h2>
          <p className="mt-1 text-xs text-slate-400">Admins and moderators manage questions &amp; test cases.</p>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900/40 p-4 text-left">
          <h2 className="text-sm font-semibold text-slate-100">VS Code-like experience</h2>
          <p className="mt-1 text-xs text-slate-400">Dark UI with Monaco editor and markdown descriptions.</p>
        </div>
      </div>
    </div>
  );
}

