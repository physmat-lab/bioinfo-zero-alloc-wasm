import assert from 'node:assert/strict';
import fs from 'node:fs';
import { loadKernel } from './index.mjs';
const mod = new WebAssembly.Module(fs.readFileSync(new URL('./bioinfo_zero_alloc_wasm.wasm', import.meta.url)));
assert.equal(WebAssembly.Module.imports(mod).length, 0, '0 imports');
const k = await loadKernel();
assert.ok(Math.abs(k.fastq_phred_error_prob(30) - 0.001) < 1e-12); assert.ok(Math.abs(k.spatial_morans_i_4pt(1, -1, 1, -1, 1, 1, 1, 1) + 1.0) < 1e-12); assert.ok(k.bio_csr_mem_reduction_pct(1e7, 30000, 0.05) > 95);
console.log('PASS: bioinfo_zero_alloc_wasm 0-import WASM32 verified');
