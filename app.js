// Set a verified HTTPS endpoint that accepts JSON and permits this site's origin.
const LEAD_ENDPOINT = "";
const form = document.querySelector("#lead");
const result = document.querySelector("#result");
const submit = document.querySelector("#submit");
document.querySelectorAll(".choose").forEach(button => button.addEventListener("click", () => {
 form.elements.capability.selectedIndex = Number(button.dataset.index);
 document.querySelector("#contact").scrollIntoView();
 form.elements.name.focus({preventScroll:true});
}));
if (LEAD_ENDPOINT) {
 document.querySelector("#form-status").textContent = "Submit your details to request a discovery session.";
 submit.textContent = "Request consultation";
}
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
 submit.disabled=true;
 try {
  const response=await fetch(LEAD_ENDPOINT,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});
  if(!response.ok) throw new Error("Submission failed");
  result.textContent="Your consultation request was submitted."; form.reset();
 } catch {
  result.textContent="Unable to submit. Your details are still in the form; please try again.";
 } finally {submit.disabled=false;}
});