const Footer = () => {
  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-gray-200 dark:border-slate-700 mt-auto">
      <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-gray-500 dark:text-gray-400">
        <span>© {new Date().getFullYear()} Vault Games</span>
        <span>
          Datos provistos por{' '}
          <a
            href="https://rawg.io"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 dark:text-blue-400 hover:underline"
          >
            RAWG.io
          </a>
        </span>
      </div>
    </footer>
  );
};

export default Footer;
