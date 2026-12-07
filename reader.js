Object.assign(refs,{
 activation:['정책','농촌특화지구 활성화 방안','농림축산식품부 농촌공간계획과','2026.07 정책자료','#topic-district','유형별 육성 방향, 인·허가 의제, 주민협정, 사후관리, 합천 지정 사례'],
 energy:['기술 참고','재생에너지지구 계획과 영농형 태양광','국립농업과학원 농촌환경안전과','기술보급서 시리즈 2 · 검토용 초안','#topic-energy','농지법, GIS, 후보지 분석, 전력 수요, 농업진흥지역, 집적화와 현장 점검'],
 activationSource:['정책','농촌특화지구 활성화 방안 발표자료','농림축산식품부','2026.07.20','https://www.mafra.go.kr/bbs/home/792/578494/artclView.do','부처 발표와 첨부자료에서 정책 방향을 확인한다.'],
 hapcheon:['사례','합천군 농촌특화지구 지정 고시','합천군','2026.07','https://smart.hc.go.kr/mobile/contents/mobile/alm/04/alm.01.001.motion?bmode=gosiDetail&ijAllimSeq=44032','농촌융복합산업지구와 농촌마을보호지구의 실제 지정 내용을 확인한다.'],
 farmLaw:['법령','농지법','국가법령정보센터','현행 법령','https://www.law.go.kr/법령/농지법','후보지의 농지 이용, 전용과 타용도 일시사용허가 근거를 검토한다.']
});
const levels=['법령','지침','사례','분석자료'];
const levelOf=k=>({'공간·통계':'분석자료','정책':'지침','기술 참고':'지침'}[refs[k][0]]||refs[k][0]);
const levelMenu=()=>'<div class="level-links">'+levels.map(t=>'<a href="#library?type='+t+'">'+t+'</a>').join('')+'</div>';
function libraryGroups(keys){
 return levels.map(t=>{const group=keys.filter(k=>levelOf(k)===t);return group.length?section(t,t==='지침'?'<small>수립지침 · 정책 및 기술 참고자료</small>':'')+records(group,true):''}).join('')||'<p>검색 조건에 맞는 자료가 없습니다.</p>';
}
const chapter=(t,b)=>'<details class="topic-chapter"><summary>'+t+'</summary>'+b+'</details>';
function topicPage(id){
 const energy=id==='topic-energy',k=energy?'energy':'activation',r=refs[k];
 const guides=energy?
 chapter('Ⅰ~Ⅲ장 · 에너지 전환과 입지 제도','<p>마을 단위 에너지 전환 사례를 살펴보고 후보 필지의 농지 구분, 타용도 일시사용허가, 해당 시·군 조례상 이격 기준을 대조합니다.</p>')+
 chapter('Ⅳ장 · 마을 체크리스트','<p>경작 주체와 영농 지속 여부, 주민 참여 방식, 전력 수요와 계통 연결 여건을 기록합니다. 공간 분석 뒤 현장에서 확인할 항목을 구분합니다.</p>')+
 chapter('Ⅴ장 · GIS 후보지 도출',table(['분석 순서','검토 내용','산출물'],[['입지 제약 확인','보호구역·토지이용 규제와 지형 조건을 농경지에 중첩','제약 조건별 도면'],['후보군 도출','연접 농경지를 묶어 시나리오의 최소 면적 적용','후보군 면적표'],['전력 수요 비교','수요 격자와 교차해 후보군의 분포 비교','대안별 후보지 지도']])) :
 chapter('Ⅰ~Ⅲ장 · 지구 도입 배경과 목표','<p>주거지와 산업시설의 입지 갈등을 진단하고, 정주환경 보호와 산업 육성 중 해당 지역이 해결할 과제를 설정합니다.</p>')+
 chapter('Ⅳ장 · 지정과 운영','<p>유사 지구와의 연계, 지정 기준, 인·허가 의제, 농지전용 권한, 주민협정과 사후관리를 검토합니다. 정책방안의 추진 일정과 개별 법령의 시행일을 대조하세요.</p>')+
 chapter('Ⅴ~Ⅵ장 · 8개 유형별 방향과 추진 일정',table(['계획 목적','검토할 지구 유형'],[['주거환경 보호','농촌마을보호지구'],['산업 입지와 집적','농촌산업지구 · 축산지구 · 농촌융복합산업지구'],['에너지 전환','재생에너지지구'],['경관·유산·특화작물 관리','경관농업지구 · 농업유산지구 · 특성화농업지구']]));
 return title(r[1],r[2]+' · '+r[3])+section('법령')+records(energy?['district','decree','farmLaw']:['district','decree'])+section('지침')+records(energy?['basic','impl']:['basic','impl','activationSource'])+'<h3>장별 참고사항</h3>'+guides+section('사례')+(energy?'<h3>Ⅴ~Ⅵ장 · 기술보급서의 가상 시나리오</h3><p>전력사용량 상·하위 25% 격자에서 각각 5ha 이상 농경지 군집을 선별했습니다. 이 면적과 분위수는 초안에서 설정한 분석 조건입니다.</p>'+table(['전력 수요 조건','후보군 수','농경지 면적'],[['상위 25%','134개','1,831.9ha'],['하위 25%','58개','753.33ha']])+'<p>모델 1은 영농형 시설 중심, 모델 2는 다른 태양광 시설까지 포함해 지구 경계 대안을 검토합니다.</p>':'<p>합천군이 2026년 7월 지정한 농촌융복합산업지구와 농촌마을보호지구의 위치·범위를 고시에서 확인할 수 있습니다.</p>'+records(['hapcheon']))+'<p><a href="#forum?new=1&ref='+k+'">이 자료 업데이트 요청</a></p>';
}
