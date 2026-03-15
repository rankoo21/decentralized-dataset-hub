"use client";

import { useState, useEffect } from "react";
import { Upload, Database, FileText, Package, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [datasets, setDatasets] = useState<any[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadModal, setUploadModal] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [datasetName, setDatasetName] = useState("");
  const [description, setDescription] = useState("");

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

    try {
      const res = await fetch("/api/datasets", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        alert("Success! Your dataset is now stored on Shelby Protocol.");
        setUploadModal(false);
        setFile(null);
        setDatasetName("");
        setDescription("");
        fetchDatasets();
      } else {
        alert("Upload failed: " + data.error);
      }
    } catch (err: any) {
      alert("Error uploading dataset: " + err.message);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-8">
      {/* Header */}
      <header className="flex justify-between items-center mb-12 border-b border-gray-800 pb-6">
        <div className="flex items-center space-x-3">
          <Database className="w-8 h-8 text-blue-500" />
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            AI Dataset Hub
          </h1>
        </div>
        <button
          onClick={() => setUploadModal(true)}
          className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 px-5 py-2.5 rounded-lg font-medium transition-colors"
        >
          <Upload className="w-4 h-4" />
          <span>Upload Dataset</span>
        </button>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h2 className="text-2xl font-semibold mb-2">Available Datasets</h2>
          <p className="text-gray-400">Discover and download datasets stored on the decentralized Shelby Network.</p>
        </div>

        {datasets.length === 0 ? (
          <div className="text-center py-20 border border-gray-800 rounded-2xl bg-gray-900/30">
            <Package className="w-16 h-16 mx-auto text-gray-600 mb-4" />
            <h3 className="text-xl font-medium text-gray-300">No Datasets Found</h3>
            <p className="text-gray-500 mt-2">Be the first to upload an AI dataset to the hub.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {datasets.map((ds) => (
                <motion.div
                  key={ds.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-6 rounded-2xl border border-gray-800 bg-gray-900/50 hover:border-blue-500/50 transition-colors group cursor-pointer"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="bg-blue-500/10 p-3 rounded-lg">
                      <FileText className="w-6 h-6 text-blue-400" />
                    </div>
                    <span className="text-xs text-gray-500 font-mono">
                      {(ds.size / 1024 / 1024).toFixed(2)} MB
                    </span>
                  </div>
                  
                  <h3 className="text-lg font-bold mb-2 group-hover:text-blue-400 transition-colors">
                    {ds.dataset_name}
                  </h3>
                  <p className="text-sm text-gray-400 mb-4 line-clamp-2">
                    {ds.description}
                  </p>
                  
                  <div className="pt-4 border-t border-gray-800">
                    <p className="text-xs text-gray-500 font-mono truncate mb-1">
                      Creator: {ds.creator_wallet.slice(0, 6)}...{ds.creator_wallet.slice(-4)}
                    </p>
                    <p className="text-xs text-gray-500 font-mono truncate">
                      Blob: {ds.shelby_blob_hash}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </main>

      {/* Upload Modal */}
      {uploadModal && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-gray-900 border border-gray-700 p-8 rounded-2xl w-full max-w-md shadow-2xl"
          >
            <h3 className="text-2xl font-bold mb-6">Upload Dataset</h3>
            <form onSubmit={handleUpload}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Dataset Name</label>
                  <input
                    type="text"
                    required
                    value={datasetName}
                    onChange={(e) => setDatasetName(e.target.value)}
                    className="w-full bg-black border border-gray-700 rounded-lg px-4 py-2.5 outline-none focus:border-blue-500 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Description</label>
                  <textarea
                    required
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full bg-black border border-gray-700 rounded-lg px-4 py-2.5 outline-none focus:border-blue-500 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">File</label>
                  <input
                    type="file"
                    required
                    onChange={(e) => setFile(e.target.files?.[0] || null)}
                    className="w-full bg-black border border-gray-700 rounded-lg px-4 py-2 outline-none file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm text-sm text-gray-400 file:bg-blue-600 file:text-white"
                  />
                </div>
              </div>
              
              <div className="mt-8 flex space-x-3">
                <button
                  type="button"
                  onClick={() => setUploadModal(false)}
                  className="flex-1 py-2.5 rounded-lg border border-gray-700 hover:bg-gray-800 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isUploading}
                  className="flex-1 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  {isUploading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Uploading...</span>
                    </>
                  ) : (
                    <span>Upload to Shelby</span>
                  )}
                </button>
              </div>
              
              {isUploading && (
                <div className="mt-4 flex items-start space-x-2 text-yellow-500/80 bg-yellow-500/10 p-3 rounded-lg">
                  <AlertCircle className="w-5 h-5 flex-shrink-0" />
                  <p className="text-xs">
                    Please keep this window open. The file is being chunked and committed to the Aptos blockchain via Shelby.
                  </p>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
