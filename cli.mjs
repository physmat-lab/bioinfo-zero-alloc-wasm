#!/usr/bin/env node
import { loadKernel } from './index.mjs';
const k = await loadKernel();
console.log(JSON.stringify({ ok: true, cpm: k.sc_log1p_cpm(10, 1000, 10000), moran: k.spatial_morans_i_4pt(1, 1, -1, -1, 1, 0, 1, 0), q30: k.fastq_phred_error_prob(30), csr_pct: k.bio_csr_mem_reduction_pct(1e7, 30000, 0.05) }));
