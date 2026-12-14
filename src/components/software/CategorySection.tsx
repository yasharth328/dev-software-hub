import { Link } from 'react-router-dom';
import { ChevronRight, Monitor, Server, Database, GitBranch } from 'lucide-react';
import { CATEGORIES, type Category } from '../../types';
import { Card, CardContent } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { cn } from '../../utils/helpers';

interface CategorySectionProps {
  categories: Array<{ category: Category; count: number }>;
  selectedCategory?: Category;
}

const categoryIcons: Record<Category, React.ElementType> = {
  FE: Monitor,
  BE: Server,
  DB: Database,
  MIDDLEWARE: GitBranch,
};

const categoryColors: Record<Category, string> = {
  FE: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300',
  BE: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300',
  DB: 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300',
  MIDDLEWARE: 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300',
};

export function CategorySection({ categories, selectedCategory }: CategorySectionProps) {
  return (
    <section aria-labelledby="categories-heading">
      <h2 id="categories-heading" className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
        Browse by Category
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {CATEGORIES.map(cat => {
          const countData = categories.find(c => c.category === cat.id);
          const count = countData?.count || 0;
          const isSelected = selectedCategory === cat.id;
          const Icon = categoryIcons[cat.id];

          return (
            <Link
              key={cat.id}
              to={`/?category=${cat.id}`}
              className={cn(
                'group',
                isSelected
                  ? 'ring-2 ring-primary-500 dark:ring-primary-400'
                  : ''
              )}
            >
              <Card
                variant="outlined"
                hover
                className={cn(
                  'h-full transition-all duration-200',
                  isSelected && 'border-primary-500 dark:border-primary-400 bg-primary-50 dark:bg-primary-900/10'
                )}
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div
                      className={cn(
                        'flex h-12 w-12 items-center justify-center rounded-xl shrink-0 transition-colors',
                        categoryColors[cat.id],
                        isSelected && 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300'
                      )}
                    >
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                        {cat.name}
                      </h3>
                      <p className="mt-1 text-sm text-gray-500 dark:text-gray-400 line-clamp-2">
                        {cat.description}
                      </p>
                      <div className="mt-3 flex items-center gap-2">
                        <Badge variant="outline" className="text-gray-500">
                          {count} tools
                        </Badge>
                        <ChevronRight
                          className={cn(
                            'h-4 w-4 text-gray-400 transition-transform group-hover:translate-x-1',
                            isSelected && 'text-primary-500 translate-x-1'
                          )}
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </section>
  );
}