import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Loader2, Search, X, Monitor, Server, Database, GitBranch } from 'lucide-react';
import { CATEGORIES, type Category, type SearchFilters } from '../types';
import { fetchAllSoftware, fetchCategories } from '../lib/api';
import { supabase } from '../lib/supabase';
import { SoftwareGrid } from '../components/software/SoftwareGrid';
import { CategorySection } from '../components/software/CategorySection';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { cn } from '../utils/helpers';

// Inline transformVersion to avoid circular imports
function transformVersion(row: any) {
  return {
    id: row.id,
    softwareId: row.software_id,
    version: row.version,
    downloadUrl: row.download_url,
    releaseNotes: row.release_notes,
    releaseDate: row.release_date,
    isLatest: row.is_latest,
    platform: row.platform,
    fileSize: row.file_size,
    checksum: row.checksum,
  };
}

const categoryIcons: Record<Category, React.ElementType> = {
  FE: Monitor,
  BE: Server,
  DB: Database,
  MIDDLEWARE: GitBranch,
};

export function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [software, setSoftware] = useState<any[]>([]);
  const [categories, setCategories] = useState<Array<{ category: Category; count: number }>>([]);
  const [versionsMap, setVersionsMap] = useState<Map<string, { latest: any; previous: any[] }>>(new Map());
  const [isLoading, setIsLoading] = useState(true);
  const [filters, setFilters] = useState<SearchFilters>({
    query: searchParams.get('q') || '',
    category: (searchParams.get('category') as Category) || undefined,
  });
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [totalCount, setTotalCount] = useState(0);

  const loadSoftware = useCallback(async (pageNum = 1, append = false) => {
    try {
      setIsLoading(true);
      const response = await fetchAllSoftware(filters, pageNum);
      if (append) {
        setSoftware(prev => [...prev, ...response.data]);
      } else {
        setSoftware(response.data);
      }
      setHasMore(response.page < response.totalPages);
      setTotalCount(response.count);
      setPage(response.page);

      // Fetch versions for each software
      const versionPromises = response.data.map(async (s: any) => {
        const { data: versions } = await supabase
          .from('software_versions')
          .select('*')
          .eq('software_id', s.id)
          .order('release_date', { ascending: false });
        
        const transformedVersions = versions?.map(transformVersion) || [];
        const latestVersion = transformedVersions.find(v => v.isLatest) || transformedVersions[0] || null;
        const previousVersions = transformedVersions.filter(v => !v.isLatest).slice(0, 2);
        
        return { id: s.id, latest: latestVersion, previous: previousVersions };
      });
      const versionResults = await Promise.all(versionPromises);
      const newVersionsMap = new Map(versionResults.map(v => [v.id, v]));
      setVersionsMap(prev => new Map([...prev, ...newVersionsMap]));
    } catch (error) {
      console.error('Failed to load software:', error);
    } finally {
      setIsLoading(false);
    }
  }, [filters]);

  const loadCategories = useCallback(async () => {
    try {
      const cats = await fetchCategories();
      setCategories(cats);
    } catch (error) {
      console.error('Failed to load categories:', error);
    }
  }, []);

  useEffect(() => {
    loadCategories();
  }, [loadCategories]);

  useEffect(() => {
    setPage(1);
    loadSoftware(1, false);
  }, [filters, loadSoftware]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget as HTMLFormElement);
    const query = formData.get('query') as string;
    setFilters(prev => ({ ...prev, query: query || undefined }));
    setSearchParams({ q: query || '' }, { replace: true });
  };

  const handleCategoryChange = (category: Category | undefined) => {
    setFilters(prev => ({ ...prev, category }));
    const params: Record<string, string> = {};
    if (category) params.category = category;
    if (filters.query) params.q = filters.query;
    setSearchParams(params, { replace: true });
  };

  const handleTagFilter = (tag: string) => {
    setFilters(prev => ({
      ...prev,
      tags: prev.tags?.includes(tag) ? prev.tags.filter(t => t !== tag) : [...(prev.tags || []), tag],
    }));
  };

  const clearFilters = () => {
    setFilters({});
    setSearchParams({}, { replace: true });
  };

  const hasActiveFilters = filters.query || filters.category || (filters.tags && filters.tags.length > 0);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary-50 to-white dark:from-primary-900/20 dark:to-slate-900 py-16 sm:py-24">
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white tracking-tight mb-6">
              All Your Development Tools in One Place
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
              Discover, compare, and download the best software for frontend, backend, database, and middleware development.
              No more hunting across multiple websites.
            </p>

            <form onSubmit={handleSearch} className="flex gap-3 max-w-xl" role="search">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" aria-hidden="true" />
                <input
                  type="search"
                  name="query"
                  defaultValue={filters.query}
                  placeholder="Search for React, Node.js, PostgreSQL, Docker..."
                  className="w-full h-12 pl-12 pr-4 text-lg bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  aria-label="Search software"
                />
              </div>
              <Button type="submit" size="lg" className="whitespace-nowrap">
                Search
              </Button>
            </form>

            <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Popular categories">
              {CATEGORIES.map(cat => (
                <Button
                  key={cat.id}
                  variant={filters.category === cat.id ? 'primary' : 'outline'}
                  size="sm"
                  onClick={() => handleCategoryChange(filters.category === cat.id ? undefined : cat.id)}
                  className="whitespace-nowrap"
                >
                  {cat.name}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Background decoration */}
        <div className="absolute inset-0 -z-10 opacity-5" aria-hidden="true">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500 rounded-full blur-3xl" />
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-8 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">{totalCount || '—'}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Total Tools</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">{categories.length}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Categories</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">4</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Categories</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">100%</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Free & Open Source</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Filters */}
            <aside className="lg:w-64 flex-shrink-0">
              <div className="sticky top-24 space-y-6">
                {/* Category Filter */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold text-gray-900 dark:text-white">Categories</h3>
                    {filters.category && (
                      <Button variant="ghost" size="sm" onClick={() => handleCategoryChange(undefined)}>
                        <X className="h-3.5 w-3.5 mr-1" /> Clear
                      </Button>
                    )}
                  </div>
                  <div className="space-y-2" role="group" aria-label="Filter by category">
                    {CATEGORIES.map(cat => (
                      <label
                        key={cat.id}
                        className={cn(
                          'flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors',
                          filters.category === cat.id
                            ? 'bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-800'
                            : 'hover:bg-gray-100 dark:hover:bg-gray-800'
                        )}
                      >
                        <input
                          type="radio"
                          name="category"
                          value={cat.id}
                          checked={filters.category === cat.id}
                          onChange={() => handleCategoryChange(filters.category === cat.id ? undefined : cat.id)}
                          className="sr-only"
                        />
                        <div className={cn('flex h-5 w-5 items-center justify-center rounded', cat.bgColor)}>
                          {(() => {
                            const Icon = categoryIcons[cat.id];
                            return <Icon className="h-3 w-3" style={{ color: cat.color }} />;
                          })()}
                        </div>
                        <span className="font-medium text-gray-900 dark:text-white">{cat.name}</span>
                        <span className="ml-auto text-sm text-gray-500 dark:text-gray-400">
                          {categories.find(c => c.category === cat.id)?.count || 0}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Tags Filter */}
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Popular Tags</h3>
                  <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by tags">
                    {['ui', 'framework', 'runtime', 'database', 'cache', 'container', 'devops', 'api', 'orm', 'cli'].map(tag => (
                      <Badge
                        key={tag}
                        variant={filters.tags?.includes(tag) ? 'primary' : 'outline'}
                        onClick={() => handleTagFilter(tag)}
                        className="cursor-pointer"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 min-w-0">
              {/* Results Header */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {filters.category
                      ? `${CATEGORIES.find(c => c.id === filters.category)?.name} Tools`
                      : 'All Software'}
                    {filters.query && (
                      <span className="text-gray-500 dark:text-gray-400 font-normal ml-2">
                        matching &ldquo;{filters.query}&rdquo;
                      </span>
                    )}
                  </h2>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    {totalCount} {totalCount === 1 ? 'tool' : 'tools'} found
                  </p>
                </div>

                {hasActiveFilters && (
                  <Button variant="ghost" size="sm" onClick={clearFilters}>
                    <X className="h-3.5 w-3.5 mr-1" />
                    Clear all filters
                  </Button>
                )}
              </div>

              {/* Software Grid */}
              <SoftwareGrid
                softwareList={software}
                versionsMap={versionsMap}
                onDownload={version => {
                  window.open(version.downloadUrl, '_blank', 'noopener,noreferrer');
                }}
                isLoading={isLoading && page === 1}
                emptyMessage={filters.query
                  ? `No software found matching &ldquo;${filters.query}&rdquo;`
                  : 'No software found in this category.'}
              />

              {/* Load More */}
              {hasMore && !isLoading && (
                <div className="mt-8 text-center">
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => loadSoftware(page + 1, true)}
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin mr-2" />
                        Loading...
                      </>
                    ) : (
                      'Load More'
                    )}
                  </Button>
                </div>
              )}
            </main>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-12 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
          <CategorySection categories={categories} selectedCategory={filters.category} />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-600">
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Missing a Tool?</h2>
          <p className="text-primary-100 mb-8 max-w-2xl mx-auto">
            Help us make this the most comprehensive developer software directory. Submit new tools or report broken links.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://github.com/yasharth328/dev-software-hub/issues/new?template=new-software.yml"
              target="_blank"
              rel="noopener noreferrer"
              className="btn bg-white text-primary-600 hover:bg-primary-50 px-6 py-3"
            >
              Suggest New Software
            </a>
            <a
              href="https://github.com/yasharth328/dev-software-hub/issues/new?template=broken-link.yml"
              target="_blank"
              rel="noopener noreferrer"
              className="btn border-2 border-white text-white hover:bg-primary-700 px-6 py-3"
            >
              Report Broken Link
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}