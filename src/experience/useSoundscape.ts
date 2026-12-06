import { useEffect, useRef, useState } from 'react'
import { Howl, Howler } from 'howler'
import { sprites, type Cue } from './soundCues.mjs'

type Feedback='choose'|'add'|'remove'
const sceneCues:Partial<Record<string,Cue>>={welcome:'welcome',intro:'intro',universality:'universality',territory:'territory'}
const VOLUME=.42
// No persistimos el opt-in: cada nueva carga empieza silenciosa.
// El reproductor se crea dentro del gesto explícito, no al montar React.
export function useSoundscape(scene:string,revealed:boolean,blocked:boolean){
  const [enabled,setEnabled]=useState(false)
  const [failed,setFailed]=useState(false)
  const player=useRef<Howl|null>(null)
  const enabledRef=useRef(false)
  const wanted=useRef<Cue|null>(null)
  const playedKey=useRef<string|null>(null)
  const lastFeedback=useRef(-Infinity)
  const blockedRef=useRef(blocked)

  function silence(){
    wanted.current=null
    // No encolar stop() mientras se descarga: basta con invalidar el evento pendiente.
    if(player.current?.state()==='loaded')player.current.stop()
  }
  function play(cue:Cue){
    if(!enabledRef.current||blockedRef.current||document.hidden)return
    const sound=player.current
    if(!sound)return
    wanted.current=cue
    if(sound.state()==='loaded'){
      sound.stop()
      wanted.current=null
      sound.play(cue)
    }
  }

  function toggle(){
    if(enabledRef.current){
      enabledRef.current=false
      silence()
      playedKey.current=null
      setEnabled(false)
      return
    }
    setFailed(false)
    enabledRef.current=true
    try{
      if(!player.current){
        const sound=new Howl({
          src:[import.meta.env.BASE_URL+'assets/audio/ddhh-paisaje-v1.wav'],
          format:['wav'],sprite:sprites,volume:VOLUME,loop:false,preload:true,
          onload:()=>{
            if(player.current!==sound||!enabledRef.current||blockedRef.current||document.hidden)return
            const cue=wanted.current
            if(cue){wanted.current=null;sound.play(cue)}
          },
          onloaderror:()=>{
            if(player.current!==sound)return
            wanted.current=null;playedKey.current=null;enabledRef.current=false
            sound.unload();player.current=null
            setEnabled(false);setFailed(true)
          },
          onplayerror:()=>{
            if(player.current!==sound)return
            wanted.current=null;playedKey.current=null;enabledRef.current=false
            sound.stop();setEnabled(false);setFailed(true)
          },
        })
        player.current=sound
      }
      // Safari y Chrome requieren desbloqueo desde un gesto del usuario.
      if(Howler.ctx?.state==='suspended')void Howler.ctx.resume().catch(()=>{})
      setEnabled(true)
    }catch{
      enabledRef.current=false;silence();player.current?.unload();player.current=null
      setEnabled(false);setFailed(true)
    }
  }

  useEffect(()=>{
    blockedRef.current=blocked
    if(!enabled||blocked||document.hidden){silence();return}
    const cue=scene==='closing'?(revealed?'celebrate':null):(sceneCues[scene]??null)
    const key=scene+':'+(cue??'quiet')
    if(playedKey.current===key)return
    playedKey.current=key
    silence()
    if(cue)play(cue)
    // Cambios de escena, revelación de tarjeta y bloqueo son las únicas
    // fuentes de eventos narrativos; el resto son acciones explícitas.
  },[enabled,scene,revealed,blocked])

  useEffect(()=>{
    const hide=()=>{if(document.hidden)silence()}
    const pageHide=()=>silence()
    document.addEventListener('visibilitychange',hide)
    window.addEventListener('pagehide',pageHide)
    return ()=>{
      document.removeEventListener('visibilitychange',hide)
      window.removeEventListener('pagehide',pageHide)
      enabledRef.current=false
      silence()
      player.current?.unload();player.current=null
    }
  },[])

  function feedback(cue:Feedback){
    if(!enabledRef.current||blocked||document.hidden||player.current?.state()!=='loaded')return
    const now=performance.now()
    if(now-lastFeedback.current<170)return
    lastFeedback.current=now
    play(cue)
  }
  return {enabled,failed,toggle,feedback}
}
