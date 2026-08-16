import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import './App.css';
import HomePage from './components/HomePage';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { NavLink, Route, Routes } from 'react-router-dom';
import NotFound from './components/NotFound';
import UsersPage from './components/UsersPage';
import UserDetails from './components/UserDetails';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="app-shell">
        <header className="site-header">
          <NavLink className="brand" to="/">
            <span className="brand-mark" aria-hidden="true">Q</span>
            <span>Querybase</span>
          </NavLink>
          <nav className="site-nav" aria-label="Main navigation">
            <NavLink className="site-nav-link" to="/" end>Overview</NavLink>
            <NavLink className="site-nav-link" to="/users">Directory</NavLink>
          </nav>
          <span className="status-dot"><i /> Live data</span>
        </header>

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/users" element={<UsersPage />} />
          <Route path="/users/:userId" element={<UserDetails />} />
          <Route path="*" element={<NotFound />} />
        </Routes>

        <footer className="site-footer">
          <span>Querybase / People directory</span>
          <span>Powered by React Query</span>
        </footer>
      </div>
      <ReactQueryDevtools initialIsOpen={false} position="bottom-right" />
    </QueryClientProvider>
  );
}

export default App;
