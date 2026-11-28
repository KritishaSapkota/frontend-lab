
import { useLocalStorage } from '../hooks/useLocalStorage.js';
import UserCard from '../components/UserCard.jsx';
import { useEffect, useState } from 'react';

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

export default function Users() {
  const [search, setSearch] = useLocalStorage(
    'user-search',
    ''
  );

  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => {
      setWidth(window.innerWidth);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section>
      <h1>Our Users</h1>

      <input
        type="text"
        placeholder="Search users..."
        value={search}
        onChange={event => setSearch(event.target.value)}
      />

      <p>Viewport width: {width}px</p>

      <div className="user-grid">
        {filteredUsers.length > 0 ? (
          filteredUsers.map(user => (
            <UserCard key={user.id} user={user} />
          ))
        ) : (
          <p>No users found.</p>
        )}
      </div>
    </section>
  );
}
