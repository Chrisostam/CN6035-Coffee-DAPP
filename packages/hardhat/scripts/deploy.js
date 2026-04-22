const hre = require("hardhat");
const fs = require("fs");

const EXPOSED_KEY =
  "8da4ef21b864d2cc526dbdb2a120bd2874c36c9d0a1fb7f8c63d7f7a8b41de8f";

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  console.log(`Deploying contracts with the account: ${deployer.address}`);

  const balanceBN = await deployer.getBalance();
  const balance = hre.ethers.utils.formatEther(balanceBN);
  console.log(`Account balance: ${balance}`);

  // Get an Instance of your Smart Contract
  const BuyMeCoffee = await hre.ethers.getContractFactory("BuyMeCoffee");
  
  console.log("Deploying contract...");
  const buyMeCoffee = await BuyMeCoffee.deploy();

  // Wait for deployment to finish
  await buyMeCoffee.deployed();

  console.log("Completed!");
  console.log("BuyMeCoffee.sol deployed to:", buyMeCoffee.address);

  // Save the contract address to the frontend
  const fs = require("fs");
  fs.writeFileSync(
    "../next-app/utils/contractAddress.js",
    `export const contractAddress = "${buyMeCoffee.address}"`
  );
  console.log("Contract Address Saved At ../next-app/utils/contractAddress.js");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
