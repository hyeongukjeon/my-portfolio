import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

// CV data — aligned with the 2026 job applications (Desktop/2026/취업, applicant
// profile and award certificates), CV 2026 and the detailed application CV.
// Each item: { year, title, org, details? } — `details` renders as sub-lines.

const educationData = [
  {
    year: '2024.03 - 2027.02 (expected)',
    title: 'Master of Engineering, Interdisciplinary Program in Urban Design',
    org: 'Seoul National University, Seoul, South Korea (GPA 4.15 / 4.3)',
    details: [
      'Thesis: The Spatial Relationship between Urban Data Center Frontages and the Surrounding Street Environment — Focusing on Cases in Seoul (approved December 2026)',
      'Advisor: Prof. Justin Lim Heejoon — Urban Design Lab (USDL)',
    ],
  },
  {
    year: '2017.03 - 2024.02',
    title: 'Bachelor of Architecture (5-year B.Arch)',
    org: 'Hanyang University ERICA, Ansan, South Korea (GPA 4.02 / 4.5)',
    details: ['Graduated Summa Cum Laude'],
  },
  {
    year: '2022.09 - 2023.02',
    title: 'Exchange Student, Architecture',
    org: 'University of Genova, Genoa, Italy (GPA 30 / 30)',
  },
];

const experienceData = [
  {
    year: '2026.03 - Present',
    title: 'Researcher',
    org: 'Urban Design Lab (USDL), Seoul National University',
    details: [
      'SNU Campus Master Plan 2027–2031, Suwon campus (Feb–Dec 2026) — facility and demand analysis, phased development alternatives (SNU Office of Planning)',
      'Daejeon Station Transfer Center (May–Oct 2026) — demand-based facility capacity with VISSIM scenarios (National Research Foundation of Korea)',
    ],
  },
  {
    year: '2025.06 - 2025.11',
    title: 'Architecture Trainee',
    org: 'Herzog & de Meuron, Basel, Switzerland',
    details: [
      'Research institute and residential project, South Korea — Architecture DD, Interior SD',
      'Model making, master plan (pavilion design, landscape), interior modeling & rendering',
    ],
  },
  {
    year: '2025.01 - 2025.02',
    title: 'Urban Design Intern + Researcher',
    org: 'GRUNDOT, Seoul',
    details: ['Ukraine Reconstruction Master Plan, Lviv — 3D modeling & rendering (D5)'],
  },
  {
    year: '2024.07 - 2024.08',
    title: 'Smart City Team Intern',
    org: 'SAMOO Architects & Engineers, Seoul',
    details: [
      'Data center campus master plan and infrastructure planning',
      'Development research for a corporate heritage complex',
      '3D modeling & rendering',
    ],
  },
  {
    year: '2023.03 - 2026.04',
    title: 'Designer, Design Team (Freelance)',
    org: 'YUN E&G Architects, Busan',
    details: [
      'Schematic and construction drawings, 3D modeling and CG',
      'Construction site support — CJ Logistics warehouse',
    ],
  },
  {
    year: '2022.03 - 2024.02',
    title: 'Lab Member & Researcher',
    org: 'Architecture+ Lab, Hanyang University',
    details: [
      'Seoul MARU Competition: Public Intervention 2022',
      'UIA 2023 Copenhagen Global Student Summit',
      'One Stop Architecture book publication',
      'Teaching Assistant, Architectural Representation Technique 2',
    ],
  },
  {
    year: '2020.12',
    title: 'Design Intern',
    org: 'Studio OASE, Seoul',
    details: ['Uam Public Library Competition'],
  },
];

const awardsData = [
  {
    year: '2026.10',
    title: 'Outstanding Paper Award',
    org: 'Urban Design Institute of Korea — 2026 Fall Conference',
    details: ['Urban Data Center Frontages — street-view segmentation study of Seoul'],
  },
  {
    year: '2025.11',
    title: '2nd Urban Design Works Exhibition',
    org: 'Excellence Award — Urban Design Institute of Korea',
    details: ['Yongsan Riverway: New Face of Han River — with Sanghoon Byun'],
  },
  {
    year: '2025.07',
    title: 'Project Hyperion Design Competition',
    org: 'Honourable Mention — Initiative for Interstellar Studies (i4is)',
    details: ['Galaxy Express 999 — team EBS'],
  },
  {
    year: '2025.03',
    title: 'Garden of Knowledge — Call for Ideas 2025',
    org: 'Honorable Mention — Young Architects Competitions (YAC)',
    details: ['Team AWESOMEKINGSEJONG'],
  },
  {
    year: '2024.12',
    title: 'Infinite Realities 2024 — Architecture Rendering Competition',
    org: 'Honorable Mention — Archiol Competitions',
    details: ['Negotiation City — with Soyun Park, Inseo Cho'],
  },
  {
    year: '2024.10',
    title: '2024 Urban Design Works Exhibition',
    org: 'Grand Prize — Urban Design Institute of Korea',
    details: ['Negotiation City — with Soyun Park, Inseo Cho'],
  },
  {
    year: '2024.09',
    title: 'Form Follows Life',
    org: 'Honorable Mention — Non Architecture',
    details: ['Negotiation City — with Soyun Park, Inseo Cho'],
  },
  {
    year: '2023.06 - 2023.07',
    title: 'Architectural Design Talent',
    org: 'Scholarship — Korea Agency for Infrastructure Technology Advancement (KAIA)',
  },
  {
    year: '2021, 2023',
    title: 'Internationalization Leadership Program',
    org: 'Scholarship — Hanyang University',
  },
  {
    year: '2021.12',
    title: 'Mobility Hub Idea Competition',
    org: 'Nominated — Seoul Metropolitan Government',
    details: ['Motor City'],
  },
  {
    year: '2020, 2021',
    title: 'Department Architecture Awards',
    org: 'Scholarship — Hanyang University',
  },
  {
    year: '2017.11',
    title: 'Engineering Department Academic Competition',
    org: 'Grand Prize — Hanyang University',
  },
];

const publicationData = [
  {
    year: '2026.10',
    title:
      'Pedestrian Environments at Urban Data Center Frontages Compared with Adjacent Parcels: A Street-View Segmentation Analysis of Seoul',
    org: '2026 Urban Design Institute of Korea Fall Conference — Outstanding Paper Award',
    details: ['With Prof. Justin Lim Heejoon, SNU Graduate School of Environmental Studies'],
  },
  {
    year: '2026',
    title:
      'Street-Level Visual Exposure of Urban Data Centers: A Context-Typology Approach to Urban Design Review in Seoul and the Seoul Metropolitan Area',
    org: 'ISAIA 2026, 15th International Symposium on Architectural Interchanges in Asia — abstract accepted (not presented)',
    details: ['First author, with Prof. Justin Lim Heejoon'],
  },
  {
    year: '2024.07',
    title: 'Robust Compact City (Book)',
    org: 'Seoul National University Urban Design Studio 1 — ISBN 9788955924817',
  },
  {
    year: '2023.10',
    title: 'A Study on a Sustainable Apartment Prototype Integrating Waste Management',
    org: 'AIK 2023 Autumn Annual Conference, Undergraduate Division — Proceedings Vol.41 No.2',
    details: ['First author and presenter'],
  },
];

const exhibitionData = [
  {
    year: '2026.08',
    title: '23rd SAMOO Design Workshop (SDW)',
    org: 'SAMOO Architects & Engineers — completed',
    details: ['Individual project: Crack Link — from public area to public volume'],
  },
  {
    year: '2026.07',
    title: 'Open Walks Seoul Summer School',
    org: 'MIT Senseable City Lab × Seoul AI Foundation, Seoul',
    details: [
      '32-hour summer school (13–16 July) — segmentation of street-level video',
      'Team project: Hearing Paths — tactile paving continuity and audio guidance',
    ],
  },
  {
    year: '2024.07',
    title: 'Robust Compact City Exhibition',
    org: 'Seoul National University Urban Design Studio 1, Seoul',
  },
  {
    year: '2023.01 - 2023.07',
    title: 'UIA 2023 Copenhagen Global Student Summit',
    org: 'Workshop & Exhibition (Sustainable Futures: Leave No One Behind), Copenhagen',
    details: [
      'Directing school — coordinated 20 participating schools',
      'Presented the graduation project, Living Loop, to around 200 participants',
    ],
  },
  {
    year: '2021.10 - 2021.11',
    title: 'Venice Architecture Biennale 2021 — Korean Pavilion',
    org: 'Workshop & Exhibition (Future School: Beyond the Inevitable, Seoul and Genova)',
    details: ['Compared Seoul and Genoa with students of the University of Genova'],
  },
  {
    year: '2020.08 - 2022.08',
    title: 'UAUS Pavilion Exhibition',
    org: 'Union of Architecture University Students, Seoul',
    details: ['University representative team — design, self-construction and exhibition of full-scale pavilions'],
  },
  {
    year: '2018.07',
    title: "Young Architects' Travel Program",
    org: 'Hanwha Construction Volunteer Program — Outstanding Volunteer Team (2nd of 10)',
    details: ['Architecture classes for middle school students'],
  },
  {
    year: '2017.03 - 2020.10',
    title: 'POLY ART',
    org: 'Hanyang University Architectural Research Club',
  },
];

const skillsData = [
  {
    label: 'Design',
    body: 'Rhinoceros, Grasshopper, Revit, AutoCAD · Illustrator, InDesign, Photoshop · V-Ray, Enscape, D5',
  },
  { label: 'Research', body: 'QGIS, Python, R, STATA, VISSIM' },
  { label: 'Languages', body: 'English (IELTS 7.0, OPIc IH), Korean (native)' },
];

const tabs = [
  { id: 'experience', label: 'Experience', data: experienceData },
  { id: 'education', label: 'Education', data: educationData },
  { id: 'awards', label: 'Awards', data: awardsData },
  { id: 'publications', label: 'Publications', data: publicationData },
  { id: 'exhibitions', label: 'Exhibitions & Activities', data: exhibitionData },
];

export default function About() {
  const [activeTab, setActiveTab] = useState('experience');
  const activeData = tabs.find((tab) => tab.id === activeTab)?.data || [];

  return (
    <main className="min-h-screen bg-paper pb-24 pt-32 text-ink">
      <section className="mx-auto w-full max-w-site px-6 md:px-10 lg:px-16">
        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="max-w-[1120px] font-inter text-4xl font-medium leading-[1.05] tracking-tight text-ink md:text-6xl"
        >
          I believe architecture is not merely about building structures. It is
          about shaping the way people experience the world.
          <span className="text-ink-40">
            {' '}
            My work explores the boundaries between architecture and urban
            design, seeking spaces that respond to human needs and the
            complexities of the city.
          </span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.15, ease: 'easeOut' }}
          className="mt-20 flex justify-end border-b border-line pb-20"
        >
          <p className="w-full font-inter text-base leading-7 text-ink-70 md:w-[55%]">
            I am Hyeonguk Jeon, an architect and urban designer from Seoul, South Korea.
            My work explores the threshold between architecture and urban design, focusing on
            creating spaces that respond to human experience, ecological performance, and the
            complexities of the contemporary city. Through my Traineeship at Herzog &amp; de Meuron
            in Basel and my master's studies in Urban Design at Seoul National University, I integrate
            computational design, advanced modeling, and research-driven planning to shape sustainable urban futures.
            At the SNU Urban Design Lab, I currently research how urban data centers meet the street.
          </p>
        </motion.div>

        <div id="cv" className="pt-12">
          <div className="mb-12 flex flex-wrap gap-8 md:gap-12">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`relative border-b pb-3 font-inter text-[11px] font-medium uppercase tracking-[0.14em] transition-colors duration-200 ${
                  activeTab === tab.id
                    ? 'border-ink text-ink'
                    : 'border-transparent text-ink-40 hover:text-ink'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
            >
              {activeData.map((item) => (
                <div
                  key={`${item.year}-${item.title}`}
                  className="grid grid-cols-[120px_minmax(0,1fr)] gap-5 border-b border-line py-6 md:grid-cols-[200px_minmax(0,1fr)]"
                >
                  <span className="font-inter text-sm text-ink-40">
                    {item.year}
                  </span>
                  <div>
                    <h2 className="font-inter text-base font-medium text-ink md:text-lg">
                      {item.title}
                    </h2>
                    <p className="mt-1 font-inter text-sm text-ink-70">
                      {item.org}
                    </p>
                    {item.details && (
                      <ul className="mt-3 space-y-1">
                        {item.details.map((detail) => (
                          <li
                            key={detail}
                            className="flex gap-2 font-inter text-[13px] leading-5 text-ink-70"
                          >
                            <span aria-hidden="true" className="text-ink-40">
                              &ndash;
                            </span>
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-8 border-t border-line pt-10 md:grid-cols-[200px_minmax(0,1fr)] md:gap-5">
          <h2 className="font-inter text-[11px] font-medium uppercase tracking-[0.14em] text-ink">
            Skills
          </h2>
          <dl className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {skillsData.map((skill) => (
              <div key={skill.label}>
                <dt className="font-inter text-[11px] font-medium uppercase tracking-[0.14em] text-ink-40">
                  {skill.label}
                </dt>
                <dd className="mt-2 font-inter text-sm leading-6 text-ink">
                  {skill.body}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </main>
  );
}
