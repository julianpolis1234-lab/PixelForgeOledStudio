export function pack(bits: Uint8Array, w: number) {
  const stride = Math.ceil(w / 8),
    bytes = new Uint8Array((stride * bits.length) / w);
  bits.forEach((bit, i) => {
    const x = i % w;
    bytes[Math.floor(i / w) * stride + (x >> 3)] |= bit << (7 - (x % 8));
  });
  return bytes;
}
export function mono(rgba: Uint8ClampedArray, t: number, inver