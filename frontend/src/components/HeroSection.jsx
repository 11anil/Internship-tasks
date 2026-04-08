import React from 'react';
import { ArrowRight, BookOpen, Clock } from 'lucide-react'; // Optional: npm install lucide-react

const HeroSection = () => {
  return (
    <section className="bg-transparent pt-12 pb-16 transition-colors duration-300">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* Main Grid: Featured Post Style */}
        <div className="group relative grid grid-cols-1 overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 lg:grid-cols-2">
          
          {/* Image Side */}
          <div className="relative h-64 overflow-hidden lg:h-auto">
            <img 
              src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=1000" 
              alt="Featured post" 
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-linear-to-t from-slate-900/40 to-transparent lg:hidden" />
          </div>

          {/* Content Side */}
          <div className="flex flex-col justify-center p-8 lg:p-12">
            <div className="flex items-center gap-3 text-sm font-semibold text-blue-600 dark:text-blue-400">
              <span className="uppercase tracking-wider">Featured Article</span>
              <span className="h-1 w-1 rounded-full bg-slate-300 dark:bg-slate-700" />
              <span className="text-slate-500 dark:text-slate-400 font-medium flex items-center gap-1">
                <Clock size={14} /> 5 min read
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-bold leading-tight text-slate-900 dark:text-white sm:text-4xl">
              Building a Sustainable Creative Career in the Age of AI
            </h1>
            
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-400 line-clamp-3">
              Explore how modern creators are leveraging new tools to speed up their workflow without losing the human touch that readers crave.
            </p>

            <div className="mt-8 flex items-center gap-4">
              <button className="flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-bold text-white transition-all hover:bg-blue-700 hover:shadow-lg active:scale-95">
                Read Full Story <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Quick Stats/Categories */}
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {['Engineering', 'Design', 'Product', 'Culture'].map((category) => (
            <button 
              key={category}
              className="flex items-center justify-center gap-2 rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 py-4 text-sm font-medium text-slate-600 dark:text-slate-400 transition-all hover:border-blue-200 dark:hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-slate-800 hover:text-blue-600 dark:hover:text-blue-400"
            >
              <BookOpen size={16} />
              {category}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;