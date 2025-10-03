import { useState, useEffect } from 'react';
import { useApi } from '@hooks/useApi';

interface Project {
  _id: string;
  title: string;
  description?: string;
  shortDescription: string;
  technologies?: string[];
  status: string;
  featured: boolean;
  category: string;
  links?: {
    liveDemo?: string;
    github?: string;
    documentation?: string;
  };
  media?: {
    images?: Array<{
      url: string;
      alt?: string;
      caption?: string;
    }>;
  };
  createdAt: string;
  updatedAt: string;
}

interface Resume {
  _id: string;
  title: string;
  description: string;
  fileName: string;
  fileSize: number;
  isActive: boolean;
  downloadCount: number;
  version: string;
  createdAt: string;
}

export default function Admin() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<'projects' | 'resumes'>('projects');
  const [showAddProjectModal, setShowAddProjectModal] = useState(false);
  const [showEditProjectModal, setShowEditProjectModal] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [newProject, setNewProject] = useState({
    title: '',
    description: '',
    shortDescription: '',
    technologies: [] as string[],
    category: 'other',
    status: 'draft',
    featured: false,
    links: {
      liveDemo: '',
      github: '',
      documentation: ''
    },
    media: {
      images: [] as Array<{
        url: string;
        alt?: string;
        caption?: string;
      }>
    }
  });
  const [editProject, setEditProject] = useState({
    title: '',
    description: '',
    shortDescription: '',
    technologies: [] as string[],
    category: 'other',
    status: 'draft',
    featured: false,
    links: {
      liveDemo: '',
      github: '',
      documentation: ''
    },
    media: {
      images: [] as Array<{
        url: string;
        alt?: string;
        caption?: string;
      }>
    }
  });
  const [newTechnology, setNewTechnology] = useState('');
  const [editTechnology, setEditTechnology] = useState('');
  const [newImage, setNewImage] = useState({ url: '', alt: '', caption: '' });
  const [editImage, setEditImage] = useState({ url: '', alt: '', caption: '' });
  const [showDescriptionPreview, setShowDescriptionPreview] = useState(false);
  const [showEditDescriptionPreview, setShowEditDescriptionPreview] = useState(false);
  const { apiCall } = useApi();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [projectsRes, resumesRes] = await Promise.all([
        apiCall('/projects/admin/all', { requireAuth: true }),
        apiCall('/resume', { requireAuth: true })
      ]);
      setProjects(projectsRes.data || []);
      setResumes(resumesRes || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteProject = async (projectId: string) => {
    if (!confirm('Are you sure you want to delete this project?')) return;
    
    try {
      await apiCall(`/projects/${projectId}`, {
        method: 'DELETE',
        requireAuth: true
      });
      setProjects(prev => prev.filter(p => p._id !== projectId));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete project');
    }
  };

  const handleDeleteResume = async (resumeId: string) => {
    if (!confirm('Are you sure you want to delete this resume?')) return;
    
    try {
      await apiCall(`/resume/${resumeId}`, {
        method: 'DELETE',
        requireAuth: true
      });
      setResumes(prev => prev.filter(r => r._id !== resumeId));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete resume');
    }
  };

  const handleAddProject = async () => {
    try {
      const response = await apiCall('/projects', {
        method: 'POST',
        body: JSON.stringify(newProject),
        requireAuth: true
      });
      
      setProjects(prev => [response.data, ...prev]);
      setShowAddProjectModal(false);
      setNewProject({
        title: '',
        description: '',
        shortDescription: '',
        technologies: [],
        category: 'other',
        status: 'draft',
        featured: false,
        links: {
          liveDemo: '',
          github: '',
          documentation: ''
        },
        media: {
          images: []
        }
      });
      setError('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create project');
    }
  };

  const addTechnology = () => {
    if (newTechnology.trim() && !newProject.technologies.includes(newTechnology.trim())) {
      setNewProject(prev => ({
        ...prev,
        technologies: [...prev.technologies, newTechnology.trim()]
      }));
      setNewTechnology('');
    }
  };

  const removeTechnology = (tech: string) => {
    setNewProject(prev => ({
      ...prev,
      technologies: prev.technologies.filter(t => t !== tech)
    }));
  };

  const handleEditProject = async () => {
    if (!editingProject) return;
    
    try {
      const response = await apiCall(`/projects/${editingProject._id}`, {
        method: 'PUT',
        body: JSON.stringify(editProject),
        requireAuth: true
      });
      
      setProjects(prev => prev.map(p => p._id === editingProject._id ? response.data : p));
      setShowEditProjectModal(false);
      setEditingProject(null);
      setError('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update project');
    }
  };

  const openEditModal = (project: Project) => {
    setEditingProject(project);
    setEditProject({
      title: project.title,
      description: project.description || '',
      shortDescription: project.shortDescription,
      technologies: project.technologies || [],
      category: project.category,
      status: project.status,
      featured: project.featured,
      links: {
        liveDemo: project.links?.liveDemo || '',
        github: project.links?.github || '',
        documentation: project.links?.documentation || ''
      },
      media: {
        images: project.media?.images || []
      }
    });
    setShowEditProjectModal(true);
  };

  const addEditTechnology = () => {
    if (editTechnology.trim() && !editProject.technologies.includes(editTechnology.trim())) {
      setEditProject(prev => ({
        ...prev,
        technologies: [...prev.technologies, editTechnology.trim()]
      }));
      setEditTechnology('');
    }
  };

  const removeEditTechnology = (tech: string) => {
    setEditProject(prev => ({
      ...prev,
      technologies: prev.technologies.filter(t => t !== tech)
    }));
  };

  const addImage = () => {
    if (newImage.url.trim()) {
      setNewProject(prev => ({
        ...prev,
        media: {
          ...prev.media,
          images: [...prev.media.images, { ...newImage }]
        }
      }));
      setNewImage({ url: '', alt: '', caption: '' });
    }
  };

  const removeImage = (index: number) => {
    setNewProject(prev => ({
      ...prev,
      media: {
        ...prev.media,
        images: prev.media.images.filter((_, i) => i !== index)
      }
    }));
  };

  const addEditImage = () => {
    if (editImage.url.trim()) {
      setEditProject(prev => ({
        ...prev,
        media: {
          ...prev.media,
          images: [...prev.media.images, { ...editImage }]
        }
      }));
      setEditImage({ url: '', alt: '', caption: '' });
    }
  };

  const removeEditImage = (index: number) => {
    setEditProject(prev => ({
      ...prev,
      media: {
        ...prev.media,
        images: prev.media.images.filter((_, i) => i !== index)
      }
    }));
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  // Simple markdown renderer
  const renderMarkdown = (text: string) => {
    return text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/`(.*?)`/g, '<code class="bg-gray-100 dark:bg-gray-800 px-1 py-0.5 rounded text-sm font-mono">$1</code>')
      .replace(/^### (.*$)/gim, '<h3 class="text-lg font-semibold mt-4 mb-2">$1</h3>')
      .replace(/^## (.*$)/gim, '<h2 class="text-xl font-semibold mt-4 mb-2">$1</h2>')
      .replace(/^# (.*$)/gim, '<h1 class="text-2xl font-bold mt-4 mb-2">$1</h1>')
      .replace(/^\* (.*$)/gim, '<li class="ml-4">$1</li>')
      .replace(/^- (.*$)/gim, '<li class="ml-4">$1</li>')
      .replace(/^\d+\. (.*$)/gim, '<li class="ml-4">$1</li>')
      .replace(/\n/g, '<br>');
  };

  if (loading) {
    return (
      <section>
        <div className="text-center py-8">
          <div className="text-github-light-textSecondary dark:text-github-dark-textSecondary">Loading admin data...</div>
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-8">
      <h1 className="text-3xl font-bold text-github-light-text dark:text-github-dark-text">Admin Dashboard</h1>
      
      {error && (
        <div className="github-card p-4 bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800">
          <div className="text-red-600 dark:text-red-400">{error}</div>
        </div>
      )}

      {/* Tabs */}
      <div className="flex space-x-1 bg-github-light-surface dark:bg-github-dark-surface p-1 rounded-lg">
        <button
          onClick={() => setActiveTab('projects')}
          className={`px-4 py-2 rounded-md font-medium transition-colors ${
            activeTab === 'projects'
              ? 'bg-github-light-accent text-white'
              : 'text-github-light-textSecondary dark:text-github-dark-textSecondary hover:text-github-light-text dark:hover:text-github-dark-text'
          }`}
        >
          Projects ({projects.length})
        </button>
        <button
          onClick={() => setActiveTab('resumes')}
          className={`px-4 py-2 rounded-md font-medium transition-colors ${
            activeTab === 'resumes'
              ? 'bg-github-light-accent text-white'
              : 'text-github-light-textSecondary dark:text-github-dark-textSecondary hover:text-github-light-text dark:hover:text-github-dark-text'
          }`}
        >
          Resumes ({resumes.length})
        </button>
      </div>

      {/* Projects Tab */}
      {activeTab === 'projects' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-semibold text-github-light-text dark:text-github-dark-text">
              Project Management
            </h2>
            <button 
              onClick={() => setShowAddProjectModal(true)}
              className="github-button"
            >
              + Add Project
            </button>
          </div>
          
          {projects.length === 0 ? (
            <div className="github-card p-8 text-center">
              <div className="text-github-light-textSecondary dark:text-github-dark-textSecondary">
                No projects found.
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {projects.map((project) => (
                <div key={project._id} className="github-card p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-github-light-text dark:text-github-dark-text">
                          {project.title}
                        </h3>
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          project.status === 'published' 
                            ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                            : project.status === 'draft'
                            ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400'
                            : 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400'
                        }`}>
                          {project.status}
                        </span>
                        {project.featured && (
                          <span className="px-2 py-1 text-xs bg-github-light-accent text-white rounded-full">
                            Featured
                          </span>
                        )}
                      </div>
                      <p className="text-github-light-textSecondary dark:text-github-dark-textSecondary mb-2">
                        {project.shortDescription}
                      </p>
                      <div className="flex items-center gap-4 text-sm text-github-light-textSecondary dark:text-github-dark-textSecondary">
                        <span>Category: {project.category}</span>
                        <span>Created: {new Date(project.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <button 
                        onClick={() => openEditModal(project)}
                        className="github-button-secondary text-sm"
                      >
                        Edit
                      </button>
                      <button 
                        onClick={() => handleDeleteProject(project._id)}
                        className="px-3 py-1 text-sm bg-red-600 hover:bg-red-700 text-white rounded-md transition-colors"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Resumes Tab */}
      {activeTab === 'resumes' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-semibold text-github-light-text dark:text-github-dark-text">
              Resume Management
            </h2>
            <button className="github-button">
              + Upload Resume
            </button>
          </div>
          
          {resumes.length === 0 ? (
            <div className="github-card p-8 text-center">
              <div className="text-github-light-textSecondary dark:text-github-dark-textSecondary">
                No resumes found.
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {resumes.map((resume) => (
                <div key={resume._id} className="github-card p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-github-light-text dark:text-github-dark-text">
                          {resume.title}
                        </h3>
                        {resume.isActive && (
                          <span className="px-2 py-1 text-xs bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400 rounded-full">
                            Active
                          </span>
                        )}
                      </div>
                      {resume.description && (
                        <p className="text-github-light-textSecondary dark:text-github-dark-textSecondary mb-2">
                          {resume.description}
                        </p>
                      )}
                      <div className="flex items-center gap-4 text-sm text-github-light-textSecondary dark:text-github-dark-textSecondary">
                        <span>File: {resume.fileName}</span>
                        <span>Size: {formatFileSize(resume.fileSize)}</span>
                        <span>Version: {resume.version}</span>
                        <span>Downloads: {resume.downloadCount}</span>
                        <span>Created: {new Date(resume.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <button className="github-button-secondary text-sm">
                        Edit
                      </button>
                      <button 
                        onClick={() => handleDeleteResume(resume._id)}
                        className="px-3 py-1 text-sm bg-red-600 hover:bg-red-700 text-white rounded-md transition-colors"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Add Project Modal */}
      {showAddProjectModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="github-card max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-semibold text-github-light-text dark:text-github-dark-text">
                Add New Project
              </h3>
              <button
                onClick={() => setShowAddProjectModal(false)}
                className="text-github-light-textSecondary dark:text-github-dark-textSecondary hover:text-github-light-text dark:hover:text-github-dark-text"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              {/* Title */}
              <div>
                <label className="block text-sm font-medium text-github-light-text dark:text-github-dark-text mb-1">
                  Title *
                </label>
                <input
                  type="text"
                  value={newProject.title}
                  onChange={(e) => setNewProject(prev => ({ ...prev, title: e.target.value }))}
                  className="w-full px-3 py-2 border border-github-light-border dark:border-github-dark-border rounded-md bg-github-light-surface dark:bg-github-dark-surface text-github-light-text dark:text-github-dark-text"
                  placeholder="Project title"
                />
              </div>

              {/* Short Description */}
              <div>
                <label className="block text-sm font-medium text-github-light-text dark:text-github-dark-text mb-1">
                  Short Description *
                </label>
                <textarea
                  value={newProject.shortDescription}
                  onChange={(e) => setNewProject(prev => ({ ...prev, shortDescription: e.target.value }))}
                  className="w-full px-3 py-2 border border-github-light-border dark:border-github-dark-border rounded-md bg-github-light-surface dark:bg-github-dark-surface text-github-light-text dark:text-github-dark-text"
                  rows={3}
                  placeholder="Brief description (max 500 characters)"
                />
              </div>

              {/* Description */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-sm font-medium text-github-light-text dark:text-github-dark-text">
                    Full Description *
                  </label>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setShowDescriptionPreview(!showDescriptionPreview)}
                      className="text-xs px-2 py-1 bg-github-light-surface dark:bg-github-dark-surface border border-github-light-border dark:border-github-dark-border rounded hover:bg-github-light-accent hover:text-white transition-colors"
                    >
                      {showDescriptionPreview ? 'Edit' : 'Preview'}
                    </button>
                    <div className="text-xs text-github-light-textSecondary dark:text-github-dark-textSecondary">
                      Supports Markdown
                    </div>
                  </div>
                </div>
                
                {showDescriptionPreview ? (
                  <div 
                    className="w-full px-3 py-2 border border-github-light-border dark:border-github-dark-border rounded-md bg-github-light-surface dark:bg-github-dark-surface text-github-light-text dark:text-github-dark-text min-h-[100px] max-h-64 overflow-y-auto"
                    dangerouslySetInnerHTML={{ __html: renderMarkdown(newProject.description) }}
                  />
                ) : (
                  <textarea
                    value={newProject.description}
                    onChange={(e) => setNewProject(prev => ({ ...prev, description: e.target.value }))}
                    className="w-full px-3 py-2 border border-github-light-border dark:border-github-dark-border rounded-md bg-github-light-surface dark:bg-github-dark-surface text-github-light-text dark:text-github-dark-text"
                    rows={6}
                    placeholder="Detailed project description (max 2000 characters)

Supports Markdown formatting:
- **Bold text**
- *Italic text*
- `Code snippets`
- # Headers
- - Bullet points
- 1. Numbered lists"
                  />
                )}
                
                <div className="mt-1 text-xs text-github-light-textSecondary dark:text-github-dark-textSecondary">
                  {newProject.description.length}/2000 characters
                </div>
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-github-light-text dark:text-github-dark-text mb-1">
                  Category *
                </label>
                <select
                  value={newProject.category}
                  onChange={(e) => setNewProject(prev => ({ ...prev, category: e.target.value }))}
                  className="w-full px-3 py-2 border border-github-light-border dark:border-github-dark-border rounded-md bg-github-light-surface dark:bg-github-dark-surface text-github-light-text dark:text-github-dark-text"
                >
                  <option value="web">Web</option>
                  <option value="mobile">Mobile</option>
                  <option value="desktop">Desktop</option>
                  <option value="data-science">Data Science</option>
                  <option value="ai">AI</option>
                  <option value="game">Game</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {/* Status */}
              <div>
                <label className="block text-sm font-medium text-github-light-text dark:text-github-dark-text mb-1">
                  Status
                </label>
                <select
                  value={newProject.status}
                  onChange={(e) => setNewProject(prev => ({ ...prev, status: e.target.value }))}
                  className="w-full px-3 py-2 border border-github-light-border dark:border-github-dark-border rounded-md bg-github-light-surface dark:bg-github-dark-surface text-github-light-text dark:text-github-dark-text"
                >
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                  <option value="archived">Archived</option>
                </select>
              </div>

              {/* Technologies */}
              <div>
                <label className="block text-sm font-medium text-github-light-text dark:text-github-dark-text mb-1">
                  Technologies
                </label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={newTechnology}
                    onChange={(e) => setNewTechnology(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTechnology())}
                    className="flex-1 px-3 py-2 border border-github-light-border dark:border-github-dark-border rounded-md bg-github-light-surface dark:bg-github-dark-surface text-github-light-text dark:text-github-dark-text"
                    placeholder="Add technology"
                  />
                  <button
                    onClick={addTechnology}
                    className="px-4 py-2 bg-github-light-accent hover:bg-github-light-accent/90 text-white rounded-md transition-colors"
                  >
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {newProject.technologies.map((tech, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center gap-1 px-2 py-1 bg-github-light-accent/10 text-github-light-accent rounded-md text-sm"
                    >
                      {tech}
                      <button
                        onClick={() => removeTechnology(tech)}
                        className="hover:text-red-500"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              {/* Links */}
              <div className="space-y-3">
                <h4 className="text-sm font-medium text-github-light-text dark:text-github-dark-text">Links</h4>
                
                <div>
                  <label className="block text-sm text-github-light-textSecondary dark:text-github-dark-textSecondary mb-1">
                    Live Demo URL
                  </label>
                  <input
                    type="url"
                    value={newProject.links.liveDemo}
                    onChange={(e) => setNewProject(prev => ({ 
                      ...prev, 
                      links: { ...prev.links, liveDemo: e.target.value }
                    }))}
                    className="w-full px-3 py-2 border border-github-light-border dark:border-github-dark-border rounded-md bg-github-light-surface dark:bg-github-dark-surface text-github-light-text dark:text-github-dark-text"
                    placeholder="https://example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm text-github-light-textSecondary dark:text-github-dark-textSecondary mb-1">
                    GitHub URL
                  </label>
                  <input
                    type="url"
                    value={newProject.links.github}
                    onChange={(e) => setNewProject(prev => ({ 
                      ...prev, 
                      links: { ...prev.links, github: e.target.value }
                    }))}
                    className="w-full px-3 py-2 border border-github-light-border dark:border-github-dark-border rounded-md bg-github-light-surface dark:bg-github-dark-surface text-github-light-text dark:text-github-dark-text"
                    placeholder="https://github.com/username/repo"
                  />
                </div>

                <div>
                  <label className="block text-sm text-github-light-textSecondary dark:text-github-dark-textSecondary mb-1">
                    Documentation URL
                  </label>
                  <input
                    type="url"
                    value={newProject.links.documentation}
                    onChange={(e) => setNewProject(prev => ({ 
                      ...prev, 
                      links: { ...prev.links, documentation: e.target.value }
                    }))}
                    className="w-full px-3 py-2 border border-github-light-border dark:border-github-dark-border rounded-md bg-github-light-surface dark:bg-github-dark-surface text-github-light-text dark:text-github-dark-text"
                    placeholder="https://docs.example.com"
                  />
                </div>
              </div>

              {/* Images */}
              <div>
                <label className="block text-sm font-medium text-github-light-text dark:text-github-dark-text mb-1">
                  Project Images
                </label>
                <div className="space-y-3">
                  <div className="flex gap-2">
                    <input
                      type="url"
                      value={newImage.url}
                      onChange={(e) => setNewImage(prev => ({ ...prev, url: e.target.value }))}
                      className="flex-1 px-3 py-2 border border-github-light-border dark:border-github-dark-border rounded-md bg-github-light-surface dark:bg-github-dark-surface text-github-light-text dark:text-github-dark-text"
                      placeholder="Image URL (AWS S3 or full HTTP link)"
                    />
                    <button
                      onClick={addImage}
                      className="px-4 py-2 bg-github-light-accent hover:bg-github-light-accent/90 text-white rounded-md transition-colors"
                    >
                      Add
                    </button>
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newImage.alt}
                      onChange={(e) => setNewImage(prev => ({ ...prev, alt: e.target.value }))}
                      className="flex-1 px-3 py-2 border border-github-light-border dark:border-github-dark-border rounded-md bg-github-light-surface dark:bg-github-dark-surface text-github-light-text dark:text-github-dark-text"
                      placeholder="Alt text (optional)"
                    />
                    <input
                      type="text"
                      value={newImage.caption}
                      onChange={(e) => setNewImage(prev => ({ ...prev, caption: e.target.value }))}
                      className="flex-1 px-3 py-2 border border-github-light-border dark:border-github-dark-border rounded-md bg-github-light-surface dark:bg-github-dark-surface text-github-light-text dark:text-github-dark-text"
                      placeholder="Caption (optional)"
                    />
                  </div>
                  {newProject.media.images.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="text-sm font-medium text-github-light-text dark:text-github-dark-text">Added Images:</h4>
                      {newProject.media.images.map((image, index) => (
                        <div key={index} className="flex items-center gap-2 p-2 bg-github-light-surface dark:bg-github-dark-surface rounded-md">
                          <img
                            src={image.url}
                            alt={image.alt}
                            className="w-12 h-12 object-cover rounded"
                            onError={(e) => {
                              e.currentTarget.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDgiIGhlaWdodD0iNDgiIHZpZXdCb3g9IjAgMCA0OCA0OCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjQ4IiBoZWlnaHQ9IjQ4IiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0yNCAzNkMzMC42Mjc0IDM2IDM2IDMwLjYyNzQgMzYgMjRDMzYgMTcuMzcyNiAzMC42Mjc0IDEyIDI0IDEyQzE3LjM3MjYgMTIgMTIgMTcuMzcyNiAxMiAyNEMxMiAzMC42Mjc0IDE3LjM3MjYgMzYgMjQgMzZaIiBmaWxsPSIjOUNBM0FGIi8+CjxwYXRoIGQ9Ik0yNCAzMkMyOC40MTgzIDMyIDMyIDI4LjQxODMgMzIgMjRDMzIgMTkuNTgxNyAyOC40MTgzIDE2IDI0IDE2QzE5LjU4MTcgMTYgMTYgMTkuNTgxNyAxNiAyNEMxNiAyOC40MTgzIDE5LjU4MTcgMzIgMjQgMzJaIiBmaWxsPSIjNjM2NkY3Ii8+Cjwvc3ZnPgo=';
                            }}
                          />
                          <div className="flex-1 min-w-0">
                            <div className="text-sm text-github-light-text dark:text-github-dark-text truncate">
                              {image.alt || 'No alt text'}
                            </div>
                            <div className="text-xs text-github-light-textSecondary dark:text-github-dark-textSecondary truncate">
                              {image.caption || 'No caption'}
                            </div>
                          </div>
                          <button
                            onClick={() => removeImage(index)}
                            className="text-red-500 hover:text-red-700 text-sm"
                          >
                            Remove
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Featured */}
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="featured"
                  checked={newProject.featured}
                  onChange={(e) => setNewProject(prev => ({ ...prev, featured: e.target.checked }))}
                  className="mr-2"
                />
                <label htmlFor="featured" className="text-sm text-github-light-text dark:text-github-dark-text">
                  Featured Project
                </label>
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-github-light-border dark:border-github-dark-border">
              <button
                onClick={() => setShowAddProjectModal(false)}
                className="px-4 py-2 text-github-light-textSecondary dark:text-github-dark-textSecondary hover:text-github-light-text dark:hover:text-github-dark-text transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAddProject}
                disabled={!newProject.title || !newProject.description || !newProject.shortDescription}
                className="github-button disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Create Project
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Project Modal */}
      {showEditProjectModal && editingProject && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="github-card max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-semibold text-github-light-text dark:text-github-dark-text">
                Edit Project
              </h3>
              <button
                onClick={() => setShowEditProjectModal(false)}
                className="text-github-light-textSecondary dark:text-github-dark-textSecondary hover:text-github-light-text dark:hover:text-github-dark-text"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              {/* Title */}
              <div>
                <label className="block text-sm font-medium text-github-light-text dark:text-github-dark-text mb-1">
                  Title *
                </label>
                <input
                  type="text"
                  value={editProject.title}
                  onChange={(e) => setEditProject(prev => ({ ...prev, title: e.target.value }))}
                  className="w-full px-3 py-2 border border-github-light-border dark:border-github-dark-border rounded-md bg-github-light-surface dark:bg-github-dark-surface text-github-light-text dark:text-github-dark-text"
                  placeholder="Project title"
                />
              </div>

              {/* Short Description */}
              <div>
                <label className="block text-sm font-medium text-github-light-text dark:text-github-dark-text mb-1">
                  Short Description *
                </label>
                <textarea
                  value={editProject.shortDescription}
                  onChange={(e) => setEditProject(prev => ({ ...prev, shortDescription: e.target.value }))}
                  className="w-full px-3 py-2 border border-github-light-border dark:border-github-dark-border rounded-md bg-github-light-surface dark:bg-github-dark-surface text-github-light-text dark:text-github-dark-text"
                  rows={3}
                  placeholder="Brief description (max 500 characters)"
                />
              </div>

              {/* Description */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-sm font-medium text-github-light-text dark:text-github-dark-text">
                    Full Description *
                  </label>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setShowEditDescriptionPreview(!showEditDescriptionPreview)}
                      className="text-xs px-2 py-1 bg-github-light-surface dark:bg-github-dark-surface border border-github-light-border dark:border-github-dark-border rounded hover:bg-github-light-accent hover:text-white transition-colors"
                    >
                      {showEditDescriptionPreview ? 'Edit' : 'Preview'}
                    </button>
                    <div className="text-xs text-github-light-textSecondary dark:text-github-dark-textSecondary">
                      Supports Markdown
                    </div>
                  </div>
                </div>
                
                {showEditDescriptionPreview ? (
                  <div 
                    className="w-full px-3 py-2 border border-github-light-border dark:border-github-dark-border rounded-md bg-github-light-surface dark:bg-github-dark-surface text-github-light-text dark:text-github-dark-text min-h-[100px] max-h-64 overflow-y-auto"
                    dangerouslySetInnerHTML={{ __html: renderMarkdown(editProject.description) }}
                  />
                ) : (
                  <textarea
                    value={editProject.description}
                    onChange={(e) => setEditProject(prev => ({ ...prev, description: e.target.value }))}
                    className="w-full px-3 py-2 border border-github-light-border dark:border-github-dark-border rounded-md bg-github-light-surface dark:bg-github-dark-surface text-github-light-text dark:text-github-dark-text"
                    rows={6}
                    placeholder="Detailed project description (max 2000 characters)

Supports Markdown formatting:
- **Bold text**
- *Italic text*
- `Code snippets`
- # Headers
- - Bullet points
- 1. Numbered lists"
                  />
                )}
                
                <div className="mt-1 text-xs text-github-light-textSecondary dark:text-github-dark-textSecondary">
                  {editProject.description.length}/2000 characters
                </div>
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-github-light-text dark:text-github-dark-text mb-1">
                  Category *
                </label>
                <select
                  value={editProject.category}
                  onChange={(e) => setEditProject(prev => ({ ...prev, category: e.target.value }))}
                  className="w-full px-3 py-2 border border-github-light-border dark:border-github-dark-border rounded-md bg-github-light-surface dark:bg-github-dark-surface text-github-light-text dark:text-github-dark-text"
                >
                  <option value="web">Web</option>
                  <option value="mobile">Mobile</option>
                  <option value="desktop">Desktop</option>
                  <option value="data-science">Data Science</option>
                  <option value="ai">AI</option>
                  <option value="game">Game</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {/* Status */}
              <div>
                <label className="block text-sm font-medium text-github-light-text dark:text-github-dark-text mb-1">
                  Status
                </label>
                <select
                  value={editProject.status}
                  onChange={(e) => setEditProject(prev => ({ ...prev, status: e.target.value }))}
                  className="w-full px-3 py-2 border border-github-light-border dark:border-github-dark-border rounded-md bg-github-light-surface dark:bg-github-dark-surface text-github-light-text dark:text-github-dark-text"
                >
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                  <option value="archived">Archived</option>
                </select>
              </div>

              {/* Technologies */}
              <div>
                <label className="block text-sm font-medium text-github-light-text dark:text-github-dark-text mb-1">
                  Technologies
                </label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={editTechnology}
                    onChange={(e) => setEditTechnology(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addEditTechnology())}
                    className="flex-1 px-3 py-2 border border-github-light-border dark:border-github-dark-border rounded-md bg-github-light-surface dark:bg-github-dark-surface text-github-light-text dark:text-github-dark-text"
                    placeholder="Add technology"
                  />
                  <button
                    onClick={addEditTechnology}
                    className="px-4 py-2 bg-github-light-accent hover:bg-github-light-accent/90 text-white rounded-md transition-colors"
                  >
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {editProject.technologies.map((tech, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center gap-1 px-2 py-1 bg-github-light-accent/10 text-github-light-accent rounded-md text-sm"
                    >
                      {tech}
                      <button
                        onClick={() => removeEditTechnology(tech)}
                        className="hover:text-red-500"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              {/* Links */}
              <div className="space-y-3">
                <h4 className="text-sm font-medium text-github-light-text dark:text-github-dark-text">Links</h4>
                
                <div>
                  <label className="block text-sm text-github-light-textSecondary dark:text-github-dark-textSecondary mb-1">
                    Live Demo URL
                  </label>
                  <input
                    type="url"
                    value={editProject.links.liveDemo}
                    onChange={(e) => setEditProject(prev => ({ 
                      ...prev, 
                      links: { ...prev.links, liveDemo: e.target.value }
                    }))}
                    className="w-full px-3 py-2 border border-github-light-border dark:border-github-dark-border rounded-md bg-github-light-surface dark:bg-github-dark-surface text-github-light-text dark:text-github-dark-text"
                    placeholder="https://example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm text-github-light-textSecondary dark:text-github-dark-textSecondary mb-1">
                    GitHub URL
                  </label>
                  <input
                    type="url"
                    value={editProject.links.github}
                    onChange={(e) => setEditProject(prev => ({ 
                      ...prev, 
                      links: { ...prev.links, github: e.target.value }
                    }))}
                    className="w-full px-3 py-2 border border-github-light-border dark:border-github-dark-border rounded-md bg-github-light-surface dark:bg-github-dark-surface text-github-light-text dark:text-github-dark-text"
                    placeholder="https://github.com/username/repo"
                  />
                </div>

                <div>
                  <label className="block text-sm text-github-light-textSecondary dark:text-github-dark-textSecondary mb-1">
                    Documentation URL
                  </label>
                  <input
                    type="url"
                    value={editProject.links.documentation}
                    onChange={(e) => setEditProject(prev => ({ 
                      ...prev, 
                      links: { ...prev.links, documentation: e.target.value }
                    }))}
                    className="w-full px-3 py-2 border border-github-light-border dark:border-github-dark-border rounded-md bg-github-light-surface dark:bg-github-dark-surface text-github-light-text dark:text-github-dark-text"
                    placeholder="https://docs.example.com"
                  />
                </div>
              </div>

              {/* Images */}
              <div>
                <label className="block text-sm font-medium text-github-light-text dark:text-github-dark-text mb-1">
                  Project Images
                </label>
                <div className="space-y-3">
                  <div className="flex gap-2">
                    <input
                      type="url"
                      value={editImage.url}
                      onChange={(e) => setEditImage(prev => ({ ...prev, url: e.target.value }))}
                      className="flex-1 px-3 py-2 border border-github-light-border dark:border-github-dark-border rounded-md bg-github-light-surface dark:bg-github-dark-surface text-github-light-text dark:text-github-dark-text"
                      placeholder="Image URL (AWS S3 or full HTTP link)"
                    />
                    <button
                      onClick={addEditImage}
                      className="px-4 py-2 bg-github-light-accent hover:bg-github-light-accent/90 text-white rounded-md transition-colors"
                    >
                      Add
                    </button>
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={editImage.alt}
                      onChange={(e) => setEditImage(prev => ({ ...prev, alt: e.target.value }))}
                      className="flex-1 px-3 py-2 border border-github-light-border dark:border-github-dark-border rounded-md bg-github-light-surface dark:bg-github-dark-surface text-github-light-text dark:text-github-dark-text"
                      placeholder="Alt text (optional)"
                    />
                    <input
                      type="text"
                      value={editImage.caption}
                      onChange={(e) => setEditImage(prev => ({ ...prev, caption: e.target.value }))}
                      className="flex-1 px-3 py-2 border border-github-light-border dark:border-github-dark-border rounded-md bg-github-light-surface dark:bg-github-dark-surface text-github-light-text dark:text-github-dark-text"
                      placeholder="Caption (optional)"
                    />
                  </div>
                  {editProject.media.images.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="text-sm font-medium text-github-light-text dark:text-github-dark-text">Current Images:</h4>
                      {editProject.media.images.map((image, index) => (
                        <div key={index} className="flex items-center gap-2 p-2 bg-github-light-surface dark:bg-github-dark-surface rounded-md">
                          <img
                            src={image.url}
                            alt={image.alt}
                            className="w-12 h-12 object-cover rounded"
                            onError={(e) => {
                              e.currentTarget.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDgiIGhlaWdodD0iNDgiIHZpZXdCb3g9IjAgMCA0OCA0OCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjQ4IiBoZWlnaHQ9IjQ4IiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0yNCAzNkMzMC42Mjc0IDM2IDM2IDMwLjYyNzQgMzYgMjRDMzYgMTcuMzcyNiAzMC42Mjc0IDEyIDI0IDEyQzE3LjM3MjYgMTIgMTIgMTcuMzcyNiAxMiAyNEMxMiAzMC42Mjc0IDE3LjM3MjYgMzYgMjQgMzZaIiBmaWxsPSIjOUNBM0FGIi8+CjxwYXRoIGQ9Ik0yNCAzMkMyOC40MTgzIDMyIDMyIDI4LjQxODMgMzIgMjRDMzIgMTkuNTgxNyAyOC40MTgzIDE2IDI0IDE2QzE5LjU4MTcgMTYgMTYgMTkuNTgxNyAxNiAyNEMxNiAyOC40MTgzIDE5LjU4MTcgMzIgMjQgMzJaIiBmaWxsPSIjNjM2NkY3Ii8+Cjwvc3ZnPgo=';
                            }}
                          />
                          <div className="flex-1 min-w-0">
                            <div className="text-sm text-github-light-text dark:text-github-dark-text truncate">
                              {image.alt || 'No alt text'}
                            </div>
                            <div className="text-xs text-github-light-textSecondary dark:text-github-dark-textSecondary truncate">
                              {image.caption || 'No caption'}
                            </div>
                          </div>
                          <button
                            onClick={() => removeEditImage(index)}
                            className="text-red-500 hover:text-red-700 text-sm"
                          >
                            Remove
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Featured */}
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="edit-featured"
                  checked={editProject.featured}
                  onChange={(e) => setEditProject(prev => ({ ...prev, featured: e.target.checked }))}
                  className="mr-2"
                />
                <label htmlFor="edit-featured" className="text-sm text-github-light-text dark:text-github-dark-text">
                  Featured Project
                </label>
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-github-light-border dark:border-github-dark-border">
              <button
                onClick={() => setShowEditProjectModal(false)}
                className="px-4 py-2 text-github-light-textSecondary dark:text-github-dark-textSecondary hover:text-github-light-text dark:hover:text-github-dark-text transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleEditProject}
                disabled={!editProject.title || !editProject.description || !editProject.shortDescription}
                className="github-button disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Update Project
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}


