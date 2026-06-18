"use client";

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function HeroSection({ about }) {
  if (!about) return null;

  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 py-20 bg-gradient-to-b from-slate-900 to-slate-950">
      <div className="max-w-3xl mx-auto">

        {/* Avatar */}
        <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 mx-auto mb-8 flex items-center justify-center text-5xl font-bold shadow-2xl">
          {about.name?.charAt(0) || 'P'}
        </div>

        {/* Status */}
        {about.open_to_work && (
          <Badge className="mb-4 bg-green-500/20 text-green-400 border-green-500/30 hover:bg-green-500/20">
            ✦ Open to Work
          </Badge>
        )}

        {/* Nama */}
        <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
          {about.name}
        </h1>

        {/* Title */}
        <p className="text-xl md:text-2xl text-blue-400 font-medium mb-6">
          {about.title}
        </p>

        {/* Bio */}
        <p className="text-slate-400 text-lg leading-relaxed mb-8 max-w-2xl mx-auto">
          {about.bio}
        </p>

        {/* Info */}
        <div className="flex flex-wrap justify-center gap-4 mb-10 text-slate-400 text-sm">
          {about.location && (
            <span className="flex items-center gap-1">
              📍 {about.location}
            </span>
          )}
          {about.email && (
            <span className="flex items-center gap-1">
              ✉️ {about.email}
            </span>
          )}
        </div>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center gap-4">
          <Button
            size="lg"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Hubungi Saya
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-slate-600 text-slate-300 hover:bg-slate-800 px-8"
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Lihat Projects
          </Button>
        </div>

      </div>
    </section>
  );
}