import Link from 'next/link'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main>
        <section lang="en" dir="ltr" className="studio-hero">
          <div className="relative mx-auto max-w-4xl px-6 py-20 text-center">
            <h1 className="text-balance text-4xl font-extrabold text-white sm:text-5xl">Page not found</h1>
            <p className="mt-4 text-lg text-slate-200">The page may have moved. You can continue from the homepage or browse our services.</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link href="/" className="rounded-lg bg-cyan-200 px-5 py-3 font-bold text-slate-950 hover:bg-cyan-100">Go to homepage</Link>
              <Link href="/services" className="rounded-lg border border-white/30 px-5 py-3 font-bold text-white hover:bg-white/10">Browse services</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
