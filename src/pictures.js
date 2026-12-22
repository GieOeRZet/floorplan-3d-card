// Prywatne obrazy: jawny JSON albo ten sam JSON zaszyfrowany XChaCha20-Poly1305 (nonce + szyfrogram).
// Czysty JS, bo WebCrypto nie działa pod adresem http:// w sieci domowej.
import { xchacha20poly1305 } from '@noble/ciphers/chacha.js';

const NONCE = 24;
const keyBytes = hex => {
  if (!/^[0-9a-f]{64}$/i.test(hex)) throw new Error('pictures_key: 64 znaki szesnastkowe');
  return Uint8Array.from(hex.match(/../g), h => parseInt(h, 16));
};

export function sealPictures(data, key, nonce) {
  const sealed = xchacha20poly1305(keyBytes(key), nonce).encrypt(new Uint8Array(data));
  const out = new Uint8Array(NONCE + sealed.length);
  out.set(nonce); out.set(sealed, NONCE);
  return out;
}

export function openPictures(data, key) {
  const bytes = new Uint8Array(data);
  const plain = key ? xchacha20poly1305(keyBytes(key), bytes.subarray(0, NONCE)).decrypt(bytes.subarray(NONCE)) : bytes;
  return JSON.parse(new TextDecoder().decode(plain));
}
