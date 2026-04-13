function App() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,#f9f1df_0%,#f5efe4_35%,#ebe4d7_100%)] text-stone-900">
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 py-6 sm:px-8 lg:px-10">
        <section className="relative overflow-hidden rounded-[2rem] border border-stone-900/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.78),rgba(255,248,238,0.52))] p-8 shadow-[0_30px_80px_rgba(77,55,24,0.14)] backdrop-blur md:p-12">
          <div className="absolute -right-12 top-6 h-40 w-40 rounded-full bg-amber-300/30 blur-3xl" />
          <div className="absolute bottom-0 left-1/3 h-24 w-24 rounded-full bg-orange-400/20 blur-2xl" />

          <div className="relative grid gap-10 lg:grid-cols-[1.35fr_0.95fr] lg:items-end">
            <div className="space-y-8">
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-stone-900/10 bg-white/70 px-4 py-2 text-sm tracking-[0.22em] text-stone-600 uppercase">
                Kimura Satoru
              </div>

              <div className="space-y-5">
                <p className="font-serif text-sm tracking-[0.32em] text-stone-500 uppercase">
                  University Student / Student Engineer
                </p>
                <h1 className="max-w-3xl font-serif text-5xl leading-[0.95] tracking-[-0.04em] text-stone-950 sm:text-6xl lg:text-7xl">
                  木村覚の
                  <br />
                  シンプルなホームページ
                </h1>
                <p className="max-w-2xl text-base leading-8 text-stone-700 sm:text-lg">
                  大学3年生。学生エンジニアとして、手を動かしながら学んでいます。
                  小さく作って、試して、改善する。その積み重ねを大切にしています。
                </p>
              </div>

              <div className="flex flex-wrap gap-3 text-sm text-stone-700">
                <span className="rounded-full border border-stone-900/10 bg-stone-950 px-4 py-2 text-stone-50">
                  Frontend
                </span>
                <span className="rounded-full border border-stone-900/10 bg-white/80 px-4 py-2">
                  TypeScript
                </span>
                <span className="rounded-full border border-stone-900/10 bg-white/80 px-4 py-2">
                  React / Vite
                </span>
                <span className="rounded-full border border-stone-900/10 bg-white/80 px-4 py-2">
                  UI Improvement
                </span>
              </div>
            </div>

            <div className="grid gap-4">
              <div className="rounded-[1.75rem] border border-stone-900/10 bg-stone-950 p-6 text-stone-50">
                <p className="text-xs tracking-[0.26em] text-stone-400 uppercase">
                  Profile
                </p>
                <div className="mt-6 grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
                  <div>
                    <p className="text-sm text-stone-400">Name</p>
                    <p className="mt-1 text-xl font-medium">木村 覚</p>
                    <p className="text-sm text-stone-400">Kimura Satoru</p>
                  </div>
                  <div>
                    <p className="text-sm text-stone-400">Role</p>
                    <p className="mt-1 text-xl font-medium">大学3年生</p>
                    <p className="text-sm text-stone-400">学生エンジニア</p>
                  </div>
                  <div>
                    <p className="text-sm text-stone-400">Style</p>
                    <p className="mt-1 text-xl font-medium">Simple, steady</p>
                    <p className="text-sm text-stone-400">作って学ぶ</p>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-[1.5rem] border border-stone-900/10 bg-white/75 p-5">
                  <p className="text-xs tracking-[0.22em] text-stone-500 uppercase">
                    What I do
                  </p>
                  <p className="mt-3 text-lg leading-8 text-stone-800">
                    Webサイトや画面を整えながら、実装と改善を行っています。
                  </p>
                </div>
                <div className="rounded-[1.5rem] border border-stone-900/10 bg-white/75 p-5">
                  <p className="text-xs tracking-[0.22em] text-stone-500 uppercase">
                    Current theme
                  </p>
                  <p className="mt-3 text-lg leading-8 text-stone-800">
                    余計な装飾を削って、伝わるUIを作ること。
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-6 py-6 lg:grid-cols-[0.95fr_1.05fr]">
          <article className="rounded-[1.75rem] border border-stone-900/10 bg-white/75 p-7 shadow-[0_12px_40px_rgba(92,70,42,0.08)] backdrop-blur">
            <p className="text-xs tracking-[0.24em] text-stone-500 uppercase">
              About
            </p>
            <h2 className="mt-4 font-serif text-3xl tracking-[-0.03em] text-stone-950">
              学びながら、形にする
            </h2>
            <p className="mt-5 leading-8 text-stone-700">
              いまは学生として学業に取り組みながら、エンジニアとしても実装経験を積んでいます。
              完璧に作るより、まず作って使い、そこから磨いていく進め方が好きです。
            </p>
          </article>

          <article className="rounded-[1.75rem] border border-stone-900/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.88),rgba(243,236,225,0.92))] p-7 shadow-[0_12px_40px_rgba(92,70,42,0.08)]">
            <p className="text-xs tracking-[0.24em] text-stone-500 uppercase">
              Focus
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-stone-900/10 bg-white/70 p-4">
                <p className="text-sm text-stone-500">01</p>
                <p className="mt-3 text-lg text-stone-900">わかりやすいUI</p>
              </div>
              <div className="rounded-2xl border border-stone-900/10 bg-white/70 p-4">
                <p className="text-sm text-stone-500">02</p>
                <p className="mt-3 text-lg text-stone-900">丁寧な実装</p>
              </div>
              <div className="rounded-2xl border border-stone-900/10 bg-white/70 p-4">
                <p className="text-sm text-stone-500">03</p>
                <p className="mt-3 text-lg text-stone-900">継続的な改善</p>
              </div>
            </div>
          </article>
        </section>

        <footer className="mt-auto border-t border-stone-900/10 px-1 py-6 text-sm text-stone-600">
          <p>Kimura Satoru / 木村覚</p>
          <p className="mt-1">Built with Vite, React, TypeScript, and Tailwind CSS.</p>
        </footer>
      </div>
    </main>
  )
}

export default App
