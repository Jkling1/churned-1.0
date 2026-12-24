/* Rebuilds dist/voice/elevenlabs.js from ElevenLabs' own library. You only need this to move to a newer version of it.
     cd tools/voice && npm install && npm run build
     then: node tools/stamp.mjs */
import {execFileSync} from 'node:child_process';import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url)),mods=path.join(here,'node_modules'),out=path.join(here,'../../dist/voice');
const {version}=JSON.parse(fs.readFileSync(path.join(mods,'@elevenlabs/client/package.json'),'utf8'));
const js=execFileSync(path.join(mods,'.bin/esbuild'),['entry.js','--bundle','--minify','--platform=browser','--format=iife','--target=safari15','--alias:livekit-client=./stub.js'],{cwd:here,encoding:'utf8',maxBuffer:1<<26});
const head=`/* @elevenlabs/client ${version}, bundled for Churned with tools/voice/build.mjs. Copyright ElevenLabs, MIT License. See LICENSE.txt.
   No key lives here or anywhere else in Churned. The public assistant only answers from Churned's own web address. */
`;
fs.writeFileSync(path.join(out,'elevenlabs.js'),head+js);
console.log(`dist/voice/elevenlabs.js: @elevenlabs/client ${version}, ${(js.length/1024).toFixed(0)} KB`);
