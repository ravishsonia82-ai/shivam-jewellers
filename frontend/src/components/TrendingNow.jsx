import { Crown, Flame, Sparkles } from 'lucide-react'
import { useSiteData } from '../context/SiteDataContext'
import { useUI } from '../context/UIContext'
import ProductCard from './ProductCard'
import Reveal from './Reveal'

/**
 * "Trending Now" – products flagged with `trending: true`.
 * Warm champagne gradient, a gold glow and a flame badge make this band feel
 * distinct from the plain ivory/beige sections around it.
 */
export default function TrendingNow() {
  const { products } = useSiteData()
  const { setActiveProduct } = useUI()
  const trending = products.filter((p) => p.trending)

  if (trending.length === 0) return null

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-beige/70 via-beige/40 to-ivory pt-8 pb-14 md:pt-10 md:pb-16">
      {/* Warm gold glow + faint motifs behind the cards */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-60 w-[34rem] -translate-x-1/2 rounded-full bg-gold/10 blur-3xl" />
        <Sparkles
          className="absolute -left-8 top-8 h-32 w-32 text-gold-dark/[0.12]"
          strokeWidth={0.7}
        />
        <Flame
          className="absolute -right-6 bottom-4 h-36 w-36 -rotate-12 text-gold-dark/[0.10]"
          strokeWidth={0.6}
        />
        <Crown
          className="absolute right-10 top-6 h-20 w-20 text-gold-dark/[0.10]"
          strokeWidth={0.7}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="flex flex-col items-center text-center">
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/60 bg-ivory/70 text-gold-dark shadow-soft">
            <Flame className="h-5 w-5" strokeWidth={1.4} />
          </span>

          <h2 className="mt-4 font-serif text-3xl leading-tight text-charcoal md:text-[2.6rem] md:leading-[1.15]">
            Trending Now
          </h2>

          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-charcoal/65">
            The pieces everyone's been talking about this week.
          </p>

          <div
            aria-hidden="true"
            className="mt-5 flex items-center gap-2.5 text-gold-dark/70"
          >
            <span className="h-px w-8 bg-gold/50 sm:w-10" />
            <Sparkles className="h-4 w-4" strokeWidth={1.4} />
            <span className="h-1.5 w-1.5 rotate-45 border border-gold-dark/70" />
            <Sparkles className="h-4 w-4" strokeWidth={1.4} />
            <span className="h-px w-8 bg-gold/50 sm:w-10" />
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
          {trending.map((p) => (
            <ProductCard key={p.id} product={p} onOpen={setActiveProduct} />
          ))}
        </div>
      </div>
    </section>
  )
}
