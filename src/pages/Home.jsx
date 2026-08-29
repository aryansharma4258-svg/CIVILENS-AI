import React from 'react';
import { Link } from 'react-router-dom';
import { Camera, MapPin, Zap, Shield, FileText, ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white pt-16 pb-32">
        <div className="absolute inset-y-0 w-full h-full bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-30"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6">
              See a Problem. Let AI Turn It Into Action.
            </h1>
            <p className="text-xl text-slate-600 mb-10 leading-relaxed">
              CivicLens uses multimodal AI to identify visible civic issues from photographs, assess their urgency, and turn them into structured, actionable reports.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/report"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all active:scale-[0.98] shadow-lg shadow-blue-600/20 hover:shadow-xl hover:shadow-blue-600/30"
              >
                <Camera size={20} />
                Report an Issue
              </Link>
              <Link
                to="/dashboard"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-xl font-semibold hover:bg-slate-50 hover:text-slate-900 transition-all active:scale-[0.98]"
              >
                View Dashboard
                <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">How It Works</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Three simple steps to transform civic observations into structured reports.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 relative overflow-hidden group hover:shadow-md transition-shadow">
              <div className="absolute top-0 right-0 p-4 text-9xl font-black text-slate-50 -mt-10 -mr-6 select-none group-hover:text-blue-50 transition-colors">
                01
              </div>
              <div className="relative z-10">
                <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6">
                  <Camera size={28} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Capture</h3>
                <p className="text-slate-600">
                  Take or upload a photograph of a visible civic problem like a pothole, broken streetlight, or garbage accumulation.
                </p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 relative overflow-hidden group hover:shadow-md transition-shadow">
              <div className="absolute top-0 right-0 p-4 text-9xl font-black text-slate-50 -mt-10 -mr-6 select-none group-hover:text-indigo-50 transition-colors">
                02
              </div>
              <div className="relative z-10">
                <div className="w-14 h-14 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center mb-6">
                  <Zap size={28} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Understand</h3>
                <p className="text-slate-600">
                  Gemini analyzes the visible issue, categorizes it, and estimates the severity and potential risk.
                </p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 relative overflow-hidden group hover:shadow-md transition-shadow">
              <div className="absolute top-0 right-0 p-4 text-9xl font-black text-slate-50 -mt-10 -mr-6 select-none group-hover:text-emerald-50 transition-colors">
                03
              </div>
              <div className="relative z-10">
                <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-6">
                  <FileText size={28} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Act</h3>
                <p className="text-slate-600">
                  Generate an actionable, formal complaint ready for manual submission to the appropriate authority.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Built for Citizens. Powered by AI.</h2>
              <div className="space-y-6">
                <FeatureRow 
                  icon={<Zap className="text-amber-500" />} 
                  title="AI Image Analysis" 
                  desc="Automatically identify and categorize civic issues with high accuracy using Gemini Vision."
                />
                <FeatureRow 
                  icon={<Shield className="text-rose-500" />} 
                  title="Severity Assessment" 
                  desc="Objectively assess the urgency and potential risks to prioritize critical issues."
                />
                <FeatureRow 
                  icon={<FileText className="text-blue-500" />} 
                  title="Smart Complaint Generation" 
                  desc="Draft formal, factual complaints instantly, saving time and improving clarity."
                />
                <FeatureRow 
                  icon={<MapPin className="text-emerald-500" />} 
                  title="Location-Aware Reports" 
                  desc="Optionally attach precise coordinates to help authorities locate the exact problem."
                />
              </div>
            </div>
            <div className="bg-slate-100 rounded-3xl p-8 relative overflow-hidden border border-slate-200">
              <img 
                src="https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&q=80&w=800" 
                alt="Pothole on road" 
                className="w-full h-auto rounded-xl shadow-lg object-cover aspect-video"
              />
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white/95 backdrop-blur-sm p-6 rounded-xl shadow-xl w-4/5 border border-slate-200">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="font-bold text-slate-900 text-lg">Large Pothole</h4>
                    <p className="text-sm text-slate-500">Road Infrastructure</p>
                  </div>
                  <span className="bg-rose-100 text-rose-700 text-xs font-bold px-2 py-1 rounded-md">High Severity</span>
                </div>
                <p className="text-sm text-slate-600 mb-4 line-clamp-2">
                  Deep structural damage to the road surface creating a severe hazard for two-wheelers and potential alignment damage to cars.
                </p>
                <div className="flex items-center gap-2 text-xs font-medium text-emerald-600 bg-emerald-50 w-max px-2 py-1 rounded">
                  <Zap size={14} /> AI Confidence: 94%
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Responsible AI Notice */}
      <section className="bg-blue-50 py-16 border-t border-blue-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Shield size={48} className="mx-auto text-blue-600 mb-6" />
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Responsible AI</h2>
          <p className="text-slate-600 text-lg">
            CivicLens provides AI-assisted analysis, not official government verification. The application operates strictly as an assistant. Users should review AI-generated information before submitting a complaint to real authorities. We do not automatically contact government agencies.
          </p>
        </div>
      </section>
    </div>
  );
}

function FeatureRow({ icon, title, desc }) {
  return (
    <div className="flex gap-4">
      <div className="flex-shrink-0 w-12 h-12 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-center shadow-sm">
        {icon}
      </div>
      <div>
        <h4 className="text-lg font-semibold text-slate-900 mb-1">{title}</h4>
        <p className="text-slate-600 leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}
