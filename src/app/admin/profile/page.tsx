'use client';

import { useEffect, useState } from 'react';
import { Pencil, Trash2, X } from 'lucide-react';

interface Profile {
  title: string;
  fullText: string;
  contactInfo: string;
  fullName: string;
  email: string;
  phone: string;
  address: string;
  linkedin: string;
  website: string;
  cvSummary: string;
}

interface SocialLink {
  name: string;
  url: string;
}

interface EmailSettings {
  configured: boolean;
  missingSettings: string[];
  sender: string | null;
  recipient: string;
}

const emptyProfile: Profile = {
  title: '',
  fullText: '',
  contactInfo: '',
  fullName: '',
  email: '',
  phone: '',
  address: '',
  linkedin: '',
  website: '',
  cvSummary: '',
};

export default function ProfilePage() {
  const [profile, setProfile] = useState<Profile>(emptyProfile);
  const [links, setLinks] = useState<SocialLink[]>([]);
  const [emailSettings, setEmailSettings] = useState<EmailSettings | null>(null);
  const [newLink, setNewLink] = useState<SocialLink>({ name: '', url: '' });
  const [editingName, setEditingName] = useState<string | null>(null);
  const [editingLink, setEditingLink] = useState<SocialLink>({ name: '', url: '' });
  const [loading, setLoading] = useState(true);
  const [savingProfile, setSavingProfile] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    void loadProfileData();
  }, []);

  const loadProfileData = async () => {
    try {
      const [profileResponse, linksResponse, emailResponse] = await Promise.all([
        fetch('/api/profile'),
        fetch('/api/social-links'),
        fetch('/api/email-notifications', {
          headers: { Authorization: `Bearer ${getToken()}` },
        }),
      ]);
      if (!profileResponse.ok || !linksResponse.ok || !emailResponse.ok) {
        throw new Error('Unable to load profile data');
      }
      const [profileData, linksData, emailData] = await Promise.all([
        profileResponse.json(),
        linksResponse.json(),
        emailResponse.json(),
      ]);
      setProfile(profileData);
      setLinks(linksData.links || []);
      setEmailSettings(emailData);
      setError('');
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : 'Unable to load profile data');
    } finally {
      setLoading(false);
    }
  };

  const getToken = () => localStorage.getItem('adminToken');

  const saveProfile = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSavingProfile(true);
    setError('');
    setSuccess('');
    try {
      const response = await fetch('/api/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${getToken()}`,
        },
        body: JSON.stringify(profile),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Unable to save profile');
      setProfile(result);
      setSuccess('Profile saved. Public pages will show the updated information on reload.');
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : 'Unable to save profile');
    } finally {
      setSavingProfile(false);
    }
  };

  const saveSocialLink = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const isEditing = editingName !== null;
    const target = isEditing ? editingLink : newLink;
    setError('');
    setSuccess('');
    try {
      const response = await fetch(
        isEditing ? `/api/social-links/${encodeURIComponent(editingName)}` : '/api/social-links',
        {
          method: isEditing ? 'PUT' : 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${getToken()}`,
          },
          body: JSON.stringify(target),
        }
      );
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Unable to save social link');
      setEditingName(null);
      setEditingLink({ name: '', url: '' });
      setNewLink({ name: '', url: '' });
      await loadProfileData();
      setSuccess('Social link saved.');
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : 'Unable to save social link');
    }
  };

  const removeSocialLink = async (name: string) => {
    setError('');
    setSuccess('');
    try {
      const response = await fetch(`/api/social-links/${encodeURIComponent(name)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${getToken()}` },
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Unable to delete social link');
      setLinks((currentLinks) => currentLinks.filter((link) => link.name !== name));
      setSuccess('Social link deleted.');
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : 'Unable to delete social link');
    }
  };

  if (loading) {
    return <div className="text-white/60">Loading profile...</div>;
  }

  const inputClass =
    'w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white focus:border-purple-500 focus:outline-none';

  return (
    <div className="max-w-5xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Profile</h1>
        <p className="text-white/60">Edit public profile details and social links.</p>
      </div>

      {error && <p role="alert" className="text-red-400">{error}</p>}
      {success && <p role="status" className="text-green-400">{success}</p>}

      <form onSubmit={saveProfile} className="space-y-5 rounded-2xl border border-white/10 bg-white/5 p-6">
        <div className="grid gap-5 md:grid-cols-2">
          {([
            ['fullName', 'Full name'],
            ['title', 'Title'],
            ['email', 'Email'],
            ['phone', 'Phone'],
            ['address', 'Address'],
            ['linkedin', 'LinkedIn URL'],
            ['website', 'Website URL'],
          ] as const).map(([field, label]) => (
            <label key={field} className="block text-sm text-white/70">
              {label}
              <input
                className={`${inputClass} mt-2`}
                value={profile[field]}
                onChange={(event) => setProfile({ ...profile, [field]: event.target.value })}
              />
            </label>
          ))}
          {([
            ['cvSummary', 'Short summary'],
            ['fullText', 'About text'],
            ['contactInfo', 'Contact information'],
          ] as const).map(([field, label]) => (
            <label key={field} className="block text-sm text-white/70 md:col-span-2">
              {label}
              <textarea
                className={`${inputClass} mt-2 min-h-24`}
                value={profile[field]}
                onChange={(event) => setProfile({ ...profile, [field]: event.target.value })}
              />
            </label>
          ))}
        </div>
        <button
          type="submit"
          disabled={savingProfile}
          className="rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 px-5 py-3 font-medium text-white disabled:opacity-50"
        >
          {savingProfile ? 'Saving...' : 'Save Profile'}
        </button>
      </form>

      <section className="space-y-3 rounded-2xl border border-purple-500/20 bg-gradient-to-r from-purple-500/10 to-pink-500/10 p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-white">Contact email notifications</h2>
            <p className="text-sm text-white/60">
              New contact messages are sent from {emailSettings?.sender || 'your Gmail account'} to{' '}
              {emailSettings?.recipient || profile.email}
            </p>
          </div>
          <span className="rounded-full border border-purple-400/30 bg-purple-500/20 px-3 py-1 text-sm text-purple-100">
            {emailSettings?.configured ? 'Configured' : 'Setup required'}
          </span>
        </div>
        {!emailSettings?.configured && (
          <div className="space-y-2">
            <p className="text-sm text-white/70">
              Add the missing variables to the deployment environment. In Google Cloud, enable
              the Gmail API and authorize the profile Gmail account with the gmail.send scope.
              Credentials stay out of the Admin UI.
            </p>
            {emailSettings?.missingSettings.length ? (
              <p className="text-sm text-pink-200">
                Missing: {emailSettings.missingSettings.join(', ')}
              </p>
            ) : (
              <p className="text-sm text-pink-200">
                Make sure the refresh token belongs to {emailSettings?.recipient || profile.email}.
              </p>
            )}
          </div>
        )}
      </section>

      <section className="space-y-5 rounded-2xl border border-white/10 bg-white/5 p-6">
        <div>
          <h2 className="text-xl font-bold text-white">Social links</h2>
          <p className="text-sm text-white/60">These links appear on the public portfolio.</p>
        </div>

        <div className="space-y-3">
          {links.map((link) => (
            <div key={link.name} className="flex flex-wrap items-center gap-3 rounded-xl bg-black/20 p-3">
              {editingName === link.name ? (
                <form onSubmit={saveSocialLink} className="flex flex-1 flex-wrap gap-3">
                  <input
                    aria-label="Social link name"
                    className={`${inputClass} min-w-40 flex-1`}
                    value={editingLink.name}
                    onChange={(event) => setEditingLink({ ...editingLink, name: event.target.value })}
                    required
                  />
                  <input
                    aria-label="Social link URL"
                    className={`${inputClass} min-w-60 flex-[2]`}
                    value={editingLink.url}
                    onChange={(event) => setEditingLink({ ...editingLink, url: event.target.value })}
                    required
                  />
                  <button type="submit" className="text-green-400">Save</button>
                  <button type="button" onClick={() => setEditingName(null)} className="text-white/60">
                    <X className="h-5 w-5" />
                  </button>
                </form>
              ) : (
                <>
                  <span className="min-w-32 font-medium text-white">{link.name}</span>
                  <a href={link.url} target="_blank" rel="noreferrer" className="min-w-60 flex-1 truncate text-cyan-400">
                    {link.url}
                  </a>
                  <button
                    type="button"
                    aria-label={`Edit ${link.name}`}
                    onClick={() => {
                      setEditingName(link.name);
                      setEditingLink(link);
                    }}
                    className="text-blue-400"
                  >
                    <Pencil className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label={`Delete ${link.name}`}
                    onClick={() => void removeSocialLink(link.name)}
                    className="text-red-400"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>
          ))}
        </div>

        <form onSubmit={saveSocialLink} className="flex flex-wrap gap-3 border-t border-white/10 pt-5">
          <input
            aria-label="New social link name"
            className={`${inputClass} min-w-40 flex-1`}
            placeholder="Platform"
            value={newLink.name}
            onChange={(event) => setNewLink({ ...newLink, name: event.target.value })}
            required
          />
          <input
            aria-label="New social link URL"
            className={`${inputClass} min-w-60 flex-[2]`}
            placeholder="https://..."
            type="url"
            value={newLink.url}
            onChange={(event) => setNewLink({ ...newLink, url: event.target.value })}
            required
          />
          <button
            type="submit"
            className="rounded-xl bg-white/10 px-5 py-3 font-medium text-white hover:bg-white/20"
          >
            Add link
          </button>
        </form>
      </section>
    </div>
  );
}
