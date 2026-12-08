import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';

export const createCsrfToken = () => {
  const nonce = randomBytes(32).toString('hex');
  const signature = createHmac('sha256', process.env.JWT_SECRET)
    .update(`pft-csrf:${nonce}`)
    .digest('hex');
  return `${nonce}.${signature}`;
};

export const isValidCsrfToken = (value) => {
  if (typeof value !== 'string') return false;
  const [nonce, signature, extra] = value.split('.');
  if (extra !== undefined || !/^[a-f0-9]{64}$/i.test(nonce || '') || !/^[a-f0-9]{64}$/i.test(signature || '')) {
    return false;
  }

  const expected = Buffer.from(createHmac('sha256', process.env.JWT_SECRET)
    .update(`pft-csrf:${nonce}`)
    .digest('hex'), 'hex');
  const received = Buffer.from(signature, 'hex');
  return expected.length === received.length && timingSafeEqual(expected, received);
};
