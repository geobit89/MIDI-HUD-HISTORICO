import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";

const read=path=>readFile(new URL(path,import.meta.url),"utf8");

test("published LIVE uses the historical OAuth modules and exact same-origin return base",async()=>{
 const [page,auth,sync,worker]=await Promise.all([
  read("../../pruebas/v6/v03.html"),
  read("../../pruebas/v6/core/persistent-drive-auth.mjs"),
  read("../../pruebas/v6/core/sync-ui.mjs"),
  read("../src/index.mjs")
 ]);
 assert.match(page,/\.\/core\/sync-ui\.mjs\?v=20261213-historic-return1/);
 assert.match(page,/\.\/core\/persistent-drive-auth\.mjs\?v=20261213-historic-return1/);
 assert.match(sync,/\.\/persistent-drive-auth\.mjs\?v=20261213-historic-return1/);
 assert.ok(auth.includes('const basePath="/MIDI-HUD-HISTORICO/pruebas/v6/"'));
 assert.ok(auth.includes("v03(?:-ble-test)?\\.html"));
 assert.ok(auth.includes("editor\\/v3\\.html"));
 for(const path of [
  "/MIDI-HUD-HISTORICO/pruebas/v6/editor/v3.html",
  "/MIDI-HUD-HISTORICO/pruebas/v6/v03.html",
  "/MIDI-HUD-HISTORICO/pruebas/v6/v03-ble-test.html"
 ]) assert.ok(worker.includes('"'+path+'"'),"Worker must allow "+path);
});

