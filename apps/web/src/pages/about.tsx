import Image from 'next/image'
import Link from 'next/link'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { SEOHead } from '@/components/SEOHead'
import { buildAbsoluteUrl, buildBreadcrumbList, organizationStructuredData } from '@/lib/seo'

const PAGE_TITLE = 'About MentalWellnessApps | Meet Mahendra and Sabita'
const PAGE_DESCRIPTION =
  'Meet Mahendra Balal and Sabita Thapa, the husband-and-wife team behind MentalWellnessApps, and learn about their goal to make mental wellness resources easier to explore.'

export default function AboutPage() {
  const organization = {
    ...organizationStructuredData({ includeContext: false }),
    name: 'MentalWellnessApps',
  }

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      url: buildAbsoluteUrl('/about'),
      mainEntity: organization,
    },
    buildBreadcrumbList([
      { name: 'MentalWellnessApps', url: '/' },
      { name: 'About Us', url: '/about' },
    ]),
  ]

  return (
    <>
      <SEOHead
        title={PAGE_TITLE}
        description={PAGE_DESCRIPTION}
        structuredData={structuredData}
        ogImage="/og-default.png"
      />
      <Navbar variant="marketing" />

      <main className="bg-white">
        <section className="relative overflow-hidden bg-slate-50 py-20 sm:py-24">
          <div
            aria-hidden="true"
            className="absolute -right-28 -top-32 h-80 w-80 rounded-full bg-therapy-100/70 blur-3xl"
          />
          <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.18em] text-therapy-700">
              Our story
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              A more approachable place to begin your mental wellness journey
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600 sm:text-xl">
              We’re Mahendra Balal and Sabita Thapa, a husband-and-wife team building
              MentalWellnessApps to make practical mental wellness resources easier to find
              and explore.
            </p>
          </div>
        </section>

        <section aria-labelledby="founders-heading" className="py-16 sm:py-20">
          <div className="mx-auto grid max-w-7xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-8">
            <div className="space-y-6">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-therapy-700">
                Why we’re building this
              </p>
              <h2 id="founders-heading" className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                Small steps should be easier to find
              </h2>
              <div className="space-y-4 text-lg leading-8 text-slate-600">
                <p>
                  When someone wants to take care of their mental wellness, a simple question
                  can feel surprisingly difficult: where do I start? We wanted to bring clear
                  learning resources and practical self-guided tools together in one place.
                </p>
                <p>
                  That idea is what we’re building with MentalWellnessApps. Our aim is to make
                  useful information easier to approach, give people room to explore at their
                  own pace, and help them find a sensible next step when they need more support.
                </p>
                <p>
                  We’re growing this project together, one resource at a time. We want the site
                  to feel welcoming and straightforward, without suggesting that an app or
                  article can replace personal care from a qualified professional.
                </p>
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <figure className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                <div className="relative h-80 bg-slate-100 sm:h-96">
                  <Image
                    src="/founders/mahendra-balal.webp"
                    alt="Mahendra Balal, co-founder of MentalWellnessApps"
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-contain"
                  />
                </div>
                <figcaption className="px-5 py-4">
                  <p className="font-semibold text-slate-950">Mahendra Balal</p>
                  <p className="mt-1 text-sm text-slate-600">Co-founder</p>
                </figcaption>
              </figure>

              <figure className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                <div className="relative h-80 bg-slate-100 sm:h-96">
                  <Image
                    src="/founders/sabita.webp"
                    alt="Sabita Thapa, co-founder of MentalWellnessApps"
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-contain"
                  />
                </div>
                <figcaption className="px-5 py-4">
                  <p className="font-semibold text-slate-950">Sabita Thapa</p>
                  <p className="mt-1 text-sm text-slate-600">Co-founder</p>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className="bg-slate-950 py-16 text-white sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-teal-300">
                What you’ll find here
              </p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                Useful resources, with clear limits
              </h2>
              <p className="mt-5 text-lg leading-8 text-slate-300">
                MentalWellnessApps offers educational articles and self-guided wellness tools
                for people who want to learn and reflect at their own pace. These resources are
                not a diagnosis or treatment, and they don’t replace care from a qualified
                professional. Our articles are educational resources and are not individually
                reviewed by a clinician.
              </p>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              <Link
                href="/blog"
                className="rounded-2xl border border-slate-700 bg-slate-900 p-6 transition hover:border-teal-300"
              >
                <h3 className="text-xl font-semibold">Read the articles</h3>
                <p className="mt-2 leading-7 text-slate-300">
                  Explore plain-language information and practical ideas for everyday wellbeing.
                </p>
                <span className="mt-5 inline-block font-semibold text-teal-300">Visit the blog →</span>
              </Link>
              <Link
                href="/tools/free-mental-health-tools"
                className="rounded-2xl border border-slate-700 bg-slate-900 p-6 transition hover:border-teal-300"
              >
                <h3 className="text-xl font-semibold">Explore tools</h3>
                <p className="mt-2 leading-7 text-slate-300">
                  Find self-guided activities designed to support reflection and healthy routines.
                </p>
                <span className="mt-5 inline-block font-semibold text-teal-300">Browse tools →</span>
              </Link>
              <Link
                href="/medical-disclaimer"
                className="rounded-2xl border border-slate-700 bg-slate-900 p-6 transition hover:border-teal-300"
              >
                <h3 className="text-xl font-semibold">Understand our scope</h3>
                <p className="mt-2 leading-7 text-slate-300">
                  Read how to use educational content and when to seek professional support.
                </p>
                <span className="mt-5 inline-block font-semibold text-teal-300">Read the disclaimer →</span>
              </Link>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              We’re glad you’re here
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600">
              We hope you find something useful, whether that’s a new perspective, a small
              exercise to try, or a clearer idea of where to look for support.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/blog"
                className="inline-flex items-center justify-center rounded-xl bg-therapy-600 px-6 py-3.5 font-semibold text-white transition hover:bg-therapy-700"
              >
                Explore articles
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-xl border border-slate-300 px-6 py-3.5 font-semibold text-slate-800 transition hover:bg-slate-50"
              >
                Contact us
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
