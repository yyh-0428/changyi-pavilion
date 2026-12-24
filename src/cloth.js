export const CLOTH_HEIGHT = 2.59;
export const CLOTH_TIE_Y = -.29;
const motion = { frequency: 2, rate: .72, drift: .44, amplitude: .08, secondary: .035 };

// CPU ties, exported vertices and the web shader share the same motion constants.
export function clothWave(y, time, phase) {
  const weight = (CLOTH_HEIGHT / 2 - y) / CLOTH_HEIGHT;
  const angle = y * motion.frequency + time * motion.rate + phase;
  const wave = Math.sin(angle) * motion.amplitude + Math.sin(time * motion.drift + phase) * motion.secondary;
  return { offset: wave * weight, slope: Math.cos(angle) * motion.frequency * motion.amplitude * weight - wave / CLOTH_HEIGHT };
}

export function clothProfile(x,y,side=1,seed=0) {
  const delta=y-CLOTH_TIE_Y,spread=1-Math.exp(-((delta/.475)**2));
  const f=32*x+.32*Math.sin(8*x+seed*.76)+.47*Math.sin(2.3*y+side*7*x)*spread;
  const pleat=Math.sin(f)*(.054+.009*Math.cos(12*x+seed))+.009*Math.sin(2*f+.28);
  const bias=.041*Math.sin(2.08*delta)*spread*side;
  return {x:x*(.20+.74*spread)+bias,
    z:Math.sin(y*1.2)*.06+pleat*spread+Math.sin(x*32)*.011*(1-spread)};
}

const glsl = value => Number.isInteger(value) ? `${value}.0` : String(value);
export const clothShader = `uniform float uClothTime;
  attribute float clothPhase;
  vec2 clothWave(float y) {
    float weight = (${glsl(CLOTH_HEIGHT / 2)} - y) / ${glsl(CLOTH_HEIGHT)};
    float phase = y * ${glsl(motion.frequency)} + uClothTime * ${glsl(motion.rate)} + clothPhase;
    float wave = sin(phase) * ${glsl(motion.amplitude)} + sin(uClothTime * ${glsl(motion.drift)} + clothPhase) * ${glsl(motion.secondary)};
    return vec2(wave * weight, cos(phase) * ${glsl(motion.frequency * motion.amplitude)} * weight - wave / ${glsl(CLOTH_HEIGHT)});
  }\n`;
