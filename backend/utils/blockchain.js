const { ethers } = require("ethers");
const fs         = require("fs");
const path       = require("path");
require("dotenv").config();

const artifactPath = path.join(
  __dirname,
  "../artifacts/contracts/DocumentTimestamp.sol/DocumentTimestamp.json"
);

function getContract() {
  const artifact = JSON.parse(fs.readFileSync(artifactPath, "utf8"));
  const rpcUrl   = process.env.RPC_URL || process.env.SEPOLIA_RPC_URL || "http://127.0.0.1:8545";
  const provider = new ethers.JsonRpcProvider(rpcUrl);
  const wallet   = new ethers.Wallet(process.env.PRIVATE_KEY, provider);
  return new ethers.Contract(process.env.CONTRACT_ADDRESS, artifact.abi, wallet);
}

async function storeOnChain(hash, ipfsCid = "") {
  const contract = getContract();
  const tx       = await contract.storeDocument(hash, ipfsCid);
  const receipt  = await tx.wait();
  return {
    success:         true,
    transactionHash: receipt.hash,
    blockNumber:     receipt.blockNumber,
  };
}

async function verifyOnChain(hash) {
  const contract = getContract();
  const [exists, timestamp, owner, ipfsCid] = await contract.verifyDocument(hash);
  if (!exists) return { exists: false };
  return {
    exists,
    timestamp: new Date(Number(timestamp) * 1000).toISOString(),
    owner,
    ipfsCid,
  };
}

module.exports = { storeOnChain, verifyOnChain };