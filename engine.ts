export function pack(bits: Uint8Array, w: number) {
  const stride = Math.ceil(w / 8),
    bytes = new Uint8Array((stride * bits.length) / w);
  bits.forEach((bit, i) => {
    const x = i % w;
    bytes[Math.floor(i / w) * stride + (x >> 3)] |= bit << (7 - (x % 8));
  });
  return bytes;
}
export function mono(rgba: Uint8ClampedArray, t: number, invert: boolean) {
  return Uint8Array.from({ length: rgba.length / 4 }, (_, i) => {
    const j = i * 4;
    return Number(
      rgba[j] * 299 + rgba[j + 1] * 587 + rgba[j + 2] * 114 >= t * 1000 !==
        invert,
    );
  });
}
