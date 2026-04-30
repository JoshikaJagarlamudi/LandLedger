const hre = require("hardhat");

async function main() {
  const LandLedger = await hre.ethers.getContractFactory("LandLedger");
  const contract = await LandLedger.deploy();

  await contract.waitForDeployment(); 

  console.log("Contract deployed to:", await contract.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});