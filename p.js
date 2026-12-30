const [volume,bass]=document.querySelectorAll('input')
let id, revision=0
function draw(){
 const n=+volume.value
 document.querySelector('output').value=n+'×'
 volume.style.setProperty('--x',(n-1)*25+'%')
}
async function update(read){
 const version=++revision
 draw()
 const error=document.querySelector('small')
 try {
  const state=await chrome.runtime.sendMessage({id,settings:read?null:[+volume.value,bass.checked]})
  if(version!==revision)return
  if(!state)throw Error()
  ;[volume.value,bass.checked]=state
  error.textContent=''
 }catch{
  if(version!==revision)return
  error.textContent='No se pudo acceder al audio de esta pestaña.'
  volume.value=1
  bass.checked=false
 }
 draw()
}
chrome.tabs.query({active:true,currentWindow:true}).then(async ([tab])=>{
 id=tab.id
 await update(true)
 volume.disabled=bass.disabled=false
 volume.oninput=bass.onchange=()=>update(false)
})
