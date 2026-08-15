export default function Hero() {
  return (
    <section className="mx-auto max-w-2xl px-5 pt-16 pb-8 text-center sm:px-8 sm:pt-24 sm:pb-10">
      <h1 className="animate-fade-in-up text-3xl font-extrabold leading-tight tracking-tight text-text-primary sm:text-4xl md:text-5xl">
        Don't just believe it.{' '}
        <span className="bg-gradient-to-r from-accent-400 to-accent-500 bg-clip-text text-transparent">
          See the proof.
        </span>
      </h1>

      <p className="animate-fade-in-up-delay-1 mx-auto mt-5 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
        Proof Lens helps you investigate claims, compare evidence, and
        understand what the evidence actually supports.
      </p>
    </section>
  )
}
