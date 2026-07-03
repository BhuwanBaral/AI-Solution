import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export default function Breadcrumb({ items = [] }) {
  const location = useLocation();

  const autoItems = items.length > 0
    ? items
    : location.pathname
        .split('/')
        .filter(Boolean)
        .map((segment, index, arr) => ({
          label: segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, ' '),
          path: '/' + arr.slice(0, index + 1).join('/'),
        }));

  if (autoItems.length === 0) return null;

  return (
    <nav className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-6">
      <Link
        to="/"
        className="flex items-center gap-1 hover:text-orange-500 dark:hover:text-orange-400 transition-colors"
      >
        <Home className="w-4 h-4" />
        <span>Home</span>
      </Link>
      {autoItems.map((item, index) => (
        <span key={index} className="flex items-center gap-2">
          <ChevronRight className="w-4 h-4" />
          {index === autoItems.length - 1 ? (
            <span className="text-gray-900 dark:text-white font-medium">{item.label}</span>
          ) : (
            <Link
              to={item.path}
              className="hover:text-orange-500 dark:hover:text-orange-400 transition-colors"
            >
              {item.label}
            </Link>
          )}
        </span>
      ))}
    </nav>
  );
}
