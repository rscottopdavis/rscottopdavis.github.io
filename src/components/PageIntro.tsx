import type { ReactNode } from 'react';

/** Shared page heading: label, h1 and a short introduction, with optional actions on the right. */
export function PageIntro({
  label,
  title,
  children,
  aside,
  dark = false,
}: {
  label: string;
  title: string;
  children?: ReactNode;
  aside?: ReactNode;
  dark?: boolean;
}) {
  return (
    <div className={`flex flex-col gap-6 border-b pb-8 lg:flex-row lg:items-end lg:justify-between ${dark ? 'border-[#F5F1E8]/15' : 'border-[#142D30]/15'}`}>
      <div className="max-w-3xl">
        <p className={`text-xs font-medium tracking-[0.14em] ${dark ? 'text-[#D8B77A]' : 'text-[#315D58]'}`}>{label}</p>
        <h1 className={`mt-3 font-editorial text-3xl font-medium leading-[1.15] sm:text-4xl lg:text-[2.65rem] ${dark ? 'text-[#FCFAF5]' : 'text-[#142D30]'}`}>
          {title}
        </h1>
        {children && (
          <div className={`mt-4 text-[15px] leading-[1.75] ${dark ? 'text-[#F5F1E8]/85' : 'text-[#142D30]/80'}`}>{children}</div>
        )}
      </div>
      {aside && <div className="shrink-0">{aside}</div>}
    </div>
  );
}

export const textLink =
  'underline decoration-[#D8B77A] underline-offset-4 hover:text-[#315D58] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142D30]';
