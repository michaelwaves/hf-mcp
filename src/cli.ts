/**
 * CLI argument parsing utilities
 */

export interface CliOptions {
    port?: number;
    stdio?: boolean;
}

/**
 * Parses command line arguments
 * @returns {CliOptions} Parsed CLI options
 */
export function parseArgs(): CliOptions {
    const args = process.argv.slice(2);
    const options: CliOptions = {};

    for (let i = 0; i < args.length; i++) {
        const arg = args[i];
        
        if (arg === '--port' && i + 1 < args.length) {
            const port = parseInt(args[i + 1], 10);
            if (!isNaN(port)) {
                options.port = port;
            }
            i++;
        } else if (arg === '--stdio') {
            options.stdio = true;
        }
    }

    return options;
}