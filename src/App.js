import React, { useState, useEffect } from 'react';
import {
  Shield,
  Database,
  HardDrive,
  Cpu,
  Network,
  FileText,
  AlertCircle,
  Plus,
  Search,
  Clock,
  CheckCircle2,
  FileSearch,
  History
} from 'lucide-react';

const App = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [cases, setCases] = useState([
    { id: 'CASE-2024-001', name: 'Internal Audit A1', investigator: 'Wilson Tom', status: 'In Progress', timestamp: '2024-05-15 14:30' },
    { id: 'CASE-2024-002', name: 'Malware Suspicion', investigator: 'Tejashwini R', status: 'Completed', timestamp: '2024-05-14 09:15' }
  ]);
  const [evidence, setEvidence] = useState([
    { id: 1, caseId: 'CASE-2024-001', filename: 'disk_dump_01.raw', type: 'Disk Image', hash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855', size: '2.4 GB' },
    { id: 2, caseId: 'CASE-2024-002', filename: 'mem_dump.bin', type: 'Memory Dump', hash: 'a591a6d40bf420404a011733cfb7b190d62c65bf0bcda32b57b277d9ad9f146e', size: '16 GB' }
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [notification, setNotification] = useState(null);
  const [selectedEvidence, setSelectedEvidence] = useState('');

  const showNotification = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const handleStartAnalysis = async () => {
    if (!selectedEvidence) {
      showNotification("Please select an evidence file first.");
      return;
    }

    try {
      showNotification(`Starting analysis on ${selectedEvidence}...`);

      // In a real scenario, the file path would be known by the backend or mapped.
      // For this demo, we assume the file name IS the path (relative) or absolute.
      // Since it's a local demo, let's assume the user just picks a filename and we
      // simulate it being in the current directory or provide a full path if needed.
      // Here, we just send the filename as the path for simplicity if it's in the same folder, 
      // or just send a dummy path to existing file for testing.

      // For the demo to work "out of the box" with existing code:
      // The toolkit expects a valid path. 'toolkit_core.py' has 'os.path.basename'.
      // If the file doesn't exist, it might fail.

      // Let's assume the file exists relative to where server.py runs.
      const response = await fetch('http://127.0.0.1:5000/api/register-evidence', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          caseId: 'CASE-2024-001',
          filePath: selectedEvidence // Assuming the file is in the root where server.py runs
        })
      });

      const data = await response.json();

      if (data.status === "success") {
        console.log("Forensic Result:", data);
        showNotification(`File Hashed: ${data.hash.substring(0, 15)}...`);
      } else {
        showNotification(`Error: ${data.error}`);
      }

    } catch (error) {
      console.error("Connection failed:", error);
      showNotification("Connection to Forensic Server failed.");
    }
  };

  const renderDashboard = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Active Cases', val: cases.length, icon: Shield, color: 'text-blue-500' },
          { label: 'Evidence Items', val: evidence.length, icon: Database, color: 'text-purple-500' },
          { label: 'Integrity Checks', val: '100%', icon: CheckCircle2, color: 'text-green-500' },
          { label: 'Pending Analysis', val: '3', icon: Clock, color: 'text-orange-500' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
            <div className={`p-3 rounded-xl bg-slate-50 ${item.color}`}>
              <item.icon size={24} />
            </div>
            <div>
              <p className="text-sm text-slate-500">{item.label}</p>
              <h3 className="text-2xl font-bold text-slate-800">{item.val}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <History size={20} className="text-blue-600" />
              Recent Cases
            </h3>
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-sm flex items-center gap-2 hover:bg-blue-700 transition-colors"
            >
              <Plus size={16} /> New Case
            </button>
          </div>
          <div className="space-y-4">
            {cases.map((c) => (
              <div key={c.id} className="p-4 rounded-xl border border-slate-50 hover:bg-slate-50 transition-colors cursor-pointer group">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-semibold text-slate-700 group-hover:text-blue-600 transition-colors">{c.name}</h4>
                    <p className="text-xs text-slate-400">{c.id} • {c.investigator}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase ${c.status === 'Completed' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                    {c.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
            <FileSearch size={20} className="text-purple-600" />
            Integrity Log (SHA-256)
          </h3>
          <div className="space-y-3 overflow-y-auto max-h-[300px] pr-2 custom-scrollbar">
            {evidence.map((e) => (
              <div key={e.id} className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-medium text-slate-700">{e.filename}</span>
                  <span className="text-[10px] text-slate-400 font-mono">{e.size}</span>
                </div>
                <div className="flex items-center gap-2 text-[10px] bg-white p-1.5 rounded border border-slate-100">
                  <Shield size={12} className="text-green-600" />
                  <span className="font-mono text-slate-500 break-all">{e.hash}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderModule = (title, icon, details, color) => (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
      <div className={`p-6 ${color} text-white flex justify-between items-center`}>
        <div className="flex items-center gap-4">
          <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
            {icon}
          </div>
          <div>
            <h2 className="text-2xl font-bold">{title}</h2>
            <p className="text-white/80 text-sm">Forensic Analysis Engine v1.0</p>
          </div>
        </div>
      </div>
      <div className="p-8">
        <div className="max-w-3xl mx-auto space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-600">Select Evidence Source</label>
              <select
                className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 outline-none focus:ring-2 focus:ring-blue-500"
                value={selectedEvidence}
                onChange={(e) => setSelectedEvidence(e.target.value)}
              >
                <option value="">Select an item...</option>
                {evidence.map(e => <option key={e.id} value={e.filename}>{e.filename}</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-600">Execution Method</label>
              <select className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 outline-none focus:ring-2 focus:ring-blue-500">
                <option>Automated Quick Scan</option>
                <option>Full Deep Reconstruction</option>
                <option>Custom Command Wrapper</option>
              </select>
            </div>
          </div>

          <div className="bg-slate-900 rounded-xl p-6 font-mono text-sm text-green-400 min-h-[300px] relative overflow-hidden">
            <div className="flex gap-2 border-b border-white/10 pb-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            <p className="text-slate-500 italic mb-2">// Ready for operation. Waiting for input...</p>
            <p className="text-white">user@forensics:~$ run_module --{title.toLowerCase().replace(' ', '_')}</p>
            <p className="animate-pulse">_</p>
          </div>

          <div className="flex justify-center gap-4 pt-4">
            <button
              onClick={handleStartAnalysis}
              className="px-8 py-3 bg-slate-800 text-white rounded-xl font-bold hover:bg-slate-900 transition-all flex items-center gap-2 shadow-lg"
            >
              <Search size={20} /> Start Analysis
            </button>
            <button className="px-8 py-3 bg-white border border-slate-200 text-slate-700 rounded-xl font-bold hover:bg-slate-50 transition-all">
              Export Results
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <div className="w-64 bg-slate-900 text-slate-400 p-6 flex flex-col fixed h-full">
        <div className="flex items-center gap-3 mb-10 text-white">
          <div className="p-2 bg-blue-600 rounded-lg">
            <Shield size={24} />
          </div>
          <h1 className="font-bold text-lg tracking-tight">Alliance<span className="text-blue-500">Forensics</span></h1>
        </div>

        <nav className="flex-1 space-y-2">
          <p className="text-[10px] font-bold uppercase text-slate-500 tracking-widest mb-4 ml-2">Main</p>
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'dashboard' ? 'bg-blue-600 text-white' : 'hover:bg-slate-800 hover:text-white'}`}
          >
            <Cpu size={20} /> Dashboard
          </button>

          <p className="text-[10px] font-bold uppercase text-slate-500 tracking-widest mt-8 mb-4 ml-2">Modules</p>
          <button
            onClick={() => setActiveTab('disk')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'disk' ? 'bg-blue-600 text-white' : 'hover:bg-slate-800 hover:text-white'}`}
          >
            <HardDrive size={20} /> Disk Forensics
          </button>
          <button
            onClick={() => setActiveTab('memory')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'memory' ? 'bg-blue-600 text-white' : 'hover:bg-slate-800 hover:text-white'}`}
          >
            <Cpu size={20} /> Memory Analysis
          </button>
          <button
            onClick={() => setActiveTab('network')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'network' ? 'bg-blue-600 text-white' : 'hover:bg-slate-800 hover:text-white'}`}
          >
            <Network size={20} /> Network Scan
          </button>
          <button
            onClick={() => setActiveTab('logs')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'logs' ? 'bg-blue-600 text-white' : 'hover:bg-slate-800 hover:text-white'}`}
          >
            <FileText size={20} /> Log Analysis
          </button>
        </nav>

        <div className="mt-auto p-4 bg-slate-800/50 rounded-2xl border border-slate-700/50">
          <p className="text-xs text-slate-400 mb-1">Signed in as</p>
          <p className="text-sm font-bold text-white">Investigator Tom</p>
        </div>
      </div>

      {/* Content */}
      <div className="ml-64 flex-1 p-8">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold text-slate-800 capitalize">{activeTab.replace('-', ' ')}</h2>
            <p className="text-slate-500">Project Design Phase - 60% Implementation Prototype</p>
          </div>
          <div className="flex gap-4">
            <div className="bg-white p-2 rounded-xl shadow-sm border border-slate-100 flex items-center gap-2 px-4">
              <AlertCircle size={18} className="text-blue-500" />
              <span className="text-sm font-medium text-slate-600">Integrity: <span className="text-green-600 font-bold">Verified</span></span>
            </div>
          </div>
        </header>

        {activeTab === 'dashboard' && renderDashboard()}
        {activeTab === 'disk' && renderModule('Disk Forensics', <HardDrive size={32} />, {}, 'bg-gradient-to-r from-blue-600 to-indigo-700')}
        {activeTab === 'memory' && renderModule('Memory Analysis', <Cpu size={32} />, {}, 'bg-gradient-to-r from-purple-600 to-pink-700')}
        {activeTab === 'network' && renderModule('Network Traffic Scan', <Network size={32} />, {}, 'bg-gradient-to-r from-emerald-600 to-teal-700')}
        {activeTab === 'logs' && renderModule('System Log Parser', <FileText size={32} />, {}, 'bg-gradient-to-r from-slate-700 to-slate-900')}

        {notification && (
          <div className="fixed bottom-8 right-8 bg-slate-900 text-white px-6 py-4 rounded-2xl shadow-2xl border border-slate-700 animate-in fade-in slide-in-from-bottom-4 flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-blue-500 animate-ping" />
            {notification}
          </div>
        )}

        {/* Modal Mockup */}
        {isModalOpen && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
              <div className="p-8">
                <h3 className="text-2xl font-bold text-slate-800 mb-2">New Case Entry</h3>
                <p className="text-slate-500 mb-6">Initialize a new investigation with full chain of custody tracking.</p>
                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Case Name</label>
                    <input type="text" className="w-full p-4 rounded-xl bg-slate-50 border border-slate-100 outline-none focus:ring-2 focus:ring-blue-500" placeholder="e.g. Server Intruson 2024" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Investigator Name</label>
                    <input type="text" className="w-full p-4 rounded-xl bg-slate-50 border border-slate-100 outline-none focus:ring-2 focus:ring-blue-500" />
                  </div>
                </div>
                <div className="flex gap-3 mt-8">
                  <button onClick={() => setIsModalOpen(false)} className="flex-1 py-4 bg-slate-100 text-slate-700 rounded-2xl font-bold hover:bg-slate-200 transition-colors">Cancel</button>
                  <button onClick={() => { setIsModalOpen(false); showNotification('New Case Initialized'); }} className="flex-1 py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200">Start Project</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;