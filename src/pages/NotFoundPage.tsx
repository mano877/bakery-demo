import { Link } from 'react-router-dom';
import { usePageTitle } from '../hooks/usePageTitle';

export function NotFoundPage() {
  usePageTitle('Page not found');
  return (
    <div className="wrap py-24 lg:py-40">
      <h1 className="max-w-3xl text-5xl sm:text-7xl">Sold out, or never baked</h1>
      <p className="mt-6 max-w-md text-lg text-cocoa">We can’t find that page. The menu is a good place to start again.</p>
      <Link to="/menu" className="btn btn-main mt-8">
        Go to the menu
      </Link>
    </div>
  );
}
