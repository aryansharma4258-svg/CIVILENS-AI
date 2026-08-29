import React from 'react';
import { Shield } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Shield size={24} className="text-blue-500" />
            <span className="text-xl font-bold text-white">CivicLens AI</span>
          </div>
          
          <div className="text-center md:text-right text-sm text-slate-400">
            <p className="mb-2">
              CivicLens provides AI-assisted analysis, not official government verification.
            </p>
            <p>Review AI-generated information before submitting a complaint.</p>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-slate-800 text-sm text-center text-slate-500">
          &copy; {new Date().getFullYear()} CivicLens AI. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
