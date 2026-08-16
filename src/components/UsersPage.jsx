import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { useState } from 'react';

const fetchUsers = async () => {
  console.log('Fetching ...');

  return axios.get('https://jsonplaceholder.typicode.com/users').then((res) => res.data);
};

function UsersPage() {
  const [search, setSearch] = useState('');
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
  const visibleUsers = data.filter((user) =>
    `${user.name} ${user.email} ${user.company.name}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="directory-page">
      <div className="page-intro">
        <div>
          <p className="kicker">Directory / 2026</p>
          <h1>Meet the people.</h1>
          <p>Browse every profile in the live collection.</p>
        </div>
        <button className="refresh-button" onClick={refetch} disabled={isLoading}>
          <span aria-hidden="true">&#8635;</span> {isLoading ? 'Refreshing' : 'Refresh data'}
        </button>
      </div>

      <div className="directory-toolbar">
        <label className="search-field">
          <span aria-hidden="true">&#9906;</span>
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by name, email, or company"
            aria-label="Search users"
          />
        </label>
        <span className="result-count">
          {visibleUsers.length} / {data.length} profiles
        </span>
      </div>

      {isError && <div className="inline-error">Could not load profiles: {error.message}</div>}
      {isLoading && <div className="directory-loading">Loading the directory...</div>}
      {!isLoading && !isError && visibleUsers.length === 0 && (
        <div className="empty-state">No profiles match “{search}”.</div>
      )}
      <div className="user-grid">
        {visibleUsers.map((user) => (
          <Link className="user-card" to={`/users/${user.id}`} key={user.id}>
            <span className="card-number">0{user.id}</span>
            <span className="card-avatar">{user.name.charAt(0)}</span>
            <span className="card-content">
              <strong>{user.name}</strong>
              <span>{user.company.name}</span>
              <small>{user.email}</small>
            </span>
            <span className="card-arrow" aria-hidden="true">
              &nearr;
            </span>
          </Link>
        ))}
      </div>
    </main>
  );
}

export default UsersPage;
