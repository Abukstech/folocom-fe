import Image from "next/image";
import Logo from "@/components/Logo";
import logo from "../../public/folocomlogo.svg"

export default function Home() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-black">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1636761358757-0a616eb9e17e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxfHxtZWNoYW5pYyUyMGF1dG8lMjByZXBhaXIlMjB0b29scyUyMHdvcmtzaG9wfGVufDB8MHx8fDE3NjA4NjE0NjZ8MA&ixlib=rb-4.1.0&q=85"
          alt="Professional mechanic working in auto repair shop - Angry._.Kat on Unsplash"
          fill
          className="object-cover"
          priority
          quality={90}
        />
        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex min-h-screen flex-col">
        {/* Header */}
        <header className="w-full px-6 py-8 md:px-12 lg:px-16 animate-fade-in">
      <Image src={logo} alt="" width={200} height={200} className="text-white bg-white px-8 py-2 rounded-lg "/>
        </header>

        {/* Main Content */}
        <main className="flex flex-1 items-center justify-center px-6 md:px-12 lg:px-16">
          <div className="max-w-5xl space-y-8 text-center md:text-left animate-slide-up">
            {/* Main Heading */}
            <h1 className="heading-hero text-white">
              <span className="block">Coming Soon</span>
              <span className="block text-gradient animate-pulse-slow">
                Stay Tuned
              </span>
            </h1>

            {/* Subheading */}
            <p className="heading-sub text-white/90 max-w-2xl mx-auto md:mx-0">
              We're building something extraordinary. Get ready for a revolutionary platform that will transform the way you connect with automotive services.
            </p>

            {/* Feature Pills */}
            <div className="flex flex-wrap gap-3 justify-center md:justify-start pt-4">
              <div className="px-4 py-2 rounded-full bg-primary-green/20 border border-primary-green/30 backdrop-blur-sm">
                <span className="text-sm font-medium text-primary-green">
                  Verified Parts
                </span>
              </div>
              <div className="px-4 py-2 rounded-full bg-primary-blue/20 border border-primary-blue/30 backdrop-blur-sm">
                <span className="text-sm font-medium text-primary-blue">
                  Certified Mechanics
                </span>
              </div>
              <div className="px-4 py-2 rounded-full bg-accent-teal/20 border border-accent-teal/30 backdrop-blur-sm">
                <span className="text-sm font-medium text-accent-teal">
                  Trusted Service
                </span>
              </div>
            </div>

            {/* CTA Section */}
            <div className="pt-8">
              <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-primary-green via-primary-blue to-accent-teal animate-pulse-slow">
                <div className="h-2 w-2 rounded-full bg-white animate-pulse" />
                <span className="text-sm font-semibold text-white tracking-wide">
                  LAUNCHING SOON
                </span>
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="w-full px-6 py-8 md:px-12 lg:px-16 animate-fade-in">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/60">
            <p>© 2025 Folocom. All rights reserved.</p>
            <p className="text-center md:text-right">
              Driven by Quality, Powered by trust
            </p>
          </div>
        </footer>
      </div>

      {/* Animated Gradient Orbs */}
      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-primary-green/20 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-primary-blue/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
    </div>
  );
}