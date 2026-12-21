// Read-only places endpoint. D1 binding `DB` takes precedence; otherwise serve starter JSON.
export async function onRequestGet({env, request}) {
 const headers={'Content-Type':'application/json; charset=utf-8','Cache-Control':'public, max-age=60','X-Content-Type-Options':'nosniff'};
 if(env.DB) {
   try {
     const {results}=await env.DB.prepare('SELECT id, name, state, lat, lng, interests, description, url FROM places ORDER BY name LIMIT 500').all();
     const places=(results || []).map(p=>({...p,interests:JSON.parse(p.interests || '[]')}));
     return new Response(JSON.stringify({source:'d1',places}),{headers});
   } catch(e) { console.error('D1 places query failed',e?.message);return new Response(JSON.stringify({error:'Database not ready. Apply migrations.'}),{status:503,headers}); }
 }
 const url=new URL(request.url);url.pathname='/data/places.json';url.search='';
 const file=await env.ASSETS.fetch(new Request(url.toString()));
 if(!file.ok)return new Response(JSON.stringify({error:'Starter data missing'}),{status:503,headers});
 const places=await file.json();
 return new Response(JSON.stringify({source:'json',places}),{headers});
}
