"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from './theme/theme-provider';
import { copyFor, langOf, localePath, otherLangPath, LANG_COOKIE } from '@/i18n';

const Navigation = () => {
  const currentPath = usePathname() ?? '/';
  const lang = langOf(currentPath);
  const t = copyFor(lang).nav;
  const other = otherLangPath(currentPath);
  const home = localePath(lang, '/');
  const pricing = localePath(lang, '/pricing');
  const useCases = localePath(lang, '/use-cases');
  const guides = localePath(lang, '/guides');
  const fit = localePath(lang, '/fit');
  const security = localePath(lang, '/security');

  // The root layout says lang="en"; a French page says so once it runs.
  React.useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  /** A chosen language is kept for a year, so the middleware stops guessing. */
  const remember = (l: string) => {
    document.cookie = `${LANG_COOKIE}=${l}; path=/; max-age=31536000; samesite=lax`;
  };

  const isActive = (path: string) => {
    if (path === home) return currentPath === home;
    if (path === pricing) return currentPath === pricing;
    if (path === useCases) return currentPath === useCases;
    if (path === fit) return currentPath === fit;
    if (path === guides) return currentPath === guides || currentPath.startsWith(`${guides}/`);
    if (path === security) return currentPath === security;
    if (path === '/blog') return currentPath === '/blog' || currentPath.startsWith('/blog/');
    return false;
  };

  const switchLink = (className: string) =>
    other && (
      <Link href={other.href} onClick={() => remember(other.lang)} aria-label={t.switchLabel} lang={other.lang} className={className}>
        {t.switchTo}
      </Link>
    );

  return (
    <nav className="fixed top-0 left-0 right-0 bg-background/95 backdrop-blur-sm z-50 border-b border-border shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Text logo with styling */}
          <Link href={home} className="flex items-center space-x-2 shrink-0 whitespace-nowrap">
            <span className="text-xl font-bold tracking-tight group">
              api<span className="relative inline-block text-[#FF6B00] font-black transform -rotate-12 transition-transform duration-300 group-hover:rotate-0">
                <span className="relative z-10">0</span>
                <span className="absolute inset-0 flex items-center justify-center z-20">
                  <span className="h-px w-4 bg-white dark:bg-gray-900 transform rotate-45 opacity-90"></span>
                </span>
              </span>
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-4 xl:gap-6 ml-6 whitespace-nowrap">
            {/* <a */}
            {/*   href="https://app.api0.ai" */}
            {/*   target="_blank" */}
            {/*   rel="noopener noreferrer" */}
            {/*   className="text-muted-foreground hover:text-foreground transition-colors" */}
            {/* > */}
            {/*   Dashboard */}
            {/* </a> */}
            <Link
              href={`${home === '/' ? '' : home}/#integration`}
              className={`${isActive(home) ? 'text-foreground font-medium' : 'text-muted-foreground'} hover:text-foreground transition-colors`}
            >
              {t.howItWorks}
            </Link>
            <Link
              href={useCases}
              className={`${isActive(useCases) ? 'text-foreground font-medium' : 'text-muted-foreground'} hover:text-foreground transition-colors`}
            >
              {t.useCases}
            </Link>
            <Link
              href={pricing}
              className={`${isActive(pricing) ? 'text-foreground font-medium' : 'text-muted-foreground'} hover:text-foreground transition-colors`}
            >
              {t.pricing}
            </Link>
            <Link
              href={guides}
              className={`${isActive(guides) ? 'text-foreground font-medium' : 'text-muted-foreground'} hover:text-foreground transition-colors`}
            >
              {t.guides}
            </Link>
            <Link
              href={security}
              className={`${isActive(security) ? 'text-foreground font-medium' : 'text-muted-foreground'} hover:text-foreground transition-colors`}
            >
              {t.security}
            </Link>
            <Link
              href={fit}
              className={`${isActive(fit) ? 'text-foreground font-medium' : 'text-muted-foreground'} hover:text-foreground transition-colors`}
            >
              {t.fitCheck}
            </Link>
            <Link
              href="/blog"
              className={`${isActive('/blog') ? 'text-foreground font-medium' : 'text-muted-foreground'} hover:text-foreground transition-colors`}
            >
              {t.blog}
            </Link>
            {switchLink('text-sm font-medium text-muted-foreground hover:text-foreground transition-colors')}
            <ThemeToggle className="mr-2" />
            <a
              href="https://app.api0.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-4 py-2 rounded-lg bg-[#FF6B00] text-white font-medium hover:bg-[#FF6B00]/90 transition-all shadow-lg shadow-orange-500/20"
            >
              {t.getStarted}
            </a>
          </div>

          <div className="lg:hidden flex items-center gap-3 whitespace-nowrap">
            <Link
              href={security}
              className={`${isActive(security) ? 'text-foreground font-medium' : 'text-muted-foreground'} hidden md:inline text-sm hover:text-foreground transition-colors`}
            >
              {t.security}
            </Link>
            <Link
              href={pricing}
              className={`${isActive(pricing) ? 'text-foreground font-medium' : 'text-muted-foreground'} text-sm hover:text-foreground transition-colors`}
            >
              {t.pricing}
            </Link>
            <Link
              href="/blog"
              className={`${isActive('/blog') ? 'text-foreground font-medium' : 'text-muted-foreground'} text-sm hover:text-foreground transition-colors`}
            >
              {t.blog}
            </Link>
            <a
              href="https://app.api0.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-3 py-1.5 rounded-lg bg-[#FF6B00] text-white text-sm font-medium hover:bg-[#FF6B00]/90 transition-all"
            >
              {t.dashboard}
            </a>
            {switchLink('text-sm font-medium text-muted-foreground hover:text-foreground transition-colors')}
            <ThemeToggle />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
