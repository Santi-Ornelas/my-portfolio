import Home from './pages/Home';
import NotFound from './pages/NotFound';

// The site is one scrolling page. Any other path (Vercel rewrites them all to index.html) is a 404.
export default function App() {
  return window.location.pathname === '/' ? <Home /> : <NotFound />;
}
