// Run with: node tests/analytics-security.test.mjs
// Checks that the tester analytics endpoints refuse privileged fields and direct table access.
const URL='https://lluiimluzprhywcwdyyl.supabase.co';
const KEY='sb_publishable_yeHy51TFORBHK9vviTCN_g_nioadzov';
const H={apikey:KEY,Authorization:'Bearer '+KEY,'Content-Type':'application/json'};
const uuid=()=>crypto.randomUUID();
let fail=0;const ok=(n,c,x='')=>{console.log((c?'PASS ':'FAIL ')+n+(x?'  '+x:''));if(!c)fail++};
const rpc=(fn,b)=>fetch(`${URL}/rest/v1/rpc/${fn}`,{method:'POST',headers:H,body:JSON.stringify(b)});
const a=uuid(),s=uuid();

let r=await fetch(`${URL}/rest/v1/tester_events`,{method:'POST',headers:{...H,Prefer:'return=minimal'},body:JSON.stringify({session_id:s,anon_id:a,event:'tap'})});
ok('direct insert into tester_events is refused',r.status>=400,'status '+r.status);
r=await fetch(`${URL}/rest/v1/tester_events?select=*`,{headers:H});
ok('direct read of tester_events returns nothing or is refused',r.status>=400||(await r.json()).length===0);
r=await fetch(`${URL}/rest/v1/tester_sessions?select=*`,{headers:H});
ok('direct read of tester_sessions returns nothing or is refused',r.status>=400||(await r.json()).length===0);
r=await fetch(`${URL}/rest/v1/tester_events?anon_id=eq.${a}`,{method:'DELETE',headers:H});
ok('direct delete is refused',r.status>=400);

r=await rpc('log_events',{a,s,role:'admin',isAdmin:true,plan:'pro',created_at:'2000-01-01',user_id:uuid(),e:[{e:'tap',s:'room',t:'unlock',role:'admin',is_admin:true,created_at:'2000-01-01',id:1,price:0,status:'paid'},{e:'DROP TABLE',s:'x'}]});
const j=await r.json();ok('extra privileged fields are ignored, only the valid event saved',r.ok&&j.saved===1,JSON.stringify(j));
r=await rpc('log_events',{a:uuid(),s,e:[]});ok("another tester's session id is refused",!r.ok);
r=await rpc('log_events',{a,s,e:Array.from({length:51},()=>({e:'tap'}))});ok('more than 50 events in one call is refused',!r.ok);
r=await rpc('log_events',{a:'nope',s:'nope',e:[]});ok('bad ids are refused',!r.ok);
r=await rpc('submit_feedback',{p_anon:a,p_session:s,p_rating:9,p_comment:'x',p_screen:'room'});ok('rating outside 1 to 5 is refused',!r.ok);
r=await rpc('submit_feedback',{p_anon:uuid(),p_session:s,p_rating:5,p_comment:'x',p_screen:'room'});ok("feedback on another tester's session is refused",!r.ok);
console.log(fail?`\n${fail} FAILED`:'\nAll passed');process.exit(fail?1:0);
