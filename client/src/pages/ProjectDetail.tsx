import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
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
  media?: {
    images?: Array<{
      url: string;
      alt?: string;
      caption?: string;
    }>;
    videos?: Array<{
      url: string;
      thumbnail: string;
      title: string;
      duration: number;
    }>;
    codeSnippets?: Array<{
      language: string;
      code: string;
      title: string;
      description: string;
    }>;
  };
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
    keywords?: string[];
  };
  createdAt: string;
  updatedAt: string;
}

export default function ProjectDetail() {
  const { id } = useParams();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [galleryModal, setGalleryModal] = useState({ isOpen: false, currentIndex: 0 });
  const { apiCall } = useApi();

  // Generate GitHub-style colors for technology tags
  const getTagColor = (index: number) => {
    const colors = [
      'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-700',
      'bg-green-50 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-300 dark:border-green-700',
      'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-900/30 dark:text-purple-300 dark:border-purple-700',
      'bg-pink-50 text-pink-700 border-pink-200 dark:bg-pink-900/30 dark:text-pink-300 dark:border-pink-700',
      'bg-yellow-50 text-yellow-700 border-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-300 dark:border-yellow-700',
      'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-900/30 dark:text-indigo-300 dark:border-indigo-700',
      'bg-red-50 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-300 dark:border-red-700',
      'bg-teal-50 text-teal-700 border-teal-200 dark:bg-teal-900/30 dark:text-teal-300 dark:border-teal-700',
      'bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-900/30 dark:text-orange-300 dark:border-orange-700',
      'bg-cyan-50 text-cyan-700 border-cyan-200 dark:bg-cyan-900/30 dark:text-cyan-300 dark:border-cyan-700',
    ];
    return colors[index % colors.length];
  };

  useEffect(() => {
    if (id) {
      fetchProject(id);
    }
  }, [id]);

  const fetchProject = async (projectId: string) => {
    try {
      setLoading(true);
      const response = await apiCall(`/projects/${projectId}`);
      setProject(response.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch project');
    } finally {
      setLoading(false);
    }
  };

  const openGallery = (index: number) => {
    setGalleryModal({ isOpen: true, currentIndex: index });
  };

  const closeGallery = () => {
    setGalleryModal({ isOpen: false, currentIndex: 0 });
  };

  const nextImage = () => {
    if (project?.media?.images) {
      setGalleryModal(prev => ({
        ...prev,
        currentIndex: (prev.currentIndex + 1) % project.media!.images!.length
      }));
    }
  };

  const prevImage = () => {
    if (project?.media?.images) {
      setGalleryModal(prev => ({
        ...prev,
        currentIndex: prev.currentIndex === 0 ? project.media!.images!.length - 1 : prev.currentIndex - 1
      }));
    }
  };

  const goToImage = (index: number) => {
    setGalleryModal(prev => ({ ...prev, currentIndex: index }));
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
          <div className="text-github-light-textSecondary dark:text-github-dark-textSecondary">Loading project...</div>
        </div>
      </section>
    );
  }

  if (error || !project) {
    return (
      <section>
        <div className="github-card p-6 text-center">
          <div className="text-red-600 dark:text-red-400 mb-4">
            {error || 'Project not found'}
          </div>
          <Link 
            to="/projects" 
            className="text-github-light-accent dark:text-github-dark-accent hover:underline"
          >
            ← Back to Projects
          </Link>
        </div>
      </section>
    );
  }

  return (
    <div className="min-h-screen bg-github-light-bg dark:bg-github-dark-bg">
      {/* Navigation */}
      <div className="border-b border-github-light-border dark:border-github-dark-border bg-github-light-surface dark:bg-github-dark-surface">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link 
              to="/projects" 
              className="flex items-center text-github-light-textSecondary dark:text-github-dark-textSecondary hover:text-github-light-text dark:hover:text-github-dark-text transition-colors"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Projects
            </Link>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-github-light-textSecondary dark:text-github-dark-textSecondary">
                {new Date(project.createdAt).toLocaleDateString()}
              </span>
              {project.featured && (
                <span className="inline-flex items-center px-2 py-1 text-xs font-medium bg-github-light-accent text-white rounded-full">
                  <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  Featured
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Project Header */}
            <div className="bg-github-light-surface dark:bg-github-dark-surface border border-github-light-border dark:border-github-dark-border rounded-lg p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h1 className="text-2xl font-bold text-github-light-text dark:text-github-dark-text mb-2">
                    {project.title}
                  </h1>
                  <p className="text-github-light-textSecondary dark:text-github-dark-textSecondary text-lg leading-relaxed">
                    {project.shortDescription}
                  </p>
                </div>
              </div>

              {/* Technologies */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.technologies.map((tech, index) => (
                  <span
                    key={index}
                    className={`px-2.5 py-1 text-xs font-medium rounded-full border ${getTagColor(index)}`}
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3">
                {project.links.liveDemo && (
                  <a
                    href={project.links.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-4 py-2 bg-github-light-accent hover:bg-github-light-accent/90 text-white text-sm font-medium rounded-md transition-colors"
                  >
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    Live Demo
                  </a>
                )}
                {project.links.github && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-4 py-2 border border-github-light-border dark:border-github-dark-border text-github-light-text dark:text-github-dark-text hover:bg-github-light-surface dark:hover:bg-github-dark-surface text-sm font-medium rounded-md transition-colors"
                  >
                    <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                    View on GitHub
                  </a>
                )}
                {project.links.documentation && (
                  <a
                    href={project.links.documentation}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-4 py-2 border border-github-light-border dark:border-github-dark-border text-github-light-text dark:text-github-dark-text hover:bg-github-light-surface dark:hover:bg-github-dark-surface text-sm font-medium rounded-md transition-colors"
                  >
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Documentation
                  </a>
                )}
              </div>
            </div>

            {/* Project Description */}
            <div className="bg-github-light-surface dark:bg-github-dark-surface border border-github-light-border dark:border-github-dark-border rounded-lg p-6">
              <h2 className="text-xl font-semibold text-github-light-text dark:text-github-dark-text mb-4">
                About this project
              </h2>
              <div className="prose prose-gray dark:prose-invert max-w-none">
                <div 
                  className="text-github-light-textSecondary dark:text-github-dark-textSecondary leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: renderMarkdown(project.description) }}
                />
              </div>
            </div>

            {/* Media Gallery */}
            {project.media?.images && project.media.images.length > 0 && (
              <div className="bg-github-light-surface dark:bg-github-dark-surface border border-github-light-border dark:border-github-dark-border rounded-lg p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-github-light-text dark:text-github-dark-text">
                    Project Gallery
                  </h2>
                  <div className="flex items-center text-sm text-github-light-textSecondary dark:text-github-dark-textSecondary">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    {project.media.images.length} image{project.media.images.length !== 1 ? 's' : ''}
                  </div>
                </div>
                
                {project.media.images.length === 1 ? (
                  // Single image - full width with better styling
                  <div className="group cursor-pointer" onClick={() => openGallery(0)}>
                    <div className="relative overflow-hidden rounded-xl border border-github-light-border dark:border-github-dark-border bg-github-light-bg dark:bg-github-dark-bg">
                      <img
                        src={project.media.images[0].url}
                        alt={project.media.images[0].alt || project.title}
                        className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300 flex items-center justify-center">
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <div className="bg-white dark:bg-gray-800 rounded-full p-3 shadow-lg">
                            <svg className="w-6 h-6 text-gray-600 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                    {project.media.images[0].caption && (
                      <p className="mt-3 text-sm text-github-light-textSecondary dark:text-github-dark-textSecondary text-center italic">
                        {project.media.images[0].caption}
                      </p>
                    )}
                  </div>
                ) : project.media.images.length === 2 ? (
                  // Two images - side by side
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {project.media.images.map((image, index) => (
                      <div key={index} className="group cursor-pointer" onClick={() => openGallery(index)}>
                        <div className="relative overflow-hidden rounded-xl border border-github-light-border dark:border-github-dark-border bg-github-light-bg dark:bg-github-dark-bg">
                          <img
                            src={image.url}
                            alt={image.alt || project.title}
                            className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300 flex items-center justify-center">
                            <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                              <div className="bg-white dark:bg-gray-800 rounded-full p-2 shadow-lg">
                                <svg className="w-5 h-5 text-gray-600 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                                </svg>
                              </div>
                            </div>
                          </div>
                        </div>
                        {image.caption && (
                          <p className="mt-2 text-sm text-github-light-textSecondary dark:text-github-dark-textSecondary">
                            {image.caption}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  // Multiple images - masonry-style layout
                  <div className="space-y-4">
                    {/* First image - larger */}
                    <div className="group cursor-pointer" onClick={() => openGallery(0)}>
                      <div className="relative overflow-hidden rounded-xl border border-github-light-border dark:border-github-dark-border bg-github-light-bg dark:bg-github-dark-bg">
                        <img
                          src={project.media.images[0].url}
                          alt={project.media.images[0].alt || project.title}
                          className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300 flex items-center justify-center">
                          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <div className="bg-white dark:bg-gray-800 rounded-full p-3 shadow-lg">
                              <svg className="w-6 h-6 text-gray-600 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      </div>
                      {project.media.images[0].caption && (
                        <p className="mt-2 text-sm text-github-light-textSecondary dark:text-github-dark-textSecondary text-center italic">
                          {project.media.images[0].caption}
                        </p>
                      )}
                    </div>
                    
                    {/* Remaining images - grid */}
                    {project.media.images.length > 1 && (
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {project.media.images.slice(1).map((image, index) => (
                          <div key={index + 1} className="group cursor-pointer" onClick={() => openGallery(index + 1)}>
                            <div className="relative overflow-hidden rounded-lg border border-github-light-border dark:border-github-dark-border bg-github-light-bg dark:bg-github-dark-bg">
                              <img
                                src={image.url}
                                alt={image.alt || project.title}
                                className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                  <div className="bg-white dark:bg-gray-800 rounded-full p-1.5 shadow-lg">
                                    <svg className="w-4 h-4 text-gray-600 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                                    </svg>
                                  </div>
                                </div>
                              </div>
                            </div>
                            {image.caption && (
                              <p className="mt-1 text-xs text-github-light-textSecondary dark:text-github-dark-textSecondary truncate">
                                {image.caption}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Code Snippets */}
            {project.media?.codeSnippets && project.media.codeSnippets.length > 0 && (
              <div className="bg-github-light-surface dark:bg-github-dark-surface border border-github-light-border dark:border-github-dark-border rounded-lg p-6">
                <h2 className="text-xl font-semibold text-github-light-text dark:text-github-dark-text mb-4">
                  Code examples
                </h2>
                <div className="space-y-6">
                  {project.media.codeSnippets.map((snippet, index) => (
                    <div key={index} className="space-y-3">
                      {snippet.title && (
                        <h3 className="text-lg font-medium text-github-light-text dark:text-github-dark-text">
                          {snippet.title}
                        </h3>
                      )}
                      {snippet.description && (
                        <p className="text-github-light-textSecondary dark:text-github-dark-textSecondary">
                          {snippet.description}
                        </p>
                      )}
                      <div className="relative">
                        <div className="bg-github-light-bg dark:bg-github-dark-bg border border-github-light-border dark:border-github-dark-border rounded-lg overflow-hidden">
                          <div className="flex items-center justify-between px-4 py-2 bg-github-light-surface dark:bg-github-dark-surface border-b border-github-light-border dark:border-github-dark-border">
                            <span className="text-sm font-medium text-github-light-text dark:text-github-dark-text">
                              {snippet.language}
                            </span>
                            <button className="text-github-light-textSecondary dark:text-github-dark-textSecondary hover:text-github-light-text dark:hover:text-github-dark-text">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                              </svg>
                            </button>
                          </div>
                          <pre className="p-4 overflow-x-auto">
                            <code className="text-sm text-github-light-text dark:text-github-dark-text font-mono">
                              {snippet.code}
                            </code>
                          </pre>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Project Info */}
            <div className="bg-github-light-surface dark:bg-github-dark-surface border border-github-light-border dark:border-github-dark-border rounded-lg p-6">
              <h3 className="text-lg font-semibold text-github-light-text dark:text-github-dark-text mb-4">
                Project details
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-github-light-textSecondary dark:text-github-dark-textSecondary">Category</span>
                  <span className="text-sm font-medium text-github-light-text dark:text-github-dark-text capitalize">
                    {project.category}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-github-light-textSecondary dark:text-github-dark-textSecondary">Status</span>
                  <span className={`text-sm font-medium px-2 py-1 rounded-full ${
                    project.status === 'published' 
                      ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                      : project.status === 'draft'
                      ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400'
                      : 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400'
                  }`}>
                    {project.status}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-github-light-textSecondary dark:text-github-dark-textSecondary">Created</span>
                  <span className="text-sm font-medium text-github-light-text dark:text-github-dark-text">
                    {new Date(project.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-github-light-textSecondary dark:text-github-dark-textSecondary">Updated</span>
                  <span className="text-sm font-medium text-github-light-text dark:text-github-dark-text">
                    {new Date(project.updatedAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>

            {/* Technologies */}
            <div className="bg-github-light-surface dark:bg-github-dark-surface border border-github-light-border dark:border-github-dark-border rounded-lg p-6">
              <h3 className="text-lg font-semibold text-github-light-text dark:text-github-dark-text mb-4">
                Technologies used
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, index) => (
                  <span
                    key={index}
                    className={`px-2.5 py-1 text-xs font-medium rounded-full border ${getTagColor(index)}`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Gallery Modal */}
      {galleryModal.isOpen && project?.media?.images && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-90"
          onClick={closeGallery}
        > <button
              onClick={(e) => {
                e.stopPropagation();
                closeGallery();
              }}
              className="absolute top-4 right-4 z-20 bg-black bg-opacity-50 hover:bg-opacity-70 text-white rounded-full p-2 transition-all duration-200"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          <div className="relative w-full h-full max-w-7xl max-h-screen p-4">
            {/* Close Button - positioned next to image */}
           

            {/* Navigation Arrows */}
            {project.media.images.length > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    prevImage();
                  }}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 bg-black bg-opacity-50 hover:bg-opacity-70 text-white rounded-full p-3 transition-all duration-200"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    nextImage();
                  }}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 bg-black bg-opacity-50 hover:bg-opacity-70 text-white rounded-full p-3 transition-all duration-200"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </>
            )}

            {/* Main Image */}
            <div className="flex items-center justify-center h-full">
              <div 
                className="relative max-w-full max-h-full"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={project.media.images[galleryModal.currentIndex].url}
                  alt={project.media.images[galleryModal.currentIndex].alt || project.title}
                  className="max-w-full max-h-full object-contain rounded-lg"
                />
                
                {/* Image Info */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6 rounded-b-lg">
                  <div className="text-white">
                    <h3 className="text-lg font-semibold mb-2">
                      {project.media.images[galleryModal.currentIndex].alt || project.title}
                    </h3>
                    {project.media.images[galleryModal.currentIndex].caption && (
                      <p className="text-gray-200 text-sm">
                        {project.media.images[galleryModal.currentIndex].caption}
                      </p>
                    )}
                    <div className="flex items-center justify-between mt-3">
                      <span className="text-sm text-gray-300">
                        {galleryModal.currentIndex + 1} of {project.media.images.length}
                      </span>
                      <div className="flex space-x-2">
                        {project.media.images.map((_, index) => (
                          <button
                            key={index}
                            onClick={() => goToImage(index)}
                            className={`w-2 h-2 rounded-full transition-all duration-200 ${
                              index === galleryModal.currentIndex
                                ? 'bg-white'
                                : 'bg-gray-400 hover:bg-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Thumbnail Strip */}
            {project.media.images.length > 1 && (
              <div 
                className="absolute bottom-20 left-1/2 transform -translate-x-1/2"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex space-x-2 bg-black bg-opacity-50 rounded-lg p-2">
                  {project.media.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={(e) => {
                        e.stopPropagation();
                        goToImage(index);
                      }}
                      className={`relative overflow-hidden rounded-md transition-all duration-200 ${
                        index === galleryModal.currentIndex
                          ? 'ring-2 ring-white scale-110'
                          : 'hover:scale-105'
                      }`}
                    >
                      <img
                        src={image.url}
                        alt={image.alt || project.title}
                        className="w-16 h-12 object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}


