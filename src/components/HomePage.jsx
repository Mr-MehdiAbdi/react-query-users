import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <main className="home-page">
      <section className="home-hero">
        <div className="hero-copy">
          <p className="kicker">A calmer way to browse people</p>
          <h1>
            People, clearly <em>connected.</em>
          </h1>
          <p className="hero-description">
            Querybase turns a live user feed into a focused, friendly directory. Find a person, open
            their profile, and keep moving.
          </p>
          <Link className="primary-button" to="/users">
            Explore directory <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <span className="orbit orbit-one" />
          <span className="orbit orbit-two" />
          <span className="hero-initials">
            Q<span>+</span>
          </span>
          <span className="floating-tag tag-top">01 / people</span>
          <span className="floating-tag tag-bottom">live query</span>
        </div>
      </section>
      <section className="home-stats" aria-label="Directory highlights">
        <div>
          <strong>10</strong>
          <span>profiles ready to explore</span>
        </div>
        <div>
          <strong>01</strong>
          <span>simple source of truth</span>
        </div>
        <div>
          <strong>100%</strong>
          <span>made for quick scanning</span>
        </div>
      </section>
    </main>
  );
}

export default HomePage;
