export class ControlPlane {
#tenants=new Map();#seq=0;
createTenant(id){if(typeof id!=="string"||!/^[a-z][a-z0-9-]{0,39}$/.test(id)||this.#tenants.has(id))throw Error("Invalid or duplicate tenant");this.#tenants.set(id,{jobs:[],events:[]});}
#scope(actor,write=false){if(!actor||!["admin","operator","viewer"].includes(actor.role)||!this.#tenants.has(actor.tenant)||write&&actor.role==="viewer")throw Error("Access denied");return this.#tenants.get(actor.tenant);}
#event(t,actor,type,job){t.events.push({sequence:++this.#seq,at:new Date().toISOString(),tenant:actor.tenant,role:actor.role,type,job});}
create(actor,name){const t=this.#scope(actor,true);if(typeof name!=="string"||!name.trim()||name.length>100)throw Error("Invalid capability");const job={id:"job-"+(++this.#seq),name,stage:"draft",units:0};t.jobs.push(job);this.#event(t,actor,"job.created",job.id);return {...job};}
advance(actor,id){const t=this.#scope(actor,true),j=t.jobs.find(x=>x.id===id);if(!j)throw Error("Job not found");const next={draft:"review",review:"approved",approved:"simulated",simulated:"completed"}[j.stage];if(!next)throw Error("Terminal job");if(next==="approved"&&actor.role!=="admin")throw Error("Admin approval required");j.stage=next;this.#event(t,actor,"job."+next,id);return {...j};}
meter(actor,id,units){const t=this.#scope(actor,true),j=t.jobs.find(x=>x.id===id);if(!j||!["simulated","completed"].includes(j.stage)||!Number.isSafeInteger(units)||units<0||units>1000000||j.units+units>1000000000)throw Error("Invalid simulated usage");j.units+=units;this.#event(t,actor,"usage.recorded",id);}
snapshot(actor){const t=this.#scope(actor);return {jobs:t.jobs.map(x=>({...x})),events:t.events.map(x=>({...x})),units:t.jobs.reduce((s,j)=>s+j.units,0)};}
}
export function bill(units,rate){if(!Number.isSafeInteger(units)||units<0||!Number.isFinite(rate)||rate<0||rate>1000000)throw Error("Invalid billing inputs");return units*rate;}
