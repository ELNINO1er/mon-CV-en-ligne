import { SplitText } from "@/components/ui/SplitText";
import { Reveal } from "@/components/ui/Reveal";

export function PageHeader({ label, title, description }: { label: string; title: string; description?: string }) {
  return (
    <header className="relative overflow-hidden pb-14 pt-32 md:pb-20 md:pt-44">
      <div className="container-x relative">
        <Reveal blur={false} y={12}>
          <p className="ed-small mb-6 text-fg/70">{label}</p>
        </Reveal>
        <SplitText
          as="h1"
          inView={false}
          delay={0.1}
          text={title}
          className="max-w-5xl font-display text-[clamp(2.9rem,8vw,7.5rem)] uppercase leading-[0.94] tracking-[0.005em] text-balance"
        />
        {description && (
          <Reveal delay={0.4}>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted">{description}</p>
          </Reveal>
        )}
      </div>
    </header>
  );
}
