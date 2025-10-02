export default function Home() {
  return (
    <section className="space-y-12">
      <div className="text-center py-16">
        <h1 className="text-4xl md:text-6xl font-bold text-github-light-text dark:text-github-dark-text mb-4">Ken</h1>
        <h2 className="text-2xl md:text-3xl text-github-light-accent dark:text-github-dark-accent font-mono mb-6">Software Engineer</h2>
        <p className="text-lg text-github-light-textSecondary dark:text-github-dark-textSecondary max-w-2xl mx-auto">Building delightful, secure, and fast web experiences with modern technologies.</p>
      </div>
      <div>
        <h2 className="text-2xl font-bold text-github-light-text dark:text-github-dark-text mb-6">Featured Projects</h2>
        <div className="github-card p-6 text-github-light-textSecondary dark:text-github-dark-textSecondary">Connect backend to list featured projects.</div>
      </div>
    </section>
  );
}


