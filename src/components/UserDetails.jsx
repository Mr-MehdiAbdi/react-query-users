import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { Link, useParams } from 'react-router-dom';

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

  if (isLoading) {
    return (
      <main className="user-details user-details-state">
        <div className="loading-orb" aria-hidden="true" />
        <p>Loading profile...</p>
      </main>
    );
  }

  if (isError) {
    return (
      <main className="user-details user-details-state">
        <span className="state-mark" aria-hidden="true">
          !
        </span>
        <h1>Profile unavailable</h1>
        <p>{error.message}</p>
        <Link className="user-details-link" to="/users">
          Back to users
        </Link>
      </main>
    );
  }

  return (
    <main className="user-details">
      <Link className="user-details-back" to="/users">
        <span aria-hidden="true">&larr;</span> All users
      </Link>

      <section className="profile-card">
        <div className="profile-heading">
          <div className="profile-avatar" aria-hidden="true">
            {data.name.charAt(0)}
          </div>
          <div>
            <p className="profile-eyebrow">User profile #{userId}</p>
            <h1>{data.name}</h1>
            <p className="profile-company">{data.company.name}</p>
          </div>
        </div>

        <div className="profile-details">
          <div className="detail-item">
            <span className="detail-label">Email</span>
            <a href={`mailto:${data.email}`}>{data.email}</a>
          </div>
          <div className="detail-item">
            <span className="detail-label">Phone</span>
            <a href={`tel:${data.phone}`}>{data.phone}</a>
          </div>
          <div className="detail-item">
            <span className="detail-label">Website</span>
            <a href={`https://${data.website}`} target="_blank" rel="noreferrer">
              {data.website}
            </a>
          </div>
          <div className="detail-item">
            <span className="detail-label">Location</span>
            <span>
              {data.address.city}, {data.address.street}
            </span>
          </div>
        </div>
      </section>
    </main>
  );
}

export default UserDetails;
