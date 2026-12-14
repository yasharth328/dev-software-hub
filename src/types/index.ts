export type Category = 'FE' | 'BE' | 'DB' | 'MIDDLEWARE';

export interface CategoryInfo {
  id: Category;
  name: string;
  description: string;
  icon: string;
  color: string;
  bgColor: string;
}

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'FE',
    name: 'Frontend',
    description: 'UI frameworks, libraries, build tools, and frontend utilities',
    icon: 'Monitor',
    color: 'text-blue-600 dark:text-blue-400',
    bgColor: 'bg-blue-100 dark:bg-blue-900/30',
  },
  {
    id: 'BE',
    name: 'Backend',
    description: 'Server frameworks, APIs, runtime environments, and backend tools',
    icon: 'Server',
    color: 'text-green-600 dark:text-green-400',
    bgColor: 'bg-green-100 dark:bg-green-900/30',
  },
  {
    id: 'DB',
    name: 'Database',
    description: 'Relational, NoSQL, NewSQL, and database management tools',
    icon: 'Database',
    color: 'text-purple-600 dark:text-purple-400',
    bgColor: 'bg-purple-100 dark:bg-purple-900/30',
  },
  {
    id: 'MIDDLEWARE',
    name: 'Middleware',
    description: 'Message queues, API gateways, service mesh, and integration tools',
    icon: 'GitBranch',
    color: 'text-orange-600 dark:text-orange-400',
    bgColor: 'bg-orange-100 dark:bg-orange-900/30',
  },
];

export interface Software {
  id: string;
  name: string;
  slug: string;
  description: string;
  longDescription?: string;
  category: Category;
  tags: string[];
  website: string;
  repository?: string;
  license: string;
  logoUrl?: string;
  createdAt: string;
  updatedAt: string;
  isActive: boolean;
}

export interface SoftwareVersion {
  id: string;
  softwareId: string;
  version: string;
  downloadUrl: string;
  releaseNotes?: string;
  releaseDate: string;
  isLatest: boolean;
  platform?: string;
  fileSize?: string;
  checksum?: string;
}

export interface SoftwareWithVersions extends Software {
  versions: SoftwareVersion[];
  latestVersion: SoftwareVersion | null;
  previousVersions: SoftwareVersion[];
}

export interface SearchFilters {
  query?: string;
  category?: Category;
  tags?: string[];
  license?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  count: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface Contribution {
  id: string;
  type: 'new_software' | 'update' | 'report_broken_link';
  softwareName: string;
  softwareUrl?: string;
  category?: Category;
  description: string;
  reporterEmail?: string;
  reporterGithub?: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
}