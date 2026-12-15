import {
  facts, aboutParagraphs, vision, mission, primary, secondary, products, regions, values,
} from "@/lib/content";

const hexBase =
  "hex absolute grid aspect-[1/1.1547] w-[52%] place-items-center p-4 text-center font-head text-lg font-semibold";

export function Hero() {
  return (
    <section id="top" className="hex-pattern overflow-hidden bg-deep py-20 text-white md:py-32">
      <div className="wrap relative grid items-center gap-12 md:grid-cols-[1.1fr_.9fr]">
        <div data-reveal="left">
          <h1 className="max-w-[13ch] text-[clamp(2.6rem,6vw,4.6rem)] font-bold">
            Building reliable infrastructure. <span className="text-mint">Enhanced by technology.</span>
          </h1>
          <p className="mb-9 mt-6 max-w-[62ch] text-xl text-[#cfe3ec]">
            Synertec OPC delivers construction, infrastructure and technology solutions, powered by a decade of hands-on experience across Papua New Guinea and the Philippines.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="#contact" className="btn btn-mint">Start a project</a>
            <a href="#projects" className="btn btn-ghost">See our work</a>
          </div>
        </div>
        <div data-reveal="right" aria-hidden className="relative mx-auto aspect-[1/.98] w-full max-w-[300px] md:max-w-[400px]">
          <div className={`${hexBase} left-0 top-0 bg-primary text-white`}>Build</div>
          <div className={`${hexBase} right-0 top-0 bg-mint text-deep`}>Connect</div>
          <div className={`${hexBase} left-[24%] top-[42%] bg-white text-primary`}>Secure</div>
        </div>
      </div>
    </section>
  );
}

export function Facts() {
  return (
    <section aria-label="Key facts" className="border-b border-line bg-mist">
      <div className="wrap grid sm:grid-cols-3">
        {facts.map((f) => (
          <div key={f.title} data-reveal style={{ "--reveal-delay": `${facts.indexOf(f) * 100}ms` } as React.CSSProperties} className="border-t border-line py-5 first:border-t-0 sm:border-l sm:border-t-0 sm:px-6 sm:py-8 sm:first:border-l-0 sm:first:pl-0">
            <b className="block font-head text-[1.7rem] font-bold text-primary">{f.title}</b>
            <span className="text-[.95rem] text-muted">{f.text}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="section">
      <div className="wrap grid items-start gap-10 md:grid-cols-[1.2fr_1fr] md:gap-20">
        <div data-reveal="left" className="max-w-[62ch] space-y-4">
          <h2 className="h2 mb-6">Construction expertise, integrated with technology.</h2>
          {aboutParagraphs.map((p) => <p key={p}>{p}</p>)}
        </div>
        <aside data-reveal="right" className="rounded-3xl bg-primary p-9 text-white">
          <h3 className="mb-2 text-xl text-mint">Our vision</h3>
          <p className="text-base text-[#dcebf2]">{vision}</p>
          <hr className="my-6 border-white/20" />
          <h3 className="mb-2 text-xl text-mint">Our mission</h3>
          <ul className="list-disc space-y-2 pl-5 text-[.98rem] text-[#dcebf2]">
            {mission.map((m) => <li key={m}>{m}</li>)}
          </ul>
        </aside>
      </div>
    </section>
  );
}

function List({ items, dark }: { items: string[]; dark?: boolean }) {
  return (
    <ul>
      {items.map((i) => (
        <li key={i} className={`relative border-t py-3 pl-8 ${dark ? "border-white/15" : "border-line"}`}>
          <span className="hex absolute left-0 top-[1.15rem] h-[.9rem] w-[.8rem] bg-mint" />
          {i}
        </li>
      ))}
    </ul>
  );
}

export function Services() {
  return (
    <section id="services" className="section bg-mist">
      <div className="wrap">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-8">
          <h2 className="h2">What we do</h2>
          <p className="max-w-[62ch]">Construction is our core. Technology distribution and solutions complete the picture.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-[1.15fr_1fr]">
          <div data-reveal="left" className="rounded-3xl border border-deep bg-deep p-9 text-white">
            <span className="mb-4 inline-block rounded-full bg-mint/20 px-3 py-1 text-xs font-semibold text-mint">Primary</span>
            <h3 className="mb-5 text-[1.6rem]">Construction &amp; Construction Support</h3>
            <List items={primary} dark />
          </div>
          <div data-reveal="right" className="rounded-3xl border border-line bg-white p-9">
            <span className="mb-4 inline-block rounded-full bg-mist px-3 py-1 text-xs font-semibold text-primary">Secondary</span>
            <h3 className="mb-5 text-[1.6rem]">Technology Distribution &amp; Solutions</h3>
            <List items={secondary} />
          </div>
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {products.map((p) => (
            <div key={p.name} data-reveal style={{ "--reveal-delay": `${products.indexOf(p) * 90}ms` } as React.CSSProperties} className="rounded-[18px] border border-line bg-white px-6 py-5 font-head text-[1.05rem] font-semibold text-primary">
              {p.name}
              <small className="mt-1 block font-body text-[.9rem] font-normal text-muted">{p.note}</small>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Projects() {
  return (
    <section id="projects" className="section">
      <div className="wrap">
        <h2 className="h2 mb-12">Notable project involvement</h2>
        {regions.map((r) => (
          <div key={r.name} data-reveal className="mt-4 grid gap-8 border-t-2 border-primary py-8 md:grid-cols-[260px_1fr]">
            <h3 className="text-2xl text-primary">
              {r.name}
              <small className="mt-1 block font-body text-[.95rem] font-normal text-muted">{r.note}</small>
            </h3>
            <ul className="grid gap-x-10 sm:grid-cols-2">
              {r.projects.map((p) => (
                <li key={p.name} className="flex flex-col border-b border-line py-4">
                  <b className="font-head text-lg font-semibold">{p.name}</b>
                  <span className="text-[.93rem] text-muted">{p.place}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Values() {
  return (
    <section id="values" className="section bg-primary text-white">
      <div className="wrap">
        <h2 className="h2 mb-12 !text-white">How we work</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <div key={v.name} data-reveal style={{ "--reveal-delay": `${values.indexOf(v) * 90}ms` } as React.CSSProperties} className="border-t-[3px] border-mint pt-5">
              <h3 className="mb-2 text-[1.35rem]">{v.name}</h3>
              <p className="text-[.98rem] text-[#dcebf2]">{v.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const info = [
  { label: "Phone", text: "(075) 593-2994", href: "tel:+63755932994" },
  { label: "Email", text: "info@synertecph.com", href: "mailto:info@synertecph.com" },
  { label: "Address", text: "Resos Compound, McArthur Highway, Brgy. Bued, Binalonan, Pangasinan" },
];

export function Contact() {
  return (
    <section id="contact" className="section bg-mist">
      <div className="wrap grid gap-10 md:grid-cols-2 md:gap-16">
        <div data-reveal="left">
          <h2 className="h2 mb-6">Let&apos;s talk about your project</h2>
          <p className="max-w-[62ch]">We don&apos;t just build structures. We deliver functional, future-ready solutions tailored to your needs.</p>
          <ul className="my-6">
            {info.map((i) => (
              <li key={i.label} className="border-b border-line py-3">
                <b className="block text-sm font-medium text-muted">{i.label}</b>
                {i.href ? <a href={i.href} className="font-semibold text-primary no-underline">{i.text}</a> : i.text}
              </li>
            ))}
          </ul>
          <iframe
            title="Map of Binalonan, Pangasinan"
            src="https://maps.google.com/maps?q=Binalonan&z=14&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[220px] w-full rounded-[18px] border-0"
          />
        </div>
        <form data-reveal="right" action="mailto:info@synertecph.com" method="post" encType="text/plain" className="grid gap-4 self-start rounded-3xl border border-line bg-white p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1.5 text-[.92rem] font-medium">Name<input className="field" type="text" name="name" required autoComplete="name" /></label>
            <label className="grid gap-1.5 text-[.92rem] font-medium">Email<input className="field" type="email" name="email" required autoComplete="email" /></label>
          </div>
          <label className="grid gap-1.5 text-[.92rem] font-medium">Subject<input className="field" type="text" name="subject" required /></label>
          <label className="grid gap-1.5 text-[.92rem] font-medium">Tell us about the project<textarea className="field min-h-[130px] resize-y" name="message" /></label>
          <button type="submit" className="btn btn-primary">Send message</button>
        </form>
      </div>
    </section>
  );
}
