import type { Project } from '@/types/project'

const ragStack = ['React.js (Vite)', 'JavaScript', 'Google Gemini API', 'Vanilla CSS', 'Vercel Serverless Functions']

export const projects: Project[] = [
  {
    id: 'citebench',
    title: 'CiteBench',
    subtitle: 'RAG Evaluation Observatory',
    category: 'AI Systems & RAG',
    summary: 'Test PDF answers across 50 questions.',
    image: { src: '/images/projects/citebench.png', alt: 'CiteBench results across three evaluation runs' },
    technologies: ragStack,
    metrics: [
      { value: '92%', label: 'Overall score' },
      { value: '98%', label: 'Answer accuracy' },
      { value: '3.4 s', label: 'Mean latency' },
    ],
    links: { live: 'https://citebench-jet.vercel.app', github: 'https://github.com/VaisakhCodes/citebench' },
    caseStudy: {
      overview: 'An answer can be factually correct and still point to the wrong page. I built CiteBench to score those two things separately and see what changed between runs.',
      sections: [
        { heading: 'What the benchmark tests', text: 'The suite covers easy facts, two-page synthesis, tricky wording and questions the system should refuse. I grouped failures into wrong page, wrong fact, missed refusal and hallucinated extra detail.' },
        { heading: 'Finding the regression', text: 'Across three tracked runs, the grading sheet flagged a drop to 84% overall on run 2. The next run recovered to 92% (46/50). Answer accuracy rose from 96% to 98%, a gain of two percentage points.' },
        { heading: 'Reducing query time', text: 'I revised the prompt for questions that need evidence from several pages, set decoding temperature to zero and routed requests to a faster model first. Mean latency fell 80.1%, from 17.0 seconds to 3,388 ms.' },
        { heading: 'Reviewing citations', text: 'The light grading sheet lets me compare runs and call the live judge at /api/spot-check. The model refused every trap question, but matched the exact set of source pages on only 27 of 50 questions.' },
      ],
      results: [
        { value: '46/50', label: 'Overall passes' },
        { value: '10/10', label: 'Trap refusals' },
        { value: '54%', label: 'Exact page sets' },
      ],
    },
  },
  {
    id: 'slotguard',
    title: 'SlotGuard',
    subtitle: 'Autonomous Receptionist Agent',
    category: 'AI Systems & RAG',
    summary: 'Book slots and approve email replies.',
    image: { src: '/images/projects/slotguard.png', alt: 'SlotGuard calendar and step-by-step booking trace' },
    technologies: ['Python', 'FastAPI', 'Google Gemini API', 'Pydantic v2', 'React.js (Vite)', 'Vanilla CSS', 'Vercel'],
    metrics: [
      { value: '8', label: 'Max steps' },
      { value: '$0.05', label: 'Request cap' },
      { value: '4', label: 'Stop rules' },
    ],
    links: { live: 'https://slotguard-agent-tygs.vercel.app', github: 'https://github.com/VaisakhCodes/slotguard-agent' },
    caseStudy: {
      overview: 'I wanted people to see each decision the agent makes and keep control over messages sent in their name.',
      sections: [
        { heading: 'Following a booking', text: 'Gemini calls three native tools to check availability, book a slot and send email. A live trace shows each call. If a slot becomes unavailable, the agent can recover from the conflict and find an alternative.' },
        { heading: 'The four-part stop rule', text: 'The server stops execution at eight steps or $0.05 per request. Every run must report a terminal status. The email tool also requires signed confirmation from a human before it can dispatch anything.' },
        { heading: 'Testing edge cases', text: 'Visitors can try presets without signing in and reset the calendar immediately. A sliding window limits requests per IP address.' },
      ],
    },
  },
  {
    id: 'receiptlens',
    title: 'ReceiptLens',
    subtitle: 'Structured Bill Extractor',
    category: 'AI Systems & RAG',
    summary: 'Check totals on bilingual receipts.',
    image: { src: '/images/projects/receiptlens.png', alt: 'ReceiptLens bill image and extracted ledger entries' },
    technologies: ['React.js (Vite)', 'HTML5 Canvas', 'Google Gemini API', 'JavaScript', 'Vanilla CSS', 'Vercel Serverless Functions'],
    metrics: [
      { value: '5/6', label: 'Bills correct' },
      { value: '<1 MB', label: 'Upload size' },
      { value: '2', label: 'Languages' },
    ],
    links: { live: 'https://receiptlens-eight.vercel.app', github: 'https://github.com/VaisakhCodes/receiptlens' },
    caseStudy: {
      overview: 'Printed, handwritten and crumpled bills rarely share a layout. I built a browser-based workflow that lets people inspect the numbers before saving an entry, without signing in.',
      sections: [
        { heading: 'Reading the bill', text: 'HTML5 Canvas compresses the image below 1 MB in the browser. Gemini extracts English and Malayalam details using a strict OpenAPI responseSchema. The server limits requests by IP and falls back across models.' },
        { heading: 'Checking the total', text: 'The validator calculates amounts in integer paise to avoid rounding errors. The Fix-It workflow highlights discrepancies so the user can correct the extraction before saving it to a localStorage ledger.' },
        { heading: 'Real receipts', text: 'Five of six real-world bills passed the live end-to-end benchmark. The public demo includes five sample bills for visitors to try.' },
      ],
    },
  },
  {
    id: 'docucite',
    title: 'DocuCite',
    subtitle: 'Grounded PDF RAG Application',
    category: 'AI Systems & RAG',
    summary: 'Trace PDF answers to the source page.',
    image: { src: '/images/projects/docucite.png', alt: 'DocuCite answer with citations beside the source PDF' },
    technologies: [...ragStack, 'unpdf'],
    metrics: [
      { value: '3,072', label: 'Dimensions' },
      { value: '500', label: 'Page limit' },
      { value: '50 MB', label: 'PDF limit' },
    ],
    links: { live: 'https://docucite-rag-kappa.vercel.app', github: 'https://github.com/VaisakhCodes/docucite-rag' },
    caseStudy: {
      overview: 'I designed a split-screen PDF workspace so a reader can check an answer without losing their place. Selecting an inline [Page X] citation moves the embedded viewer to that page.',
      sections: [
        { heading: 'From PDF to index', text: 'The browser extracts page text with unpdf. Sequential batches handle custom documents up to 50 MB and 500 pages. A pre-indexed 189-page book lets visitors try it immediately.' },
        { heading: 'Retrieval without a database', text: 'Gemini turns the text into 3,072-dimensional embeddings. Cosine similarity ranks relevant passages without a separate vector database.' },
        { heading: 'When evidence is missing', text: 'The prompt requires the system to refuse unsupported questions. Serverless functions manage fallback models and per-IP rate limits. CiteBench measures how often the answers and citations hold up.' },
      ],
    },
  },
  {
    id: 'tutorflow',
    title: 'TutorFlow',
    subtitle: 'Tutoring Management Platform',
    category: 'Full-Stack',
    summary: 'Plan lessons and track student progress.',
    image: { src: '/images/projects/tutorflow.png', alt: 'TutorFlow lesson schedule and progress overview' },
    technologies: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS', 'Google Gemini API'],
    metrics: [{ value: '2', label: 'User roles' }, { value: '4', label: 'Session stages' }],
    links: { live: 'https://tutorflow-flax.vercel.app', github: 'https://github.com/VaisakhCodes/tutorflow' },
    caseStudy: {
      overview: 'I built TutorFlow around a single session record. Tutors can prepare a lesson, track the work students complete and use that history to plan the next session.',
      sections: [
        { heading: 'Scheduling and permissions', text: 'The server checks access for tutor and student roles. The database prevents double bookings, including when requests overlap.' },
        { heading: 'Session lifecycle', text: 'The server enforces the transition from Scheduled to In Progress, Completed and AI Reviewed. Session notes, homework and progress stay tied to the lesson.' },
        { heading: 'Structured assistance', text: 'Gemini drafts lesson plans, session reviews, homework and progress summaries. The application validates the structure of the generated output before using it.' },
      ],
    },
  },
]
