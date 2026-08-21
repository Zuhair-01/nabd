import { Logo, LogoMark } from "@/components/brand/Logo";
import { Waveform } from "@/components/brand/Waveform";

const swatches = [
  ["Deep Slate-Navy", "#0D1729"], ["Refined Teal", "#0D9488"],
  ["Warm Amber-Signal", "#F59E0B"], ["Pure White", "#FFFFFF"],
  ["Soft Gray", "#F8FAFC"], ["Dark", "#0F172A"],
  ["Success Teal-Green", "#109981"], ["Danger Soft Red", "#EF4444"],
  ["Muted Text", "#64748B"], ["Borders", "#E2E8F0"],
] as const;

export default function BrandSheet() {
  return (
    <main className="mx-auto max-w-[1200px] px-6 py-16 space-y-16">
      <section className="space-y-6">
        <p className="text-label uppercase text-text-muted">Logo system</p>
        <div className="flex flex-wrap items-center gap-10 rounded-card border border-border bg-surface p-8">
          <Logo size={40} />
          <Logo size={24} />
          <Logo size={20} showArabic={false} />
          <div className="flex items-center gap-3">
            <LogoMark size={32} /> <Logo size={20} />
          </div>
          <LogoMark size={16} />
        </div>
        <div className="flex flex-wrap items-center gap-10 rounded-card bg-primary p-8">
          <Logo size={40} tone="dark" />
          <Logo size={24} tone="dark" />
          <div className="flex items-center gap-3">
            <LogoMark size={32} className="bg-white/10" /> <Logo size={20} tone="dark" />
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <p className="text-label uppercase text-text-muted">Graphic motif</p>
        <div className="rounded-card border border-border bg-surface p-8 text-primary">
          <Waveform className="w-full text-border-strong" dotColor="#F59E0B" animate />
        </div>
      </section>

      <section className="space-y-4">
        <p className="text-label uppercase text-text-muted">Brand equation</p>
        <p className="text-h2">
          FIT <span className="text-text-muted">×</span> SIGNAL{" "}
          <span className="text-text-muted">×</span> TIMING{" "}
          <span className="text-text-muted">=</span>{" "}
          <span className="text-secondary">OPPORTUNITY</span>
        </p>
        <p lang="ar" dir="rtl" className="text-h3 text-text-muted">
          الملاءمة × الإشارة × التوقيت = الفرصة
        </p>
      </section>

      <section className="space-y-4">
        <p className="text-label uppercase text-text-muted">Colour system</p>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
          {swatches.map(([name, hex]) => (
            <div key={name} className="rounded-card border border-border bg-surface overflow-hidden">
              <div className="h-20" style={{ background: hex }} />
              <div className="p-3">
                <p className="text-small font-medium">{name}</p>
                <p className="text-label text-text-muted tnum">{hex}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <p className="text-label uppercase text-text-muted">Typography</p>
        <p className="text-display">Know who to reach.</p>
        <p lang="ar" dir="rtl" className="text-h1">اعرف من يحتاجك، ولماذا الآن.</p>
        <p className="text-body text-text-muted">
          Body 15/24 — precise, relevant, actionable. Numbers are always tabular:{" "}
          <span className="tnum font-medium text-text">94 · 1,284 · +42% · $12,480</span>
        </p>
      </section>
    </main>
  );
}
