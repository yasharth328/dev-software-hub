import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ExternalLink, GitBranch, Download, Calendar, Tag, Copy, Check, AlertTriangle, Monitor, Server, Database } from 'lucide-react';
import { formatDate, formatFileSize, copyToClipboard, getLicenseColor, cn } from '../utils/helpers';
import { fetchSoftwareWithVersions } from '../lib/api';
import { mockFetchSoftwareWithVersions } from '../lib/mockData';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { CATEGORIES } from '../types';
import type { Software, SoftwareVersion } from '../types';
import { isSupabaseConfigured } from '../lib/supabase';

const categoryIcons: Record<string, React.ElementType> = {
  FE: Monitor,
  BE: Server,
  DB: Database,
  MIDDLEWARE: GitBranch,
};

export function SoftwareDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [software, setSoftware] = useState<Software | null>(null);
  const [versions, setVersions] = useState<SoftwareVersion[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedVersion, setSelectedVersion] = useState<SoftwareVersion | null>(null);
  const [showVersionModal, setShowVersionModal] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) return;

    const loadData = async () => {
      try {
        setIsLoading(true);
        const useMock = !isSupabaseConfigured();
        const data = useMock 
          ? await mockFetchSoftwareWithVersions(slug)
          : await fetchSoftwareWithVersions(slug);
        if (data) {
          setSoftware(data);
          setVersions(data.versions);
          setSelectedVersion(data.latestVersion);
        } else {
          setError('Software not found');
        }
      } catch (err) {
        setError('Failed to load software details');
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, [slug]);

  const handleDownload = (version: SoftwareVersion) => {
    window.open(version.downloadUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCopyLink = async (url: string) => {
    await copyToClipboard(url);
    setCopied(url);
    setTimeout(() => setCopied(null), 2000);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-slate-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary-500 border-t-transparent" />
      </div>
    );
  }

  if (error || !software) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-slate-900 flex items-center justify-center">
        <div className="text-center p-8">
          <AlertTriangle className="h-16 w-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Software Not Found</h1>
          <p className="text-gray-500 dark:text-gray-400 mb-6">{error || 'The requested software could not be found.'}</p>
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-lg px-6 py-3 text-base font-medium bg-primary-600 text-white hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const categoryInfo = CATEGORIES.find(c => c.id === software.category);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
      {/* Breadcrumb */}
      <nav className="border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900" aria-label="Breadcrumb">
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <ol className="flex items-center gap-2 text-sm" role="list">
            <li>
              <Link to="/" className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">
                Home
              </Link>
            </li>
            <li className="text-gray-300 dark:text-gray-600" aria-hidden="true">/</li>
            <li>
              <Link
                to={`/?category=${software.category}`}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              >
                {categoryInfo?.name}
              </Link>
            </li>
            <li className="text-gray-300 dark:text-gray-600" aria-hidden="true">/</li>
            <li className="text-gray-900 dark:text-white font-medium truncate max-w-xs" aria-current="page">
              {software.name}
            </li>
          </ol>
        </div>
      </nav>

      {/* Main Content */}
      <main className="py-8">
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    {software.logoUrl ? (
                      <img
                        src={software.logoUrl}
                        alt={`${software.name} logo`}
                        className="h-20 w-20 rounded-xl object-cover"
                      />
                    ) : (
                      <div className="h-20 w-20 rounded-xl bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
                        <span className="text-4xl font-bold text-gray-600 dark:text-gray-300">
                          {software.name.charAt(0)}
                        </span>
                      </div>
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{software.name}</h1>
                      <Badge className={cn(getLicenseColor(software.license), 'text-xs')}>
                        {software.license}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-gray-500 dark:text-gray-400">
                      <Badge variant="outline" className={categoryInfo?.bgColor}>
                        {(() => {
                          const Icon = categoryIcons[software.category];
                          return Icon ? <Icon className="h-3 w-3 mr-1" style={{ color: categoryInfo?.color }} /> : null;
                        })()}
                        {software.category}
                      </Badge>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        Updated {formatDate(software.updatedAt)}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={software.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Website
                  </a>
                  {software.repository && (
                    <a
                      href={software.repository}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary"
                    >
                      <GitBranch className="h-4 w-4 mr-2" />
                      Repository
                    </a>
                  )}
                </div>
              </div>

              {/* Description */}
              <Card variant="outlined">
                <CardContent className="pt-6">
                  <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
                    {software.longDescription || software.description}
                  </p>
                </CardContent>
              </Card>

              {/* Tags */}
              {software.tags.length > 0 && (
                <Card variant="outlined">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Tag className="h-5 w-5 text-gray-400" />
                      <h3 className="font-semibold text-gray-900 dark:text-white">Tags</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {software.tags.map(tag => (
                        <Badge key={tag} variant="default" className="bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Versions */}
              <Card variant="outlined">
                <CardHeader>
                  <CardTitle>Download Versions</CardTitle>
                  <CardDescription>
                    Latest version and previous 2 releases. Click to download or copy link.
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="space-y-3">
                    {versions.slice(0, 3).map((version, index) => (
                      <VersionRow
                        key={version.id}
                        version={version}
                        isLatest={index === 0 && version.isLatest}
                        onDownload={handleDownload}
                        onCopyLink={handleCopyLink}
                        copied={copied === version.downloadUrl}
                      />
                    ))}
                    {versions.length > 3 && (
                      <Button
                        variant="ghost"
                        className="w-full"
                        onClick={() => setShowVersionModal(true)}
                      >
                        View all {versions.length} versions
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Quick Actions */}
              <Card variant="outlined">
                <CardContent className="pt-6">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h3>
                  <div className="space-y-2">
                    <a
                      href={software.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                    >
                      <ExternalLink className="h-5 w-5 text-gray-400" />
                      <span className="text-gray-700 dark:text-gray-300">Visit Website</span>
                    </a>
                    {software.repository && (
                      <a
                        href={software.repository}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                      >
                        <GitBranch className="h-5 w-5 text-gray-400" />
                        <span className="text-gray-700 dark:text-gray-300">View Repository</span>
                      </a>
                    )}
                    <button
                      onClick={() => handleDownload(selectedVersion!)}
                      disabled={!selectedVersion}
                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors w-full text-left disabled:opacity-50"
                    >
                      <Download className="h-5 w-5 text-gray-400" />
                      <span className="text-gray-700 dark:text-gray-300">
                        Download {selectedVersion?.version || 'Latest'}
                      </span>
                    </button>
                    <button
                      onClick={() => handleCopyLink(selectedVersion?.downloadUrl || '')}
                      disabled={!selectedVersion}
                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors w-full text-left disabled:opacity-50"
                    >
                      <Copy className="h-5 w-5 text-gray-400" />
                      <span className="text-gray-700 dark:text-gray-300">Copy Download Link</span>
                    </button>
                  </div>
                </CardContent>
              </Card>

              {/* Info */}
              <Card variant="outlined">
                <CardContent className="pt-6">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Information</h3>
                  <dl className="space-y-4 text-sm">
                    <div>
                      <dt className="text-gray-500 dark:text-gray-400">Category</dt>
                      <dd className="font-medium text-gray-900 dark:text-white capitalize">
                        {categoryInfo?.name}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-gray-500 dark:text-gray-400">License</dt>
                      <dd className="font-medium text-gray-900 dark:text-white">
                        <Badge className={getLicenseColor(software.license)}>{software.license}</Badge>
                      </dd>
                    </div>
                    <div>
                      <dt className="text-gray-500 dark:text-gray-400">Total Versions</dt>
                      <dd className="font-medium text-gray-900 dark:text-white">{versions.length}</dd>
                    </div>
                    <div>
                      <dt className="text-gray-500 dark:text-gray-400">Latest Release</dt>
                      <dd className="font-medium text-gray-900 dark:text-white">
                        {selectedVersion ? formatDate(selectedVersion.releaseDate) : '—'}
                      </dd>
                    </div>
                  </dl>
                </CardContent>
              </Card>

              {/* Report Issue */}
              <Card variant="outlined" className="bg-primary-50 dark:bg-primary-900/20 border-primary-200 dark:border-primary-800">
                <CardContent className="pt-6">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Found an Issue?</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    Help us keep this directory accurate. Report broken links or outdated versions.
                  </p>
                  <a
                    href={`https://github.com/yasharth328/dev-software-hub/issues/new?template=broken-link.yml&title=[Broken%20Link]%20${encodeURIComponent(software.name)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary w-full text-sm"
                  >
                    Report Broken Link
                  </a>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      {/* All Versions Modal */}
      <Modal
        isOpen={showVersionModal}
        onClose={() => setShowVersionModal(false)}
        title="All Versions"
        size="lg"
      >
        <div className="space-y-3 max-h-96 overflow-auto">
          {versions.map((version, index) => (
            <VersionRow
              key={version.id}
              version={version}
              isLatest={index === 0 && version.isLatest}
              onDownload={handleDownload}
              onCopyLink={handleCopyLink}
              copied={copied === version.downloadUrl}
              compact
            />
          ))}
        </div>
      </Modal>
    </div>
  );
}

interface VersionRowProps {
  version: SoftwareVersion;
  isLatest: boolean;
  onDownload: (version: SoftwareVersion) => void;
  onCopyLink: (url: string) => void;
  copied: boolean;
  compact?: boolean;
}

function VersionRow({ version, isLatest, onDownload, onCopyLink, copied, compact }: VersionRowProps) {
  return (
    <div
      className={cn(
        'flex items-center gap-4 p-4 rounded-lg border transition-colors',
        isLatest
          ? 'bg-primary-50 dark:bg-primary-900/20 border-primary-200 dark:border-primary-800'
          : 'border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800'
      )}
    >
      <div className={cn('flex-shrink-0 w-20 text-center', compact && 'w-16')}>
        <span className={cn(
          'inline-flex items-center justify-center px-2 py-1 rounded-full text-xs font-medium',
          isLatest
            ? 'bg-primary-100 text-primary-800 dark:bg-primary-900/30 dark:text-primary-300'
            : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'
        )}>
          {version.version}
        </span>
        {isLatest && (
          <span className="block mt-1 text-xs text-primary-600 dark:text-primary-400 font-medium">Latest</span>
        )}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
          <span className="flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            {formatDate(version.releaseDate)}
          </span>
          {version.platform && (
            <span className="flex items-center gap-1">
              <span className="px-1.5 py-0.5 rounded text-xs bg-gray-100 dark:bg-gray-700">
                {version.platform}
              </span>
            </span>
          )}
          {version.fileSize && (
            <span className="flex items-center gap-1">
              {formatFileSize(version.fileSize)}
            </span>
          )}
        </div>
        {version.releaseNotes && !compact && (
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
            {version.releaseNotes}
          </p>
        )}
      </div>

      <div className="flex items-center gap-2 flex-shrink-0">
        <Button
          size="sm"
          variant={isLatest ? 'primary' : 'secondary'}
          onClick={() => onDownload(version)}
          disabled={compact}
        >
          <Download className="h-3.5 w-3.5 mr-1.5" />
          {compact ? 'Download' : `Download ${version.version}`}
        </Button>
        <Button
          size="sm"
          variant="ghost"
          onClick={() => onCopyLink(version.downloadUrl)}
          aria-label={copied ? 'Copied!' : `Copy ${version.version} download link`}
        >
          {copied ? (
            <Check className="h-4 w-4 text-green-500" />
          ) : (
            <Copy className="h-4 w-4" />
          )}
        </Button>
      </div>
    </div>
  );
}