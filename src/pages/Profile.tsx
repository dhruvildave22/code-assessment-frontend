import { useAuth } from '../hooks/useAuth';

export default function Profile() {
  const { user } = useAuth();

  if (!user) {
    return null;
  }

  return (
    <div className="max-w-lg space-y-4">
      <h1 className="text-2xl font-semibold text-slate-50">Profile</h1>
      <div className="flex items-center gap-4 rounded-xl border border-slate-800 bg-slate-900/60 p-4">
        {user.profilePicture ? (
          <img
            src={user.profilePicture}
            alt={user.name}
            className="h-16 w-16 rounded-full border border-slate-700 object-cover"
          />
        ) : (
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-800 text-lg font-semibold text-slate-200">
            {user.name
              .split(' ')
              .map((p) => p[0])
              .join('')
              .toUpperCase()}
          </div>
        )}
        <div>
          <div className="text-lg font-medium text-slate-100">{user.name}</div>
          <div className="text-sm text-slate-400">{user.email}</div>
          <div className="mt-2 inline-flex items-center rounded-full bg-slate-800 px-2 py-0.5 text-[10px] uppercase tracking-wide text-primary">
            {user.role}
          </div>
        </div>
      </div>
      <p className="text-xs text-slate-500">
        Joined {new Date(user.createdAt).toLocaleDateString(undefined, { dateStyle: 'medium' })}
      </p>
    </div>
  );
}

