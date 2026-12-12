import {NextRequest} from 'next/server';
export const runtime='nodejs';
async function proxy(req:NextRequest,{params}:{params:Promise<{path:string[]}>}){const {path}=await params;if(!['health','extract','audit','job'].includes(path[0]))return new Response('Not found',{status:404});try{const r=await fetch((process.env.API_INTERNAL||'http://localhost:4000')+'/'+path.map(encodeURIComponent).join('/'),{method:req.method,headers:{'content-type':req.headers.get('content-type')||'application/json'},body:req.method==='GET'?undefined:await req.arrayBuffer(),cache:'no-store'});return new Response(await r.text(),{status:r.status,headers:{'content-type':'application/json'}})}catch{return Response.json({error:'Backend unavailable'},{status:502})}}
export {proxy as GET,proxy as POST};
