import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import * as path from "path";
import { test, suite } from "node:test";
import { forkTest } from "./util.ts";

await suite('CLI Docs', async ()=>{
	const fmtk = path.join(import.meta.dirname, '../dist/fmtk-cli.js');
	const jsonpath = path.join(import.meta.dirname, "factorio/doc-html/runtime-api.json");
	const protospath = path.join(import.meta.dirname, "factorio/doc-html/prototype-api.json");
	const cwd = path.join(import.meta.dirname, "../");

	await test('sumneko-3rd', async ()=>{
		const out = path.join(cwd, "out/sumneko-3rd");
		const base = "https://example.com/docs";
		await forkTest(fmtk, ["sumneko-3rd",
			"--docbase", base,
			"-d", jsonpath,
			"-p", protospath,
			out], {cwd});

		const library = path.join(out, "factorio/library");
		const item = await readFile(path.join(library, "prototype-api/prototypes/ItemPrototype.lua"), "utf8");
		assert.ok(item.includes(`[View Documentation](${base}/prototypes/ItemPrototype.html)`));
		assert.ok(item.includes(`[View Documentation](${base}/prototypes/ItemPrototype.html#stack_size)`));

		const style = await readFile(path.join(library, "prototype-api/concepts/StyleWithClickableGraphicalSetSpecification.lua"), "utf8");
		assert.ok(style.includes(`[View Documentation](${base}/types/StyleWithClickableGraphicalSetSpecification.html#default_graphical_set)`));

		const entity = await readFile(path.join(library, "runtime-api/LuaEntity.lua"), "utf8");
		assert.ok(entity.includes(`[View Documentation](${base}/classes/LuaEntity.html#name)`));
	});

});