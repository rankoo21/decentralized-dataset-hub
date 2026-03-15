import { Network, Ed25519Account, Ed25519PrivateKey } from "@aptos-labs/ts-sdk";
import { ShelbyNodeClient } from "@shelby-protocol/sdk/node";

// Note: Ensure these are set in .env.local
const PRIVATE_KEY = process.env.APTOS_PRIVATE_KEY || "YOUR_PRIVATE_KEY_HERE";
const API_KEY = process.env.SHELBY_API_KEY || "YOUR_API_KEY_HERE";

let shelbyClient: ShelbyNodeClient;
let account: Ed25519Account;

// Initialize client asynchronously or lazily to avoid immediate errors if env is missing
function initClient() {
    if (!shelbyClient) {
        account = new Ed25519Account({
            privateKey: new Ed25519PrivateKey(PRIVATE_KEY),
        });

        shelbyClient = new ShelbyNodeClient({
            network: Network.TESTNET,
            apiKey: API_KEY,
        });
    }
}

export async function uploadDatasetToShelby(fileBuffer: Buffer, fileName: string) {
    initClient();

    try {
        // Set expiration to 30 days from now
        const expirationMicros = (1000 * 60 * 60 * 24 * 30 + Date.now()) * 1000;
        const blobName = `datasets/${Date.now()}-${fileName}`;

        console.log(`Uploading ${fileName} to Shelby Storage...`);
        
        await shelbyClient.upload({
            signer: account,
            blobData: fileBuffer,
            blobName: blobName,
            expirationMicros: expirationMicros,
        });

        console.log("Upload successful!");
        
        return {
            success: true,
            blobName: blobName,
            creatorAddress: account.accountAddress.toString(),
            expirationMicros
        };
    } catch (error: any) {
        console.error("Error uploading to Shelby:", error);
        return { success: false, error: error?.message || "Failed to upload to Shelby" };
    }
}
