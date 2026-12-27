import { portfolio } from "@/data/portfolio";

export const suggestedQuestions = [
  "What is Mouna studying?",
  "What are her skills?",
  "Tell me about her projects",
  "How can I contact Mouna?",
  "Can I see her project demos?",
  "Where is her résumé?",
] as const;

const unknown = "I don't have that detail in Mouna's portfolio yet. Try asking about her education, skills, projects, research, résumé, or contact details.";

/** Deliberately limited to information already published in the portfolio. */
export function quickAnswer(question: string): string {
  const text = question.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f’']/g, "");

  // Do not infer personal details, employment history, or project outcomes.
  if (/\b(award|awards|salary|age|birthday|married|favorite|favourite|internship|internships|employment|employer|hired|job experience|work experience|work history|professional experience|graduation year|graduate year|when.*graduate|when.*finish|speak|spoken|fluent|role in|responsibility|responsibilities|result|results|outcome|outcomes|measured|metric|metrics|contribution|contributions|personally|individually|team|lead|led|deployed|deployment|production)\b/.test(text)) return unknown;

  const gesture = portfolio.projects.find((project) => project.id === "gesture-home-automation");
  const bmw = portfolio.projects.find((project) => project.id === "bmw-website-clone");
  const netflix = portfolio.projects.find((project) => project.id === "netflix-website-clone");

  if (/\b(resume|cv)\b/.test(text)) {
    return `You can preview or download Mouna's résumé here: ${portfolio.resume}`;
  }
  if (/\b(contact|email|mail|reach|linkedin|github|connect)\b/.test(text)) {
    return `You can reach Mouna at ${portfolio.email}. Her LinkedIn is ${portfolio.linkedin} and GitHub is ${portfolio.github}.`;
  }
  if (/\b(ai lab|model|sentiment|classification|inference)\b/.test(text)) {
    return "The AI Lab presents sentiment analysis, hand gesture recognition, and image classification concepts. These features require configured models; the portfolio does not currently show sample predictions.";
  }
  if (/\b(research|accessibility|accessible|limited mobility)\b/.test(text) && !/\b(bmw|netflix)\b/.test(text)) {
    return `Mouna is interested in AI, machine learning and accessible interaction. Her ${gesture?.shortTitle ?? "gesture-based smart home"} academic project explores hand gestures as an alternative way to control household appliances.`;
  }
  if (/\b(bmw|netflix|gesture|gestures|automation|smart home)\b/.test(text)) {
    const project = /\bbmw\b/.test(text) ? bmw : /\bnetflix\b/.test(text) ? netflix : gesture;
    if (!project) return unknown;
    const demo = project.demo ? ` A portfolio demonstration is available at ${project.demo}` : " The portfolio does not list a live demo for this project.";
    return `${project.title}: ${project.description} Technologies: ${project.technologies.join(", ")}. ${project.approach}${demo}`;
  }
  if (/\b(demo|demos|demonstration|demonstrations)\b/.test(text)) {
    return `You can explore the ${bmw?.shortTitle ?? "BMW website clone"} demonstration at ${bmw?.demo ?? "/demos/bmw"} and the ${netflix?.shortTitle ?? "Netflix website clone"} demonstration at ${netflix?.demo ?? "/demos/netflix"}. These are frontend portfolio demonstrations.`;
  }
  if (/\b(project|projects|work|built|builds|portfolio)\b/.test(text)) {
    return `Mouna's portfolio features ${portfolio.projects.map((project) => project.shortTitle).join(", ")}. The gesture project explores accessibility, while the two website recreations use HTML and CSS. Ask about a project or its demo for more details.`;
  }
  if (/\b(certification|certificate|course|training|jspiders)\b/.test(text)) {
    return `Mouna completed ${portfolio.certification.title} training at ${portfolio.certification.institution}, ${portfolio.certification.period}.`;
  }
  if (/\b(education|study|studying|studies|college|university|degree|mca|bca|academic|qualification|qualifications)\b/.test(text)) {
    return `Mouna is currently pursuing a ${portfolio.education[0].degree} (${portfolio.education[0].short}) at ${portfolio.education[0].institution}. She completed a ${portfolio.education[1].degree} at ${portfolio.education[1].institution} in ${portfolio.education[1].year}.`;
  }
  if (/\b(skill|skills|technology|technologies|language|languages|programming|java|python|sql|html|css|javascript|tensorflow|opencv)\b/.test(text)) {
    return `Mouna's listed technical skills include ${portfolio.skills.map((skill) => skill.name).join(", ")}. ${portfolio.skillContexts.map((item) => item.description).join(" ")}`;
  }
  if (/\b(interest|interests|passion|passions|career|role|roles|ai|machine learning)\b/.test(text)) {
    return `Mouna describes herself as an ${portfolio.headline.toLowerCase()}. Her listed interests include ${portfolio.interests.join(", ")}.`;
  }
  if (/\b(where.*based|location|located|bangalore)\b/.test(text)) {
    return "Mouna's portfolio identifies her as an MCA student in Bangalore.";
  }
  if (/\b(who|about|introduce|introduction|background)\b/.test(text)) {
    return `${portfolio.name} is an ${portfolio.headline.toLowerCase()} currently pursuing an MCA at ${portfolio.education[0].institution}. Her portfolio features projects in accessibility and frontend web development.`;
  }
  return unknown;
}
