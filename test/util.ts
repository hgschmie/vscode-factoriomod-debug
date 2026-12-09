import type { ForkOptions } from "child_process";
import { fork } from "child_process";

export interface ForkResult {
	stdout: Buffer | null
	stderr: Buffer | null
}

export interface ForkErrorResult extends ForkResult {
	code?: number
	signal?: NodeJS.Signals
}

export async function forkTestFails(modulePath:string, args:readonly string[], options?:ForkOptions):Promise<ForkErrorResult> {
	return new Promise((resolve, reject)=>{
		forkTest(modulePath, args, options).then(reject, resolve);
	});
}

export async function forkTest(modulePath:string, args:readonly string[], options?:ForkOptions):Promise<ForkResult> {
	const proc = fork(modulePath, args, Object.assign({}, options, {stdio: "pipe"} as ForkOptions));
	proc.stdin?.end();
	return new Promise<ForkResult>((resolve, reject)=>{
		const stdout: Buffer[] = [];
		const stderr: Buffer[] = [];
		proc.stdout?.on('data', (chunk: Buffer)=>stdout.push(chunk));
		proc.stderr?.on('data', (chunk: Buffer)=>stderr.push(chunk));
		proc.once('error', reject);
		proc.once('close', (code, signal)=>{
			const result = {
				stdout: stdout.length ? Buffer.concat(stdout) : null,
				stderr: stderr.length ? Buffer.concat(stderr) : null,
			};
			if (code === 0) {
				resolve(result);
			} else {
				reject({...result, code, signal});
			}
		});
	});
}
