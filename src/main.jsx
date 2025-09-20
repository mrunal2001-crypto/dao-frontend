import React from "react";
import ReactDOM from "react-dom/client";
import { WagmiConfig, createConfig, http } from "wagmi";
import { mainnet, sepolia } from "wagmi/chains";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { RainbowKitProvider, getDefaultConfig, darkTheme } from "@rainbow-me/rainbowkit";
import App from "./App.jsx";
import "@rainbow-me/rainbowkit/styles.css";
import { defineChain } from "viem";

// 1. Define Anvil custom chain
const anvil = defineChain({
  id: 31337,
  name: "Anvil",
  nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
  rpcUrls: {
    default: { http: ["http://127.0.0.1:8545"] },
    public: { http: ["http://127.0.0.1:8545"] },
  },
});

// 2. Create Wagmi + RainbowKit config
const config = getDefaultConfig({
  appName: "DAO Frontend",
  projectId: "YOUR_WALLETCONNECT_PROJECT_ID", // get from cloud.walletconnect.com
  chains: [mainnet, sepolia, anvil],
  transports: {
    [mainnet.id]: http(),
    [sepolia.id]: http(),
    [anvil.id]: http("http://127.0.0.1:8545"),
  },
});

// 3. React Query client
const queryClient = new QueryClient();

// 4. Render app wrapped with providers
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <WagmiConfig config={config}>
        <RainbowKitProvider chains={[mainnet, sepolia, anvil]} theme={darkTheme()}>
          <App />
        </RainbowKitProvider>
      </WagmiConfig>
    </QueryClientProvider>
  </React.StrictMode>
);
