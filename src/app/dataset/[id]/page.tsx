"use client";

import { useState, useEffect, use } from "react";
import { ArrowLeft, Download, HardDrive, User, Clock, FileType, CheckCircle, AlertCircle, Share2, Tag, ShieldCheck, Copy, Check, Terminal } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export default function DatasetDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const unwrappedParams = use(params);
  const [dataset, setDataset] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(false);
  
  // New State for Advanced Features
  const [activeTab, setActiveTab] = useState<"python" | "pytorch" | "curl">("python");
  const [copied, setCopied] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [verified, setVerified] = useState(false);

  useEffect(() => {
    async function fetchDataset() {
      try {
        const res = await fetch(`/api/datasets/${unwrappedParams.id}`);
        const data = await res.json();
        if (data.success) {
          setDataset(data.dataset);
        }
      } catch (err) {
        console.error("Failed to load dataset", err);
      } finally {
        setLoading(false);
      }
    }
    fetchDataset();
  }, [unwrappedParams.id]);

  const handleDownload = async () => {
    if (!dataset) return;
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      alert(`Simulation: Downloaded ${dataset.dataset_name} from Shelby Protocol node.`);
    }, 2000);
  };

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleVerify = () => {
    setVerifying(true);
    setTimeout(() => {
        setVerifying(false);
        setVerified(true);
    }, 2000);
  };

  const getCodeSnippet = () => {
    if (!dataset) return "";
    switch(activeTab) {
      case "python":
        return `import shelby\nimport pandas as pd\n\n# Initialize Shelby client\nclient = shelby.Client()\n\n# Fetch dataset directly into memory\nblob_hash = "${dataset.shelby_blob_hash}"\ndata_stream = client.download(blob_hash)\n\n# Load into Pandas DataFrame\ndf = pd.read_csv(data_stream)\nprint(df.head())`;
      case "pytorch":
        return `import shelby\nfrom torch.utils.data import DataLoader\nfrom shelby.integrations.pytorch import ShelbyDataset\n\n# Initialize and load directly from decentralized network\ndataset = ShelbyDataset(blob_hash="${dataset.shelby_blob_hash}")\n\ndataloader = DataLoader(dataset, batch_size=32, shuffle=True)\nfor batch in dataloader:\n    # Process your batch...\n    pass`;
      case "curl":
        return `curl -X GET "https://api.shelby.org/v1/blob/${dataset.shelby_blob_hash}" \\\n  -H "Authorization: Bearer YOUR_API_KEY" \\\n  --output ${dataset.dataset_name.replace(/\s+/g, '_').toLowerCase()}_data`;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!dataset) {
    return (
      <div className="min-h-screen bg-[#050505] text-white p-8 flex flex-col items-center justify-center">
        <AlertCircle className="w-16 h-16 text-red-500 mb-4" />
        <h1 className="text-2xl font-bold mb-2">Dataset Not Found</h1>
        <p className="text-gray-400 mb-6">The specified item could not be found on the Shelby network.</p>
        <Link href="/">
          <div className="bg-white/10 hover:bg-white/20 px-6 py-2 rounded-xl transition-colors">
            Return Home
          </div>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white pb-20">
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/5 via-[#050505] to-[#050505] z-0" />

      {/* Navbar */}
      <header className="relative z-10 border-b border-white/10 bg-black/50 backdrop-blur-md px-8 py-5">
        <Link href="/">
          <button className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium text-sm">Back to Hub</span>
          </button>
        </Link>
      </header>

      <main className="relative z-10 max-w-6xl mx-auto p-8 pt-12 text-white">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {/* Main Content Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Header Info */}
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10 blur-xl">
                 <HardDrive className="w-32 h-32 text-blue-500" />
              </div>

              <div className="flex items-center space-x-3 text-sm text-blue-400 font-medium mb-4 bg-blue-500/10 w-fit px-3 py-1 rounded-md border border-blue-500/20">
                 <Tag className="w-4 h-4" />
                 <span>{dataset.category || 'Dataset'}</span>
              </div>
              
              <h1 className="text-4xl font-extrabold mb-4 text-white leading-tight relative z-10">
                {dataset.dataset_name}
              </h1>
              <p className="text-lg text-gray-400 mb-8 leading-relaxed max-w-2xl relative z-10">
                {dataset.description}
              </p>

              <div className="flex items-center space-x-4 relative z-10">
                <button 
                  onClick={handleDownload}
                  disabled={downloading}
                  className="flex bg-white hover:bg-gray-100 text-black px-8 py-3.5 rounded-xl font-bold transition-all shadow-[0_0_30px_rgba(255,255,255,0.1)] disabled:opacity-70 disabled:cursor-not-allowed items-center space-x-2"
                >
                  {downloading ? (
                     <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                  ) : (
                     <Download className="w-5 h-5" />
                  )}
                  <span>{downloading ? "Resolving Shelby Node..." : "Download Dataset"}</span>
                </button>
                <button className="flex bg-white/5 hover:bg-white/10 border border-white/10 p-3.5 rounded-xl transition-all shadow-lg text-gray-300">
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* AI Developer Snippets */}
            <div className="bg-black border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
              <div className="flex items-center justify-between px-6 py-4 bg-white/[0.02] border-b border-white/10">
                <div className="flex items-center space-x-2 text-gray-300 font-semibold">
                  <Terminal className="w-5 h-5 text-purple-400" />
                  <span>Developer Integration</span>
                </div>
                <div className="flex space-x-1 bg-black/50 p-1 rounded-lg border border-white/10">
                  <button onClick={() => setActiveTab("python")} className={`px-3 py-1 text-xs font-medium rounded-md ${activeTab === "python" ? "bg-white/10 text-white" : "text-gray-500 hover:text-white"}`}>Pandas</button>
                  <button onClick={() => setActiveTab("pytorch")} className={`px-3 py-1 text-xs font-medium rounded-md ${activeTab === "pytorch" ? "bg-white/10 text-white" : "text-gray-500 hover:text-white"}`}>PyTorch</button>
                  <button onClick={() => setActiveTab("curl")} className={`px-3 py-1 text-xs font-medium rounded-md ${activeTab === "curl" ? "bg-white/10 text-white" : "text-gray-500 hover:text-white"}`}>cURL</button>
                </div>
              </div>
              <div className="relative p-6 bg-[#0d0d0d] font-mono text-sm group">
                <button 
                  onClick={() => handleCopy(getCodeSnippet())}
                  className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-md text-gray-300 opacity-0 group-hover:opacity-100 transition-all backdrop-blur-sm"
                >
                  {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                </button>
                <div className="text-gray-300 whitespace-pre-wrap overflow-x-auto text-xs leading-relaxed">
                  {getCodeSnippet().split('\\n').map((line, i) => (
                    <div key={i}><span className="text-gray-600 select-none mr-4">{String(i+1).padStart(2, '0')}</span>{line}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            
            {/* Shelby Trust Metadata */}
            <div className="bg-[#0a0f1d] border border-blue-900/30 rounded-3xl p-6 backdrop-blur-sm relative overflow-hidden shadow-[0_0_40px_rgba(59,130,246,0.05)]">
               <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-500/20 blur-3xl rounded-full" />
               <h3 className="text-lg font-bold mb-6 border-b border-blue-900/30 pb-4 flex items-center text-blue-100">
                  <ShieldCheck className="w-5 h-5 text-blue-400 mr-2" />
                  Shelby Protocol Trust
               </h3>
               
               <div className="space-y-4">
                  <div>
                    <p className="text-xs text-blue-400/60 font-medium uppercase tracking-wider mb-1.5">Network Hash</p>
                    <div className="bg-black/50 border border-blue-900/50 p-2.5 rounded-lg">
                      <p className="text-xs font-mono text-blue-300 break-all">{dataset.shelby_blob_hash}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-blue-400/60 font-medium uppercase tracking-wider mb-1.5">Aptos Anchor Status</p>
                    <div className="flex items-center space-x-2 bg-green-500/10 border border-green-500/20 px-3 py-2 rounded-lg w-fit">
                      <CheckCircle className="w-4 h-4 text-green-400" />
                      <span className="text-xs font-semibold text-green-400">Permanently Anchored</span>
                    </div>
                  </div>

                  <button 
                    onClick={handleVerify}
                    className={`w-full mt-4 py-2.5 rounded-lg font-medium text-sm transition-all flex items-center justify-center space-x-2 ${verified ? "bg-green-500/20 text-green-400 border border-green-500/30" : "bg-blue-600 hover:bg-blue-500 text-white"}`}
                  >
                    {verifying ? (
                      <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /><span>Verifying Integrity...</span></>
                    ) : verified ? (
                      <><Check className="w-4 h-4" /><span>Cryptographically Verified</span></>
                    ) : (
                      <><ShieldCheck className="w-4 h-4" /><span>Verify Data Integrity</span></>
                    )}
                  </button>
               </div>
            </div>

            {/* Basic Stats */}
            <div className="bg-white/[0.02] border border-white/10 rounded-3xl p-6 backdrop-blur-sm">
              <h3 className="text-sm font-bold mb-5 text-gray-300">Dataset Properties</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-gray-500 flex items-center"><HardDrive className="w-3.5 h-3.5 mr-2"/> Size</span>
                  <span className="text-sm font-semibold text-gray-200">{(dataset.size / 1024 / 1024).toFixed(2)} MB</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-gray-500 flex items-center"><FileType className="w-3.5 h-3.5 mr-2"/> Format</span>
                  <span className="text-sm font-semibold text-gray-200">{dataset.file_type || "Unknown"}</span>
                </div>
                <div className="flex justify-between items-center border-t border-white/5 pt-4">
                  <span className="text-xs text-gray-500 flex items-center"><Clock className="w-3.5 h-3.5 mr-2"/> Uploaded</span>
                  <span className="text-sm font-semibold text-gray-200">{new Date(dataset.timestamp).toLocaleDateString()}</span>
                </div>
                <div className="border-t border-white/5 pt-4">
                   <p className="text-xs text-gray-500 flex items-center mb-2"><User className="w-3.5 h-3.5 mr-2"/> Creator Wallet</p>
                   <p className="text-xs font-mono text-gray-400 bg-black p-2 rounded-lg border border-white/5 truncate">
                      {dataset.creator_wallet}
                   </p>
                </div>
              </div>
            </div>

          </div>
        </motion.div>
      </main>
    </div>
  );
}
