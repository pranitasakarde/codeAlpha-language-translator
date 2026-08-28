 const source=document.getElementById("source"), count=document.getElementById("count"), target=document.getElementById("target"), result=document.getElementById("result"), msg=document.getElementById("message");
source.addEventListener("input",()=>count.textContent=`${source.value.length} / 3000`);
target.addEventListener("change",()=>document.getElementById("targetLabel").textContent=target.value);
async function translateText(){
  const text=source.value.trim(); msg.textContent="";
  if(!text){msg.textContent="Please enter some text first.";source.focus();return}
  result.innerHTML='<span class="placeholder">Translating...</span>';
  try{
    const r=await fetch("/translate",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text,target:target.value})});
    const d=await r.json();
    if(!r.ok) throw new Error(d.error||"Translation failed");
    result.textContent=d.translation;
  }catch(e){result.innerHTML='<span class="placeholder">Unable to translate right now.</span>';msg.textContent=e.message}
}
function clearText(){source.value="";count.textContent="0 / 3000";result.innerHTML='<span class="placeholder">Your translation will appear here...</span>';msg.textContent=""}
async function copyResult(){const t=result.textContent;if(!t||t.includes("Your translation"))return;await navigator.clipboard.writeText(t);msg.style.color="#16a34a";msg.textContent="Translation copied!";setTimeout(()=>{msg.textContent="";msg.style.color=""},1500)}
function speak(text){if("speechSynthesis"in window&&text) speechSynthesis.speak(new SpeechSynthesisUtterance(text))}
function speakSource(){speak(source.value)}
function speakResult(){speak(result.textContent)}
function swapLanguages(){const text=source.value;source.value=result.textContent.includes("Your translation")?"":result.textContent;result.textContent=text||"Your translation will appear here...";count.textContent=`${source.value.length} / 3000`}
