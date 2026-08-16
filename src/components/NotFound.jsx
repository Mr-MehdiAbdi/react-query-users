import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <main className="not-found">
      <p className="kicker">Error / 404</p>
      <div className="not-found-number">404</div>
      <h1>That page wandered off.</h1>
      <p>There is nothing at this address, but the directory is still here.</p>
      <Link className="primary-button" to="/">
        Return to overview <span aria-hidden="true">&rarr;</span>
      </Link>
    </main>
  );
}

export default NotFound;
