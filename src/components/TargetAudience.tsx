import {ChevronLeft, ChevronRight} from 'lucide-react';
import {useReducedMotion} from 'motion/react';
import {useCallback, useEffect, useLayoutEffect, useRef, useState} from 'react';
import {AUDIENCE_CAROUSEL, AUDIENCE_POINTS} from '../data/content';
import {ResilientImage} from './ResilientImage';
import {Reveal} from './Reveal';

const DWELL_DURATION_MS = 2000;
const AUTO_ROTATE_DURATION_MS = 720;
const SNAP_DURATION_MS = 620;

interface SnapState {
  startAngle: number;
  targetAngle: number;
  startTime: number;
  duration: number;
  easing: 'inOut' | 'out';
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function wrapToPi(angle: number): number {
  const twoPi = Math.PI * 2;
  let a = angle % twoPi;
  if (a > Math.PI) a -= twoPi;
  if (a <= -Math.PI) a += twoPi;
  return a;
}

export function TargetAudience() {
  const total = AUDIENCE_CAROUSEL.length;
  const step = (Math.PI * 2) / total;
  const shouldReduceMotion = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState(0);
  const [stageWidth, setStageWidth] = useState(520);
  const [eagerIndices, setEagerIndices] = useState<Set<number>>(
    () => new Set([0, 1, total - 1])
  );

  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const isNearViewportRef = useRef(false);
  const preloadedUrlsRef = useRef<Set<string>>(new Set());

  const angleRef = useRef(0);
  const dwellElapsedRef = useRef(0);
  const activeIndexRef = useRef(0);
  const isHoveredRef = useRef(false);
  const isFocusedRef = useRef(false);
  const snapRef = useRef<SnapState | null>(null);

  const dragRef = useRef<{
    active: boolean;
    pointerId: number | null;
    startX: number;
    startAngle: number;
    didDrag: boolean;
    lastX: number;
    lastTime: number;
    velocityX: number;
  }>({
    active: false,
    pointerId: null,
    startX: 0,
    startAngle: 0,
    didDrag: false,
    lastX: 0,
    lastTime: 0,
    velocityX: 0,
  });

  // Measure container width responsively without clipping cards on mobile or desktop
  useLayoutEffect(() => {
    const node = stageRef.current;
    if (!node) return;

    const updateWidth = () => {
      if (node.clientWidth > 0) {
        setStageWidth(node.clientWidth);
      }
    };

    updateWidth();

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(updateWidth);
      observer.observe(node);
      return () => observer.disconnect();
    }

    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  const warmIndices = useCallback(
    (centerIdx: number) => {
      const candidates = [
        (centerIdx - 2 + total) % total,
        (centerIdx - 1 + total) % total,
        centerIdx,
        (centerIdx + 1) % total,
        (centerIdx + 2) % total,
      ];

      setEagerIndices((prev) => {
        let changed = false;
        const next = new Set(prev);
        for (const idx of candidates) {
          if (!next.has(idx)) {
            next.add(idx);
            changed = true;
          }
        }
        return changed ? next : prev;
      });

      for (const idx of candidates) {
        const url = AUDIENCE_CAROUSEL[idx]?.image;
        if (url && !preloadedUrlsRef.current.has(url)) {
          preloadedUrlsRef.current.add(url);
          const preloader = new Image();
          preloader.decoding = 'async';
          preloader.src = url;
        }
      }
    },
    [total]
  );

  useEffect(() => {
    const node = stageRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isNearViewportRef.current = entry.isIntersecting;
        if (entry.isIntersecting) {
          warmIndices(activeIndexRef.current);
        }
      },
      {rootMargin: '350px 0px'}
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [warmIndices]);

  useEffect(() => {
    if (isNearViewportRef.current) {
      warmIndices(activeIndex);
    }
  }, [activeIndex, warmIndices]);

  const isMobileStage = stageWidth < 460;
  const cardWidth = Math.round(
    isMobileStage
      ? Math.min(254, Math.max(176, stageWidth * 0.6))
      : Math.min(312, Math.max(220, stageWidth * 0.56))
  );
  const cardHeight = Math.round((cardWidth * 4) / 3);
  const maxSafeRadiusX =
    Math.max(40, stageWidth / 2 - cardWidth * 0.325 - 3) / 0.745;
  const radiusX = Math.min(stageWidth * 0.43, maxSafeRadiusX);
  const radiusY = cardHeight * (isMobileStage ? 0.14 : 0.12);
  const stageHeight = Math.round(cardHeight + radiusY * 2 + 20);

  const applyWheelTransforms = useCallback(
    (currentAngle: number) => {
      const visibilityCutoff = step * 1.5; // strictly at most 3 cards inside (-1.5*step, +1.5*step) for any total

      for (let i = 0; i < total; i += 1) {
        const el = cardRefs.current[i];
        if (!el) continue;

        const theta = wrapToPi(i * step - currentAngle);
        const absTheta = Math.abs(theta);

        if (absTheta >= visibilityCutoff) {
          el.style.opacity = '0';
          el.style.visibility = 'hidden';
          el.style.pointerEvents = 'none';
          el.style.zIndex = '0';
          el.tabIndex = -1;
          el.setAttribute('aria-hidden', 'true');
          continue;
        }

        // Map [-1.5*step, +1.5*step] onto [-90°, +90°] so ±step always lands at ±60° (scale 0.65, opacity 0.80)
        const normTheta = (theta / visibilityCutoff) * (Math.PI / 2);
        const absNormTheta = Math.abs(normTheta);
        const normStep = Math.PI / 3; // 60°
        const cosTheta = Math.cos(normTheta); // 1 at 0°, 0.5 at ±step, 0 at cutoff
        const sinTheta = Math.sin(normTheta);

        // Curve inward slightly as cards recede past ±step toward cutoff
        const x = radiusX * sinTheta * (0.72 + 0.28 * cosTheta);
        const y = radiusY * cosTheta;
        const z = (cosTheta - 0.5) * 220; // +110px front, 0px side, -110px rear

        // With perspective(1100px) + z: 1.00 front, 0.65 secondary
        const scale = 0.4 + 0.5 * cosTheta;
        const rotateY = -sinTheta * 20;

        let opacity: number;
        if (absNormTheta <= normStep) {
          opacity = 0.6 + 0.4 * cosTheta; // 1.00 at front, 0.80 at secondary
        } else {
          const fadeProgress =
            (absNormTheta - normStep) / (Math.PI / 2 - normStep);
          opacity = 0.8 * Math.pow(Math.max(0, 1 - fadeProgress), 1.4);
        }

        const brightness = 0.86 + 0.14 * cosTheta;
        const zIndex = Math.round(cosTheta * 100);

        el.style.visibility = 'visible';
        el.style.pointerEvents = 'auto';
        el.tabIndex = 0;
        el.removeAttribute('aria-hidden');
        el.style.transform = `perspective(1100px) translate3d(${x.toFixed(
          2
        )}px, ${y.toFixed(2)}px, ${z.toFixed(
          2
        )}px) rotateY(${rotateY.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.filter = `brightness(${brightness.toFixed(3)})`;
        el.style.zIndex = String(zIndex);
      }

      const rawIdx = Math.round(currentAngle / step);
      const normalizedIdx = ((rawIdx % total) + total) % total;
      if (normalizedIdx !== activeIndexRef.current) {
        activeIndexRef.current = normalizedIdx;
        setActiveIndex(normalizedIdx);
      }
    },
    [radiusX, radiusY, step, total]
  );

  // Sync transforms before paint whenever responsive dimensions change
  useLayoutEffect(() => {
    applyWheelTransforms(angleRef.current);
  }, [applyWheelTransforms]);

  // Dwell 2 seconds on each centered photo, then rotate clockwise smoothly to the next
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dtMs = Math.min(50, Math.max(0, now - lastTime));
      lastTime = now;

      if (snapRef.current) {
        const snap = snapRef.current;
        const elapsed = now - snap.startTime;
        const progress =
          snap.duration <= 0 ? 1 : Math.min(1, elapsed / snap.duration);
        const eased =
          snap.easing === 'inOut'
            ? easeInOutCubic(progress)
            : easeOutCubic(progress);
        angleRef.current =
          snap.startAngle + (snap.targetAngle - snap.startAngle) * eased;

        if (progress >= 1) {
          angleRef.current = snap.targetAngle;
          snapRef.current = null;
          dwellElapsedRef.current = 0;
        }
        applyWheelTransforms(angleRef.current);
      } else if (!dragRef.current.active) {
        const isPaused =
          Boolean(shouldReduceMotion) ||
          isHoveredRef.current ||
          isFocusedRef.current;

        if (!isPaused) {
          dwellElapsedRef.current += dtMs;

          if (dwellElapsedRef.current >= DWELL_DURATION_MS) {
            const currentSlot = Math.round(angleRef.current / step);
            dwellElapsedRef.current = 0;
            snapRef.current = {
              startAngle: angleRef.current,
              targetAngle: (currentSlot + 1) * step,
              startTime: now,
              duration: AUTO_ROTATE_DURATION_MS,
              easing: 'inOut',
            };
          }
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [applyWheelTransforms, shouldReduceMotion, step]);

  const rotateToIndex = useCallback(
    (targetIdx: number, directionHint?: 'next' | 'prev') => {
      warmIndices(targetIdx);
      const twoPi = Math.PI * 2;
      const current = angleRef.current;
      let targetAngle: number;

      if (directionHint === 'next') {
        const currentSlot = Math.round(current / step);
        targetAngle = (currentSlot + 1) * step;
      } else if (directionHint === 'prev') {
        const currentSlot = Math.round(current / step);
        targetAngle = (currentSlot - 1) * step;
      } else {
        let diff = (targetIdx * step - current) % twoPi;
        if (diff > Math.PI) diff -= twoPi;
        if (diff <= -Math.PI) diff += twoPi;
        targetAngle = current + diff;
      }

      dwellElapsedRef.current = 0;
      snapRef.current = {
        startAngle: current,
        targetAngle,
        startTime: performance.now(),
        duration: shouldReduceMotion ? 0 : SNAP_DURATION_MS,
        easing: 'out',
      };
    },
    [shouldReduceMotion, step, warmIndices]
  );

  const handleStep = useCallback(
    (direction: 'next' | 'prev') => {
      const delta = direction === 'next' ? 1 : -1;
      const nextIdx = (activeIndexRef.current + delta + total) % total;
      rotateToIndex(nextIdx, direction);
    },
    [rotateToIndex, total]
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (e.target instanceof Element && e.target.closest('[data-carousel-arrow]')) {
      return;
    }

    warmIndices(activeIndexRef.current);
    snapRef.current = null;
    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startAngle: angleRef.current,
      didDrag: false,
      lastX: e.clientX,
      lastTime: performance.now(),
      velocityX: 0,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId) return;

    const dx = e.clientX - drag.startX;
    if (!drag.didDrag && Math.abs(dx) >= 8) {
      drag.didDrag = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }

    if (drag.didDrag) {
      const now = performance.now();
      const dt = Math.max(1, now - drag.lastTime);
      drag.velocityX = (e.clientX - drag.lastX) / dt;
      drag.lastX = e.clientX;
      drag.lastTime = now;

      // Dragging left turns clockwise (+angle), dragging right turns counter-clockwise (-angle)
      const angleOffset = -(dx / Math.max(220, stageWidth)) * Math.PI * 1.15;
      angleRef.current = drag.startAngle + angleOffset;
      applyWheelTransforms(angleRef.current);
    }
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId) return;

    const wasDrag = drag.didDrag;
    const totalDx = e.clientX - drag.startX;
    const velocityX = drag.velocityX;

    drag.active = false;
    drag.pointerId = null;

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    if (wasDrag) {
      const baseSlot = Math.round(drag.startAngle / step);
      let targetSlot = Math.round(angleRef.current / step);

      if (Math.abs(velocityX) > 0.35 || Math.abs(totalDx) > 36) {
        if (totalDx < 0 && targetSlot <= baseSlot) {
          targetSlot = baseSlot + 1;
        } else if (totalDx > 0 && targetSlot >= baseSlot) {
          targetSlot = baseSlot - 1;
        }
      }

      dwellElapsedRef.current = 0;
      snapRef.current = {
        startAngle: angleRef.current,
        targetAngle: targetSlot * step,
        startTime: performance.now(),
        duration: shouldReduceMotion ? 0 : 420,
        easing: 'out',
      };

      // Reset didDrag slightly after click phase so card onClick won't trigger after a swipe
      window.setTimeout(() => {
        dragRef.current.didDrag = false;
      }, 60);
    } else {
      drag.didDrag = false;
    }
  };

  return (
    <section
      id="para-quem-e"
      className="border-b border-[#252525]/10 bg-[#E5E5E3] py-14 sm:py-20 lg:py-24"
    >
      <Reveal className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="font-display text-sm font-semibold uppercase tracking-[0.22em] text-[#A52A2A]">
              Para quem é
            </p>
            <h2 className="mt-3 font-heading text-[clamp(1.65rem,3.2vw,2.625rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-[#252525] [text-wrap:balance]">
              Você não precisa ser lutador para treinar Muay Thai.
            </h2>
            <p className="mt-4 max-w-lg text-sm font-normal leading-relaxed text-[#666666] sm:text-base">
              Cada pessoa tem um ponto de partida. O importante é ter um
              treinamento que respeite isso.
            </p>

            <div className="mt-7 sm:mt-8 divide-y divide-[#252525]/12 border-t border-[#252525]/12">
              {AUDIENCE_POINTS.map((point) => (
                <div
                  key={point.id}
                  className="flex items-start gap-4 sm:gap-5 py-5 sm:py-6"
                >
                  <span className="pt-1 font-mono text-xs font-semibold tracking-widest text-[#A52A2A] tabular-nums shrink-0">
                    {point.index}
                  </span>
                  <div>
                    <h3 className="font-heading text-lg sm:text-xl font-semibold tracking-[-0.015em] text-[#252525]">
                      {point.title}
                    </h3>
                    <p className="mt-2 text-sm font-normal leading-relaxed text-[#666666] sm:text-[15px]">
                      {point.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            className="lg:col-span-6"
            onMouseEnter={() => {
              isHoveredRef.current = true;
            }}
            onMouseLeave={() => {
              isHoveredRef.current = false;
            }}
            onFocusCapture={() => {
              isFocusedRef.current = true;
            }}
            onBlurCapture={() => {
              isFocusedRef.current = false;
            }}
          >
            <div
              role="region"
              aria-roledescription="carousel"
              aria-label="Galeria giratória 3D de treinos individuais"
              className="relative select-none"
            >
              <div
                ref={stageRef}
                style={{height: stageHeight}}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={finishDrag}
                onPointerCancel={finishDrag}
                className="relative w-full touch-pan-y cursor-grab active:cursor-grabbing"
              >
                {AUDIENCE_CAROUSEL.map((photo, idx) => {
                  const isFront = idx === activeIndex;
                  return (
                    <button
                      key={photo.id}
                      ref={(el) => {
                        cardRefs.current[idx] = el;
                      }}
                      type="button"
                      onClick={() => {
                        if (dragRef.current.didDrag) return;
                        if (!isFront) {
                          rotateToIndex(idx);
                        }
                      }}
                      aria-label={
                        isFront
                          ? photo.alt
                          : `Trazer foto para destaque: ${photo.alt}`
                      }
                      aria-current={isFront ? 'true' : undefined}
                      style={{
                        width: cardWidth,
                        height: cardHeight,
                        marginLeft: -cardWidth / 2,
                        marginTop: -cardHeight / 2,
                      }}
                      className={`absolute left-1/2 top-1/2 origin-center overflow-hidden rounded-md border border-[#252525]/10 bg-white will-change-transform focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A52A2A] ${
                        isFront
                          ? 'cursor-default shadow-[0_14px_30px_rgba(37,37,37,0.14)]'
                          : 'cursor-pointer shadow-[0_8px_18px_rgba(37,37,37,0.09)]'
                      }`}
                    >
                      <ResilientImage
                        src={photo.image}
                        alt={photo.alt}
                        width={photo.width}
                        height={photo.height}
                        loading={eagerIndices.has(idx) ? 'eager' : 'lazy'}
                        className={`pointer-events-none h-full w-full select-none object-cover ${
                          photo.imagePosition ?? 'object-center'
                        }`}
                      />
                    </button>
                  );
                })}

                <button
                  type="button"
                  data-carousel-arrow="true"
                  onClick={() => handleStep('prev')}
                  aria-label="Foto anterior"
                  className="absolute -left-1 top-1/2 z-[120] flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#252525]/12 bg-white/90 text-[#252525] shadow-sm backdrop-blur-xs transition-colors duration-200 hover:border-[#A52A2A] hover:text-[#A52A2A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A52A2A] sm:left-1 sm:h-10 sm:w-10"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  data-carousel-arrow="true"
                  onClick={() => handleStep('next')}
                  aria-label="Próxima foto"
                  className="absolute -right-1 top-1/2 z-[120] flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#252525]/12 bg-white/90 text-[#252525] shadow-sm backdrop-blur-xs transition-colors duration-200 hover:border-[#A52A2A] hover:text-[#A52A2A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A52A2A] sm:right-1 sm:h-10 sm:w-10"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-2 flex items-center justify-center">
                <div className="flex items-center">
                  {AUDIENCE_CAROUSEL.map((photo, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={photo.id}
                        type="button"
                        onClick={() => rotateToIndex(idx)}
                        aria-label={`Mostrar foto ${idx + 1} de ${total}`}
                        aria-current={isActive ? 'true' : undefined}
                        className="group/dot flex items-center px-1 py-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A52A2A]"
                      >
                        <span
                          className={`block h-1.5 rounded-full transition-all duration-200 ${
                            isActive
                              ? 'w-5 bg-[#A52A2A]'
                              : 'w-1.5 bg-[#252525]/25 group-hover/dot:bg-[#252525]/45'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
