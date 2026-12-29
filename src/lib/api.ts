import { API_URL } from './siteConfig';

// Server-side fetch options
const fetchOptions: RequestInit = {
  cache: 'no-store', // For dynamic data
  // next: { revalidate: 60 }, // Uncomment for ISR (revalidate every 60 seconds)
};

// Generic fetch function for server-side
async function fetchAPI<T>(endpoint: string): Promise<T | null> {
  try {
    const res = await fetch(`${API_URL}${endpoint}`, fetchOptions);
    if (!res.ok) return null;
    return res.json();
  } catch (error) {
    console.error(`Error fetching ${endpoint}:`, error);
    return null;
  }
}

// Skills
export async function getSkills() {
  const data = await fetchAPI<{ skills: any[]; grouped: Record<string, any[]> }>('/skills');
  return {
    skills: data?.skills || [],
    grouped: data?.grouped || {},
  };
}

// Projects
export async function getProjects() {
  const data = await fetchAPI<{ projects: any[] } | any[]>('/projects');
  if (Array.isArray(data)) return data;
  return data?.projects || [];
}

// Blog posts
export async function getBlogPosts() {
  const data = await fetchAPI<{ posts: any[] } | any[]>('/blog');
  if (Array.isArray(data)) return data;
  return data?.posts || [];
}

// Single blog post
export async function getBlogPost(slug: string) {
  return fetchAPI<any>(`/blog/${slug}`);
}

// Education
export async function getEducation() {
  const data = await fetchAPI<{ education: any[] } | any[]>('/education');
  if (Array.isArray(data)) return data;
  return data?.education || [];
}

// Experience
export async function getExperience() {
  const data = await fetchAPI<{ experiences: any[] } | any[]>('/experience');
  if (Array.isArray(data)) return data;
  return data?.experiences || [];
}

// Messages
export async function getMessages() {
  const data = await fetchAPI<{ messages: any[] } | any[]>('/contact');
  if (Array.isArray(data)) return data;
  return data?.messages || [];
}

// Dashboard stats
export async function getDashboardStats() {
  const data = await fetchAPI<{
    projects: number;
    skills: number;
    experiences: number;
    education: number;
    messages: number;
    posts: number;
  }>('/stats');
  return data || {
    projects: 0,
    skills: 0,
    experiences: 0,
    education: 0,
    messages: 0,
    posts: 0,
  };
}

// Combined academic data (education + experience)
export async function getAcademicData() {
  const [education, experiences] = await Promise.all([
    getEducation(),
    getExperience(),
  ]);
  return { education, experiences };
}
