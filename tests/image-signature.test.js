import test from 'node:test';
import assert from 'node:assert/strict';
import { matchesImageSignature } from '../backend/utils/image-signature.js';

test('image signature validator accepts each supported image header', () => {
  assert.equal(matchesImageSignature(Buffer.from([0xff, 0xd8, 0xff, 0x00]), 'image/jpeg'), true);
  assert.equal(matchesImageSignature(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), 'image/png'), true);
  assert.equal(matchesImageSignature(Buffer.from('GIF89a-content'), 'image/gif'), true);
  assert.equal(matchesImageSignature(Buffer.from('RIFF1234WEBPcontent'), 'image/webp'), true);
});

test('image signature validator rejects spoofed MIME and unsupported formats', () => {
  const pdf = Buffer.from('%PDF-1.7 fake image');
  assert.equal(matchesImageSignature(pdf, 'image/jpeg'), false);
  assert.equal(matchesImageSignature(pdf, 'application/pdf'), false);
  assert.equal(matchesImageSignature(Buffer.from('GIF89a'), 'image/png'), false);
  assert.equal(matchesImageSignature(null, 'image/jpeg'), false);
});
