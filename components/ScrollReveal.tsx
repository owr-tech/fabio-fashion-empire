import type { ReactNode } from "react";

export default function ScrollReveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <div
      className={className}
      data-gsap-reveal
      data-gsap-delay={delay}
    >
      {children}
    </div>
  );
}
