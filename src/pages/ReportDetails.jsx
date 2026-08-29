import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getReportById, deleteReport } from '../utils/storage';
import { ArrowLeft, MapPin, AlertTriangle, Shield, Copy, Trash2, CheckCircle, Calendar, Tag } from 'lucide-react';

export default function ReportDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [report, setReport] = useState(null);
  const [toast, setToast] = useState('');

  useEffect(() => {
    const data = getReportById(id);
    if (data) {
      setReport(data);
    } else {
      // If it's a demo report that doesn't exist in local storage, handle it
      // The demo reports are injected in Dashboard, but let's redirect if not found
      if (id.startsWith('demo-')) {
        navigate('/dashboard');
      } else {
        navigate('/dashboard');
      }
    }
  }, [id, navigate]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this report?')) {
      deleteReport(id);
      navigate('/dashboard', { state: { showToast: 'Report deleted successfully' } });
    }
  };

  const copyToClipboard = () => {
    if (report?.complaint) {
      navigator.clipboard.writeText(report.complaint);
      showToast('Copied to clipboard ✓');
    }
  };

  if (!report) return null;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Toast */}
      {toast && (
        <div className="fixed bottom-4 right-4 bg-slate-900 text-white px-4 py-3 rounded-lg shadow-xl flex items-center gap-2 z-50 animate-in fade-in slide-in-from-bottom-5">
          <CheckCircle size={18} className="text-emerald-400" />
          <span className="text-sm font-medium">{toast}</span>
        </div>
      )}

      <div className="mb-6">
        <Link to="/dashboard" className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-colors">
          <ArrowLeft size={18} /> Back to Dashboard
        </Link>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="grid md:grid-cols-2">
          {/* Left: Image & Meta */}
          <div className="border-r border-slate-200">
            <div className="relative">
              <img src={report.image} alt={report.issue} className="w-full aspect-video object-cover md:aspect-auto md:h-80" />
              <div className="absolute top-4 left-4">
                <span className={`text-xs font-bold px-3 py-1.5 rounded-md shadow-md ${
                  report.severity === 'Critical' ? 'bg-rose-500 text-white' :
                  report.severity === 'High' ? 'bg-orange-500 text-white' :
                  report.severity === 'Medium' ? 'bg-amber-400 text-amber-950' :
                  'bg-emerald-500 text-white'
                }`}>
                  {report.severity} Severity
                </span>
              </div>
            </div>
            
            <div className="p-6 md:p-8 space-y-6">
              <div>
                <h1 className="text-2xl font-bold text-slate-900 mb-2">{report.issue}</h1>
                <div className="flex flex-wrap gap-4 text-sm text-slate-500">
                  <div className="flex items-center gap-1.5"><Tag size={16} /> {report.category}</div>
                  <div className="flex items-center gap-1.5"><Calendar size={16} /> {new Date(report.createdAt).toLocaleDateString()}</div>
                </div>
              </div>

              {report.location && (
                <div className="flex items-start gap-3 bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <MapPin className="text-blue-500 shrink-0 mt-0.5" size={20} />
                  <div>
                    <p className="text-sm font-semibold text-slate-900">Location Recorded</p>
                    <p className="text-sm text-slate-500 font-mono mt-1">
                      {report.location.latitude.toFixed(6)}, {report.location.longitude.toFixed(6)}
                    </p>
                  </div>
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 mb-1">Description</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{report.description}</p>
                </div>
                
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 mb-1">Potential Risk</h3>
                  <div className="flex gap-2 items-start text-sm text-rose-700 bg-rose-50 p-3 rounded-lg border border-rose-100">
                    <AlertTriangle size={16} className="shrink-0 mt-0.5" />
                    <p>{report.risk}</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-slate-900 mb-1">Recommended Authority</h3>
                  <p className="text-sm text-slate-600">{report.recommendedAuthority}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Complaint */}
          <div className="p-6 md:p-8 bg-slate-50 flex flex-col h-full">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Shield size={20} className="text-indigo-600" />
                AI-Generated Complaint
              </h2>
            </div>
            
            <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm mb-6 flex-grow">
              <h3 className="font-bold text-slate-900 mb-4">{report.complaintTitle || 'Formal Complaint'}</h3>
              <div className="text-sm text-slate-700 whitespace-pre-wrap font-serif leading-relaxed">
                {report.complaint}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mt-auto">
              <button 
                onClick={copyToClipboard}
                className="flex-1 py-3 px-4 bg-indigo-600 text-white rounded-lg font-medium shadow-sm hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2"
              >
                <Copy size={18} /> Copy Complaint
              </button>
              
              {!report.isDemo && (
                <button 
                  onClick={handleDelete}
                  className="py-3 px-4 bg-white border border-rose-200 text-rose-600 rounded-lg font-medium hover:bg-rose-50 transition-colors flex items-center justify-center gap-2"
                >
                  <Trash2 size={18} /> Delete
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
