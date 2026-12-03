

import { useParams, Link } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

const users = [
  {
    id: 1,
    name: 'Rahul Sharma',
    email: 'rahul@example.com',
    role: 'Frontend Developer'
  },
  {
    id: 2,
    name: 'Priya Thapa',
    email: 'priya@example.com',
    role: 'UI Designer'
  },
  {
    id: 3,
    name: 'Aarav Karki',
    email: 'aarav@example.com',
    role: 'Backend Developer'
  },
  {
    id: 4,
    name: 'Sita Gurung',
    email: 'sita@example.com',
    role: 'Full Stack Developer'
  }
];

export default function UserDetail() {
  const { id } = useParams();

  const user = users.find(
    item => item.id === Number(id)
  );

  if (!user) {
    return (
      <Card className="mx-auto max-w-xl space-y-4">
        <h2 className="text-2xl font-bold">User not found!</h2>
        <Link to="/users">
          <Button variant="ghost">Back to Users</Button>
        </Link>
      </Card>
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      <Card className="space-y-5">
        <h1 className="text-3xl font-bold">User Details</h1>

        <h2 className="text-xl font-semibold">{user.name}</h2>

        <div className="space-y-3 text-muted">
          <p>ID: <span className="text-fg">{user.id}</span></p>
          <p>Email: <span className="text-fg">{user.email}</span></p>
          <p>Role: <span className="text-fg">{user.role}</span></p>
        </div>

        <Link to="/users">
          <Button variant="ghost">← Back to Users</Button>
        </Link>
      </Card>
    </div>
  );
}
