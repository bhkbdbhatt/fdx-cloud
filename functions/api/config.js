import {json,configured} from "../../production/backend.mjs";
export function onRequestGet({env,request}){const enabled=env.LEADS_ENABLED==="true"&&configured(env)&&!!env.RATE_HASH_SECRET&&!!env.TURNSTILE_SECRET&&!!env.TURNSTILE_SITE_KEY&&env.PUBLIC_ORIGIN===new URL(request.url).origin;return json({enabled,siteKey:enabled?env.TURNSTILE_SITE_KEY:null});}
