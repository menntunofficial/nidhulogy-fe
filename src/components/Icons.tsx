type P = { size?: number };
const base = (size = 20) => ({ width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true });

export const Sun = ({ size }: P) => (<svg {...base(size)}><circle cx="12" cy="12" r="4.2" /><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" /></svg>);
export const Moon = ({ size }: P) => (<svg {...base(size)}><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" /></svg>);
export const Menu = ({ size }: P) => (<svg {...base(size)}><path d="M4 8h16M4 16h11" /></svg>);
export const Close = ({ size }: P) => (<svg {...base(size)}><path d="M6 6l12 12M18 6L6 18" /></svg>);
export const Chat = ({ size }: P) => (<svg {...base(size)}><path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4.1A8 8 0 1 1 20 11.5z" /></svg>);
export const Mail = ({ size }: P) => (<svg {...base(size)}><path d="M4 6h16v12H4z" /><path d="M4 7l8 6 8-6" /></svg>);
export const Home = ({ size }: P) => (<svg {...base(size)}><path d="M4 11l8-6 8 6v8H4z" /></svg>);
export const Grid = ({ size }: P) => (<svg {...base(size)}><rect x="4" y="4" width="7" height="7" rx="2" /><rect x="13" y="4" width="7" height="7" rx="2" /><rect x="4" y="13" width="7" height="7" rx="2" /><rect x="13" y="13" width="7" height="7" rx="2" /></svg>);
export const Spark = ({ size }: P) => (<svg {...base(size)}><path d="M12 3l2.4 5.6L20 11l-5.6 2.4L12 19l-2.4-5.6L4 11l5.6-2.4z" /></svg>);
export const Chevron = ({ size }: P) => (<svg {...base(size)}><path d="M9 6l6 6-6 6" /></svg>);
export const ChevronL = ({ size }: P) => (<svg {...base(size)}><path d="M15 6l-6 6 6 6" /></svg>);
export const Check = ({ size }: P) => (<svg {...base(size)} strokeWidth={2.4}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>);
export const Play = ({ size = 18 }: P) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>);
export const Download = ({ size }: P) => (<svg {...base(size)}><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></svg>);
