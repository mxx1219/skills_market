import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowUpRight, Check, BookOpen, Copy, Github, ArrowLeft, Download } from 'lucide-react';
import { Source } from '../types';
import rawData from '../data/marketplace_data.json';
import { Tiers } from '../types';

// Helper to get source data
const getSourceData = (login: string): Source | undefined => {
  // rawData from marketplace_data.json has a 'tiers' property
  const data = rawData as any;
  const tiersData = (data.tiers || data) as Tiers;
  
  const allSources: Source[] = [
    ...(tiersData['Tier-1']?.sources || []),
    ...(tiersData['Tier-2']?.sources || []),
    ...(tiersData['Tier-3']?.sources || []),
    ...(tiersData['Tier-4']?.sources || []),
  ];
  return allSources.find(s => s.login.toLowerCase() === login.toLowerCase());
};

export const PluginDetail: React.FC = () => {
  const { login } = useParams<{ login: string }>();
  const source = login ? getSourceData(login) : undefined;
  const [copied, setCopied] = React.useState(false);

  if (!source) {
    return (
      <div className="min-h-screen bg-[#FDFBF7] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900">Plugin not found</h2>
          <Link to="/" className="text-blue-600 hover:underline mt-4 inline-block">
            Return to Marketplace
          </Link>
        </div>
      </div>
    );
  }

  const { github_metadata, repos } = source;
  const name = github_metadata.name || github_metadata.login;
  const description = github_metadata.description || source.ai_summary_eng || '';
  const blogUrl = github_metadata.blog && github_metadata.blog.startsWith('http') ? github_metadata.blog : github_metadata.blog ? `https://${github_metadata.blog}` : null;
  
  // Calculate total skills
  const totalSkills = repos?.reduce((acc, repo) => acc + (repo.skills?.length || 0), 0) || 0;

  const handleCopyCommand = () => {
    navigator.clipboard.writeText(`/add-plugin ${source.login}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] font-sans text-gray-900 flex">
      {/* Left Sidebar */}
      <div className="w-64 flex-shrink-0 p-8 hidden md:block">
        <div className="mb-8">
          <Link to="/" className="text-gray-500 hover:text-gray-900 text-sm flex items-center gap-1 mb-1">
            <ArrowLeft size={14} /> Back
          </Link>
          <div className="text-sm text-gray-500">
            <Link to="/" className="hover:text-gray-900">Marketplace</Link> 
            {source.market_category && (
              <>
                <span className="mx-1">/</span>
                <span className="text-gray-900">{source.market_category}</span>
              </>
            )}
          </div>
        </div>

        <div className="space-y-4 text-sm">
          <div>
            <span className="text-gray-500 block mb-1">Created by</span>
            {blogUrl ? (
              <a 
                href={blogUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-blue-600 font-medium hover:underline"
              >
                {name}
              </a>
            ) : (
              <span className="font-medium text-gray-900">{name}</span>
            )}
          </div>

          <div>
            <span className="text-gray-500 block mb-1">Verified by Trae</span>
            <div className="flex items-center text-gray-900 font-medium">
               <Check size={14} className="mr-1 text-green-600" /> Verified
            </div>
          </div>

          <div>
            <a 
              href={`https://github.com/${source.login}`}
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center text-gray-500 hover:text-gray-900 group"
            >
              View Source <ArrowUpRight size={14} className="ml-1 opacity-70 group-hover:opacity-100" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8 max-w-4xl">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <img 
              src={github_metadata.avatar_url} 
              alt={name} 
              className="w-16 h-16 rounded-xl bg-gray-50 object-cover shadow-sm"
            />
            <h1 className="text-3xl font-bold text-gray-900">{name}</h1>
          </div>
          
          <button className="bg-black text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors">
            Sign In To Add
          </button>
        </div>

        <p className="text-gray-600 text-lg mb-8 max-w-2xl">
          {description}
        </p>

        {/* Command Snippet */}
        <div className="bg-[#F3F4F6] rounded-lg p-4 font-mono text-sm text-gray-600 flex items-center justify-between mb-12">
          <span>/add-plugin {source.login}</span>
          <button 
            onClick={handleCopyCommand}
            className="text-gray-400 hover:text-gray-600 transition-colors"
            title="Copy command"
          >
            {copied ? <Check size={16} className="text-green-600" /> : <Copy size={16} />}
          </button>
        </div>

        {/* Repos & Skills */}
        <div className="mb-4 flex items-center gap-2">
          <h2 className="text-xl font-medium text-gray-900">Skills</h2>
          <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full text-xs font-medium">
            {totalSkills}
          </span>
        </div>

        <div className="space-y-8">
          {repos && repos.length > 0 ? (
            repos.map((repo) => (
              <div key={repo.name} className="border border-gray-100 rounded-xl overflow-hidden bg-white shadow-sm">
                {/* Repo Header */}
                <div className="bg-gray-50/50 px-6 py-4 border-b border-gray-100 flex items-center gap-3">
                    <img 
                        src={github_metadata.avatar_url} 
                        alt={name} 
                        className="w-6 h-6 rounded-md bg-gray-50 object-cover opacity-80"
                    />
                    <a 
                        href={repo.github_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-gray-900 hover:text-blue-600 hover:underline flex items-center gap-1"
                    >
                        {repo.name}
                    </a>
                </div>

                {/* Skills List */}
                <div className="divide-y divide-gray-50">
                  {repo.skills && repo.skills.length > 0 ? (
                    repo.skills.map((skill) => (
                      <div key={skill.skillId || skill.name} className="p-6 hover:bg-gray-50 transition-colors group">
                        <div className="flex items-start gap-4">
                          <div className="mt-1 text-gray-400 group-hover:text-gray-600">
                            <BookOpen size={18} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                                <a 
                                    href={skill.github_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-base font-medium text-gray-900 hover:text-blue-600 hover:underline block mb-1"
                                >
                                  {skill.name}
                                </a>
                                {skill.installs !== undefined && (
                                    <div className="flex items-center text-gray-400 text-xs bg-gray-50 px-2 py-1 rounded-full">
                                        <Download size={12} className="mr-1" />
                                        {skill.installs.toLocaleString()}
                                    </div>
                                )}
                            </div>
                            <p className="text-gray-500 text-sm line-clamp-2 leading-relaxed">
                              {skill.description.replace(/^['"]|['"]$/g, '')} {/* Remove surrounding single or double quotes if present */}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="p-6 text-gray-400 italic text-sm">No skills found in this repository.</div>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="text-gray-500 italic">No repositories or skills found for this plugin.</div>
          )}
        </div>
      </div>
    </div>
  );
};
