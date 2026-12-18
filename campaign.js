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
 <div class="layout"><div class="frame"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 920 680" role="img"></svg><div class="tools"><button id="plus">＋</button><button id="minus">−</button><button id="back"></button></div></div>
 <div class="index"><div class="summary" aria-live="polite"></div><div class="items"></div></div></div><div class="key"></div><p class="note"></p>
 <a href="https://github.com/topojson/world-atlas">Natural Earth 1:50m · World Atlas</a> · <a href="vendor/atlas-LICENSE.txt">D3 / TopoJSON</a>`;
 try{world??=await fetch('data/europe.json').then(r=>r.json())}catch{root.innerHTML='<button>'+t('error')+'</button>';$('button').onclick=mountCampaigns;return}
 if(!root.isConnected)return;
 const svg=d.select($('svg')),p=d.geoConicConformal().parallels([43,65]).rotate([-26,0]).center([0,55]).scale(1020).translate([460,332]).clipExtent([[-800,-600],[1720,1280]]),path=d.geoPath(p);
 const g=svg.append('g'),line=(a,shape,c,w)=>a.append('path').attr('d',path(shape)).attr('fill','none').attr('stroke',c).attr('stroke-width',w).attr('stroke-linejoin','round');
 svg.attr('style','background:#131e2c;font-family:Arial,sans-serif');
 line(g,d.geoGraticule().extent([[-60,20],[100,83]]).step([10,5])(),'#253445',.65);
 const countries=d.feature(world,world.objects.countries).features;
 for(const f of countries)line(g,f,f.id==='643'?'#ad8991':'#5a7184',.8).attr('fill',f.id==='643'?'#543e4a':'#2d4051');
 const labels=g.append('g'),arrows=g.append('g'),cities=g.append('g').attr('pointer-events','none');
 let active=null,visible=rows,z=d.zoomIdentity;
 const zoom=d.zoom().extent([[0,0],[920,680]]).scaleExtent([.7,22]).translateExtent([[-790,-590],[1710,1270]]).on('zoom',e=>{z=e.transform;g.attr('transform',z);draw()});
 svg.call(zoom).on('dblclick.zoom',null);
 function label(parent,xy,str,size,fill){
 return parent.append('text').attr('x',xy[0]).attr('y',xy[1]).attr('text-anchor','middle').attr('font-size',size/z.k).attr('fill',fill).attr('stroke','#17202b').attr('stroke-width',3/z.k).attr('paint-order','stroke').attr('stroke-linejoin','round').text(str)
 }
 function draw(){
 const k=z.k,boxes=[],factor=Math.min(2.2,Math.max(1,850/$('svg').clientWidth));
 labels.selectAll('*').remove();arrows.selectAll('*').remove();cities.selectAll('*').remove();
 const names=new Intl.DisplayNames([MindI18n.language],{type:'region'});
 function mark(name,xy,capital=false){
 const [x,y]=p(xy),[u,v]=z.apply([x,y]),size=(capital?13:14)*factor,w=size*(name.length*.58+1);
 if(u<0||u>920||v<0||v>680)return;
 if(!capital)cities.append('circle').attr('cx',x).attr('cy',y).attr('r',3/k).attr('fill','#fff').attr('stroke','#142434').attr('stroke-width',1/k);
 for(const offset of capital?[0]:[-9*factor,19*factor]){
 const b=v+offset;
 if(boxes.some(([a,c,h])=>Math.abs(u-a)<(h+w)/2&&Math.abs(b-c)<17*factor))continue;
 boxes.push([u,b,w]);label(capital?labels:cities,[x,y+offset/k],name,size,capital?'#abc0cf':'#f6f7fa');break
 }}
 const main=['Moscow','Pskov','St Petersburg','Smolensk','Rostov','Arkhangelsk','Murmansk','Vilnius','Kyiv','Warsaw','Berlin','Helsinki','Stockholm','Astrakhan','Novgorod','Minsk','Riga','Bryansk'];
 [...new Set([...(active?anchors(active).reverse():[]),...main,...(k>1.45?visible.flatMap(anchors):[])])].forEach(n=>mark(n,places[n]));
 for(const [code,x,y] of [['RU',47,58],['UA',31,48],['PL',18,51.3],['BY',28,52.65],['DE',10,51],['GB',-3,54],['FR',2,46.6],['IT',12,43],['ES',-4,40],['FI',26,64],['SE',16,61.8],['NO',8,62],['RO',25,45.7],['TR',34,39],['KZ',56,48],['EE',25,58.7],['LV',25,56.7],['LT',23.6,55.3]])mark(names.of(code).toLocaleUpperCase(MindI18n.language),[x,y],true);
 for(const r of active?[active]:visible){
 const shape={type:'LineString',coordinates:coords(r)},c=era(r)[2],a=arrows.append('g').attr('cursor','pointer').on('click',()=>pick(r));
 a.append('title').text(dates(r)+' · '+tr(actors[r[2]])+' · '+r[3]);
 const under=line(a,shape,'#121b27',6/k),l=under.node().getTotalLength(),s=Math.min(factor/k,l/18);
 const pt=v=>under.node().getPointAtLength(v),end=pt(l),near=pt(l-9*s),start=pt(0);
 under.attr('stroke-width',6*s);
 const shaft=line(a,shape,c,3.8*s);
 if(r[6])shaft.attr('stroke-dasharray',7*s+' '+4*s);
 a.append('circle').attr('cx',start.x).attr('cy',start.y).attr('r',4*s).attr('fill',c);
 a.append('path').attr('d','M0,0L-16,-7L-12,0L-16,7Z').attr('transform','translate('+end.x+','+end.y+') rotate('+Math.atan2(end.y-near.y,end.x-near.x)*180/Math.PI+') scale('+s+')').attr('fill',c).attr('stroke','#152132').attr('stroke-width',1);
 line(a,shape,'transparent',13/k)
 }
 }
 function fit(){
 let m=d.zoomIdentity;
 if(active){const [[x,y],[X,Y]]=path.bounds({type:'LineString',coordinates:coords(active)}),k=Math.min(19,680/(X-x),425/(Y-y));m=m.translate(460,340).scale(k).translate(-(X+x)/2,-(Y+y)/2)}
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
 $('.key').innerHTML=periods.map(([a,b,c])=>'<span><i style="background:'+c+'"></i>'+a+'–'+b+'</span>').join('')+'<span>━━ '+t('land')+'</span><span>┄┄ '+t('sea')+'</span>';
 panel();draw()
 }
 $('#ep').onchange=()=>{const [a,b]=periods[$('#ep').value]||[1026,2026];$('#from').value=a;$('#to').value=b;filter()};
 $('#force').onchange=filter;$('#from').oninput=$('#to').oninput=()=>{$('#ep').value='';filter()};
 $('#reset').onclick=()=>{$('#force').value=$('#ep').value='';$('#ep').onchange()};
 $('#plus').onclick=()=>svg.call(zoom.scaleBy,1.5);$('#minus').onclick=()=>svg.call(zoom.scaleBy,1/1.5);
 $('#back').onclick=()=>{active=null;panel();fit()};
 $('#save').onclick=()=>{
 const clone=$('svg').cloneNode(true);clone.setAttribute('width',920);clone.setAttribute('height',680);
 clone.insertAdjacentHTML('afterbegin','<rect width="920" height="680" fill="#131e2c"/>');
 const caption=active?dates(active)+' · '+tr(actors[active[2]]):t('title')+' · '+$('#from').value+'–'+$('#to').value;
 clone.insertAdjacentHTML('beforeend','<rect y="642" width="920" height="38" fill="#131e2c"/><text x="16" y="667" fill="white" font-size="16"></text>');clone.lastChild.textContent=caption;
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(clone)],{type:'image/svg+xml'}));a.download='atlas.svg';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
 };
 const observer=new ResizeObserver(()=>{if(!root.isConnected){observer.disconnect();return}draw()});observer.observe($('svg'));
 refresh=localize;localize()
};
})();
