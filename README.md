# PDF Password Remover for Node.js

A local backend library by HafzalBZ. Requires Node.js 22 or later.
The package includes the QPDF WebAssembly engine and runs it in a Node worker.

```js
import { decryptPdf } from 'pdf-password-remover-node';
import { readFile, writeFile } from 'node:fs/promises';

const unlocked = await decryptPdf(await readFile('protected.pdf'), password);
await writeFile('unlocked.pdf', unlocked, { flag: 'wx' });
```

The API accepts a Buffer or Uint8Array and returns a Buffer. Use it with
documents you are authorized to decrypt.

```sh
docker build -t pdf-password-remover-node .
docker run --rm --network none pdf-password-remover-node
```

Rebuild the bundled engine from the pinned sources in `Dockerfile.wasm`:

```sh
docker build -f Dockerfile.wasm --target artifacts --output type=local,dest=vendor .
```

See `vendor/THIRD_PARTY_NOTICES.md` for engine license information.
