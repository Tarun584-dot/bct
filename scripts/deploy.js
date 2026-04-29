const { ethers } = require("hardhat");

async function main() {
  console.log("Deploying DocumentTimestamp contract...");

  const [deployer] = await ethers.getSigners();
  console.log("Deploying with account:", deployer.address);

  const balance = await ethers.provider.getBalance(deployer.address);
  console.log("Account balance:", ethers.formatEther(balance), "ETH");

  const DocumentTimestamp = await ethers.getContractFactory("DocumentTimestamp");
  const contract = await DocumentTimestamp.deploy();

  await contract.waitForDeployment();

  const address = await contract.getAddress();
  console.log("✅ Contract deployed to:", address);
  console.log("📋 Copy this address into your backend/.env as CONTRACT_ADDRESS");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });