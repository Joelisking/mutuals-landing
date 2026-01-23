import Image from "next/image";

export default function ComingSoon() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#050507]">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover opacity-60"
        >
          <source
            src="https://alabaster-demo.s3.us-east-1.amazonaws.com/mutuals+video.mov"
            type="video/mp4"
          />
        </video>
        {/* Gradient overlay - darker on mobile for readability */}
        <div className="absolute inset-0 bg-linear-to-b from-[#050507]/85 via-[#050507]/75 to-[#050507]/95 md:from-[#050507]/70 md:via-[#050507]/50 md:to-[#050507]/90" />
        {/* Noise texture */}
        <div className="noise-texture" />
      </div>

      {/* Decorative background blurs - hidden on mobile for readability */}
      <div className="pointer-events-none absolute inset-0 z-0 hidden overflow-hidden md:block">
        <div className="animate-pulse-glow absolute -left-40 top-1/4 h-[500px] w-[500px] rounded-full bg-[#5b4fed] opacity-20 blur-[150px]" />
        <div className="animate-pulse-glow absolute -right-40 top-1/2 h-[400px] w-[400px] rounded-full bg-[#e91e8c] opacity-15 blur-[150px]" style={{ animationDelay: '2s' }} />
        <div className="animate-pulse-glow absolute bottom-0 left-1/3 h-[300px] w-[300px] rounded-full bg-[#1ecbe1] opacity-10 blur-[120px]" style={{ animationDelay: '1s' }} />
      </div>

      {/* Content */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 py-12">
        {/* Logo */}
        {/* <div className="animate-fade-in-up mb-8">
          <Image
            src="/mutuals-logo.png"
            alt="Mutuals+"
            width={180}
            height={50}
            className="h-auto w-[140px] md:w-[180px]"
            priority
          />
        </div> */}

        {/* Main Content */}
        <div className="flex max-w-2xl flex-col items-center text-center">
          {/* Coming Soon Badge */}
          <div className="animate-fade-in-up-delay-1 mb-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-white/80 backdrop-blur-sm">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#1ecbe1]" />
              Coming Soon
            </span>
          </div>

          {/* Headline */}
          <h1 className="animate-fade-in-up-delay-1 mb-6 text-4xl font-medium leading-[1.1] tracking-[-0.03em] text-white md:text-6xl lg:text-7xl">
            Something{" "}
            <span className="bg-linear-to-r from-[#1ecbe1] via-[#e91e8c] to-[#ff6b35] bg-clip-text text-transparent">
              extraordinary
            </span>{" "}
            is coming
          </h1>

          {/* Subtitle */}
          <p className="animate-fade-in-up-delay-2 mb-10 max-w-md text-base md:font-light leading-relaxed text-white/60 md:text-lg">
            Where culture meets community. Be the first to experience the future of creative connection.
          </p>

          {/* Email Signup */}
          {/* <form className="animate-fade-in-up-delay-2 mb-12 flex w-full max-w-md flex-col gap-3 sm:flex-row">
            <input
              type="email"
              placeholder="Enter your email"
              className="h-12 flex-1 rounded-full border border-white/15 bg-white/5 px-5 text-sm text-white placeholder:text-white/40 focus:border-[#1ecbe1] focus:outline-none focus:ring-1 focus:ring-[#1ecbe1]/50 transition-all"
            />
            <button
              type="submit"
              className="h-12 rounded-full bg-white px-8 text-sm font-medium text-[#050507] transition-all hover:bg-white/90 hover:scale-[1.02] active:scale-[0.98]"
            >
              Notify Me
            </button>
          </form> */}

          {/* Social Links */}
          <div className="animate-fade-in-up-delay-3 flex items-center gap-4">
            <span className="text-xs font-light uppercase tracking-[0.15em] text-white/40">
              Follow us
            </span>
            <div className="flex items-center gap-2">
              <a
                href="https://www.instagram.com/mutualsplus"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-all hover:border-white/20 hover:bg-white/10"
                aria-label="Follow us on Instagram"
              >
                <Image src="/instagram.svg" alt="Instagram" width={18} height={18} className="opacity-70" />
              </a>
              <a
                href="https://x.com/mutualsplus"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-all hover:border-white/20 hover:bg-white/10"
                aria-label="Follow us on X"
              >
                <Image src="/X.svg" alt="X" width={16} height={16} className="opacity-70" />
              </a>
              <a
                href="https://www.youtube.com/@mutualsplus?sub_confirmation=1"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-all hover:border-white/20 hover:bg-white/10"
                aria-label="Subscribe on YouTube"
              >
                <Image src="/youtube.svg" alt="YouTube" width={18} height={18} className="opacity-70" />
              </a>
              <a
                href="https://open.spotify.com/user/31tc2jki3w4bc7dzmbiwxwui6g7m"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-all hover:border-white/20 hover:bg-white/10"
                aria-label="Follow on Spotify"
              >
                <Image src="/spotify.svg" alt="Spotify" width={18} height={18} className="opacity-70" />
              </a>
              <a
                href="https://on.soundcloud.com/LVuwO2SJ22C8G8lCTn"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-all hover:border-white/20 hover:bg-white/10"
                aria-label="Follow on SoundCloud"
              >
                <Image src="/soundcloud.svg" alt="SoundCloud" width={18} height={18} className="opacity-70" />
              </a>
              <a
                href="https://music.apple.com/profile/mutualsplus"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-all hover:border-white/20 hover:bg-white/10"
                aria-label="Listen on Apple Music"
              >
                <Image src="/apple.svg" alt="Apple Music" width={18} height={18} className="opacity-70" />
              </a>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="absolute bottom-8 left-0 right-0 text-center">
          <p className="text-xs font-light text-white/30">
            &copy; {new Date().getFullYear()} Mutuals+. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
