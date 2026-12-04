# PDF Password Remover for Node.js

**[Try the live browser demo](https://hafzalbz.github.io/pdf-password-remover/)**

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

## PDF Password Remover in other languages

| Language | Source | Package |
| --- | --- | --- |
| JavaScript (browser) | [GitHub](https://github.com/HafzalBZ/pdf-password-remover) | [npm](https://www.npmjs.com/package/pdf-password-remover) |
| Node.js | [GitHub](https://github.com/HafzalBZ/pdf-password-remover-node) | [npm](https://www.npmjs.com/package/pdf-password-remover-node) |
| Python | [GitHub](https://github.com/HafzalBZ/pdf-password-remover-python) | [PyPI](https://pypi.org/project/hafzalbz-pdf-password-remover/) |
| Rust | [GitHub](https://github.com/HafzalBZ/pdf-password-remover-rust) | [crates.io](https://crates.io/crates/pdf-password-remover) |
| Go | [GitHub](https://github.com/HafzalBZ/pdf-password-remover-go) | [pkg.go.dev](https://pkg.go.dev/github.com/HafzalBZ/pdf-password-remover-go) |
| C# | [GitHub](https://github.com/HafzalBZ/pdf-password-remover-csharp) | [NuGet](https://www.nuget.org/packages/HafzalBZ.PdfPasswordRemover) |
| Java | [GitHub](https://github.com/HafzalBZ/pdf-password-remover-java) | Maven Central publication pending |
| Swift | [GitHub](https://github.com/HafzalBZ/pdf-password-remover-swift) | [Swift Package Manager (v0.1.0)](https://github.com/HafzalBZ/pdf-password-remover-swift/tree/v0.1.0) |
| Kotlin | [GitHub](https://github.com/HafzalBZ/pdf-password-remover-kotlin) | Maven Central publication pending |
| PHP | [GitHub](https://github.com/HafzalBZ/pdf-password-remover-php) | [Packagist](https://packagist.org/packages/hafzalbz/pdf-password-remover) |
| Ruby | [GitHub](https://github.com/HafzalBZ/pdf-password-remover-ruby) | [RubyGems](https://rubygems.org/gems/pdf-password-remover) |
| Dart | [GitHub](https://github.com/HafzalBZ/pdf-password-remover-dart) | [pub.dev](https://pub.dev/packages/pdf_password_remover) |
