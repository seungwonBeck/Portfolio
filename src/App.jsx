import './App.css'

const assetUrl = (path) => `${import.meta.env.BASE_URL}${path}`

// 모든 이력서 정보와 이미지 경로는 이 객체에서 관리합니다.
const resumeData = {
  name: { first: 'BAEK', last: 'SEUNG WON', korean: '백승원' },
  birth: '1997',
  discipline: 'INDUSTRIAL DESIGN',
  fields: ['VISUAL', 'WEB', 'BRAND'],
  profilePhoto: assetUrl('images/profile-photo.png'),
  fitting: { height: '187', weight: '78', size: "MEN'S L", status: 'FITTING AVAILABLE' },
  profile: [
    '산업디자인을 기반으로 브랜드와 사용자의 요구를 분석하고, 이를 명확한 시각적 결과물로 구체화하는 디자이너입니다.',
    '공연 프로젝트의 기획 단계부터 포스터와 배너 등 최종 비주얼 제작까지 경험했으며, 현재는 UX/UI 설계와 React 기반 웹 구현까지 역량을 확장하고 있습니다.',
    '화려한 표현보다 탄탄한 기본기, 정확한 요구 파악과 꼼꼼한 실행을 중요하게 생각합니다.',
  ],
  experience: [
    {
      company: 'ARTMONG', companyKo: '아트몽', role: 'PERFORMANCE PLANNING / DESIGN', period: '2024.07 — 2024.11', featured: true,
      details: ['프로젝트 수주를 위한 기획서 및 제안서 작성', '온·오프라인 공연 메인 포스터 및 배너 디자인', '기획 단계부터 최종 비주얼까지 디자인 프로세스 담당'],
    },
    {
      company: 'DAEKYEUNG UNIVERSITY', companyKo: '대경대학교 교수학습지원센터', role: 'EDUCATION PLANNING / VISUAL CONTENT', period: '2021.07 — 2022.03',
      details: ['비교과 교육 과정 기획 및 프로그램 운영', '교육 자료와 온·오프라인 홍보물 디자인'],
    },
    {
      company: 'SBS COMPUTER ART ACADEMY', companyKo: 'SBS아카데미컴퓨터아트학원', role: 'EDUCATION / CLIENT MANAGEMENT', period: '2025.02 — 2026.03',
      details: ['사용자 요구 파악 기반 맞춤 교육 로드맵 설계', '학생별 일정 관리 및 커뮤니케이션 조율'],
    },
  ],
  education: {
    school: 'DAEGU UNIVERSITY', schoolKo: '대구대학교', degree: 'B.A. INDUSTRIAL DESIGN', period: '2021.03 — 2024.02', note: '산업디자인학과 · 편입 / 졸업',
  },
  training: {
    institution: 'SBS COMPUTER ART ACADEMY', course: 'SMART UI/UX RESPONSIVE WEB DESIGN', period: '2026.05 — 2026.10',
    topics: ['UX/UI PLANNING', 'IA', 'WIREFRAME', 'DESIGN SYSTEM', 'FIGMA', 'RESPONSIVE WEB', 'REACT'],
    description: 'UX/UI 기획과 프로토타이핑, 디자인 시스템 설계부터 React 기반 반응형 웹 구현까지 실무 중심 프로젝트 과정을 진행 중입니다.',
  },
  project: {
    title: 'ADERERROR', subtitle: 'WEBSITE PROJECT', year: '2026', url: 'https://seungwonbeck.github.io/ADERERROR/',
    description: '브랜드 아이덴티티와 패션 커머스의 비주얼 구조를 분석한 뒤, 홈·숍·아카이브·스타일 피드로 확장한 개인 웹 디자인 및 퍼블리싱 프로젝트입니다.',
    process: [
      ['01', 'BRAND RESEARCH', '브랜드 언어와 핵심 사용자 경험 분석'],
      ['02', 'VISUAL ANALYSIS', '이미지 비율·그리드·타이포그래피 구조화'],
      ['03', 'WEB DESIGN', '패션 에디토리얼 기반 UI와 반응형 화면 설계'],
      ['04', 'PUBLISHING', 'HTML·CSS·JavaScript 기반 인터랙션 구현'],
    ],
    roles: ['WEB DESIGN', 'UI DESIGN', 'PUBLISHING'],
    tools: ['PHOTOSHOP', 'FIGMA', 'HTML', 'CSS', 'JAVASCRIPT'],
    images: [
      { src: assetUrl('images/ader-hero.jpg'), label: 'HOME / HERO', caption: 'Campaign-led first impression' },
      { src: assetUrl('images/ader-archive.jpg'), label: 'ADER ARCHIVE', caption: 'Brand space and archive navigation' },
      { src: assetUrl('images/ader-style.jpg'), label: 'STYLE FEED', caption: 'Community and visual culture' },
    ],
  },
  skills: {
    DESIGN: ['Adobe Photoshop', 'Adobe Illustrator', 'Figma'],
    'MOTION / VISUAL': ['After Effects', 'Premiere Pro'],
    WEB: ['HTML', 'CSS', 'JavaScript', 'React'],
    'ETC.': ['Visual Studio Code', 'AI Prompting'],
  },
  certificates: [['GTQ PHOTOSHOP 1급', '2021'], ['GTQ ILLUSTRATOR 1급', '2021']],
  interests: ['Fashion', 'Styling', 'Brand Identity', 'Visual Culture', 'Photography', 'Editorial Design', 'Web Design'],
  applicationFit: [
    ['01', 'MULTIPLE PERSPECTIVES', '다양성을 이해하는 시선', '산업디자인·공연 기획·교육·웹 구현을 오가며 서로 다른 사용자와 맥락을 이해해 왔습니다.'],
    ['02', 'CURIOUS EXPLORATION', '호기심과 끈기 있는 탐구', 'ADERERROR의 브랜드 언어와 화면 구조를 리서치하고 개인 웹 프로젝트로 끝까지 구체화했습니다.'],
    ['03', 'COURAGE TO TRY', '새로운 시도를 향한 용기', '시각디자인 경험에 머물지 않고 UX/UI 설계와 React 기반 구현까지 역량을 확장하고 있습니다.'],
    ['04', 'SOLVE THE FLOW', '문제의 흐름 파악과 해결', '사용자 요구를 분석해 교육 로드맵과 제안서, 최종 비주얼의 실행 순서로 구조화했습니다.'],
    ['05', 'ALWAYS CREATIVE', '규모와 무관한 창의성', '교육 자료부터 공연 포스터와 배너까지 작은 접점에서도 일관된 시각 경험을 고민했습니다.'],
    ['06', 'COLLECTIVE INTELLIGENCE', '집단의 지성을 믿는 협업', '교육 프로그램 운영과 고객 커뮤니케이션을 통해 의견을 조율하고 함께 결과를 완성했습니다.'],
    ['07', 'PERSUADE THROUGH DESIGN', '마음을 설득하는 디자인', '공연의 기획 의도를 포스터와 배너에 연결하며 정보가 감각과 행동으로 이어지도록 설계했습니다.'],
  ],
  contact: { phone: '010-XXXX-0598', email: 'example@naver.com', portfolio: 'portfolio-url', github: 'github-url' },
}

function SectionTitle({ number, children, aside }) {
  return <div className="section-heading"><h2><span>{number}</span>{children}</h2>{aside && <p>{aside}</p>}</div>
}

function ExperienceItem({ item }) {
  return (
    <article className={`experience-item${item.featured ? ' featured' : ''}`}>
      <div className="entry-meta"><div><h3>{item.company}</h3><p>{item.companyKo}</p></div><time>{item.period}</time></div>
      <p className="entry-role">{item.role}</p>
      <ul>{item.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
    </article>
  )
}

function PageFooter({ page }) {
  return <footer className="page-footer"><span>BAEK SEUNG WON / DESIGN COMMUNITY</span><span>ADERERROR APPLICATION / 2026</span><strong>{page} / 02</strong></footer>
}

function ResumePageOne() {
  const { name, fitting } = resumeData
  return (
    <article className="resume-sheet page-one" aria-label="백승원 이력서 1페이지">
      <div className="topline"><span>RESUME / DESIGN COMMUNITY / 2026</span><span>INDUSTRIAL · VISUAL · DIGITAL</span></div>
      <header className="intro-header">
        <div className="intro-copy">
          <p className="eyebrow">INDUSTRIAL DESIGNER · VISUAL COMMUNICATOR</p>
          <h1><span>{name.first}</span><span>{name.last}</span></h1>
          <div className="name-meta"><strong>{resumeData.discipline}</strong><span>{resumeData.fields.join(' · ')}</span><span>{name.korean} / {resumeData.birth}</span></div>
        </div>
        <div className="profile-panel">
          <figure className="profile-photo"><img src={resumeData.profilePhoto} alt={`${name.korean} 증명사진`} /><figcaption>PROFILE / 01</figcaption></figure>
          <div className="fitting-panel">
            <p>FITTING PROFILE</p>
            <div className="fitting-numbers"><strong>{fitting.height}</strong><i>/</i><strong>{fitting.weight}</strong></div>
            <div className="fitting-unit"><span>CM</span><span>KG</span></div>
            <div className="fitting-status"><strong>{fitting.size}</strong><span>{fitting.status}</span></div>
          </div>
        </div>
      </header>

      <section className="profile-section">
        <SectionTitle number="01 /">PROFILE</SectionTitle>
        <div className="profile-text">{resumeData.profile.map((text) => <p key={text}>{text}</p>)}</div>
      </section>

      <section className="experience-section">
        <SectionTitle number="02 /" aside="SELECTED EXPERIENCE">EXPERIENCE</SectionTitle>
        <div className="experience-grid">{resumeData.experience.map((item) => <ExperienceItem item={item} key={item.company} />)}</div>
      </section>

      <div className="credentials-grid">
        <div className="education-training">
          <section>
            <SectionTitle number="03 /">EDUCATION</SectionTitle>
            <div className="education-entry">
              <div className="entry-meta"><div><h3>{resumeData.education.school}</h3><p>{resumeData.education.schoolKo}</p></div><time>{resumeData.education.period}</time></div>
              <strong className="degree">{resumeData.education.degree}</strong><p className="education-note">{resumeData.education.note}</p>
            </div>
          </section>
          <section>
            <SectionTitle number="04 /">CURRENT TRAINING</SectionTitle>
            <div className="training-entry">
              <div className="entry-meta"><h3>{resumeData.training.institution}</h3><time>{resumeData.training.period}</time></div>
              <strong>{resumeData.training.course}</strong><p className="topic-list">{resumeData.training.topics.join(' / ')}</p><p className="training-copy">{resumeData.training.description}</p>
            </div>
          </section>
        </div>
        <aside className="details-column">
          <section><h2>SKILLS</h2><div className="skill-grid">{Object.entries(resumeData.skills).map(([category, skills]) => <div key={category}><h3>{category}</h3><p>{skills.join(' / ')}</p></div>)}</div></section>
          <section><h2>CERTIFICATE</h2><ul className="certificate-list">{resumeData.certificates.map(([name, year]) => <li key={name}><span>{name}</span><time>{year}</time></li>)}</ul></section>
          <section><h2>CONTACT</h2><dl className="contact-list">{Object.entries(resumeData.contact).map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></section>
        </aside>
      </div>
      <PageFooter page="01" />
    </article>
  )
}

function ResumePageTwo() {
  const { project } = resumeData
  return (
    <article className="resume-sheet page-two" aria-label="백승원 이력서 2페이지">
      <div className="topline"><span>SELECTED PROJECT / CASE STUDY</span><span>ADERERROR WEBSITE / 2026</span></div>
      <header className="project-header">
        <div><p className="eyebrow">05 / SELECTED PROJECT</p><h1>{project.title}</h1><h2>{project.subtitle}</h2></div>
        <div className="project-intro">
          <p>{project.description}</p>
          <a href={project.url} target="_blank" rel="noreferrer"><span>LIVE WEBSITE</span><strong>seungwonbeck.github.io/ADERERROR/</strong><i aria-hidden="true">↗</i></a>
        </div>
      </header>

      <section className="project-gallery" aria-label="ADERERROR 프로젝트 이미지">
        {project.images.map((image, index) => (
          <figure className={index === 0 ? 'gallery-main' : ''} key={image.src}>
            <img src={image.src} alt={`ADERERROR 웹 프로젝트 ${image.label}`} />
            <figcaption><span>{image.label}</span><small>{image.caption}</small></figcaption>
          </figure>
        ))}
      </section>

      <section className="process-section">
        <SectionTitle number="06 /" aside="RESEARCH TO PUBLISHING">DESIGN PROCESS</SectionTitle>
        <div className="process-grid">{project.process.map(([number, title, description]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{description}</p></article>)}</div>
        <div className="project-facts">
          <div><h3>ROLE</h3><p>{project.roles.join(' / ')}</p></div><div><h3>TOOLS</h3><p>{project.tools.join(' / ')}</p></div><div><h3>INTEREST</h3><p>{resumeData.interests.join(' / ')}</p></div>
        </div>
      </section>

      <section className="application-section">
        <SectionTitle number="07 /" aside="TALENT REQUIREMENTS × EXPERIENCE">ADERERROR FIT</SectionTitle>
        <div className="talent-grid">
          {resumeData.applicationFit.map(([number, title, korean, evidence]) => (
            <article key={number}>
              <span>{number}</span>
              <h3>{title}</h3>
              <small>{korean}</small>
              <p>{evidence}</p>
            </article>
          ))}
        </div>
      </section>
      <PageFooter page="02" />
    </article>
  )
}

function App() {
  return <main className="page-stage"><button className="print-button" type="button" onClick={() => window.print()}><span>PRINT / SAVE PDF</span><span aria-hidden="true">↗</span></button><ResumePageOne /><ResumePageTwo /></main>
}

export default App
