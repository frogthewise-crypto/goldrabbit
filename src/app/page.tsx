"use client";
import { useState } from "react";

export default function Home() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const features = [
    { title: "실전 매매전략", desc: "선물/옵션·코인·주식까지 통하는 구조적 진입·청산 규칙" },
    { title: "리스크 관리", desc: "프로 트레이더식 포지션 사이징과 손절/익절 시스템" },
    { title: "백테스트 템플릿", desc: "엑셀·파이썬으로 간단히 검증 가능한 전략 템플릿 제공" },
    { title: "라이브 실습", desc: "실시간 장중 예시로 매수/매도 근거 훈련" },
  ];

  const curriculum = [
    { w: "1주차", t: "시장 구조 읽기", d: ["체계적 차트 리딩 프레임", "거래량·변동성으로 유효 구간 찾기"] },
    { w: "2주차", t: "진입·청산 규칙", d: ["트리거·확률·리스크비의 정량화", "선물/옵션·코인·주식 공통 룰셋"] },
    { w: "3주차", t: "리스크·자금관리", d: ["고정금액/고정비율/변동 포지션 사이징", "드로다운 방어 시스템"] },
    { w: "4주차", t: "실전 케이스 스터디", d: ["롱/숏 시나리오 수립", "실시간 체크리스트 운영"] },
  ];

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true); // 실제 배포 시 Formspree/백엔드로 교체
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100">
      {/* Nav */}
      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-slate-950/70">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <a href="#home" className="text-xl font-bold tracking-tight">TRADER CLASS</a>
          <nav className="hidden md:flex gap-6 text-sm">
            <a href="#features" className="hover:opacity-80">특징</a>
            <a href="#curriculum" className="hover:opacity-80">커리큘럼</a>
            <a href="#instructor" className="hover:opacity-80">강사</a>
            <a href="#pricing" className="hover:opacity-80">수강안내</a>
            <a href="#faq" className="hover:opacity-80">FAQ</a>
            <a href="#contact" className="hover:opacity-80">문의</a>
          </nav>
          <a href="#apply" className="text-sm bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold px-4 py-2 rounded-xl shadow">수강 신청</a>
        </div>
      </header>

      {/* Hero */}
      <section id="home" className="max-w-6xl mx-auto px-4 py-20 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <div className="inline-flex items-center gap-2 text-xs px-3 py-1 rounded-full bg-slate-800/70 border border-slate-700 mb-4">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            9월 개강 · 라이브/녹화 병행
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
            확률로 거래하는 <span className="text-emerald-400">프로 트레이딩</span> 강의
          </h1>
          <p className="mt-4 text-slate-300">
            단순한 차트 암기가 아닌, <span className="font-semibold">재현 가능한 규칙</span>과 <span className="font-semibold">리스크 관리</span>로 시장에서 오래 살아남는 법을 배웁니다.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <a href="#apply" className="px-5 py-3 rounded-xl bg-emerald-500 text-slate-950 font-semibold shadow hover:bg-emerald-400">바로 신청</a>
            <a href="#curriculum" className="px-5 py-3 rounded-xl bg-slate-800 border border-slate-700 hover:bg-slate-700">커리큘럼 보기</a>
          </div>
          <div className="mt-6 text-xs text-slate-400">선물/옵션·코인·주식 트레이더를 위한 집중 4주 과정</div>
        </div>
        <div className="relative">
          <div className="aspect-video rounded-2xl bg-slate-800/60 border border-slate-700 shadow-xl flex items-center justify-center">
            <div className="p-6 text-center">
              <div className="text-6xl">📈</div>
              <div className="mt-3 font-semibold">시그니처 전략 데모</div>
              <p className="text-sm text-slate-400 mt-1">소개 영상 또는 캡처 이미지 영역</p>
            </div>
          </div>
          <div className="absolute -bottom-4 -right-4 bg-slate-900/80 border border-slate-700 rounded-xl p-4 shadow-lg">
            <div className="text-xs text-slate-400">최근 수강 후기</div>
            <div className="font-semibold">“원칙이 생겼어요. 감정 매매가 사라졌습니다.”</div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold">강의 핵심</h2>
        <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <div key={f.title} className="rounded-2xl bg-slate-900/60 border border-slate-800 p-5 shadow">
              <div className="text-2xl">✅</div>
              <div className="mt-3 font-semibold">{f.title}</div>
              <p className="text-sm text-slate-400 mt-1">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Curriculum */}
      <section id="curriculum" className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold">4주 완성 커리큘럼</h2>
        <div className="mt-8 grid md:grid-cols-2 gap-6">
          {curriculum.map((c) => (
            <div key={c.w} className="rounded-2xl bg-slate-900/60 border border-slate-800 p-6">
              <div className="text-xs text-slate-400">{c.w}</div>
              <div className="mt-1 font-semibold">{c.t}</div>
              <ul className="mt-3 list-disc list-inside text-sm text-slate-300 space-y-1">
                {c.d.map((x) => <li key={x}>{x}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Instructor */}
      <section id="instructor" className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold">강사 소개</h2>
            <p className="mt-3 text-slate-300">
              선물옵션·코인·주식 트레이더. 실전에서 검증한 규칙 기반 트레이딩으로 일관성 있는 성과를 추구합니다.
              수강생에게는 <span className="font-semibold">체크리스트·플레이북·점검표</span>를 제공하여 스스로 매매 로그를 남기고 개선하도록 돕습니다.
            </p>
            <div className="mt-4 text-sm text-slate-400">· 트레이딩 경력 8+년 · 최대 낙폭 -X% 이내 유지 · 월별 손익 기록 공개(옵션) 등</div>
          </div>
          <div className="md:col-span-1">
            <div className="aspect-square rounded-2xl bg-slate-800/60 border border-slate-700 shadow flex items-center justify-center text-5xl">🧑‍🏫</div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold">수강 안내</h2>
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          {[
            { name: "Basic", price: "₩399,000", items: ["4주 강의 + 녹화", "커뮤니티 1개월", "체크리스트 제공"] },
            { name: "Pro", price: "₩690,000", items: ["Basic 포함", "라이브 질의응답", "전략 템플릿"] },
            { name: "Mentoring", price: "₩1,200,000", items: ["Pro 포함", "1:1 피드백 2회", "리스크 관리 설계"] },
          ].map((p) => (
            <div key={p.name} className="rounded-2xl bg-slate-900/60 border border-slate-800 p-6 flex flex-col">
              <div className="font-semibold">{p.name}</div>
              <div className="text-3xl font-extrabold mt-2">{p.price}</div>
              <ul className="mt-4 text-sm text-slate-300 space-y-1">
                {p.items.map((i) => <li key={i}>• {i}</li>)}
              </ul>
              <a href="#apply" className="mt-6 inline-block text-center px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-semibold hover:bg-emerald-400">신청하기</a>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold">수강 후기</h2>
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          {["감정 배제가 가능해졌어요.", "손절이 가벼워졌습니다.", "루틴대로만 해도 수익이 나요."].map((q, idx) => (
            <div key={idx} className="rounded-2xl bg-slate-900/60 border border-slate-800 p-6">
              <div className="text-2xl">“</div>
              <p className="text-sm text-slate-300">{q}</p>
              <div className="mt-4 text-xs text-slate-500">— 0{idx + 1}기 수강생</div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold">자주 묻는 질문</h2>
        <div className="mt-6 space-y-4">
          {[
            { q: "완전 초보도 가능한가요?", a: "기초 파트 포함. 차트 기본·용어를 1주차에 압축 정리합니다." },
            { q: "실전 매매법도 알려주나요?", a: "진입/청산 규칙과 리스크 관리가 핵심이며, 라이브 실습으로 반복 훈련합니다." },
            { q: "복습 자료는 제공되나요?", a: "전 회차 녹화와 체크리스트, 요약 노트를 제공합니다." },
          ].map((f, i) => (
            <details key={i} className="rounded-2xl bg-slate-900/60 border border-slate-800 p-5 group">
              <summary className="cursor-pointer font-semibold list-none">{f.q}</summary>
              <p className="mt-2 text-sm text-slate-300">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Apply / Contact */}
      <section id="apply" className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl font-bold">수강 신청</h2>
            <p className="mt-3 text-slate-300">아래 정보를 남겨주시면 안내 드립니다.</p>
            <form onSubmit={handleSubmit} className="mt-6 space-y-3">
              <input required value={name} onChange={(e) => setName(e.target.value)}
                placeholder="이름"
                className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500" />
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                placeholder="이메일"
                className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500" />
              <button className="w-full px-4 py-3 rounded-xl bg-emerald-500 text-slate-950 font-semibold hover:bg-emerald-400">
                신청 정보 보내기
              </button>
              {submitted && <p className="text-emerald-400 text-sm">신청이 접수되었습니다. 빠르게 연락드릴게요!</p>}
            </form>
          </div>
          <div id="contact" className="rounded-2xl bg-slate-900/60 border border-slate-800 p-6">
            <h3 className="font-semibold">문의 채널</h3>
            <ul className="mt-3 text-sm text-slate-300 space-y-2">
              <li>카카오톡 오픈채팅: <a className="underline hover:no-underline" href="#">링크 추가</a></li>
              <li>이메일: <a className="underline hover:no-underline" href="mailto:you@example.com">you@example.com</a></li>
              <li>인스타그램: <a className="underline hover:no-underline" href="#">@yourhandle</a></li>
            </ul>
            <div className="mt-6 text-xs text-slate-400">사업자 정보/환불정책/약관 링크 영역</div>
          </div>
        </div>
      </section>

      {/* Programs */}
      <section id="programs" className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold">교육 프로그램</h2>
        <p className="mt-2 text-slate-400 text-sm">오프라인/온라인/1:1 코칭 등 다양한 형태로 제공합니다.</p>
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          {[{
            title: "전업투자 부트캠프 (2주)", tag: "오프라인", desc: "스파르타식 실습으로 종목선정→진입타점까지 완주",
          },{
            title: "매수의 정석 (온라인)", tag: "온라인", desc: "추세추종·리스크관리 기반의 규칙형 매매 강의",
          },{
            title: "통계적 차익거래 / 페어트레이딩", tag: "온/오프라인·1:1", desc: "롱숏 스프레드 전략, 상관·공적분 활용 실전",
          }].map((p)=> (
            <div key={p.title} className="rounded-2xl bg-slate-900/60 border border-slate-800 p-6 flex flex-col">
              <div className="text-xs text-emerald-400">{p.tag}</div>
              <div className="mt-1 font-semibold">{p.title}</div>
              <p className="mt-2 text-sm text-slate-300">{p.desc}</p>
              <a href="#apply" className="mt-6 inline-block text-center px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-semibold hover:bg-emerald-400">상세/신청</a>
            </div>
          ))}
        </div>
      </section>

      {/* Platform */}
      <section id="platform" className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-2xl font-bold">투자 플랫폼 & 리서치</h2>
            <p className="mt-3 text-slate-300">전략 구현을 돕는 자동화/리서치 도구와 백테스팅 리포트를 제공합니다.</p>
            <ul className="mt-4 text-sm text-slate-300 space-y-2 list-disc list-inside">
              <li>해외주식 자동화 워크플로우(예: 브로커 API, 조건검색)</li>
              <li>페어트레이딩 도구 사용 가이드(설치/매뉴얼 링크 영역)</li>
              <li>전략 백테스트 샘플 리포트(PDF/노션 링크 영역)</li>
            </ul>
            <div className="mt-6 flex gap-3">
              <a href="#" className="px-4 py-2 rounded-xl bg-slate-800 border border-slate-700 hover:bg-slate-700 text-sm">사용설명서</a>
              <a href="#" className="px-4 py-2 rounded-xl bg-slate-800 border border-slate-700 hover:bg-slate-700 text-sm">백테스트 보고서</a>
            </div>
          </div>
          <div className="aspect-video rounded-2xl bg-slate-800/60 border border-slate-700 shadow flex items-center justify-center">
            <div className="text-center p-6">
              <div className="text-6xl">🧪</div>
              <div className="mt-2 font-semibold">리서치/자동매매 데모</div>
              <p className="text-sm text-slate-400">스크린샷/영상 삽입 영역</p>
            </div>
          </div>
        </div>
      </section>

      {/* Partners */}
      <section id="partners" className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold">파트너 & 협업</h2>
        <p className="mt-2 text-slate-400 text-sm">금융사·플랫폼사와의 협업 이력/로고를 배치하세요.</p>
        <div className="mt-6 grid grid-cols-2 md:grid-cols-6 gap-4">
          {Array.from({length:6}).map((_,i)=>(
            <div key={i} className="h-16 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-center text-slate-500 text-xs">LOGO</div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-top border-slate-800/60">
        <div className="max-w-6xl mx-auto px-4 py-10 text-sm text-slate-400 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            © {new Date().getFullYear()} Trader Class. All rights reserved.
            <div className="mt-2 text-xs text-slate-500">
              상호: (사업자명) · 사업자등록번호: (번호) · 통신판매업: (번호)<br/>
              대표자: (이름) · 주소: (주소) · 이메일: <a className="underline" href="mailto:you@example.com">you@example.com</a>
            </div>
          </div>
          <div className="flex gap-4">
            <a href="#" className="hover:opacity-80">이용약관</a>
            <a href="#" className="hover:opacity-80">개인정보처리방침</a>
            <a href="#home" className="hover:opacity-80">맨 위로</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
