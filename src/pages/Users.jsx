import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';

const users = [
  { id: 1, name: 'John Doe', email: 'john@example.com' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
  { id: 3, name: 'Alex Brown', email: 'alex@example.com' },
];

function Users() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">
        Users
      </h1>

      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {users.map((user) => (
          <li key={user.id}>
            <Card>
              <h2 className="text-xl font-semibold">
                {user.name}
              </h2>

              <p className="text-muted">{user.email}</p>

              <Link to={`/users/${user.id}`}>
                <Button>View Details</Button>
              </Link>
            </Card>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Users;