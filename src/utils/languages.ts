export const LANGUAGE_CONFIG = {
  javascript: { label: 'JavaScript', monaco: 'javascript', judge0Id: 63 },
  typescript: { label: 'TypeScript', monaco: 'typescript', judge0Id: 74 },
  python: { label: 'Python 3', monaco: 'python', judge0Id: 71 },
  java: { label: 'Java', monaco: 'java', judge0Id: 62 },
  cpp: { label: 'C++', monaco: 'cpp', judge0Id: 54 },
  c: { label: 'C', monaco: 'c', judge0Id: 50 },
  csharp: { label: 'C#', monaco: 'csharp', judge0Id: 51 },
  go: { label: 'Go', monaco: 'go', judge0Id: 60 },
  rust: { label: 'Rust', monaco: 'rust', judge0Id: 73 },
  ruby: { label: 'Ruby', monaco: 'ruby', judge0Id: 72 },
  kotlin: { label: 'Kotlin', monaco: 'kotlin', judge0Id: 78 },
  swift: { label: 'Swift', monaco: 'swift', judge0Id: 83 },
  php: { label: 'PHP', monaco: 'php', judge0Id: 68 }
} as const;

export type LanguageSlug = keyof typeof LANGUAGE_CONFIG;

