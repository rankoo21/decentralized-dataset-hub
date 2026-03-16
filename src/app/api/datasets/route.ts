import { NextResponse } from "next/server";
import { uploadDatasetToShelby } from "@/lib/shelby-service";
import { datasetsDB } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File;
    const datasetName = formData.get("dataset_name") as string;
    const description = formData.get("description") as string;
    const category = formData.get("category") as string || "Other";
    const clientWallet = formData.get("client_wallet") as string;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    console.log(`Received upload request for dataset: ${datasetName || file.name}`);

    // Convert file to buffer
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Upload to Shelby
    const shelbyResult = await uploadDatasetToShelby(buffer, file.name);

    if (!shelbyResult.success) {
      return NextResponse.json({ error: shelbyResult.error || "Upload to protocol failed" }, { status: 500 });
    }

    // Prepare Metadata
    const metadata = {
      id: Date.now().toString(),
      dataset_name: datasetName || file.name,
      description: description || "No description provided.",
      creator_wallet: clientWallet || shelbyResult.creatorAddress,
      file_type: file.type || "application/octet-stream",
      category,
      size: file.size,
      timestamp: new Date().toISOString(),
      shelby_blob_hash: shelbyResult.blobName,
      downloads: 0
    };

    // Save to Mock DB
    datasetsDB.unshift(metadata);

    return NextResponse.json({ 
        success: true, 
        message: "Dataset uploaded successfully!",
        metadata 
    });

  } catch (err) {
    console.error("API Route Error:", err);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function GET() {
    // Return all datasets
    return NextResponse.json({ datasets: datasetsDB });
}
