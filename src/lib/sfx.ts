/**
 * Tiny synthesized UI sound effects via the Web Audio API — no audio files, no
 * network, nothing to buffer. A soft "whoosh" for the wordmark slide-ins and a
 * short mechanical "click" per typed character on the cover.
 *
 * Browser autoplay policy: audio can't sound until the user has interacted with
 * the page (or the site has a high engagement score). We lazily create the
 * context and resume it on the first gesture (see unlockAudio); any play call
 * made while the context isn't running just no-ops silently.
 */
let ctx: AudioContext | null = null

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null
  const AC =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!AC) return null
  if (!ctx) ctx = new AC()
  return ctx
}

// Real recorded page-turn sample (public/audio/page-turn.mp3). Loaded + decoded
// once into a buffer; see playPageTurn.
const PAGE_TURN_URL = `${import.meta.env.BASE_URL}audio/page-turn.mp3`
let pageTurnBuffer: AudioBuffer | null = null
let pageTurnLoading = false

function loadPageTurn(c: AudioContext): void {
  if (pageTurnBuffer || pageTurnLoading) return
  pageTurnLoading = true
  fetch(PAGE_TURN_URL)
    .then((r) => r.arrayBuffer())
    .then((ab) => c.decodeAudioData(ab))
    .then((buf) => {
      pageTurnBuffer = buf
    })
    .catch(() => {
      pageTurnLoading = false
    })
}

/** Resume the audio context from within a user gesture so later SFX can sound,
 *  and warm the page-turn sample so the first slide change has it ready. */
export function unlockAudio(): void {
  const c = getCtx()
  if (!c) return
  if (c.state === 'suspended') c.resume().catch(() => {})
  loadPageTurn(c)
}

function noiseBuffer(c: AudioContext, dur: number, decay: boolean): AudioBuffer {
  const len = Math.max(1, Math.floor(c.sampleRate * dur))
  const buf = c.createBuffer(1, len, c.sampleRate)
  const data = buf.getChannelData(0)
  for (let i = 0; i < len; i++) {
    const env = decay ? 1 - i / len : 1
    data[i] = (Math.random() * 2 - 1) * env
  }
  return buf
}

/** Airy whoosh for a word sliding into place. */
export function playWhoosh(): void {
  const c = getCtx()
  if (!c || c.state !== 'running') return
  const now = c.currentTime
  const dur = 0.55
  const src = c.createBufferSource()
  src.buffer = noiseBuffer(c, dur, false)
  const filter = c.createBiquadFilter()
  filter.type = 'bandpass'
  filter.Q.value = 0.7
  filter.frequency.setValueAtTime(280, now)
  filter.frequency.exponentialRampToValueAtTime(1800, now + dur * 0.45)
  filter.frequency.exponentialRampToValueAtTime(360, now + dur)
  const gain = c.createGain()
  gain.gain.setValueAtTime(0.0001, now)
  gain.gain.exponentialRampToValueAtTime(0.13, now + 0.09)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + dur)
  src.connect(filter).connect(gain).connect(c.destination)
  src.start(now)
  src.stop(now + dur)
}

/**
 * Typewriter key strike for one character: a sharp key-click transient PLUS a
 * low woody "thock" (the typebar hitting the platen), with per-hit pitch/level
 * jitter. A space gets a duller, lower, softer "thunk" (the spacebar).
 */
export function playType(char = 'x'): void {
  const c = getCtx()
  if (!c || c.state !== 'running') return
  const now = c.currentTime
  const isSpace = char === ' '

  // 1) sharp key-click transient (very short filtered noise)
  const nDur = isSpace ? 0.014 : 0.02
  const noise = c.createBufferSource()
  noise.buffer = noiseBuffer(c, nDur, true)
  const hp = c.createBiquadFilter()
  hp.type = 'highpass'
  hp.frequency.value = isSpace ? 700 : 2100
  const nGain = c.createGain()
  nGain.gain.setValueAtTime((isSpace ? 0.045 : 0.085) + Math.random() * 0.02, now)
  nGain.gain.exponentialRampToValueAtTime(0.0001, now + nDur)
  noise.connect(hp).connect(nGain).connect(c.destination)
  noise.start(now)
  noise.stop(now + nDur)

  // 2) woody "thock" body — a low triangle with a fast pitch drop and decay
  const osc = c.createOscillator()
  osc.type = 'triangle'
  const base = isSpace ? 115 : 190
  const f = base + (Math.random() * 2 - 1) * (isSpace ? 12 : 35) // pitch jitter
  osc.frequency.setValueAtTime(f * 1.7, now)
  osc.frequency.exponentialRampToValueAtTime(f, now + 0.03)
  const oGain = c.createGain()
  const body = (isSpace ? 0.05 : 0.085) + Math.random() * 0.02
  oGain.gain.setValueAtTime(0.0001, now)
  oGain.gain.exponentialRampToValueAtTime(body, now + 0.004)
  oGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.06)
  osc.connect(oGain).connect(c.destination)
  osc.start(now)
  osc.stop(now + 0.07)
}

/**
 * Page turn — plays a REAL recorded page-turn sample
 * (public/audio/page-turn.mp3 — CC-BY, Mark DiAngelo / SoundBible). Decoded once
 * via the shared audio context; each call fires a fresh buffer source so rapid
 * slide changes overlap cleanly. No-ops silently until the context is unlocked
 * (cover gate) and the sample has decoded.
 */
export function playPageTurn(): void {
  const c = getCtx()
  if (!c || c.state !== 'running') return
  if (!pageTurnBuffer) {
    loadPageTurn(c) // not decoded yet — it'll be ready for the next turn
    return
  }
  const src = c.createBufferSource()
  src.buffer = pageTurnBuffer
  const gain = c.createGain()
  gain.gain.value = 0.6
  src.connect(gain).connect(c.destination)
  src.start()
}

/** Carriage-return bell — the "ding" at the end of a typed line. */
export function playDing(): void {
  const c = getCtx()
  if (!c || c.state !== 'running') return
  const now = c.currentTime
  // two partials for a small bell-like timbre
  const partials: [number, number, number][] = [
    [1840, 0.11, 0.55],
    [2760, 0.05, 0.4],
  ]
  for (const [freq, peak, tail] of partials) {
    const osc = c.createOscillator()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(freq, now)
    const g = c.createGain()
    g.gain.setValueAtTime(0.0001, now)
    g.gain.exponentialRampToValueAtTime(peak, now + 0.005)
    g.gain.exponentialRampToValueAtTime(0.0001, now + tail)
    osc.connect(g).connect(c.destination)
    osc.start(now)
    osc.stop(now + tail + 0.05)
  }
}

/* ── Ambient music ─────────────────────────────────────────────────────────
 * A cosy, warm bed for the gallery slideshow: a soft sustained pad UNDER a
 * gentle music-box arpeggio that traces a comforting progression
 * (Cmaj7 → Am7 → Fmaj7 → G). Fully synthesized — no audio file, no licensing,
 * nothing to buffer — at a very light volume with a smooth fade in/out. To use a
 * licensed loop instead, swap start/stopAmbient for a buffer source. */
type Ambient = {
  master: GainNode
  filter: BiquadFilterNode
  pad: { osc: OscillatorNode; osc2: OscillatorNode }[]
  chordTimer: number
  arpTimer: number
}
let ambient: Ambient | null = null
let chordIdx = 0
let arpIdx = 0

// Each step: 4 pad voices (low/mid, Hz) + 4 arp notes (high, the melody).
const PROG = [
  { pad: [130.81, 164.81, 196.0, 246.94], arp: [523.25, 659.25, 783.99, 987.77] }, // Cmaj7
  { pad: [110.0, 130.81, 164.81, 196.0], arp: [523.25, 659.25, 880.0, 783.99] }, //  Am7
  { pad: [87.31, 110.0, 130.81, 164.81], arp: [523.25, 698.46, 880.0, 659.25] }, //  Fmaj7
  { pad: [98.0, 123.47, 146.83, 164.81], arp: [587.33, 783.99, 987.77, 659.25] }, //  G
]

/** Start the gallery ambient music (idempotent). Call from a user gesture. */
export function startAmbient(): void {
  const c = getCtx()
  if (!c || ambient) return
  if (c.state === 'suspended') c.resume().catch(() => {})
  const now = c.currentTime
  chordIdx = 0
  arpIdx = 0

  const master = c.createGain()
  master.gain.setValueAtTime(0.0001, now)
  master.gain.linearRampToValueAtTime(0.06, now + 2.6) // very light volume

  const filter = c.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.value = 1700
  filter.Q.value = 0.2
  filter.connect(master)
  master.connect(c.destination)

  // soft sustained pad
  const padBus = c.createGain()
  padBus.gain.value = 0.42
  padBus.connect(filter)
  const pad = PROG[0].pad.map((f) => {
    const osc = c.createOscillator()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(f, now)
    const osc2 = c.createOscillator()
    osc2.type = 'triangle'
    osc2.frequency.setValueAtTime(f, now)
    osc2.detune.setValueAtTime(6, now)
    const g = c.createGain()
    g.gain.value = 0.12
    osc.connect(g)
    osc2.connect(g)
    g.connect(padBus)
    osc.start(now)
    osc2.start(now)
    return { osc, osc2 }
  })

  // chord changes — ramp the pad voices to the next voicing
  const chordTimer = window.setInterval(() => {
    if (!ambient) return
    chordIdx = (chordIdx + 1) % PROG.length
    const ch = PROG[chordIdx].pad
    const t = c.currentTime
    ambient.pad.forEach((v, i) => {
      v.osc.frequency.exponentialRampToValueAtTime(ch[i], t + 2.5)
      v.osc2.frequency.exponentialRampToValueAtTime(ch[i], t + 2.5)
    })
  }, 8000)

  // gentle plucked arpeggio — the "music-box" melody over the pad
  const arpTimer = window.setInterval(() => {
    if (!ambient) return
    const t = c.currentTime
    const notes = PROG[chordIdx].arp
    const f = notes[arpIdx % notes.length]
    arpIdx += 1
    const osc = c.createOscillator()
    osc.type = 'triangle'
    osc.frequency.setValueAtTime(f, t)
    const g = c.createGain()
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(0.05, t + 0.04) // soft attack
    g.gain.exponentialRampToValueAtTime(0.0001, t + 1.5) // slow decay
    osc.connect(g)
    g.connect(filter)
    osc.start(t)
    osc.stop(t + 1.6)
  }, 1350)

  ambient = { master, filter, pad, chordTimer, arpTimer }
}

/** Fade out + tear down the ambient music. */
export function stopAmbient(): void {
  const c = getCtx()
  if (!c || !ambient) return
  const a = ambient
  ambient = null
  window.clearInterval(a.chordTimer)
  window.clearInterval(a.arpTimer)
  const now = c.currentTime
  a.master.gain.cancelScheduledValues(now)
  a.master.gain.setTargetAtTime(0.0001, now, 0.35) // smooth fade from current level
  const stopAt = now + 1.5
  a.pad.forEach((v) => {
    v.osc.stop(stopAt)
    v.osc2.stop(stopAt)
  })
}
