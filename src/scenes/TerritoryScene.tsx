import type { CSSProperties, RefObject } from 'react'
import './TerritoryScene.css'

const at = (ms: number): CSSProperties => ({ '--territory-delay': ms + 'ms' } as CSSProperties)
const fragment = (ms:number, x:number,y:number, turn:number):CSSProperties => ({ ...at(ms), '--scatter-x':x+'px','--scatter-y':y+'px','--scatter-turn':turn+'deg' } as CSSProperties)
const word = (ms:number):CSSProperties => ({ '--delay':ms+'ms' } as CSSProperties)

export function TerritoryCopy({heading}:{heading:RefObject<HTMLHeadingElement|null>}) {
  return <div className="scene-copy territory-copy">
    <h1 id="scene-heading" ref={heading} tabIndex={-1} className="headline territory-headline" aria-label="Aquí, en Gachetá.">
      <span className="word-mask"><span style={word(260)}>Aquí, en</span></span>
      <span className="word-mask accent"><span style={word(650)}>Gachetá.</span></span>
    </h1>
    <p className="territory-lead" style={at(1050)}>Entre montañas, caminos y encuentros.</p>
    <p className="scene-description territory-description" style={at(1700)}>En nuestras veredas y en las calles del pueblo, cada persona merece vivir con dignidad, libertad y respeto.</p>
    <p className="territory-ending" style={at(2300)}>El territorio que compartimos también se construye cuidando los derechos de los demás.</p>
  </div>
}

function Tree({x,y,s=1,t=0,palm=false}:{x:number;y:number;s?:number;t?:number;palm?:boolean}) {
  return <g transform={'translate('+x+' '+y+') scale('+s+')'}>
    <g className="territory-grow" style={at(t)}>
      {palm ? <>
        <path d="M0 0Q-7 -32 2 -72" stroke="#78694b" strokeWidth="6" strokeLinecap="round"/>
        <path d="M2 -72Q-22 -100 -43 -70Q-18 -81 2 -72Q-15 -86 -34 -47Q-12 -68 2 -72Q15 -105 40 -80Q19 -83 2 -72Q28 -88 44 -55Q20 -72 2 -72Q0 -95 -6 -108Q-15 -83 2 -72Z" fill="#477c58"/>
        <path d="M2 -72Q8 -79 11 -90" stroke="#a5be79" strokeWidth="2"/>
      </> : <>
        <path d="M0 0V-38M0 -19L-15 -34M0 -24L13 -38" stroke="#795e45" strokeWidth="5" strokeLinecap="round"/>
        <path d="M-3 -65C-25 -70 -35 -50 -23 -40C-38 -25 -20 -14 -4 -22C10 -9 34 -22 25 -40C34 -57 15 -70 -3 -65Z" fill="#3f7755"/>
        <path d="M-17 -50Q-26 -39 -13 -34" stroke="#a9c487" strokeWidth="2.5" strokeLinecap="round"/>
      </>}
    </g>
  </g>
}

function RuralHouse({x,y,s=1,t=0}:{x:number;y:number;s?:number;t?:number}) {
  return <g transform={'translate('+x+' '+y+') scale('+s+')'}>
    <g className="territory-build" style={at(t)}>
      <path d="M-47 0V-49H44V0Z" fill="#f4e4c5" stroke="#6a6b4c" strokeWidth="1.6"/>
      <path d="M44 -49L61 -58V-10L44 0Z" fill="#cdb28a"/>
      <path d="M-55 -49L-5 -83L53 -49L61 -58L9 -91L-5 -83Z" fill="#8d4b3b"/>
      <path d="M-55 -49L-5 -83L53 -49Z" fill="#b96649"/>
      <path d="M-12 0V-33H7V0Z" fill="#487d68"/>
      <path d="M-36 -35H-21V-19H-36ZM21 -35H36V-19H21Z" fill="#e5bf6b" stroke="#6a6b4c" strokeWidth="1.2"/>
      <path d="M-29 -35V-19M-36 -27H-21M28 -35V-19M21 -27H36" stroke="#6a6b4c" strokeWidth="1"/>
    </g>
  </g>
}

function Resident({x,y,s=1,skin,shirt,t=0}:{x:number;y:number;s?:number;skin:string;shirt:string;t?:number}) {
  return <g transform={'translate('+x+' '+y+') scale('+s+')'}>
    <g className="territory-person" style={at(t)}>
      <ellipse rx="11" ry="3" fill="#233e34" opacity=".22"/>
      <path d="M-5 -17L-6 0M5 -17L6 0" stroke="#344854" strokeWidth="5" strokeLinecap="round"/>
      <path d="M-10 -29L-15 -17M10 -29L15 -17" stroke={skin} strokeWidth="5" strokeLinecap="round"/>
      <rect x="-11" y="-36" width="22" height="22" rx="7" fill={shirt}/>
      <circle cy="-45" r="10" fill={skin}/>
      <path d="M-10 -46Q-11 -58 0 -57Q11 -58 10 -46L4 -51L-6 -49Z" fill="#473a39"/>
      <path d="M-3 -42Q0 -39 3 -42" stroke="#70463b" strokeWidth="1" strokeLinecap="round"/>
    </g>
  </g>
}

function Mountains({t=0}:{t?:number}) {
  return <>
    <path className="territory-rise" style={at(t)} d="M-10 247L80 154L125 178L219 86Q230 73 245 86L330 174L416 93Q429 79 444 96L650 247V394H-10Z" fill="#8caeaf"/>
    <path className="territory-rise" style={at(t+180)} d="M-10 268L103 140Q117 125 132 145L253 235L348 133L413 174L495 122Q510 109 524 126L650 238V450H-10Z" fill="#527f7d"/>
    <path className="territory-rise" style={at(t+350)} d="M-10 294Q114 170 268 257T650 235V530H-10Z" fill="#719f77"/>
    <path className="territory-rise" style={at(t+520)} d="M-10 322Q138 243 277 298T650 276V530H-10Z" fill="#a6c58b"/>
  </>
}

function Sun({x=480,y=87,t=0}:{x?:number;y?:number;t?:number}) {
  return <g transform={'translate('+x+' '+y+')'}><g className="territory-symbol" style={at(t)}>
    <circle r="43" fill="#f5d58c"/><circle r="51" stroke="#f5d58c" strokeWidth="1.5" strokeDasharray="2 6"/>
  </g></g>
}
function Clouds({t=0}:{t?:number}) {
  return <g className="territory-cloud" style={at(t)} fill="#f3f3e0" opacity=".8">
    <path d="M55 94Q60 75 82 80Q98 54 121 78Q143 75 149 94Z"/>
    <path d="M460 140Q467 124 484 129Q501 106 519 127Q538 125 547 140Z"/>
  </g>
}

function Road({d,t=0,width=24}:{d:string;t?:number;width?:number}) {
  return <g data-territory-road="true">
    <path className="territory-trace" pathLength="1" style={at(t)} d={d} stroke="#53766b" strokeWidth={width+7} strokeLinecap="round"/>
    <path className="territory-trace" pathLength="1" style={at(t+100)} d={d} stroke="#d6c7a0" strokeWidth={width} strokeLinecap="round"/>
    <path className="territory-trace" pathLength="1" style={at(t+300)} d={d} stroke="#f9eed2" strokeWidth="1.7" strokeLinecap="round"/>
  </g>
}
function Fields({t=0}:{t?:number}) {
  return <g className="territory-fields" style={at(t)}>
    <path d="M-5 371Q91 292 219 322L286 366Q153 378 67 425L-5 441Z" fill="#d5d59a"/>
    <path d="M411 315Q526 277 650 309V425Q516 388 411 315Z" fill="#85a760"/>
    {Array.from({length:6},(_,i)=><path key={i} className="territory-trace" pathLength="1" style={at(t+100+i*65)} d={'M-10 '+(389+i*11)+'Q95 '+(311+i*10)+' '+(210+i*10)+' '+(339+i*8)} stroke="#719768" strokeWidth="2" opacity=".75"/>)}
    {Array.from({length:5},(_,i)=><path key={i} d={'M'+(450+i*16)+' '+(325+i*9)+'Q540 '+(292+i*15)+' 650 '+(320+i*16)} stroke="#c7d49b" strokeWidth="2" opacity=".7"/>)}
  </g>
}

// Fachada inspirada en las agujas gemelas rojizas, vanos ojivales,
// rosetón y piedra clara de San Miguel Arcángel; no levantamiento arquitectónico.
function Tower({x,t}:{x:number;t:number}) {
  return <g transform={'translate('+x+' 0)'}>
    <g className="territory-build" style={at(t)}>
      <path d="M-38 0V-179H38V0Z" fill="#f6eddb" stroke="#a68a66" strokeWidth="1.6"/>
      <path d="M-38 -179H38V-164H-38Z" fill="#d5b77d"/>
      <path d="M-39 -9H39V0H-39Z" fill="#c5ac84"/>
      <path d="M-26 -155H-22V-22H-26ZM22 -155H26V-22H22Z" fill="#dac59a"/>
    </g>
    <g className="territory-roof" style={at(t+250)}>
      <path d="M-42 -175L0 -287L42 -175Z" fill="#9c4b40" stroke="#694a42" strokeWidth="2" strokeLinejoin="round"/>
      <path d="M0 -287L12 -178H42Z" fill="#783c37"/>
      <path d="M-26 -179L0 -212L26 -179Z" fill="#f1dfb5" stroke="#a68a66" strokeWidth="1.3"/>
      <path d="M-17 -181L0 -202L17 -181" stroke="#a65e43" strokeWidth="2"/>
      <path d="M0 -287V-307M-7 -300H7" stroke="#f1dfb5" strokeWidth="2.2" strokeLinecap="round"/>
      {[-24,-12,12,24].map((v,i)=><path key={v} d={'M'+v+' -180L'+(v*.25)+' '+(-265+i%2*10)} stroke="#e0b59a" strokeWidth="1.1" opacity=".5"/>)}
    </g>
    <g className="territory-detail" style={at(t+480)}>
      <circle cy="-163" r="10" fill="#49606a" stroke="#bc9e62" strokeWidth="2.5"/>
      <path d="M-14 -101V-132Q0 -151 14 -132V-101Z" fill="#52615c" stroke="#caa971" strokeWidth="3"/>
      <path d="M-12 -105H12M-9 -105V-120M-3 -105V-120M3 -105V-120M9 -105V-120" stroke="#dfcfac" strokeWidth="1.5"/>
      <path d="M-14 -44V-74Q0 -93 14 -74V-44Z" fill="#65766a" stroke="#d3b780" strokeWidth="2.7"/>
      <path d="M0 -85V-44M-14 -52H14" stroke="#f0dbb3" strokeWidth="1.6"/>
      <path d="M-33 -95H33M-33 -37H33" stroke="#d4bd91" strokeWidth="2"/>
    </g>
  </g>
}
function Church({x,y,s=1,t=0}:{x:number;y:number;s?:number;t?:number}) {
  return <g transform={'translate('+x+' '+y+') scale('+s+')'} data-territory-landmark="church">
    <g className="territory-build" style={at(t)}>
      <path d="M-83 0V-133H83V0Z" fill="#e8d5ad" stroke="#a88b62" strokeWidth="1.7"/>
      <path d="M-84 -133L0 -200L84 -133Z" fill="#f5e9ce" stroke="#a88b62" strokeWidth="1.5"/>
      <path d="M-88 -134L0 -205L88 -134" stroke="#9d5340" strokeWidth="6" strokeLinejoin="round"/>
      <path d="M-72 0V-128M72 0V-128" stroke="#bba075" strokeWidth="5"/>
      {Array.from({length:5},(_,i)=><path key={i} d={'M-77 '+(-16-i*19)+'H77'} stroke="#baa484" strokeWidth="1" opacity=".45"/>)}
    </g>
    <Tower x={-104} t={t+100}/><Tower x={104} t={t+180}/>
    <g className="territory-detail" style={at(t+620)}>
      <circle cy="-119" r="26" fill="#c5a26a" stroke="#aa8a5b" strokeWidth="1.5"/>
      <circle cy="-119" r="19" fill="#465a59" stroke="#f3e3c4" strokeWidth="3"/>
      {Array.from({length:8},(_,i)=><ellipse key={i} cx="0" cy="-129" rx="3.1" ry="7.8" fill="#e6d4ab" transform={'rotate('+i*45+' 0 -119)'}/>)}
      <circle cy="-119" r="4" fill="#f3e3c4"/>
      <path d="M-30 0V-53Q0 -91 30 -53V0Z" fill="#644d3e" stroke="#b99d75" strokeWidth="6"/>
      <path d="M-23 0V-49Q0 -79 23 -49V0Z" fill="#8d7356"/>
      <path d="M0 -67V0M-13 -44V0M13 -44V0" stroke="#b79b73" strokeWidth="1.8"/>
      <path d="M-38 0V-55Q0 -103 38 -55V0" stroke="#f7e7c6" strokeWidth="2.8"/>
      <path d="M-54 -82V-22M54 -82V-22" stroke="#c5ad85" strokeWidth="4"/>
      <path d="M0 -205V-221M-5 -215H5" stroke="#e9d9b7" strokeWidth="2.2" strokeLinecap="round"/>
      {[-54,-39,-24,24,39,54].map(v=><path key={v} d={'M'+v+' '+(-149+Math.abs(v)*.55)+'v7'} stroke="#b18e5f" strokeWidth="3" strokeLinecap="round"/>)}
    </g>
    <g className="territory-detail" style={at(t+780)}>
      <path d="M-150 0H150V6H-150ZM-157 8H157V13H-157ZM-165 15H165V20H-165Z" fill="#c6ad86" stroke="#a88b62" strokeWidth="1"/>
    </g>
  </g>
}

function UrbanHouse({x,y,s=1,t=0,color='#f6ead4'}:{x:number;y:number;s?:number;t?:number;color?:string}) {
  return <g transform={'translate('+x+' '+y+') scale('+s+')'}>
    <g className="territory-build" style={at(t)}>
      <path d="M-61 0V-91H61V0Z" fill={color} stroke="#aa9474" strokeWidth="1.7"/>
      <path d="M-66 -91L-52 -107H55L66 -91Z" fill="#a85d48"/>
      <path d="M-61 -46H61" stroke="#bda380" strokeWidth="3"/>
      {[-39,0,39].map(v=><g key={v}>
        <path d={'M'+(v-10)+' -58V-78Q'+v+' -89 '+(v+10)+' -78V-58Z'} fill="#698074" stroke="#bca37d" strokeWidth="2"/>
        <path d={'M'+(v-13)+' -55H'+(v+13)} stroke="#8c7861" strokeWidth="2"/>
        <path d={'M'+(v-10)+' 0V-29Q'+v+' -42 '+(v+10)+' -29V0Z'} fill="#927b5f" stroke="#c3ab87" strokeWidth="2"/>
      </g>)}
    </g>
  </g>
}

function Waterfall({x,y,s=1,t=0}:{x:number;y:number;s?:number;t?:number}) {
  return <g transform={'translate('+x+' '+y+') scale('+s+')'} data-territory-landmark="waterfall">
    <g className="territory-build" style={at(t)}>
      <path d="M-105 -10L-115 -112L-80 -165L-25 -169L8 -140L54 -157L97 -112L103 -9Z" fill="#60756c"/>
      <path d="M-112 -112L-64 -128L-44 -91L-82 -40L-105 -10ZM54 -157L97 -112L68 -75L103 -9H45L23 -66Z" fill="#425f57"/>
      <path d="M-80 -165L-25 -169L8 -140L-40 -133L-64 -128Z" fill="#9aaf86"/>
      <path d="M-25 -169Q-8 -132 -10 -91Q-12 -35 -39 -5H42Q14 -37 21 -90Q26 -136 8 -140Z" fill="#badcdd"/>
    </g>
    <g className="territory-water" style={at(t+240)}>
      <path className="territory-trace" pathLength="1" style={at(t+240)} d="M-10 -163Q8 -126 5 -95Q2 -37 -20 -9" stroke="#f4f4de" strokeWidth="12" strokeLinecap="round"/>
      <path className="territory-trace" pathLength="1" style={at(t+340)} d="M5 -149Q17 -116 12 -81Q8 -37 26 -7" stroke="#e5f6ec" strokeWidth="6" strokeLinecap="round"/>
      <path className="territory-water-flow" d="M-8 -154Q8 -126 5 -95Q2 -37 -20 -9M9 -140Q20 -99 12 -68L26 -7" stroke="#fffdf0" strokeWidth="3" strokeDasharray="9 17" strokeLinecap="round"/>
      <ellipse cy="1" rx="84" ry="19" fill="#87b9b9"/>
      {[0,1,2].map(i=><ellipse key={i} className="territory-ripple" style={at(t+400+i*100)} cy="1" rx={27+i*17} ry={5+i*4} stroke="#eaf5e4" strokeWidth="1.7" opacity=".8"/>)}
    </g>
    <g className="territory-detail" style={at(t+420)} fill="#80ab73">
      {[-93,-75,65,86].map((v,i)=><path key={v} d={'M'+v+' -9q-22 -31 -13 -38q11 9 13 28q5 -28 16 -29q7 12 -16 39Z'} fill={i%2?'#a5c182':'#6d9765'}/>)}
    </g>
  </g>
}
function Park({x,y,s=1,t=0}:{x:number;y:number;s?:number;t?:number}) {
  return <g transform={'translate('+x+' '+y+') scale('+s+')'} data-territory-landmark="park">
    <g className="territory-rise" style={at(t)}>
      <path d="M-190 -22H190L237 64H-237Z" fill="#d9c7a4" stroke="#bba484" strokeWidth="1.5"/>
      {[-150,-100,-50,0,50,100,150].map(v=><path key={v} d={'M'+v+' -22L'+v*1.23+' 64'} stroke="#b8a382" strokeWidth="1" opacity=".65"/>)}
      {[-5,15,39].map(v=><path key={v} d={'M-210 '+v+'H210'} stroke="#b8a382" strokeWidth="1" opacity=".6"/>)}
      <path d="M-179 9H-88L-77 32H-193ZM88 9H179L193 32H77Z" fill="#7ca274" stroke="#b5a382" strokeWidth="3"/>
    </g>
    <Tree x={-137} y={15} s={.84} t={t+260} palm/><Tree x={137} y={15} s={.84} t={t+350} palm/>
    <g className="territory-detail" style={at(t+470)} strokeLinecap="round">
      {[-115,115].map(v=><g key={v} transform={'translate('+v+' 43)'}><path d="M-22 -10H22M-22 -3H22" stroke="#88694c" strokeWidth="5"/><path d="M-17 -3V6M17 -3V6" stroke="#596b62" strokeWidth="3"/></g>)}
      {[-202,202].map(v=><g key={v} transform={'translate('+v+' 47)'}><path d="M0 0V-45" stroke="#53665a" strokeWidth="3"/><path d="M-7 -45L-4 -56H4L7 -45Z" fill="#f5d98e" stroke="#53665a" strokeWidth="2"/></g>)}
    </g>
  </g>
}

function Particles({t=0}:{t?:number}) {
  return <g className="territory-fragments" aria-hidden="true">
    {Array.from({length:18},(_,i)=>{
      const x=70+(i*79)%500,y=95+(i*47)%330
      const dx=(i%2?1:-1)*(42+(i*13)%160),dy=-40+(i*31)%140
      return <g key={i} transform={'translate('+x+' '+y+')'}><path className="territory-fragment" style={fragment(t+i*18,dx,dy,i%2?135:-110)} d={i%3===0?'M-9 0L0 -9L9 0L0 9Z':i%3===1?'M-10 7L0 -10L10 7Z':'M-7 -7H7V7H-7Z'} fill={['#f1d68c','#89af87','#b3d1cf','#e6c4a0'][i%4]}/></g>
    })}
  </g>
}
function Birds({t=0}:{t?:number}) {
  return <g className="territory-birds" style={at(t)} stroke="#3e655a" strokeWidth="2.2" strokeLinecap="round">
    <path d="M76 75Q83 67 90 75Q97 67 104 75M109 58Q115 50 121 58Q127 50 133 58M141 84Q147 78 153 84Q159 78 165 84"/>
  </g>
}
const silhouette='M38 160Q49 57 162 30Q300 -2 443 29Q590 57 602 173L602 372Q589 475 456 499Q315 524 170 498Q39 478 35 363Z'

export function TerritoryArtwork() {
  return <svg className="territory-artwork" viewBox="0 0 640 530" fill="none" aria-hidden="true">
    <defs>
      <clipPath id="territory-frame"><path d={silhouette}/></clipPath>
      <linearGradient id="territory-sky" x1="320" y1="10" x2="320" y2="500" gradientUnits="userSpaceOnUse"><stop stopColor="#b0cdd1"/><stop offset=".7" stopColor="#eee0b3"/><stop offset="1" stopColor="#c6d6a4"/></linearGradient>
    </defs>
    <path className="territory-frame-line territory-trace" pathLength="1" style={at(30)} d={silhouette} stroke="#f4e1a4" strokeWidth="2.3" opacity=".8"/>
    <g clipPath="url(#territory-frame)">
      <path d={silhouette} fill="url(#territory-sky)"/>
      <g className="territory-act territory-act-rural" data-territory-act="rural">
        <Sun t={100}/><Clouds t={200}/><Mountains t={90}/><Fields t={700}/>
        <Road d="M345 248C490 286 283 312 321 374S459 427 382 536" t={850} width={27}/>
        <RuralHouse x={167} y={345} s={1.2} t={1100}/><RuralHouse x={483} y={332} s={.83} t={1450}/>
        <Tree x={105} y={365} t={1250}/><Tree x={222} y={328} s={.72} t={1450}/><Tree x={535} y={367} t={1600}/><Tree x={75} y={460} s={1.3} t={1700}/>
        <Resident x={268} y={397} skin="#b87b5a" shirt="#b96b4d" t={1900}/>
        <Resident x={294} y={414} skin="#e5ad86" shirt="#587e92" s={.85} t={2100}/>
        <Birds t={1500}/>
      </g>
      <g className="territory-act territory-act-water" data-territory-act="water">
        <Sun x={147} y={80} t={3680}/><Mountains t={3550}/>
        <path className="territory-rise" style={at(3950)} d="M-10 343Q133 287 244 322T650 309V530H-10Z" fill="#527e68"/>
        <Waterfall x={255} y={384} s={1.8} t={4020}/>
        <Road d="M410 278C548 307 401 361 463 404S548 455 489 530" t={4320} width={30}/>
        <Tree x={94} y={416} s={1.45} t={4370}/><Tree x={142} y={349} s={.9} t={4480}/><Tree x={523} y={393} s={1.2} t={4500}/><Tree x={575} y={456} s={1.5} t={4640}/>
        <Resident x={465} y={408} skin="#965e45" shirt="#edc16d" t={5100}/><Resident x={490} y={420} s={.9} skin="#deb08d" shirt="#b77873" t={5250}/>
        <Birds t={4800}/>
      </g>
      <g className="territory-act territory-act-town" data-territory-act="town">
        <Sun x={488} y={85} t={7230}/><Mountains t={7130}/>
        <path className="territory-rise" style={at(7500)} d="M-10 365H650V530H-10Z" fill="#c5b998"/>
        <UrbanHouse x={89} y={367} s={1.15} t={7650}/><UrbanHouse x={551} y={367} s={1.15} t={7780} color="#eddfb8"/>
        <Church x={320} y={360} s={1.02} t={7900}/>
        <Park x={320} y={388} s={1.2} t={8520}/>
        <Resident x={245} y={464} skin="#bb8461" shirt="#bd7054" t={9100}/><Resident x={270} y={474} skin="#edbd92" shirt="#587c99" s={.76} t={9230}/>
        <Resident x={377} y={468} skin="#89543f" shirt="#6a8758" t={9350}/>
      </g>
      <g className="territory-act territory-act-together" data-territory-act="together">
        <Sun x={485} y={88} t={10800}/><Clouds t={10900}/><Mountains t={10700}/>
        <Fields t={11200}/>
        <Waterfall x={103} y={297} s={.71} t={11400}/>
        <Road d="M115 316C100 355 206 351 243 380S316 434 320 530" t={11400} width={22}/>
        <Road d="M555 302C478 313 478 367 399 385S335 440 320 530" t={11500} width={22}/>
        <RuralHouse x={545} y={281} s={.77} t={11700}/>
        <Tree x={561} y={302} s={.68} t={11750}/><Tree x={76} y={338} s={.8} t={11800}/>
        <UrbanHouse x={187} y={355} s={.72} t={11800}/><UrbanHouse x={452} y={355} s={.72} t={11900}/>
        <Church x={320} y={350} s={.76} t={11900}/>
        <Park x={320} y={375} s={.96} t={12500}/>
        {[{x:205,y:452,s:1,skin:'#ad7155',shirt:'#b76f50'},{x:238,y:466,s:.76,skin:'#e7ba92',shirt:'#647f9b'},{x:277,y:453,s:1,skin:'#7d4e3c',shirt:'#e1b861'},{x:320,y:470,s:1.12,skin:'#d59a72',shirt:'#4a806d'},{x:360,y:453,s:1,skin:'#edc29d',shirt:'#9273a3'},{x:402,y:466,s:.8,skin:'#b27b5b',shirt:'#b76c75'},{x:435,y:452,s:1,skin:'#c48a65',shirt:'#587f8b'}].map((p,i)=><Resident key={i} {...p} t={12900+i*95}/>)}
        <Birds t={12700}/>
        <g className="territory-heart" style={at(13600)}>
          <path d="M320 116C278 90 301 63 320 85C339 63 362 90 320 116Z" fill="#f2d48a" stroke="#a77d51" strokeWidth="1.5"/>
          <path className="territory-trace" pathLength="1" style={at(13750)} d="M320 58V46M282 74L273 65M358 74L367 65" stroke="#f8e6ae" strokeWidth="3" strokeLinecap="round"/>
        </g>
      </g>
      <Particles t={3200}/><Particles t={6700}/><Particles t={10300}/>
    </g>
    <g stroke="#e8d6a0" opacity=".45">
      <path className="territory-trace" pathLength="1" style={at(200)} d="M25 162Q37 43 160 17Q300 -15 447 16Q608 43 616 170L616 375Q601 488 457 512Q315 537 165 510Q25 490 22 365Z" strokeWidth="1.2"/>
    </g>
  </svg>
}
