// What works today, shown on the AutoFlow AI page. Update it as each part goes live,
// so the page never promises more than the deployed site does.
//
// Checked against the deployed site on 14 Dec 2026: accounts are on, the workspace
// lists a signed-in visitor's projects and their six stages, and no stage can be run.

export type Status = "live" | "needs-setup" | "planned";

export const AUTOFLOW_STATUS: { name: string; what: string; status: Status; needs?: string }[] = [
  {
    name: "Account",
    what: "Sign up, log in and reset your password. One account for the Directory and AutoFlow AI.",
    status: "live",
  },
  {
    name: "Workspace",
    what: "After signing in: your projects and their six stages. New projects cannot be created here yet.",
    status: "live",
  },
  { name: "Research", what: "Topic brief with real, linked sources", status: "planned" },
  { name: "Script", what: "Scene-by-scene narration you can edit", status: "planned" },
  { name: "Voice", what: "AI voiceover with subtitles, or your own recording", status: "planned" },
  {
    name: "Video assembly",
    what: "16:9 video from your images, voice and subtitles",
    status: "planned",
  },
  {
    name: "Thumbnail and metadata",
    what: "Thumbnail, title, description, tags and chapters",
    status: "planned",
  },
  {
    name: "Publishing to YouTube",
    what: "Upload as Private after your approval",
    status: "planned",
  },
];

export const STATUS_LABEL: Record<Status, string> = {
  live: "Works now",
  "needs-setup": "Built, needs set-up",
  planned: "Not built yet",
};
