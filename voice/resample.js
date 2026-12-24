/* Sample-rate converter for the ElevenLabs audio worklets, which look for a global called LibSampleRate. Their stock one is 2 MB.
   This is a small windowed-sinc filter. It keeps the tail of each chunk for the next one, so speech never clicks between chunks. */
globalThis.LibSampleRate={create:async(_channels,from,to)=>{
 let a=from,b=to;while(b)[a,b]=[b,a%b];const L=to/a,M=from/a,down=Math.min(1,to/from),half=Math.ceil(12/down),taps=half*2,H=new Float32Array(L*taps);
 for(let p=0;p<L;p++){let sum=0;for(let k=0;k<taps;k++){const x=k-half+1-p/L,y=Math.PI*x*down*.94,w=Math.abs(x)<half?.5+.5*Math.cos(Math.PI*x/half):0;sum+=H[p*taps+k]=(y?Math.sin(y)/y:1)*w}for(let k=0;k<taps;k++)H[p*taps+k]/=sum}
 let buf=new Float32Array(half),phase=0,last=0;
 return {full(chunk){const x=new Float32Array(buf.length+chunk.length);x.set(buf);x.set(chunk,buf.length);
  const out=new Float32Array(Math.ceil(chunk.length*L/M)+2);let n=0,at=half-1;
  while(at+half<x.length&&n<out.length){let y=0;const h=phase*taps,s=at-half+1;for(let k=0;k<taps;k++)y+=x[s+k]*H[h+k];out[n++]=last=y;phase+=M;while(phase>=L){phase-=L;at++}}
  buf=x.slice(Math.max(0,at-half+1));
  return n?out.subarray(0,n):new Float32Array([last])}}}};
