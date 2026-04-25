import React from 'react';

const features = [
  {
    title: 'Anında QR Ödeme',
    description: 'Mağazada, restoranda veya online platformlarda tek dokunuşla güvenli ödeme deneyimi.',
  },
  {
    title: 'Akıllı Harcama Takibi',
    description: 'Harcamalarını kategorilere ayır, haftalık trendleri gör ve bütçeni kontrol altında tut.',
  },
  {
    title: 'Kampanya & Cashback',
    description: 'Sana özel kampanyaları yakala, her işlemde ekstra kazanım elde et.',
  },
  {
    title: '7/24 Güvenlik Katmanı',
    description: 'Biyometrik doğrulama, şifreleme ve gerçek zamanlı risk analizi ile ekstra koruma.',
  },
];

const stats = [
  { label: 'Aktif Kullanıcı', value: '2.5M+' },
  { label: 'Aylık İşlem', value: '45M+' },
  { label: 'Ortalama İşlem Süresi', value: '< 2sn' },
];

export default function PaycellLanding() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#050812] text-white">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -left-20 top-20 h-72 w-72 rounded-full bg-cyan-500/30 blur-3xl animate-pulse" />
        <div className="absolute right-0 top-1/3 h-80 w-80 rounded-full bg-indigo-500/20 blur-3xl animate-pulse [animation-delay:400ms]" />
        <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl animate-pulse [animation-delay:900ms]" />
      </div>

      <main className="mx-auto max-w-6xl px-6 pb-20 pt-10 md:px-10">
        <header className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur-lg">
          <div className="text-lg font-semibold tracking-wide">Paycell Next</div>
          <nav className="hidden gap-6 text-sm text-white/70 md:flex">
            <a href="#features" className="hover:text-white transition">Özellikler</a>
            <a href="#how" className="hover:text-white transition">Nasıl Çalışır</a>
            <a href="#security" className="hover:text-white transition">Güvenlik</a>
          </nav>
          <button className="rounded-xl bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-cyan-300">
            Hemen Başla
          </button>
        </header>

        <section className="grid items-center gap-10 py-16 md:grid-cols-2 md:py-24">
          <div className="space-y-6 animate-in slide-in-from-bottom-4">
            <p className="inline-flex rounded-full border border-cyan-300/40 bg-cyan-300/10 px-3 py-1 text-xs text-cyan-200">
              Yeni nesil ödeme deneyimi
            </p>
            <h1 className="text-4xl font-bold leading-tight md:text-5xl">
              Ödemeler artık daha <span className="text-cyan-300">hızlı</span>, daha{' '}
              <span className="text-indigo-300">güvenli</span>, daha akıllı.
            </h1>
            <p className="max-w-xl text-white/70">
              Paycell ile tek uygulamada ödeme, para transferi ve kampanya yönetimini modern bir deneyimle birleştir.
              Hızlı onboarding, sezgisel arayüz ve gerçek zamanlı işlem takibiyle her şey kontrolünde.
            </p>
            <div className="flex flex-wrap gap-3">
              <button className="rounded-xl bg-cyan-400 px-5 py-3 font-semibold text-slate-900 transition hover:translate-y-[-1px] hover:bg-cyan-300">
                Hemen Başla
              </button>
              <button className="rounded-xl border border-white/20 bg-white/5 px-5 py-3 font-semibold text-white transition hover:bg-white/10">
                Nasıl Çalışır?
              </button>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-sm animate-in slide-in-from-bottom-4 [animation-delay:150ms]">
            <div className="rounded-[2rem] border border-white/20 bg-gradient-to-b from-white/20 to-white/5 p-4 backdrop-blur-xl shadow-2xl">
              <div className="rounded-[1.75rem] bg-slate-950/80 p-5">
                <p className="text-xs text-white/60">Toplam Bakiye</p>
                <p className="mt-2 text-3xl font-bold">₺18.420,50</p>
                <div className="mt-6 space-y-3">
                  {['QR Market Ödemesi', 'Fatura Ödemesi', 'Cashback Kazanımı'].map((item, index) => (
                    <div
                      key={item}
                      className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm"
                      style={{ animationDelay: `${index * 120}ms` }}
                    >
                      <span className="text-white/80">{item}</span>
                      <span className="text-cyan-300">Tamamlandı</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur md:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="text-3xl font-bold text-cyan-200">{stat.value}</p>
              <p className="mt-1 text-sm text-white/70">{stat.label}</p>
            </div>
          ))}
        </section>

        <section id="features" className="py-16 md:py-24">
          <div className="mb-8">
            <p className="text-cyan-200">Özellikler</p>
            <h2 className="text-3xl font-bold md:text-4xl">Fintech gücünü sade deneyimle birleştir</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {features.map((feature) => (
              <article
                key={feature.title}
                className="group rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:border-cyan-300/40 hover:bg-white/10"
              >
                <h3 className="text-xl font-semibold text-white group-hover:text-cyan-200">{feature.title}</h3>
                <p className="mt-2 text-sm text-white/70">{feature.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="how" className="rounded-2xl border border-white/10 bg-gradient-to-r from-cyan-600/20 to-indigo-600/20 p-6 md:p-10">
          <p className="text-cyan-100">Nasıl Çalışır</p>
          <h2 className="mt-2 text-3xl font-bold">3 adımda başla</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {['Hesap oluştur', 'Kartını ekle', 'Ödemeye başla'].map((step, index) => (
              <div key={step} className="rounded-xl border border-white/15 bg-slate-900/50 p-5">
                <p className="text-xs text-cyan-200">Adım {index + 1}</p>
                <p className="mt-2 text-lg font-semibold">{step}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="security" className="py-16">
          <div className="rounded-2xl border border-indigo-300/20 bg-indigo-500/10 p-6 md:p-10">
            <h2 className="text-2xl font-bold">Güvenlik önce gelir</h2>
            <p className="mt-3 max-w-3xl text-white/75">
              Çok katmanlı güvenlik altyapısı, canlı işlem izleme ve anomali tespiti sayesinde işlemlerini kesintisiz
              koruma altında tutar. Kullanıcı deneyimini bozmadan güçlü güvenlik sunar.
            </p>
          </div>
        </section>

        <footer className="border-t border-white/10 py-8 text-sm text-white/60">
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <p>© {new Date().getFullYear()} Paycell Next Concept</p>
            <p>Tek sayfa landing konsepti — modern animasyon odaklı.</p>
          </div>
        </footer>
      </main>
    </div>
  );
}
