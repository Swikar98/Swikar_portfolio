import {
  getCvEducation,
  getPortfolioExperiences,
  getPortfolioProfile,
  getStackItems,
} from '@/lib/db';
import CVGeneratorClient, { type CVData } from './CVGeneratorClient';

export const dynamic = 'force-dynamic';

export default async function CVGeneratorPage() {
  const [profile, experiences, stackItems, education] = await Promise.all([
    getPortfolioProfile(),
    getPortfolioExperiences(),
    getStackItems(),
    getCvEducation(),
  ]);

  const defaultProfile: CVData = {
    fullName: profile.fullName,
    email: profile.email,
    phone: profile.phone,
    address: profile.address,
    linkedin: profile.linkedin,
    website: profile.website,
    summary: profile.cvSummary,
    skills: stackItems.slice(0, 12).map((item) => item.name).join(', '),
    experiences: experiences.slice(0, 6).map((experience) => ({
      company: experience.company,
      position: experience.position,
      duration: experience.current
        ? `${experience.startDate} - Present`
        : `${experience.startDate} - ${experience.endDate ?? ''}`,
      description: experience.description,
    })),
    education,
  };

  return <CVGeneratorClient defaultProfile={defaultProfile} />;
}
