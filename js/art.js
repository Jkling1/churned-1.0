/* Churned brand art. The wordmark, scoop and cone are traced from Jordan's supplied logo.
   Every flavor is drawn from the same scoop, so a new recipe gets its own picture for free. */
/* Photographs. The single-file build supplies them inline through CHURNED_IMG. */
const pic=n=>(globalThis.CHURNED_IMG||{})[n]||`img/${n}.webp`;
const WORD="M59 127.4C50 126.6 46.9 126.1 40.6 123.8C25.8 118.6 13.5 107.7 6.5 93.7C4.2 89.2 3.1 85.9 1.8 80.8C-0.9 70.4-0.5 56.6 2.7 46.6C13.1 13.8 44.2-4.8 79.2 1C104.7 5.2 120.6 25.7 109.8 40.6C103.1 50.1 91.6 51.1 83 43.1C69.2 30.2 47.8 35.2 41 52.9C38.8 58.4 38.4 65.4 39.9 71.1C45.2 91.4 71.5 97.1 84.7 80.9C93.7 69.7 111.5 73.4 115.2 87.1C119.2 101.9 98.1 122.6 75 126.4C69.7 127.3 62.7 127.7 59 127.4ZM269 127.1C247.7 125.4 234.2 113.4 231 93.3C230.3 88 230.3 52.1 231.2 49.2C233.2 42.6 237.6 38.6 244.4 37.2C254.1 35.2 263.5 41.4 264.8 50.5C264.9 51.1 265 58.1 265 66.9C265 85.1 265.1 86.8 266.5 89.8C269.2 95.3 277.4 95.9 280.4 90.8C282.2 87.6 282.2 88.1 282.3 68.5C282.5 49.4 282.4 50.5 283.6 47.2C287.8 36.5 303.5 33.9 311.6 42.4C313.8 44.7 314.6 46.3 315.6 49.9C316.5 52.9 316.4 86.8 315.5 92.8C312.1 116.1 294.5 129.1 269 127.1ZM545.9 126.9C523.5 124.4 508.5 109.4 506.2 86.9C503.2 58.4 522.8 36.1 551 36.1C568.1 36.1 583.8 46.1 588.1 59.9C592.3 72.9 586.1 82.1 571 85.6C563.2 87.4 557.8 88 544.9 88.4C541.4 88.4 538.4 88.6 538.3 88.6C538 88.8 538.1 89.5 538.7 90.8C543 101.2 558 103.4 567.4 94.9C577.8 85.4 592.8 96.6 587 109.6C581.9 121.2 563.8 128.9 545.9 126.9ZM632 126.4C610.2 123.6 596.1 101.1 600 75.1C603 55.2 616.8 40.3 634.5 37.8C641.5 36.8 649.5 38.9 654.6 43.2C655.4 43.9 655.5 43.9 655.8 43.6C655.9 43.5 655.9 37.2 655.9 29.6C655.9 15.9 655.9 15.8 656.3 14.1C658.1 5.8 664.8 0.7 674 0.7C682.9 0.7 690 7.2 691 16.2C691.2 18.3 691.2 107.2 691 110.5C690.4 118.9 685.1 125 677.4 126.2C669 127.6 661.8 124.1 659.1 117.4C658.2 115.1 658.2 115.1 656.7 116.9C650.9 124.1 641.8 127.6 632 126.4ZM143.9 126.1C136.5 125.1 131.2 120.6 129.2 113.4C128.9 112.1 128.9 112.1 128.8 65.8C128.8 11.9 128.7 15.4 130.7 11.4C136.8-1 155.9-1.1 162.1 11.2C164 15.1 163.9 14.3 164 30.1C164 41.7 164.1 43.9 164.2 43.9C164.3 44 165 43.6 165.7 42.9C176 33.9 193 33.7 204 42.4C211.1 48 215 56.1 216.2 67.9C216.4 70.1 216.4 109.7 216.2 111.4C213.8 128.1 190.2 132.1 183 116.9C181.5 113.9 181.6 115.4 181.5 93.5C181.4 71.8 181.5 73.1 180.2 70.4C176.5 62.6 166.7 63.9 164.5 72.4C163.8 74.9 163.8 76.2 163.8 93.6C163.8 113.3 163.8 113.1 161.8 117.1C158.8 123.2 151.1 127.1 143.9 126.1ZM343.6 126.1C336.8 124.8 331.2 119.1 330.4 112.3C330.1 110.6 330.1 53.1 330.3 51.4C331.1 46 334.1 41.7 338.6 39.4C346.1 35.6 355.6 37.8 359.8 44.1C360.9 46 360.9 46 362.4 44.1C368.2 37.2 379.3 35.4 387.1 40.1C398.5 46.8 396.5 64.4 383.8 67.9C380.8 68.7 378.5 68.4 374.9 66.8C370 64.6 365.4 68.4 364.3 75.4C364.2 76.1 364.1 83.2 364 93.9C364 112.6 364 112.4 363 115.1C360.3 123 352 127.6 343.6 126.1ZM472.9 126.1C467.1 125.2 462 120.9 460.3 115.4C459.4 112.4 459.4 113.6 459.3 93.4C459.2 71.9 459.3 73 457.5 69.9C454.1 63.9 445.8 64.6 443.4 71.2C442.4 74.1 442.4 73.1 442.3 93.4C442.2 113.2 442.2 112.4 441.4 115.1C439.7 120.1 435.2 124.2 430 125.7C427.8 126.3 422.4 126.2 420.2 125.6C413.4 123.6 409.4 118.4 408.6 111C408.3 107.6 408.5 52.1 408.9 50.5C410.7 42.9 415.8 38.4 423.6 37.6C430.1 36.9 436 39.8 439 45.1C439.9 46.6 440 46.6 441.8 44.9C447.1 39.6 456.4 36.4 464.5 37.2C481.9 38.8 492.6 51.3 493.6 71.4C493.9 75.8 493.9 109.4 493.6 111.2C492.4 121.2 483.1 127.9 472.9 126.1ZM646.4 93.7C653.7 92.2 658.1 83.9 656.4 75.1C654.1 62.9 638.7 60.4 633.4 71.2C627.6 83 635.2 96 646.4 93.7ZM549.3 69.8C553.7 69.6 560.9 68.6 561.2 68.3C561.8 67.9 561.2 65.5 560.1 63.8C554.5 54.5 540.3 56.9 537.6 67.6C537.2 69.3 537.2 69.7 537.5 70C537.8 70.2 543.6 70.1 549.3 69.8Z";
const LETTERS=["M59 127.4C50 126.6 46.9 126.1 40.6 123.8C25.8 118.6 13.5 107.7 6.5 93.7C4.2 89.2 3.1 85.9 1.8 80.8C-0.9 70.4-0.5 56.6 2.7 46.6C13.1 13.8 44.2-4.8 79.2 1C104.7 5.2 120.6 25.7 109.8 40.6C103.1 50.1 91.6 51.1 83 43.1C69.2 30.2 47.8 35.2 41 52.9C38.8 58.4 38.4 65.4 39.9 71.1C45.2 91.4 71.5 97.1 84.7 80.9C93.7 69.7 111.5 73.4 115.2 87.1C119.2 101.9 98.1 122.6 75 126.4C69.7 127.3 62.7 127.7 59 127.4Z", "M143.9 126.1C136.5 125.1 131.2 120.6 129.2 113.4C128.9 112.1 128.9 112.1 128.8 65.8C128.8 11.9 128.7 15.4 130.7 11.4C136.8-1 155.9-1.1 162.1 11.2C164 15.1 163.9 14.3 164 30.1C164 41.7 164.1 43.9 164.2 43.9C164.3 44 165 43.6 165.7 42.9C176 33.9 193 33.7 204 42.4C211.1 48 215 56.1 216.2 67.9C216.4 70.1 216.4 109.7 216.2 111.4C213.8 128.1 190.2 132.1 183 116.9C181.5 113.9 181.6 115.4 181.5 93.5C181.4 71.8 181.5 73.1 180.2 70.4C176.5 62.6 166.7 63.9 164.5 72.4C163.8 74.9 163.8 76.2 163.8 93.6C163.8 113.3 163.8 113.1 161.8 117.1C158.8 123.2 151.1 127.1 143.9 126.1Z", "M269 127.1C247.7 125.4 234.2 113.4 231 93.3C230.3 88 230.3 52.1 231.2 49.2C233.2 42.6 237.6 38.6 244.4 37.2C254.1 35.2 263.5 41.4 264.8 50.5C264.9 51.1 265 58.1 265 66.9C265 85.1 265.1 86.8 266.5 89.8C269.2 95.3 277.4 95.9 280.4 90.8C282.2 87.6 282.2 88.1 282.3 68.5C282.5 49.4 282.4 50.5 283.6 47.2C287.8 36.5 303.5 33.9 311.6 42.4C313.8 44.7 314.6 46.3 315.6 49.9C316.5 52.9 316.4 86.8 315.5 92.8C312.1 116.1 294.5 129.1 269 127.1Z", "M343.6 126.1C336.8 124.8 331.2 119.1 330.4 112.3C330.1 110.6 330.1 53.1 330.3 51.4C331.1 46 334.1 41.7 338.6 39.4C346.1 35.6 355.6 37.8 359.8 44.1C360.9 46 360.9 46 362.4 44.1C368.2 37.2 379.3 35.4 387.1 40.1C398.5 46.8 396.5 64.4 383.8 67.9C380.8 68.7 378.5 68.4 374.9 66.8C370 64.6 365.4 68.4 364.3 75.4C364.2 76.1 364.1 83.2 364 93.9C364 112.6 364 112.4 363 115.1C360.3 123 352 127.6 343.6 126.1Z", "M472.9 126.1C467.1 125.2 462 120.9 460.3 115.4C459.4 112.4 459.4 113.6 459.3 93.4C459.2 71.9 459.3 73 457.5 69.9C454.1 63.9 445.8 64.6 443.4 71.2C442.4 74.1 442.4 73.1 442.3 93.4C442.2 113.2 442.2 112.4 441.4 115.1C439.7 120.1 435.2 124.2 430 125.7C427.8 126.3 422.4 126.2 420.2 125.6C413.4 123.6 409.4 118.4 408.6 111C408.3 107.6 408.5 52.1 408.9 50.5C410.7 42.9 415.8 38.4 423.6 37.6C430.1 36.9 436 39.8 439 45.1C439.9 46.6 440 46.6 441.8 44.9C447.1 39.6 456.4 36.4 464.5 37.2C481.9 38.8 492.6 51.3 493.6 71.4C493.9 75.8 493.9 109.4 493.6 111.2C492.4 121.2 483.1 127.9 472.9 126.1Z", "M545.9 126.9C523.5 124.4 508.5 109.4 506.2 86.9C503.2 58.4 522.8 36.1 551 36.1C568.1 36.1 583.8 46.1 588.1 59.9C592.3 72.9 586.1 82.1 571 85.6C563.2 87.4 557.8 88 544.9 88.4C541.4 88.4 538.4 88.6 538.3 88.6C538 88.8 538.1 89.5 538.7 90.8C543 101.2 558 103.4 567.4 94.9C577.8 85.4 592.8 96.6 587 109.6C581.9 121.2 563.8 128.9 545.9 126.9ZM549.3 69.8C553.7 69.6 560.9 68.6 561.2 68.3C561.8 67.9 561.2 65.5 560.1 63.8C554.5 54.5 540.3 56.9 537.6 67.6C537.2 69.3 537.2 69.7 537.5 70C537.8 70.2 543.6 70.1 549.3 69.8Z", "M632 126.4C610.2 123.6 596.1 101.1 600 75.1C603 55.2 616.8 40.3 634.5 37.8C641.5 36.8 649.5 38.9 654.6 43.2C655.4 43.9 655.5 43.9 655.8 43.6C655.9 43.5 655.9 37.2 655.9 29.6C655.9 15.9 655.9 15.8 656.3 14.1C658.1 5.8 664.8 0.7 674 0.7C682.9 0.7 690 7.2 691 16.2C691.2 18.3 691.2 107.2 691 110.5C690.4 118.9 685.1 125 677.4 126.2C669 127.6 661.8 124.1 659.1 117.4C658.2 115.1 658.2 115.1 656.7 116.9C650.9 124.1 641.8 127.6 632 126.4ZM646.4 93.7C653.7 92.2 658.1 83.9 656.4 75.1C654.1 62.9 638.7 60.4 633.4 71.2C627.6 83 635.2 96 646.4 93.7Z"];
const SCOOP="M127 213.1C101 211.9 82 209.1 61.5 203.5C23.3 192.9 8.6 182.2 3.2 161.1C-9.9 109.3 18.1 49.1 69.3 18.9C96.7 2.7 133.9-4.2 161.3 2C162.9 2.3 166 3 168.2 3.5C195.7 9.6 225.7 28.7 244 51.9C244.5 52.4 245.7 53.9 246.7 55.2C275.3 90.7 283.9 148.4 265 176.8C256.3 189.9 230.5 200.9 190.6 208.7C174.2 211.9 144.4 214 127 213.1Z";
const SHINE="M48.9 103C40.9 101 38.8 93.5 43.3 82.5C54.2 55.8 83 32.7 113.7 26.3C125.5 23.8 132.9 27.6 132.8 36C132.8 42.6 129.6 45.7 120.4 48C93.7 54.6 76.2 68.4 63 93.7C59 101.4 54.5 104.4 48.9 103Z";
const CONE='M26.9 221.5C25.500 215 30.500 210.400 37.500 212.800C103 234.500 171 234.500 237 212.800C244 210.400 249 215 247.400 221.500C246.800 224 245 227 243 230.600L157 386.500C147 405.500 127.500 405.500 117.800 387.300L31.400 230.600C29.400 227 27.500 224 26.900 221.500Z';
let artId=0;
const aid=p=>p+(++artId);

/* Full logo: cone nestled in the wordmark, no oval behind it. */
function logo(o={}){
 const ink=o.ink||'var(--choc)';
 return `<svg class="logo ${o.cls||''}" viewBox="-4 -4 699 312" role="img" aria-label="Churned">
 <path d="${WORD}" transform="translate(0 173)" fill="${ink}" fill-rule="evenodd"/>
 <g class="logo-cone" transform="translate(277.300 0) scale(.5)"><path d="${CONE}" fill="var(--waffle)"/><g class="logo-scoop"><path d="${SCOOP}" fill="${o.scoop||'var(--pink)'}"/><path d="${SHINE}" fill="#fff"/></g></g></svg>`;
}
function wordmark(o={}){return `<svg class="wordmark ${o.cls||''}" viewBox="0 0 692 128" role="img" aria-label="Churned"><path d="${WORD}" fill="${o.ink||'currentColor'}" fill-rule="evenodd"/></svg>`}

/* Seeded placement, so a flavor always looks like itself. */
function rng(seed){let h=2166136261;for(const c of String(seed))h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h=Math.imul(h^(h>>>15),2246822507);h=Math.imul(h^(h>>>13),3266489909);return((h^=h>>>16)>>>0)/4294967296}}
function spots(seed,n,gap,pad=16){const r=rng(seed),out=[];let tries=0;
 while(out.length<n&&tries++<n*40){const x=pad+r()*(275-2*pad),y=pad+r()*(205-2*pad);
  const nx=(x-137)/(134-pad),ny=(y-128)/(124-pad);if(nx*nx+ny*ny>1||y>198-pad*.4)continue;
  if(x<150&&x>38&&y<112&&(x-137)**2/9800+(y-128)**2/9300>.44&&x+y<190)continue;
  if(out.some(p=>(p.x-x)**2+(p.y-y)**2<gap*gap))continue;out.push({x:+x.toFixed(1),y:+y.toFixed(1),a:Math.round(r()*180),k:r()})}
 return out}
const LAYER={
 speck:(s,c,n=26)=>spots(s,n,17,12).map(p=>`<circle cx="${p.x}" cy="${p.y}" r="${(1.9+p.k*1.6).toFixed(1)}"/>`).join(''),
 chip:(s,c,n=12)=>spots(s,n,34).map(p=>`<rect x="${p.x-10}" y="${p.y-3.6}" width="${(17+p.k*9).toFixed(1)}" height="7.200" rx="2.400" transform="rotate(${p.a} ${p.x} ${p.y})"/>`).join(''),
 shard:(s,c,n=14)=>spots(s,n,30).map(p=>`<path d="M${p.x-15} ${p.y+2}l${(24+p.k*10).toFixed(1)} -5l3 4l-${(20+p.k*8).toFixed(1)} 5z" transform="rotate(${p.a} ${p.x} ${p.y})"/>`).join(''),
 chunk:(s,c,n=7,c2)=>spots(s,n,52,24).map(p=>`<g transform="translate(${p.x} ${p.y}) rotate(${p.a})"><path fill="${c}" d="M-17-9q3-8 13-7l12 2q9 3 8 12l-3 9q-4 8-13 6l-12-3q-8-3-7-10z"/>${c2?`<path fill="${c2}" d="M-14-1l27 6-1.500 6.500-27-6z"/>`:''}</g>`).join(''),
 nut:(s,c,n=9,c2)=>spots(s,n,42,20).map(p=>`<g transform="translate(${p.x} ${p.y}) rotate(${p.a})"><path fill="${c}" d="M-15 0c0-9 8-12 15-11 9 1 15 5 15 11s-7 10-15 10-15-3-15-10z"/><path d="M-9 0q9-5 18 0" fill="none" stroke="${c2||'rgba(255,255,255,.4)'}" stroke-width="3" stroke-linecap="round"/></g>`).join(''),
 berry:(s,c,n=6)=>spots(s,n,58,26).map(p=>`<g transform="translate(${p.x} ${p.y})"><circle r="${(12+p.k*5).toFixed(1)}" fill="${c}"/><path d="M-6-2q1-5 6-6" fill="none" stroke="#fff" stroke-opacity=".65" stroke-width="3" stroke-linecap="round"/></g>`).join(''),
 zest:(s,c,n=15)=>spots(s,n,28).map(p=>`<path d="M-8 2q8-7 16 0" transform="translate(${p.x} ${p.y}) rotate(${p.a})" fill="none" stroke="${c}" stroke-width="4.200" stroke-linecap="round"/>`).join(''),
 crumb:(s,c,n=16)=>spots(s,n,27).map(p=>`<rect x="${p.x-5}" y="${p.y-5}" width="${(8+p.k*5).toFixed(1)}" height="${(7+p.k*4).toFixed(1)}" rx="2.500" transform="rotate(${p.a} ${p.x} ${p.y})"/>`).join(''),
 ripple:(s,c)=>`<path d="M-10 92C40 60 78 122 132 92S226 58 290 96M-10 152C46 122 86 178 142 150S236 122 290 156" fill="none" stroke="${c}" stroke-width="17" stroke-linecap="round"/><path d="M96 26C126 8 158 44 206 34" fill="none" stroke="${c}" stroke-width="12" stroke-linecap="round"/>`
};
const LOOK={
 vanilla:['#FCEBC0','#F2D595',['speck','#5A3413',30]],
 chocolate:['#6F3C24','#532815',['shard','#4A2110',9]],
 strawberry:['#FD9DBD','#F37FA6',['berry','#E8447A',5],['speck','#FFE3EC',14]],
 mint:['#B6E9D0','#93D6B6',['chip','#4A1E05',13]],
 cookies:['#F8ECDD','#E5D1BB',['chunk','#3A1C10',7,'#FDF2DE']],
 pistachio:['#CBDB92','#AFC274',['nut','#7F993E',8],['speck','#7A5B2A',10]],
 hazelnut:['#C99C6E','#AD7F52',['speck','#7D4F29',30]],
 espresso:['#A97852','#8A5C39',['speck','#36190B',34]],
 caramel:['#EFB662','#D79640',['ripple','#B5661B'],['speck','#FFF6E2',12]],
 stracciatella:['#E8D0AD','#D0B187',['shard','#4A1E05',15]],
 cherry:['#F5BACA','#E093A9',['berry','#8E1538',5],['chip','#4A1E05',7]],
 raspberry:['#FDEFD6','#F0D7AE',['ripple','#D81E5B']],
 blueberry:['#F1E8F6','#D8CAE6',['ripple','#6C5FB0'],['crumb','#CB9150',8]],
 lemon:['#FFF1A6','#F3DA68',['zest','#E3AC00',15]],
 peach:['#FFCEA9','#F5AC7B',['berry','#FF9354',5],['speck','#5A3413',10]],
 pecan:['#DFB37F','#C5925E',['nut','#7A431B',9]],
 maple:['#DBA566','#BF8343',['nut','#7D4A21',7],['speck','#FFF0D2',8]],
 pbcup:['#E4B576','#CA9653',['chunk','#5A2C15',6,'#EDB765']],
 coconut:['#FFFAF0','#EADCC2',['zest','#CF9A53',14]],
 lavender:['#DCCCF1','#C1ABE2',['speck','#7352AE',22]],
 orange:['#FFCD92','#F8AD5A',['zest','#EE7415',12],['speck','#5A3413',12]],
 banana:['#FAE09A','#EBC25C',['ripple','#C4761F'],['shard','#8F4A10',6]],
 keylime:['#DCEFAA','#BFD97B',['zest','#679A26',11],['crumb','#C98E4B',9]],
 scarlet:['#F2658A','#D94468',['speck','#FFE0E8',16],['zest','#B9E07A',5]],
 gingerbread:['#CC8A4F','#AC6931',['speck','#5E2D0F',26],['crumb','#8A4B1E',5]],
 gilded:['#E0A34E','#C28432',['zest','#F27C1D',7],['berry','#7E1530',3]],
 polynesian:['#FFD08A','#F1AE58',['nut','#A8662C',6],['zest','#8FC24A',6]],
 midnight:['#BFE6D3','#93CDB2',['shard','#2D1407',13],['chip','#7A4426',7]]
};
/* A brûlée, built in or made from its base in the lab. It gets a ramekin wherever a flavor gets a scoop. */
const BRU_BASE='Brûlée custard',isBru=r=>!!r&&r.base===BRU_BASE;
function hex(h){h=String(h||'#A2DAFD').replace('#','');if(h.length===3)h=[...h].map(c=>c+c).join('');const n=parseInt(h,16);return [n>>16&255,n>>8&255,n&255]}
const mix=(a,b,t)=>{const x=hex(a),y=hex(b);return '#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const lum=h=>{const [r,g,b]=hex(h);return(.299*r+.587*g+.114*b)/255};
const lookOf=r=>isBru(r)?LOOK.brulee:LOOK[r.id]||(r.source&&LOOK[r.source]&&!r.recolor?LOOK[r.source]:null)||[r.accent||'#FD7EAA',mix(r.accent||'#FD7EAA','#562302',.16),['speck',lum(r.accent)<.5?'#FDF2DE':'#562302',10]];
const tintOf=r=>mix(lookOf(r)[0],'#FFFFFF',lum(lookOf(r)[0])<.5?.66:lum(lookOf(r)[0])>.88?.12:.5);

/* Brand grounds. Each flavor sits on the one that sets it off best. */
const GROUND={sky:'#A2DAFD',ice:'#CDEBFE',pink:'#FFC4D7',cream:'#FFF6E6',waf:'#F8DDB4'};
const ON={vanilla:'sky',chocolate:'pink',strawberry:'ice',mint:'cream',cookies:'sky',pistachio:'pink',hazelnut:'ice',espresso:'cream',caramel:'sky',stracciatella:'pink',cherry:'ice',raspberry:'sky',blueberry:'pink',lemon:'sky',peach:'ice',pecan:'cream',maple:'sky',pbcup:'pink',coconut:'waf',lavender:'cream',orange:'ice',banana:'pink',gilded:'cream',keylime:'sky',scarlet:'ice',gingerbread:'sky',polynesian:'ice',midnight:'pink'};
const groundOf=r=>isBru(r)?GROUND.cream:GROUND[ON[r.id]]||(lum(lookOf(r)[0])>.78?GROUND.sky:lookOf(r)[0].toUpperCase()==='#A2DAFD'||/^#(b9d9ec|a2dafd)$/i.test(lookOf(r)[0])?GROUND.pink:GROUND.ice);
/* Midnight Mint wears a sprig of mint and a curl of dark chocolate. */
const MINTLEAF=(x,y,a,s=1)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M0 0C-17-8-21-28-13-42-9-47-4-51 0-56 4-51 9-47 13-42 21-28 17-8 0 0Z" fill="#4FA777"/><path d="M0 0C17-8 21-28 13-42 9-47 4-51 0-56Z" fill="#37865B"/><path d="M0-4V-46M0-16l-8-7M0-16l8-7M0-29l-7-6M0-29l7-6" fill="none" stroke="#A8E0C0" stroke-width="2.600" stroke-linecap="round"/></g>`;
const TOPPER={midnight:`<g transform="translate(196 78)"><path d="M-6 4C22 26 58 10 58-22 58-38 48-50 36-54 46-34 34-10 8-10-2-10-12-4-6 4Z" fill="#2D1407"/><path d="M4 0C26 10 48-2 50-24" fill="none" stroke="#7A4426" stroke-width="5" stroke-linecap="round"/>${MINTLEAF(0,2,-62,1.050)}${MINTLEAF(2,0,8,1.150)}<circle r="6" cx="1" cy="1" fill="#A8E0C0"/></g>`};
const cherryOf=r=>r?.id==='midnight'?CHERRY.replace('#D81E5B','#5A1236').replace('#A81345','#360820'):CHERRY;
/* The scoop itself, in the logo's own 275 x 213 box. */
function scoopG(r,o={}){
 if(isBru(r))return bruInScoop(r);
 const [base,shade,...layers]=lookOf(r),id=aid('c');
 if(o.ghost)return `<g class="ghost"><path d="${SCOOP}" fill="${mix(base,'#FFFFFF',.55)}" fill-opacity=".5" stroke="${shade}" stroke-width="5" stroke-dasharray="14 11" stroke-linecap="round"/></g>`;
 return `<clipPath id="${id}"><path d="${SCOOP}"/></clipPath><path d="${SCOOP}" fill="${base}"/><g clip-path="url(#${id})">${layers.map(([k,c,n,c2],i)=>`<g fill="${c}">${LAYER[k](r.id+k+i,c,n,c2)}</g>`).join('')}<path d="M275-10V230H190C262 196 262 60 214-10Z" fill="${shade}" opacity=".55"/></g><path d="${SHINE}" fill="#fff" fill-opacity="${lum(base)<.5?.72:.95}"/>${TOPPER[r.id]||''}`;
}
const CHERRY=`<g transform="scale(1.250)"><path d="M4-22C2-46 12-62 30-72" fill="none" stroke="#562302" stroke-width="7" stroke-linecap="round"/><path d="M2-21C14-31 33-22 30-2 28 16 12 27 0 21-12 27-28 16-30-2-33-22-12-31 2-21Z" fill="#D81E5B"/><path d="M30-2C28 16 12 27 0 21 12 14 18-2 14-22 24-22 31-14 30-2Z" fill="#A81345"/><path d="M-18-3q1-9 9-11" fill="none" stroke="#fff" stroke-width="5.500" stroke-linecap="round"/></g>`;
function scoop(r,o={}){
 const box=o.box||'-6 -6 287 225';
 return `<svg class="scoop ${o.cls||''}" viewBox="${box}" aria-hidden="true" focusable="false">${scoopG(r,o)}</svg>`;
}
function coneSVG(r,o={}){
 if(isBru(r))return bruRam(r,o);
 const ch=o.cherry;
 return `<svg class="cone ${o.cls||''}" viewBox="${ch?'-10 -108 295 518':'-10 -8 295 418'}" aria-hidden="true" focusable="false"><path d="${CONE}" fill="var(--waffle)"/><g class="cone-scoop">${r?scoopG(r,o):`<path d="${SCOOP}" fill="var(--pink)"/><path d="${SHINE}" fill="#fff"/>`}</g>${ch?`<g class="cone-cherry" transform="translate(139 -8)">${cherryOf(r)}</g>`:''}</svg>`;
}
/* The baby-blue ramekin, flat like the rest of the brand. */
function ramekinG(){return `<path d="M-14 0H290L262 142C258 160 246 170 228 170H48C30 170 18 160 14 142Z" fill="#8CCDF5"/><path d="M290 0 262 142C258 160 246 170 228 170H176C214 150 230 70 232 0Z" fill="#6FB8E4"/><path d="M26 40l12 100M66 40l8 104M108 40l4 106M150 40v106M190 40l-5 104M230 40l-9 102" stroke="#6FB8E4" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M-12-14H288a13 13 0 0 1 0 38H-12a13 13 0 0 1 0-38Z" fill="#B9E3FD"/>`}
function ramekin(r,o={}){
 if(isBru(r))return bruRam(r,o);
 return `<svg class="ramekin ${o.cls||''}" viewBox="${o.cherry!==false?'-34 -108 344 490':'-34 -10 344 392'}" aria-hidden="true" focusable="false"><ellipse cx="138" cy="372" rx="128" ry="9" fill="#562302" opacity=".12"/><g class="rk-scoop">${scoopG(r)}</g><g transform="translate(0 200)">${ramekinG()}</g>${o.cherry!==false?`<g class="rk-cherry" transform="translate(139 -6)">${cherryOf(r)}</g>`:''}</svg>`;
}
/* Sprinkles, straight off the Congratulations card. */
const SPR=['#FD7EAA','#FDF2DE','#6FC1F2','#562302','#F63A6D'];
function confettiSVG(list,cls=''){return `<svg class="${cls}" viewBox="0 0 1000 400" aria-hidden="true" preserveAspectRatio="xMidYMid meet">${list.map(([x,y,a,c])=>`<rect x="${x-22}" y="${y-8}" width="44" height="16" rx="8" fill="${SPR[c]}" transform="rotate(${a} ${x} ${y})"/>`).join('')}</svg>`}
const AWNING=(a='#FD7EAA',b='#FDF2DE')=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='88' height='72' viewBox='0 0 88 72' preserveAspectRatio='none'><path d='M0 0h44v50a22 22 0 0 1-44 0z' fill='${a}'/><path d='M44 0h44v50a22 22 0 0 1-44 0z' fill='${b}'/></svg>`)}")`;
