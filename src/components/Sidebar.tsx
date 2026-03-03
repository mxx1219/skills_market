import React from 'react';

interface SidebarProps {
  categories: string[];
  activeCategory: string;
  onSelectCategory: (category: string) => void;
  professionalCategories: string[];
}

export const Sidebar: React.FC<SidebarProps> = ({ categories, activeCategory, onSelectCategory, professionalCategories }) => {
  return (
    <div className="w-64 flex-shrink-0 h-screen sticky top-0 pt-8 pb-4 px-6 overflow-y-auto hidden md:block">
      <h2 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-4">MARKETPLACE</h2>
      
      <div className="mb-6">
        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Companies / Organizations</h3>
        <div className="space-y-1">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => onSelectCategory(category)}
              className={`w-full text-left px-3 py-2 text-sm rounded-md transition-colors ${
                activeCategory === category
                  ? 'bg-gray-100 text-gray-900 font-medium'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {professionalCategories.length > 0 && (
        <div className="mb-6">
          <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Professional Developers</h3>
          <div className="space-y-1">
            {professionalCategories.map((category) => (
              <button
                key={category}
                onClick={() => onSelectCategory(category)}
                className={`w-full text-left px-3 py-2 text-sm rounded-md transition-colors ${
                  activeCategory === category
                    ? 'bg-gray-100 text-gray-900 font-medium'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                {category.split('(')[0].trim()}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
