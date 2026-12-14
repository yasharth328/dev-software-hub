import { Link } from 'react-router-dom';
import { GitBranch, X, Mail, Heart, Database, Code2 } from 'lucide-react';
import { CATEGORIES } from '../../types';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
      <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4" aria-label="Dev Software Hub Home">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-600">
                <Database className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900 dark:text-white">Dev Software Hub</span>
            </Link>
            <p className="text-gray-600 dark:text-gray-400 max-w-xs mb-4">
              Your one-stop destination for discovering and downloading the best software development tools.
              Curated by developers, for developers.
            </p>
            <div className="flex gap-4">
              <a
                href="https://github.com/yasharth328"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                aria-label="GitHub"
              >
                <GitBranch className="h-5 w-5" />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                aria-label="X (Twitter)"
              >
                <X className="h-5 w-5" />
              </a>
              <a
                href="mailto:hello@devsoftwarehub.dev"
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-4">
              Categories
            </h3>
            <ul className="space-y-2" role="list">
              {CATEGORIES.map(category => (
                <li key={category.id}>
                  <Link
                    to={`/?category=${category.id}`}
                    className="text-gray-600 hover:text-primary-600 dark:text-gray-300 dark:hover:text-primary-400 transition-colors"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-4">
              Resources
            </h3>
            <ul className="space-y-2" role="list">
              <li>
                <Link
                  to="/contribute"
                  className="text-gray-600 hover:text-primary-600 dark:text-gray-300 dark:hover:text-primary-400 transition-colors"
                >
                  Contribute Software
                </Link>
              </li>
              <li>
                <Link
                  to="/report"
                  className="text-gray-600 hover:text-primary-600 dark:text-gray-300 dark:hover:text-primary-400 transition-colors"
                >
                  Report Broken Link
                </Link>
              </li>
              <li>
                <Link
                  to="/changelog"
                  className="text-gray-600 hover:text-primary-600 dark:text-gray-300 dark:hover:text-primary-400 transition-colors"
                >
                  Changelog
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-gray-600 hover:text-primary-600 dark:text-gray-300 dark:hover:text-primary-400 transition-colors"
                >
                  About
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-4">
              Legal
            </h3>
            <ul className="space-y-2" role="list">
              <li>
                <Link
                  to="/privacy"
                  className="text-gray-600 hover:text-primary-600 dark:text-gray-300 dark:hover:text-primary-400 transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/terms"
                  className="text-gray-600 hover:text-primary-600 dark:text-gray-300 dark:hover:text-primary-400 transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  to="/licenses"
                  className="text-gray-600 hover:text-primary-600 dark:text-gray-300 dark:hover:text-primary-400 transition-colors"
                >
                  Licenses
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              © {currentYear} Dev Software Hub. Built with{' '}
              <span className="flex items-center gap-1">
                <Heart className="h-4 w-4 text-red-500" aria-hidden="true" />
                <Code2 className="h-4 w-4 text-gray-500" aria-hidden="true" />
              </span>{' '}
              by developers, for developers.
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Data sourced from official websites and GitHub. Always verify downloads from official sources.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}