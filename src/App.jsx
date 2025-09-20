import { useState } from "react";
import { useAccount, useWriteContract, useReadContract } from "wagmi";
import GovToken from "./contracts/GovToken.json";
import GovernorDAO from "./contracts/GovernorDAO.json";
import InvestmentTreasury from "./contracts/InvestmentTreasury.json";
import LockTimeStaking from "./contracts/LockTimeStaking.json";
import { ConnectButton } from "@rainbow-me/rainbowkit";

// replace with your deployed addresses
const GOVTOKEN_ADDRESS = "0xA51c1fc2f0D1a1b8494Ed1FE312d7C3a78Ed91C0";
const GOVERNOR_ADDRESS = "0x0B306BF915C4d645ff596e518fAf3F9669b97016";
const TREASURY_ADDRESS = "0x0DCd1Bf9A1b36cE34237eEaFef220932846BCD82";
const STAKING_ADDRESS = "0x959922bE3CAee4b8Cd9a407cc3ac1C251C2007B1";

function App() {
  const { address, isConnected } = useAccount();
  const { writeContract } = useWriteContract();

  const [amount, setAmount] = useState("");

  const handleMint = async () => {
    await writeContract({
      address: GOVTOKEN_ADDRESS,
      abi: GovToken.abi,
      functionName: "mint",
      args: [address, BigInt(amount)],
    });
  };

  const handleDeposit = async () => {
    await writeContract({
      address: TREASURY_ADDRESS,
      abi: InvestmentTreasury.abi,
      functionName: "deposit",
      value: BigInt(amount), // sending ETH
    });
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl mb-4">🗳 DAO Frontend</h1>
      <ConnectButton />

      {isConnected && (
        <div className="mt-6 space-y-4">
          <div>
            <h2>Mint Governance Tokens</h2>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="border p-2"
            />
            <button
              onClick={handleMint}
              className="ml-2 p-2 bg-blue-500 text-white"
            >
              Mint
            </button>
          </div>

          <div>
            <h2>Deposit to Treasury</h2>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="border p-2"
            />
            <button
              onClick={handleDeposit}
              className="ml-2 p-2 bg-green-500 text-white"
            >
              Deposit ETH
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
