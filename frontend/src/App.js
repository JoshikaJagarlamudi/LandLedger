import React, { useState } from "react";
import { ethers } from "ethers";

// 🔹 YOUR DEPLOYED CONTRACT ADDRESS
const CONTRACT_ADDRESS = "0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0";

// 🔹 SIMPLE ABI (matches your contract)
const ABI = [
  "function registerLand(string memory _location, uint _area)",
  "function transferOwnership(uint _landId, address _newOwner)",
  "function getLand(uint _landId) view returns (uint, address, string memory, uint)"
];

function App() {
  const [location, setLocation] = useState("");
  const [area, setArea] = useState("");
  const [landId, setLandId] = useState("");
  const [newOwner, setNewOwner] = useState("");
  const [result, setResult] = useState("");

  // 🔥 CONNECT + FORCE LOCALHOST NETWORK
  async function getContract() {
    if (!window.ethereum) {
      alert("MetaMask not found. Open this app in the browser where MetaMask is installed.");
      return null;
    }

    // Try switch to Hardhat (31337)
    try {
      await window.ethereum.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: "0x7A69" }], // 31337
      });
    } catch (err) {
      // If not added, add it
      if (err.code === 4902) {
        await window.ethereum.request({
          method: "wallet_addEthereumChain",
          params: [
            {
              chainId: "0x7A69",
              chainName: "Hardhat Localhost",
              rpcUrls: ["http://127.0.0.1:8545"],
              nativeCurrency: { name: "ETH", symbol: "ETH", decimals: 18 },
            },
          ],
        });
      } else {
        console.error(err);
      }
    }

    // Request accounts
    await window.ethereum.request({ method: "eth_requestAccounts" });

    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();

    return new ethers.Contract(CONTRACT_ADDRESS, ABI, signer);
  }

  async function registerLand() {
    try {
      const contract = await getContract();
      if (!contract) return;

      const tx = await contract.registerLand(location, area);
      await tx.wait();

      alert("Land Registered ✅");
    } catch (e) {
      console.error(e);
      alert("Register failed ❌");
    }
  }

  async function transferOwnership() {
    try {
      const contract = await getContract();
      if (!contract) return;

      const tx = await contract.transferOwnership(landId, newOwner);
      await tx.wait();

      alert("Ownership transferred ✅");
    } catch (e) {
      console.error(e);
      alert("Transfer failed ❌");
    }
  }

  async function getLand() {
    try {
      const contract = await getContract();
      if (!contract) return;

      const data = await contract.getLand(landId);

      setResult(
        `ID: ${data[0]} | Owner: ${data[1]} | Location: ${data[2]} | Area: ${data[3]}`
      );
    } catch (e) {
      console.error(e);
      alert("Fetch failed ❌");
    }
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>LandLedger DApp</h2>

      <h3>Register Land</h3>
      <input
        placeholder="Location"
        onChange={(e) => setLocation(e.target.value)}
      />
      <input
        placeholder="Area"
        onChange={(e) => setArea(e.target.value)}
      />
      <button onClick={registerLand}>Register</button>

      <h3>Transfer Ownership</h3>
      <input
        placeholder="Land ID"
        onChange={(e) => setLandId(e.target.value)}
      />
      <input
        placeholder="New Owner Address"
        onChange={(e) => setNewOwner(e.target.value)}
      />
      <button onClick={transferOwnership}>Transfer</button>

      <h3>Get Land Details</h3>
      <input
        placeholder="Land ID"
        onChange={(e) => setLandId(e.target.value)}
      />
      <button onClick={getLand}>View</button>

      <p>{result}</p>
    </div>
  );
}

export default App;