
import { useParams, Link } from 'react-router-dom';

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
    return <h2>User not found!</h2>;
  }

  return (
    <section className="user-card">
      <h1>User Details</h1>
      <h2>{user.name}</h2>
      <p>ID: {user.id}</p>
      <p>Email: {user.email}</p>
      <p>Role: {user.role}</p>

      <Link to="/users">← Back to Users</Link>
    </section>
  );
}
