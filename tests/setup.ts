import { type ChildProcess, spawn } from "node:child_process";
import { mkdtempSync, rmSync, symlinkSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

let server: ChildProcess;
let directory: string;
export async function globalSetup() {
	directory = mkdtempSync(join(tmpdir(), "ip-geo-test-"));
	symlinkSync(
		fileURLToPath(new URL("./fixtures", import.meta.url)),
		join(directory, "data"),
	);
	server = spawn(
		process.execPath,
		[fileURLToPath(new URL("../index.ts", import.meta.url))],
		{
			cwd: directory,
			env: { ...process.env, PORT: "3000", IP_SOURCE: "cloudflare" },
		},
	);
	try {
		await new Promise<void>((resolve, reject) => {
			const timeout = setTimeout(
				() => reject(new Error("Server startup timed out")),
				10_000,
			);
			let output = "";
			server.stdout?.on("data", (data) => {
				output += data.toString();
				if (output.includes("Server listening on:")) {
					clearTimeout(timeout);
					resolve();
				}
			});
			server.stderr?.on("data", (data) => process.stderr.write(data));
			server.once("error", (error) => {
				clearTimeout(timeout);
				reject(error);
			});
			server.once("exit", (code, signal) => {
				clearTimeout(timeout);
				reject(new Error(`Server exited before readiness: ${code ?? signal}`));
			});
		});
	} catch (error) {
		globalTeardown();
		throw error;
	}
}

export function globalTeardown() {
	server?.kill();
	rmSync(directory, { recursive: true, force: true });
}
