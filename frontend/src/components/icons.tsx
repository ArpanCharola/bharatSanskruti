type P = { size?: number };
const base = (size: number) => ({ width: size, height: size, viewBox: "0 0 24 24", "aria-hidden": true as const });
const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.9, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export const GlobeIcon = ({ size = 21 }: P) => (
  <svg {...base(size)} {...stroke}><circle cx="12" cy="12" r="9.5" /><path d="M2.5 12h19M12 2.5c5 5.4 5 13.6 0 19M12 2.5c-5 5.4-5 13.6 0 19" /></svg>
);
export const LinkedInIcon = ({ size = 20 }: P) => (
  <svg {...base(size)} fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.8v1.55h.05c.53-1 1.83-2.05 3.77-2.05C21.15 9.25 22 11.9 22 15.3V21h-4v-5.05c0-1.2 0-2.75-1.7-2.75s-1.95 1.3-1.95 2.65V21h-4V9.75Z" /></svg>
);
export const GithubIcon = ({ size = 21 }: P) => (
  <svg {...base(size)} fill="currentColor"><path d="M12 1.5a10.5 10.5 0 0 0-3.32 20.46c.52.1.72-.22.72-.5v-1.95c-2.92.63-3.54-1.24-3.54-1.24-.48-1.21-1.17-1.54-1.17-1.54-.95-.65.08-.64.08-.64 1.05.08 1.6 1.08 1.6 1.08.94 1.6 2.46 1.14 3.06.87.09-.68.36-1.14.66-1.4-2.33-.27-4.78-1.17-4.78-5.19 0-1.15.41-2.08 1.08-2.82-.1-.26-.47-1.33.1-2.78 0 0 .88-.28 2.89 1.08a10 10 0 0 1 5.26 0c2-1.36 2.88-1.08 2.88-1.08.57 1.45.21 2.52.1 2.78.68.74 1.08 1.67 1.08 2.82 0 4.03-2.45 4.92-4.79 5.18.38.32.71.96.71 1.94v2.88c0 .28.19.61.72.5A10.5 10.5 0 0 0 12 1.5Z" /></svg>
);
export const MailIcon = ({ size = 21 }: P) => (
  <svg {...base(size)} {...stroke}><path d="M2.5 5h19v14h-19zM3 5.5l9 7.5 9-7.5" /></svg>
);
export const ArrowIcon = ({ size = 20, className }: P & { className?: string }) => (
  <svg {...base(size)} {...stroke} className={className}><path d="M3 12h17M14 5.5 20.5 12 14 18.5" /></svg>
);
export const EyeIcon = ({ size = 22, off = false }: P & { off?: boolean }) => (
  <svg {...base(size)} {...stroke}><path d="M1.8 12S5.5 5 12 5s10.2 7 10.2 7-3.7 7-10.2 7S1.8 12 1.8 12Z" /><circle cx="12" cy="12" r="3.2" />{off && <path d="M4 3.5l16 17" />}</svg>
);
