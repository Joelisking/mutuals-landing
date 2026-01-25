"use client";

import Image from "next/image";
import { useState } from "react";

export default function ComingSoon() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus("success");
        setMessage("Welcome to the community! Check your inbox.");
        setEmail("");
      } else {
        setStatus("error");
        setMessage(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#050507]">
      {/* Noise texture background */}
      <div className="noise-texture" />

      {/* Background - portrait video for mobile, image for desktop */}
      <div className="absolute inset-0 z-0">
        {/* Mobile portrait video */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover md:hidden"
        >
          <source src="/vid-portrait.mov" type="video/mp4" />
        </video>
        {/* Desktop image */}
        <div className="absolute inset-0 hidden md:flex items-center justify-center">
          <div className="relative aspect-video w-full">
            <Image
              src="/hero-pic.png"
              alt="Mutuals+ Hero"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-linear-to-t from-[#050507] via-transparent to-[#050507]/50" />
        {/* Full page gradient overlay */}
        <div className="absolute inset-0 bg-[#050507]/60 md:bg-[#050507]/40" />
      </div>

      {/* Decorative background blurs - hidden on mobile for readability */}
      {/* <div className="pointer-events-none absolute inset-0 z-0 hidden overflow-hidden md:block">
        <div className="animate-pulse-glow absolute -left-40 top-1/4 h-[500px] w-[500px] rounded-full bg-[#5b4fed] opacity-20 blur-[150px]" />
        <div className="animate-pulse-glow absolute -right-40 top-1/2 h-[400px] w-[400px] rounded-full bg-[#e91e8c] opacity-15 blur-[150px]" style={{ animationDelay: '2s' }} />
        <div className="animate-pulse-glow absolute bottom-0 left-1/3 h-[300px] w-[300px] rounded-full bg-[#1ecbe1] opacity-10 blur-[120px]" style={{ animationDelay: '1s' }} />
      </div> */}

      {/* Content - positioned relative to video frame */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 md:px-6">
        {/* Video frame container with content overlay */}
        <div className="relative flex min-h-[85vh] w-full flex-col items-center justify-between py-16 md:aspect-video md:min-h-0 md:py-12">
          {/* Top Content - Badge and Headline */}
          <div className="flex flex-col items-center text-center">
            {/* Coming Soon Badge */}
            <div className="animate-fade-in-up-delay-1 mb-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-white/80 backdrop-blur-sm">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#1ecbe1]" />
                Coming Soon
              </span>
            </div>

            {/* Headline */}
            <h1 className="animate-fade-in-up-delay-1 text-3xl font-medium leading-[1.1] tracking-[-0.03em] text-white sm:text-4xl md:text-6xl lg:text-7xl">
               
            </h1>
          </div>

          {/* Bottom Content - Form and Social Links */}
          <div className="flex w-full max-w-2xl flex-col items-center text-center">
            {/* Email Signup */}
            <form onSubmit={handleSubmit} className="animate-fade-in-up-delay-2 mb-4 flex w-full max-w-md flex-col gap-2 sm:flex-row sm:gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                disabled={status === "loading" || status === "success"}
                className="h-11 flex-1 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm text-white placeholder:text-white/40 focus:border-[#1ecbe1] focus:outline-none focus:ring-1 focus:ring-[#1ecbe1]/50 transition-all disabled:opacity-50 sm:h-12"
              />
              <button
                type="submit"
                disabled={status === "loading" || status === "success"}
                className="h-11 shrink-0 rounded-full bg-white px-6 text-sm font-medium text-[#050507] transition-all hover:bg-white/90 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:hover:scale-100 sm:h-12 sm:px-8"
              >
                {status === "loading" ? "Joining..." : status === "success" ? "Joined!" : "Notify Me"}
              </button>
            </form>

            {/* Status Message */}
            {message && (
              <p className={`animate-fade-in-up mb-4 text-sm ${status === "success" ? "text-[#1ecbe1]" : "text-red-400"}`}>
                {message}
              </p>
            )}

            {/* Social Links */}
            <div className="animate-fade-in-up-delay-3 flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
              <span className="text-xs font-light uppercase tracking-[0.15em] text-white/40">
                Follow us
              </span>
              <div className="flex flex-wrap items-center justify-center gap-2">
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
