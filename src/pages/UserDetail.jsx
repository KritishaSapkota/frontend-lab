
import { useParams, Link } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useUser } from '../hooks/useUsers.js';

export default function UserDetail() {
  const { id } = useParams();

  const {
    data: user,
    isPending,
    isError,
    error,
    refetch,
  } = useUser(id);

  // Loading state
  if (isPending) {
    return <p role="status">Loading user details...</p>;
  }

  // Error state
  if (isError) {
    return (
      <Card className="mx-auto max-w-xl space-y-4">
        <p role="alert">
          Failed to load user: {error.message}
        </p>
        <Button onClick={() => refetch()}>
          Retry
        </Button>
        <Link to="/users">
          <Button variant="ghost">Back to Users</Button>
        </Link>
      </Card>
    );
  }

  // User not found
  if (!user || !user.id) {
    return (
      <Card className="mx-auto max-w-xl space-y-4">
        <h2 className="text-2xl font-bold">
          User not found!
        </h2>
        <Link to="/users">
          <Button variant="ghost">Back to Users</Button>
        </Link>
      </Card>
    );
  }

  // Success state
  return (
    <div className="mx-auto max-w-2xl">
      <Card className="space-y-5">
        <h1 className="text-3xl font-bold">
          User Details
        </h1>

        <h2 className="text-xl font-semibold">
          {user.name}
        </h2>

        <div className="space-y-3 text-muted">
          <p>
            ID: <span className="text-fg">{user.id}</span>
          </p>

          <p>
            Email: <span className="text-fg">{user.email}</span>
          </p>

          <p>
            Phone: <span className="text-fg">{user.phone}</span>
          </p>

          <p>
            Website: <span className="text-fg">{user.website}</span>
          </p>

          <p>
            Company: <span className="text-fg">{user.company?.name}</span>
          </p>

          <p>
            City: <span className="text-fg">{user.address?.city}</span>
          </p>
        </div>

        <Link to="/users">
          <Button variant="ghost">← Back to Users</Button>
        </Link>
      </Card>
    </div>
  );
}
