import {MotionConfig} from 'motion/react';
import {useCallback, useEffect, useState} from 'react';
import {FaqAccordion} from './components/FaqAccordion';
import {FinalCta} from './components/FinalCta';
import {FloatingWhatsApp} from './components/FloatingWhatsApp';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {Hero} from './components/Hero';
import {LessonFlow} from './components/LessonFlow';
import {Modalities} from './components/Modalities';
import {PrivacyPolicy} from './components/PrivacyPolicy';
import {TargetAudience} from './components/TargetAudience';

type PageView = 'home' | 'privacy';

const PRIVACY_PATH = '/politica-de-privacidade';

function resolvePageFromLocation(): PageView {
  const normalizedPath = window.location.pathname.replace(/\/+$/, '');
  if (
    normalizedPath === PRIVACY_PATH ||
    window.location.hash === '#politica-de-privacidade'
  ) {
    return 'privacy';
  }
  return 'home';
}

export default function App() {
  const [page, setPage] = useState<PageView>(resolvePageFromLocation);

  useEffect(() => {
    const syncRoute = () => {
      setPage(resolvePageFromLocation());
    };

    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  useEffect(() => {
    document.title =
      page === 'privacy'
        ? 'Política de Privacidade — Personal Fight'
        : 'Personal Fight — Muay Thai Personal';
  }, [page]);

  const navigateToPrivacy = useCallback(() => {
    if (window.location.pathname !== PRIVACY_PATH) {
      window.history.pushState({}, '', PRIVACY_PATH);
    }
    setPage('privacy');
    window.scrollTo({top: 0, behavior: 'auto'});
  }, []);

  const navigateToHome = useCallback(
    (sectionHash?: string) => {
      const targetUrl = sectionHash ? `/${sectionHash}` : '/';
      if (window.location.pathname !== '/' || window.location.hash !== (sectionHash ?? '')) {
        window.history.pushState({}, '', targetUrl);
      }

      const wasPrivacy = page === 'privacy';
      setPage('home');

      if (sectionHash && sectionHash !== '#inicio') {
        const scrollToSection = () => {
          const id = sectionHash.replace(/^#/, '');
          const el = document.getElementById(id);
          if (el) {
            el.scrollIntoView({behavior: wasPrivacy ? 'auto' : 'smooth'});
          }
        };

        if (wasPrivacy) {
          window.requestAnimationFrame(() => {
            window.requestAnimationFrame(scrollToSection);
          });
        } else {
          scrollToSection();
        }
      } else {
        window.scrollTo({top: 0, behavior: wasPrivacy ? 'auto' : 'smooth'});
      }
    },
    [page]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-[#E5E5E3] text-[#252525]">
        <Header onNavigateHome={navigateToHome} />
        <main>
          {page === 'privacy' ? (
            <PrivacyPolicy onBackHome={() => navigateToHome()} />
          ) : (
            <>
              <Hero />
              <Modalities />
              <TargetAudience />
              <LessonFlow />
              <FaqAccordion />
              <FinalCta />
            </>
          )}
        </main>
        <Footer
          onNavigateHome={navigateToHome}
          onNavigatePrivacy={navigateToPrivacy}
        />
        <FloatingWhatsApp />
      </div>
    </MotionConfig>
  );
}
