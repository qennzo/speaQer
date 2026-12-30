const r=chrome.runtime
const icons=[]
function icon(tabId,[v,b]){
 const n=Math.ceil(v)-1
 if(!n && !b)return chrome.action.setIcon({tabId,path:'s.png'}).catch(()=>{})
 if(!icons[n]){
  const c=new OffscreenCanvas(48,48).getContext('2d')
  if(n)c.translate(3*(4-n),0)
  c.fillStyle=c.strokeStyle='#24bd97'
  c.fill(new Path2D(n?'M2 17H9L19 9V39L9 31H2Z':'M10 17H19L37 5V44L19 32H10Z'))
  c.lineWidth=3.5
  c.lineCap='round'
  for(let i=0;i<n;i++){
   c.beginPath()
   c.arc(17,24,8+i*6.5,-.72,.72)
   c.stroke()
  }
  icons[n]=c.getImageData(0,0,48,48)
 }
 return chrome.action.setIcon({tabId,imageData:icons[n]}).catch(()=>{})
}
// Serialize capture requests so a slider drag starts a single stream.
let queue=Promise.resolve()
async function run({id,settings,ended}){
 const exists=(await r.getContexts({contextTypes:['OFFSCREEN_DOCUMENT']})).length
 const start=settings && (settings[0]>1 || settings[1])
 if(!exists){
  if(!start)return [1,false]
  await chrome.offscreen.createDocument({url:'a.html',reasons:['USER_MEDIA'],justification:'Procesar el audio de las pestañas seleccionadas.'})
 }
 const send=stream=>r.sendMessage({audio:id,settings,stream,ended})
 let reply=await send()
 if(reply.need){
  try{
   const stream=await chrome.tabCapture.getMediaStreamId({targetTabId:id})
   reply=await send(stream)
  }catch{
   reply=await r.sendMessage({audio:id})
   reply.error=true
  }
 }
 if(ended || settings || reply.state[0]>1 || reply.state[1])await icon(id,reply.state)
 if(reply.empty)await chrome.offscreen.closeDocument()
 return reply.error?null:reply.state
}
function schedule(message){
 queue=queue.then(()=>run(message)).catch(()=>null)
 return queue
}
r.onMessage.addListener((message,sender,respond)=>{
 if(message.id!=null){
  schedule(message).then(respond)
  return true
 }
})
chrome.tabs.onRemoved.addListener(id=>schedule({id,ended:true}))
chrome.tabs.onUpdated.addListener((id,change)=>{
 if(change.status==='complete')schedule({id})
})
