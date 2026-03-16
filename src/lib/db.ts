export const datasetsDB: any[] = [
  {
    id: "1710582000000",
    dataset_name: "Llama-3 Fine-tuning Corpus",
    description: "High-quality instruct dataset for fine-tuning Llama-3 models. Contains over 100k conversational turns.",
    creator_wallet: "0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef",
    file_type: "application/json",
    category: "NLP",
    size: 256 * 1024 * 1024,
    timestamp: new Date(Date.now() - 100000000).toISOString(),
    shelby_blob_hash: "mock_blob_llama3_123",
    downloads: 1250
  },
  {
    id: "1710582500000",
    dataset_name: "Medical Image Segmentation",
    description: "Labeled MRI and CT scans for identifying tumors. Data is anonymized.",
    creator_wallet: "0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890",
    file_type: "application/zip",
    category: "Computer Vision",
    size: 1024 * 1024 * 1024 * 1.5,
    timestamp: new Date(Date.now() - 50000000).toISOString(),
    shelby_blob_hash: "mock_blob_medical_456",
    downloads: 342
  },
  {
    id: "1710583000000",
    dataset_name: "Crypto Price History (1Min)",
    description: "Minute-by-minute price history of top 100 cryptocurrencies across major exchanges for the last 5 years.",
    creator_wallet: "0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef",
    file_type: "text/csv",
    category: "Finance",
    size: 512 * 1024 * 1024,
    timestamp: new Date(Date.now() - 2000000).toISOString(),
    shelby_blob_hash: "mock_blob_crypto_789",
    downloads: 890
  }
];
