import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { server } from "./server";

async function main() {
  // Check for required environment variables
  if (!process.env.URANIUM_API_KEY) {
    console.error("Error: URANIUM_API_KEY environment variable is required");
    process.exit(1);
  }

  const transport = new StdioServerTransport();

  try {
    await server.connect(transport);
    console.error("Uranium MCP Server started successfully");
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
}

main().catch((error) => {
  console.error("Unhandled error:", error);
  process.exit(1);
});
