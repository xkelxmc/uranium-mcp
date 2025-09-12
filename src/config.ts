// API Configuration
export const API_CONFIG = {
  // For development/testing - localhost:4500
  BASE_URL: process.env.URANIUM_BASE_URL || "https://gw.urnm.pro",

  TIMEOUT: 20000, // 20 seconds
} as const;

// MCP Server Configuration
export const MCP_CONFIG = {
  DEVICE_ID: "mcp-server",
  API_KEY: process.env.URANIUM_API_KEY || "",
};
