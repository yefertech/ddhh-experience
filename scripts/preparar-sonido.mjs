// Paisaje original, determinista, sin muestras externas, voces ni música continua.
// PCM mono 16 kHz, una sola descarga voluntaria. Todos los eventos tienen
// envolventes suaves; los timbres naturales son aproximaciones sintetizadas.
import { mkdir, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'
import { sprites,totalMs } from '../src/experience/soundCues.mjs'

const root=fileURLToPath(new URL('../',import.meta.url))
const out=join(root,'public/assets/audio')
await mkdir(out,{recursive:true})
const rate=16000
const tau=2*Math.PI
const samples=new Float32Array(Math.ceil(totalMs*rate/1000))
let seed=0x49c1a77
function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296*2-1}
const smooth=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)}
function env(t,d,a,r){return smooth(t/a)*smooth((d-t)/r)}
function render(cue,at,d,fn){
  const [ms,len]=sprites[cue]
  if(at<0||at+d>len/1000+.00001)throw Error('Fuera del sprite: '+cue)
  const start=Math.round((ms/1000+at)*rate)
  for(let i=0;i<Math.floor(d*rate);i++)samples[start+i]+=fn(i/rate)
}
// Timbre cálido de madera/vidrio, sin clic digital ni campanas estridentes.
function note(cue,at,d,hz,amp,attack=.09){
  render(cue,at,d,t=>{
    const a=env(t,d,attack,Math.max(.10,d*.47))*Math.exp(-1.6*t/d)
    return amp*a*(Math.sin(tau*hz*t)+.13*Math.sin(tau*hz*2*t+.12)+.035*Math.sin(tau*hz*3*t))
  })
}
// Ruido filtrado en bandas, con ráfagas lentas y respiración orgánica.
function breeze(cue,at,d,amp,texture=1){
  let slow=0,mid=0,soft=0
  render(cue,at,d,t=>{
    const n=random();slow+=.018*(n-slow);mid+=.095*(n-mid);soft+=.012*(mid-soft)
    const drift=.63+.20*Math.sin(tau*.27*t+.9)+.12*Math.sin(tau*.53*t+2)
    return amp*env(t,d,Math.min(.65,d*.32),Math.min(1.25,d*.45))*drift*(slow*3.2+(mid-soft)*1.1*texture)
  })
}
// Aves estilizadas: gorjeo corto, pequeño arco de frecuencia y ataque redondo.
// No imita una especie concreta del municipio.
function bird(at,hz,d,amp){
  let phase=0
  render('territory',at,d,t=>{
    const p=t/d
    const f=hz+290*Math.sin(Math.PI*p)-110*p+45*Math.sin(tau*7*t)
    phase+=tau*f/rate
    return amp*env(t,d,.025,.075)*(.85+.15*Math.sin(tau*11*t))* (Math.sin(phase)+.10*Math.sin(phase*2))
  })
}

// Motivo compartido de tres notas: Do–Sol–Mi. La bienvenida se escucha solo
// tras la activación manual; no se fuerza sonido durante el telón inicial.
breeze('welcome',0,2.25,.095,1.5)
note('welcome',.18,1.65,261.63,.105,.26)
note('welcome',.52,1.55,392,.071,.24)
note('welcome',.94,1.7,329.63,.065,.24)

// Historia: pulsos espaciados como hitos, no metrónomo constante.
for(const [at,hz] of [[.32,196],[1.12,261.63],[1.93,293.66],[2.72,392]]){
  note('intro',at,.67,hz,.093,.07)
}
note('intro',3.28,.94,329.63,.068,.13)

// Universalidad: cinco puntos que se conectan, un acorde abierto muy suave.
for(const [at,hz] of [[.48,261.63],[.85,293.66],[1.22,329.63],[1.60,392],[2.01,440]]){
  note('universality',at,.64,hz,.075,.08)
}
note('universality',2.75,1.44,261.63,.061,.22)
note('universality',2.87,1.31,392,.051,.22)
note('universality',3.02,1.16,329.63,.052,.22)

// Gachetá: brisa y gorjeos dispersos; no bucle ni grabaciones de terceros.
breeze('territory',0,13.45,.15,.75)
breeze('territory',3.15,4.6,.075,1.2)
breeze('territory',7.9,4.8,.065,1.4)
for(const [at,hz,d,amp] of [[1.28,1460,.19,.037],[1.59,1660,.24,.036],[4.8,1330,.22,.034],[5.11,1510,.17,.032],[8.05,1610,.19,.036],[8.34,1790,.24,.031],[11.1,1430,.20,.029]])bird(at,hz,d,amp)

// Participación: respuesta musical breve, no sonido por scroll ni por hover.
note('choose',0,.39,392,.10,.055)
note('add',0,.34,440,.105,.05)
note('add',.115,.39,523.25,.071,.055)
note('remove',0,.35,293.66,.078,.055)
// Firma de cierre: resolución cálida, sin fanfarria.
note('celebrate',.03,1.07,261.63,.105,.10)
note('celebrate',.23,1.19,392,.080,.12)
note('celebrate',.48,1.55,523.25,.074,.15)
note('celebrate',.63,1.42,659.25,.041,.17)

let peak=0
for(const x of samples)peak=Math.max(peak,Math.abs(x))
if(!Number.isFinite(peak)||peak===0)throw Error('Audio vacío o inválido')
// Techo conservador. No normalizar hacia arriba; conservar silencios.
const scale=Math.min(1,.22/peak)
const wav=Buffer.alloc(44+samples.length*2)
wav.write('RIFF',0);wav.writeUInt32LE(wav.length-8,4);wav.write('WAVEfmt ',8)
wav.writeUInt32LE(16,16);wav.writeUInt16LE(1,20);wav.writeUInt16LE(1,22)
wav.writeUInt32LE(rate,24);wav.writeUInt32LE(rate*2,28);wav.writeUInt16LE(2,32);wav.writeUInt16LE(16,34)
wav.write('data',36);wav.writeUInt32LE(samples.length*2,40)
for(let i=0;i<samples.length;i++)wav.writeInt16LE(Math.round(samples[i]*scale*32767),44+i*2)
await writeFile(join(out,'ddhh-paisaje-v1.wav'),wav)
console.log('Paisaje sonoro original: '+Object.keys(sprites).length+' fragmentos, '+Math.round(wav.length/1024)+' KiB, pico '+(peak*scale).toFixed(3)+'.')
