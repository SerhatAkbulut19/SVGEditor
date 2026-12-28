// Bound the amount of work handed to the WebView's XML parser.
self.onmessage=async ({data:file})=>{
 try{
  if(file.size>2*1024*1024)throw Error('SVG boyutu 2 MB sınırını aşıyor')
  const text=(await file.text()).replace(/<!DOCTYPE\s+svg\b[^\[>]*>/i,'')
  if(/<!DOCTYPE|<!ENTITY/i.test(text))throw Error('DTD içeren SVG desteklenmiyor')
  const tags=text.match(/<[a-z]/gi)||[]
  if(tags.length>3000)throw Error('Bu çizim 3000 öğe sınırını aşıyor')
  const colors=new Set(text.match(/(?:fill|stroke)\s*=\s*["'][^"']*["']/gi))
  if(colors.size>512)throw Error('Bu çizimde çok fazla renk var')
  postMessage({text})
 }catch(e){postMessage({error:e.message})}
}
