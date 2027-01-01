'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

const apiUrl = (endpoint: string) =>
  endpoint.startsWith('/api/') ? endpoint : `/api${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`;

// Generic fetch function
async function fetchData<T>(endpoint: string): Promise<T> {
  const res = await fetch(apiUrl(endpoint));
  if (!res.ok) throw new Error('Failed to fetch');
  return res.json();
}

// Generic mutation function
async function mutateData<T>(
  endpoint: string,
  method: 'POST' | 'PUT' | 'DELETE',
  data?: any
): Promise<T> {
  const res = await fetch(apiUrl(endpoint), {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: data ? JSON.stringify(data) : undefined,
  });
  if (!res.ok) throw new Error('Failed to mutate');
  return res.json();
}

// Skills
export function useSkillsQuery() {
  return useQuery({
    queryKey: ['skills'],
    queryFn: () => fetchData<{ skills: any[]; grouped: Record<string, any[]> }>('/skills'),
  });
}

export function useSkillMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: { id?: string; skill: any }) =>
      data.id
        ? mutateData(`/skills/${encodeURIComponent(data.id)}`, 'PUT', data.skill)
        : mutateData('/skills', 'POST', data.skill),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['skills'] }),
  });
}

export function useDeleteSkillMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => mutateData(`/skills/${encodeURIComponent(id)}`, 'DELETE'),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['skills'] }),
  });
}

// Projects
export function useProjectsQuery() {
  return useQuery({
    queryKey: ['projects'],
    queryFn: () => fetchData<any[]>('/projects'),
  });
}

export function useProjectMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: { slug?: string; project: any }) =>
      data.slug
        ? mutateData(`/projects/${encodeURIComponent(data.slug)}`, 'PUT', data.project)
        : mutateData('/projects', 'POST', data.project),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['projects'] }),
  });
}

export function useDeleteProjectMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (slug: string) => mutateData(`/projects/${encodeURIComponent(slug)}`, 'DELETE'),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['projects'] }),
  });
}

// Blog Posts
export function useBlogPostsQuery() {
  return useQuery({
    queryKey: ['posts'],
    queryFn: () => fetchData<any[]>('/blog'),
  });
}

export function useBlogPostQuery(slug: string) {
  return useQuery({
    queryKey: ['post', slug],
    queryFn: () => fetchData<any>(`/blog/${slug}`),
    enabled: !!slug,
  });
}

export function useBlogPostMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: { slug?: string; post: any }) =>
      data.slug
        ? mutateData(`/blog/${encodeURIComponent(data.slug)}`, 'PUT', data.post)
        : mutateData('/blog', 'POST', data.post),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['posts'] }),
  });
}

export function useDeleteBlogPostMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (slug: string) => mutateData(`/blog/${encodeURIComponent(slug)}`, 'DELETE'),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['posts'] }),
  });
}

// Education
export function useEducationQuery() {
  return useQuery({
    queryKey: ['education'],
    queryFn: () => fetchData<any[]>('/education'),
  });
}

export function useEducationMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: { id?: string; education: any }) =>
      data.id
        ? mutateData(`/education/${data.id}`, 'PUT', data.education)
        : mutateData('/education', 'POST', data.education),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['education'] }),
  });
}

export function useDeleteEducationMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => mutateData(`/education/${id}`, 'DELETE'),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['education'] }),
  });
}

// Experience
export function useExperienceQuery() {
  return useQuery({
    queryKey: ['experience'],
    queryFn: () => fetchData<any[]>('/experience'),
  });
}

export function useExperienceMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: { id?: string; experience: any }) =>
      data.id
        ? mutateData(`/experience/${data.id}`, 'PUT', data.experience)
        : mutateData('/experience', 'POST', data.experience),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['experience'] }),
  });
}

export function useDeleteExperienceMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => mutateData(`/experience/${id}`, 'DELETE'),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['experience'] }),
  });
}

// Messages
export function useMessagesQuery() {
  return useQuery({
    queryKey: ['messages'],
    queryFn: () => fetchData<any[]>('/contact'),
  });
}

export function useDeleteMessageMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => mutateData(`/contact/${id}`, 'DELETE'),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['messages'] }),
  });
}

// Dashboard Stats
export function useDashboardStatsQuery() {
  return useQuery({
    queryKey: ['stats'],
    queryFn: () =>
      fetchData<{
        projects: number;
        skills: number;
        experiences: number;
        education: number;
        messages: number;
        posts: number;
      }>('/stats'),
  });
}
