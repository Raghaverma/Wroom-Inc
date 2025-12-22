"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export function ContactForm() {
  return (
    <section id="contact" className="py-24 px-6 md:px-12 bg-secondary/10">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20">
        <div>
          <h2 className="text-4xl md:text-6xl mb-8 font-serif leading-tight">
            Elevate Your <br />
            <span className="text-primary italic">Next Development.</span>
          </h2>
          <div className="space-y-6 text-muted-foreground text-lg">
            <p>London, Ontario & Surrounding Areas</p>
            <p className="text-foreground font-bold font-sans tracking-widest">226-268-3351</p>
            <p className="hover:text-primary transition-colors">wroomlogistics@gmail.com</p>
          </div>

          <div className="mt-12 p-1 border border-border grayscale hover:grayscale-0 transition-all duration-700 h-64">
            <div
              className="w-full h-full bg-muted bg-cover bg-center"
              style={{ backgroundImage: `url('/minimalist-map-london-ontario-dark-theme.jpg')` }}
            />
          </div>
        </div>

        <div className="bg-background p-12 border border-border shadow-2xl">
          <form className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-muted-foreground">Full Name</label>
                <Input
                  placeholder="Enter your name"
                  className="bg-transparent border-0 border-b border-border rounded-none px-0 py-6 focus-visible:ring-0 focus-visible:border-primary transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-muted-foreground">Email Address</label>
                <Input
                  placeholder="email@example.com"
                  className="bg-transparent border-0 border-b border-border rounded-none px-0 py-6 focus-visible:ring-0 focus-visible:border-primary transition-colors"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-muted-foreground">Project Description</label>
              <Textarea
                placeholder="Tell us about your project..."
                className="bg-transparent border-0 border-b border-border rounded-none px-0 py-6 min-h-[150px] focus-visible:ring-0 focus-visible:border-primary transition-colors"
              />
            </div>
            <Button className="w-full py-8 text-lg uppercase tracking-[0.3em] font-bold">Send Message</Button>
          </form>
        </div>
      </div>
    </section>
  )
}
