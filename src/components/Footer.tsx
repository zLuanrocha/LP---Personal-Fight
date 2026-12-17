interface FooterProps {
  onNavigateHome?: (sectionHash?: string) => void;
  onNavigatePrivacy?: () => void;
}

const FOOTER_SECTION_LINKS = [
  {href: '#inicio', label: 'Início'},
  {href: '#modalidades', label: 'Modalidades'},
  {href: '#para-quem-e', label: 'Para quem é'},
  {href: '#na-pratica', label: 'Na prática'},
  {href: '#duvidas', label: 'Dúvidas'},
] as const;

export function Footer({onNavigateHome, onNavigatePrivacy}: FooterProps) {
  const handleSectionClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (onNavigateHome) {
      e.preventDefault();
      onNavigateHome(href);
    }
  };

  const handlePrivacyClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onNavigatePrivacy) {
      e.preventDefault();
      onNavigatePrivacy();
    }
  };

  return (
    <footer className="border-t border-white/10 bg-[#252525] pt-10 pb-24 sm:py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
        <div>
          <span className="font-heading text-sm font-semibold uppercase tracking-[0.1em] text-[#E5E5E3]">
            LUAN ROCHA | PERSONAL FIGHT
          </span>
          <p className="mt-1 text-xs font-normal text-[#B5B5B2]">
            Muay Thai Personal · Centro de treinamento ou a domicílio
          </p>
        </div>

        <nav
          aria-label="Links do rodapé"
          className="flex flex-wrap items-center gap-x-5 gap-y-3 text-xs font-medium text-[#C8C8C5]"
        >
          {FOOTER_SECTION_LINKS.map((link) => (
            <a
              key={link.href}
              href={`/${link.href}`}
              onClick={(e) => handleSectionClick(e, link.href)}
              className="hover:text-white transition-colors duration-200 whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
          <a
            href="/politica-de-privacidade"
            onClick={handlePrivacyClick}
            className="hover:text-white transition-colors duration-200 whitespace-nowrap"
          >
            Política de Privacidade
          </a>
        </nav>

        <p className="text-xs text-[#A3A3A0]">
          © {new Date().getFullYear()} Luan Rocha · Personal Fight. Todos os
          direitos reservados.
        </p>
      </div>
    </footer>
  );
}
