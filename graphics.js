const colors={o:"#232033",h:"#66402b",H:"#ad7546",s:"#f3bd85",S:"#ce8757",b:"#4168a0",B:"#8ac6dd",w:"#f4e2b5",d:"#303b55",k:"#231c27",a:"#34744d",c:"#7cb151",g:"#e3bd68",r:"#b94d43",R:"#e28158",t:"#916340",T:"#c59b61",m:"#5e5672",M:"#a39ab0",q:"#3d3549",u:"#52b8ab",U:"#98e0cb"};
const art={
hero:[".....oooooo.....","....ohhhhhho....","...ohHHHHhhho...","...ohHhhhhhho...","...ohssssssho...","....oskskkso....","....osssssso....",".....oSSSoo.....","...oBBwwwBBo....","..osBbbbbBbso...","..osBbbbbBbso...","...obwwwwbo.....","....oddddo......","....od..do......","....oo..oo......"],
back:[".....oooooo.....","....ohhhhhho....","...ohHHHHhhho...","...ohHHHhhhho...","...ohhhhhhhho...","....ohhhhho.....","....ohhhhho.....",".....ooooo......","...oBBBBBBBo....","..osBbbbbBbso...","..osBbbbbBbso...","...obwwwwbo.....","....oddddo......","....od..do......","....oo..oo......"],
side:[".....ooooo......","....ohHHhho.....","...ohHHHhhho....","...ohhhhhhoo....","...ohhssskso....","....ohssssso....",".....osSSso.....",".....ooooo......","....oBBBBBo.....","...obBbbBso.....","...obBbbBso.....","....obwwbo......",".....oddo.......","....odo.do......","....oo..oo......"],
tree:["......oooo......","....ooacacoo....","...oaccccaaoo...","..oacccacccaa...","..oaccaccacaaao.",".oaccacccaacaaao","oaccaccaccaaaaoo","oaaacaccaaaacaoo","oaaaaacaaaaaaoo.","..oaaaaaaaaoo...","....oooooo......","......tTt.......","......tTt.......",".....ttTtt......","....ooooooo....."],
house:["......oooo......",".....orRrro.....","....orRRrrro....","...orRRrrarro...","..orRRrrarrrro..",".orRRrrarrarrro.","orRRrrarrarrarro","oooooooooooooooo",".owwgwwgwwgwwwo.",".owbboowwobbooo.",".owBBowwwobBowo.",".owwwoowwoowwwo.",".owwwotdowwwwwo.",".owwwotdowwwwwo.",".otttotdottttto.",".oooooooooooooo."],
slime:["........................",".........oooooo.........",".......oouUUuUuoo.......",".....ooUUUUuuuuuoo......","....ouUUwwUuuuuuuuoo....","...ouUUwwUuuuuuuuuuoo...","..ouUUUuuuuuuuuuuuuuoo..",".ouUUuuuuuuuuuuuuuuuuoo.",".ouuuwkuuuuuwkuuuuuuuaa.","ouuuukkuuuuukkuuuuuuaaao","ouuuuuuuuuuuuuuuuuuaaaao","oauuuuuuwwwwuuuuuuaaaaao","oaaaauuuuuuuuuuuuaaaaaao",".oaaaaaaaaaaaaaaaaaaaao.","..oooooooooooooooooooo.."],
bat:["o......................o","oo....................oo","omo....o......o....omo..","ommo..omo....omo..ommo..","omMmo.omoo..oomo.omMmo..","omMmmoommoooommoomMmmo..","omMmmmmmmommoMMMMmmmmo..","ommmmmmmommmmommmmmmoo..",".ommmmoomrrmmoommmmmo...","..ommooomwwmmooommmo....","...oo..omMMmmo..oo......",".......ommmmmo..........","........ooooo..........."],
guardian:["..........oooo..........",".........oggggo.........","....oo...ogwwgo...oo....","...oggo.oggggggo.oggo...","...oggo.ommmmmmo.oggo...","....ogoomMrrrMmoogo.....",".....oomMMrrrMMmoo......","...ooommmmmmmmmmoooo....","..omMmomMMMMMMMmomMmo...","..omMmomgggggggmomMmo...","..omMmomgwwwwgmomMmo....","..ommmomggggggmommmmo...","..ommo.ommmmmmo.ommo....","..ommo..ommmmo..ommo....","..oggo..ommmmo..oggo....","...oo..ommmmmo...oo.....",".......ommoommo.........","......ommo..ommo........","......ommo..ommo........",".....oggo....oggo.......",".....oooo....oooo......."],
chest:["................","................","....oooooooo....","...otggggggto...","..otTTTTTTTTto..","..otTTTTTTTTto..","..oooooooooooo..","..otgggwwgggto..","..otTTTwwTTTto..","..otTTTTTTTTto..","..otttttttttto..","..oooooooooooo.."]
};

/* 32px tiles, cached terrain, layered scenery and native-resolution pixel sprites. */
const VW=416,VH=288;
let motion=null,step=0,clock=0,paint=null;
const terrainCache=new Map();
const rpx=(x,y,w,h,c)=>{if(w<=0||h<=0)return;paint.fillStyle=c;paint.fillRect(Math.floor(x),Math.floor(y),w,h)};
function pixel(rows,x,y,scale=1,flip=false,pal=colors){let w=Math.max(...rows.map(r=>r.length));rows.forEach((row,j)=>[...row].forEach((c,i)=>{if(pal[c])rpx(x+(flip?w-1-i:i)*scale,y+j*scale,scale,scale,pal[c])}))}
function hash(x,y,n){return (((x*73856093)^(y*19349663)^(n*83492791))>>>0)%256}
function oval(x,y,w,h,c){for(let j=0;j<h;j++){let v=(j+0.5-h/2)/(h/2),d=Math.floor(w/2*Math.sqrt(1-v*v));rpx(x+Math.floor(w/2)-d,y+j,2*d,1,c)}}
function poly(x,y,pts,c){const lo=Math.min(...pts.map(p=>p[1])),hi=Math.max(...pts.map(p=>p[1]));for(let j=lo;j<hi;j++){let hits=[];for(let i=0;i<pts.length;i++){let a=pts[i],b=pts[(i+1)%pts.length];if((a[1]<=j+.5&&b[1]>j+.5)||(b[1]<=j+.5&&a[1]>j+.5))hits.push(a[0]+(j+.5-a[1])*(b[0]-a[0])/(b[1]-a[1]))}hits.sort((a,b)=>a-b);for(let i=0;i+1<hits.length;i+=2){let l=Math.ceil(hits[i]),rr=Math.ceil(hits[i+1]);rpx(x+l,y+j,rr-l,1,c)}}}
function grass(x,y,tx,ty){rpx(x,y,32,32,"#536c47");for(let i=0;i<15;i++){let a=hash(tx,ty,i)%29,b=hash(ty,tx,i+18)%29;rpx(x+a,y+b,2+i%3,1,["#647e50","#435c3e","#718955"][i%3]);if(i%4===0){rpx(x+a,y+b-2,1,3,"#39563b");rpx(x+a+1,y+b-1,1,2,"#8c9b60")}}if(hash(tx,ty,22)%7===0){rpx(x+12,y+20,2,3,"#344d39");rpx(x+10,y+18,5,2,"#c9b78d");rpx(x+12,y+17,2,4,"#e6d3a0")}}
function road(x,y,tx,ty){rpx(x,y,32,32,"#9d8865");for(let j=0;j<4;j++)for(let i=-1;i<5;i++){let xx=i*8+(j%2)*4,yy=j*8,l=Math.max(0,xx),rr=Math.min(32,xx+7);if(rr>l){rpx(x+l,y+yy,rr-l,7,["#ae9a75","#b3a17e","#a59270"][hash(tx+i,ty+j,3)%3]);rpx(x+l,y+yy,rr-l,1,"#c4ad83");rpx(x+l,y+yy+6,rr-l,1,"#877458")}}}
function caveFloor(x,y,tx,ty){rpx(x,y,32,32,"#343847");for(let i=0;i<13;i++){let a=hash(tx,ty,i)%28,b=hash(ty,tx,i+20)%30;rpx(x+a,y+b,2+i%4,1,["#414657","#2a2e3d","#505262"][i%3])}if(hash(tx,ty,42)%5===0){rpx(x+8,y+19,9,1,"#252b37");rpx(x+16,y+16,1,4,"#252b37");rpx(x+15,y+16,2,1,"#595b68")}}
function rockWall(x,y,tx,ty){rpx(x,y,32,32,"#222733");for(let j=0;j<3;j++)for(let i=-1;i<4;i++){let xx=i*12+(j%2)*6,yy=j*11,l=Math.max(0,xx),rr=Math.min(32,xx+11);if(rr<=l)continue;let c=["#4b4e60","#57586b","#626276"][hash(tx+i,ty+j,8)%3];rpx(x+l,y+yy,rr-l,9,c);rpx(x+l,y+yy,rr-l,1,"#77798b");rpx(x+l,y+yy+8,rr-l,1,"#363a49");if(rr-l>5)rpx(x+l+2,y+yy+3,3,1,"#777487")}rpx(x,y+29,32,3,"#262b39")}
function water(x,y,tx,ty){rpx(x,y,32,32,"#31566a");rpx(x,y,32,2,"#4d8490");for(let i=0;i<7;i++){let a=(hash(tx,ty,i)+Math.floor(clock/220))%24,b=(i*5+3)%30;rpx(x+a,y+b,7,1,i%2?"#72aeb0":"#4a899b");rpx(x+a+1,y+b+1,4,1,"#3d7487")}}
function tree(x,y){oval(x+2,y+22,29,9,"#344c36");rpx(x+13,y+17,7,12,"#513c33");rpx(x+14,y+18,3,10,"#a27b4e");rpx(x+17,y+23,2,6,"#79543b");oval(x+1,y+1,30,24,"#283f36");oval(x+2,y+1,27,21,"#3b6544");oval(x+4,y+2,18,16,"#537b48");oval(x+9,y,15,12,"#638b4b");oval(x+13,y+7,16,15,"#416d47");oval(x+4,y+9,14,13,"#48734a");for(let i=0;i<24;i++){let a=hash(x,y,i)%24+4,b=hash(y,x,i+24)%17+3;if((a-16)**2/144+(b-11)**2/100<.85)rpx(x+a,y+b,2,1,i%3===0?"#8fa35e":i%3===1?"#6c8e51":"#31583e")}rpx(x+8,y+5,5,1,"#9baf6b")}
function house(x,y){if(externalHouse(x,y))return;oval(x-1,y+25,34,7,"#354b38");rpx(x+4,y+11,24,18,"#49393a");rpx(x+5,y+12,22,15,"#c4ae82");rpx(x+6,y+13,3,14,"#7d5a43");rpx(x+23,y+13,3,14,"#7d5a43");rpx(x+5,y+23,22,2,"#80654a");poly(x,y,[[0,13],[15,0],[18,0],[32,13],[32,16],[0,16]],"#4e343a");poly(x,y,[[2,12],[16,1],[30,12],[30,14],[2,14]],"#9b5145");for(let j=3;j<=12;j+=3){let l=Math.max(3,16-j),rr=Math.min(29,16+j);rpx(x+l,y+j,rr-l,1,"#c17b58");for(let i=l+3;i<rr;i+=6)rpx(x+i,y+j+1,1,2,"#713d3b")}rpx(x+2,y+14,28,2,"#623d3b");rpx(x+12,y+18,8,11,"#614331");rpx(x+13,y+19,6,10,"#382e31");rpx(x+17,y+24,1,1,"#e0ba6f");rpx(x+6,y+18,5,5,"#493e3b");rpx(x+7,y+19,3,3,"#92b0ae");rpx(x+21,y+18,5,5,"#493e3b");rpx(x+22,y+19,3,3,"#e2c27b")}
function stairs(x,y){rpx(x+2,y+2,28,28,"#232734");rpx(x+2,y+2,28,3,"#858692");for(let i=0;i<6;i++){rpx(x+5,y+6+i*4,22,3,"#77798a");rpx(x+5,y+8+i*4,22,1,"#4b4d60")}rpx(x+2,y+5,3,25,"#535668");rpx(x+27,y+5,3,25,"#535668")}
function baseTile(t,x,y,g,tx,ty,map){if(externalGround(t,x,y,g,tx,ty))return;let isRoad=g&&t!=="#"&&t!=="~"&&(tx===7||ty===4||ty===8);if(g){if(isRoad)road(x,y,tx,ty);else grass(x,y,tx,ty)}else caveFloor(x,y,tx,ty);if(t==="#"&&!g)rockWall(x,y,tx,ty);if(t==="~")water(x,y,tx,ty);if(t===">"||t==="<")stairs(x,y)}
function sceneLayer(map,g){let cached=terrainCache.get(map);if(cached)return cached;let canvas=document.createElement("canvas");canvas.width=map.rows[0].length*32;canvas.height=map.rows.length*32;let previous=paint;paint=canvas.getContext("2d");map.rows.forEach((row,y)=>[...row].forEach((t,x)=>baseTile(t,x*32,y*32,g,x,y,map)));paint=previous;terrainCache.set(map,canvas);return canvas}

/* Original character art at a native 32px grid; monster art at 96px. */
function person(x,y,npc=false,walk=false){if(externalPerson(x,y,npc,walk))return;
 const dir=npc?"front":facing[1]<0?"back":facing[0]?"side":"front",flip=!npc&&facing[0]<0,bob=walk&&step%2?1:0;
 x=Math.round(x);y=Math.round(y);oval(x+6,y+27,20,5,"#303d38");
 const R=(a,b,w,h,c)=>rpx(x+(flip?32-a-w:a),y+b-bob,w,h,c);
 const P=(pts,c)=>poly(x,y-bob,flip?pts.map(([a,b])=>[32-a,b]):pts,c);
 const ink="#282735",skin="#e4b88b",shade="#b47a60",hair=npc?"#a8a2a0":"#6b4434",hi=npc?"#e2d9c1":"#b77c4d",cloth=npc?"#85654a":"#49677d",cl=npc?"#bd9563":"#7899aa",deep=npc?"#594839":"#34495e";
 const l=walk&&step%2?2:0,r=walk&&step%2?0:2;
 // Boots and legs, then cape and body.
 R(10,24,5,6-l,ink);R(17,24,5,6-r,ink);R(11,24,3,4-l,deep);R(18,24,3,4-r,deep);
 R(9,29-l,6,2,ink);R(17,29-r,6,2,ink);
 P([[10,12],[22,12],[25,24],[22,27],[9,27],[7,24]],ink);
 P([[11,13],[21,13],[23,24],[20,25],[11,25],[9,23]],deep);
 P([[12,13],[20,13],[22,21],[20,24],[12,24],[10,21]],cloth);
 P([[12,14],[15,14],[14,20],[11,21]],cl);
 P([[10,13],[7,16],[6,20],[8,23],[11,22],[12,16]],ink);
 P([[9,15],[8,17],[8,20],[10,20],[11,16]],cl);
 R(7,21,3,2,skin);
 P([[21,13],[25,16],[26,21],[23,23],[21,21],[20,16]],ink);
 P([[22,15],[24,17],[24,20],[22,21]],cloth);R(23,21,2,2,shade);
 R(11,21,10,2,"#544132");R(15,21,3,2,"#d0ab69");R(16,21,1,1,"#f1db9b");
 // Head silhouette, hair and face at full pixel resolution.
 P([[11,2],[19,2],[22,5],[23,9],[21,13],[18,15],[13,14],[10,11],[9,6]],ink);
 P([[12,3],[19,3],[21,6],[21,10],[19,13],[13,13],[11,10],[10,6]],hair);
 if(dir==="back"){
   P([[12,4],[19,4],[21,8],[19,12],[12,12],[11,8]],hair);
   R(12,4,4,1,hi);R(11,6,2,3,hi);R(17,5,2,4,npc?"#bfb5ac":"#89563e");
   P([[12,14],[20,14],[22,20],[20,25],[12,25],[10,20]],deep);
   P([[13,15],[19,15],[20,23],[12,23]],cloth);R(13,16,1,6,cl);R(15,17,5,5,"#886849");R(16,18,3,3,"#bf9760");
 }else if(dir==="side"){
   P([[13,6],[20,6],[22,9],[20,12],[17,14],[13,12]],skin);
   P([[11,4],[19,3],[21,5],[18,7],[15,6],[13,11],[11,10]],hair);
   R(12,4,4,1,hi);R(19,8,2,1,ink);R(21,10,2,1,shade);R(17,12,3,1,shade);
   R(18,15,3,2,cl);R(21,19,2,3,shade);
 }else{
   P([[12,6],[20,6],[21,10],[19,13],[13,13],[11,10]],skin);
   P([[11,4],[18,3],[21,5],[20,7],[17,6],[14,7],[12,9],[11,8]],hair);
   R(12,4,4,1,hi);R(15,5,3,1,hi);R(13,9,2,1,ink);R(18,9,2,1,ink);
   R(16,11,2,1,shade);R(13,12,6,1,npc?"#e0d6c2":shade);
   if(npc){P([[12,11],[15,12],[17,11],[20,11],[19,14],[16,15],[13,14]],"#c4beb0");R(14,13,4,1,"#e4dfcd")}
   R(13,15,6,1,cl);R(15,16,2,3,npc?"#d5ad78":"#b7c7cc");R(12,18,2,1,cl);
 }
 if(!npc){ // diagonal sword, silver glint and gold crossguard
   P([[24,14],[26,13],[29,24],[28,27],[26,24]],ink);
   P([[25,15],[26,15],[28,24],[27,25]],"#b0bec5");
   R(23,16,5,1,"#c4a069");R(25,13,2,3,"#76533b");
 }else{R(11,23,10,2,"#aa875b");R(15,23,2,1,"#d9b57e")}
}
function enemyKey(e){return Object.keys(D.monsters).find(k=>D.monsters[k]===e)||"slime"}
const monsterCache=new Map();
function monsterArt(type){
 if(monsterCache.has(type))return monsterCache.get(type);
 const cv=document.createElement("canvas");cv.width=96;cv.height=96;
 const previous=paint;paint=cv.getContext("2d");
 const P=(pts,c)=>poly(0,0,pts,c),O=(x,y,w,h,c)=>oval(x,y,w,h,c),R=rpx;
 if(type==="slime"){
   P([[8,70],[10,57],[18,47],[28,43],[35,28],[46,19],[57,23],[64,37],[79,43],[88,57],[91,72],[85,81],[70,85],[24,85],[11,79]],"#173b43");
   P([[12,69],[15,57],[24,49],[33,45],[39,30],[47,24],[55,28],[62,42],[77,47],[84,59],[87,71],[81,78],[68,81],[25,81],[15,76]],"#287775");
   P([[15,66],[20,54],[34,49],[42,33],[49,29],[57,40],[65,48],[78,52],[83,62],[78,71],[65,76],[26,76]],"#4caea3");
   P([[20,60],[28,53],[39,50],[44,37],[49,34],[54,40],[57,48],[45,57],[32,63]],"#86d4bf");
   O(29,47,13,8,"#ccf1d8");O(38,34,9,7,"#e3f7e2");O(17,64,6,4,"#a4e0c6");
   O(29,61,10,13,"#1c3743");O(61,61,10,13,"#1c3743");R(32,63,3,4,"#f5efd1");R(64,63,3,4,"#f5efd1");
   P([[43,73],[56,73],[53,77],[46,77]],"#24525a");R(44,73,11,1,"#b5ead0");
   for(let j=0;j<15;j++){let x=18+hash(j,7,3)%62,y=52+hash(j,8,4)%27;if((x-48)**2/1000+(y-64)**2/310<.85&&!(y>59&&y<75))R(x,y,2,1,"#66c2b1")}
 }else if(type==="bat"){
   P([[47,36],[36,29],[26,18],[15,20],[4,11],[6,39],[13,60],[21,49],[29,67],[39,57],[48,74],[57,57],[67,67],[75,49],[83,60],[90,39],[92,11],[81,20],[70,18],[60,29]],"#29243a");
   for(let side of [0,1]){const mirror=a=>side?96-a:a;const Q=(pts,col)=>P(pts.map(([a,b])=>[mirror(a),b]),col);
   Q([[45,40],[32,31],[24,23],[14,27],[9,17],[12,39],[16,51],[23,41],[30,58],[38,49],[46,59]],"#684b78");
   Q([[13,27],[24,27],[31,35],[21,39],[16,48]],"#956a99");Q([[25,30],[39,40],[43,54],[31,49],[30,55]],"#795881");
   Q([[10,20],[16,34],[24,39],[22,42],[14,38]],"#b28bb0");Q([[25,23],[34,34],[45,42],[43,45],[32,38]],"#ae80a6");
   }
   P([[35,37],[35,24],[44,31],[52,31],[61,24],[61,38],[65,51],[61,66],[55,77],[48,83],[41,77],[35,66],[31,51]],"#29243a");
   P([[39,35],[38,29],[45,36],[51,36],[58,29],[57,36],[61,48],[57,66],[48,77],[39,66],[35,48]],"#70516f");
   O(39,47,18,25,"#a785a0");P([[39,42],[46,45],[44,50],[39,49]],"#ef8279");P([[57,42],[50,45],[52,50],[57,49]],"#ef8279");R(42,45,2,2,"#fff0bf");R(52,45,2,2,"#fff0bf");
   P([[41,54],[55,54],[52,61],[44,61]],"#352639");P([[42,54],[46,54],[44,60]],"#f1dfc6");P([[50,54],[54,54],[52,60]],"#f1dfc6");R(46,68,4,2,"#c4a4ba");
 }else{
   // Armored guardian: independent silhouette, horns, articulated plate and sword.
   const ink="#232636",steel="#626c80",mid="#929aa7",bright="#ccd0c8",dark="#3b4359",gold="#a88651",gilt="#e3c27b";
   P([[29,12],[23,3],[18,2],[19,13],[28,24],[25,35],[11,36],[5,49],[8,70],[20,74],[28,63],[31,72],[25,92],[40,94],[47,81],[53,81],[60,94],[75,92],[67,72],[69,63],[78,74],[90,70],[92,49],[86,36],[71,35],[68,24],[77,13],[78,2],[73,3],[67,12],[59,9],[38,9]],ink);
   for(let side of [0,1]){let Q=(pts,col)=>P(pts.map(([a,b])=>[side?96-a:a,b]),col);
   Q([[20,5],[25,8],[31,18],[29,22],[23,14]],gold);Q([[22,6],[25,8],[28,15],[26,14]],gilt);
   Q([[16,38],[28,37],[32,45],[26,56],[12,54],[9,48]],steel);Q([[14,39],[25,39],[28,44],[15,45]],mid);
   Q([[10,55],[24,55],[24,65],[18,71],[11,67]],dark);Q([[12,57],[21,57],[19,64],[12,64]],steel);
   Q([[30,70],[43,70],[42,80],[37,90],[29,89],[33,78]],steel);Q([[33,72],[40,72],[38,79],[33,79]],mid);
   Q([[27,87],[38,87],[39,92],[26,92]],dark);Q([[28,88],[36,88],[36,90],[28,90]],gold);
   }
   P([[32,29],[64,29],[72,43],[65,65],[57,72],[39,72],[31,65],[24,43]],dark);
   P([[34,33],[62,33],[67,43],[60,60],[48,66],[36,60],[29,43]],steel);
   P([[35,34],[47,37],[44,50],[34,54],[30,43]],mid);P([[61,34],[49,37],[52,50],[62,54],[66,43]],mid);
   P([[36,37],[45,39],[42,43],[35,45]],bright);P([[60,37],[52,39],[55,43],[61,45]],bright);
   P([[48,40],[56,49],[48,60],[40,49]],gold);P([[48,44],[52,49],[48,55],[44,49]],"#b94f4d");R(47,46,3,2,"#ffd0a0");
   R(35,64,26,5,ink);R(38,65,20,2,gold);R(44,64,8,5,gilt);
   P([[34,12],[42,9],[55,9],[63,13],[67,22],[62,33],[48,39],[34,33],[29,22]],ink);
   P([[36,14],[43,11],[54,11],[61,15],[63,23],[59,30],[48,35],[37,30],[33,23]],steel);
   P([[37,15],[44,13],[52,13],[58,16],[56,19],[40,19]],mid);R(43,13,10,1,bright);
   P([[36,22],[60,22],[58,27],[49,29],[38,27]],ink);R(39,23,7,2,"#f18170");R(50,23,7,2,"#f18170");R(40,23,4,1,"#ffe2b0");R(51,23,4,1,"#ffe2b0");
   P([[47,20],[50,20],[51,30],[48,33],[45,30]],gold);R(48,21,1,9,gilt);
   P([[7,66],[11,65],[15,69],[12,91],[8,95],[4,91]],ink);P([[8,70],[11,70],[10,89],[8,92],[6,89]],bright);R(4,68,12,3,gold);
 }
 paint=previous;monsterCache.set(type,cv);return cv;
}
function drawEnemyArt(e,x,y,size){if(externalEnemy(e,x,y,size))return;const canvas=monsterArt(enemyKey(e));paint.imageSmoothingEnabled=false;paint.drawImage(canvas,Math.round(x),Math.round(y),size,size)}

function torch(x,y){rpx(x+14,y+15,4,10,"#76503e");rpx(x+12,y+12,8,5,"#59443e");let f=Math.floor(clock/120)%3;poly(x,y,[[12,13],[11,8],[15,3+f],[17,6],[20,4+f],[21,12],[17,16]],"#d86b3e");poly(x,y,[[14,13],[14,9],[17,6+f],[19,12],[17,15]],"#f5c66e")}
function glow(x,y,r){let grad=paint.createRadialGradient(x,y,1,x,y,r);grad.addColorStop(0,"rgba(255,174,80,.23)");grad.addColorStop(1,"rgba(255,174,80,0)");paint.fillStyle=grad;paint.fillRect(x-r,y-r,r*2,r*2)}
function drawBattle(){for(let y=0;y<VH;y++){let c=y<25?"#1b2031":y<100?"#282c41":y<158?"#3c3d51":y<204?"#484657":"#55505a";rpx(0,y,VW,1,c)}for(let i=0;i<9;i++){let x=i*54-15;poly(x,0,[[0,0],[31,0],[24,45],[29,83],[15,145],[6,122],[9,68]],"#222737");poly(x,0,[[5,0],[12,0],[15,47],[10,80],[15,116],[9,123]],"#414457")}for(let i=0;i<32;i++){let x=hash(i,4,6)%255*1.62,y=205+hash(i,6,8)%80;rpx(x,y,8+i%7,1,i%2?"#6f6771":"#413e4c")}oval(112,229,192,24,"#383541");torch(31,124);torch(354,124);glow(47,135,74);glow(370,135,74);const type=enemyKey(fight.e),size=type==="guardian"?192:144,bob=type==="bat"?Math.round(Math.sin(clock/220)*5):0;drawEnemyArt(fight.e,(VW-size)/2,240-size+bob-(type==="bat"?30:0),size)}
function drawScene(now=0){clock=now;paint=ctx;ctx.clearRect(0,0,VW,VH);if(fight){drawBattle();return}let map=m(),g=map.theme==="village",px=p.x*32,py=p.y*32,walking=false;if(motion){let a=Math.min(1,Math.max(0,(now-motion.start)/125));px=motion.x+(px-motion.x)*a;py=motion.y+(py-motion.y)*a;walking=a<1;if(!walking)motion=null}let cx=Math.round(Math.max(0,Math.min(map.rows[0].length*32-VW,px+16-VW/2))),cy=Math.round(Math.max(0,Math.min(map.rows.length*32-VH,py+16-VH/2)));rpx(0,0,VW,VH,"#252a35");ctx.drawImage(sceneLayer(map,g),-cx,-cy);let objects=[],lights=[];map.rows.forEach((row,y)=>[...row].forEach((t,x)=>{let xx=x*32-cx,yy=y*32-cy,k=key(x,y);if(xx<-32||yy<-32||xx>VW+32||yy>VH+32)return;if(t==="~")water(xx,yy,x,y);if(t==="#"&&g)objects.push({y:yy+30,draw:()=>tree(xx,yy)});if(t==="h")objects.push({y:yy+30,draw:()=>house(xx,yy)});if(!g&&t==="#"&&hash(x,y,55)%13===0&&map.rows[y+1]?.[x]&&map.rows[y+1][x]!=="#"){objects.push({y:yy+24,draw:()=>torch(xx,yy)});lights.push([xx+16,yy+12])}if(map.npcs?.[k])objects.push({y:yy+30,draw:()=>person(xx,yy,true)});if(map.enemies?.[k]&&!p.defeated.includes(id(x,y)))objects.push({y:yy+29,draw:()=>{let e=D.monsters[map.enemies[k]],type=enemyKey(e),size=type==="guardian"?36:32;oval(xx+4,yy+25,24,5,"#262d39");drawEnemyArt(e,xx+(32-size)/2,yy+30-size+(type==="bat"?Math.round(Math.sin(clock/180)*2)-4:0),size)}});if(map.chests?.[k])objects.push({y:yy+25,draw:()=>{pixel(art.chest,xx,yy+4,2);if(p.opened.includes(id(x,y)))rpx(xx+6,yy+10,20,8,"#382e32")}})}));objects.push({y:py-cy+30,draw:()=>person(Math.round(px-cx),Math.round(py-cy),false,walking)});objects.sort((a,b)=>a.y-b.y).forEach(o=>o.draw());if(!g){rpx(0,0,VW,VH,"rgba(14,18,32,.12)");lights.forEach(([x,y])=>glow(x,y,67))}}
function frame(now){drawScene(now);requestAnimationFrame(frame)}
function render(){const map=m();$("stats").innerHTML="";const title=document.createElement("div");title.className="location";title.textContent=map.name+"　Lv."+p.lv;$("stats").appendChild(title);for(const [label,value,max,cls] of [["HP",p.hp,p.maxHp,"hp"],["MP",p.mp,p.maxMp,"mp"],["EXP",p.xp,p.lv*12,"xp"]]){const row=document.createElement("div");row.className="meter";const text=document.createElement("span");text.textContent=label+" "+value+"/"+max;const bar=document.createElement("i");const fill=document.createElement("b");fill.className=cls;fill.style.width=Math.max(0,Math.min(100,100*value/max))+"%";bar.appendChild(fill);row.appendChild(text);row.appendChild(bar);$("stats").appendChild(row)}const info=document.createElement("div");info.className="inventory";info.textContent="攻撃 "+p.atk+"　金貨 "+p.gold+"　薬草 "+p.potions;$("stats").appendChild(info);$("log").textContent=notice;$("battle").hidden=!fight;$("controls").hidden=!!fight;$("enemy").textContent=fight?fight.e.name+"　HP "+fight.hp+"/"+fight.e.hp:"";document.querySelectorAll("[data-dir],#interact,#heal,#save,#load").forEach(b=>b.disabled=!!fight);drawScene(performance.now())}


const externalSprites={};
function initExternalSprites(){
 for(const [name,uri] of Object.entries(RPG_ASSET_DATA)){
  const img=new Image();
  img.onload=()=>{if(img.naturalWidth===RPG_ASSET_META[name].w&&img.naturalHeight===RPG_ASSET_META[name].h){externalSprites[name]=img;terrainCache.clear();}};
  img.onerror=()=>{console.warn("Asset fallback:",name)};
  img.src=uri;
 }
}
function sheetFrame(name,col,row,frame,x,y,w,h,flip=false){
 const img=externalSprites[name];if(!img)return false;
 paint.imageSmoothingEnabled=false;
 if(flip){paint.save();paint.translate(Math.round(x)+w,Math.round(y));paint.scale(-1,1);paint.drawImage(img,col*frame,row*frame,frame,frame,0,0,w,h);paint.restore()}
 else paint.drawImage(img,col*frame,row*frame,frame,frame,Math.round(x),Math.round(y),w,h);
 return true;
}
function externalPerson(x,y,npc,walk){
 const dir=npc?0:facing[1]<0?1:facing[0]?2:0;
 const col=Math.floor(clock/(walk?100:167))%(walk?6:4);
 return sheetFrame(npc?"npc":"hero",col,dir+(walk?3:0),32,x,y,32,32,!npc&&facing[0]<0);
}
function externalEnemy(e,x,y,size){
 const name=enemyKey(e),frame=name==="guardian"?64:32;
 return sheetFrame(name,Math.floor(clock/167)%4,0,frame,x,y,size,size);
}
function externalGround(t,x,y,g,tx,ty){
 if(t==="~"||t===">"||t==="<")return false;
 const road=g&&t!=="#"&&(tx===7||ty===4||ty===8);
 const col=!g&&t==="#"?4:road?hash(tx,ty,2)%4:hash(tx,ty,2)%8;
 const row=!g&&t==="#"||road?3:0;
 return sheetFrame(g?"village":"dungeon",col,row,32,x,y,32,32);
}
function externalHouse(x,y){
 const img=externalSprites.house;if(!img)return false;
 paint.imageSmoothingEnabled=false;
 // Current map has one blocking cell for this building. Keep it within that footprint.
 paint.drawImage(img,Math.round(x),Math.round(y),32,32);return true;
}
