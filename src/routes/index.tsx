import { createFileRoute } from '@tanstack/react-router'
import { useState, type FormEvent } from 'react'
import {
  ArrowDownRight,
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
  ChevronRight,
  Globe2,
  GraduationCap,
  Languages,
  Mail,
  Menu,
  Phone,
  Quote,
  Sparkles,
  Target,
  UsersRound,
  Award,
  Compass,
  HeartPulse,
  MonitorPlay,
  X,
} from 'lucide-react'

export const Route = createFileRoute('/')({ component: Home })

const services = [
  {
    number: '01',
    title: 'Corporate training',
    description:
      'Tailored in-house and open-enrollment programs in leadership, strategy, sales, marketing, HR and personal effectiveness, from front-line staff up to C-level.',
    topics: ['Leadership', 'Sales', 'HR'],
    icon: UsersRound,
  },
  {
    number: '02',
    title: 'Business consultancy',
    description:
      'Advisory for small and medium companies in Egypt, Iraq and Sudan, and transformation work with Escala and PwC, including improvement science and project management.',
    topics: ['Transformation', 'Improvement science', 'PM'],
    icon: BriefcaseBusiness,
  },
  {
    number: '03',
    title: 'Human capital management',
    description:
      'HR functions, talent and performance management, competency-based KPIs, employee engagement, succession planning and code of ethics.',
    topics: ['Talent', 'KPIs', 'Succession'],
    icon: GraduationCap,
  },
  {
    number: '04',
    title: 'Executive & business coaching',
    description:
      'One-to-one and team coaching by an ICF-certified coach, plus coaching and mentoring programs for supervisors and managers.',
    topics: ['ICF coaching', 'Mentoring', 'Teams'],
    icon: Compass,
  },
  {
    number: '05',
    title: 'Curriculum & certificate design',
    description:
      'Design of accredited certificates and full curricula, such as Customer Experience Management (AUC SCE), The Professional Trainer and Power Dynamics (Eslsca).',
    topics: ['AUC SCE', 'Eslsca', 'Curricula'],
    icon: Award,
  },
  {
    number: '06',
    title: 'Healthcare & patient experience',
    description:
      'Patient experience, patient-centric culture, nurse educator and healthcare team programs for hospitals, health authorities and pharmacy chains.',
    topics: ['Patient experience', 'Nursing', 'Pharmacy'],
    icon: HeartPulse,
  },
  {
    number: '07',
    title: 'Online & e-learning',
    description:
      'Live virtual training and coaching, plus bilingual e-learning video programs produced with Academia, E3mel Business, Rotary Club and Mastery Academy.',
    topics: ['Live virtual', 'Video programs', 'Bilingual'],
    icon: MonitorPlay,
  },
  {
    number: '08',
    title: 'Competency frameworks & accreditation',
    description:
      "Competency curriculum design and accreditation support, drawing on our role on the National Training Academy's expert and ACCET accreditation committees.",
    topics: ['Competencies', 'ACCET', 'NTA'],
    icon: Target,
  },
]

const pillars = [
  { title: 'Invest', text: "In people: their skills, mindset and leadership, through programs designed around each client's needs." },
  { title: 'Grow', text: 'Business results: sales, customer and patient experience, performance and productivity.' },
  { title: 'Sustain', text: 'Capability that lasts: curricula, competency frameworks, certificates and in-house trainers.' },
]

const values = [
  { title: 'Practical impact', text: 'Every program is built around real business challenges and ends with action plans people can use the next day.' },
  { title: 'Integrity', text: 'We work with honesty and confidentiality, and we teach and live by a clear code of ethics.' },
  { title: 'Continuous learning', text: 'We keep learning ourselves, through accreditation, research and new methods, so our clients always get current thinking.' },
  { title: 'Partnership', text: 'We listen first, tailor every solution and stay with our clients after the training ends.' },
  { title: 'Excellence & respect', text: "We hold ourselves to high standards, value every learner's experience, and respect the cultures and generations we work with." },
]

const timeline = [
  { year: '2002', title: 'The founder’s career begins', text: 'After a B.Sc. in Pharmacy from Alexandria University, a career in sales, marketing, HR and training begins with multinational, international and local companies.' },
  { year: '2011', title: 'AssetsMark is founded', text: 'Established in April 2011 in Egypt as a training and consultancy company, under the promise “Invest and Grow”.' },
  { year: '2014', title: 'Professional trainer certification', text: 'Professional Certified Trainer (AUC), followed by the AUC Strategic HR Diploma in 2015 and an HR certificate from George Washington University in 2016.' },
  { year: '2020', title: 'Consultancy with world-class firms', text: 'Business consultancy with Escala and PwC begins, including the Ada’a Program in Saudi Arabia, and certification as an Egyptian Banking Institute instructor.' },
  { year: '2021', title: 'Harvard Business Educator', text: 'Harvard Business Educator on Harvard edX, and Certified Trainer Consultant from the National Egyptian Council.' },
  { year: '2023', title: 'Doctorate in Business Administration', text: 'DBA from the International Business School of Scandinavia, with research on the impact of advertising on consumer behavior.' },
  { year: 'Today', title: 'A regional partner', text: 'More than 3,900 training days, about 21,700 trainees and 100+ organisations served across eight countries, led by an ICF-certified coach (2025).' },
]

const portfolio = [
  { area: 'Leadership & Strategy', programs: ['Strategic Management & Strategic Agility', 'Strategic & Executive Leadership', 'Leading in Uncertainty & Crisis Management', 'Change Management & Leading Change', 'Blue Ocean Strategy', 'Agile & Positive Leadership', 'Balanced Scorecard & Business Planning', 'VUCA and PERMA in Modern Business', 'Power Dynamics Certificate'] },
  { area: 'Sales, Marketing & Customers', programs: ['Professional, Adaptive & Consultative Selling', 'Sales Management & Key Account Management', 'Sales Forecasting and Budgeting', 'Strategic & Modern Marketing Certificates', 'Consumer Behavior & Service Marketing', 'Category Management', 'Customer Experience Management', 'Handling Difficult Customers', 'Pharmaceutical Sales Certificate'] },
  { area: 'HR & Performance', programs: ['HR Management & Process Development', 'Competency-based Performance Management', 'KPIs & Performance Management', 'Succession Planning for HR Professionals', 'Code of Ethics', 'Organizational Behavior', 'Cross-Cultural Diversity Management'] },
  { area: 'Personal & Team Effectiveness', programs: ['Negotiation & Cross-Cultural Negotiation', 'Emotional Intelligence & Self-Branding', 'Critical, Creative & Design Thinking', 'Problem Solving & Decision Making', 'Conflict, Stress & Time Management', 'Persuasion & Influencing Skills', 'Public Speaking for C-Level', 'Growth Mindset & Psychological Resilience', 'High Performing Teams'] },
  { area: 'Healthcare & Patient Experience', programs: ['Patient Experience Management', 'Culture Transformation to Patient-Centered Care', 'Patient-Centric Strategy & Communication', 'Nurse Educator Program', 'Effective Healthcare Team Communication', 'Patient Service Excellence'] },
  { area: 'Operations & Improvement', programs: ['Improvement Science & Value Stream Mapping', 'Project Management', 'Execution & Operational Excellence', 'Data Management and Validation', 'Business Simulations'] },
  { area: 'Trainer Development', programs: ['The Professional Trainer Certificate (100 hrs)', 'Training of Trainers (TOT)', 'Developing Effective TNA & Training Materials', 'Train the Trainer with Coaching Concepts'] },
]

const clientSectors = [
  { sector: 'Government & public sector', count: 26, clients: 'Presidential Initiative to Develop the Governmental Sector · African Presidential Leadership Program (APLP) · Executive Leadership Program (EPLP) · Council of State (Judges Development Program) · Ministry of Justice Leaders · Public Prosecution · Administrative Prosecution · State Litigation Authority · Egyptian Armed Forces (GIS & Senior Officers) · Suez Canal Technical Office · Heads of Universities in Egypt · Ministries Technical Office · Egyptian Post · Commercial Representation Office · Egyptian National Council of Women · Women Executive Leadership Program · Egyptian Women Abroad Program · First Attorney Development Program · Administrative Prosecution Club · Governorates of Port Said, Alexandria, Kafr El-Sheikh, Sinai and Beheira · UAE Federal Authority for Identity and Citizenship · Royal Commission for Makkah City and Holy Sites (RCMC) · MODON (KSA) · National Housing Company (KSA) · GAFI · World Food Programme (WFP)' },
  { sector: 'Pharmaceuticals & pharmacy', count: 25, clients: 'Pfizer · Sanofi Aventis · GSK · Servier · Viatris · Abbott Nutrition · Hikma (UAE) · Julphar (ME & KSA) · SPIMACO (KSA) · Pharco Delta · Orchidia Pharma · October Pharma · Pentapharm · Marmonil · Elxir Pharmaceuticals · Smart Pharma Dubai · El-Ezaby Pharmacies · El-Tayby Pharmacies · Lotus Pharmacies · Roshdy Pharmacies · Elkamah Pharmacies · Abo Ali Pharmacies · Egyptian Pharmacists Syndicate · Alfa Medical Group · UG Medical' },
  { sector: 'Banking, finance & insurance', count: 19, clients: 'Central Bank of Egypt · National Bank of Egypt (Al-Ahly) · Banque Misr · Arab African International Bank · Abu Dhabi Islamic Bank · NBK · EAAB · Faisal Islamic Bank · Housing and Development Bank · Agriculture Bank · Riyad Bank (KSA) · Anmaa Bank (KSA) · Oman Housing Bank · E-Finance · Aman · AXA Egypt · GIG · Life Insurance Company · Egyptian General Authority of Health Insurance' },
  { sector: 'Petroleum, energy & industry', count: 19, clients: 'ADNOC · ENPPI · GASCO · Petrojet · Ethydco · Echem · Alexandria Mineral Oil Co. (AMOC) · Sidi Krir Petroleum Company · Badr Petroleum · E-Gaz · Gasteck · GAPCO · Rady Oil and Gas Transport · Schneider Electric UAE · NMDC (National Marine Dredging Company) · Hayel Saeed Corporate (Yemen) · Froneri · Danone · A-Part Car Spare Parts' },
  { sector: 'Hospitals & health authorities', count: 13, clients: 'Ministry of Health · Egyptian Health Authority · MOH Salalah (Oman) · MOH Transformation Performance Program · Saudi German Hospital · Saudi National Guard Hospital · Cigala Medical Group (KSA) · Al-Hayat International Hospital (Iraq) · Al-Warth Medical Group (Iraq) · Shifa AlOrman · Yakeen (Iraq) · Egyptian MOH Training Department · Harvard edX Health Insurance Leaders' },
  { sector: 'Real estate & development', count: 7, clients: 'ORA Developers · Madkur Real Estate · Newland Real Estate · Babylon Real Estate · Al-Ahly Sabour Development · UBEG · Business Prosper Egypt Facility Management' },
  { sector: 'Telecom, technology & trade', count: 6, clients: 'WE Telecommunication · Raya Group · Lumin Software · Tamer Group (KSA) · Al-Argany Group · FFCO' },
  { sector: 'Education & other', count: 6, clients: 'Alexandria University · Baghdad Business School · UCCD · Etsal Assuit · MAS (Managerial Advanced Support) · Develovent Marketing Agency' },
  { sector: 'Aviation, logistics & hospitality', count: 5, clients: 'Saudi Airlines · Saudi Ground Services (SGS) · Saudi National Logistics Services (SAL) · Petroleum Air Services (PAS) · Steigenberger Hotels' },
]

const engagements = [
  { name: 'Escala & PwC', text: 'Business consultant since January 2020, including the Ada’a Program in Saudi Arabia in partnership with GE, Escala and PwC.' },
  { name: 'National Training Academy (NTA)', text: 'Expert Competencies Committee member for the NTA Knowledge Hub for governmental sector development, and accreditation committee member for ACCET.' },
  { name: 'GROW Pharmacy Academy', text: 'Co-founded and developed a pharmacy CPD program accredited by AACME, with the Egyptian Pharmacists Syndicate as joint sponsor.' },
  { name: 'Healthcare & business clients', text: 'Business consultancy for Al-Hayat International Hospital (Iraq), UG Medical and Business Prosper Egypt Facility Management.' },
]

const partners = [
  'AUC School of Continuing Education', 'Eslsca Business School', 'National Training Academy', 'Egyptian Banking Institute', 'Harvard edX',
  'American Chamber of Commerce in Egypt', 'Arab Academy for Leadership & Critical Thinking', 'Phoenix-IHC', 'Human Network International',
  'Global Learning Partner, Oman', 'Tactica, Jordan', 'American European Academy Institute A.E.A.I', 'Mashoura Consultancy', 'AB & Associates',
  'Benchmark', 'Skills Bank', 'ENSAT', 'Goldmines', 'ENPPI',
]

const contactEmail = 'admin@assetsmark.com'

const steps = [
  {
    number: 'I',
    title: 'Diagnose',
    description: 'Clarify the business need, audience and workplace realities before prescribing a program.',
  },
  {
    number: 'II',
    title: 'Design',
    description: 'Build a relevant bilingual learning journey around the organization’s real situations.',
  },
  {
    number: 'III',
    title: 'Deliver',
    description: 'Facilitate active, practical sessions in person, online or through a blended format.',
  },
  {
    number: 'IV',
    title: 'Embed',
    description: 'Support application with tools, coaching and clear actions that continue after the room clears.',
  },
]

function encodeForm(data: Record<string, string>) {
  return Object.entries(data)
    .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
    .join('&')
}

function Home() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setFormStatus('sending')

    const form = event.currentTarget
    const formData = new FormData(form)
    const fields = Object.fromEntries(formData.entries()) as Record<string, string>

    try {
      const response = await fetch('/contact-form.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encodeForm(fields),
      })

      if (!response.ok) throw new Error('Submission failed')
      setFormStatus('success')
      form.reset()
    } catch {
      setFormStatus('error')
    }
  }

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="AssetsMark home" onClick={closeMenu}>
          <span className="brand-mark">A</span>
          <span className="brand-copy">
            <strong>AssetsMark</strong>
            <small>Training &amp; Consultancy</small>
          </span>
        </a>

        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#programs" onClick={closeMenu}>Programs</a>
          <a href="#founder" onClick={closeMenu}>Founder</a>
          <a href="#clients" onClick={closeMenu}>Clients</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>

        <a className="header-cta" href="#contact">
          Start a conversation <ArrowDownRight size={16} />
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((current) => !current)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-grid">
            <div className="hero-copy">
              <div className="eyebrow reveal-item">
                <span>Established 2011</span>
                <span>Egypt · Middle East · North Africa</span>
              </div>
              <h1 id="hero-title" className="reveal-item">
                Build capability.<br />
                <em>Change the work.</em>
              </h1>
              <p className="hero-intro reveal-item">
                International training and consultancy shaped by regional experience, business reality and a belief
                that learning matters only when people use it.
              </p>
              <div className="hero-actions reveal-item">
                <a className="button button-primary" href="#contact">
                  Discuss your needs <ArrowRight size={17} />
                </a>
                <a className="text-link" href="#services">
                  Explore our expertise <ChevronRight size={16} />
                </a>
              </div>
            </div>

            <div className="hero-visual reveal-item">
              <div className="portrait-frame">
                <div className="portrait-orbit" aria-hidden="true">Invest &amp; Grow · Invest &amp; Grow ·</div>
                <img src="/dr-shaher-shohdy.jpg" alt="Dr Shaher Shohdy, founder and managing director of AssetsMark" />
                <div className="portrait-caption">
                  <span>Founder &amp; Managing Director</span>
                  <strong>Dr Shaher Shohdy</strong>
                </div>
              </div>
              <div className="hero-note">
                <Quote size={22} strokeWidth={1.4} />
                <p>Regional understanding. International standards. Practical application.</p>
              </div>
            </div>
          </div>

          <div className="hero-proof">
            <div>
              <strong>2011</strong>
              <span>year established</span>
            </div>
            <div>
              <strong>21,700</strong>
              <span>trainees across MENA</span>
            </div>
            <div>
              <strong>25,000</strong>
              <span>training hours</span>
            </div>
            <div>
              <strong>100+</strong>
              <span>organisations served</span>
            </div>
          </div>
        </section>

        <section className="region-strip" aria-label="Regional reach">
          <span><Globe2 size={16} /> Regional reach</span>
          <div className="region-track">
            <span>Egypt</span><i />
            <span>Saudi Arabia</span><i />
            <span>UAE</span><i />
            <span>Iraq</span><i />
            <span>Oman</span><i />
            <span>Jordan</span><i />
            <span>Yemen</span><i />
            <span>Sudan</span>
          </div>
        </section>

        <section className="about section" id="about" aria-labelledby="about-title">
          <div className="section-heading">
            <div>
              <span className="section-kicker">Who we are</span>
              <h2 id="about-title">Invest in people.<br /><em>Grow the business.</em></h2>
            </div>
            <p>
              AssetsMark is a training and business consultancy company, established in 2011. We help organisations in
              Egypt, the Middle East and North Africa invest in their people and grow their business, through practical
              training, coaching and consultancy built on more than two decades of real business experience. We serve
              the private and governmental sectors, in Arabic and English, face to face and online.
            </p>
          </div>
          <div className="pillar-grid">
            {pillars.map((pillar, index) => (
              <article className="pillar" key={pillar.title}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{pillar.title}</h3>
                <p>{pillar.text}</p>
              </article>
            ))}
          </div>
          <div className="vision-mission">
            <div>
              <span className="section-kicker">Our vision</span>
              <p>To be the most trusted partner for people and business growth in the Middle East and North Africa.</p>
            </div>
            <div>
              <span className="section-kicker">Our mission</span>
              <p>
                To help organisations invest in their people and grow their business, through practical, accredited
                training, coaching and consultancy that turn learning into measurable results.
              </p>
            </div>
          </div>
          <div className="values-list">
            <span className="section-kicker">Our values</span>
            <div className="values-grid">
              {values.map((value) => (
                <article key={value.title}>
                  <h3>{value.title}</h3>
                  <p>{value.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="services section" id="services" aria-labelledby="services-title">
          <div className="section-heading services-heading">
            <div>
              <span className="section-kicker">What we do</span>
              <h2 id="services-title">Learning built for the realities of business.</h2>
            </div>
            <p>
              Eight practices that work together, from the first training needs analysis to the competency
              frameworks and in-house trainers that keep capability growing.
            </p>
          </div>

          <div className="service-list">
            {services.map((service) => {
              const Icon = service.icon
              return (
                <article className="service-row" key={service.number}>
                  <span className="service-number">{service.number}</span>
                  <div className="service-icon"><Icon size={22} strokeWidth={1.5} /></div>
                  <div className="service-copy">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                  </div>
                  <div className="service-topics">
                    {service.topics.map((topic) => <span key={topic}>{topic}</span>)}
                  </div>
                  <ArrowDownRight className="service-arrow" size={22} />
                </article>
              )
            })}
          </div>
        </section>

        <section className="impact-panel" aria-label="Our impact">
          <div className="impact-statement">
            <span className="section-kicker light">A depth of practice</span>
            <p>
              Programs built on 24 years inside sales, marketing and HR roles, not theory alone, with certificates
              designed for AUC SCE and Eslsca and pharmacy CPD accredited by AACME.
            </p>
          </div>
          <div className="impact-figure">
            <span className="figure-label">Training days delivered</span>
            <strong>3,900<sup>+</sup></strong>
            <span className="figure-foot">Plus 3,400+ online hours on Moodle, Zoom, WebEx and Go-Training</span>
          </div>
          <div className="impact-decoration" aria-hidden="true">
            <span>AM</span>
          </div>
        </section>

        <section className="approach section" id="approach" aria-labelledby="approach-title">
          <div className="approach-intro">
            <span className="section-kicker">How we work</span>
            <h2 id="approach-title">From a learning request to a business response.</h2>
            <p>
              Every engagement starts with context. We combine adult learning practice, regional understanding and
              business consultancy to create work people can apply.
            </p>
            <div className="language-note"><Languages size={19} /> Bilingual delivery in Arabic and English</div>
          </div>

          <div className="approach-steps">
            {steps.map((step) => (
              <article className="approach-step" key={step.number}>
                <span>{step.number}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="programs section" id="programs" aria-labelledby="programs-title">
          <div className="section-heading">
            <div>
              <span className="section-kicker light">Training portfolio</span>
              <h2 id="programs-title">Programs we deliver.</h2>
            </div>
            <p>
              Delivered in-house or as open enrollment, in Arabic or English, and tailored to each organisation’s
              audience and business goals.
            </p>
          </div>
          <div className="program-grid">
            {portfolio.map((group) => (
              <article className="program-group" key={group.area}>
                <h3>{group.area}</h3>
                <ul>
                  {group.programs.map((program) => <li key={program}>{program}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="history section" id="history" aria-labelledby="history-title">
          <div className="section-heading">
            <div>
              <span className="section-kicker">Our story</span>
              <h2 id="history-title">One idea, <em>since 2011.</em></h2>
            </div>
            <p>
              AssetsMark began with one idea: that the best investment a company can make is in its people. Founded in
              April 2011 by Dr. Shaher Shohdy Shaaban, it has grown into a training and consultancy partner for banks,
              pharma companies, hospitals and government bodies across the region.
            </p>
          </div>
          <ol className="timeline">
            {timeline.map((item) => (
              <li key={item.year}>
                <span className="timeline-year">{item.year}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <dl className="company-facts">
            <div><dt>Founded</dt><dd>April 2011</dd></div>
            <div><dt>Legal form</dt><dd>Simple limited partnership</dd></div>
            <div><dt>Home base</dt><dd>Egypt</dd></div>
          </dl>
        </section>

        <section className="founder" id="founder" aria-labelledby="founder-title">
          <div className="founder-image-wrap">
            <span className="founder-year">24+ years<br />of experience</span>
            <img src="/dr-shaher-shohdy.jpg" alt="Dr Shaher Shohdy" />
          </div>
          <div className="founder-copy">
            <span className="section-kicker light">Founder-led by design</span>
            <h2 id="founder-title">Experience across people, performance and business.</h2>
            <p className="founder-lead">
              Dr. Shaher Shohdy Shaaban founded and manages AssetsMark, bringing 24 years of leadership experience in
              sales, marketing, human resources and training to every engagement.
            </p>
            <p>
              A former HR manager for international companies across MENA and Africa, his work spans pharma, FMCG,
              medical devices, NGOs, petroleum, airlines and banking. He co-founded GROW Pharmacy Academy and serves on
              the National Training Academy’s Expert Competencies and ACCET accreditation committees.
            </p>
            <div className="founder-credentials">
              <span><CheckCircle2 size={17} /> DBA, Int’l Business School of Scandinavia</span>
              <span><CheckCircle2 size={17} /> ICF Certified Coach</span>
              <span><CheckCircle2 size={17} /> Harvard Business Educator, edX</span>
              <span><CheckCircle2 size={17} /> Consultant with Escala &amp; PwC</span>
              <span><CheckCircle2 size={17} /> Certified Instructor, Egyptian Banking Institute</span>
              <span><CheckCircle2 size={17} /> Certified Trainer Consultant, NEC</span>
              <span><CheckCircle2 size={17} /> HR Certificate, George Washington Univ.</span>
              <span><CheckCircle2 size={17} /> Strategic HR Diploma &amp; PCT, AUC</span>
            </div>
            <a className="founder-link" href="#contact">Work with Dr Shaher <ArrowRight size={17} /></a>
          </div>
        </section>

        <section className="sectors section" id="clients" aria-labelledby="clients-title">
          <div className="section-heading sector-heading">
            <div>
              <span className="section-kicker">Trusted by</span>
              <h2 id="clients-title">Different industries.<br /><em>One human challenge.</em></h2>
            </div>
            <p>
              More than 100 organisations in the private and governmental sectors. Programs were delivered directly by
              AssetsMark and through our training and academic partners.
            </p>
          </div>
          <div className="client-list">
            {clientSectors.map((group, index) => (
              <details className="client-sector" key={group.sector} open={index === 0}>
                <summary>
                  <span className="client-count">{group.count}</span>
                  <strong>{group.sector}</strong>
                  <ChevronRight className="client-chevron" size={18} />
                </summary>
                <p>{group.clients}</p>
              </details>
            ))}
          </div>

          <div className="engagements">
            <div className="engagement-copy">
              <span className="section-kicker">Consultancy &amp; partnerships</span>
              <h3>Selected engagements</h3>
            </div>
            <div className="engagement-grid">
              {engagements.map((item, index) => (
                <article key={item.name}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <h4>{item.name}</h4>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
          <div className="partner-cloud" aria-label="Training and academic partners">
            <span className="section-kicker">Training &amp; academic partners</span>
            <ul>
              {partners.map((partner) => <li key={partner}>{partner}</li>)}
            </ul>
          </div>
        </section>

        <section className="contact" id="contact" aria-labelledby="contact-title">
          <div className="contact-copy">
            <span className="section-kicker light">Start a conversation</span>
            <h2 id="contact-title">Let’s grow together.</h2>
            <p>
              Share the challenge, audience and outcome you have in mind. We’ll respond with a practical starting
              point for your training or consultancy brief.
            </p>
            <div className="contact-details">
              <a href={`mailto:${contactEmail}`}><Mail size={18} /> {contactEmail}</a>
              <a href="tel:+201000534456"><Phone size={18} /> +20 100 053 4456</a>
            </div>
            <div className="contact-principle">
              <Sparkles size={20} />
              <span><strong>Invest and grow.</strong> In people, in systems and in lasting performance.</span>
            </div>
          </div>

          <div className="contact-form-wrap">
            {formStatus === 'success' ? (
              <div className="form-message success" role="status">
                <CheckCircle2 size={34} />
                <h3>Thank you for reaching out.</h3>
                <p>Your enquiry has been received. We’ll be in touch soon.</p>
                <button type="button" onClick={() => setFormStatus('idle')}>Send another enquiry</button>
              </div>
            ) : (
              <form
                className="contact-form"
                name="consultancy-enquiry"
                method="POST"
                data-netlify="true"
                data-netlify-honeypot="bot-field"
                onSubmit={handleSubmit}
              >
                <input type="hidden" name="form-name" value="consultancy-enquiry" />
                <p className="honeypot" aria-hidden="true">
                  <label>Do not fill this field <input name="bot-field" tabIndex={-1} autoComplete="off" /></label>
                </p>
                <div className="field-row">
                  <label>
                    <span>Your name</span>
                    <input name="name" type="text" autoComplete="name" placeholder="Name and surname" required />
                  </label>
                  <label>
                    <span>Work email</span>
                    <input name="email" type="email" autoComplete="email" placeholder="name@company.com" required />
                  </label>
                </div>
                <div className="field-row">
                  <label>
                    <span>Organization</span>
                    <input name="organization" type="text" autoComplete="organization" placeholder="Company or institution" />
                  </label>
                  <label>
                    <span>Area of interest</span>
                    <select name="interest" defaultValue="">
                      <option value="" disabled>Select a service</option>
                      {services.map((service) => <option key={service.number}>{service.title}</option>)}
                      <option>Other</option>
                    </select>
                  </label>
                </div>
                <label>
                  <span>Tell us about the need</span>
                  <textarea name="message" rows={4} placeholder="Audience, challenge, timing and desired outcome" required />
                </label>
                {formStatus === 'error' && (
                  <p className="form-error" role="alert">The form could not be sent. Please try again or use the contact details.</p>
                )}
                <button className="button form-submit" type="submit" disabled={formStatus === 'sending'}>
                  {formStatus === 'sending' ? 'Sending enquiry…' : 'Send enquiry'}
                  {formStatus !== 'sending' && <ArrowRight size={17} />}
                </button>
              </form>
            )}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-brand">
          <img src="/assetsmark-logo.jpg" alt="AssetsMark Invest and Grow logo" />
          <div><strong>AssetsMark</strong><span>Training &amp; Consultancy</span></div>
        </div>
        <p>AssetsMark is registered in Egypt as a simple limited partnership, established April 2011. Serving the Middle East and North Africa.</p>
        <div className="footer-meta">
          <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
          <span>© {new Date().getFullYear()} AssetsMark</span>
          <a href="#top">Back to top <ArrowRight size={14} /></a>
        </div>
      </footer>
    </div>
  )
}
