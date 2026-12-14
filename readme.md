# Factorio Modding Tool Kit

A collection of tools for developing Factorio mods. This package is both [an npm package](https://www.npmjs.com/package/factoriomod-debug) providing the command line tool `fmtk`, and a [VS Code Extension](https://marketplace.visualstudio.com/items?itemName=justarandomgeek.factoriomod-debug) providing additional editor integration.

 * Debug Adapter - This extension uses Factorio's native [LuaDebugAdapter](https://lua-api.factorio.com/latest/classes/LuaDebugAdapter.html) support to enable debugging and profiling of mods
 * [JSON Validation](doc/language-json.md)
 * [Language Support for Locale and Changelog files](doc/language.md)
 * [Language Server integration for Lua](doc/language-lua.md) via [tangzx.emmylua](https://marketplace.visualstudio.com/items?itemName=tangzx.emmylua), [xuhuanzy.emmylua-luals](https://open-vsx.org/extension/xuhuanzy/emmylua-luals)
 * [Packaging and Publishing](doc/package.md)

 * [Getting LSP on text editors other than vscode](doc/lsptutorial.md)

## FDE builds

FDE builds its CLI from `work/intellij-toolkit` and pins the exact commit in
`toolkit.lock`. Run `node dist/fmtk-cli.js --version` to see the FDE build.
The separate `fmtk version` command increments the current mod’s version.

The package version is `<base>-<build>`. The FDE line starts at `2.2.0-15`
for the 15 patch integrations through `8b5e798`, including corrections and
test fixes. Count each integration once, including merges. On the work branch,
run `npm version prerelease --no-git-tag-version` once per new patch and commit
both npm manifests. Rebuilds, version-only commits and upstream refreshes keep
the counter unchanged. Keep the FDE version off upstream contribution branches.

## Support FMTK

[<img height='36' style='border:0px;height:36px;' src='https://az743702.vo.msecnd.net/cdn/kofi2.png?v=2' border='0' alt='Buy Me a Coffee at ko-fi.com'/>](https://ko-fi.com/X8X41IE4T)

### Separate API property read/write types

`fmtk docs --target emmylua` generates complementary `---@field (read)` and
`---@field (write)` declarations for runtime attributes with different getter and
setter types, including nested LuaStruct attributes. This requires an EmmyLua
analyzer with directional field support. The default, `--target luals`, preserves
the existing single-type output for other consumers. This option does not enforce
read-only/write-only permissions or change index operator definitions.
