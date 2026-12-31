/** The site's own line icons: one stroke weight, sized with the text beside them. */
const draw = (paths: React.ReactNode) =>
  function Icon({ className = "size-[1.15em]" }: { className?: string }) {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className={`shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {paths}
      </svg>
    );
  };

export const BagIcon = draw(<><path d="M5 8h14l-1 12H6z" /><path d="M9 10V7a3 3 0 0 1 6 0v3" /></>);
export const EyeIcon = draw(<><path d="M2.5 12S6 5.5 12 5.5 21.500 12 21.500 12 18 18.500 12 18.500 2.5 12 2.5 12Z" /><circle cx="12" cy="12" r="2.8" /></>);
export const ChatIcon = draw(<><path d="M3.5 20.5 5 16a8.500 8.500 0 1 1 3 3z" /><path d="M9 9c0 3.500 2.5 6 6 6l1-1.800-2.200-1-1 1c-1-.5-2-1.500-2.500-2.500l1-1-1-2.200z" /></>);
export const TrashIcon = draw(<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5" />);
export const PlusIcon = draw(<path d="M12 5v14M5 12h14" />);
export const MinusIcon = draw(<path d="M5 12h14" />);
export const MenuIcon = draw(<path d="M4 7h16M4 12h16M4 17h16" />);
export const CloseIcon = draw(<path d="m6 6 12 12M18 6 6 18" />);
export const StarIcon = draw(<path d="m12 3.500 2.600 5.300 5.900.9-4.200 4.100 1 5.800L12 16.800l-5.300 2.800 1-5.800-4.200-4.100 5.900-.9z" />);
export const CameraIcon = draw(<><rect x="3.500" y="3.500" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17 7h.01" /></>);
