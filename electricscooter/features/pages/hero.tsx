"use client";

import dynamic from "next/dynamic";
import { ChevronLeft, ChevronRight, Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

const ScooterModel = dynamic(() => import("@/components/ui/scooter-model"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-16 h-16 border-4 border-teal-400 border-t-transparent rounded-full animate-spin" />
    </div>
  ),
});

export default function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-hero-gradient" style={{ minHeight: "calc(100vh - 100px)" }}>
      {/* Decorative circles */}
      <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-teal-400/70 blur-sm pointer-events-none" />
      <div className="absolute bottom-0 left-12 w-56 h-56 rounded-full border-24 border-teal-300/60 pointer-events-none" />
      <div className="absolute top-8 right-40 w-14 h-14 rounded-full bg-teal-300/50 pointer-events-none" />
      <div className="absolute top-24 right-52 w-8 h-8 rounded-full bg-teal-200/60 pointer-events-none" />

      {/* Right sidebar */}
      <div className="absolute right-0 top-0 bottom-0 w-14 flex flex-col z-10">
        {/* Top — teal */}
        <div className="flex-1 flex flex-col items-center justify-between bg-teal-500/60 backdrop-blur-sm py-6">
          <Search className="w-5 h-5 text-white cursor-pointer hover:text-teal-100 transition-colors" />
          <span
            className="text-xs font-semibold tracking-[0.3em] text-white uppercase"
            style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
          >
            The Concept
          </span>
          <div className="w-1 h-1 rounded-full bg-white/60" />
        </div>
        {/* Bottom — light blue */}
        <div className="flex-1 flex flex-col items-center justify-center bg-sky-300/50 backdrop-blur-sm">
          <span
            className="text-xs font-semibold tracking-[0.3em] text-slate-600 uppercase"
            style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
          >
            Electric - B
          </span>
        </div>
      </div>

      {/* Main content */}
      <div className="container mx-auto pr-16 h-full flex items-center">
        <div className="grid grid-cols-12 gap-4 w-full items-center" style={{ minHeight: "calc(100vh - 120px)" }}>

          {/* Left text content */}
          <div className="col-span-4 flex flex-col gap-6 z-10">
            <p className="text-sm font-semibold tracking-[0.3em] text-gray-600 uppercase">
              Let&apos;s Ride The
            </p>
            <h1 className="text-7xl font-black text-gray-900 leading-none tracking-tight">
              FUTURE
            </h1>
            <p className="text-xs font-medium tracking-[0.15em] text-gray-500 uppercase leading-relaxed max-w-xs">
              Simple and sleek design to make your ride easy<br />
              Make your journey fast and easy
            </p>
            <Button
              variant="primary"
              className="px-10 py-6 text-sm tracking-widest rounded-md uppercase"
            >
              Pre-Order
            </Button>
          </div>

          {/* 3D Scooter Model */}
          <div className="col-span-5 relative flex flex-col items-center" style={{ height: "70vh" }}>
            {/* EV-B overlay text */}
            <div className="absolute right-4 top-8 z-20 pointer-events-none select-none">
              <span
                className="font-black text-white/80"
                style={{ fontSize: "7rem", lineHeight: 1, textShadow: "0 4px 32px rgba(0,0,0,0.15)" }}
              >
                EV-B
              </span>
            </div>

            {/* 3D Canvas */}
            <div className="w-full h-full">
              <ScooterModel />
            </div>

            {/* Plus icon center */}
            <div className="absolute left-0 top-1/2 -translate-y-1/2 z-10">
              <Plus className="w-5 h-5 text-gray-400" />
            </div>
          </div>

          {/* Right stats area */}
          <div className="col-span-3 flex flex-col items-end gap-6 z-10">
            {/* Stats card */}
            <div className="bg-white/50 backdrop-blur-sm rounded-2xl px-6 py-4 flex gap-8 shadow-md border border-white/60 w-full">
              <div className="flex flex-col items-center">
                <span className="text-lg font-bold text-gray-800">50 km/hr</span>
                <span className="text-xs text-gray-500 mt-1">speed</span>
              </div>
              <div className="w-px bg-gray-200" />
              <div className="flex flex-col items-center">
                <span className="text-lg font-bold text-gray-800">80km</span>
                <span className="text-xs text-gray-500 mt-1">battery range</span>
              </div>
              <div className="w-px bg-gray-200" />
              <div className="flex flex-col items-center">
                <span className="text-lg font-bold text-gray-800">3.5hr</span>
                <span className="text-xs text-gray-500 mt-1">charging time</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom navigation */}
      <div className="absolute bottom-6 left-0 right-14 flex items-center justify-between px-8 z-10">
        {/* Prev */}
        <button className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
          <ChevronLeft className="w-4 h-4" />
          Prev
        </button>

        {/* Dots */}
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-teal-500" />
          <div className="w-2.5 h-2.5 rounded-full bg-gray-300" />
          <div className="w-2.5 h-2.5 rounded-full bg-gray-300" />
          <div className="w-2.5 h-2.5 rounded-full bg-gray-300" />
        </div>

        {/* Next */}
        <button className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
          Next
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Plus button bottom right */}
      <button className="absolute bottom-6 right-2 z-20 w-10 h-10 rounded-full bg-teal-500 flex items-center justify-center shadow-lg hover:bg-teal-600 transition-colors">
        <Plus className="w-5 h-5 text-white" />
      </button>
    </section>
  );
}
