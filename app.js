// Set a verified HTTPS endpoint that accepts JSON and permits this site's origin.
let LEAD_ENDPOINT = ""; let token="", widget;
const form = document.querySelector("#lead");
const result = document.querySelector("#result");
const submit = document.querySelector("#submit");
document.querySelectorAll(".choose").forEach(button => button.addEventListener("click", () => {
 form.elements.capability.selectedIndex = Number(button.dataset.index);
 document.querySelector("#contact").scrollIntoView();
 form.elements.name.focus({preventScroll:true});
}));
async function configure(){try{const res=await fetch("/api/config",{cache:"no-store"});if(!res.ok)return;const c=await res.json();if(c.enabled!==true||!c.siteKey)return;LEAD_ENDPOINT="/api/leads";submit.disabled=true;const host=document.createElement("div");submit.before(host);const script=document.createElement("script");script.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";script.onload=()=>{window.turnstile.ready(()=>{widget=window.turnstile.render(host,{sitekey:c.siteKey,action:"lead",callback:t=>{token=t;submit.disabled=false;},"expired-callback":()=>{token="";submit.disabled=true;},"error-callback":()=>{token="";submit.disabled=true;result.textContent="Verification unavailable.";}});});};script.onerror=()=>{result.textContent="Verification unavailable.";};document.head.append(script);
 document.querySelector("#form-status").textContent = "Submit your details to request a discovery session.";
 submit.textContent = "Request consultation";
}catch{ /* Local export remains available if config unavailable. */ }}
configure();
form.addEventListener("submit", async event => {
 event.preventDefault();
 const data = Object.fromEntries(new FormData(form));
 if (!LEAD_ENDPOINT) {
  const blob = new Blob([JSON.stringify(data,null,2)],{type:"application/json"});
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href=url; link.download="fdx-consultation.json"; link.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
  result.textContent="Request exported to your device. It has not been sent to FDX Cloud.";
  return;
 }
 if(!token){result.textContent="Complete verification first.";return;}
 data.consent=form.elements.consent.checked;data.token=token;
 submit.disabled=true;
 try {
  const response=await fetch(LEAD_ENDPOINT,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});
  if(!response.ok || (await response.json()).ok!==true) throw new Error("Submission failed");
  result.textContent="Your consultation request was submitted."; form.reset();
 } catch {
  result.textContent="Unable to submit. Your details are still in the form; please try again.";
 } finally {token="";submit.disabled=true;if(widget!==undefined)window.turnstile.reset(widget);}
});