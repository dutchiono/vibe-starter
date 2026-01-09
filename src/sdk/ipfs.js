const axios = require("axios");
const FormData = require("form-data");
const fs = require("fs");

/**
 * Upload a file to IPFS using Pinata
 *
 * @param {string} filePath - Path to the file to upload
 * @param {string} name - Name for the file on IPFS
 * @param {string} pinataJWT - Your Pinata JWT token
 * @returns {Promise<string>} The IPFS hash (CID) of the uploaded file
 *
 * @example
 * const cid = await uploadToIPFS('./image.png', 'My Image', process.env.PINATA_JWT);
 * console.log('Uploaded to:', cid);
 */
async function uploadToIPFS(filePath, name, pinataJWT) {
    if (!pinataJWT) {
        throw new Error("PINATA_JWT is required. Get one from https://pinata.cloud");
    }

    if (!fs.existsSync(filePath)) {
        throw new Error(`File not found: ${filePath}`);
    }

    const url = "https://api.pinata.cloud/pinning/pinFileToIPFS";
    const data = new FormData();
    data.append("file", fs.createReadStream(filePath));
    data.append("pinataMetadata", JSON.stringify({ name }));

    const headers = { Authorization: `Bearer ${pinataJWT}` };
    const res = await axios.post(url, data, {
        maxBodyLength: "Infinity",
        headers: {
            "Content-Type": `multipart/form-data; boundary=${data._boundary}`,
            ...headers
        }
    });

    return res.data.IpfsHash;
}

/**
 * Upload NFT metadata to IPFS
 *
 * @param {Object} metadata - NFT metadata object
 * @param {string} pinataJWT - Your Pinata JWT token
 * @returns {Promise<string>} The IPFS hash (CID) of the metadata
 *
 * @example
 * const metadata = {
 *   name: "My NFT",
 *   description: "A cool NFT",
 *   image: "ipfs://Qm..."
 * };
 * const cid = await uploadMetadata(metadata, process.env.PINATA_JWT);
 */
async function uploadMetadata(metadata, pinataJWT) {
    const path = require("path");
    const os = require("os");
    // Use system temp directory instead of relative path
    const tempPath = path.join(os.tmpdir(), `vibe-metadata-${Date.now()}.json`);
    fs.writeFileSync(tempPath, JSON.stringify(metadata, null, 2));

    try {
        const cid = await uploadToIPFS(tempPath, "NFT Metadata", pinataJWT);
        return cid;
    } finally {
        // Clean up temp file
        if (fs.existsSync(tempPath)) {
            fs.unlinkSync(tempPath);
        }
    }
}

module.exports = {
    uploadToIPFS,
    uploadMetadata
};
