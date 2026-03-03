import React from 'react';
import { Search } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <div className="flex items-center justify-between py-8 px-8 w-full">
      <h1 className="text-3xl font-medium text-gray-900 tracking-tight">
        Extend the agent with Skills
      </h1>
      <div className="relative w-64">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-4 w-4 text-gray-400" />
        </div>
        <input
          type="text"
          className="block w-full pl-10 pr-3 py-2 border border-transparent rounded-full leading-5 bg-gray-100 text-gray-900 placeholder-gray-500 focus:outline-none focus:bg-white focus:ring-1 focus:ring-gray-300 focus:border-gray-300 sm:text-sm transition-colors"
          placeholder="Search plugins"
        />
      </div>
    </div>
  );
};
