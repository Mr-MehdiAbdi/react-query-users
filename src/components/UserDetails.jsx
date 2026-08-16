import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { useParams } from 'react-router-dom';

function UserDetails() {
  const { userId } = useParams();
  const fetchUserDetails = async () => {
    console.log('Fetching user details ...');
    return axios
      .get(`https://jsonplaceholder.typicode.com/users/${userId}`)
      .then((res) => res.data);
  };
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['users', userId],
    queryFn: fetchUserDetails,
  });

  if (isLoading) return <h1>Loading</h1>;
  if (isError) return <h1>Error: {error.message}</h1>;

  return (
    <div>
      <h1>{data.name}</h1>
      <p>{data.email}</p>
      <p>{data.phone}</p>
    </div>
  );
}

export default UserDetails;
