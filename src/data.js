import {
  SiGo,
  SiJavascript,
  SiLaravel,
  SiPython,
  SiReact,
  SiRubyonrails,
  SiTailwindcss,
  SiVuedotjs,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import EmailIcon from "./icons/EmailIcon";
import LinkedInIcon from "./icons/LinkedinIcon";
import WhatsAppIcon from "./icons/WhatsappIcon";

export const resumeUrl =
  "https://drive.google.com/file/d/1qX5KCrARB2RPCJ062JVM8fchuoZBcqVU/view";

export const email = "joeylim016@gmail.com";

export const contacts = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/joeylimjunyi/",
    Icon: LinkedInIcon,
  },
  { label: "WhatsApp", href: "https://wa.me/60163035651", Icon: WhatsAppIcon },
  { label: "Email", href: `mailto:${email}`, Icon: EmailIcon },
];

export const experience = [
  {
    company: "Payboy",
    period: "Feb 2025 – Present",
    role: "Full Stack Software Engineer",
    description:
      "I build and maintain features for a payroll and HR platform, from the database to the interface. I also optimized database queries, cutting response time by about 50%.",
    stack: ["Ruby on Rails", "Vue", "Postgres"],
  },
  {
    company: "Mulah Rewards",
    period: "Feb 2024 – Oct 2024",
    role: "Full Stack Software Engineer",
    description:
      "I built features for a loyalty CRM with product managers and QA, and integrated third-party APIs including Stripe, Meta and Google.",
    stack: ["Ruby on Rails", "Vue", "Postgres", "GraphQL"],
  },
];

export const projects = [
  {
    name: "Crypto DCA Calculator",
    href: "https://dca.joeylim.my/",
    description:
      "See what buying crypto on a schedule would have made you, using live CoinGecko prices.",
  },
  {
    name: "KL Commute",
    href: "https://klcommute.joeylim.my/",
    description:
      "Should I take the train today? A Klang Valley commute dashboard that combines rail routes, weather and rain forecasts from Malaysian open data.",
  },
  {
    name: "Innobat.ai",
    href: "https://innobat.mycscums.com.my/",
    description:
      "AI tool that generates product ideas by analyzing a brand's current offerings.",
  },
  {
    name: "MyCSC@UMS",
    href: "https://staging.mycscums.com.my/",
    description:
      "Role-based CRM system to streamline clinic operations, built for MyCyberSecurity UMS™.",
  },
];

export const techStack = [
  { name: "Vue", Icon: SiVuedotjs },
  { name: "React", Icon: SiReact },
  { name: "Rails", Icon: SiRubyonrails },
  { name: "Python", Icon: SiPython },
  { name: "JavaScript", Icon: SiJavascript },
  { name: "Java", Icon: FaJava },
  { name: "Tailwind CSS", Icon: SiTailwindcss },
  { name: "Laravel", Icon: SiLaravel },
  { name: "Go", Icon: SiGo },
];
