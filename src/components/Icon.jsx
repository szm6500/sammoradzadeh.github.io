import {
  ArrowUpRight,
  ArrowUp,
  Mail,
  GraduationCap,
  Github,
  Linkedin,
  MapPin,
  Radio,
  Award,
  X,
  Menu,
} from "lucide-react";

function OrcidIcon({ className, strokeWidth, ...props }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M8.5 10.5V16" />
      <circle cx="8.5" cy="7.7" r="0.6" fill="currentColor" stroke="none" />
      <path d="M12 16V8.5h2.2a3.5 3.5 0 0 1 0 7.5H12Z" />
    </svg>
  );
}

const icons = {
  "arrow-up-right": ArrowUpRight,
  "arrow-up": ArrowUp,
  mail: Mail,
  "graduation-cap": GraduationCap,
  orcid: OrcidIcon,
  github: Github,
  linkedin: Linkedin,
  "map-pin": MapPin,
  radio: Radio,
  award: Award,
  x: X,
  menu: Menu,
};

export default function Icon({ name }) {
  const Component = icons[name];
  return Component ? (
    <Component className="icon" strokeWidth={1.6} aria-hidden="true" />
  ) : null;
}
