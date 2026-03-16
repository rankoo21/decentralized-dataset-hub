"use client";

import { useWallet } from "@aptos-labs/wallet-adapter-react";
import { useEffect, useState } from "react";
import { Wallet } from "lucide-react";

export function ConnectWalletButton() {
  const { account, connected, connect, disconnect, wallets } = useWallet();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const handleConnect = () => {
    const petra = wallets?.find((w) => w.name.toLowerCase().includes("petra"));
    if (petra) {
      connect(petra.name);
    } else {
      window.open("https://petra.app/", "_blank");
    }
  };

  const addressStr = account?.address?.toString() || "";

  return (
    <div className="flex items-center space-x-4">
      {connected ? (
        <button
          onClick={() => disconnect()}
          className="flex items-center space-x-2 bg-gray-800 border border-gray-700 hover:bg-gray-700 px-4 py-2.5 rounded-lg text-sm text-gray-300 font-medium transition-colors"
        >
          <div className="w-2 h-2 rounded-full bg-green-500 mr-1" />
          <span>{addressStr.substring(0, 6)}...{addressStr.substring(addressStr.length - 4)}</span>
        </button>
      ) : (
        <button
          onClick={handleConnect}
          className="flex items-center space-x-2 bg-purple-600/20 border border-purple-500/50 hover:bg-purple-600/40 text-purple-400 px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
        >
          <Wallet className="w-4 h-4" />
          <span>Connect Petra</span>
        </button>
      )}
    </div>
  );
}
