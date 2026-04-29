// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract DocumentTimestamp {
    
    struct Document {
        string  docHash;
        uint256 timestamp;
        address owner;
        string  ipfsCid;
        bool    exists;
    }

    // hash → Document record
    mapping(string => Document) private documents;
    
    // owner → list of their hashes
    mapping(address => string[]) private ownerDocuments;

    event DocumentStored(
        string  indexed docHash,
        address indexed owner,
        uint256         timestamp,
        string          ipfsCid
    );

    function storeDocument(string memory _docHash, string memory _ipfsCid) public {
        require(!documents[_docHash].exists, "Document already timestamped");
        require(bytes(_docHash).length == 64, "Invalid SHA-256 hash length");

        documents[_docHash] = Document({
            docHash:   _docHash,
            timestamp: block.timestamp,
            owner:     msg.sender,
            ipfsCid:   _ipfsCid,
            exists:    true
        });

        ownerDocuments[msg.sender].push(_docHash);

        emit DocumentStored(_docHash, msg.sender, block.timestamp, _ipfsCid);
    }

    function verifyDocument(string memory _docHash) 
        public view returns (bool exists, uint256 timestamp, address owner, string memory ipfsCid) 
    {
        Document memory doc = documents[_docHash];
        return (doc.exists, doc.timestamp, doc.owner, doc.ipfsCid);
    }

    function getMyDocuments() public view returns (string[] memory) {
        return ownerDocuments[msg.sender];
    }
}
