"use client";

import { useState, useEffect, useMemo } from "react";
import { Upload, Database, FileText, Package, AlertCircle, Search, Tag, Clock, ArrowRight, LayoutGrid, List, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useWallet } from "@aptos-labs/wallet-adapter-react";

import { ConnectWalletButton } from "../components/ConnectWalletButton";

const CATEGORIES = ["All", "NLP", "Computer Vision", "Finance", "Audio", "Healthcare", "Other"];

export default function Home() {
  const { account } = useWallet();
  const addressStr = account?.address?.toString() || "";

  const [datasets, setDatasets] = useState<any[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadModal, setUploadModal] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [datasetName, setDatasetName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Other");
  
  const [toastMessage, setToastMessage] = useState("");
  const [toastType, setToastType] = useState<"success" | "error">("success");

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [viewMode, setViewMode] = useState<"all" | "my">("all");

  const fetchDatasets = async () => {
    try {
      const res = await fetch("/api/datasets");
      const data = await res.json();
      setDatasets(data.datasets || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchDatasets();
  }, []);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;

    setIsUploading(true);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("dataset_name", datasetName);
    formData.append("description", description);
    formData.append("category", category);
    if (addressStr) {
      formData.append("client_wallet", addressStr);
    }

    try {
      const res = await fetch("/api/datasets", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        setToastMessage("Success! Your dataset is now stored on Shelby Protocol.");
        setToastType("success");
        setUploadModal(false);
        setFile(null);
        setDatasetName("");
        setDescription("");
        setCategory("Other");
        fetchDatasets();
        setTimeout(() => setToastMessage(""), 5000);
      } else {
        setToastMessage("Upload failed: " + data.error);
        setToastType("error");
        setTimeout(() => setToastMessage(""), 5000);
      }
    } catch (err: any) {
      setToastMessage("Error uploading dataset: " + err.message);
      setToastType("error");
      setTimeout(() => setToastMessage(""), 5000);
    } finally {
      setIsUploading(false);
    }
  };

  const filteredDatasets = useMemo(() => {
    return datasets.filter((ds) => {
      // Wallet address filter for "My Datasets"
      if (viewMode === "my" && ds.creator_wallet !== addressStr) return false;
      
      // Category filter
      if (selectedCategory !== "All" && ds.category !== selectedCategory) return false;
      
      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return (
          ds.dataset_name.toLowerCase().includes(query) ||
          ds.description.toLowerCase().includes(query) ||
          ds.category?.toLowerCase().includes(query)
        );
      }
      return true;
    });
  }, [datasets, viewMode, addressStr, selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-hidden relative">
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className={`fixed top-6 right-6 z-[100] border px-4 py-3 rounded-xl flex items-center space-x-3 shadow-2xl backdrop-blur-md ${
              toastType === "success" 
                ? "bg-green-500/10 border-green-500/30 text-green-400"
                : "bg-red-500/10 border-red-500/30 text-red-400"
            }`}
          >
            {toastType === "success" ? <CheckCircle className="w-5 h-5 flex-shrink-0" /> : <AlertCircle className="w-5 h-5 flex-shrink-0" />}
            <span className="text-sm font-medium pr-2 max-w-sm">{toastMessage}</span>
            <button onClick={() => setToastMessage("")} className="text-gray-400 hover:text-white transition-colors">
              <span className="sr-only">Close</span>
              &times;
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dynamic Background Effect */}
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/10 via-[#050505] to-[#050505] z-0" />

      {/* Header */}
      <header className="relative z-10 border-b border-white/10 bg-black/50 backdrop-blur-md sticky top-0 px-8 py-5 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-2 rounded-xl">
             <Database className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent tracking-tight">
            AI Dataset Hub
          </h1>
        </div>
        <div className="flex items-center space-x-5">
          <button
            onClick={() => setUploadModal(true)}
            className="flex items-center space-x-2 bg-white text-black hover:bg-gray-100 px-5 py-2.5 rounded-xl font-semibold shadow-[0_0_20px_rgba(255,255,255,0.1)] transition-all active:scale-95"
          >
            <Upload className="w-4 h-4" />
            <span>Upload</span>
          </button>
          <ConnectWalletButton />
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto p-8 pt-12">
        {/* Hero Area */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-extrabold mb-6 tracking-tight leading-tight"
          >
            Decentralized Data for <br/>
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Next-Gen Intelligence
            </span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-400 mb-10"
          >
            Discover, share, and manage AI datasets permanently anchored on the Aptos network via Shelby Protocol.
          </motion.p>
          
          {/* Global Network Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row justify-center gap-6 max-w-3xl mx-auto"
          >
             <div className="bg-white/5 border border-white/10 rounded-2xl px-6 py-4 backdrop-blur-md flex items-center space-x-4 shadow-lg w-full sm:w-auto">
                <div className="bg-blue-500/20 p-2.5 rounded-xl border border-blue-500/30">
                   <Database className="w-5 h-5 text-blue-400" />
                </div>
                <div className="text-left">
                   <p className="text-xs text-gray-400 uppercase tracking-wider mb-0.5">Total Data Secured</p>
                   <p className="text-xl font-bold text-white">124.8 <span className="text-sm text-gray-500">TB</span></p>
                </div>
             </div>

             <div className="bg-white/5 border border-white/10 rounded-2xl px-6 py-4 backdrop-blur-md flex items-center space-x-4 shadow-lg w-full sm:w-auto">
                <div className="bg-purple-500/20 p-2.5 rounded-xl border border-purple-500/30">
                   <Package className="w-5 h-5 text-purple-400" />
                </div>
                <div className="text-left">
                   <p className="text-xs text-gray-400 uppercase tracking-wider mb-0.5">Anchored Datasets</p>
                   <p className="text-xl font-bold text-white">8,432</p>
                </div>
             </div>

             <div className="bg-white/5 border border-white/10 rounded-2xl px-6 py-4 backdrop-blur-md flex items-center space-x-4 shadow-lg w-full sm:w-auto">
                <div className="bg-green-500/20 p-2.5 rounded-xl border border-green-500/30">
                   <div className="relative">
                      <div className="w-5 h-5 rounded-full border-2 border-green-400" />
                      <div className="absolute inset-0 m-auto w-2 h-2 bg-green-400 rounded-full animate-ping" />
                   </div>
                </div>
                <div className="text-left">
                   <p className="text-xs text-gray-400 uppercase tracking-wider mb-0.5">Network Status</p>
                   <p className="text-xl font-bold text-green-400">128 Nodes</p>
                </div>
             </div>
          </motion.div>
        </div>

        {/* Toolbar: Search, Filters, Tabs */}
        <div className="flex flex-col md:flex-row justify-between items-center bg-white/5 border border-white/10 p-2 rounded-2xl mb-10 gap-4 backdrop-blur-sm shadow-xl">
          
          {/* Tabs */}
          <div className="flex bg-black/50 p-1 rounded-xl w-full md:w-auto">
            <button 
              onClick={() => setViewMode("all")}
              className={`flex-1 md:flex-none px-6 py-2 rounded-lg text-sm font-medium transition-all ${viewMode === "all" ? "bg-white/10 text-white shadow-sm" : "text-gray-400 hover:text-white"}`}
            >
              Explore Hub
            </button>
            <button 
              onClick={() => {
                if (!addressStr) {
                  alert("Please connect your wallet first to view your datasets.");
                  return;
                }
                setViewMode("my");
              }}
              className={`flex-1 md:flex-none px-6 py-2 rounded-lg text-sm font-medium transition-all ${viewMode === "my" ? "bg-blue-500/20 text-blue-400 shadow-sm" : "text-gray-400 hover:text-white"}`}
            >
              My Dashboard
            </button>
          </div>

          {/* Search */}
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text"
              placeholder="Search datasets, categories..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-black/50 border border-white/10 rounded-xl pl-11 pr-4 py-2.5 outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all text-sm"
            />
          </div>
        </div>

        {/* Categories */}
        {viewMode === "all" && (
          <div className="flex flex-wrap gap-2 mb-10">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-all ${
                  selectedCategory === cat 
                  ? "border-blue-500 bg-blue-500/10 text-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.2)]" 
                  : "border-white/10 bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {/* Content Area */}
        {filteredDatasets.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-24 border border-white/10 rounded-3xl bg-white/5 backdrop-blur-sm"
          >
            <div className="bg-white/5 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Package className="w-10 h-10 text-gray-500" />
            </div>
            <h3 className="text-2xl font-semibold text-white mb-2">
               {viewMode === "my" ? "Dashboard Empty" : "No Datasets Found"}
            </h3>
            <p className="text-gray-400 max-w-sm mx-auto">
               {viewMode === "my" 
                ? "You haven't uploaded any datasets yet. Click upload to store your first data."
                : "No datasets matching your criteria were found in the decentralized hub."}
            </p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {filteredDatasets.map((ds, idx) => (
                <motion.div
                  key={ds.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: idx * 0.05 }}
                  className="group relative flex flex-col p-6 rounded-3xl border border-white/10 bg-black/40 hover:bg-white/[0.03] hover:border-white/20 transition-all duration-300 backdrop-blur-md overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl -mr-16 -mt-16 transition-opacity opacity-0 group-hover:opacity-100" />
                  
                  <div className="flex justify-between items-start mb-5 relative z-10">
                    <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 p-3.5 rounded-xl shadow-lg group-hover:from-blue-900/50 group-hover:to-purple-900/50 transition-colors">
                      <FileText className="w-6 h-6 text-gray-300 group-hover:text-blue-400 transition-colors" />
                    </div>
                    <span className="inline-flex items-center space-x-1 text-xs font-mono font-medium text-gray-400 bg-white/5 px-2.5 py-1 rounded-md border border-white/5">
                      <Tag className="w-3 h-3 mr-1" />
                      {ds.category || "Data"}
                    </span>
                  </div>
                  
                  <div className="flex-grow relative z-10">
                    <h3 className="text-xl font-bold mb-3 text-white group-hover:text-blue-400 transition-colors line-clamp-1">
                      {ds.dataset_name}
                    </h3>
                    <p className="text-sm text-gray-400 mb-6 line-clamp-2 leading-relaxed">
                      {ds.description}
                    </p>
                  </div>
                  
                  <div className="pt-5 border-t border-white/10 relative z-10 pb-4">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs text-gray-500">Size</span>
                      <span className="text-xs font-mono text-gray-300">{(ds.size / 1024 / 1024).toFixed(2)} MB</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-500">Downloads</span>
                      <span className="text-xs font-mono text-gray-300">{ds.downloads}</span>
                    </div>
                  </div>

                  <Link href={`/dataset/${ds.id}`} className="relative z-10 mt-auto">
                    <div className="w-full flex items-center justify-center space-x-2 py-3 bg-white/5 hover:bg-white/10 rounded-xl text-sm font-medium transition-colors border border-transparent hover:border-white/10">
                      <span>View Details</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </Link>

                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </main>

      {/* Upload Modal Container */}
      <AnimatePresence>
        {uploadModal && (
          <motion.div 
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             exit={{ opacity: 0 }}
             className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => !isUploading && setUploadModal(false)} />
            
            <motion.div 
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-[#0f0f11] border border-white/10 p-8 rounded-3xl w-full max-w-lg shadow-2xl relative z-10"
            >
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-white mb-2">Publish Dataset</h3>
                <p className="text-sm text-gray-400">Store your ML data permanently on Shelby Protocol.</p>
              </div>

              <form onSubmit={handleUpload}>
                <div className="space-y-5">
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Llama-3 Fine-tuning Corpus"
                      value={datasetName}
                      onChange={(e) => setDatasetName(e.target.value)}
                      className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-gray-600"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Description</label>
                    <textarea
                      required
                      rows={3}
                      placeholder="Describe what's inside this dataset..."
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-gray-600 resize-none"
                    />
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-1">
                      <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Category</label>
                      <select 
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-all text-white appearance-none"
                      >
                        {CATEGORIES.filter(c => c !== "All").map(cat => (
                           <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Data File</label>
                    <div className="relative border-2 border-dashed border-white/10 rounded-xl p-6 hover:border-blue-500/50 transition-colors bg-white/[0.02]">
                      <input
                        type="file"
                        required
                        onChange={(e) => setFile(e.target.files?.[0] || null)}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      />
                      <div className="flex flex-col items-center justify-center text-center">
                        <Upload className="w-8 h-8 text-gray-500 mb-3" />
                        <p className="text-sm font-medium text-gray-300">
                          {file ? file.name : "Click to browse or drag file here"}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          {file ? `${(file.size / 1024 / 1024).toFixed(2)} MB` : "Any file type supported by Shelby"}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="mt-8 flex space-x-3">
                  <button
                    type="button"
                    onClick={() => !isUploading && setUploadModal(false)}
                    className="flex-1 py-3 rounded-xl border border-white/10 text-gray-300 hover:bg-white/5 hover:text-white transition-colors font-medium text-sm"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isUploading || !addressStr}
                    className="flex-[2] py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 text-sm font-semibold shadow-lg"
                  >
                    {isUploading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Anchoring to Chain...</span>
                      </>
                    ) : (
                      <>
                        {!addressStr ? <span>Wallet Not Connected</span> : <span>Upload & Anchor</span>}
                      </>
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
