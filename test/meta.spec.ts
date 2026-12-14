import { test, suite } from "node:test";
import assert from 'node:assert/strict';
import path from "node:path";
import { forkTest } from "./util.ts";
import {default as packagejson} from "../package.json" with { type: "json" };

await suite('meta', async ()=>{
	await test('the CLI reports the package version without a mod', async ()=>{
		const cli = path.join(import.meta.dirname, "../dist/fmtk-cli.js");
		const result = await forkTest(cli, ["--version"], {cwd: import.meta.dirname});
		assert.equal(result.stdout?.toString().trim(), packagejson.version);
	});

	await test('vscode engine and types versions should match', ()=>{
		assert.equal(packagejson.engines.vscode, packagejson.devDependencies["@types/vscode"]);
	});
});