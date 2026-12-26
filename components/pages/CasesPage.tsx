import React, { useState } from 'react';
import { ExternalLink, Globe, Code, Users, Cloud } from '../ui/icons';
import { useTranslation } from '../../hooks/useTranslation';

interface CasesPageProps {
  onNavigate: (page: string) => void;
}

interface CaseStudyLink {
  label: string;
  url: string;
}

interface CaseStudy {
  id: string;
  title: string;
  category: string;
  status: string;
  description: string;
  image: string;
  links: CaseStudyLink[];
}

const caseStudies: CaseStudy[] = [
  {
    id: 'madrid-radar',
    title: 'Madrid Radar',
    category: 'Trademark Intelligence',
    status: 'Live platform',
    description: 'International trademark portfolio monitoring and research workflows built around Madrid System records and designated markets.',
    image: '🌐',
    links: [
      { label: 'Madrid Radar', url: 'https://radar.navilon.tech/' },
      { label: 'Portfolio workspace', url: 'https://app.radar.navilon.tech/' }
    ]
  },
  {
    id: 'global-trademark-search',
    title: 'Global Trademark Search',
    category: 'Trademark Intelligence',
    status: 'Live search',
    description: 'A focused search workspace for international marks, holders, classes, designated countries and selected registration events.',
    image: '🔎',
    links: [
      { label: 'Open Global Trademark Search', url: 'https://global-trademark-search.navilon.tech/' }
    ]
  },
  {
    id: 'max-browser-tools',
    title: 'MAX Browser Tools',
    category: 'Browser Products',
    status: 'Product suite',
    description: 'A family of browser extensions for MAX workflows, including chat export, search, media downloads, privacy, analytics and forwarding.',
    image: '💬',
    links: [
      { label: 'MAX products', url: 'https://max.navilon.tech/' },
      { label: 'Chat Exporter', url: 'https://max.navilon.tech/products/chat-exporter/' }
    ]
  },
  {
    id: 'navilon-crm',
    title: 'Navilon CRM',
    category: 'CRM & Automation',
    status: 'Published extension',
    description: 'A browser CRM product for organizing customer work across MAX, WhatsApp and Telegram.',
    image: '📇',
    links: [
      { label: 'Product page', url: 'https://max.navilon.tech/products/navilon-crm/' },
      { label: 'Chrome Web Store', url: 'https://chromewebstore.google.com/detail/navilon-crm-для-max-whats/fghngdjpbfengefgdoeajbcookmgcpcc' }
    ]
  },
  {
    id: 'navilon-trademark-monitor',
    title: 'Navilon Trademark Monitor',
    category: 'Trademark Intelligence',
    status: 'Prototype',
    description: 'A separate local prototype exploring trademark search, monitoring and source-aware workflows around official registry data.',
    image: '🧭',
    links: [
      { label: 'Discuss a private preview', url: 'https://navilon.tech/#contact' }
    ]
  },
  {
    id: 'wb-seller-scanner',
    title: 'WB Seller Scanner',
    category: 'Data Tools',
    status: 'Internal tool',
    description: 'An internal research utility for collecting seller and company records and preparing CRM-ready spreadsheet exports.',
    image: '📊',
    links: [
      { label: 'Discuss a walkthrough', url: 'https://navilon.tech/#contact' }
    ]
  }
];

const categories = [
  { id: 'all', label: 'All Projects', icon: Globe },
  { id: 'Trademark Intelligence', label: 'Trademark Intelligence', icon: Globe },
  { id: 'Browser Products', label: 'Browser Products', icon: Code },
  { id: 'CRM & Automation', label: 'CRM & Automation', icon: Users },
  { id: 'Data Tools', label: 'Data Tools', icon: Cloud }
];

export function CasesPage({ onNavigate }: CasesPageProps) {
  const { t } = useTranslation();
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredCases = caseStudies.filter(caseStudy =>
    selectedCategory === 'all' || caseStudy.category === selectedCategory
  );

  return (
    <div className="min-h-screen bg-deep-blue">
      <section className="relative py-20 bg-gradient-to-r from-deep-blue to-medium-blue">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl lg:text-6xl font-bold mb-6 gradient-text">
              {t.cases.title}
            </h1>
            <p className="text-xl text-soft-gray mb-8">
              {t.cases.subtitle}
            </p>
          </div>
        </div>
      </section>

      <section className="py-8 bg-medium-blue">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                aria-pressed={selectedCategory === category.id}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg transition-all duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-neon-blue to-neon-cyan text-deep-blue neon-glow'
                    : 'bg-deep-blue text-warm-white hover:bg-medium-blue border border-border'
                }`}
              >
                <category.icon className="h-4 w-4" />
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-medium-blue">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-8 text-warm-white">
            {selectedCategory === 'all' ? 'All Projects' : `${selectedCategory} Projects`}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCases.map((caseStudy) => (
              <article key={caseStudy.id} className="glass-effect rounded-2xl overflow-hidden hover:neon-glow transition-all duration-300">
                <div className="p-6 h-full flex flex-col">
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-12 h-12 shrink-0 bg-gradient-to-r from-neon-blue to-neon-cyan rounded-lg flex items-center justify-center text-xl">
                      {caseStudy.image}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-bold text-warm-white">{caseStudy.title}</h3>
                      <p className="text-sm text-soft-gray mt-1">{caseStudy.status}</p>
                    </div>
                  </div>

                  <div className="mb-4">
                    <span className="px-3 py-1 bg-gradient-to-r from-neon-blue to-neon-cyan text-deep-blue rounded-full text-sm font-medium">
                      {caseStudy.category}
                    </span>
                  </div>

                  <p className="text-soft-gray mb-5 text-sm leading-relaxed">
                    {caseStudy.description}
                  </p>

                  <div className="mt-auto flex flex-wrap gap-x-5 gap-y-3">
                    {caseStudy.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-medium text-neon-blue hover:text-neon-cyan transition-colors"
                      >
                        {link.label}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filteredCases.length === 0 && (
            <div className="text-center py-12">
              <p className="text-soft-gray text-lg">No projects found in this category.</p>
            </div>
          )}
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-warm-white mb-4">
            Ready to start your project?
          </h2>
          <p className="text-soft-gray mb-8 max-w-2xl mx-auto">
            Let's discuss how we can help bring your vision to life with our proven expertise and innovative solutions.
          </p>
          <button
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-neon-blue to-neon-cyan text-deep-blue font-semibold py-3 px-8 rounded-lg hover:scale-105 transition-all duration-300 neon-glow"
          >
            Start Your Project
            <ExternalLink className="h-4 w-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
