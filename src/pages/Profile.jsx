
import { useAuth } from '../context/AuthContext.jsx';

export default function Profile() {
  const { user } = useAuth();

  return (
    <section className="hero">
      <h1>My Profile 👤</h1>

      <h2>Welcome, {user.name}!</h2>

      <p>User ID: {user.id}</p>
      <p>Email: {user.email}</p>

      <p>You have successfully accessed the protected page.</p>
    </section>
  );
}
