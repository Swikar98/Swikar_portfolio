"use client";
import { useState, useEffect } from 'react';
import { Download, Pencil, Trash2, X } from 'lucide-react';

export default function SkillsPage() {
  const [skills, setSkills] = useState([]);
  const [grouped, setGrouped] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingSkill, setEditingSkill] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    category: 'Frontend',
    level: 80,
    icon: '',
    details: '',
    url: '',
  });
  const [crawlingDescription, setCrawlingDescription] = useState(false);
  const [descriptionDraftReady, setDescriptionDraftReady] = useState(false);

  useEffect(() => {
    fetchSkills();
  }, []);

  const fetchSkills = async () => {
    try {
      const res = await fetch('/api/skills');
      if (!res.ok) throw new Error('Unable to load skills');
      const data = await res.json();
      setSkills(data.skills || []);
      setGrouped(data.grouped || {});
      setError('');
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Unable to load skills');
    } finally {
      setLoading(false);
    }
  };

  const getToken = () => localStorage.getItem('adminToken');

  const fetchDescription = async () => {
    if (!formData.url.trim()) {
      setError('Enter the official source URL first');
      return;
    }

    setCrawlingDescription(true);
    setError('');
    setDescriptionDraftReady(false);
    try {
      const response = await fetch('/api/skills/crawl', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${getToken()}`,
        },
        body: JSON.stringify({ url: formData.url }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Unable to fetch skill description');
      setFormData((current) => ({ ...current, details: result.description, url: result.sourceUrl }));
      setDescriptionDraftReady(true);
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Unable to fetch skill description');
    } finally {
      setCrawlingDescription(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = getToken();

    try {
      const url = editingSkill
        ? `/api/skills/${encodeURIComponent(editingSkill.id)}`
        : '/api/skills';

      const res = await fetch(url, {
        method: editingSkill ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error('Unable to save skill');
      await fetchSkills();
      closeModal();
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Unable to save skill');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this skill?')) return;

    try {
      const res = await fetch(`/api/skills/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${getToken()}` },
      });

      if (!res.ok) throw new Error('Unable to delete skill');
      await fetchSkills();
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Unable to delete skill');
    }
  };

  const openModal = (skill = null) => {
    if (skill) {
      setEditingSkill(skill);
      setFormData({
        name: skill.name,
        category: skill.category,
        level: skill.level,
        icon: skill.icon || '',
        details: skill.details || '',
        url: skill.url || '',
      });
    } else {
      setEditingSkill(null);
      setFormData({
        name: '',
        category: 'Frontend',
        level: 80,
        icon: '',
        details: '',
        url: '',
      });
    }
    setDescriptionDraftReady(false);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingSkill(null);
  };

  const categories = Object.keys(grouped);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin w-8 h-8 border-4 border-purple-500 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  return (
    <div>
      {error && <p role="alert" className="mb-4 text-red-400">{error}</p>}
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Skills</h1>
          <p className="text-white/60">Manage your technical skills</p>
        </div>
        <button
          onClick={() => openModal()}
          className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-purple-500/30 transition-all"
        >
          + Add Skill
        </button>
      </div>

      {/* Skills by Category */}
      {categories.map((category) => (
        <div key={category} className="mb-8">
          <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <span>{category === 'Frontend' ? '🎨' : category === 'Backend' ? '⚙️' : '🛠️'}</span>
            {category}
            <span className="text-white/40 text-sm font-normal">({grouped[category]?.length || 0})</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {(grouped[category] || []).map((skill) => (
              <div
                key={skill.id}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 hover:border-purple-500/50 transition-colors"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{skill.icon || '💻'}</span>
                    <span className="text-white font-medium">{skill.name}</span>
                  </div>
                  <div className="flex gap-1">
                    <button
                      onClick={() => openModal(skill)}
                      className="p-1.5 text-blue-400 hover:bg-blue-500/20 rounded-lg transition-colors"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(skill.id)}
                      className="p-1.5 text-red-400 hover:bg-red-500/20 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="relative h-2 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="absolute inset-y-0 left-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
                <div className="text-right mt-1">
                  <span className="text-white/50 text-sm">{skill.level}%</span>
                </div>
                {skill.details && (
                  <p className="mt-3 text-sm leading-relaxed text-white/60">{skill.details}</p>
                )}
                {skill.url && (
                  <a
                    href={skill.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-block text-xs text-cyan-400 hover:underline"
                  >
                    Description source
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}

      {skills.length === 0 && (
        <div className="text-center py-12">
          <p className="text-white/50">No skills yet. Add your first skill!</p>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={closeModal}></div>
          <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/20 bg-[#1a1a3e]">
            <div className="border-b border-white/10 p-6 flex items-center justify-between">
              <h2 className="text-xl font-bold text-white">
                {editingSkill ? 'Edit Skill' : 'Add Skill'}
              </h2>
              <button onClick={closeModal} className="p-2 text-white/60 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-white/70 text-sm mb-2">Skill / Version</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-purple-500"
                  required
                />
              </div>
              <div>
                <label className="block text-white/70 text-sm mb-2">Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-purple-500"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-white/70 text-sm mb-2">Level ({formData.level}%)</label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={formData.level}
                  onChange={(e) => setFormData({ ...formData, level: parseInt(e.target.value) })}
                  className="w-full"
                />
              </div>
              <div>
                <label className="block text-white/70 text-sm mb-2">Icon (emoji)</label>
                <input
                  type="text"
                  value={formData.icon}
                  onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-purple-500"
                  placeholder="🚀"
                />
              </div>
              <div>
                <label className="block text-white/70 text-sm mb-2">Official source URL</label>
                <input
                  type="url"
                  value={formData.url}
                  onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                  className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white focus:border-purple-500 focus:outline-none"
                  placeholder="https://official-documentation.example"
                />
                <button
                  type="button"
                  onClick={() => void fetchDescription()}
                  disabled={crawlingDescription || !formData.url.trim()}
                  className="mt-3 flex items-center gap-2 rounded-lg bg-white/10 px-4 py-2 text-sm text-white hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Download className="h-4 w-4" />
                  {crawlingDescription ? 'Fetching draft...' : 'Fetch description draft'}
                </button>
              </div>
              <div>
                <label className="block text-white/70 text-sm mb-2">Description</label>
                <textarea
                  value={formData.details}
                  onChange={(e) => {
                    setFormData({ ...formData, details: e.target.value });
                    setDescriptionDraftReady(false);
                  }}
                  rows={5}
                  className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white focus:border-purple-500 focus:outline-none"
                  placeholder="Describe this skill/version"
                />
                {descriptionDraftReady && (
                  <p className="mt-2 text-xs text-amber-300">
                    Fetched draft loaded. Review or edit it before saving.
                  </p>
                )}
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={closeModal}
                  className="flex-1 px-4 py-3 border border-white/20 text-white rounded-xl hover:bg-white/10 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-purple-500/30 transition-all"
                >
                  {editingSkill ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
