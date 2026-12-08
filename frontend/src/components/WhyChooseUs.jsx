import { Gem, HeartHandshake, Layers, Sparkles } from 'lucide-react'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'

const FEATURES = [
  {
    icon: Sparkles,
    title: 'Elegant Designs',
    description:
      'Designs that balance classic Indian artistry with clean, modern silhouettes — jewellery you reach for on every occasion.',
  },
  {
    icon: Gem,
    title: 'Quality Craftsmanship',
    description:
      'Every piece is examined closely — finish, setting and strength — before it earns a place in our display.',
  },
  {
    icon: Layers,
    title: 'Traditional & Modern Collections',
    description:
      'From temple-gold heritage work to feather-light diamond everyday wear, both worlds live side by side in our showroom.',
  },
  {
    icon: HeartHandshake,
    title: 'Personalised Customer Experience',
    description:
      'Unhurried consultations, honest guidance and after-sales care — we treat every visit as the start of a long relationship.',
  },
]

/**
 * Deep maroon feature band with four minimal gold-styled value blocks.
 */
export default function WhyChooseUs() {
  return (
    <section aria-label="Why choose Shivam Jewellers" className="relative bg-maroon-600 py-24 md:py-28">
      {/* faint warm glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-72 w-[80%] -translate-x-1/2 rounded-full bg-gold/[0.06] blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          dark
          kicker="Why Choose Us"
          title={
            <>
              Crafted With Care, Chosen With <em className="italic text-gold-light">Confidence</em>
            </>
          }
          description="Four quiet promises that shape every visit, every design and every celebration we are part of."
        />

        <div className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.09} className="h-full">
              <div className="group h-full">
                <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/50 text-gold transition-colors duration-500 group-hover:bg-gold/10">
                  <f.icon className="h-[22px] w-[22px]" strokeWidth={1.4} />
                </span>
                <h3 className="mt-6 font-serif text-[1.3rem] leading-snug text-ivory">
                  {f.title}
                </h3>
                <span
                  aria-hidden="true"
                  className="mt-4 block h-px w-10 bg-gold/50 transition-all duration-500 group-hover:w-16"
                />
                <p className="mt-4 text-sm leading-[1.85] text-ivory/60">{f.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
