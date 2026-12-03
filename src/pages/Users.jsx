import { useState } from 'react';
import { useUiStore } from '../store/ui.js';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';
import { useUsers } from '../hooks/useUsers.js';
import { useCreateUser } from '../hooks/useCreateUser.js';

function Users() {
  const {
    data: users,
    isPending,
    isError,
    error,
    refetch,
    isFetching,
  } = useUsers();

  const createUserMutation = useCreateUser();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const view = useUiStore((state) => state.view);
  const search = useUiStore((state) => state.search);
  const setView = useUiStore((state) => state.setView);
  const setSearch = useUiStore((state) => state.setSearch);

  const handleSubmit = (e) => {
    e.preventDefault();

    createUserMutation.mutate(
      { name, email },
      {
        onSuccess: () => {
          setName('');
          setEmail('');
        },
      }
    );
  };

  if (isPending) {
    return <p role="status">Loading users...</p>;
  }

  if (isError) {
    return (
      <div>
        <p role="alert">Failed: {error.message}</p>
        <Button onClick={() => refetch()}>Retry</Button>
      </div>
    );
  }

  const filteredUsers = (users ?? []).filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase()) ||
    user.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Users</h1>

      {/* Add User Form */}
      <Card className="mb-6 space-y-4">
        <h2 className="text-xl font-bold">Add New User</h2>

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="text"
            placeholder="Enter name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full border rounded-lg p-3"
          />

          <input
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full border rounded-lg p-3"
          />

          <Button
            type="submit"
            disabled={createUserMutation.isPending}
          >
            {createUserMutation.isPending ? 'Adding...' : 'Add User'}
          </Button>

          {createUserMutation.isError && (
            <p role="alert" className="text-red-500">
              Failed to add user: {createUserMutation.error.message}
            </p>
          )}
        </form>
      </Card>

      {isFetching && (
        <p className="text-sm mb-3">Refreshing users...</p>
      )}

      {/* Search */}
      <div className="flex flex-wrap gap-3 mb-5">
        <input
          type="text"
          placeholder="Search users..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded-lg p-3 flex-1"
        />

        <Button onClick={() => setView('grid')}>Grid View</Button>
        <Button onClick={() => setView('list')}>List View</Button>
      </div>

      {/* Users */}
      <ul
        className={
          view === 'grid'
            ? 'grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'
            : 'flex flex-col gap-4'
        }
      >
        {filteredUsers.map((user) => (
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

      {filteredUsers.length === 0 && (
        <p>No users found.</p>
      )}
    </div>
  );
}

export default Users;
