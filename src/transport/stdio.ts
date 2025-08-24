import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { Server } from '@modelcontextprotocol/sdk/server/index.js';

/**
 * Runs the MCP server using STDIO transport
 * @param {Server} server - MCP server instance
 */
export async function runStdioTransport(server: Server): Promise<void> {
    console.error("Starting Hugging Face MCP server on STDIO...");
    
    const transport = new StdioServerTransport();
    await server.connect(transport);
    
    console.error("Hugging Face MCP server running on STDIO");
}