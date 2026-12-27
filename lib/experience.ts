export type Experience = {
  company: string;
  title: string;
  /** "YYYY-MM" */
  start: string;
  /** "YYYY-MM". Leave out for your current role */
  end?: string;
  wins: [string, string] | [string, string, string];
  technologies?: string[];
};

/** Newest first. The section and its nav link stay hidden while this is empty. */
export const experience: Experience[] = [];
