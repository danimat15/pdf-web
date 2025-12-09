import React from 'react';
import { Sparkles, Star } from 'lucide-react';

const Hero = () => {
  return (
    <div className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
      {/* Animated Stars Background */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(50)].map((_, i) => (
          <Star
            key={i}
            className="absolute text-purple-400/20 animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 10 + 5}px`,
              height: `${Math.random() * 10 + 5}px`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${Math.random() * 3 + 2}s`
            }}
          />
        ))}
      </div>

      {/* Gradient Orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-600/30 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-600/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <div className="flex items-center justify-center mb-6">
          <Sparkles className="w-8 h-8 text-purple-400 animate-pulse" />
          <span className="mx-3 text-purple-300 font-medium">Every tool you need in the galaxy</span>
          <Sparkles className="w-8 h-8 text-pink-400 animate-pulse" />
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent animate-gradient">
            Every tool you need
          </span>
          <br />
          <span className="text-white">to work with PDFs</span>
          <br />
          <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-gradient">
            in one place
          </span>
        </h1>

        <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
          Every tool you need to use PDFs, at your fingertips. All are 100% FREE and easy to use!
          <br />
          Merge, split, compress, convert, rotate, unlock and watermark PDFs with just a few clicks.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <div className="px-6 py-3 bg-purple-500/10 border border-purple-500/30 rounded-lg backdrop-blur-sm">
            <span className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">22+</span>
            <p className="text-sm text-gray-400 mt-1">PDF Tools</p>
          </div>
          <div className="px-6 py-3 bg-pink-500/10 border border-pink-500/30 rounded-lg backdrop-blur-sm">
            <span className="text-3xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">100%</span>
            <p className="text-sm text-gray-400 mt-1">Free to Use</p>
          </div>
          <div className="px-6 py-3 bg-purple-500/10 border border-purple-500/30 rounded-lg backdrop-blur-sm">
            <span className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Secure</span>
            <p className="text-sm text-gray-400 mt-1">& Private</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
