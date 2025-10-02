import { useParams } from 'react-router-dom';

export default function ProjectDetail() {
  const { id } = useParams();
  return (
    <section>
      <h1 className="text-3xl font-bold text-github-light-text dark:text-github-dark-text mb-8">Project #{id}</h1>
      <div className="github-card p-6 text-github-light-textSecondary dark:text-github-dark-textSecondary">Connect backend to load project details.</div>
    </section>
  );
}


