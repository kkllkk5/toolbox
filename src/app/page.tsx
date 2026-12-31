import Link from "next/link";

const upcomingTools = [
  { name: "テストツール C", icon: "▦" },
  { name: "テストツール D", icon: "≡" },
  { name: "テストツール E", icon: "◎" },
  { name: "テストツール F", icon: "◇" },
];

export default function Home() {
  const tools = [
    {
      name: "単曲VF計算",
      icon: "∇",
      description: "SOUND VOLTEX ∇ の譜面リザルトから単曲VFを計算します。",
      href: "/tools/volforce",
    },
    {
      name: "テストツール",
      icon: "✓",
      description: "ダミー画面を開いて、ツールへの画面遷移を確認できます。",
      href: "/tools/test",
    },
    ...upcomingTools.map((tool) => ({
      ...tool,
      description: "一覧の表示を確認するための仮カードです。",
      href: null,
    })),
  ];

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-[88rem] px-5 py-10 sm:px-8 sm:py-14">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          My Toolbox
        </h1>
        <ul
          aria-label="ツール一覧"
          className="mt-7 grid list-none grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7"
        >
          {tools.map(({ name, icon, description, href }) => (
            <li
              key={name}
              className="flex min-h-52 flex-col rounded-3xl border border-slate-100 bg-white p-6 shadow-[0_8px_24px_rgba(15,23,42,0.05)] sm:p-7"
            >
              <div className="flex items-center gap-4">
                <span
                  aria-hidden="true"
                  className="grid size-12 shrink-0 place-items-center rounded-2xl bg-cyan-50 text-2xl text-cyan-700"
                >
                  {icon}
                </span>
                <h2 className="text-lg font-bold text-cyan-800">{name}</h2>
              </div>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                {description}
              </p>
              <div className="mt-auto flex justify-end pt-5 text-sm">
                {href ? (
                  <Link
                    aria-label={`${name}を使ってみる`}
                    className="rounded font-semibold text-rose-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-600"
                    href={href}
                  >
                    使ってみる <span aria-hidden="true">›</span>
                  </Link>
                ) : (
                  <span className="text-slate-500">準備中</span>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
