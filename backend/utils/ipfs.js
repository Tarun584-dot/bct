const PinataSDK = require("@pinata/sdk");
const fs        = require("fs");
require("dotenv").config();

const pinata = new PinataSDK({
  pinataJWTKey: process.env.PINATA_JWT
});

async function uploadToIPFS(filePath, originalName) {
  console.log("Uploading to IPFS, JWT exists:", !!process.env.PINATA_JWT);
  const stream  = fs.createReadStream(filePath);
  const options = {
    pinataMetadata: { name: originalName },
    pinataOptions:  { cidVersion: 0 },
  };
  const result = await pinata.pinFileToIPFS(stream, options);
  console.log("Pinata result:", result);
  return result.IpfsHash;
}

async function testPinataConnection() {
  return pinata.testAuthentication();
}


module.exports = { uploadToIPFS, testPinataConnection };