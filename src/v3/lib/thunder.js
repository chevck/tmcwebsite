// Synthesized thunder. No audio file needed, opt-in only (see
// LightningFlash) since autoplaying sound is not okay and browsers won't
// permit it without a user gesture anyway.
//
// Three failure modes to avoid. A single fast-attack noise burst reads as
// a gunshot (too sharp, too clean). One smooth, continuously-descending
// lowpass sweep with a single gain arc reads as a "whoosh" instead,
// because that's literally the standard synthesis recipe for a wind
// effect. And scheduling a separate bandpassed "crack" burst ahead of the
// rumble reads as a whip-crack / flogging sound preceding the thunder,
// not part of it — bandpass filtering strips out the low end, so that
// burst has no weight under it and sits apart as its own distinct hit.
//
// Real thunder is one continuous event: a quick (not instant), broadband
// onset — bass present the whole time, not just brightness — that rolls
// straight into an irregular, fluttering rumble, because the sound is
// bouncing off clouds and terrain on its way to you. This builds several
// staggered rumble rolls (the first with a punchier, brighter onset than
// the rest so it still reads as a strike) each with a wobbling filter and
// a jagged stepped gain envelope, plus a low sine rumble for weight.
export function playThunder(audioContext, { intensity = 0.5 } = {}) {
  if (!audioContext) return

  const now = audioContext.currentTime
  const master = audioContext.createGain()
  master.gain.value = 0.9
  master.connect(audioContext.destination)

  const rollCount = 2 + Math.floor(Math.random() * 2)
  for (let i = 0; i < rollCount; i++) {
    const startTime = now + i * (0.3 + Math.random() * 0.4)
    const duration = 2.6 + intensity * 1.6 + Math.random() * 0.8
    createRumbleRoll(audioContext, master, startTime, duration, intensity, i === 0)
  }

  createSubRumble(audioContext, master, now, 3.4 + intensity * 1.6)
}

function createRumbleRoll(ctx, destination, startTime, duration, intensity, isLeadStrike = false) {
  const bufferSize = Math.floor(ctx.sampleRate * duration)
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1
  }

  const noise = ctx.createBufferSource()
  noise.buffer = buffer

  const filter = ctx.createBiquadFilter()
  filter.type = 'lowpass'
  filter.Q.value = 0.6
  // The lead roll opens brighter and sweeps down faster — a broadband
  // strike, not a narrow band — so it reads as the crack of the thunder
  // rather than a separate sound ahead of it.
  const startFreq = isLeadStrike ? 1000 + Math.random() * 300 : 380 + Math.random() * 220
  filter.frequency.setValueAtTime(startFreq, startTime)
  const sweepPoint = isLeadStrike ? duration * 0.35 : duration * 0.9
  filter.frequency.exponentialRampToValueAtTime(60 + Math.random() * 30, startTime + sweepPoint)

  // An LFO on the cutoff makes the roll flutter instead of sweeping in one
  // clean line — this is what breaks up the "whoosh" read.
  const wobble = ctx.createOscillator()
  wobble.type = 'sine'
  wobble.frequency.value = 0.6 + Math.random() * 1.4
  const wobbleGain = ctx.createGain()
  wobbleGain.gain.value = 60 + Math.random() * 60
  wobble.connect(wobbleGain)
  wobbleGain.connect(filter.frequency)

  const gain = ctx.createGain()
  const basePeak = (0.22 + intensity * 0.2) / 2
  const peak = isLeadStrike ? basePeak * 1.5 : basePeak
  const attack = isLeadStrike ? 0.05 + Math.random() * 0.03 : 0.12 + Math.random() * 0.15
  gain.gain.setValueAtTime(0.0001, startTime)
  gain.gain.exponentialRampToValueAtTime(peak, startTime + attack)

  // Jagged, irregular decay — several random steps rather than one smooth
  // curve, so the tail flickers instead of fading evenly.
  let t = startTime + 0.35
  let level = peak
  const tailEnd = startTime + duration - 0.1
  while (t < tailEnd - 0.15) {
    t += 0.25 + Math.random() * 0.35
    level *= 0.55 + Math.random() * 0.3
    gain.gain.exponentialRampToValueAtTime(Math.max(level, 0.0001), Math.min(t, tailEnd))
  }
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration)

  noise.connect(filter)
  filter.connect(gain)
  gain.connect(destination)

  noise.start(startTime)
  noise.stop(startTime + duration)
  wobble.start(startTime)
  wobble.stop(startTime + duration)
}

function createSubRumble(ctx, destination, startTime, duration) {
  const osc = ctx.createOscillator()
  osc.type = 'sine'
  osc.frequency.setValueAtTime(55, startTime)
  osc.frequency.exponentialRampToValueAtTime(34, startTime + duration)

  const gain = ctx.createGain()
  gain.gain.setValueAtTime(0.0001, startTime)
  gain.gain.exponentialRampToValueAtTime(0.16, startTime + 0.4)
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration)

  osc.connect(gain)
  gain.connect(destination)

  osc.start(startTime)
  osc.stop(startTime + duration)
}
