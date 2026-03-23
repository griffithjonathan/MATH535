export interface Topic {
  id: string;
  title: string;
  section: string;
  content: string;
  examples: string;
  notes: string;
  homework: string;
  interactive?: string;
}

export interface Chapter {
  id: string;
  number: number;
  title: string;
  description: string;
  topics: Topic[];
}
