const planPlaces = [
  {
    "name": "횡성군",
    "year": 2025,
    "url": "https://state.gwd.go.kr/road/pressrelease?seq=7268",
    "source": "강원특별자치도 · 2025.12.19 기본계획 승인",
    "province": "강원특별자치도",
    "lon": 127.984,
    "lat": 37.492
  },
  {
    "name": "인제군",
    "year": 2026,
    "url": "https://www.inje.go.kr/portal/adm/bulletin?articleSeq=250213",
    "source": "인제군 · 2026.05.28 기본계획 승인 고시",
    "province": "강원특별자치도",
    "lon": 128.17,
    "lat": 38.069
  },
  {
    "name": "평창군",
    "year": 2026,
    "url": "https://www.pc.go.kr/portal/government/government-notification?noticeMgrNo=41694",
    "source": "평창군 · 2026.05.29 기본계획 승인 고시",
    "province": "강원특별자치도",
    "lon": 128.39,
    "lat": 37.371
  },
  {
    "name": "문경시",
    "year": 2026,
    "url": "https://www.gbmg.go.kr/portal/saeol/gosi/view.do?mId=0301060000&notAncmtMgtNo=43925",
    "source": "문경시 · 제2026-691호 기본계획 공고",
    "province": "경상북도",
    "lon": 128.187,
    "lat": 36.586
  },
  {
    "name": "의령군",
    "year": 2026,
    "url": "https://www.uiryeong.go.kr/board/view.uiryeong?boardId=BBS_0000070&dataSid=316445&gosiNo=35499&menuCd=DOM_000000203003001001&startPage=1",
    "source": "의령군 · 농촌공간 재구조화 및 재생 기본계획 공고",
    "province": "경상남도",
    "lon": 128.261,
    "lat": 35.322
  },
  {
    "name": "합천군",
    "year": 2026,
    "url": "https://www.mafra.go.kr/bbs/home/792/578474/artclView.do",
    "source": "농림축산식품부 · 2026년 2월 기본계획 수립 확인",
    "province": "경상남도",
    "lon": 128.165,
    "lat": 35.567
  },
  {
    "name": "상주시",
    "year": null,
    "url": "https://www.mafra.go.kr/bbs/home/792/598064/download.do#page=2",
    "source": "농림축산식품부 · 2026년 5월 완료 시·군 명단",
    "province": "경상북도",
    "lon": 128.159,
    "lat": 36.411
  },
  {
    "name": "양산시",
    "year": null,
    "url": "https://www.mafra.go.kr/bbs/home/792/598064/download.do#page=2",
    "source": "농림축산식품부 · 2026년 5월 완료 시·군 명단",
    "province": "경상남도",
    "lon": 129.038,
    "lat": 35.335
  },
  {
    "name": "산청군",
    "year": null,
    "url": "https://www.mafra.go.kr/bbs/home/792/598064/download.do#page=2",
    "source": "농림축산식품부 · 2026년 5월 완료 시·군 명단",
    "province": "경상남도",
    "lon": 127.873,
    "lat": 35.415
  },
  {
    "name": "함양군",
    "year": null,
    "url": "https://www.mafra.go.kr/bbs/home/792/598064/download.do#page=2",
    "source": "농림축산식품부 · 2026년 5월 완료 시·군 명단",
    "province": "경상남도",
    "lon": 127.725,
    "lat": 35.52
  },
  {
    "name": "순창군",
    "year": 2025,
    "url": "https://www.mafra.go.kr/bbs/home/792/591652/download.do#page=1",
    "source": "농림축산식품부 · 5개 시군 농촌공간 기본계획 수립·발표",
    "province": "전북특별자치도",
    "lon": 127.1375,
    "lat": 35.3745
  },
  {
    "name": "나주시",
    "year": 2025,
    "url": "https://www.mafra.go.kr/bbs/home/792/591652/download.do#page=1",
    "source": "농림축산식품부 · 5개 시군 농촌공간 기본계획 수립·발표",
    "province": "전라남도",
    "lon": 126.7109,
    "lat": 35.0159
  },
  {
    "name": "신안군",
    "year": 2025,
    "url": "https://www.mafra.go.kr/bbs/home/792/591652/download.do#page=1",
    "source": "농림축산식품부 · 5개 시군 농촌공간 기본계획 수립·발표",
    "province": "전라남도",
    "lon": 126.3515,
    "lat": 34.8335
  },
  {
    "name": "당진시",
    "year": 2025,
    "url": "https://www.mafra.go.kr/bbs/home/792/591652/download.do#page=1",
    "source": "농림축산식품부 · 5개 시군 농촌공간 기본계획 수립·발표",
    "province": "충청남도",
    "lon": 126.6458,
    "lat": 36.8898
  },
  {
    "name": "부여군",
    "year": 2025,
    "url": "https://www.mafra.go.kr/bbs/home/792/591652/download.do#page=1",
    "source": "농림축산식품부 · 5개 시군 농촌공간 기본계획 수립·발표",
    "province": "충청남도",
    "lon": 126.9098,
    "lat": 36.2757
  },
  {
    "name": "남원시",
    "year": 2026,
    "url": "https://www.jeonbuk.go.kr/newsroom/board/view.jeonbuk?boardId=BBS_0000090&dataSid=664810&menuCd=DOM_000001101000000000&paging=ok&startPage=1",
    "source": "전북특별자치도 · 남원·임실·순창 기본계획 수립 완료 발표",
    "province": "전북특별자치도",
    "lon": 127.3904,
    "lat": 35.4164
  },
  {
    "name": "임실군",
    "year": 2026,
    "url": "https://www.jeonbuk.go.kr/newsroom/board/view.jeonbuk?boardId=BBS_0000090&dataSid=664810&menuCd=DOM_000001101000000000&paging=ok&startPage=1",
    "source": "전북특별자치도 · 남원·임실·순창 기본계획 수립 완료 발표",
    "province": "전북특별자치도",
    "lon": 127.2891,
    "lat": 35.6178
  },
  {
    "name": "계룡시",
    "year": 2026,
    "url": "https://www.gyeryong.go.kr/kr/html/sub03/030102.html?mng_no=e560318a2092b4bae16686971e6b6b77&mode=V",
    "source": "계룡시 공고 제2026-586호",
    "province": "충청남도",
    "lon": 127.2486,
    "lat": 36.2745
  },
  {
    "name": "여수시",
    "year": 2026,
    "url": "https://www.yeosu.go.kr/www/govt/news/notify/new_notifys/new_notify?idx=78548&mode=view",
    "source": "여수시 고시 제2026-151호",
    "province": "전라남도",
    "lon": 127.6622,
    "lat": 34.7604
  },
  {
    "name": "공주시",
    "year": 2026,
    "url": "https://www.mafra.go.kr/bbs/home/792/578179/artclView.do",
    "source": "농림축산식품부 · 2026년 5월 수립 완료 시·군",
    "province": "충청남도",
    "lon": 127.119,
    "lat": 36.4466
  },
  {
    "name": "홍성군",
    "year": 2026,
    "url": "https://www.mafra.go.kr/bbs/home/792/578179/artclView.do",
    "source": "농림축산식품부 · 2026년 5월 수립 완료 시·군",
    "province": "충청남도",
    "lon": 126.6608,
    "lat": 36.6014
  },
  {
    "name": "충주시",
    "year": 2026,
    "url": "https://www.mafra.go.kr/bbs/home/792/578179/artclView.do",
    "source": "농림축산식품부 · 2026년 5월 수립 완료 시·군",
    "province": "충청북도",
    "lon": 127.9259,
    "lat": 36.9911
  },
  {
    "name": "청주시",
    "year": 2026,
    "url": "https://www.mafra.go.kr/bbs/home/792/578179/artclView.do",
    "source": "농림축산식품부 · 2026년 5월 수립 완료 시·군",
    "province": "충청북도",
    "lon": 127.488,
    "lat": 36.642
  },
  {
    "name": "영동군",
    "year": 2026,
    "url": "https://www.mafra.go.kr/bbs/home/792/578179/artclView.do",
    "source": "농림축산식품부 · 2026년 5월 수립 완료 시·군",
    "province": "충청북도",
    "lon": 127.7834,
    "lat": 36.1749
  },
  {
    "name": "괴산군",
    "year": null,
    "url": "https://www.mafra.go.kr/bbs/home/792/578179/artclView.do",
    "source": "농림축산식품부 · 2026년 5월 완료 확인, 정확한 수립 연도 미확인",
    "province": "충청북도",
    "lon": 127.7867,
    "lat": 36.8154
  },
  {
    "name": "음성군",
    "year": 2026,
    "url": "https://www.mafra.go.kr/bbs/home/792/578179/artclView.do",
    "source": "농림축산식품부 · 2026년 5월 수립 완료 시·군",
    "province": "충청북도",
    "lon": 127.6906,
    "lat": 36.9402
  },
  {
    "name": "아산시",
    "year": 2026,
    "url": "https://asan.go.kr/main/cms/?PageNo=116&m_mode=view&mgt_no=79143&no=482",
    "source": "아산시 · 제2026-2296호 기본계획 수립 공고",
    "province": "충청남도",
    "lon": 127.002,
    "lat": 36.79
  }
];
