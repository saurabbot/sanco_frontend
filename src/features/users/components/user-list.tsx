import { useUsers } from '../hooks/use-users';
import { User } from 'lucide-react';

export const UserList = () => {
  const { data: users, isLoading, error } = useUsers();

  if (isLoading) return <div>Loading users...</div>;
  if (error) return <div>Error loading users</div>;

  return (
    <ul className="space-y-2">
      {users?.map((user) => (
        <li key={user.id} className="flex items-center gap-2 p-2 bg-gray-800 rounded">
          <User className="h-4 w-4" />
          <span>{user.name} ({user.email})</span>
        </li>
      ))}
    </ul>
  );
};

