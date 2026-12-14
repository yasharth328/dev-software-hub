import { Link } from 'react-router-dom';
import { ExternalLink, GitBranch, Download, Tag, Calendar } from 'lucide-react';
import { Card, CardContent } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Dropdown } from '../ui/Dropdown';
import { Button } from '../ui/Button';
import { formatDate, formatFileSize, getCategoryColor, getLicenseColor } from '../../utils/helpers';
import type { Software, SoftwareVersion } from '../../types';

interface SoftwareCardProps {
  software: Software;
  latestVersion: SoftwareVersion | null;
  previousVersions: SoftwareVersion[];
  onDownload: (version: SoftwareVersion) => void;
}

export function SoftwareCard({ software, latestVersion, previousVersions, onDownload }: SoftwareCardProps) {
  const versionItems = [
    latestVersion && {
      label: `${latestVersion.version} (Latest)`,
      value: latestVersion.id,
      description: `Released ${formatDate(latestVersion.releaseDate)}${latestVersion.fileSize ? ` • ${formatFileSize(latestVersion.fileSize)}` : ''}`,
      icon: <Download className="h-4 w-4" />,
    },
    ...previousVersions.slice(0, 2).map(v => ({
      label: v.version,
      value: v.id,
      description: `Released ${formatDate(v.releaseDate)}${v.fileSize ? ` • ${formatFileSize(v.fileSize)}` : ''}`,
      icon: <Download className="h-4 w-4" />,
    })),
  ].filter(Boolean) as { label: string; value: string; description: string; icon: React.ReactNode }[];

  return (
    <Card variant="outlined" hover className="h-full flex flex-col animate-in min-h-[420px]">
      <CardContent className="flex-1 flex flex-col p-0">
        <div className="p-6">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0">
              {software.logoUrl ? (
                <img
                  src={software.logoUrl}
                  alt={`${software.name} logo`}
                  className="h-14 w-14 rounded-lg object-cover"
                  loading="lazy"
                />
              ) : (
                <div className="h-14 w-14 rounded-lg bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
                  <span className="text-2xl font-bold text-gray-600 dark:text-gray-300">
                    {software.name.charAt(0)}
                  </span>
                </div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-2">
                <Link
                  to={`/software/${software.slug}`}
                  className="text-xl font-semibold text-gray-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-400 transition-colors truncate block"
                >
                  {software.name}
                </Link>
                <Badge variant="outline" className={getCategoryColor(software.category)}>
                  {software.category}
                </Badge>
              </div>
              <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-2 mb-3">
                {software.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {software.tags.slice(0, 4).map(tag => (
                  <Badge key={tag} variant="default" className="bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300">
                    <Tag className="h-3 w-3 mr-1" />
                    {tag}
                  </Badge>
                ))}
                {software.tags.length > 4 && (
                  <Badge variant="outline" className="text-gray-500">
                    +{software.tags.length - 4} more
                  </Badge>
                )}
              </div>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
              <span className="flex items-center gap-1" style={{ color: 'var(--tw-text-opacity)' }}>
                <Calendar className="h-3.5 w-3.5" />
                Updated {formatDate(software.updatedAt)}
              </span>
              <span className={getLicenseColor(software.license)}>
                {software.license}
              </span>
            </div>
          </div>
        </div>

        <div className="p-6 pt-0 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <Dropdown
              items={versionItems}
              placeholder="Select version"
              onSelect={(value, item) => {
                const version = [...(latestVersion ? [latestVersion] : []), ...previousVersions].find(v => v.id === value);
                if (version) onDownload(version);
              }}
              selectedValue={latestVersion?.id}
              width="trigger"
            >
              <Button variant="primary" size="sm" className="flex-1" disabled={!latestVersion}>
                <Download className="h-4 w-4 mr-1.5" />
                {latestVersion ? `Download ${latestVersion.version}` : 'No downloads'}
              </Button>
            </Dropdown>

            <div className="flex gap-2">
              <a
                href={software.website}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost size-sm"
                aria-label={`Visit ${software.name} website`}
              >
                <ExternalLink className="h-4 w-4" />
              </a>
              {software.repository && (
                <a
                  href={software.repository}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost size-sm"
                  aria-label={`View ${software.name} on GitHub`}
                >
                  <GitBranch className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}