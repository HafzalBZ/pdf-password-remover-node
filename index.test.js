import assert from 'node:assert/strict';
import test from 'node:test';
import { decryptPdf } from './index.js';

// Synthetic AES-256 PDF with a blank page.
const fixture = Buffer.from('JVBERi0xLjcKJb/3ov4KMSAwIG9iago8PCAvRXh0ZW5zaW9ucyA8PCAvQURCRSA8PCAvQmFzZVZlcnNpb24gLzEuNyAvRXh0ZW5zaW9uTGV2ZWwgOCA+PiA+PiAvUGFnZXMgMiAwIFIgL1R5cGUgL0NhdGFsb2cgPj4KZW5kb2JqCjIgMCBvYmoKPDwgL0NvdW50IDEgL0tpZHMgWyAzIDAgUiBdIC9UeXBlIC9QYWdlcyA+PgplbmRvYmoKMyAwIG9iago8PCAvQ29udGVudHMgNCAwIFIgL01lZGlhQm94IFsgMCAwIDYxMiA3OTIgXSAvUGFyZW50IDIgMCBSIC9SZXNvdXJjZXMgPDwgPj4gL1R5cGUgL1BhZ2UgPj4KZW5kb2JqCjQgMCBvYmoKPDwgL0xlbmd0aCAzMiAvRmlsdGVyIC9GbGF0ZURlY29kZSA+PgpzdHJlYW0Khyinsubep/SDUT4eVDi9hhdu5zB1/5FbCxVGsCvMSJoKZW5kc3RyZWFtCmVuZG9iago1IDAgb2JqCjw8IC9DRiA8PCAvU3RkQ0YgPDwgL0F1dGhFdmVudCAvRG9jT3BlbiAvQ0ZNIC9BRVNWMyAvTGVuZ3RoIDMyID4+ID4+IC9GaWx0ZXIgL1N0YW5kYXJkIC9MZW5ndGggMjU2IC9PIDxkZmVlNDhhNTZlMGMxNjBjNWQ4ZDkxZmVhYzYyYWExNGVjYTU5OWE3MDcwYWIzMzgyZmYyYzJjZGY2NDY3ZTg2YjEzNTExODlmOGRkNjgyYzgyNmI3MGUxNDk5NGI4NDE+IC9PRSA8Y2JiNTI2YTkwMjBjNzc4ZDIyNjI2MDU5ZGFiYzE3MjFiMTlkYTY4Y2NiMzUzMjZlODdmNjVhMzM0NjE3NGVhNT4gL1AgLTEwMjggL1Blcm1zIDw2MjdlOTkyYTFhMmU4NDc3ZDU0OGY2YjkwMDUyZjdiND4gL1IgNiAvU3RtRiAvU3RkQ0YgL1N0ckYgL1N0ZENGIC9VIDw5NzRiY2Y5MmE2MDMzZjhiZGZkZTY2YjY4NTQ2MWI2MTQzODhlNzQ0NmIxM2U4OTMwZjJiZWI5NGU0ZjJiYWVhNzFkMjVhNzRlODdhYjgwNjkzMTc0MzY0OTA0MWU4MWQ+IC9VRSA8ZTRiMDkxOTQwYWZlOGUwNGVkYmMyODA5NDE0MGNjMGJjMGJjMjUwZmNmZTc1Nzk4ZmEyYWY3YTVlYWE3OTU0Mz4gL1YgNSA+PgplbmRvYmoKeHJlZgowIDYKMDAwMDAwMDAwMCA2NTUzNSBmIAowMDAwMDAwMDE1IDAwMDAwIG4gCjAwMDAwMDAxMzAgMDAwMDAgbiAKMDAwMDAwMDE4OSAwMDAwMCBuIAowMDAwMDAwMjk1IDAwMDAwIG4gCjAwMDAwMDAzOTggMDAwMDAgbiAKdHJhaWxlciA8PCAvUm9vdCAxIDAgUiAvU2l6ZSA2IC9JRCBbPGJkZTc0MzQ3NTc1NzFiZWU4MTg1YWI4ZGQzN2M1Mzc2PjxiZGU3NDM0NzU3NTcxYmVlODE4NWFiOGRkMzdjNTM3Nj5dIC9FbmNyeXB0IDUgMCBSID4+CnN0YXJ0eHJlZgo5NDgKJSVFT0YK', 'base64');

test('unlocks a PDF and preserves the original input', async () => {
  const original = Buffer.from(fixture);
  const output = await decryptPdf(fixture, 'test-secret');
  assert.match(output.toString('latin1'), /^%PDF-/);
  assert.doesNotMatch(output.toString('latin1'), /\/Encrypt\s/);
  assert.deepEqual(fixture, original);
  await decryptPdf(output, '');
});

test('rejects incorrect passwords', async () => {
  await assert.rejects(decryptPdf(fixture, 'wrong'), /Incorrect PDF password/);
});

test('rejects invalid PDFs', async () => {
  await assert.rejects(decryptPdf(Buffer.from('invalid'), ''), /Unable to decrypt/);
});
