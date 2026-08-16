import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { Link } from 'react-router-dom';

const fetchUsers = async () => {
  console.log('Fetching ...');

  return axios.get('https://jsonplaceholder.typicode.com/users').then((res) => res.data);
};

function UsersPage() {
  const {
    data = [],
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ['users'],
    queryFn: fetchUsers,
    //cacheTime: 2000,
    // staleTime: 5 * 1000,
    //refetchOnWindowFocus: false,
    //refetchOnMount: false,
    //refetchInterval: 2000,
    //enabled: false, // disable the query from automatically running
    onSuccess: (data) => {
      console.log('Perform side effect after data fetching', data);
    },
    onError: (error) => {
      console.log('Perform side effect after encountering error', error);
    },
  });
  console.log({ data, isLoading, isError, error });

  //if (isLoading) return <h1>Loading</h1>;
  // if (isError) return <h1>Error: {error.message}</h1>;
  return (
    <div>
      <button onClick={refetch}>Fetch Users</button> {isLoading && <h1>Loading</h1>}
      {data?.map((user) => (
        <Link to={`/users/${user.id}`} key={user.id}>
          {' '}
          <h3>{user.name}</h3>
        </Link>
      ))}
    </div>
  );
}

export default UsersPage;
