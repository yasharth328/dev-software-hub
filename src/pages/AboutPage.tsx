import { Link } from 'react-router-dom';
import { Database, Heart, Code2, GitBranch, Users, Shield, Zap, Globe, Monitor, Server } from 'lucide-react';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { CATEGORIES, type Category } from '../types';
import { cn } from '../utils/helpers';

const categoryIcons: Record<Category, React.ElementType> = {
  FE: Monitor,
  BE: Server,
  DB: Database,
  MIDDLEWARE: GitBranch,
};

export function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 py-12">
      <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <section className="text-center mb-16">
          <div className="max-w-3xl mx-auto">
            <div className="inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-primary-600 mb-6">
              <Database className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              About Dev Software Hub
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              A curated, community-driven directory of the best software development tools.
              Built by developers, for developers.
            </p>
          </div>
        </section>

        {/* Mission */}
        <section className="mb-16">
          <div className="grid md:grid-cols-3 gap-8">
            <Card variant="outlined">
              <CardContent className="pt-6 text-center">
                <div className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-primary-100 dark:bg-primary-900/30 mb-4">
                  <Heart className="h-6 w-6 text-primary-600 dark:text-primary-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Built with Passion</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Created by developers who were tired of searching multiple websites to find the right tools.
                  We believe great software should be easy to discover.
                </p>
              </CardContent>
            </Card>
            <Card variant="outlined">
              <CardContent className="pt-6 text-center">
                <div className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-green-100 dark:bg-green-900/30 mb-4">
                  <Users className="h-6 w-6 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Community Driven</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Every tool is reviewed and maintained by the community. Submit new software,
                  report issues, and help keep the directory accurate and up-to-date.
                </p>
              </CardContent>
            </Card>
            <Card variant="outlined">
              <CardContent className="pt-6 text-center">
                <div className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-purple-100 dark:bg-purple-900/30 mb-4">
                  <Shield className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Trust & Transparency</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  All download links point to official sources. We clearly display licenses,
                  versions, and release dates so you can make informed decisions.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Features */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-10">
            Features
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Zap, title: 'Fast Search', desc: 'Instantly find tools across all categories with real-time filtering' },
              { icon: Globe, title: 'Official Links', desc: 'All downloads point to official websites and verified repositories' },
              { icon: Code2, title: 'Version History', desc: 'Access latest and previous 2 versions with release notes' },
              { icon: Database, title: 'Categorized', desc: 'Organized by Frontend, Backend, Database, and Middleware' },
            ].map((feature, i) => (
              <Card key={i} variant="outlined" hover>
                <CardContent className="pt-6">
                  <div className="inline-flex items-center justify-center h-10 w-10 rounded-lg bg-primary-100 dark:bg-primary-900/30 mb-4">
                    <feature.icon className="h-5 w-5 text-primary-600 dark:text-primary-400" />
                  </div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{feature.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">{feature.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Categories */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-10">
            Software Categories
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CATEGORIES.map(cat => (
              <Link
                key={cat.id}
                to={`/?category=${cat.id}`}
                className="group"
              >
                <Card variant="outlined" hover className="h-full">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-4 mb-4">
                      <div className={cn('flex h-12 w-12 items-center justify-center rounded-xl', cat.bgColor)}>
                        {(() => {
                          const Icon = categoryIcons[cat.id];
                          return <Icon className="h-6 w-6" style={{ color: cat.color }} />;
                        })()}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                          {cat.name}
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{cat.description}</p>
                      </div>
                    </div>
                    <p className="text-sm font-medium text-primary-600 dark:text-primary-400">
                      Browse {cat.name} tools →
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        {/* Tech Stack */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-10">
            Built With
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card variant="outlined">
              <CardContent className="pt-6">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Frontend</h3>
                <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                  <li>React 18 + TypeScript</li>
                  <li>Vite for blazing fast builds</li>
                  <li>Tailwind CSS for styling</li>
                  <li>React Router for navigation</li>
                  <li>TanStack Query for data fetching</li>
                </ul>
              </CardContent>
            </Card>
            <Card variant="outlined">
              <CardContent className="pt-6">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Backend</h3>
                <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                  <li>Supabase (PostgreSQL)</li>
                  <li>Row Level Security</li>
                  <li>Real-time subscriptions</li>
                  <li>Edge functions</li>
                </ul>
              </CardContent>
            </Card>
            <Card variant="outlined">
              <CardContent className="pt-6">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Tools & CI/CD</h3>
                <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                  <li>ESLint + Prettier</li>
                  <li>GitHub Actions</li>
                  <li>Vercel / Netlify</li>
                  <li>Dependabot for updates</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Contribute */}
        <section className="text-center">
          <Card variant="outlined" className="bg-primary-50 dark:bg-primary-900/20 border-primary-200 dark:border-primary-800 max-w-2xl mx-auto">
            <CardContent className="pt-6 pb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Want to Contribute?</h2>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Help us make this the best developer software directory. Every contribution matters!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/contribute">
                  <Button size="lg" className="w-full sm:w-auto">
                    Submit New Software
                  </Button>
                </Link>
                <a
                  href="https://github.com/yasharth328/dev-software-hub"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="outline" size="lg" className="w-full sm:w-auto">
                    <GitBranch className="h-4 w-4 mr-2" />
                    View on GitHub
                  </Button>
                </a>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}