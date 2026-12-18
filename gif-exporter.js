/* =========================================================
   EXPORTADOR PURO DE GIF89a ANIMADO EM JAVASCRIPT
   Permite gravar frames da simulação da Praça em .gif real
   sem depender de bibliotecas externas ou servidor.
   ========================================================= */
(() => {
  'use strict';

  /**
   * Constrói uma paleta fixa 6x7x6 (252 cores) + 4 tons de cinza/sakura
   * para mapeamento instantâneo O(1) por pixel, ideal para pixel-art.
   */
  function buildPalette() {
    const palette = new Uint8Array(256 * 3);
    let idx = 0;
    for (let r = 0; r < 6; r++) {
      for (let g = 0; g < 7; g++) {
        for (let b = 0; b < 6; b++) {
          palette[idx * 3] = Math.round((r / 5) * 255);
          palette[idx * 3 + 1] = Math.round((g / 6) * 255);
          palette[idx * 3 + 2] = Math.round((b / 5) * 255);
          idx++;
        }
      }
    }
    // 4 cores extras úteis para pele, sakura e preto puro
    const extras = [
      [18, 9, 16],
      [247, 168, 196],
      [255, 224, 236],
      [255, 255, 255]
    ];
    for (let i = 0; i < extras.length; i++) {
      palette[(252 + i) * 3] = extras[i][0];
      palette[(252 + i) * 3 + 1] = extras[i][1];
      palette[(252 + i) * 3 + 2] = extras[i][2];
    }
    return palette;
  }

  function buildLookup(palette) {
    // Tabela 32x32x32 (5 bits por canal) -> índice da paleta
    const lut = new Uint8Array(32 * 32 * 32);
    for (let r5 = 0; r5 < 32; r5++) {
      const r = (r5 << 3) | (r5 >> 2);
      for (let g5 = 0; g5 < 32; g5++) {
        const g = (g5 << 3) | (g5 >> 2);
        for (let b5 = 0; b5 < 32; b5++) {
          const b = (b5 << 3) | (b5 >> 2);
          let best = 0;
          let bestDist = Infinity;
          for (let i = 0; i < 256; i++) {
            const dr = r - palette[i * 3];
            const dg = g - palette[i * 3 + 1];
            const db = b - palette[i * 3 + 2];
            const dist = dr * dr + dg * dg + db * db;
            if (dist < bestDist) {
              bestDist = dist;
              best = i;
            }
          }
          lut[(r5 << 10) | (g5 << 5) | b5] = best;
        }
      }
    }
    return lut;
  }

  let cachedPalette = null;
  let cachedLut = null;

  function quantizeRGBA(rgba) {
    if (!cachedPalette) {
      cachedPalette = buildPalette();
      cachedLut = buildLookup(cachedPalette);
    }
    const len = rgba.length >> 2;
    const indexed = new Uint8Array(len);
    for (let i = 0, p = 0; i < len; i++, p += 4) {
      const r5 = rgba[p] >> 3;
      const g5 = rgba[p + 1] >> 3;
      const b5 = rgba[p + 2] >> 3;
      indexed[i] = cachedLut[(r5 << 10) | (g5 << 5) | b5];
    }
    return indexed;
  }

  function lzwEncode(indexedPixels, minCodeSize) {
    const clearCode = 1 << minCodeSize;
    const eoiCode = clearCode + 1;
    const out = [];
    let curByte = 0;
    let curBit = 0;

    function writeBits(code, bitLen) {
      curByte |= code << curBit;
      curBit += bitLen;
      while (curBit >= 8) {
        out.push(curByte & 0xff);
        curByte >>= 8;
        curBit -= 8;
      }
    }

    let codeSize = minCodeSize + 1;
    let nextCode = eoiCode + 1;
    let dict = new Map();

    function resetDict() {
      dict.clear();
      codeSize = minCodeSize + 1;
      nextCode = eoiCode + 1;
    }

    writeBits(clearCode, codeSize);
    if (indexedPixels.length === 0) {
      writeBits(eoiCode, codeSize);
      if (curBit > 0) out.push(curByte & 0xff);
      return out;
    }

    let prefix = indexedPixels[0];
    for (let i = 1; i < indexedPixels.length; i++) {
      const k = indexedPixels[i];
      const key = (prefix << 8) | k;
      const found = dict.get(key);
      if (found !== undefined) {
        prefix = found;
      } else {
        writeBits(prefix, codeSize);
        if (nextCode < 4096) {
          dict.set(key, nextCode++);
          if (nextCode > (1 << codeSize) && codeSize < 12) {
            codeSize++;
          }
        } else {
          writeBits(clearCode, codeSize);
          resetDict();
        }
        prefix = k;
      }
    }

    writeBits(prefix, codeSize);
    writeBits(eoiCode, codeSize);
    if (curBit > 0) out.push(curByte & 0xff);
    return out;
  }

  class GifEncoder {
    constructor(width, height, delayMs = 70) {
      this.width = width;
      this.height = height;
      this.delayCs = Math.max(2, Math.round(delayMs / 10));
      this.chunks = [];
      if (!cachedPalette) {
        cachedPalette = buildPalette();
        cachedLut = buildLookup(cachedPalette);
      }
      this.writeHeader();
    }

    pushBytes(arr) {
      for (let i = 0; i < arr.length; i++) this.chunks.push(arr[i]);
    }

    pushWord(val) {
      this.chunks.push(val & 0xff, (val >> 8) & 0xff);
    }

    writeHeader() {
      // GIF89a
      this.pushBytes([0x47, 0x49, 0x46, 0x38, 0x39, 0x61]);
      this.pushWord(this.width);
      this.pushWord(this.height);
      // Global Color Table Flag=1, ColorRes=7, Sort=0, Size=7 (256 colors)
      this.chunks.push(0xf7, 0x00, 0x00);
      this.pushBytes(cachedPalette);
      // Netscape 2.0 Application Extension (Loop infinito)
      this.pushBytes([
        0x21, 0xff, 0x0b,
        0x4e, 0x45, 0x54, 0x53, 0x43, 0x41, 0x50, 0x45, 0x32, 0x2e, 0x30,
        0x03, 0x01, 0x00, 0x00, 0x00
      ]);
    }

    addFrame(imageData) {
      // Graphic Control Extension
      this.chunks.push(0x21, 0xf9, 0x04, 0x00);
      this.pushWord(this.delayCs);
      this.chunks.push(0x00, 0x00);

      // Image Descriptor
      this.chunks.push(0x2c);
      this.pushWord(0);
      this.pushWord(0);
      this.pushWord(this.width);
      this.pushWord(this.height);
      this.chunks.push(0x00); // No local color table

      const minCodeSize = 8;
      this.chunks.push(minCodeSize);
      const indexed = quantizeRGBA(imageData.data);
      const lzw = lzwEncode(indexed, minCodeSize);

      // Sub-blocks de até 255 bytes
      for (let i = 0; i < lzw.length; i += 255) {
        const size = Math.min(255, lzw.length - i);
        this.chunks.push(size);
        for (let j = 0; j < size; j++) {
          this.chunks.push(lzw[i + j]);
        }
      }
      this.chunks.push(0x00); // Block Terminator
    }

    finishBlob() {
      this.chunks.push(0x3b); // GIF Trailer
      return new Blob([new Uint8Array(this.chunks)], { type: 'image/gif' });
    }
  }

  window.PlazaGifExporter = {
    GifEncoder
  };
})();
