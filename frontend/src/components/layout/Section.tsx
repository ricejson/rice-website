import { cn } from "@/lib/utils";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

interface SectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
  className?: string;
  surface?: boolean;
}

export function Section({ id, title, children, className, surface }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "py-20 md:py-28 px-6 md:px-12",
        surface && "bg-surface",
        className,
      )}
    >
      <div className="mx-auto max-w-5xl">
        <ScrollReveal>
          <h2 className="mb-12 text-3xl font-semibold tracking-tight text-white md:text-4xl">
            {title}
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={100}>{children}</ScrollReveal>
      </div>
    </section>
  );
}
