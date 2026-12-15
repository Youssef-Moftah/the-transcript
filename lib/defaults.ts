// Default homepage / about copy. Anything saved in the admin "Static pages" tab overrides these.
export const DEFAULTS: Record<string, Record<string, string>> = {
  hero: { line1: "THE TRANSCRIPT", line2: "Where Biology Meets Discovery." },
  intro: { text: "An independent student-led biotechnology journal publishing molecular research, lab protocols, datasets, and conversations from the life sciences community." },
  meta: {
    format: "Articles, research explainers, lab protocols, datasets, and podcasts",
    audience: "University biotechnology students and emerging life-science researchers",
    review: "Every submission is peer-edited by student editors before publication",
  },
  overview: {
    title: "Research written by the people running the experiments.",
    text: "THE TRANSCRIPT is an independent publishing platform for biotechnology students. It gives articles, ideas, protocols, and podcast episodes a permanent editorial home.",
  },
  problem: {
    title: "Good student work disappears after the grade.",
    text: "A strong experiment gets written up for one course, shared with one professor, and never seen again. Publishing should be as accessible as submitting a lab report, and the result should be rigorous, permanent, and citable.",
  },
  process: {
    title: "Three steps from draft to published.",
    step1_title: "Write it",
    step1_text: "Write an article, share an idea or experiment, or upload a podcast episode.",
    step2_title: "Get it reviewed",
    step2_text: "An editor reviews the manuscript for clarity, citations, and structure before publication.",
    step3_title: "Publish it",
    step3_text: "The post enters the journal archive where students can read, save, and discuss it.",
  },
  lab: {
    title: "Two tools from the lab.",
    text: "Interactive scientific widgets right in the layout. Scan a genome for a CRISPR guide sequence, or monitor a fermentation run across temperature and pH.",
  },
  library: { title: "Read the journal.", text: "Published articles, ideas, and protocols, filterable by topic." },
  about: {
    title: "About THE TRANSCRIPT",
    intro: "An independent student-led biotechnology journal.",
    mission_title: "What we publish",
    mission_text: "Articles that explain current research, reproducible protocols and experiments worth sharing, and long-form podcast conversations with people in the field.",
    who_title: "Who it is for",
    who_text: "Biotechnology students who want their work read with editorial care, and anyone curious about the biological sciences.",
    join_title: "Write for us.",
    join_text: "Create an account, submit your first manuscript, and our student editorial board will review it.",
  },
};

type Row = { id?: string; section_name: string; content_json: Record<string, string> };

export function mergeSettings(rows: Row[]) {
  const out = Object.entries(DEFAULTS).map(([section_name, d]) => {
    const row = rows.find((r) => r.section_name === section_name);
    return { id: row?.id ?? section_name, section_name, content_json: { ...d, ...(row?.content_json ?? {}) } };
  });
  rows.filter((r) => !(r.section_name in DEFAULTS)).forEach((r) => out.push({ id: r.id ?? r.section_name, section_name: r.section_name, content_json: r.content_json }));
  return out;
}
export const pick = (s: ReturnType<typeof mergeSettings>, name: string) => s.find((x) => x.section_name === name)?.content_json ?? {};
