import { supabase, isSupabaseConfigured } from './supabase';
import type {
  Software,
  SoftwareVersion,
  SoftwareWithVersions,
  Category,
  SearchFilters,
  PaginatedResponse,
} from '../types';

const PAGE_SIZE = 20;

// Transform database row to Software type
function transformSoftware(row: any): Software {
  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    description: row.description,
    longDescription: row.long_description,
    category: row.category,
    tags: row.tags || [],
    website: row.website,
    repository: row.repository,
    license: row.license,
    logoUrl: row.logo_url,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    isActive: row.is_active,
  };
}

function transformVersion(row: any): SoftwareVersion {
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

export async function fetchSoftwareByCategory(
  category: Category,
  page = 1,
  pageSize = PAGE_SIZE
): Promise<PaginatedResponse<Software>> {
  if (!isSupabaseConfigured()) {
    return { data: [], count: 0, page, pageSize, totalPages: 0 };
  }

  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;

  const { data, error, count } = await supabase
    .from('software')
    .select('*', { count: 'exact' })
    .eq('category', category)
    .eq('is_active', true)
    .order('name', { ascending: true })
    .range(from, to);

  if (error) throw error;

  return {
    data: data?.map(transformSoftware) || [],
    count: count || 0,
    page,
    pageSize,
    totalPages: Math.ceil((count || 0) / pageSize),
  };
}

export async function fetchAllSoftware(
  filters: SearchFilters = {},
  page = 1,
  pageSize = PAGE_SIZE
): Promise<PaginatedResponse<Software>> {
  if (!isSupabaseConfigured()) {
    return { data: [], count: 0, page, pageSize, totalPages: 0 };
  }

  let query = supabase
    .from('software')
    .select('*', { count: 'exact' })
    .eq('is_active', true)
    .order('name', { ascending: true });

  if (filters.query) {
    query = query.or(`name.ilike.%${filters.query}%,description.ilike.%${filters.query}%`);
  }

  if (filters.category) {
    query = query.eq('category', filters.category);
  }

  if (filters.tags && filters.tags.length > 0) {
    query = query.overlaps('tags', filters.tags);
  }

  if (filters.license) {
    query = query.ilike('license', `%${filters.license}%`);
  }

  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;
  query = query.range(from, to);

  const { data, error, count } = await query;

  if (error) throw error;

  return {
    data: data?.map(transformSoftware) || [],
    count: count || 0,
    page,
    pageSize,
    totalPages: Math.ceil((count || 0) / pageSize),
  };
}

export async function fetchSoftwareWithVersions(slug: string): Promise<SoftwareWithVersions | null> {
  if (!isSupabaseConfigured()) {
    return null;
  }

  const { data: software, error: softwareError } = await supabase
    .from('software')
    .select('*')
    .eq('slug', slug)
    .eq('is_active', true)
    .single();

  if (softwareError || !software) return null;

  const { data: versions, error: versionsError } = await supabase
    .from('software_versions')
    .select('*')
    .eq('software_id', software.id)
    .order('release_date', { ascending: false });

  if (versionsError) throw versionsError;

  const transformedVersions = versions?.map(transformVersion) || [];
  const latestVersion = transformedVersions.find(v => v.isLatest) || transformedVersions[0] || null;
  const previousVersions = transformedVersions.filter(v => !v.isLatest).slice(0, 2);

  return {
    ...transformSoftware(software),
    versions: transformedVersions,
    latestVersion,
    previousVersions,
  };
}

export async function fetchSoftwareBySlug(slug: string): Promise<Software | null> {
  if (!isSupabaseConfigured()) {
    return null;
  }

  const { data, error } = await supabase
    .from('software')
    .select('*')
    .eq('slug', slug)
    .eq('is_active', true)
    .single();

  if (error || !data) return null;

  return transformSoftware(data);
}

export async function fetchCategories(): Promise<{ category: Category; count: number }[]> {
  if (!isSupabaseConfigured()) {
    return [];
  }

  const { data, error } = await supabase
    .from('software')
    .select('category', { count: 'exact' })
    .eq('is_active', true);

  if (error) throw error;

  const counts = data?.reduce((acc, item) => {
    const cat = item.category as Category;
    acc[cat] = (acc[cat] || 0) + 1;
    return acc;
  }, {} as Record<Category, number>) || {};

  return Object.entries(counts).map(([category, count]) => ({
    category: category as Category,
    count,
  }));
}

export async function fetchAllTags(): Promise<string[]> {
  if (!isSupabaseConfigured()) {
    return [];
  }

  const { data, error } = await supabase
    .from('software')
    .select('tags')
    .eq('is_active', true);

  if (error) throw error;

  const allTags = data?.flatMap(item => item.tags || []) || [];
  return [...new Set(allTags)].sort();
}

export async function submitContribution(contribution: {
  type: 'new_software' | 'update' | 'report_broken_link';
  softwareName: string;
  softwareUrl?: string;
  category?: Category;
  description: string;
  reporterEmail?: string;
  reporterGithub?: string;
}): Promise<{ success: boolean; error?: string }> {
  if (!isSupabaseConfigured()) {
    return { success: false, error: 'Supabase not configured' };
  }

  const { error } = await supabase.from('contributions').insert({
    ...contribution,
    status: 'pending',
  });

  if (error) {
    return { success: false, error: error.message };
  }

  return { success: true };
}