import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FileHeart, Menu, LogIn, UserPlus } from 'lucide-react';
import { Button } from './ui/button';

const Navbar = () => {
  const navigate = useNavigate();

  const scrollToTools = () => {
    const toolsSection = document.getElementById('tools-section');
    if (toolsSection) {
      toolsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-purple-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div 
            onClick={() => navigate('/')}
            className="flex items-center space-x-2 cursor-pointer group"
          >
            <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-2 rounded-lg transform group-hover:scale-110 transition-transform duration-300">
              <FileHeart className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold">
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Galaxy</span>
              <span className="text-white">PDF</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            <Button 
              onClick={() => navigate('/tool/merge')}
              variant="ghost" 
              className="text-gray-300 hover:text-white hover:bg-purple-500/10"
            >
              Merge PDF
            </Button>
            <Button 
              onClick={() => navigate('/tool/split')}
              variant="ghost" 
              className="text-gray-300 hover:text-white hover:bg-purple-500/10"
            >
              Split PDF
            </Button>
            <Button 
              onClick={() => navigate('/tool/compress')}
              variant="ghost" 
              className="text-gray-300 hover:text-white hover:bg-purple-500/10"
            >
              Compress PDF
            </Button>
            <Button 
              onClick={() => navigate('/tool/pdf-to-word')}
              variant="ghost" 
              className="text-gray-300 hover:text-white hover:bg-purple-500/10"
            >
              Convert PDF
            </Button>
            <Button 
              onClick={scrollToTools}
              variant="ghost" 
              className="text-gray-300 hover:text-white hover:bg-purple-500/10"
            >
              All PDF Tools
            </Button>
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            <Button 
              onClick={() => navigate('/signin')}
              variant="ghost" 
              className="text-gray-300 hover:text-white hover:bg-purple-500/10"
            >
              <LogIn className="w-4 h-4 mr-2" />
              Login
            </Button>
            <Button 
              onClick={() => navigate('/signup')}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
            >
              <UserPlus className="w-4 h-4 mr-2" />
              Sign up
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Button variant="ghost" size="icon" className="text-gray-300 hover:text-white">
              <Menu className="w-6 h-6" />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
