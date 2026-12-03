import { useAuth } from '../context/AuthContext.jsx';
import { Card } from '../components/ui/Card';

export default function Profile() {
  const { user } = useAuth();

  return (
    <div className="mx-auto max-w-2xl">
      <Card className="space-y-5">
        <div>
          <h1 className="text-3xl font-bold">
            My Profile 👤
          </h1>

          <h2 className="mt-3 text-xl font-semibold">
            Welcome, {user.name}!
          </h2>
        </div>

        <div className="space-y-3">
          <p className="text-muted">
            User ID: <span className="text-fg">{user.id}</span>
          </p>

          <p className="text-muted">
            Email: <span className="text-fg">{user.email}</span>
          </p>
        </div>

        <p className="text-sm text-muted">
          You have successfully accessed the protected page.
        </p>
      </Card>
    </div>
  );
}
