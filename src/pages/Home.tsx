import React, { useState, useMemo } from 'react';
import { Sidebar } from '../components/Sidebar';
import { Header } from '../components/Header';
import { PluginCard } from '../components/PluginCard';
import { Footer } from '../components/Footer';
import rawData from '../data/marketplace_data.json';
import { Tiers, Source } from '../types';

// Process data to flat list
const data = rawData as any;
const tiersData = (data.tiers || data) as Tiers;

const commercialSources: Source[] = [
  ...(tiersData['Tier-1']?.sources || []),
  ...(tiersData['Tier-2']?.sources || []),
  ...(tiersData['Tier-3']?.sources || []),
];

const professionalSources: Source[] = [
  ...(tiersData['Tier-4']?.sources || []),
];

// Define categories order to match screenshot and data
const COMMERCIAL_CATEGORY_ORDER = [
  "Featured",
  "Infrastructure",
  "Data & Analytics",
  "Productivity",
  "Payments",
  "Agent Orchestration",
  "Automation",
  "Database",
  "Design Tools",
  "Developer Tools",
  "Media Processing",
  "Search & Discovery",
  "Security",
  "Web Development"
];

export const Home: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('');

  // Group commercial sources by category
  const groupedCommercialSources = useMemo(() => {
    const groups: Record<string, Source[]> = {};
    
    // Initialize groups with empty arrays based on order
    COMMERCIAL_CATEGORY_ORDER.forEach(cat => {
      groups[cat] = [];
    });
    
    commercialSources.forEach(source => {
      const category = source.market_category || 'Other';
      if (!groups[category]) {
        groups[category] = [];
      }
      groups[category].push(source);
    });

    return groups;
  }, []);

  // Group professional sources by category
  const groupedProfessionalSources = useMemo(() => {
    const groups: Record<string, Source[]> = {};
    
    professionalSources.forEach(source => {
      // Use market_category if available, otherwise fallback to 'Other'
      let category = source.market_category && source.market_category.trim() !== '' ? source.market_category : 'Other';
      
      if (!groups[category]) {
        groups[category] = [];
      }
      groups[category].push(source);
    });
    return groups;
  }, []);

  const professionalCategories = useMemo(() => {
      return Object.keys(groupedProfessionalSources).sort();
  }, [groupedProfessionalSources]);


  const scrollToCategory = (category: string) => {
    setActiveCategory(category);
    const element = document.getElementById(`category-${category}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="flex min-h-screen bg-[#FDFBF7] font-sans text-gray-900">
      <Sidebar 
        categories={COMMERCIAL_CATEGORY_ORDER} 
        professionalCategories={professionalCategories}
        activeCategory={activeCategory} 
        onSelectCategory={scrollToCategory} 
      />
      
      <div className="flex-1 flex flex-col min-w-0">
        <Header />
        
        <main className="flex-1 px-8 pb-12 w-full">
          <div className="space-y-12">
            
            {/* Commercial Section Header (Optional visual separation in main content) */}
            {/* <h2 className="text-xl font-bold text-gray-900 border-b pb-2">Commercial Companies / Open Source Organizations</h2> */}

            {COMMERCIAL_CATEGORY_ORDER.map((category) => {
              const sources = groupedCommercialSources[category];
              if (!sources || sources.length === 0) return null;

              return (
                <section key={category} id={`category-${category}`} className="scroll-mt-8">
                  <h2 className="text-sm font-medium text-gray-500 mb-4">{category}</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {sources.map((source) => (
                      <PluginCard key={source.login} source={source} />
                    ))}
                  </div>
                </section>
              );
            })}
            
            {/* Handle other commercial categories */}
            {Object.keys(groupedCommercialSources).filter(cat => !COMMERCIAL_CATEGORY_ORDER.includes(cat)).map(category => {
               const sources = groupedCommercialSources[category];
               if (!sources || sources.length === 0) return null;
               
               return (
                <section key={category} id={`category-${category}`} className="scroll-mt-8">
                  <h2 className="text-sm font-medium text-gray-500 mb-4">{category}</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {sources.map((source) => (
                      <PluginCard key={source.login} source={source} />
                    ))}
                  </div>
                </section>
              );
            })}

            {/* Professional Developers Section */}
            {professionalSources.length > 0 && (
                <>
                  <div className="pt-8 border-t border-gray-200 mt-8 mb-8">
                      <h2 className="text-xl font-bold text-gray-900">Professional Developers</h2>
                  </div>

                  {professionalCategories.map((category) => {
                      const sources = groupedProfessionalSources[category];
                      if (!sources || sources.length === 0) return null;

                      return (
                          <section key={category} id={`category-${category}`} className="scroll-mt-8">
                              <h2 className="text-sm font-medium text-gray-500 mb-4">{category}</h2>
                              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                  {sources.map((source) => (
                                      <PluginCard key={source.login} source={source} />
                                  ))}
                              </div>
                          </section>
                      );
                  })}
                </>
            )}

          </div>
        </main>
        
        <Footer />
      </div>
    </div>
  );
};
