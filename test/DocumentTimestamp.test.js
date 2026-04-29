const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("DocumentTimestamp", function () {
  let contract;
  let owner;
  let otherUser;

  const sampleHash = "a".repeat(64); // valid 64-char SHA-256 placeholder
  const sampleCid  = "QmTestCID123";

  beforeEach(async function () {
    [owner, otherUser] = await ethers.getSigners();
    const Factory = await ethers.getContractFactory("DocumentTimestamp");
    contract = await Factory.deploy();
  });

  it("stores a document and emits an event", async function () {
    await expect(contract.storeDocument(sampleHash, sampleCid))
      .to.emit(contract, "DocumentStored")
      .withArgs(sampleHash, owner.address, await ethers.provider.getBlock("latest").then(b => b.timestamp + 1), sampleCid);
  });

  it("verifies a stored document correctly", async function () {
    await contract.storeDocument(sampleHash, sampleCid);
    const [exists, timestamp, docOwner, cid] = await contract.verifyDocument(sampleHash);
    expect(exists).to.equal(true);
    expect(docOwner).to.equal(owner.address);
    expect(cid).to.equal(sampleCid);
    expect(timestamp).to.be.greaterThan(0);
  });

  it("rejects duplicate document hashes", async function () {
    await contract.storeDocument(sampleHash, sampleCid);
    await expect(contract.storeDocument(sampleHash, sampleCid))
      .to.be.revertedWith("Document already timestamped");
  });

  it("rejects hashes that are not 64 characters", async function () {
    await expect(contract.storeDocument("short_hash", sampleCid))
      .to.be.revertedWith("Invalid SHA-256 hash length");
  });

  it("returns the list of documents for an owner", async function () {
    await contract.storeDocument(sampleHash, sampleCid);
    const docs = await contract.getMyDocuments();
    expect(docs.length).to.equal(1);
    expect(docs[0]).to.equal(sampleHash);
  });
});