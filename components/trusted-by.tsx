'use client'

export function TrustedBy() {
  const companies = [
    'Carbon Partners',
    'Green Futures',
    'Climate Solutions',
    'EcoTrust',
    'SustainCo',
    'Planet Positive',
  ]

  return (
    <section className="py-12 border-y border-border bg-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm text-muted-foreground mb-8 uppercase tracking-wider">
          Trusted by leading carbon market organizations
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
          {companies.map((company, index) => (
            <div
              key={index}
              className="flex items-center justify-center"
            >
              <span className="text-lg font-semibold text-muted-foreground/60 hover:text-foreground transition-colors">
                {company}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
