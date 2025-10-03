import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApi } from '@hooks/useApi';

interface Project {
  _id: string;
  title: string;
  shortDescription: string;
  description: string;
  technologies: string[];
  category: string;
  featured: boolean;
  status: string;
  links: {
    liveDemo?: string;
    github?: string;
    documentation?: string;
  };
  media: {
    images: Array<{
      url: string;
      alt: string;
      caption: string;
    }>;
  };
  createdAt: string;
  updatedAt: string;
}

export default function Projects() {
  const navigate = useNavigate();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    category: '',
    featured: '',
    search: ''
  });
  const { apiCall } = useApi();

  useEffect(() => {
    fetchProjects();
  }, [filters]);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const queryParams = new URLSearchParams();
      if (filters.category) queryParams.append('category', filters.category);
      if (filters.featured) queryParams.append('featured', filters.featured);
      if (filters.search) queryParams.append('search', filters.search);
      
      const response = await apiCall(`/projects?${queryParams.toString()}`);
      setProjects(response.data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch projects');
    } finally {
      setLoading(false);
    }
  };

  const categories = ['web', 'mobile', 'desktop', 'data-science', 'ai', 'game', 'other'];

  const handleProjectClick = (projectId: string) => {
    navigate(`/projects/${projectId}`);
  };

  return (
    <section>
      <h1 className="text-3xl font-bold text-github-light-text dark:text-github-dark-text mb-8">Projects</h1>
      
      {/* Filters */}
      <div className="github-card p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-github-light-text dark:text-github-dark-text mb-2">
              Search
            </label>
            <input
              type="text"
              placeholder="Search projects..."
              value={filters.search}
              onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
              className="w-full px-3 py-2 border border-github-light-border dark:border-github-dark-border rounded-md bg-github-light-bg dark:bg-github-dark-bg text-github-light-text dark:text-github-dark-text"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-github-light-text dark:text-github-dark-text mb-2">
              Category
            </label>
            <select
              value={filters.category}
              onChange={(e) => setFilters(prev => ({ ...prev, category: e.target.value }))}
              className="w-full px-3 py-2 border border-github-light-border dark:border-github-dark-border rounded-md bg-github-light-bg dark:bg-github-dark-bg text-github-light-text dark:text-github-dark-text"
            >
              <option value="">All Categories</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat.charAt(0).toUpperCase() + cat.slice(1)}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-github-light-text dark:text-github-dark-text mb-2">
              Featured
            </label>
            <select
              value={filters.featured}
              onChange={(e) => setFilters(prev => ({ ...prev, featured: e.target.value }))}
              className="w-full px-3 py-2 border border-github-light-border dark:border-github-dark-border rounded-md bg-github-light-bg dark:bg-github-dark-bg text-github-light-text dark:text-github-dark-text"
            >
              <option value="">All Projects</option>
              <option value="true">Featured Only</option>
            </select>
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      {loading ? (
        <div className="text-center py-8">
          <div className="text-github-light-textSecondary dark:text-github-dark-textSecondary">Loading projects...</div>
        </div>
      ) : error ? (
        <div className="github-card p-6 text-center">
          <div className="text-red-600 dark:text-red-400">{error}</div>
        </div>
      ) : projects.length === 0 ? (
        <div className="github-card p-6 text-center">
          <div className="text-github-light-textSecondary dark:text-github-dark-textSecondary">No projects found.</div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div 
              key={project._id} 
              onClick={() => handleProjectClick(project._id)}
              className="github-card p-6 hover:shadow-lg cursor-pointer hover:scale-105 transform transition-all duration-200"
            >
              {project.media.images.length > 0 && (
                <div className="mb-4">
                  <img
                    src={project.media.images[0].url}
                    alt={project.media.images[0].alt || project.title}
                    className="w-full h-48 object-cover rounded-md"
                  />
                </div>
              )}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold text-github-light-text dark:text-github-dark-text">
                    {project.title}
                  </h3>
                  {project.featured && (
                    <span className="px-2 py-1 text-xs font-medium bg-github-light-accent text-white rounded-full">
                      Featured
                    </span>
                  )}
                </div>
                <p className="text-github-light-textSecondary dark:text-github-dark-textSecondary">
                  {project.shortDescription}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 text-xs bg-github-light-surface dark:bg-github-dark-surface text-github-light-text dark:text-github-dark-text rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-2 pt-2">
                  {project.links.liveDemo && (
                    <a
                      href={project.links.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="text-sm text-github-light-accent dark:text-github-dark-accent hover:underline"
                    >
                      Live Demo
                    </a>
                  )}
                  {project.links.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="text-sm text-github-light-accent dark:text-github-dark-accent hover:underline"
                    >
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}


