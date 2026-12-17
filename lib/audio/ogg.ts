/**
 * OGG (Opus) encoding using the browser's built-in WebCodecs AudioEncoder,
 * plus a minimal Ogg container muxer (RFC 3533 / RFC 7845).
 * Supported in current Chrome, Edge and Firefox; Safari support varies.
 */

const OPUS_RATE = 48000;

export async function canEncodeOgg(channels = 2): Promise<boolean> {
  if (typeof AudioEncoder === "undefined") return false;
  try {
    const r = await AudioEncoder.isConfigSupported({ codec: "opus", sampleRate: OPUS_RATE, numberOfChannels: channels, bitrate: 128000 });
    return !!r.supported;
  } catch {
    return false;
  }
}

async function resampleTo48k(channels: Float32Array[], inRate: number): Promise<Float32Array[]> {
  if (inRate === OPUS_RATE) return channels;
  const length = Math.ceil((channels[0].length * OPUS_RATE) / inRate);
  const ctx = new OfflineAudioContext(channels.length, length, OPUS_RATE);
  const src = ctx.createBuffer(channels.length, channels[0].length, inRate);
  channels.forEach((data, c) => src.copyToChannel(data as Float32Array<ArrayBuffer>, c));
  const node = ctx.createBufferSource();
  node.buffer = src;
  node.connect(ctx.destination);
  node.start();
  const rendered = await ctx.startRendering();
  return Array.from({ length: rendered.numberOfChannels }, (_, c) => rendered.getChannelData(c));
}

/* ---------- Ogg muxer ---------- */

const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let r = i << 24;
    for (let j = 0; j < 8; j++) r = r & 0x80000000 ? (r << 1) ^ 0x04c11db7 : r << 1;
    t[i] = r >>> 0;
  }
  return t;
})();

function crc32(data: Uint8Array) {
  let crc = 0;
  for (let i = 0; i < data.length; i++) crc = ((crc << 8) ^ CRC_TABLE[((crc >>> 24) ^ data[i]) & 0xff]) >>> 0;
  return crc >>> 0;
}

function lacing(len: number): number[] {
  const out: number[] = [];
  while (len >= 255) {
    out.push(255);
    len -= 255;
  }
  out.push(len);
  return out;
}

function oggPage(packets: Uint8Array[], granule: number, serial: number, seq: number, flags: number): Uint8Array {
  const segments = packets.flatMap((p) => lacing(p.length));
  const bodyLen = packets.reduce((a, p) => a + p.length, 0);
  const page = new Uint8Array(27 + segments.length + bodyLen);
  const view = new DataView(page.buffer);
  page.set([0x4f, 0x67, 0x67, 0x53]); // "OggS"
  page[4] = 0; // version
  page[5] = flags;
  view.setUint32(6, granule % 0x100000000, true);
  view.setUint32(10, Math.floor(granule / 0x100000000), true);
  view.setUint32(14, serial, true);
  view.setUint32(18, seq, true);
  view.setUint32(22, 0, true); // CRC placeholder
  page[26] = segments.length;
  page.set(segments, 27);
  let offset = 27 + segments.length;
  for (const p of packets) {
    page.set(p, offset);
    offset += p.length;
  }
  view.setUint32(22, crc32(page), true);
  return page;
}

function opusHead(channels: number, preSkip: number, inputRate: number) {
  const b = new Uint8Array(19);
  const v = new DataView(b.buffer);
  b.set(new TextEncoder().encode("OpusHead"));
  b[8] = 1; // version
  b[9] = channels;
  v.setUint16(10, preSkip, true);
  v.setUint32(12, inputRate, true);
  v.setInt16(16, 0, true); // output gain
  b[18] = 0; // channel mapping family
  return b;
}

function opusTags() {
  const vendor = new TextEncoder().encode("YouTube to MP3 (WebCodecs)");
  const b = new Uint8Array(8 + 4 + vendor.length + 4);
  const v = new DataView(b.buffer);
  b.set(new TextEncoder().encode("OpusTags"));
  v.setUint32(8, vendor.length, true);
  b.set(vendor, 12);
  v.setUint32(12 + vendor.length, 0, true); // no user comments
  return b;
}

/* ---------- Encoder ---------- */

export async function encodeOggOpus(
  input: Float32Array[],
  inputRate: number,
  bitrateKbps: number,
  onProgress: (value: number) => void,
  signal?: AbortSignal,
): Promise<Blob> {
  const channels = input.slice(0, 2);
  if (!(await canEncodeOgg(channels.length))) {
    throw new Error("Your browser can’t encode OGG audio. Please use the latest Chrome, Edge or Firefox, or choose MP3/WAV.");
  }
  const pcm = await resampleTo48k(channels, inputRate);
  const total = pcm[0].length;
  const nch = pcm.length;

  const packets: { data: Uint8Array; samples: number }[] = [];
  let preSkip = 312; // libopus default look-ahead at 48 kHz
  let failure: Error | null = null;

  const encoder = new AudioEncoder({
    output: (chunk, meta) => {
      const data = new Uint8Array(chunk.byteLength);
      chunk.copyTo(data);
      const samples = chunk.duration ? Math.round((chunk.duration * OPUS_RATE) / 1e6) : 960;
      packets.push({ data, samples });
      const desc = meta?.decoderConfig?.description;
      if (desc) {
        const bytes = ArrayBuffer.isView(desc)
          ? new Uint8Array(desc.buffer, desc.byteOffset, desc.byteLength)
          : new Uint8Array(desc as ArrayBuffer);
        if (bytes.length >= 12 && new TextDecoder().decode(bytes.subarray(0, 8)) === "OpusHead") {
          preSkip = bytes[10] | (bytes[11] << 8);
        }
      }
    },
    error: (e) => {
      failure = e instanceof Error ? e : new Error(String(e));
    },
  });
  encoder.configure({ codec: "opus", sampleRate: OPUS_RATE, numberOfChannels: nch, bitrate: bitrateKbps * 1000 });

  const block = OPUS_RATE; // feed 1 second at a time
  try {
    for (let i = 0; i < total; i += block) {
      if (signal?.aborted) throw new DOMException("Conversion cancelled.", "AbortError");
      if (failure) throw failure;
      const n = Math.min(block, total - i);
      const planar = new Float32Array(n * nch);
      for (let c = 0; c < nch; c++) planar.set(pcm[c].subarray(i, i + n), c * n);
      const frame = new AudioData({
        format: "f32-planar",
        sampleRate: OPUS_RATE,
        numberOfFrames: n,
        numberOfChannels: nch,
        timestamp: Math.round((i / OPUS_RATE) * 1e6),
        data: planar,
      });
      encoder.encode(frame);
      frame.close();
      onProgress((i + n) / total * 0.98);
      if (encoder.encodeQueueSize > 4) await new Promise((r) => setTimeout(r, 0));
    }
    await encoder.flush();
  } finally {
    if (encoder.state !== "closed") encoder.close();
  }
  if (failure) throw failure;

  // Mux into Ogg pages (~1 second of audio per page).
  const serial = (Math.random() * 0xffffffff) >>> 0;
  const pages: Uint8Array[] = [oggPage([opusHead(nch, preSkip, inputRate)], 0, serial, 0, 0x02), oggPage([opusTags()], 0, serial, 1, 0)];
  let seq = 2;
  let granule = preSkip;
  const finalGranule = preSkip + total;
  let group: Uint8Array[] = [];
  let groupSegments = 0;
  packets.forEach((p, idx) => {
    const segs = lacing(p.data.length).length;
    if (groupSegments + segs > 255 || group.length >= 50) {
      pages.push(oggPage(group, Math.min(granule, finalGranule), serial, seq++, 0));
      group = [];
      groupSegments = 0;
    }
    group.push(p.data);
    groupSegments += segs;
    granule += p.samples;
    if (idx === packets.length - 1) pages.push(oggPage(group, finalGranule, serial, seq++, 0x04));
  });
  onProgress(1);
  return new Blob(pages as BlobPart[], { type: "audio/ogg" });
}
