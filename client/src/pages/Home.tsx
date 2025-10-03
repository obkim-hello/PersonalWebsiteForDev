import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useApi } from '@hooks/useApi';

interface Project {
  _id: string;
  title: string;
  shortDescription: string;
  technologies: string[];
  category: string;
  featured: boolean;
  links: {
    liveDemo?: string;
    github?: string;
  };
  media?: {
    images?: Array<{
      url: string;
      alt?: string;
    }>;
  };
}

export default function Home() {
  const [featuredProjects, setFeaturedProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const { apiCall } = useApi();

  useEffect(() => {
    fetchFeaturedProjects();
  }, []);

  const fetchFeaturedProjects = async () => {
    try {
      setLoading(true);
      console.log('Fetching featured projects...');
      const response = await apiCall('/projects?featured=true&limit=3');
      console.log('Featured projects response:', response);
      
      if (response.data && response.data.length > 0) {
        setFeaturedProjects(response.data);
      } else {
        // If no featured projects, try to get any published projects
        console.log('No featured projects found, fetching all published projects...');
        const allProjectsResponse = await apiCall('/projects?limit=3');
        console.log('All projects response:', allProjectsResponse);
        setFeaturedProjects(allProjectsResponse.data || []);
      }
    } catch (err) {
      console.error('Failed to fetch projects:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="space-y-12">
      {/* Hero Section */}
      <div className="text-center py-16">
        <h1 className="text-4xl md:text-6xl font-bold text-github-light-text dark:text-github-dark-text mb-4">
          Ken
        </h1>
        <h2 className="text-2xl md:text-3xl text-github-light-accent dark:text-github-dark-accent font-mono mb-6">
          Software Engineer
        </h2>
        <p className="text-lg text-github-light-textSecondary dark:text-github-dark-textSecondary max-w-2xl mx-auto">
          Building delightful, secure, and fast web experiences with modern technologies.
        </p>
      </div>

      {/* Featured Projects */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-github-light-text dark:text-github-dark-text">
            {featuredProjects.length > 0 && featuredProjects[0].featured ? 'Featured Projects' : 'Recent Projects'}
          </h2>
          <Link 
            to="/projects" 
            className="text-github-light-accent dark:text-github-dark-accent hover:underline"
          >
            View All →
          </Link>
        </div>
        
        {loading ? (
          <div className="text-center py-8">
            <div className="text-github-light-textSecondary dark:text-github-dark-textSecondary">
              Loading projects...
            </div>
          </div>
        ) : featuredProjects.length === 0 ? (
          <div className="github-card p-6 text-center">
            <div className="text-github-light-textSecondary dark:text-github-dark-textSecondary">
              No featured projects available. <Link to="/projects" className="text-github-light-accent dark:text-github-dark-accent hover:underline">View all projects</Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project) => (
              <div key={project._id} className="github-card p-6 hover:shadow-lg transition-shadow">
                {project.media?.images && project.media.images.length > 0 && (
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
                    <span className="px-2 py-1 text-xs font-medium bg-github-light-accent text-white rounded-full">
                      Featured
                    </span>
                  </div>
                  <p className="text-github-light-textSecondary dark:text-github-dark-textSecondary">
                    {project.shortDescription}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.slice(0, 3).map((tech, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 text-xs bg-github-light-surface dark:bg-github-dark-surface text-github-light-text dark:text-github-dark-text rounded"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-2 py-1 text-xs text-github-light-textSecondary dark:text-github-dark-textSecondary">
                        +{project.technologies.length - 3} more
                      </span>
                    )}
                  </div>
                  <div className="flex gap-2 pt-2">
                    {project.links.liveDemo && (
                      <a
                        href={project.links.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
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
                        className="text-sm text-github-light-accent dark:text-github-dark-accent hover:underline"
                      >
                        GitHub
                      </a>
                    )}
                    <Link
                      to={`/projects/${project._id}`}
                      className="text-sm text-github-light-accent dark:text-github-dark-accent hover:underline"
                    >
                      Learn More
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}


