import {Menu, X} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {useState} from 'react';
import {WHATSAPP_URL} from '../config/whatsapp';
import {WhatsAppIcon} from './WhatsAppIcon';

const NAV_LINKS = [
  {href: '#inicio', label: 'Início'},
  {href: '#modalidades', label: 'Modalidades'},
  {href: '#para-quem-e', label: 'Para quem é'},
  {href: '#na-pratica', label: 'Na prática'},
  {href: '#duvidas', label: 'Dúvidas'},
] as const;

interface HeaderProps {
  onNavigateHome?: (sectionHash?: string) => void;
}

export function Header({onNavigateHome}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    setMobileMenuOpen(false);
    if (onNavigateHome) {
      e.preventDefault();
      onNavigateHome(href);
    }
  };

  return (
    <header className="relative md:sticky md:top-0 z-30 border-b border-white/10 bg-[#252525]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 sm:gap-8 px-4 sm:px-8">
        <a
          href="/#inicio"
          onClick={(e) => handleLinkClick(e, '#inicio')}
          className="font-display text-xl sm:text-2xl font-bold tracking-[0.06em] text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          PERSONAL FIGHT
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 lg:gap-8 text-sm font-medium text-white"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={`/${link.href}`}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="hover:text-white/75 transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-1.5 sm:gap-2 rounded-sm bg-[#A52A2A] px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold tracking-wide text-white transition-colors duration-200 hover:bg-[#B83232] active:bg-[#8E2222] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-sm text-white/90 hover:text-white hover:bg-white/10 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {mobileMenuOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Navegação mobile"
            initial={{opacity: 0, height: 0}}
            animate={{opacity: 1, height: 'auto'}}
            exit={{opacity: 0, height: 0}}
            transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
            className="md:hidden overflow-hidden border-t border-white/10 bg-[#252525]"
          >
            <div className="flex flex-col px-4 py-3 divide-y divide-white/10">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={`/${link.href}`}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="flex min-h-[44px] items-center text-sm font-medium text-white hover:text-white/75 transition-colors duration-200"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
