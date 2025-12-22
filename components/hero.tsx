"use client"

import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background with cinematic overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center grayscale contrast-125"
        style={{
          backgroundImage: `url('/luxury-excavator-construction-site-atmospheric.jpg')`,
          willChange: "transform",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/40 to-background" />

      <div className="relative z-10 text-center px-6 max-w-5xl animate-fade-in-up">
        <p
          className="uppercase tracking-[0.3em] text-primary text-sm mb-6 font-bold opacity-0 animate-fade-in"
          style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}
        >
          Established Excellence
        </p>
        <h1
          className="text-5xl md:text-8xl font-serif mb-8 leading-[1.1] opacity-0 animate-fade-in-up"
          style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}
        >
          Precision in <br />
          <span className="italic">Every Layer.</span>
        </h1>
        <p
          className="text-muted-foreground text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed opacity-0 animate-fade-in-up"
          style={{ animationDelay: "0.3s", animationFillMode: "forwards" }}
        >
          The premier partner for excavation, grading, and site transformation in London, Ontario. Built on a foundation
          of architectural accuracy.
        </p>
        <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: "0.4s", animationFillMode: "forwards" }}>
          <Button
            size="lg"
            className="px-10 py-8 text-lg uppercase tracking-widest hover:scale-105 transition-transform"
          >
            Request a Consultation
          </Button>
        </div>
      </div>
    </section>
  )
}
