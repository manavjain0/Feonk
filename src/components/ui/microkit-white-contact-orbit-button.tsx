import { ArrowRight } from "lucide-react";

type WhiteContactOrbitButtonProps = {
  href: string;
  children: string;
};

export function WhiteContactOrbitButton({ href, children }: WhiteContactOrbitButtonProps) {
  return (
    <a
      href={href}
      className="group relative inline-flex h-[50px] items-center justify-center overflow-hidden whitespace-nowrap rounded-full border border-[#e1e1dd] bg-white pl-6 pr-[54px] text-[#14181e] shadow-[0_2px_8px_rgba(20,24,30,0.06)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14181e]"
    >
      <span className="relative z-10 text-base font-normal leading-none tracking-[-.03em]">
        {children}
      </span>
      <span className="absolute right-2 grid size-[34px] place-items-center rounded-full text-[#14181e] transition-colors duration-[120ms] group-hover:text-white group-hover:delay-[80ms] group-focus-visible:text-white group-focus-visible:delay-[80ms] motion-reduce:transition-none">
        <span className="absolute inset-0 origin-center scale-0 rounded-[inherit] bg-[#14181e] transition-transform duration-[420ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-100 group-focus-visible:scale-100 motion-reduce:transition-none" />
        <ArrowRight
          className="relative z-10 transition-transform duration-[500ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:-rotate-45 group-focus-visible:-rotate-45 motion-reduce:transition-none"
          size={21}
          strokeWidth={2.6}
          aria-hidden="true"
        />
      </span>
    </a>
  );
}

export default WhiteContactOrbitButton;
