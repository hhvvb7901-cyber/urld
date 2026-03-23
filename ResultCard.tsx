
import React, { useState, useEffect } from 'react';
import { urlService } from '../services/urlService';
import { Domain } from '../types';
import { Globe, Plus, Trash2, CheckCircle2, Clock, AlertCircle, X } from 'lucide-react';

export const DomainManager: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [domains, setDomains] = useState<Domain[]>(urlService.getDomains());
  const [newDomain, setNewDomain] = useState('');
  const [error, setError] = useState('');

  const refreshDomains = () => setDomains(urlService.getDomains());

  useEffect(() => {
    window.addEventListener('domains-updated', refreshDomains);
    return () => window.removeEventListener('domains-updated', refreshDomains);
  }, []);

  const handleAddDomain = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDomain) return;
    
    // Simple hostname validation
    const hostnameRegex = /^([a-z0-9]+(-[a-z0-9]+)*\.)+[a-z]{2,}$/i;
    if (!hostnameRegex.test(newDomain)) {
      setError('Please enter a valid hostname (e.g., links.mycompany.com)');
      return;
    }

    if (domains.some(d => d.hostname === newDomain)) {
      setError('Domain already exists');
      return;
    }

    urlService.addDomain(newDomain);
    setNewDomain('');
    setError('');
    refreshDomains();
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to remove this custom domain? All links associated with it will use the default domain.')) {
      urlService.deleteDomain(id);
      refreshDomains();
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-lg text-white">
              <Globe size={20} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">Custom Domains</h2>
              <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Enterprise Feature</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <X size={24} className="text-gray-400" />
          </button>
        </div>

        <div className="p-8 overflow-y-auto">
          <form onSubmit={handleAddDomain} className="mb-10">
            <label className="block text-sm font-semibold text-gray-700 mb-2">Connect a new domain</label>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="links.yourbrand.com"
                className="flex-1 px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-blue-500 transition-all"
                value={newDomain}
                onChange={(e) => setNewDomain(e.target.value)}
              />
              <button
                type="submit"
                className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all flex items-center gap-2 whitespace-nowrap"
              >
                <Plus size={18} /> Add Domain
              </button>
            </div>
            {error && <p className="text-red-500 text-sm mt-2 font-medium">{error}</p>}
            <p className="text-xs text-gray-500 mt-3">
              Point your domain's CNAME record to <code className="bg-gray-100 px-1 rounded font-mono">cname.urlde.com</code> to verify ownership.
            </p>
          </form>

          <div className="space-y-4">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest">Manage Domains</h3>
            {domains.length === 0 ? (
              <div className="text-center py-12 border-2 border-dashed border-gray-100 rounded-2xl">
                <Globe className="mx-auto text-gray-200 mb-4" size={48} />
                <p className="text-gray-400 font-medium">No custom domains connected yet.</p>
              </div>
            ) : (
              domains.map((domain) => (
                <div key={domain.id} className="flex items-center justify-between p-4 rounded-2xl border border-gray-100 bg-white hover:border-blue-200 transition-all group">
                  <div className="flex items-center gap-4">
                    <div className={`p-2 rounded-lg ${
                      domain.status === 'active' ? 'bg-green-50 text-green-600' : 
                      domain.status === 'pending' ? 'bg-yellow-50 text-yellow-600' : 'bg-red-50 text-red-600'
                    }`}>
                      {domain.status === 'active' ? <CheckCircle2 size={20} /> : 
                       domain.status === 'pending' ? <Clock size={20} /> : <AlertCircle size={20} />}
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">{domain.hostname}</p>
                      <p className="text-xs text-gray-500 capitalize">{domain.status} • Added {new Date(domain.created_at).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => handleDelete(domain.id)}
                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
        
        <div className="p-6 border-t border-gray-100 bg-gray-50 text-center">
          <p className="text-sm text-gray-500">
            Need help setting up your DNS? <a href="#" className="text-blue-600 font-semibold hover:underline">Read the guide</a>
          </p>
        </div>
      </div>
    </div>
  );
};
