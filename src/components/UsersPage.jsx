import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

const fetchUsers = async () => {
  return axios.get('https://jsonplaceholder.typicode.com/users').then((res) => res.data);
};

function UsersPage() {
  const {
    data = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ['users'],
    queryFn: fetchUsers,
    cacheTime: 5000,
    staleTime: 10000,
    refetchOnWindowFocus: false,
  });
  console.log({ data, isLoading, isError, error });

  if (isLoading) return <h1>Loading</h1>;
  if (isError) return <h1>Error: {error.message}</h1>;
  return (
    <div>
      {data.map((user) => (
        <h3 key={user.id}>{user.name}</h3>
      ))}
    </div>
  );
}

export default UsersPage;
