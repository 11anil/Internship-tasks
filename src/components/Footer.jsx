import { Link } from 'react-router-dom';


const Footer = () => {
  return (
    <footer className="border-t border-border-primary bg-bg-card transition-colors duration-300">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          {/* Brand/Logo Section */}
          <div className="space-y-6 xl:col-span-1">
            <Link to="/" className="flex items-center gap-2 group">
              <span className="text-2xl font-bold tracking-tight text-text-primary group-hover:opacity-80 transition-opacity">
                Minimal<span className="text-blue-600">Blog</span>
              </span>
            </Link>
            <p className="text-sm leading-6 text-text-secondary max-w-xs">
              A meticulously designed, clean space for your thoughts, photos, and deep dives into technology and life.
            </p>
            <div className="flex space-x-5 text-text-secondary/50">
              <a href="#" className="hover:text-blue-500 transition-colors">
                <span className="sr-only">Twitter</span>
                <TwitterIcon />
              </a>
              <a href="#" className="hover:text-text-primary transition-colors">
                <span className="sr-only">GitHub</span>
                <GitHubIcon />
              </a>
              <a href="#" className="hover:text-blue-700 transition-colors">
                <span className="sr-only">LinkedIn</span>
                <LinkedinIcon />
              </a>
              <a href="#" className="hover:text-pink-600 transition-colors">
                <span className="sr-only">Instagram</span>
                <InstagramIcon />
              </a>
            </div>
          </div>

          {/* Links Section */}
          <div className="mt-12 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-bold leading-6 text-text-primary">Navigation</h3>
                <ul role="list" className="mt-6 space-y-4">
                  <li>
                    <Link to="/" className="text-sm leading-6 text-text-secondary hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Home</Link>
                  </li>
                  <li>
                    <Link to="/posts" className="text-sm leading-6 text-text-secondary hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Posts</Link>
                  </li>
                  <li>
                    <Link to="/albums" className="text-sm leading-6 text-text-secondary hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Albums</Link>
                  </li>
                  <li>
                    <Link to="/about" className="text-sm leading-6 text-text-secondary hover:text-blue-600 dark:hover:text-blue-400 transition-colors">About</Link>
                  </li>
                </ul>
              </div>
              <div className="mt-10 md:mt-0">
                <h3 className="text-sm font-bold leading-6 text-text-primary">Legal</h3>
                <ul role="list" className="mt-6 space-y-4">
                  <li>
                    <a href="#" className="text-sm leading-6 text-text-secondary hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Privacy Policy</a>
                  </li>
                  <li>
                    <a href="#" className="text-sm leading-6 text-text-secondary hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Terms of Service</a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="mt-12 border-t border-border-primary pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs leading-5 text-text-secondary">
            &copy; {new Date().getFullYear()} MinimalBlog, Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
            <span className="text-xs font-semibold text-text-secondary">All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Inline SVG components
const TwitterIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
  </svg>
);

const LinkedinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const GitHubIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A4.8 4.8 0 0 0 8 18v4"></path>
  </svg>
);

export default Footer;
