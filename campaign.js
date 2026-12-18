(() => {
const d=AtlasGeo,{words,actors,places,rows}=Campaigns;
const periods=[[1026,1499,'#ffb961'],[1500,1799,'#e79cfa'],[1800,1899,'#59e2d4'],[1900,1938,'#94baff'],[1939,1945,'#ff7b71'],[1946,2026,'#ebdf75']];
const era=r=>periods.find(p=>p[1]>=r[0]),dates=r=>r[0]+(r[1]===r[0]?'':'–'+r[1]);
const anchors=r=>r[3].split('/'),coords=r=>anchors(r).map(k=>places[k]);
let world,refresh;
document.addEventListener('mind-language-change',()=>refresh?.());
window.mountCampaigns=async function(){
 const root=document.querySelector('#campaign'),$=s=>root.querySelector(s);
 const tr=s=>s.split('|')[['en','fr','ja','ru'].indexOf(MindI18n.language)],t=k=>tr(words[k]);
 root.innerHTML=`<small>1026 &nbsp; / &nbsp; 2026</small><h1></h1><p class="sub"></p>
 <div class="filters"><select id="ep"></select><select id="force"></select><input id="from" type="number" min="1026" max="2026" value="1026"> – <input id="to" type="number" min="1026" max="2026" value="2026"><button id="reset"></button><button id="save">↓ SVG</button></div>
 <div class="layout"><div class="frame"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 920 680" role="img"></svg><div class="datebox"><strong></strong><label><input id="showDates" type="checkbox"><span></span></label></div><div class="tools"><button id="plus">＋</button><button id="minus">−</button><button id="back"></button><button id="expand">⛶</button></div></div>
 <div class="index"><div class="summary" aria-live="polite"></div><div class="items"></div></div></div><div class="key"></div><p class="note"></p>
 <a href="https://github.com/topojson/world-atlas">Natural Earth 1:50m · World Atlas</a> · <a href="vendor/atlas-LICENSE.txt">D3 / TopoJSON</a>`;
 try{world??=await fetch('data/europe.json?v=2').then(r=>r.json())}catch{root.innerHTML='<button>'+t('error')+'</button>';$('button').onclick=mountCampaigns;return}
 if(!root.isConnected)return;
 const svg=d.select($('svg')),p=d.geoMercator().center([35.7,53.35]).scale(530).translate([460,340]).clipExtent([[-800,-600],[1720,1280]]),path=d.geoPath(p);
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
 const home=d.zoomIdentity.translate(460,340).scale(2.42).translate(-460,-340);
 const labels=g.append('g'),arrows=g.append('g'),cities=g.append('g').attr('pointer-events','none');
 let active=null,visible=rows,z=d.zoomIdentity;
 const zoom=d.zoom().extent([[0,0],[920,680]]).scaleExtent([.7,22]).translateExtent([[-790,-590],[1710,1270]]).on('zoom',e=>{z=e.transform;g.attr('transform',z);draw()});
 svg.call(zoom).on('dblclick.zoom',null);
 function label(parent,xy,str,size,fill){
 return parent.append('text').attr('x',xy[0]).attr('y',xy[1]).attr('text-anchor','middle').attr('font-size',size/z.k).attr('fill',fill).attr('stroke','#191919').attr('stroke-width',5/z.k).attr('stroke-linejoin','round').attr('paint-order','stroke').attr('stroke-linejoin','round').text(str)
 }
 function draw(){
 const k=z.k,boxes=[],factor=Math.min(2.2,Math.max(1,850/$('svg').clientWidth));
 labels.selectAll('*').remove();arrows.selectAll('*').remove();cities.selectAll('*').remove();
 const names=new Intl.DisplayNames([MindI18n.language],{type:'region'});
 const routes=active?[active]:visible,red='#ff5858';
 $('.datebox strong').textContent=active?dates(active):visible.length===rows.length?t('allSites'):t('list')+' · '+visible.length;
 function mark(name,xy,capital=false,date=false){
 const [x,y]=p(xy),[u,v]=z.apply([x,y]),size=(capital?12:date?13:14)*factor,w=size*(name.length*.58+1)+(capital?name.length*2:0);
 if(u<0||u>920||v<0||v>680)return;
 for(const offset of capital?[0]:date?[-12,21,-31,40,-50,59]:name==='Kaunas'?[-12,20]:name==='Vilnius'?[22,-10]:[-10,20]){
 const b=v+offset*factor;
 if(u<w/2||u>920-w/2||b<size||b>674||boxes.some(([a,c,h])=>Math.abs(u-a)<(h+w)/2&&Math.abs(b-c)<17*factor))continue;
 boxes.push([u,b,w]);label(capital?labels:cities,[x,y+offset*factor/k],name,size,capital?'#bbb':date?'#ff9292':'#fafafa').attr('letter-spacing',capital?2/k:0).attr('font-weight',date?700:400);break
 }}
 if($('#showDates').checked)for(const r of routes){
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
 for(const [code,x,y] of [['RU',47,58],['UA',31,48.2],['PL',18,51.3],['BY',28,52.25],['DE',10,51],['GB',-3,54],['FR',2,46.6],['IT',12,43],['ES',-4,40],['FI',26,64],['SE',16,61.8],['NO',8,62],['RO',25,45.7],['TR',34,39],['KZ',56,48],['EE',25,58.7],['LV',25,56.7],['LT',23.1,55.8]])mark(names.of(code).toLocaleUpperCase(MindI18n.language),[x,y],true);
 for(const r of active?[active]:visible){
 const shape={type:'LineString',coordinates:coords(r)},c=red,a=arrows.append('g').attr('cursor','pointer').on('click',()=>pick(r));
 a.append('title').text(dates(r)+' · '+tr(actors[r[2]])+' · '+r[3]);
 const under=line(a,shape,'none',6/k),l=under.node().getTotalLength(),s=Math.min(factor/k,l/22);
 const pt=v=>under.node().getPointAtLength(v);
 under.attr('stroke-width',6*s);
 const shaft=line(a,shape,c,2.7*s);
 shaft.attr('stroke-dasharray',r[6]?2*s+' '+5*s:11*s+' '+6*s).attr('stroke-linecap','round').attr('opacity',active?1:.86);
 const tip=pt(Math.max(0,l-5*factor/k)),prev=pt(Math.max(0,l-16*factor/k));
 a.append('path').attr('d','M0,0L-16,-7L-12,0L-16,7Z').attr('transform','translate('+tip.x+','+tip.y+') rotate('+Math.atan2(tip.y-prev.y,tip.x-prev.x)*180/Math.PI+') scale('+s+')').attr('fill',c).attr('stroke',red).attr('stroke-width',1);
 line(a,shape,'transparent',13/k)
 }
 }
 function fit(full=false){
 let m=full?d.zoomIdentity.translate(90,35).scale(1.05):home;
 if(!active&&!full&&visible.length&&visible.length<rows.length){
 const [[x,y],[X,Y]]=path.bounds({type:'MultiLineString',coordinates:visible.map(coords)}),k=Math.min(14,720/(X-x),470/(Y-y));m=d.zoomIdentity.translate(460,340).scale(k).translate(-(X+x)/2,-(Y+y)/2)
 }
 if(active){const [[x,y],[X,Y]]=path.bounds({type:'LineString',coordinates:coords(active)}),k=Math.min(19,680/(X-x),425/(Y-y));m=d.zoomIdentity.translate(460,340).scale(k).translate(-(X+x)/2,-(Y+y)/2)}
 svg.call(zoom.transform,m)
 }
 function pick(r){active=active===r?null:r;panel();fit()}
 function panel(){
 const a=active,box=$('.items'),scroll=box.scrollTop,focus=document.activeElement?.dataset.row;
 $('.summary').innerHTML=a?`<small>${dates(a)}</small><br><strong>${tr(actors[a[2]])}</strong><p>${tr(a[4])}</p><a href="${a[5]}" target="_blank" rel="noopener">${t('source')} · ${new URL(a[5]).hostname} ↗</a>`:`<small>${t('list')} &nbsp; ${visible.length} / ${rows.length}</small>`;
 box.innerHTML=visible.map(r=>`<button data-row="${rows.indexOf(r)}" aria-pressed="${r===a}"><strong style="color:${era(r)[2]}">${dates(r)}</strong><b>${tr(actors[r[2]])}</b><span>${anchors(r).join(' → ')}</span></button>`).join('')||t('none');
 box.querySelectorAll('button').forEach(b=>b.onclick=()=>pick(rows[b.dataset.row]));
 box.scrollTop=scroll;if(focus)box.querySelector('[data-row="'+focus+'"]')?.focus({preventScroll:true});
 }
 function filter(){
 visible=rows.filter(r=>r[1]>=($('#from').value||1026)&&r[0]<=($('#to').value||2026)&&(!$('#force').value||r[2]===+$('#force').value));active=null;panel();fit()
 }
 function localize(){
 if(!root.isConnected)return;
 for(const [sel,key] of [['h1','title'],['.sub','sub'],['.note','note'],['#back','back'],['#reset','reset']])$(sel).textContent=t(key);
 for(const [sel,key] of [['svg','title'],['#from','from'],['#to','to'],['#force','who'],['#ep','all'],['#plus','plus'],['#minus','minus']])$(sel).setAttribute('aria-label',t(key));
 for(const [sel,first,opts] of [['#ep','all',periods.map(e=>e.slice(0,2).join('–'))],['#force','who',actors.map(tr)]]){
 const el=$(sel),value=el.value;el.innerHTML='<option value="">'+t(first)+'</option>'+opts.map((a,i)=>'<option value="'+i+'">'+a+'</option>').join('');el.value=value}
 expand(frame.classList.contains('expanded'));$('.datebox span').textContent=t('showDates');
 $('.key').innerHTML='<span style="color:#ff6969">– – – ➤</span>'+t('land')+'<span style="color:#ff6969">····· ➤</span>'+t('sea');
 panel();draw()
 }
 $('#ep').onchange=()=>{const [a,b]=periods[$('#ep').value]||[1026,2026];$('#from').value=a;$('#to').value=b;filter()};
 $('#force').onchange=filter;$('#from').oninput=$('#to').oninput=()=>{$('#ep').value='';filter()};
 $('#reset').onclick=()=>{$('#showDates').checked=false;$('#force').value=$('#ep').value='';$('#ep').onchange()};
 $('#plus').onclick=()=>svg.call(zoom.scaleBy,1.5);$('#minus').onclick=()=>svg.call(zoom.scaleBy,1/1.5);
 $('#back').onclick=()=>{active=null;panel();fit(true)};$('#showDates').onchange=draw;
 $('#save').onclick=()=>{
 const clone=$('svg').cloneNode(true);clone.setAttribute('width',920);clone.setAttribute('height',680);
 clone.insertAdjacentHTML('afterbegin','<rect width="920" height="680" fill="#181818"/>');
 const caption=active?dates(active)+' · '+tr(actors[active[2]]):t('title')+' · '+$('#from').value+'–'+$('#to').value;
 clone.insertAdjacentHTML('beforeend','<rect y="642" width="920" height="38" fill="#181818"/><text x="16" y="667" fill="white" font-size="16"></text>');clone.lastChild.textContent=caption;
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(clone)],{type:'image/svg+xml'}));a.download='atlas.svg';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
 };
 const observer=new ResizeObserver(()=>{if(!root.isConnected){observer.disconnect();return}draw()});observer.observe($('svg'));
 refresh=localize;localize();fit()
};
})();
