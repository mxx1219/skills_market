import React from 'react';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Source } from '../types';

interface PluginCardProps {
  source: Source;
}

export const PluginCard: React.FC<PluginCardProps> = ({ source }) => {
  const { github_metadata } = source;
  const name = github_metadata.name || github_metadata.login;
  const description = github_metadata.description || source.ai_summary_eng || '';
  const [imgError, setImgError] = React.useState(false);

  return (
    <Link to={`/plugin/${source.login}`} className="block h-full">
      <div className="flex items-center p-4 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer h-full">
        <div className="flex-shrink-0 mr-4">
          {!imgError ? (
            <img
              src={github_metadata.avatar_url}
              alt={`${name} logo`}
              className="w-12 h-12 rounded-lg object-cover bg-gray-50"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="w-12 h-12 rounded-lg bg-gray-200 flex items-center justify-center text-gray-500 font-bold text-lg">
              {name ? name.charAt(0).toUpperCase() : '?'}
            </div>
          )}
        </div>
        <div className="flex-grow min-w-0 mr-4">
          <h3 className="text-sm font-semibold text-gray-900 truncate">{name}</h3>
          <p className="text-xs text-gray-500 truncate mt-0.5" title={description}>
            {description}
          </p>
        </div>
        <div className="flex-shrink-0 text-gray-400">
          <ChevronRight size={16} />
        </div>
      </div>
    </Link>
  );
};
