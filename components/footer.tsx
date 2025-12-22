import Link from "next/link"

export function Footer() {
  return (
    <footer className="py-12 px-6 md:px-12 border-t border-border">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-xl font-bold tracking-tighter uppercase font-sans">
          Wroom<span className="text-primary italic">.</span>
        </div>

        <div className="flex gap-8 text-xs uppercase tracking-[0.2em] font-medium text-muted-foreground">
          <Link href="#" className="hover:text-primary transition-colors">
            Instagram
          </Link>
          <Link href="#" className="hover:text-primary transition-colors">
            LinkedIn
          </Link>
          <Link href="#" className="hover:text-primary transition-colors">
            Privacy Policy
          </Link>
        </div>

        {/* <CHANGE> Increased contrast from text-muted-foreground/50 to text-muted-foreground/70 for better accessibility */}
        <div className="text-[10px] uppercase tracking-widest text-muted-foreground/70">
          &copy; {new Date().getFullYear()} Wroom Inc. Precision Earthworks. All Rights Reserved.
        </div>
      </div>
    </footer>
  )
}
