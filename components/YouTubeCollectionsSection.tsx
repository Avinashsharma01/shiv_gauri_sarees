"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Play, ExternalLink, X } from "lucide-react";
import { YouTubeIcon } from "./BrandMark";
import { motion } from "motion/react";
import { VERIFIED_CHANNEL_VIDEOS } from "@/data/videos";
import { BUSINESS_CONFIG } from "@/lib/site-config";
import { UI_COPY, t } from "@/lib/i18n";
import { useShowroom } from "@/lib/store";

export function YouTubeCollectionsSection() {
  const { language } = useShowroom();
  const [playingId, setPlayingId] = useState<string | null>(null);

  return (
    <section className="border-y border-[#B78A46]/30 bg-[#380816] py-16 text-[#FFF9F0] sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 border-b border-[#B78A46]/30 pb-6 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] text-[#D5B278] uppercase">
              <YouTubeIcon className="h-4 w-4 text-[#D5B278]" />
              <span>{t(UI_COPY.youtube.eyebrow, language)}</span>
            </div>
            <h2 className="mt-1.5 font-serif text-3xl font-semibold text-[#FFF9F0] sm:text-4xl">
              {t(UI_COPY.youtube.title, language)}
            </h2>
          </div>

          <a
            href={BUSINESS_CONFIG.youtubeChannelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-[#B78A46] bg-[#650F29] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#FFF9F0] uppercase transition-colors hover:bg-[#B78A46] hover:text-[#380816]"
          >
            <YouTubeIcon className="h-4 w-4" />
            <span>{t(UI_COPY.youtube.visitChannel, language)}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="mt-4 flex flex-col justify-between gap-2 text-xs text-[#F3E8D7]/80 sm:flex-row sm:items-center sm:text-sm">
          <p className="max-w-2xl">{t(UI_COPY.youtube.subtitle, language)}</p>
          <p className="text-[11px] text-[#D5B278]">
            {t(UI_COPY.youtube.note, language)}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {VERIFIED_CHANNEL_VIDEOS.map((video, idx) => {
            const isPlaying = playingId === video.videoId;
            return (
              <motion.article
                key={video.videoId}
                initial={false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="flex flex-col overflow-hidden border border-[#B78A46]/35 bg-[#4B0B1E]/65"
              >
                {/* Lightweight click-to-play container */}
                <div className="relative aspect-video w-full overflow-hidden bg-black">
                  {isPlaying ? (
                    <>
                      <iframe
                        src={`https://www.youtube-nocookie.com/embed/${video.videoId}?autoplay=1&rel=0`}
                        title={video.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="h-full w-full border-0"
                      />
                      <button
                        type="button"
                        onClick={() => setPlayingId(null)}
                        aria-label="Close video player"
                        className="absolute top-2 right-2 z-10 flex h-8 w-8 items-center justify-center border border-[#B78A46]/60 bg-[#380816]/90 text-[#FFF9F0] hover:bg-[#650F29]"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setPlayingId(video.videoId)}
                      aria-label={`${t(UI_COPY.youtube.watchVideo, language)}: ${video.title}`}
                      className="group relative block h-full w-full text-left"
                    >
                      <Image
                        src={video.thumbnail}
                        alt={video.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#380816]/85 via-[#380816]/25 to-transparent" />

                      <span className="absolute top-3 left-3 border border-[#B78A46]/60 bg-[#380816]/85 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.14em] text-[#E4C58D] uppercase">
                        {t(video.categoryLabel, language)}
                      </span>

                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#D5B278] bg-[#380816]/85 text-[#FFF9F0] shadow-xl transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#B78A46] group-hover:text-[#380816]">
                          <Play className="ml-0.5 h-5 w-5 fill-current" />
                        </span>
                      </div>
                    </button>
                  )}
                </div>

                {/* Details */}
                <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                  <div>
                    <h3 className="font-serif text-lg leading-snug font-semibold text-[#FFF9F0] sm:text-xl">
                      {video.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#F3E8D7]/80 sm:text-sm">
                      {t(video.subtitle, language)}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#B78A46]/25 pt-3">
                    <Link
                      href={`/collections?category=${encodeURIComponent(video.categorySlug)}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.12em] text-[#D5B278] uppercase transition-colors hover:text-[#FFF9F0]"
                    >
                      <span>{t(UI_COPY.youtube.exploreRelated, language)}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>

                    <a
                      href={video.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] text-[#F3E8D7]/70 underline underline-offset-4 hover:text-[#FFF9F0]"
                    >
                      YouTube
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
