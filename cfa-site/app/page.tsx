import Link from 'next/link';
import { Reveal } from '../components/Reveal';
import Newsletter from '../components/Newsletter';
import hero from '../content/hero.json';
import festivals from '../content/festivals.json';

export default function Page() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative py-16 lg:py-24 px-4 text-center bg-brand text-white overflow-hidden">
        <div className="max-w-screen-md mx-auto">
          <h1 className="text-3xl lg:text-5xl font-bold leading-tight mb-4">
            {hero.title}
          </h1>
          <p className="text-lg lg:text-2xl mb-8 text-white/90">
            {hero.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={hero.ctaPrimaryHref}
              className="inline-block bg-accent text-white px-6 py-3 rounded-2xl font-semibold shadow hover:shadow-md transition-transform active:scale-95"
            >
              {hero.ctaPrimaryText}
            </Link>
            <Link
              href={hero.ctaSecondaryHref}
              className="inline-block bg-white text-brand px-6 py-3 rounded-2xl font-semibold shadow hover:shadow-md transition-transform active:scale-95"
            >
              {hero.ctaSecondaryText}
            </Link>
          </div>
        </div>
      </section>

      {/* Festival Section */}
      <section id="festivals" className="py-14 lg:py-20 px-4">
        <div className="max-w-screen-lg mx-auto">
          <Reveal>
            <h2 className="text-2xl lg:text-3xl font-semibold text-ink mb-8 text-center">
              Upcoming Festivals
            </h2>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {festivals.map((festival) => (
              <Reveal key={festival.name}>
                <div className="bg-white rounded-2xl shadow-md/10 p-6 flex flex-col h-full hover:shadow-md transition-shadow">
                  <h3 className="text-xl font-semibold text-brand mb-2">
                    {festival.name}
                  </h3>
                  <p className="text-sm text-muted mb-1">
                    {festival.location}
                  </p>
                    <p className="text-sm text-muted mb-4">
                    {festival.date}
                  </p>
                  <Link
                    href={festival.url}
                    target="_blank"
                    className="mt-auto text-accent hover:underline font-medium"
                  >
                    Learn more
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section id="newsletter" className="py-14 lg:py-20 px-4 bg-gray-100">
        <div className="max-w-screen-md mx-auto text-center">
          <Reveal>
            <h2 className="text-2xl lg:text-3xl font-semibold text-ink mb-4">
              Stay in the loop
            </h2>
          </Reveal>
          <Reveal>
            <p className="text-muted mb-8">
              Sign up for festival updates, artist announcements and more.
            </p>
          </Reveal>
          <Reveal>
            <Newsletter />
          </Reveal>
        </div>
      </section>
    </main>
  );
}