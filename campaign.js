(() => {
const d=AtlasGeo,{words,actors,places,rows}=Campaigns;
const periods=[[1026,1499,'#ffb961'],[1500,1799,'#e79cfa'],[1800,1899,'#59e2d4'],[1900,1938,'#94baff'],[1939,1945,'#ff7b71'],[1946,2026,'#ebdf75']];
const era=r=>periods.find(p=>p[1]>=r[0]),dates=r=>r[0]+(r[1]===r[0]?'':'–'+r[1]);
const anchors=r=>r[3].split('/'),coords=r=>anchors(r).map(k=>places[k]);
// Keep the first 21 source indexes stable for the traced route associations.
const kinds=['I','R','S','N','A','C','V'];
const legacy='R N I I I R S V V I I N N I V I I I I I C'.split(' ');
const kind=r=>r[7]||legacy[rows.indexOf(r)];
const ordered=[...rows].sort((a,b)=>a[0]-b[0]);
const single=r=>!r[3].includes('/');
let world,refresh;
document.addEventListener('mind-language-change',()=>refresh?.());
window.mountCampaigns=async function(){
 const root=document.querySelector('#campaign'),$=s=>root.querySelector(s);
 const tr=s=>s.split('|')[['en','fr','ja','ru'].indexOf(MindI18n.language)],t=k=>tr(words[k]);
 root.innerHTML=`<small>1026 &nbsp; / &nbsp; 2026</small><h1></h1><p class="sub"></p>
 <div class="filters"><button id="reference" aria-pressed="true"></button><button id="catalog"></button></div><div class="filters"><select id="ep"></select><select id="force"></select><select id="kind"></select><input id="from" type="number" min="1026" max="2026" value="1026"> – <input id="to" type="number" min="1026" max="2026" value="2026"><button id="reset"></button><button id="save">↓ SVG</button></div>
 <div class="hover-hint"></div><div class="layout"><div class="frame"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 920 680" role="img"></svg><div class="datebox"><strong></strong><label><input id="showDates" type="checkbox"><span></span></label></div><div class="tools"><button id="plus">＋</button><button id="minus">−</button><button id="back"></button><button id="expand">⛶</button></div></div>
 <div class="index"><div class="summary" aria-live="polite"></div><div class="items"></div></div></div><div class="key"></div><p class="note"></p>
 <a href="https://github.com/topojson/world-atlas">Natural Earth 1:50m · World Atlas</a> · <a href="vendor/atlas-LICENSE.txt">D3 / TopoJSON</a>`;
 try{world??=await fetch('data/europe.json?v=3').then(r=>r.json())}catch{root.innerHTML='<button>'+t('error')+'</button>';$('button').onclick=mountCampaigns;return}
 if(!root.isConnected)return;
 // Equidistant conic fitted to settlements shared by the supplied map and atlas.
 const rad=Math.PI/180,n=.79228315,radius=96.28184506*rad;
 function raw(x,y){return [(radius-y)*Math.sin(n*x),-(radius-y)*Math.cos(n*x)]}
 raw.invert=(x,y)=>[Math.atan2(x,-y)/n,radius-Math.hypot(x,y)];
 const svg=d.select($('svg')),p=d.geoProjection(raw).rotate([-27.8656433,0]).center([0,96.28184506]).scale(62.1874672/rad/4).translate([300+355.944499/4,204.375-2159.39848/4]).clipExtent([[-800,-600],[1720,1280]]),path=d.geoPath(p);
 const g=svg.append('g'),line=(a,shape,c,w)=>a.append('path').attr('d',path(shape)).attr('fill','none').attr('stroke',c).attr('stroke-width',w).attr('stroke-linejoin','round');
 svg.attr('style','background:#181818;font-family:Arial,sans-serif');
 const countries=d.feature(world,world.objects.countries).features;
 for(const f of countries)line(g,f,f.id==='643'?'#9a9a9a':'#666',.85).attr('vector-effect','non-scaling-stroke').attr('fill',f.id==='643'?'#575757':'#383838');
 for(const lake of world.lakes)line(g,lake,'#656565',.5).attr('vector-effect','non-scaling-stroke').attr('fill','#181818');
 const frame=$('.frame');
 function expand(on){
 frame.classList.toggle('expanded',on);
 $('#expand').textContent=on?'✕':'⛶';
 $('#expand').title=t(on?'closeMap':'expand');
 $('#expand').setAttribute('aria-label',$('#expand').title);
 $('#expand').setAttribute('aria-pressed',String(on));
 }
 $('#expand').onclick=()=>{expand(!frame.classList.contains('expanded'));$('#expand').focus()};
 root.addEventListener('keydown',e=>{if(e.key==='Escape')expand(false)});
 const home=d.zoomIdentity.translate(460,340).scale(680*4/1085).translate(-460,-340);
 const labels=g.append('g'),arrows=g.append('g'),cities=g.append('g').attr('pointer-events','none');
 let tracing=new URLSearchParams(location.hash.slice(1)).get('layer')!=='dated',active=null,visible=ordered,z=d.zoomIdentity;
 const zoom=d.zoom().extent([[0,0],[920,680]]).scaleExtent([.7,22]).translateExtent([[-790,-590],[1710,1270]]).on('zoom',e=>{z=e.transform;g.attr('transform',z);draw()});
 svg.call(zoom).on('dblclick.zoom',null);
 function label(parent,xy,str,size,fill){
 return parent.append('text').attr('x',xy[0]).attr('y',xy[1]).attr('text-anchor','middle').attr('font-size',size/z.k).attr('fill',fill).attr('stroke','#191919').attr('stroke-width',5/z.k).attr('stroke-linejoin','round').attr('paint-order','stroke').attr('stroke-linejoin','round').text(str)
 }
// Paths digitized in the 1280 × 1085 reference frame. No dates inferred.
const reference={
 lines:[
 // [dash length, gap, arrow at end, SVG centerline]
 [12,8,1,'M335 65 L342 69 L355 69 L366 73 L383 52 L378 65 L382 78'],
 [15,7,1,'M257 128 L257 118 L263 112 L305 105 L325 100 L363 98 L370 104 L386 97 M416 97 L436 99 L447 106 L472 98'],
 [14,7,1,'M309 354 L337 324 L363 275 L371 232 L395 210 L420 175 L410 152 L424 113'],
 [14,7,1,'M344 476 L384 460 L420 446 L448 432 L450 418 L438 397'],
 [14,8,1,'M214 410 L263 425 L349 399 L412 404 L427 398 L438 396 L450 418 M505 417 L549 406 L577 390 L606 362 L636 359 L642 360 L647 348 L677 342 L695 339'],
 [14,7,1,'M549 406 L599 377 L641 359 L666 353 L695 339'],
 [7,9,1,'M657 532 L656 495 L643 454 L654 434 L665 397 L665 382 L679 366 L695 339'],
 [7,9,1,'M705 615 L709 584 L723 542 L709 507 L713 470 L709 440 L702 412 L705 395 L696 369'],
 [14,7,1,'M587 626 L659 577 L706 552 L754 525 L758 423 L740 369 L695 346'],
 [2,10,0,'M484 751 L513 716 L587 626'],
 [7,9,0,'M705 615 L684 665 L662 715 L685 784 L689 810 L684 856 L672 892'],
 [9,6,0,'M369 117 L370 104'],
 [11,5,1,'M645 349 L662 345 L688 337'],
 // Southern branches
 [13,7,1,'M244 648 L256 670 L291 679 L383 726 L420 756 L454 769 L517 763 L541 788 L578 792 L617 801 L650 799'],
 [3,6,1,'M291 679 L335 693 L436 712 L456 781 L495 790 L541 806 L591 818 L624 815 L650 799'],
 [14,7,1,'M650 799 L686 811 L712 815 L756 813 L784 819 L805 845 L854 852'],
 [14,7,1,'M650 799 L675 853 L706 863 L785 853 L821 857 L854 852'],
 [6,8,1,'M620 1028 L606 947 L622 912 L639 899 L672 892'],
 [3,6,1,'M689 1011 L704 1017 L726 1013 L733 998 L740 976 L753 930 L766 896 L797 876 L821 865 L854 852'],
 [5,6,1,'M800 804 L820 824 L854 852'],
 [13,7,1,'M689 700 L730 684 L759 677 L787 702 L818 718 L864 741 L899 733 L931 721 L966 724 L991 730 L1003 710'],
 [13,7,0,'M735 742 L768 736 L807 736 L864 741 L864 780 L870 805 L865 827 L854 852'],
 [13,7,1,'M854 852 L875 847 L887 829 L903 818 L945 811 L976 789 L981 757 L992 739 L1003 710'],
 [12,8,1,'M1003 715 L1020 712 L1032 721'],
 [13,8,1,'M854 852 L885 929 L869 961 L841 993 L799 1013'],
 [14,8,1,'M854 852 L904 874 L938 883 L966 917 L995 969 L1036 1019 L1108 1021']
 ],
 dots:[[86,469],[92,412],[95,432],[109,430],[143,394],[214,410],[263,425],[349,399],[355,239],[371,233],[383,52],[385,98],[393,115],[412,404],[416,97],[427,344],[427,398],[436,99],[438,396],[441,108],[447,106],[447,323],[450,418],[467,187],[489,451],[495,93],[505,417],[511,30],[530,45],[534,523],[539,551],[549,406],[606,362],[633,361],[636,328],[642,360],[695,339],[741,374],[732,986],[794,1017],[820,857],[1212,825]],
 diamonds:[[244,648],[291,679],[485,751],[606,947],[620,1028],[672,892],[689,700],[689,1011],[733,998],[735,742],[800,804]],
 rings:[[594,646],[661,608]],
 labels:[['Kaunas',258,394],['Vilnius',305,460],['Hlybokaye',409,383],['Beshankovichy',490,439],['Babinavichy',516,485],['Rasasna',514,380],['Ostrovno (Astrouna)',527,351],['Dorogobuzh',617,390],['Vyazma',634,419],['Gagarin',654,314],['Moscow',746,323]]
};
// These hypotheses are indexed by the traced strokes, not by catalogue order.
 const titles='nov neva psk alg astr gir bat klush ing coss nap sol tag faust north fox fin len mos south kursk'.split(' ');
 const matches=[
 [null,'Vyborg Bay'],[null,'Tallinn → Neva → Ladoga'],[17,'Daugavpils → Pskov → Leningrad'],
 [null,'Minsk → Orsha → Vitebsk'],[10,'Kaunas → Vilnius → Smolensk → Moscow'],[10,'Dorogobuzh → Mozhaysk → Moscow'],
 [5,'Oryol → Oka → Moscow'],['trail','Kursk → Tula'],[9,'Livny → Yelets → Moscow'],
 [9,'Dnieper → Sumy'],['trail','Melitopol → Kursk'],[null,'Gulf of Finland'],[10,'Mozhaysk → Moscow'],
 ['south','Volhynia → Dnipro'],['south','Rivne → Dnipro'],[19,'Dnipro → Donbas → Rostov'],[19,'Dnipro → Taganrog → Rostov'],
 ['trail','Crimea → Perekop → Melitopol'],[null,'Kerch → Taganrog → Rostov'],[19,'Donbas → Rostov'],
 ['blue','Kharkiv → Don → Stalingrad'],[null,'Donbas → Rostov'],['blue','Rostov → Don → Stalingrad'],
 ['blue','Don → Volga · Stalingrad'],['edel','Rostov → Novorossiysk'],['edel','Rostov → Mozdok']
 ];
 const extras={blue:['1942',13,'blueNote'],edel:['1942',13,'edelNote'],trail:['≈ 1500–1650',5,'trailNote'],south:['1941',13,'campaignSouth']};
 function info(i){
 const [id,route]=tracing?matches[i]:[i,anchors(rows[i]).join(' → ')];
 if(id===null)return [t('unconfirmed'),route,'',t('traceOnly')];
 const r=rows[id];
 if(r&&!titles[id])return [dates(r)+' · '+t(kind(r)),tr(actors[r[2]]),route,tr(r[4])];
 const [year,actor,note]=r?[dates(r),r[2],null]:extras[id];
 return [(tracing?t('possible')+' · ':'')+year,t(r?titles[id]:id),tr(actors[actor])+' · '+route,r?tr(r[4]):t(note)]
 }
 const tip=document.createElement('div');
 tip.className='route-tip';tip.hidden=true;tip.setAttribute('role','tooltip');
 frame.append(tip);
 let hovered=null,targets=[];
 function clearTip(){
 hovered?.el.classList.remove('lit');hovered=null;tip.hidden=true;svg.style('cursor','grab')
 }
 function reveal(item,x,y){
 if(!item){clearTip();return}
 if(hovered!==item){
 clearTip();hovered=item;item.el.classList.add('lit');svg.style('cursor','pointer');
 tip.replaceChildren();
 item.text.forEach((value,i)=>{if(!value)return;const tag=document.createElement(['small','strong','div','p'][i]);tag.textContent=value;tip.append(tag)});
 tip.hidden=false
 }
 const box=frame.getBoundingClientRect(),w=tip.offsetWidth,h=tip.offsetHeight;
 x-=box.left;y-=box.top;
 const left=x+w+20<box.width?x+16:x-w-16;
 const top=y+h+20<box.height?y+16:y-h-16;
 tip.style.left=Math.max(6,Math.min(box.width-w-8,left))+'px';
 tip.style.top=Math.max(6,Math.min(box.height-h-8,top))+'px';
 }
 function register(group,shaft,i){
 const el=group.node(),text=info(i),item={el,i,text,segments:[]};
 // Cache line segments in local SVG coordinates, including gaps in dashed strokes.
 let prev;
 for(const [,cmd,x,y] of shaft.attr('d').matchAll(/([ML])(-?[\d.]+)[, ](-?[\d.]+)/g)){
 const next=[+x,+y];if(prev&&cmd==='L')item.segments.push([...prev,...next]);prev=next
 }
 targets.push(item);
 group.attr('class','campaign-route').attr('tabindex',0).attr('role','img').attr('aria-label',text.filter(Boolean).join('. '))
 .on('focus',()=>{const b=el.getBoundingClientRect();reveal(item,b.left+b.width/2,b.top+b.height/2)})
 .on('blur',clearTip)
 .on('keydown',e=>{if(e.key==='Escape'){clearTip();e.stopPropagation()}if(!tracing&&e.key==='Enter')pick(rows[i])});
 shaft.attr('class','route-line')
 }
 function inspect(e){
 if(!targets.length||e.buttons&&e.pointerType!=='touch')return;
 const m=targets[0].el.getScreenCTM();if(!m)return;
 const x=(e.clientX-m.e)/m.a,y=(e.clientY-m.f)/m.d;
 let closest=null,best=((e.pointerType==='touch'?17:10)/m.a)**2;
 for(const item of targets)for(const [ax,ay,bx,by] of item.segments){
 const dx=bx-ax,dy=by-ay,f=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy||1)));
 const dist=(x-ax-f*dx)**2+(y-ay-f*dy)**2;
 if(dist<best){best=dist;closest=item}
 }
 reveal(closest,e.clientX,e.clientY)
 }
 svg.attr('role','group').on('pointermove.inspect',inspect).on('pointerleave.inspect',e=>{if(e.pointerType!=='touch')clearTip()})
 .on('pointerdown.inspect',e=>{if(e.pointerType==='touch')inspect(e)})
 .on('click.inspect',e=>{if(!tracing&&hovered&&e.pointerType!=='touch')pick(rows[hovered.i])});

function drawReference(){
 const layer=arrows.append('g').attr('class','trace').attr('transform','translate(300 204.375) scale(.25)');
 const red='#f64d50';
 for(const [dash,gap,tip,route] of reference.lines){
 const group=layer.append('g');
 const l=group.append('path').attr('d',route).attr('fill','none').attr('stroke',red).attr('stroke-width',dash===14&&gap===8&&route.startsWith('M214')?5:3.2).attr('stroke-dasharray',dash+' '+gap).attr('stroke-linecap','round').attr('opacity',route.startsWith('M214')?.97:.82);
 register(group,l,targets.length);
 if(tip){
 const n=l.node(),len=n.getTotalLength(),a=n.getPointAtLength(len),b=n.getPointAtLength(len-12);
 group.append('path').attr('d','M0 0L-15 -6L-14 6Z').attr('fill',red).attr('opacity',.92).attr('transform','translate('+a.x+' '+a.y+') rotate('+Math.atan2(a.y-b.y,a.x-b.x)*180/Math.PI+')');
 }}
 for(const [x,y] of reference.dots)layer.append('circle').attr('cx',x).attr('cy',y).attr('r',6).attr('fill',red).attr('stroke','#131313').attr('stroke-width',2);
 for(const [x,y] of reference.diamonds)layer.append('path').attr('transform','translate('+x+' '+y+')').attr('d','M0 -8L8 0L0 8L-8 0Z').attr('stroke',red).attr('stroke-width',2.7).attr('fill','#181818');
 for(const [x,y] of reference.rings)layer.append('circle').attr('cx',x).attr('cy',y).attr('r',13).attr('fill','#181818').attr('stroke',red).attr('stroke-width',3);
 for(const [name,x,y] of reference.labels)layer.append('text').attr('x',x).attr('y',y).attr('font-size',20).attr('fill','#eee').attr('text-anchor','middle').attr('stroke','#1b1b1b').attr('stroke-width',9).attr('stroke-linejoin','round').attr('paint-order','stroke').text(name);
}

 function draw(){
 clearTip();targets=[];
 svg.attr('viewBox',tracing?'58.894 0 802.212 680':'0 0 920 680');
 const k=z.k,boxes=[],factor=Math.min(2.2,Math.max(1,850/$('svg').clientWidth));
 labels.selectAll('*').remove();arrows.selectAll('*').remove();cities.selectAll('*').remove();
 const names=new Intl.DisplayNames([MindI18n.language],{type:'region'});
 const routes=tracing?[]:active?[active]:visible,red='#ff5858';
 $('#reference').setAttribute('aria-pressed',String(tracing));$('#catalog').setAttribute('aria-pressed',String(!tracing));
 $('.key').hidden=tracing;$('.key').style.display=tracing?'none':'flex';
 $('.sub').textContent=t(tracing?'traceNote':'guide');
 $('.datebox strong').textContent=tracing?t('allSites'):active?dates(active):visible.length===rows.length?t('allSites'):t('list')+' · '+visible.length;
 function mark(name,xy,capital=false,date=false){
 const [x,y]=p(xy),[u,v]=z.apply([x,y]),size=(capital?12:date?13:14)*factor,w=size*(name.length*.58+1)+(capital?name.length*2:0);
 if(u<0||u>920||v<0||v>680)return;
 for(const offset of capital?[0]:date?[-12,21,-31,40,-50,59]:name==='Kaunas'?[-12,20]:name==='Vilnius'?[22,-10]:[-10,20]){
 const b=v+offset*factor;
 if(u<w/2||u>920-w/2||b<size||b>674||boxes.some(([a,c,h])=>Math.abs(u-a)<(h+w)/2&&Math.abs(b-c)<17*factor))continue;
 boxes.push([u,b,w]);label(capital?labels:cities,[x,y+offset*factor/k],name,size,capital?'#bbb':date?'#ff9292':'#fafafa').attr('letter-spacing',capital?2/k:0).attr('font-weight',date?700:400);break
 }}
 if($('#showDates').checked)for(const r of routes){
 if(single(r)){mark(dates(r),places[r[3]],false,true);continue}
 const l=line(arrows,{type:'LineString',coordinates:coords(r)},'none',0),n=l.node(),mid=n.getPointAtLength(n.getTotalLength()*.45);
 mark(dates(r),p.invert([mid.x,mid.y]),false,true);l.remove()
 }
 const sites=[...new Set(routes.flatMap(anchors))];
 for(const n of sites){
 const [x,y]=p(places[n]),a=cities.append('g').attr('transform','translate('+x+','+y+') scale('+factor/k+')');
 if(routes.some(r=>r[0]===1941&&anchors(r)[0]===n))a.append('path').attr('d','M0,-6L6,0L0,6L-6,0Z').attr('fill','#191919').attr('stroke',red).attr('stroke-width',1.8);
 else a.append('circle').attr('r',4.4).attr('fill',red).attr('stroke','#171717').attr('stroke-width',1.5)
 }
 for(const n of [...new Set(['Moscow','Vilnius','Smolensk','Kaunas','Pskov','Rostov','Gagarin','Vyazma','Dorogobuzh','Vitebsk','Glubokoye',...sites])])if(sites.includes(n))mark(n,places[n]);
 mark(t('crimea').toUpperCase(),[34,45],true);
 if(k>1.8)label(labels,p([18.8,58.3]),t('baltic'),22,'#858585').attr('font-style','italic');
 for(const [code,x,y] of [['RU',47,58],['UA',33.1,48.1],['PL',18,51.3],['BY',28.5,53],['DE',10,51],['GB',-3,54],['FR',2,46.6],['IT',12,43],['ES',-4,40],['FI',26,64],['SE',16,61.8],['NO',8,62],['RO',25,45.7],['TR',34,39],['KZ',56,48],['EE',25,58.7],['LV',25,56.7],['LT',23.1,55.8]])mark(names.of(code).toLocaleUpperCase(MindI18n.language),[x,y],true);
 if(tracing){drawReference();return}
 for(const r of routes){
 const c=red,a=arrows.append('g').attr('cursor','pointer');
 if(single(r)){
 const [x,y]=p(places[r[3]]),rank=routes.filter(v=>v[3]===r[3]).indexOf(r);
 const radius=(8+rank*4)*factor/k;
 const ring=Array.from({length:33},(_,i)=>[x+radius*Math.cos(i*Math.PI/16),y+radius*Math.sin(i*Math.PI/16)]);
 const outline=a.append('path').attr('d','M'+ring.join('L')).attr('fill','none').attr('stroke',era(r)[2]).attr('stroke-width',2*factor/k);
 register(a,outline,rows.indexOf(r));continue
 }
 const shape={type:'LineString',coordinates:coords(r)};

 const under=line(a,shape,'none',6/k),l=under.node().getTotalLength(),s=Math.min(factor/k,l/22);
 const pt=v=>under.node().getPointAtLength(v);
 under.attr('stroke-width',6*s);
 const shaft=line(a,shape,c,2.7*s);
 shaft.attr('stroke-dasharray',r[6]?2*s+' '+5*s:11*s+' '+6*s).attr('stroke-linecap','round').attr('opacity',active?1:.86);
 const tip=pt(Math.max(0,l-5*factor/k)),prev=pt(Math.max(0,l-16*factor/k));
 a.append('path').attr('d','M0,0L-16,-7L-12,0L-16,7Z').attr('transform','translate('+tip.x+','+tip.y+') rotate('+Math.atan2(tip.y-prev.y,tip.x-prev.x)*180/Math.PI+') scale('+s+')').attr('fill',c).attr('stroke',red).attr('stroke-width',1);
 register(a,shaft,rows.indexOf(r))
 }
 }
 function fit(full=false){
 let m=full?d.zoomIdentity.translate(90,35).scale(1.05):home;
 if(!tracing&&!active&&!full&&visible.length){
 const [[x,y],[X,Y]]=path.bounds({type:'MultiPoint',coordinates:visible.flatMap(coords)}),k=Math.min(14,720/(X-x),470/(Y-y));m=d.zoomIdentity.translate(460,340).scale(k).translate(-(X+x)/2,-(Y+y)/2)
 }
 if(active){const [[x,y],[X,Y]]=path.bounds({type:'MultiPoint',coordinates:coords(active)}),k=Math.min(19,680/(X-x),425/(Y-y));m=d.zoomIdentity.translate(460,340).scale(k).translate(-(X+x)/2,-(Y+y)/2)}
 svg.call(zoom.transform,m)
 }
 function pick(r){tracing=false;active=active===r?null:r;panel();fit()}
 function panel(){
 const a=active,box=$('.items'),scroll=box.scrollTop,focus=document.activeElement?.dataset.row;
 $('.summary').innerHTML=a?`<small>${dates(a)} · ${t(kind(a))}</small><br><strong>${tr(actors[a[2]])}</strong><p>${tr(a[4])}</p><a href="${a[5]}" target="_blank" rel="noopener">${t('source')} · ${new URL(a[5]).hostname} ↗</a>`:`<small>${t('list')} &nbsp; ${visible.length} / ${rows.length}</small>`;
 box.innerHTML=visible.map(r=>`<button data-row="${rows.indexOf(r)}" aria-pressed="${r===a}"><strong style="color:${era(r)[2]}">${dates(r)} · ${t(kind(r))}</strong><b>${tr(actors[r[2]])}</b><span>${anchors(r).join(' → ')}</span></button>`).join('')||t('none');
 box.querySelectorAll('button').forEach(b=>b.onclick=()=>pick(rows[b.dataset.row]));
 box.scrollTop=scroll;if(focus)box.querySelector('[data-row="'+focus+'"]')?.focus({preventScroll:true});
 }
 function filter(){tracing=false;
 visible=ordered.filter(r=>($('#kind').value===''||kind(r)===kinds[+$('#kind').value])&&r[1]>=($('#from').value||1026)&&r[0]<=($('#to').value||2026)&&(!$('#force').value||r[2]===+$('#force').value));active=null;panel();fit()
 }
 function localize(){
 if(!root.isConnected)return;
 for(const [sel,key] of [['#reference','reference'],['#catalog','catalog'],['h1','title'],['.sub','sub'],['.note','note'],['#back','back'],['#reset','reset']])$(sel).textContent=t(key);
 for(const [sel,key] of [['svg','title'],['#from','from'],['#to','to'],['#force','who'],['#kind','kinds'],['#ep','all'],['#plus','plus'],['#minus','minus']])$(sel).setAttribute('aria-label',t(key));
 for(const [sel,first,opts] of [['#ep','all',periods.map(e=>e.slice(0,2).join('–'))],['#force','who',actors.map(tr)],['#kind','kinds',kinds.map(t)]]){
 const el=$(sel),value=el.value;el.innerHTML='<option value="">'+t(first)+'</option>'+opts.map((a,i)=>'<option value="'+i+'">'+a+'</option>').join('');el.value=value}
 $('#catalog').textContent=t('catalog')+' · '+rows.length;expand(frame.classList.contains('expanded'));$('.datebox span').textContent=t('showDates');$('.hover-hint').textContent=t('hoverHint');
 $('.key').innerHTML='<span style="color:#ff6969">– – – ➤</span>'+t('land')+'<span style="color:#ff6969">····· ➤</span>'+t('sea')+'<span>◯ '+t('site')+'</span>';
 panel();draw()
 }
 $('#ep').onchange=()=>{const [a,b]=periods[$('#ep').value]||[1026,2026];$('#from').value=a;$('#to').value=b;filter()};
 $('#kind').onchange=$('#force').onchange=filter;$('#from').oninput=$('#to').oninput=()=>{$('#ep').value='';filter()};
 
 $('#plus').onclick=()=>svg.call(zoom.scaleBy,1.5);$('#minus').onclick=()=>svg.call(zoom.scaleBy,1/1.5);
 $('#catalog').onclick=()=>{tracing=false;active=null;panel();fit()};
 $('#reference').onclick=()=>{$('#showDates').checked=false;$('#kind').value=$('#force').value=$('#ep').value='';$('#from').value=1026;$('#to').value=2026;active=null;visible=ordered;tracing=true;panel();fit()};
 $('#reset').onclick=$('#reference').onclick;
 $('#back').onclick=()=>{active=null;panel();fit(true)};$('#showDates').onchange=()=>{if(tracing)$('#catalog').click();else draw()};
 $('#save').onclick=()=>{
 const clone=$('svg').cloneNode(true);clone.querySelectorAll('.campaign-route').forEach(el=>{el.classList.remove('lit');el.removeAttribute('tabindex')});clone.setAttribute('width',920);clone.setAttribute('height',680);
 clone.insertAdjacentHTML('afterbegin','<rect width="920" height="680" fill="#181818"/>');
 const caption=tracing?t('reference'):active?dates(active)+' · '+tr(actors[active[2]])+' · '+active[3].split('/').at(-1):t('title')+' · '+$('#from').value+'–'+$('#to').value;
 if(tracing){clone.setAttribute('viewBox','58.894 0 802.212 720');clone.setAttribute('width',1280);clone.setAttribute('height',1149)}
 clone.insertAdjacentHTML('beforeend','<rect y="642" width="920" height="38" fill="#181818"/><text x="16" y="667" fill="white" font-size="16"></text>');clone.lastChild.textContent=caption;if(tracing){clone.lastChild.setAttribute('x',75);clone.lastChild.setAttribute('y',706);clone.lastChild.previousSibling.setAttribute('y',680)}
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(clone)],{type:'image/svg+xml'}));a.download='atlas.svg';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
 };
 const observer=new ResizeObserver(()=>{if(!root.isConnected){observer.disconnect();return}draw()});observer.observe($('svg'));
 refresh=localize;localize();fit()
};
})();
