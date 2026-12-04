// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE to change the text, links and projects on the site.
//  Anything marked  TODO  is a placeholder you should replace.
// ─────────────────────────────────────────────────────────────

export const profile = {
  fullName: "David Onyemechi Osadolor",
  shortName: "David Osadolor",
  role: "Front-end Developer",
  sub: "& Vibe Coder Student",
  intro:
    "I turn ideas into clean, responsive interfaces. I build for the web with modern front-end tools, and I use AI-assisted “vibe coding” to move fast while I learn how every piece works. I just completed a 3-month Frontend Development programme at TS Academy and I'm shipping real projects.",
  status: "Open to opportunities",
  // TODO: replace these with your real details
  email: "your.email@example.com",
  github: "https://github.com/your-username",
  linkedin: "https://www.linkedin.com/in/your-profile",
  whatsapp: "", // e.g. "https://wa.me/234XXXXXXXXXX"  (leave empty to hide)
};

export const greetings = [
  { text: "Alright", label: "UK English" },
  { text: "Hey there", label: "US English" },
  { text: "Ẹ káàbọ̀", label: "Yoruba" },
  { text: "How far", label: "Naija Pidgin" },
];

export const nav = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export const tickerWords = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "TypeScript",
  "Git & GitHub",
  "Vercel",
  "Responsive design",
  "AI-assisted coding",
  "UI polish",
];

export const stats = [
  { value: "2", label: "Live projects shipped" },
  { value: "3 mo", label: "Frontend programme" },
  { value: "Nov '26", label: "Certified" },
];

export const workflow = [
  { step: "01", title: "Idea", text: "Start from a real problem: who is it for and what should it feel like?" },
  { step: "02", title: "Prompt", text: "Describe the interface clearly and let AI draft the first pass quickly." },
  { step: "03", title: "Refine", text: "Read, test and rewrite the code by hand until I understand every line." },
  { step: "04", title: "Ship", text: "Deploy to Vercel, get feedback and keep improving in public." },
];

export const projects = [
  {
    id: "suggestion-box",
    index: "01",
    kicker: "Web app · Class tool",
    title: "100L Suggestion Box",
    url: "https://class-suggestion-box-rho.vercel.app/",
    blurb:
      "A simple, friendly form that lets students in a 100 Level class send suggestions, complaints and requests straight to their Class Governor, with the option to stay anonymous.",
    tags: ["Optional anonymity", "Topic & urgency picker", "2,000-character messages", "Spam-trap field"],
  },
  {
    id: "pentarch",
    index: "02",
    kicker: "Brand website · Media group",
    title: "PENTARCH",
    url: "https://pentarch-iota.vercel.app/",
    blurb:
      "The home page for a group spanning media, talent development, advertising and creative services, with subsidiary cards, a newsletter signup and a contact form.",
    tags: ["Multi-brand layout", "Subsidiary pages", "Newsletter & contact form", "Accessible navigation"],
  },
];

export const education = {
  school: "TS Academy",
  programme: "Frontend Development",
  length: "3-month training programme",
  date: "November 20, 2026",
  certId: "TSCFA26H8T3XYE",
  signedBy: "Adetola Durojaiye, Founder & CEO",
  summary:
    "Completed all programme requirements in Frontend Development, covering how to design, build and ship responsive websites.",
  image: "/certificate.jpg",
};

export const skillGroups = [
  { title: "Core", items: ["HTML5", "CSS3", "JavaScript"] },
  { title: "Frameworks", items: ["React", "Next.js", "Tailwind CSS", "TypeScript"] },
  { title: "Tools", items: ["Git", "GitHub", "Vercel", "VS Code"] },
  { title: "Workflow", items: ["AI-assisted coding", "Prompting", "Responsive design", "Debugging"] },
];

export const footerLine = "Let's build something people love.";
