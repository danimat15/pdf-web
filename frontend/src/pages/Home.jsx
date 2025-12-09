import React from 'react';
import Hero from '../components/Hero';
import ToolsGrid from '../components/ToolsGrid';

const Home = () => {
  return (
    <div>
      <Hero />
      <div id="tools-section">
        <ToolsGrid />
      </div>
    </div>
  );
};

export default Home;
