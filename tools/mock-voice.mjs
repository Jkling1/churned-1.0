/* A stand-in for ElevenLabs, so the voice can be tested without making a call. It speaks the same messages over the same socket. */
const tone=(sec,rate=24000,f=330)=>{const n=Math.round(sec*rate),b=Buffer.alloc(n*2);for(let i=0;i<n;i++)b.writeInt16LE(Math.round(Math.sin(2*Math.PI*f*i/rate)*9000*Math.min(1,i/600,(n-i)/600)),i*2);return b.toString('base64')};
/* mode: ok | refuse (over the daily limit) | wrong (says something else) | partial (cut off mid-sentence) */
export async function mockVoice(ctx,ids,{reader='ok',helper='ok',pace=.0025}={}){
 const M={calls:[],sent:[],mic:0,reader,helper,ws:null,ev:1,open:0};
 const send=(ws,o)=>{try{ws.send(JSON.stringify(o))}catch(e){}};
 const speak=(ws,t,sec)=>{const id=++M.ev;send(ws,{type:'agent_response',agent_response_event:{agent_response:t,event_id:id}});for(let i=0;i<3;i++)send(ws,{type:'audio',audio_event:{audio_base_64:tone(sec/3),event_id:id}});send(ws,{type:'agent_response_complete',agent_response_complete_event:{event_id:id}})};
 M.hear=t=>send(M.ws,{type:'user_transcript',user_transcription_event:{user_transcript:t,event_id:++M.ev}});M.say=(t,s=.4)=>speak(M.ws,t,s);M.drop=(code=1011,reason='')=>{M.ws.close({code,reason});M.bye()};
 M.tool=(name,parameters)=>new Promise((ok,no)=>{const id='call_'+(++M.ev),late=setTimeout(()=>no(new Error(name+' was never answered')),12000);M.wait={id,ok:x=>{clearTimeout(late);ok(x)}};send(M.ws,{type:'client_tool_call',client_tool_call:{tool_name:name,tool_call_id:id,parameters,event_id:M.ev}})});
 await ctx.routeWebSocket(/api\.elevenlabs\.io/,ws=>{const kind=ws.url().includes(ids.reader)?'reader':ws.url().includes(ids.helper)?'helper':'unknown';M.calls.push(kind);M.open++;let shut=false;const bye=()=>{if(!shut){shut=true;M.open--}};if(kind==='helper'){M.ws=ws;M.bye=bye}ws.onClose(bye);
  ws.onMessage(raw=>{const m=JSON.parse(raw);if(m.user_audio_chunk){M.mic++;return}M.sent.push({kind,...m});if(m.type==='client_tool_result'&&M.wait?.id===m.tool_call_id){M.wait.ok(m);return}
   if(m.type!=='conversation_initiation_client_data')return;const mode=M[kind];
   if(mode==='refuse'){ws.close({code:1008,reason:'This request exceeds your quota limit.'});bye();return}
   send(ws,{type:'conversation_initiation_metadata',conversation_initiation_metadata_event:{conversation_id:'conv_test',agent_output_audio_format:'pcm_24000',user_input_audio_format:'pcm_16000'}});send(ws,{type:'ping',ping_event:{event_id:1,ping_ms:20}});
   if(kind==='helper'){speak(ws,m.dynamic_variables?.hello||'',.5);return}
   const t=m.conversation_config_override?.agent?.first_message||'';if(mode==='wrong'){speak(ws,'Something else entirely.',.4);return}
   if(mode==='partial'){send(ws,{type:'audio',audio_event:{audio_base_64:tone(.3),event_id:++M.ev}});setTimeout(()=>{ws.close({code:1011,reason:'internal'});bye()},60);return}
   speak(ws,t,Math.max(.25,t.length*pace))})});
 return M}
/* The phone's own voice, written down instead of spoken. */
export const phoneVoice=()=>{window.__phone=[];const f={getVoices:()=>[],cancel(){this.x=(this.x||0)+1},addEventListener(){},speak(u){window.__phone.push(u.text);const n=this.x;setTimeout(()=>{if(n===this.x)u.onend?.()},25)}};Object.defineProperty(window,'speechSynthesis',{value:f,configurable:true})};
