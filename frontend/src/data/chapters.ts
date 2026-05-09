export interface Chapter {
  id: string;
  title: string;
  path: string;
}

export const chapters: Chapter[] = [
  { id: "01", title: "Claude Code คืออะไร?", path: "/chapters/01" },
  { id: "02", title: "การติดตั้งและตั้งค่า", path: "/chapters/02" },
  { id: "03", title: "Claude Code ทำงานอย่างไร?", path: "/chapters/03" },
  { id: "04", title: "ฟีเจอร์สำคัญ", path: "/chapters/04" },
  { id: "05", title: "Workflow ที่ได้ผล", path: "/chapters/05" },
  { id: "06", title: "MCPs", path: "/chapters/06" },
  { id: "07", title: "Subagents", path: "/chapters/07" },
  { id: "08", title: "Skills", path: "/chapters/08" },
  { id: "09", title: "Plugins", path: "/chapters/09" },
  { id: "10", title: "Hooks", path: "/chapters/10" },
  { id: "11", title: "Output Styles", path: "/chapters/11" },
  { id: "12", title: "/Insights", path: "/chapters/12" },
  { id: "13", title: "Worktrees", path: "/chapters/13" },
];
