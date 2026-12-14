import { PackageSearch } from 'lucide-react';
import { SoftwareCard } from './SoftwareCard';
import type { Software, SoftwareVersion } from '../../types';

interface SoftwareGridProps {
  softwareList: Software[];
  versionsMap: Map<string, { latest: SoftwareVersion | null; previous: SoftwareVersion[] }>;
  onDownload: (version: SoftwareVersion) => void;
  isLoading?: boolean;
  emptyMessage?: string;
}

export function SoftwareGrid({
  softwareList,
  versionsMap,
  onDownload,
  isLoading = false,
  emptyMessage = 'No software found matching your criteria.',
}: SoftwareGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="animate-pulse">
            <div className="h-48 bg-gray-200 dark:bg-gray-700 rounded-xl" />
            <div className="mt-4 h-6 bg-gray-200 dark:bg-gray-700 rounded w-3/4" />
            <div className="mt-2 h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2" />
            <div className="mt-4 h-10 bg-gray-200 dark:bg-gray-700 rounded" />
          </div>
        ))}
      </div>
    );
  }

  if (softwareList.length === 0) {
    return (
      <div className="text-center py-16">
        <PackageSearch className="h-12 w-12 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No software found</h3>
        <p className="text-gray-500 dark:text-gray-400">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" role="list">
      {softwareList.map(software => {
        const versions = versionsMap.get(software.id) || { latest: null, previous: [] };
        return (
          <SoftwareCard
            key={software.id}
            software={software}
            latestVersion={versions.latest}
            previousVersions={versions.previous}
            onDownload={onDownload}
          />
        );
      })}
    </div>
  );
}