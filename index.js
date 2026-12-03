import { Worker } from 'node:worker_threads';

export async function decryptPdf(file, password) {
  if (!(file instanceof Uint8Array) || typeof password !== 'string' || password.includes('\0')) {
    throw new TypeError('Expected PDF bytes and a password without NUL characters.');
  }

  const pdfBuffer = Uint8Array.from(file).buffer;
  const worker = new Worker(new URL('./worker.js', import.meta.url), { execArgv: [] });
  let timer;
  try {
    return await new Promise((resolve, reject) => {
      timer = setTimeout(() => reject(new Error('PDF processing timed out.')), 60_000);
      worker.once('error', reject);
      worker.once('exit', () => reject(new Error('PDF worker exited before returning a result.')));
      worker.once('message', (result) => {
        if (result.ok) resolve(Buffer.from(result.pdfBuffer));
        else if (result.code === 'WRONG_PASSWORD') reject(new Error('Incorrect PDF password.'));
        else reject(new Error('Unable to decrypt the PDF.', { cause: result.code }));
      });
      worker.postMessage({ pdfBuffer, password }, [pdfBuffer]);
    });
  } finally {
    clearTimeout(timer);
    await worker.terminate();
  }
}
