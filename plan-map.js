const targetSource='https://www.mafra.go.kr/bbs/home/791/577400/download.do#page=24';
function planHome(){
 return `<div class="plan-title"><div><span class="eyebrow">농촌공간 재구조화 및 재생 기본계획</span><h1>전국 농촌 시·군 기본계획 지도</h1><p>대상 139곳 중 공식 자료로 수립을 확인한 곳은 ${planPlaces.length}곳입니다. 지역을 선택하면 수립 연도와 근거 자료를 볼 수 있습니다.</p></div></div>
 <section id="plan-map" aria-label="전국 기본계획 대상 지도"><div class="mapboard"><svg class="peninsula" viewBox="64 250 362 392" role="group" aria-label="남한 기본계획 수립 대상 시·군 경계"></svg><span class="north-mark">N<br>▴</span><div class="keybox"><span><i style="background:#bdcfa9"></i>대상·수립 미확인</span><span><i style="background:#a96329"></i>2025년</span><span><i style="background:#247669"></i>2026년</span><span><i style="background:#747293"></i>완료·연도 미확인</span></div></div>
 <div class="indexpanel"><div class="indexhead"><h2>대상 시·군 찾기</h2><span class="mapcount"></span></div><div class="map-filter"><label>수립 현황<select id="plan-year"><option value="">전체 대상</option><option value="done">수립 확인 전체</option><option value="2025">2025년 수립</option><option value="2026">2026년 수립</option><option value="u">완료·연도 미확인</option><option value="pending">수립 미확인</option></select></label><label>지역 검색<input id="plan-find" type="search" placeholder="시·도 또는 시·군"></label></div><div class="map-list" aria-label="대상 목록"></div><div class="map-detail" aria-live="polite"></div></div></section>
 <details class="map-notes"><summary>대상 선정 기준과 자료 출처</summary><p><a href="${targetSource}" target="_blank" rel="noopener">농림축산식품부 기본방침 24쪽</a>의 도농복합시 57곳과 군 82곳을 기준으로 읍·면을 포함하는 시·군을 표시했습니다. 면 색상은 시·군 전체 관할 경계를 나타냅니다.</p><p>수립 미확인은 확보한 공식 자료에서 완료를 확인하지 못했다는 뜻입니다. 계획기간 시작 연도와 수립 연도는 다를 수 있습니다. <a href="https://www.mafra.go.kr/bbs/home/792/598064/download.do#page=2">농식품부 완료 명단</a></p><p>개략 경계 · <a href="${koreaGeo.creditUrl}">geoBoundaries (2020)</a> · <a href="${koreaGeo.licenseUrl}">CC BY 3.0</a> · 영광군 <a href="https://github.com/southkorea/southkorea-maps/tree/master/kostat/2013">통계청 2013 경계</a>. 경계는 전국 현황 열람용입니다.</p></details>`;
}
function mountPlanMap(){
 const root=document.querySelector('#plan-map'), get=s=>root.querySelector(s);
 const svg=get('svg'),list=get('.map-list'),detail=get('.map-detail'),year=get('#plan-year'),search=get('#plan-find');
 const key=r=>r.province+' '+r.name, plans=new Map(planPlaces.map(r=>[key(r),r]));
 const ordered=[...targetAreas].sort((a,b)=>a.name.localeCompare(b.name,'ko')||a.province.localeCompare(b.province,'ko'));
 const status=r=>{const p=plans.get(key(r));return p?String(p.year||'u'):'pending'};
 const labels={pending:'수립 미확인',u:'완료·연도 미확인',2025:'2025년 수립',2026:'2026년 수립'};
 const colors={pending:'#bdcfa9',u:'#747293',2025:'#a96329',2026:'#247669'};
 let selected=ordered.find(r=>r.name==='순창군');
 function paint(){
  const term=search.value.replace(/\s/g,'');
  const hits=ordered.filter(r=>key(r).replace(/\s/g,'').includes(term)&&(!year.value||(year.value==='done'?status(r)!=='pending':year.value===status(r))));
  if(!hits.includes(selected))selected=hits[0];
  const visible=new Set(hits), targets=new Set(ordered);
  const path=r=>{const target=targets.has(r),on=visible.has(r),name=key(r);return '<path d="'+r.d+'" fill="'+(target?colors[status(r)]:'#e7e7df')+'" fill-opacity="'+(target&&!on?'.30':'1')+'" stroke="'+(selected===r?'#203e31':'#fffcf2')+'" stroke-width="'+(selected===r?1.45:0.5)+'" '+(on?'class="target-area" data-place="'+name+'"':'')+'><title>'+name+(target?' · '+labels[status(r)]:'')+'</title></path>'};
  svg.innerHTML=boundaries.filter(r=>r!==selected).map(path).join('')+(selected?path(selected):'')+'<text x="88" y="440" class="sea-name">서 해</text><text x="355" y="385" class="sea-name">동 해</text>';
  get('.mapcount').textContent=hits.length+' / '+ordered.length+'곳';
  list.innerHTML=hits.map(r=>'<button class="map-row" data-place="'+key(r)+'" aria-pressed="'+(selected===r)+'"><i style="background:'+colors[status(r)]+'"></i><strong>'+r.name+'</strong><small>'+r.province+'</small><b>'+labels[status(r)]+'</b></button>').join('')||'<p>조건에 맞는 지역이 없습니다.</p>';
  const p=selected&&plans.get(key(selected));
  detail.innerHTML=selected?'<small>'+selected.province+'</small><h3>'+selected.name+' <span>'+labels[status(selected)]+'</span></h3>'+(p?'<a target="_blank" rel="noopener" href="'+esc(p.url)+'">'+esc(p.source)+'</a>'+(p.extraUrl?' · <a href="'+esc(p.extraUrl)+'" target="_blank" rel="noopener">연도 근거</a>':''):'공식 수립 자료 확인 전입니다.'):'검색어 또는 수립 현황을 변경하세요.';
 }
 root.onclick=e=>{const b=e.target.closest('[data-place]');if(!b)return;selected=ordered.find(r=>key(r)===b.dataset.place);const mapClick=svg.contains(b);paint();const row=list.querySelector('[aria-pressed=true]');if(mapClick&&row)list.scrollTop=row.offsetTop-list.clientHeight/2;else row?.focus({preventScroll:true})};
 year.onchange=search.oninput=()=>{paint();list.scrollTop=0};paint();
}
