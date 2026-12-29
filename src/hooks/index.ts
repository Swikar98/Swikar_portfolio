// Auth hook
export { useAuth } from './useAuth';

// Legacy hooks (useState/useEffect based)
export {
  useFetch,
  useSkills,
  useProjects,
  useBlogPosts,
  useBlogPost,
  useEducation,
  useExperience,
  useMessages,
  useDashboardStats,
} from './useFetch';

// TanStack Query hooks (recommended)
export {
  useSkillsQuery,
  useSkillMutation,
  useDeleteSkillMutation,
  useProjectsQuery,
  useProjectMutation,
  useDeleteProjectMutation,
  useBlogPostsQuery,
  useBlogPostQuery,
  useBlogPostMutation,
  useDeleteBlogPostMutation,
  useEducationQuery,
  useEducationMutation,
  useDeleteEducationMutation,
  useExperienceQuery,
  useExperienceMutation,
  useDeleteExperienceMutation,
  useMessagesQuery,
  useDeleteMessageMutation,
  useDashboardStatsQuery,
} from './useQuery';
