import { cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';

const output = 'public/vendor';
mkdirSync(output, { recursive: true });

const ffmpeg = 'node_modules/@ffmpeg/core/dist/esm/ffmpeg-core';
cpSync(ffmpeg + '.js', output + '/ffmpeg-core.js');
// Pages limits each asset to 25 MiB. Serve the compressed bytes as a binary
// file and decompress in the browser, independent of HTTP Content-Encoding.
const wasm = readFileSync(ffmpeg + '.wasm');
writeFileSync(output + '/ffmpeg-core.wasm.bin', gzipSync(wasm));

cpSync('node_modules/monaco-editor/min/vs', output + '/vs', { recursive: true });
// react-pdf uses PDF.js 3, distinct from the project's top-level PDF.js 5.
cpSync(
  'node_modules/react-pdf/node_modules/pdfjs-dist/build/pdf.worker.min.js',
  output + '/pdf.worker.min.js'
);
cpSync('node_modules/tesseract.js/dist/worker.min.js', output + '/ocr-worker.js');
cpSync('node_modules/tesseract.js-core', output + '/ocr', {
  recursive: true,
  filter: (file) => file.endsWith('.wasm.js') || file.endsWith('tesseract.js-core')
});
