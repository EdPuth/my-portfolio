import Image from "next/image";

export default function Home() {
  const projects = [
    {
      title: "项目 A：一句话标题",
      link: "#",
      badge: ["Next.js", "Tailwind", "Vercel"],
      desc: "解决了什么问题、你的职责（尽量量化：如将首屏速度提升 35%）。",
    },
    {
      title: "项目 B：一句话标题",
      link: "#",
      badge: ["Python", "FastAPI", "Postgres"],
      desc: "亮点/成就；可放演示或代码仓库链接。",
    },
  ];

  const experience = [
    {
      when: "2024.07 — 2024.11",
      what: "公司 A｜职位/实习生",
      desc: "动词 + 结果：设计并实现 XX，使 YY 指标↑30%。",
    },
    {
      when: "2023.12 — 2024.03",
      what: "机构 B｜助教/研究助理",
      desc: "负责 XX；协作 YY；产出 ZZ（附链接）。",
    },
  ];

  return (
    <main className="min-h-screen text-zinc-100 bg-zinc-950">
      {/* 头部 */}
      <header className="mx-auto max-w-4xl px-4 py-10 flex items-center gap-6">
        <img
          src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop"
          alt="avatar"
          className="size-20 rounded-2xl object-cover ring-1 ring-zinc-800"
        />
        <div className="flex-1">
          <h1 className="text-3xl font-semibold">Peizhou Zhao <span className="text-zinc-400 font-normal">｜Portfolio</span></h1>
          <p className="text-zinc-400 mt-1">
            Major in Computer Science & Cybersecurity / 关键技能 / Graduate
          </p>
          <nav className="flex flex-wrap gap-3 mt-3">
            <a className="px-3 py-1 rounded-lg ring-1 ring-zinc-800 hover:bg-zinc-800" href="#projects">项目</a>
            <a className="px-3 py-1 rounded-lg ring-1 ring-zinc-800 hover:bg-zinc-800" href="#experience">经历</a>
            <a className="px-3 py-1 rounded-lg bg-gradient-to-r from-violet-600 to-cyan-400 text-zinc-950 font-medium" href="#contact">联系我</a>
          </nav>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-4 space-y-6">
        {/* 关于我 */}
        <section id="about" className="rounded-2xl p-5 ring-1 ring-zinc-800 bg-zinc-900/40">
          <h2 className="text-lg font-semibold">About me</h2>
          <p className="text-zinc-300 mt-2">
            用 3–5 句写你的背景、优势、关注领域与能带来的价值。避免空话，突出成果与兴趣。
          </p>
          <div className="flex flex-wrap gap-2 mt-3">
            {["JavaScript", "Python", "React", "数据分析"].map(t => (
              <span key={t} className="text-sm px-2 py-1 rounded-full bg-zinc-900 ring-1 ring-zinc-800 text-zinc-300">{t}</span>
            ))}
          </div>
        </section>

        {/* 项目 */}
        <section id="projects" className="rounded-2xl p-5 ring-1 ring-zinc-800 bg-zinc-900/40">
          <h2 className="text-lg font-semibold">Projects</h2>
          <div className="grid md:grid-cols-2 gap-3 mt-3">
            {projects.map(p => (
              <article key={p.title} className="rounded-xl p-4 ring-1 ring-zinc-800 bg-zinc-900">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-medium">{p.title}</h3>
                  <a href={p.link} className="text-sm px-2 py-1 rounded-md ring-1 ring-zinc-800 hover:bg-zinc-800">链接</a>
                </div>
                <p className="text-zinc-300 mt-2">{p.desc}</p>
                <div className="flex flex-wrap gap-2 mt-2">
                  {p.badge.map(b => (
                    <span key={b} className="text-xs px-2 py-1 rounded-full bg-zinc-950 ring-1 ring-zinc-800 text-zinc-400">{b}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 经历 */}
        <section id="experience" className="rounded-2xl p-5 ring-1 ring-zinc-800 bg-zinc-900/40">
          <h2 className="text-lg font-semibold">Education & Work experience</h2>
          <div className="space-y-3 mt-3">
            {experience.map(e => (
              <div key={e.when} className="rounded-xl p-4 ring-1 ring-zinc-800 bg-zinc-900">
                <div className="text-sm text-zinc-400">{e.when}</div>
                <div className="font-medium">{e.what}</div>
                <div className="text-zinc-300 mt-1">{e.desc}</div>
              </div>
            ))}
          </div>
        </section>

        {/* 联系 */}
        <section id="contact" className="rounded-2xl p-5 ring-1 ring-zinc-800 bg-zinc-900/40 mb-10">
          <h2 className="text-lg font-semibold">Contact</h2>
          <p className="text-zinc-300 mt-2">
            Email：<a className="underline decoration-zinc-700 hover:decoration-zinc-300" href="mailto:you@example.com">peizhouzhao@gmail.com</a><br />
            Linkedin：<a className="underline decoration-zinc-700 hover:decoration-zinc-300" href="https://www.linkedin.com/in/your-id" target="_blank">www.linkedin.com/in/kyle-zhao-13a840289</a><br />
            My CV：<a className="underline decoration-zinc-700 hover:decoration-zinc-300" href="/resume.pdf" target="_blank">下载 PDF</a>
          </p>
        </section>

        <footer className="text-center text-sm text-zinc-500 pb-10">
          © {new Date().getFullYear()} Peizhou Zhao · Est by using Next.js & Tailwind
        </footer>
      </div>
    </main>
  );
}

