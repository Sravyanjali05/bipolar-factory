"use client";

import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Capabilities from "@/components/Capabilities";
import AIDemo from "@/components/AIDemo";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="relative bg-void overflow-x-hidden">
      <CustomCursor />
      <Navbar />
      <Hero />
      <About />
      <Capabilities />
      <AIDemo />
      <Contact />
    </main>
  );
}
