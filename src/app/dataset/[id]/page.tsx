"use client";

import { useState, useEffect, use } from "react";
import { ArrowLeft, Download, HardDrive, User, Clock, FileType, CheckCircle, AlertCircle, Share2, Tag } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function DatasetDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const unwrappedParams = use(params);
  const [dataset, setDataset] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(false);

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
    // Simulate complex P2P download resolution delay from Shelby Protocol
    setTimeout(() => {
      setDownloading(false);
      alert(`Simulation: Downloaded ${dataset.dataset_name} from Shelby Protocol node.`);
    }, 2000);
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
    <div className="min-h-screen bg-[#050505] text-white">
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

      <main className="relative z-10 max-w-5xl mx-auto p-8 pt-12 text-white">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm">
              <div className="flex items-center space-x-3 text-sm text-blue-400 font-medium mb-4 bg-blue-500/10 w-fit px-3 py-1 rounded-md border border-blue-500/20">
                 <Tag className="w-4 h-4" />
                 <span>{dataset.category || 'Dataset'}</span>
              </div>
              
              <h1 className="text-4xl font-extrabold mb-4 text-white leading-tight">
                {dataset.dataset_name}
              </h1>
              <p className="text-lg text-gray-400 mb-8 leading-relaxed">
                {dataset.description}
              </p>

              <div className="flex items-center space-x-4">
                <button 
                  onClick={handleDownload}
                  disabled={downloading}
                  className="flex bg-white hover:bg-gray-100 text-black px-8 py-3.5 rounded-xl font-bold transition-all shadow-lg shadow-white/10 disabled:opacity-70 disabled:cursor-not-allowed items-center space-x-2"
                >
                  {downloading ? (
                     <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                  ) : (
                     <Download className="w-5 h-5" />
                  )}
                  <span>{downloading ? "Resolving Shelby Node..." : "Download Dataset"}</span>
                </button>
                <button className="flex bg-white/5 hover:bg-white/10 border border-white/10 p-3.5 rounded-xl transition-all shadow-lg text-gray-300 pointer-events-none">
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Readme / Details */}
            <div className="bg-black/40 border border-white/10 rounded-3xl p-8 backdrop-blur-sm">
                <h3 className="text-xl font-bold mb-4 flex items-center space-x-2">
                   <FileType className="w-5 h-5 text-gray-400"/>
                   <span>Technical Details</span>
                </h3>
                <div className="prose prose-invert prose-p:text-gray-400">
                  <p>
                    This dataset is permanently anchored to the Aptos blockchain. The cryptographic hash ensures immutable provenance and data integrity.
                  </p>
                  <div className="bg-black border border-white/10 p-4 rounded-xl mt-4 break-words">
                     <p className="text-xs text-gray-500 uppercase tracking-widest font-semibold mb-1">Shelby Protocol Hash</p>
                     <p className="text-sm font-mono text-blue-400">{dataset.shelby_blob_hash}</p>
                  </div>
                </div>
            </div>
          </div>

          {/* Sidebar Stats */}
          <div className="space-y-6">
            <div className="bg-black/40 border border-white/10 rounded-3xl p-6 backdrop-blur-sm">
              <h3 className="text-lg font-bold mb-6 border-b border-white/10 pb-4">Metadata Overview</h3>
              
              <div className="space-y-5">
                <div className="flex items-start space-x-3">
                  <HardDrive className="w-5 h-5 text-gray-500 mt-0.5" />
                  <div>
                    <p className="text-xs text-gray-500 font-medium">Size</p>
                    <p className="text-sm font-semibold text-gray-200">{(dataset.size / 1024 / 1024).toFixed(2)} MB</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <FileType className="w-5 h-5 text-gray-500 mt-0.5" />
                  <div>
                    <p className="text-xs text-gray-500 font-medium">Format</p>
                    <p className="text-sm font-semibold text-gray-200">{dataset.file_type || "Unknown"}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <User className="w-5 h-5 text-gray-500 mt-0.5" />
                  <div className="w-full">
                    <p className="text-xs text-gray-500 font-medium">Creator (Aptos Wallet)</p>
                    <p className="text-xs font-mono text-gray-300 bg-white/5 p-1.5 rounded border border-white/5 mt-1 truncate">
                      {dataset.creator_wallet}
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Clock className="w-5 h-5 text-gray-500 mt-0.5" />
                  <div>
                    <p className="text-xs text-gray-500 font-medium">Uploaded On</p>
                    <p className="text-sm font-semibold text-gray-200">
                       {new Date(dataset.timestamp).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                  <div>
                    <p className="text-xs text-gray-500 font-medium">Network Status</p>
                    <p className="text-sm font-semibold text-green-400">Anchored Valid</p>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
