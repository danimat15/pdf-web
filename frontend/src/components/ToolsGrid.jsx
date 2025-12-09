import React, { useState } from 'react';
import { pdfTools, categories } from '../mockData';
import { useNavigate } from 'react-router-dom';
import * as LucideIcons from 'lucide-react';
import { Button } from './ui/button';

const ToolsGrid = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const navigate = useNavigate();

  const filteredTools = activeCategory === 'all' 
    ? pdfTools 
    : pdfTools.filter(tool => tool.category === activeCategory);

  return (
    <div className="py-16 px-4 max-w-7xl mx-auto">
      {/* Category Filters */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {categories.map((category) => {
          const IconComponent = LucideIcons[category.icon];
          return (
            <Button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              variant={activeCategory === category.id ? "default" : "outline"}
              className={`
                ${activeCategory === category.id 
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white border-none' 
                  : 'bg-black/40 border-purple-500/30 text-gray-300 hover:bg-purple-500/10 hover:border-purple-500/50'}
                transition-all duration-300
              `}
            >
              {IconComponent && <IconComponent className="w-4 h-4 mr-2" />}
              {category.name}
            </Button>
          );
        })}
      </div>

      {/* Tools Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredTools.map((tool) => (
          <div
            key={tool.id}
            onClick={() => navigate(`/tool/${tool.id}`)}
            className="group relative bg-gradient-to-br from-black/60 to-purple-900/20 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-6 cursor-pointer overflow-hidden transition-all duration-300 hover:scale-105 hover:border-purple-500/50 hover:shadow-2xl hover:shadow-purple-500/20"
          >
            {/* Badge */}
            {tool.badge && (
              <div className="absolute top-3 right-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                {tool.badge}
              </div>
            )}

            {/* Hover Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 to-pink-500/0 group-hover:from-purple-500/10 group-hover:to-pink-500/10 transition-all duration-300 rounded-2xl"></div>

            {/* Icon */}
            <div className={`relative w-16 h-16 mb-4 bg-gradient-to-br ${tool.color} rounded-xl flex items-center justify-center text-3xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>
              {tool.icon}
            </div>

            {/* Content */}
            <div className="relative">
              <h3 className="text-lg font-bold text-white mb-2 group-hover:text-purple-300 transition-colors">
                {tool.name}
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                {tool.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ToolsGrid;
