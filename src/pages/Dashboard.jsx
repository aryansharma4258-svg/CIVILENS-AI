import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { getReports, deleteReport } from '../utils/storage';
import { getXP, getLevelInfo } from '../utils/xp';
import { Shield, Trash2, MapPin, Eye, Search, Filter, CheckCircle, AlertTriangle } from 'lucide-react';

export default function Dashboard() {
  const location = useLocation();
  const [reports, setReports] = useState([]);
  const [xp, setXp] = useState(0);
  const [toast, setToast] = useState('');
  
  const [search, setSearch] = useState('');
  const [filterSeverity, setFilterSeverity] = useState('All');
  
  useEffect(() => {
    loadData();
    if (location.state?.showToast) {
      setToast(location.state.showToast);
      setTimeout(() => setToast(''), 4000);
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  const loadData = () => {
    const data = getReports();
    // Insert demo data if empty
    if (data.length === 0) {
      const demoData = [
        {
          id: 'demo-1',
          image: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&q=80&w=400',
          issue: 'Large Pothole',
          category: 'Road Infrastructure',
          severity: 'High',
          confidence: 94,
          status: 'Pending',
          isDemo: true,
          createdAt: new Date(Date.now() - 86400000).toISOString(),
          location: { latitude: 34.0522, longitude: -118.2437 }
        },
        {
          id: 'demo-2',
          image: 'https://images.unsplash.com/photo-1604085449298-6bbbfab6a157?auto=format&fit=crop&q=80&w=400',
          issue: 'Garbage Accumulation',
          category: 'Waste Management',
          severity: 'Medium',
          confidence: 88,
          status: 'Pending',
          isDemo: true,
          createdAt: new Date(Date.now() - 172800000).toISOString(),
          location: null
        }
      ];
      setReports(demoData);
    } else {
      setReports(data);
    }
    setXp(getXP());
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this report?')) {
      deleteReport(id);
      loadData();
      setToast('Report deleted successfully');
      setTimeout(() => setToast(''), 3000);
    }
  };

  const levelInfo = getLevelInfo(xp);
  
  const filteredReports = reports.filter(r => {
    const matchesSearch = r.issue.toLowerCase().includes(search.toLowerCase()) || r.category.toLowerCase().includes(search.toLowerCase());
    const matchesSeverity = filterSeverity === 'All' || r.severity === filterSeverity;
    return matchesSearch && matchesSeverity;
  });

  const highCriticalCount = reports.filter(r => r.severity === 'High' || r.severity === 'Critical').length;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Toast */}
      {toast && (
        <div className="fixed bottom-4 right-4 bg-slate-900 text-white px-4 py-3 rounded-lg shadow-xl flex items-center gap-2 z-50 animate-in fade-in slide-in-from-bottom-5">
          <CheckCircle size={18} className="text-emerald-400" />
          <span className="text-sm font-medium">{toast}</span>
        </div>
      )}

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-slate-600">Track your civic contributions and reports.</p>
      </div>

      {/* Stats & XP */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <div className="md:col-span-2 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 text-white shadow-md relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Shield size={120} />
          </div>
          <div className="relative z-10">
            <p className="text-blue-100 mb-1 text-sm font-medium uppercase tracking-wider">Civic Level</p>
            <h2 className="text-3xl font-bold mb-4">{levelInfo.title}</h2>
            
            <div className="flex justify-between text-sm mb-2">
              <span>{xp} XP</span>
              <span className="text-blue-200">Next: {levelInfo.max} XP</span>
            </div>
            <div className="w-full bg-black/20 rounded-full h-2.5 backdrop-blur-sm">
              <div className="bg-white h-2.5 rounded-full" style={{ width: `${levelInfo.progress}%` }}></div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col justify-center">
          <p className="text-slate-500 text-sm font-medium">Total Reports</p>
          <h3 className="text-4xl font-bold text-slate-900 mt-2">{reports.length}</h3>
        </div>
        
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col justify-center">
          <p className="text-slate-500 text-sm font-medium">High / Critical Issues</p>
          <h3 className="text-4xl font-bold text-rose-600 mt-2">{highCriticalCount}</h3>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-grow">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="Search issues or categories..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
          />
        </div>
        <div className="relative min-w-[200px]">
          <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={18} />
          <select
            value={filterSeverity}
            onChange={(e) => setFilterSeverity(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none appearance-none bg-white"
          >
            <option value="All">All Severities</option>
            <option value="Critical">Critical</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>
      </div>

      {/* Reports Grid */}
      {filteredReports.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReports.map((report) => (
            <div key={report.id} className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col">
              <div className="relative h-48 bg-slate-100">
                <img src={report.image} alt={report.issue} className="w-full h-full object-cover" />
                {report.isDemo && (
                  <div className="absolute top-2 left-2 bg-black/60 backdrop-blur-sm text-white text-xs px-2 py-1 rounded">
                    Demo Report
                  </div>
                )}
                <div className="absolute top-2 right-2 flex gap-2">
                  <span className={`text-xs font-bold px-2 py-1 rounded shadow-sm ${
                    report.severity === 'Critical' ? 'bg-rose-500 text-white' :
                    report.severity === 'High' ? 'bg-orange-500 text-white' :
                    report.severity === 'Medium' ? 'bg-amber-400 text-amber-950' :
                    'bg-emerald-500 text-white'
                  }`}>
                    {report.severity}
                  </span>
                </div>
              </div>
              <div className="p-5 flex-grow flex flex-col">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-slate-900 line-clamp-1" title={report.issue}>{report.issue}</h3>
                </div>
                <p className="text-sm text-slate-500 mb-4">{report.category}</p>
                
                <div className="mt-auto flex items-center justify-between pt-4 border-t border-slate-100">
                  <div className="text-xs text-slate-400">
                    {new Date(report.createdAt).toLocaleDateString()}
                  </div>
                  <div className="flex gap-2">
                    <Link to={`/report/${report.id}`} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded transition-colors" title="View Details">
                      <Eye size={18} />
                    </Link>
                    {!report.isDemo && (
                      <button onClick={() => handleDelete(report.id)} className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded transition-colors" title="Delete">
                        <Trash2 size={18} />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 border-dashed py-16 text-center">
          <AlertTriangle size={48} className="mx-auto text-slate-300 mb-4" />
          <h3 className="text-lg font-medium text-slate-900 mb-1">No reports found</h3>
          <p className="text-slate-500 mb-6">You haven't made any reports matching these filters yet.</p>
          <Link to="/report" className="inline-flex items-center justify-center px-6 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors">
            Report an Issue
          </Link>
        </div>
      )}
    </div>
  );
}
