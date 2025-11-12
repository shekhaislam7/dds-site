export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-700 to-slate-900" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 text-white">
          <div className="max-w-3xl">
            <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium ring-1 ring-white/10">
              Full-stack digital services • AI • Cloud
            </p>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
              Build reliable, compliant AI agents and automation for government and business innovation
            </h1>
            <p className="mt-6 text-lg md:text-xl text-slate-200">
              DDS helps agencies eliminate bottlenecks, reduce toil, and ship secure digital services faster—from AI copilots and workflow automation to cloud-native platforms and observability.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="/contact"
                className="rounded-xl bg-white text-slate-900 px-5 py-3 font-semibold shadow hover:shadow-lg transition"
              >
                Start a project
              </a>
              <a
                href="/services"
                className="rounded-xl border border-white/30 px-5 py-3 font-semibold hover:bg-white/10 transition"
              >
                View all services
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-3 text-sm text-slate-200">
              <Tag label="AI & Automation" color="bg-emerald-300" />
              <Tag label="Web & App Dev" color="bg-sky-300" />
              <Tag label="Digital Marketing" color="bg-amber-300" />
              <Tag label="Cloud & IT" color="bg-fuchsia-300" />
            </div>
          </div>
        </div>
      </section>

      {/* Services snapshot */}
      <section className="mx-auto max-w-7xl px-4 py-14">
        <h2 className="text-2xl md:text-3xl font-bold text-slate-900">What we deliver</h2>
        <p className="mt-2 text-slate-600 max-w-3xl">
          A single partner for strategy, build, and operations — from marketing sites to secure internal systems.
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <ServiceCard
            title="AI Consulting & Automation"
            desc="Use LLMs and workflow automation to remove busywork and improve customer experience."
            link="/services"
          />
          <ServiceCard
            title="Web & Application Development"
            desc="Modern, responsive websites, portals, and line-of-business apps."
            link="/services/web-app"
          />
          <ServiceCard
            title="Digital Marketing & SEO"
            desc="Acquisition, analytics, content, and SEO to actually drive traffic."
            link="/services/digital-marketing"
          />
          <ServiceCard
            title="Information Security"
            desc="Cyber controls, monitoring, and secure-by-design implementations."
            link="/services/cyber-security"
          />
          <ServiceCard
            title="Cloud, IT & SRE"
            desc="Cloud infrastructure, site reliability, monitoring, and support."
            link="/services/cloud-it"
          />
          <ServiceCard
            title="Government Contracting"
            desc="Small/minority-owned vendor, NAICS-aligned, past performance on public-sector work."
            link="/government-contracting"
          />
        </div>
      </section>
    </>
  );
}

function ServiceCard({ title, desc, link }) {
  return (
    <a
      href={link}
      className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col gap-2 hover:border-slate-900 transition"
    >
      <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
      <p className="text-sm text-slate-600 flex-1">{desc}</p>
      <span className="text-sm font-medium text-slate-900">Learn more →</span>
    </a>
  );
}

function Tag({ label, color }) {
  return (
    <span className="inline-flex items-center gap-2 bg-white/5 rounded-full px-3 py-1">
      <span className={`h-2 w-2 rounded-full ${color}`} /> {label}
    </span>
  );
}

