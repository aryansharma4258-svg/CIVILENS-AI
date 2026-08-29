import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, MapPin, Upload, X, Loader2, CheckCircle, AlertTriangle, ChevronRight, Copy, Shield, Zap, FileText } from 'lucide-react';
import { analyzeImage, generateComplaint } from '../services/api';
import { saveReport, generateId, getReports } from '../utils/storage';
import { addXP } from '../utils/xp';

export default function Scanner() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState('');
  
  const [location, setLocation] = useState(null);
  const [locationStatus, setLocationStatus] = useState('');
  
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  
  const [generating, setGenerating] = useState(false);
  const [complaintResult, setComplaintResult] = useState(null);
  
  const [error, setError] = useState('');
  const [toast, setToast] = useState('');

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    handleFileSelection(selected);
  };
  
  const handleDrop = (e) => {
    e.preventDefault();
    const selected = e.dataTransfer.files[0];
    handleFileSelection(selected);
  };

  const handleFileSelection = (selected) => {
    setError('');
    if (!selected) return;
    
    // Validate
    if (!selected.type.startsWith('image/')) {
      setError('Please upload a valid image file (JPEG, PNG, WEBP).');
      return;
    }
    if (selected.size > 10 * 1024 * 1024) {
      setError('Image must be less than 10MB.');
      return;
    }
    
    setFile(selected);
    const objectUrl = URL.createObjectURL(selected);
    setPreview(objectUrl);
    
    // Reset states
    setAnalysisResult(null);
    setComplaintResult(null);
  };

  const clearImage = () => {
    setFile(null);
    setPreview('');
    setAnalysisResult(null);
    setComplaintResult(null);
    setError('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const detectLocation = () => {
    setLocationStatus('detecting');
    if (!navigator.geolocation) {
      setLocationStatus('denied');
      showToast('Geolocation is not supported by your browser');
      return;
    }
    
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude
        });
        setLocationStatus('success');
        showToast('Location detected successfully');
      },
      () => {
        setLocationStatus('denied');
        showToast('Location access denied or unavailable');
      }
    );
  };

  const processAnalysis = async () => {
    if (!file) return;
    setAnalyzing(true);
    setError('');
    
    try {
      const result = await analyzeImage(file);
      setAnalysisResult(result);
      showToast('Image analyzed successfully');
    } catch (err) {
      setError(err.message || 'Failed to analyze image. Please try again.');
    } finally {
      setAnalyzing(false);
    }
  };

  const processComplaint = async () => {
    if (!analysisResult) return;
    setGenerating(true);
    setError('');
    
    try {
      const result = await generateComplaint({
        ...analysisResult,
        location
      });
      setComplaintResult(result);
      showToast('Complaint drafted successfully');
    } catch (err) {
      setError(err.message || 'Failed to generate complaint.');
    } finally {
      setGenerating(false);
    }
  };

  const handleSaveReport = async () => {
    if (!analysisResult || !complaintResult || !preview) return;
    
    // Convert preview to base64 for local storage
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const newReport = {
        id: generateId(),
        image: reader.result,
        ...analysisResult,
        complaintTitle: complaintResult.title,
        complaint: complaintResult.complaint,
        priority: complaintResult.priority,
        location,
        status: 'Pending',
        isDemo: false,
        createdAt: new Date().toISOString()
      };
      
      const success = saveReport(newReport);
      if (success) {
        // Handle XP
        const existingReports = getReports().length;
        let xpGained = 0;
        if (existingReports === 1) xpGained += 50;
        else xpGained += 25;
        
        if (analysisResult.severity === 'Critical') xpGained += 20;
        addXP(xpGained);
        
        navigate('/dashboard', { state: { showToast: 'Report saved successfully!', xpGained } });
      } else {
        setError('Failed to save report to local storage (might be full).');
      }
    };
  };

  const copyToClipboard = () => {
    if (!complaintResult) return;
    navigator.clipboard.writeText(complaintResult.complaint);
    showToast('Copied to clipboard ✓');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-4 right-4 bg-slate-900 text-white px-4 py-3 rounded-lg shadow-xl flex items-center gap-2 z-50 animate-in fade-in slide-in-from-bottom-5">
          <CheckCircle size={18} className="text-emerald-400" />
          <span className="text-sm font-medium">{toast}</span>
        </div>
      )}

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Report an Issue</h1>
        <p className="text-slate-600">Upload a clear photo of the civic problem for AI analysis.</p>
      </div>

      {error && (
        <div className="bg-rose-50 border border-rose-200 text-rose-700 p-4 rounded-xl mb-6 flex items-start gap-3">
          <AlertTriangle className="shrink-0 mt-0.5" size={20} />
          <div>
            <h3 className="font-semibold">Error</h3>
            <p className="text-sm">{error}</p>
          </div>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-8">
        {/* Left Column - Image & Location */}
        <div className="space-y-6">
          {/* Uploader */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            {!preview ? (
              <div 
                className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center hover:bg-slate-50 transition-colors cursor-pointer"
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
              >
                <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600">
                  <Upload size={28} />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-1">Upload Photo</h3>
                <p className="text-sm text-slate-500 mb-4">Drag and drop or click to browse</p>
                <p className="text-xs text-slate-400">JPEG, PNG, WEBP up to 10MB</p>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileChange} 
                  accept="image/jpeg, image/png, image/webp" 
                  className="hidden" 
                />
              </div>
            ) : (
              <div className="relative rounded-xl overflow-hidden group">
                <img src={preview} alt="Preview" className="w-full aspect-[4/3] object-cover" />
                <button 
                  onClick={clearImage}
                  className="absolute top-3 right-3 bg-white/90 backdrop-blur text-slate-700 p-2 rounded-full shadow-sm hover:bg-white hover:text-rose-600 transition-colors opacity-0 group-hover:opacity-100"
                  title="Remove Image"
                >
                  <X size={18} />
                </button>
              </div>
            )}
          </div>

          {/* Location */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-slate-900 flex items-center gap-2">
                <MapPin size={18} className="text-blue-500" /> Optional Location
              </h3>
              {locationStatus === 'success' && (
                <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded">Detected</span>
              )}
            </div>
            
            {locationStatus === 'success' && location ? (
              <p className="text-sm text-slate-600 font-mono bg-slate-50 p-3 rounded-lg border border-slate-100">
                {location.latitude.toFixed(6)}, {location.longitude.toFixed(6)}
              </p>
            ) : (
              <button 
                onClick={detectLocation}
                disabled={locationStatus === 'detecting'}
                className="w-full py-2.5 px-4 border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {locationStatus === 'detecting' ? <Loader2 size={16} className="animate-spin" /> : <MapPin size={16} />}
                {locationStatus === 'detecting' ? 'Detecting...' : 'Detect My Location'}
              </button>
            )}
          </div>
          
          {/* Action Button */}
          {preview && !analysisResult && (
            <button
              onClick={processAnalysis}
              disabled={analyzing}
              className="w-full py-4 bg-blue-600 text-white rounded-xl font-semibold shadow-md hover:bg-blue-700 transition-all active:scale-[0.98] disabled:opacity-70 flex items-center justify-center gap-2"
            >
              {analyzing ? <Loader2 size={20} className="animate-spin" /> : <Zap size={20} />}
              {analyzing ? 'Analyzing with Gemini...' : 'Analyze with Gemini'}
            </button>
          )}
        </div>

        {/* Right Column - Results */}
        <div className="space-y-6">
          {analyzing && (
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 flex flex-col items-center justify-center min-h-[300px] text-center">
              <Loader2 size={48} className="text-blue-500 animate-spin mb-4" />
              <h3 className="text-lg font-bold text-slate-900 mb-2">AI Processing</h3>
              <p className="text-slate-500 text-sm">Inspecting image & identifying issues...</p>
            </div>
          )}

          {analysisResult && !analyzing && (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden animate-in slide-in-from-bottom-4 fade-in">
              <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex justify-between items-center">
                <h3 className="font-bold text-slate-900 flex items-center gap-2">
                  <Shield size={18} className="text-blue-600" /> AI Analysis
                </h3>
                <span className="text-xs font-semibold text-blue-700 bg-blue-100 px-2 py-1 rounded">
                  Confidence: {analysisResult.confidence}%
                </span>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <p className="text-sm text-slate-500 mb-1">Detected Issue</p>
                  <p className="font-semibold text-slate-900">{analysisResult.issue}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-slate-500 mb-1">Category</p>
                    <p className="font-medium text-slate-800 text-sm bg-slate-100 py-1 px-2 rounded w-max">
                      {analysisResult.category}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 mb-1">Severity</p>
                    <span className={`inline-block px-2 py-1 rounded text-xs font-bold ${
                      analysisResult.severity === 'Critical' ? 'bg-rose-100 text-rose-700' :
                      analysisResult.severity === 'High' ? 'bg-orange-100 text-orange-700' :
                      analysisResult.severity === 'Medium' ? 'bg-amber-100 text-amber-700' :
                      'bg-emerald-100 text-emerald-700'
                    }`}>
                      {analysisResult.severity}
                    </span>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-slate-500 mb-1">Description</p>
                  <p className="text-sm text-slate-700 leading-relaxed">{analysisResult.description}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500 mb-1">Potential Risk</p>
                  <p className="text-sm text-slate-700 bg-red-50 p-3 rounded-lg border border-red-100">{analysisResult.risk}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500 mb-1">Recommended Action & Authority</p>
                  <p className="text-sm text-slate-700">
                    <strong>{analysisResult.recommendedAuthority}</strong>: {analysisResult.suggestedAction}
                  </p>
                </div>
              </div>

              {!complaintResult && (
                <div className="p-6 pt-0">
                  <button
                    onClick={processComplaint}
                    disabled={generating}
                    className="w-full py-3 bg-slate-900 text-white rounded-lg font-medium shadow-sm hover:bg-slate-800 transition-all active:scale-[0.98] disabled:opacity-70 flex items-center justify-center gap-2"
                  >
                    {generating ? <Loader2 size={18} className="animate-spin" /> : <FileText size={18} />}
                    {generating ? 'Drafting Complaint...' : 'Generate Complaint'}
                  </button>
                </div>
              )}
            </div>
          )}

          {complaintResult && (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden animate-in slide-in-from-bottom-4 fade-in">
              <div className="bg-indigo-50 px-6 py-4 border-b border-indigo-100">
                <h3 className="font-bold text-indigo-900">AI-Generated Draft</h3>
                <p className="text-xs text-indigo-600 mt-1">Verify details before submission.</p>
              </div>
              <div className="p-6">
                <h4 className="font-bold text-slate-900 mb-3">{complaintResult.title}</h4>
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 text-sm text-slate-700 whitespace-pre-wrap font-serif leading-relaxed mb-6">
                  {complaintResult.complaint}
                </div>
                
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={copyToClipboard}
                    className="flex-1 py-2.5 px-4 border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors flex items-center justify-center gap-2"
                  >
                    <Copy size={16} /> Copy Text
                  </button>
                  <button
                    onClick={handleSaveReport}
                    className="flex-1 py-2.5 px-4 bg-emerald-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-700 shadow-sm transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                  >
                    <CheckCircle size={16} /> Save Report
                  </button>
                </div>
              </div>
            </div>
          )}
          
          {!preview && (
            <div className="bg-slate-50 rounded-2xl border border-slate-200 border-dashed h-full min-h-[300px] flex items-center justify-center text-slate-400 p-8 text-center">
              <p>Upload a photo to see AI analysis and generated complaint here.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
