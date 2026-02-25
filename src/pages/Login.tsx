export default function Login() {
  const handleGoogleLogin = () => {
    window.location.href = 'http://localhost:4000/auth/google';
  };

  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="w-full max-w-md rounded-xl border border-slate-800 bg-slate-900/60 p-8 shadow-lg">
        <h1 className="text-2xl font-semibold text-slate-50">Sign in</h1>
        <p className="mt-2 text-sm text-slate-400">
          Use your Google account to sign in and start solving coding assessments.
        </p>
        <button
          type="button"
          onClick={handleGoogleLogin}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-md bg-white px-4 py-2.5 text-sm font-medium text-slate-900 shadow hover:bg-slate-100"
        >
          <span>Continue with Google</span>
        </button>
      </div>
    </div>
  );
}

