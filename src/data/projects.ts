export interface Project {
  id: string
  name: string
  description: string
  techStack: string[]
  repoUrl?: string
  liveUrl?: string
  featured?: boolean
}

export const PROJECTS: Project[] = [
  {
    id: 'pdf-processor',
    name: 'PDF Toolkit',
    description:
      'A privacy-focused PDF toolkit built with Streamlit. Merge, slice, and drop pages from PDFs with all processing done in memory — no files are written to disk.',
    techStack: ['Python', 'Streamlit', 'PyPDF'],
    repoUrl: 'https://github.com/amitachengode/pdf-processor',
    liveUrl: 'https://pdfisbeingprocessed.streamlit.app/',
    featured: true,
  },
  {
    id: 'study-planner',
    name: 'Study Planner',
    description:
      'A personal RAG assistant that ingests a syllabus PDF, embeds it into a local Chroma database, and answers questions through a Streamlit chat UI using hybrid BM25 and vector retrieval with a Gemini chat model.',
    techStack: ['Python', 'ChromaDB', 'Streamlit', 'Gemini', 'sentence-transformers'],
    repoUrl: 'https://github.com/amitachengode/study-planner',
    featured: true,
  },
  {
    id: 'weather-app',
    name: 'Weather App',
    description:
      'A small desktop GUI that shows current local weather using Open-Meteo, with WMO weather-code mapping, time-aware descriptions, and matching images. Refreshes every 10 seconds.',
    techStack: ['Python', 'CustomTkinter', 'Open-Meteo', 'Pillow'],
    repoUrl: 'https://github.com/amitachengode/weather-app',
  },
]
