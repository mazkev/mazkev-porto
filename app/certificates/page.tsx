'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Award,
  BadgeCheck,
  Calendar,
  ExternalLink,
  Eye,
  FileText,
  FolderOpen,
  Layers,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  certificates,
  type Certificate,
  type CertificateCategory,
} from '../lib/data/certificates';
import { cn } from '../lib/utils';

const CATEGORIES: ('All' | CertificateCategory)[] = [
  'All',
  'Backend',
  'Frontend',
  'Cloud & DevOps',
  'Database',
  'Mobile',
  'Other',
];

function isPdfPath(path?: string): boolean {
  return Boolean(path && path.toLowerCase().endsWith('.pdf'));
}

function isEmbeddableUrl(url?: string): boolean {
  return Boolean(url && url.includes('hackerrank.com/certificates/iframe/'));
}

function getIssuerTheme(issuer: string): {
  bg: string;
  accent: string;
  badge: string;
  shortName: string;
} {
  const lower = issuer.toLowerCase();
  if (lower.includes('hackerrank')) {
    return {
      bg: 'from-emerald-950 via-slate-900 to-emerald-900/80',
      accent: 'text-emerald-400',
      badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
      shortName: 'HackerRank',
    };
  }
  if (lower.includes('dicoding')) {
    return {
      bg: 'from-slate-900 via-sky-950 to-blue-950',
      accent: 'text-sky-400',
      badge: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
      shortName: 'Dicoding',
    };
  }
  if (lower.includes('skilvul')) {
    return {
      bg: 'from-amber-950/90 via-slate-900 to-yellow-950/70',
      accent: 'text-amber-400',
      badge: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
      shortName: 'Skilvul',
    };
  }
  if (lower.includes('always ngoding')) {
    return {
      bg: 'from-indigo-950 via-slate-900 to-violet-950/80',
      accent: 'text-indigo-400',
      badge: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30',
      shortName: 'Always Ngoding',
    };
  }
  return {
    bg: 'from-slate-900 via-slate-800 to-slate-900',
    accent: 'text-emerald-400',
    badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    shortName: issuer,
  };
}

export default function CertificatesPage() {
  const [activeCategory, setActiveCategory] = useState<'All' | CertificateCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [previewCert, setPreviewCert] = useState<Certificate | null>(null);

  const filteredCertificates = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return certificates.filter((cert) => {
      const matchCategory = activeCategory === 'All' || cert.category === activeCategory;
      const matchSearch =
        !q ||
        cert.title.toLowerCase().includes(q) ||
        cert.issuer.toLowerCase().includes(q) ||
        (cert.credentialId ?? '').toLowerCase().includes(q) ||
        cert.skills.some((s) => s.toLowerCase().includes(q));
      return matchCategory && matchSearch;
    });
  }, [activeCategory, searchQuery]);

  const uniqueIssuers = useMemo(() => {
    return new Set(certificates.map((c) => c.issuer)).size;
  }, []);

  const uniqueCategories = useMemo(() => {
    return new Set(certificates.map((c) => c.category)).size;
  }, []);

  const verifiedCount = useMemo(() => {
    return certificates.filter((c) => Boolean(c.credentialUrl)).length;
  }, []);

  const galleryCertificates = useMemo(() => {
    return certificates.filter((c) => Boolean(c.image && !isPdfPath(c.image)));
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 glass border-b border-slate-200 dark:border-slate-800">
        <div className="container-max px-6 h-16 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-slate-600 dark:text-slate-300 hover:text-primary transition-colors"
          >
            <ArrowLeft size={16} />
            <span>Back to Portfolio</span>
          </Link>

          <Link
            href="/interview"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 transition-all"
          >
            <span>Interview Prep</span>
          </Link>
        </div>
      </header>

      <main className="container-max px-6 py-14 sm:py-20">
        {/* Hero Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10 max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-mono font-bold uppercase tracking-widest mb-4 border border-emerald-500/20">
            <Award size={14} />
            <span>Credentials &amp; Learning Milestones</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tighter font-geist text-slate-900 dark:text-white mb-4">
            Certificates <span className="text-gradient">&amp; Credentials.</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
            A curated gallery of verified technical certifications, training programs, and
            professional credentials supporting my Backend, Fullstack, and Enterprise Application
            Support work.
          </p>
        </motion.div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {[
            { label: 'Total Certificates', value: certificates.length, icon: Award, color: 'text-emerald-500' },
            { label: 'Issuers', value: uniqueIssuers, icon: ShieldCheck, color: 'text-sky-500' },
            { label: 'Categories', value: uniqueCategories, icon: Layers, color: 'text-indigo-500' },
            { label: 'Verified Links', value: verifiedCount, icon: BadgeCheck, color: 'text-amber-500' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="p-5 rounded-2xl glass border border-slate-200 dark:border-slate-800 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider">
                  {stat.label}
                </span>
                <stat.icon size={18} className={stat.color} />
              </div>
              <div className="text-2xl font-black font-geist text-slate-900 dark:text-white">
                {stat.value}
              </div>
            </div>
          ))}
        </div>

        {/* Featured Visual Certificate Gallery Grid */}
        {galleryCertificates.length > 0 && (
          <section className="mb-14">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
              <div>
                <h2 className="text-xl sm:text-2xl font-black font-geist text-slate-900 dark:text-white tracking-tight">
                  Featured Certificate <span className="text-primary">Gallery.</span>
                </h2>
                <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-0.5">
                  Click any certificate image to view full resolution
                </p>
              </div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 w-fit">
                {galleryCertificates.length} Highlighted Visuals
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {galleryCertificates.map((cert, idx) => (
                <motion.button
                  key={`gallery-${cert.id}`}
                  type="button"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: idx * 0.03 }}
                  onClick={() => setPreviewCert(cert)}
                  className="group relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 hover:border-primary/60 bg-white dark:bg-slate-900 shadow-md hover:shadow-xl transition-all text-left cursor-pointer"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 dark:bg-slate-950">
                    <Image
                      src={cert.image!}
                      alt={cert.title}
                      width={720}
                      height={540}
                      className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <div className="px-3.5 py-2.5 border-t border-slate-200/70 dark:border-slate-800/70 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-xs font-bold font-geist text-slate-900 dark:text-white truncate">
                        {cert.title}
                      </p>
                      <p className="text-[10px] font-mono text-slate-500 dark:text-slate-400 truncate">
                        {cert.issuer} • {cert.issuedDate}
                      </p>
                    </div>
                    <Eye size={14} className="text-primary flex-shrink-0 opacity-70 group-hover:opacity-100 transition-opacity" />
                  </div>
                </motion.button>
              ))}
            </div>
          </section>
        )}

        {/* Filter & Search Bar */}
        <div className="flex flex-col gap-4 mb-10">
          <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-2xl glass border border-slate-200 dark:border-slate-800 w-fit max-w-full">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    'px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer',
                    isActive
                      ? 'bg-primary text-black shadow-md'
                      : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                  )}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-2 rounded-2xl glass border border-slate-200 dark:border-slate-800">
            <div className="relative w-full sm:max-w-md flex items-center">
              <Search size={16} className="absolute left-4 text-slate-400 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search title, issuer, skill, or credential ID..."
                className="w-full pl-11 pr-10 py-2.5 bg-slate-100/60 dark:bg-slate-900/60 rounded-xl text-xs font-semibold text-slate-800 dark:text-slate-200 placeholder-slate-400 outline-none border border-transparent focus:border-primary/50 transition-all font-mono"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 p-1 text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-lg cursor-pointer"
                  aria-label="Clear search"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            <div className="text-[11px] font-mono font-bold uppercase text-slate-500 dark:text-slate-400 px-3 py-1 self-end sm:self-center">
              Showing{' '}
              <span className="text-slate-900 dark:text-white font-extrabold">
                {filteredCertificates.length}
              </span>{' '}
              certificate{filteredCertificates.length === 1 ? '' : 's'}
            </div>
          </div>
        </div>

        {/* Certificate Grid or Empty State */}
        {certificates.length === 0 ? (
          <div className="py-16 px-6 text-center rounded-3xl glass border border-dashed border-slate-300 dark:border-slate-700 flex flex-col items-center justify-center gap-4 max-w-2xl mx-auto">
            <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500">
              <FolderOpen size={28} />
            </div>
            <h2 className="text-xl font-black font-geist text-slate-900 dark:text-white">
              Belum ada sertifikat yang ditambahkan
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-md">
              Simpan file gambar atau PDF sertifikat Anda di folder{' '}
              <code className="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 font-mono text-[11px]">
                public/certificates/
              </code>
              , lalu tambahkan datanya ke{' '}
              <code className="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 font-mono text-[11px]">
                app/lib/data/certificates.ts
              </code>
              .
            </p>
            <Link
              href="/"
              className="mt-2 px-5 py-2.5 rounded-xl bg-primary text-black text-xs font-extrabold uppercase tracking-wider hover:opacity-90 transition-all shadow-md"
            >
              Kembali ke Beranda
            </Link>
          </div>
        ) : filteredCertificates.length === 0 ? (
          <div className="py-16 px-6 text-center rounded-3xl glass border border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center gap-3">
            <Search size={36} className="text-slate-400 opacity-50" />
            <h2 className="text-lg font-bold font-geist">No matching certificates</h2>
            <p className="text-xs font-mono text-slate-500">
              Try clearing your search query or switching category filter.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('All');
              }}
              className="mt-2 px-5 py-2 bg-primary text-black font-extrabold text-xs uppercase tracking-wider rounded-xl cursor-pointer"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCertificates.map((cert, idx) => (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                className="group glass rounded-2xl border border-slate-200/80 dark:border-slate-800/80 hover:border-primary/50 transition-all overflow-hidden flex flex-col justify-between shadow-md"
              >
                <div>
                  {/* Thumbnail */}
                  {(() => {
                    const theme = getIssuerTheme(cert.issuer);
                    const isEmbed = isEmbeddableUrl(cert.credentialUrl);
                    const canPreview = Boolean(cert.image || isEmbed);
                    const fallbackCard = (
                      <div className="relative w-full h-full p-5 flex flex-col justify-between text-white">
                        {/* Subtle decorative grid */}
                        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
                        <div className="relative flex items-center justify-between gap-2">
                          <span className={cn('inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[9px] font-mono font-bold uppercase tracking-wider border backdrop-blur-sm', theme.badge)}>
                            <BadgeCheck size={12} />
                            {theme.shortName}
                          </span>
                        </div>

                        <div className="relative space-y-1">
                          <div className="flex items-center gap-2">
                            {isPdfPath(cert.image) ? (
                              <FileText size={16} className={theme.accent} />
                            ) : (
                              <Award size={16} className={theme.accent} />
                            )}
                            <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-slate-300">
                              Certificate of Accomplishment
                            </span>
                          </div>
                          <p className="text-sm font-black font-geist text-white leading-snug line-clamp-2">
                            {cert.title}
                          </p>
                        </div>

                        <div className="relative flex items-center justify-between text-[9px] font-mono text-slate-300/90 border-t border-white/10 pt-2">
                          <span className="truncate max-w-[65%]">
                            {cert.credentialId ? `ID: ${cert.credentialId}` : cert.issuedDate}
                          </span>
                          <span className="uppercase tracking-wider text-white/80">
                            {cert.issuedDate}
                          </span>
                        </div>
                      </div>
                    );

                    return (
                      <div
                        onClick={canPreview ? () => setPreviewCert(cert) : undefined}
                        className={cn(
                          'relative h-48 border-b border-slate-200 dark:border-slate-800 flex items-center justify-center overflow-hidden',
                          canPreview && 'cursor-pointer',
                          cert.image && !isPdfPath(cert.image)
                            ? 'bg-slate-100 dark:bg-slate-900'
                            : `bg-gradient-to-br ${theme.bg}`
                        )}
                      >
                        {cert.image && !isPdfPath(cert.image) ? (
                          <Image
                            src={cert.image}
                            alt={cert.title}
                            width={600}
                            height={360}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        ) : (
                          fallbackCard
                        )}

                        <span className="absolute top-3 right-3 z-10 px-2.5 py-0.5 rounded-full text-[9px] font-mono font-extrabold uppercase tracking-wider bg-black/60 text-emerald-300 border border-emerald-500/30 backdrop-blur-md">
                          {cert.category}
                        </span>
                      </div>
                    );
                  })()}

                  {/* Body */}
                  <div className="p-5 space-y-3">
                    <div className="space-y-1">
                      <p className="text-[11px] font-mono font-bold text-primary uppercase tracking-wider">
                        {cert.issuer}
                      </p>
                      <h2 className="text-base font-black font-geist text-slate-900 dark:text-white leading-snug line-clamp-2">
                        {cert.title}
                      </h2>
                    </div>

                    <div className="flex items-center gap-2 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                      <Calendar size={13} />
                      <span>
                        {cert.issuedDate}
                        {cert.expiryDate ? ` — ${cert.expiryDate}` : ''}
                      </span>
                    </div>

                    {cert.credentialId && (
                      <p className="text-[10px] font-mono text-slate-500 dark:text-slate-400 truncate">
                        ID: <span className="text-slate-700 dark:text-slate-300 font-bold">{cert.credentialId}</span>
                      </p>
                    )}

                    {cert.description && (
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2">
                        {cert.description}
                      </p>
                    )}

                    {cert.skills.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {cert.skills.slice(0, 4).map((skill) => (
                          <span
                            key={skill}
                            className="px-2 py-0.5 rounded-md text-[10px] font-mono font-semibold bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-800"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="px-5 py-3.5 border-t border-slate-200/70 dark:border-slate-800/70 flex items-center justify-between gap-2">
                  {cert.image || isEmbeddableUrl(cert.credentialUrl) ? (
                    <button
                      onClick={() => setPreviewCert(cert)}
                      className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200 hover:text-primary transition-colors cursor-pointer"
                    >
                      <Eye size={14} /> Preview
                    </button>
                  ) : (
                    <span className="text-[10px] font-mono text-slate-400 uppercase">External link</span>
                  )}

                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-[10px] font-mono font-bold uppercase tracking-wider transition-all"
                    >
                      Verify <ExternalLink size={12} />
                    </a>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </main>

      {/* Preview Modal */}
      <AnimatePresence>
        {previewCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPreviewCert(null)}
              className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              className="relative z-10 w-full max-w-4xl max-h-[90vh] bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col overflow-hidden"
            >
              <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-[10px] font-mono font-bold uppercase text-primary">
                    {previewCert.issuer} • {previewCert.issuedDate}
                  </p>
                  <h3 className="text-sm sm:text-base font-black font-geist truncate">
                    {previewCert.title}
                  </h3>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  {previewCert.credentialUrl && (
                    <a
                      href={previewCert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-primary text-black text-xs font-bold"
                    >
                      Verify <ExternalLink size={13} />
                    </a>
                  )}
                  <button
                    onClick={() => setPreviewCert(null)}
                    aria-label="Close preview"
                    className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 cursor-pointer"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>

              <div className="p-4 overflow-auto flex-grow bg-slate-100 dark:bg-slate-950 flex items-center justify-center">
                {previewCert.image && isPdfPath(previewCert.image) ? (
                  <iframe
                    src={previewCert.image}
                    title={previewCert.title}
                    className="w-full h-[70vh] rounded-xl border border-slate-200 dark:border-slate-800 bg-white"
                  />
                ) : previewCert.image ? (
                  <Image
                    src={previewCert.image}
                    alt={previewCert.title}
                    width={1200}
                    height={850}
                    className="max-w-full h-auto rounded-xl shadow-lg"
                  />
                ) : isEmbeddableUrl(previewCert.credentialUrl) ? (
                  <iframe
                    src={previewCert.credentialUrl}
                    title={previewCert.title}
                    className="w-full h-[70vh] rounded-xl border border-slate-200 dark:border-slate-800 bg-white"
                  />
                ) : null}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
