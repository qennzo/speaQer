const tracks=new Map()
function close(id){
 const t=tracks.get(id)
 if(!t)return
 tracks.delete(id)
 t.track.stop()
 t.ctx.close()
}
async function handle({audio:id,settings,stream,ended}){
 let t=tracks.get(id)
 if(ended || settings && settings[0]===1 && !settings[1])close(id)
 else if(settings){
  if(!t){
   if(!stream)return {need:true}
   const input=await navigator.mediaDevices.getUserMedia({audio:{mandatory:{chromeMediaSource:'tab',chromeMediaSourceId:stream}}})
   const [track]=input.getAudioTracks()
   let ctx
   try{
    ctx=new AudioContext()
    const bass=ctx.createBiquadFilter(),gain=ctx.createGain(),limit=ctx.createDynamicsCompressor()
    bass.type='lowshelf'
    bass.frequency.value=150
    limit.threshold.value=0
    limit.knee.value=0
    limit.ratio.value=20
    limit.attack.value=.002
    limit.release.value=.15
    ctx.createMediaStreamSource(input).connect(bass).connect(gain).connect(limit).connect(ctx.destination)
    await ctx.resume()
    if(track.readyState==='ended')throw Error()
    t={ctx,bass,gain,track}
    tracks.set(id,t)
    track.onended=()=>{
     if(tracks.get(id)===t)chrome.runtime.sendMessage({id,ended:true})
    }
   }catch(e){
    track.stop()
    ctx?.close()
    throw e
   }
  }
  t.gain.gain.setTargetAtTime(settings[0],t.ctx.currentTime,.015)
  t.bass.gain.setTargetAtTime(settings[1]?8:0,t.ctx.currentTime,.015)
  t.state=settings
 }
 return {state:tracks.get(id)?.state||[1,false],empty:!tracks.size}
}
chrome.runtime.onMessage.addListener((msg,sender,respond)=>{
 if(msg.audio!=null){
  handle(msg).then(respond,()=>respond({error:true,state:[1,false],empty:!tracks.size}))
  return true
 }
})
