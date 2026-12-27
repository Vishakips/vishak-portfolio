(()=>{
 const frame=document.querySelector('#stage')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const photos=[...frame.querySelectorAll('img:not(.nextPose):not(.thanksPose)')]
 const loaded=Promise.all(photos.map(photo=>photo.decode()))
 let visible=false, sequence=0,timer
 async function greet(){
   const token=++sequence
   clearTimeout(timer)
   if(document.body.classList.contains('inner')){frame.classList.remove('greeting');return}
   try{await loaded}catch{return}
   if(token!==sequence || document.hidden)return
   frame.classList.remove('greeting')
   void frame.offsetWidth
   frame.classList.add('greeting')
   if(!reduced.matches)timer=setTimeout(()=>{if(visible)greet()},9500)
 }
 if('IntersectionObserver' in window){
   new IntersectionObserver(entries=>{
     visible=entries[0].isIntersecting && entries[0].intersectionRatio>=.45
     if(visible)greet()
     else clearTimeout(timer)
   },{threshold:[0,.45]}).observe(frame)
 }else{visible=true;greet()}
 window.addEventListener('guide',greet)
 document.addEventListener('visibilitychange',()=>{if(visible&&!document.hidden)greet()})
})()
