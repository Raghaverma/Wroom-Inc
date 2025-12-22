import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { StatsBar } from "@/components/stats-bar"
import { ServiceGrid } from "@/components/service-grid"
import { ProcessSection } from "@/components/process-section"
import { ProjectGallery } from "@/components/project-gallery"
import { ContactForm } from "@/components/contact-form"
import { Footer } from "@/components/footer"

export default function LandingPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <StatsBar />
      <section id="services" className="py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-5xl mb-12 border-l-4 border-primary pl-6 uppercase tracking-widest font-sans font-bold">
            Services
          </h2>
          <ServiceGrid />
        </div>
      </section>
      <ProcessSection />
      <ProjectGallery />
      <ContactForm />
      <Footer />
    </main>
  )
}
