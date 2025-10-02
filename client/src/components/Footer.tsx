export function Footer() {
  return (
    <footer className="border-t border-github-light-border dark:border-github-dark-border bg-github-light-surface dark:bg-github-dark-surface">
      <div className="container mx-auto px-4 py-6 text-sm text-github-light-textSecondary dark:text-github-dark-textSecondary flex justify-between items-center">
        <span>© {new Date().getFullYear()} Ken • Portfolio</span>
        <span className="font-mono text-github-light-accent dark:text-github-dark-accent">Built with React & TypeScript</span>
      </div>
    </footer>
  );
}


