import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  EyeOff,
  GripVertical,
  Layers,
  RotateCcw,
} from 'lucide-react';
import { CONCEPTS_META } from '../../data/conceptsCatalog';
import { LanguageSwitcher } from './LanguageSwitcher';
import styles from './DemoNavigatorBar.module.css';

interface Props {
  currentSlug: string;
  positionOverride?: 'top-right' | 'bottom-left';
}

interface DragCoords {
  x: number;
  y: number;
}

const STORAGE_KEY = 'demo_nav_bar_pos_v2';
const EDGE_MARGIN = 8;
const DRAG_THRESHOLD_PX = 5;

function clampCoords(x: number, y: number, width: number, height: number): DragCoords {
  const maxX = Math.max(EDGE_MARGIN, window.innerWidth - width - EDGE_MARGIN);
  const maxY = Math.max(EDGE_MARGIN, window.innerHeight - height - EDGE_MARGIN);
  return {
    x: Math.min(Math.max(EDGE_MARGIN, Math.round(x)), Math.round(maxX)),
    y: Math.min(Math.max(EDGE_MARGIN, Math.round(y)), Math.round(maxY)),
  };
}

export const DemoNavigatorBar: React.FC<Props> = ({ currentSlug }) => {
  const [collapsed, setCollapsed] = useState<boolean>(false);
  const [isDragging, setIsDragging] = useState(false);
  const [coords, setCoords] = useState<DragCoords | null>(() => {
    if (typeof window === 'undefined') return null;
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (!saved) return null;
      const parsed = JSON.parse(saved) as DragCoords;
      if (typeof parsed?.x === 'number' && typeof parsed?.y === 'number') {
        return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return null;
  });

  const barRef = useRef<HTMLElement | null>(null);
  const suppressNextClickRef = useRef(false);
  const dragSessionRef = useRef<{
    pointerId: number;
    startClientX: number;
    startClientY: number;
    originLeft: number;
    originTop: number;
    width: number;
    height: number;
    moved: boolean;
  } | null>(null);

  const idx = CONCEPTS_META.findIndex((c) => c.slug === currentSlug);
  const current = CONCEPTS_META[idx] ?? CONCEPTS_META[0];
  const prev = CONCEPTS_META[(idx - 1 + CONCEPTS_META.length) % CONCEPTS_META.length];
  const next = CONCEPTS_META[(idx + 1) % CONCEPTS_META.length];

  const reclampToViewport = useCallback(() => {
    setCoords((prevCoords) => {
      if (!prevCoords) return null;
      const rect = barRef.current?.getBoundingClientRect();
      const w = rect?.width ?? 280;
      const h = rect?.height ?? 38;
      return clampCoords(prevCoords.x, prevCoords.y, w, h);
    });
  }, []);

  useEffect(() => {
    reclampToViewport();
    window.addEventListener('resize', reclampToViewport);
    return () => window.removeEventListener('resize', reclampToViewport);
  }, [reclampToViewport, collapsed]);

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      const session = dragSessionRef.current;
      if (!session || e.pointerId !== session.pointerId) return;

      const dx = e.clientX - session.startClientX;
      const dy = e.clientY - session.startClientY;

      if (!session.moved && Math.hypot(dx, dy) < DRAG_THRESHOLD_PX) {
        return;
      }

      if (!session.moved) {
        session.moved = true;
        suppressNextClickRef.current = true;
        setIsDragging(true);
      }

      e.preventDefault();
      const nextPos = clampCoords(
        session.originLeft + dx,
        session.originTop + dy,
        session.width,
        session.height
      );
      setCoords(nextPos);
    };

    const endDrag = (e: PointerEvent) => {
      const session = dragSessionRef.current;
      if (!session || e.pointerId !== session.pointerId) return;

      const didMove = session.moved;
      dragSessionRef.current = null;

      if (didMove) {
        setIsDragging(false);
        const rect = barRef.current?.getBoundingClientRect();
        if (rect) {
          const finalPos = clampCoords(rect.left, rect.top, rect.width, rect.height);
          setCoords(finalPos);
          try {
            sessionStorage.setItem(STORAGE_KEY, JSON.stringify(finalPos));
          } catch {
            // ignore storage errors
          }
        }
        window.setTimeout(() => {
          suppressNextClickRef.current = false;
        }, 80);
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: false });
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', endDrag);
      window.removeEventListener('pointercancel', endDrag);
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const el = barRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    suppressNextClickRef.current = false;
    dragSessionRef.current = {
      pointerId: e.pointerId,
      startClientX: e.clientX,
      startClientY: e.clientY,
      originLeft: rect.left,
      originTop: rect.top,
      width: rect.width,
      height: rect.height,
      moved: false,
    };
  };

  const handleClickCapture = (e: React.MouseEvent<HTMLElement>) => {
    if (suppressNextClickRef.current) {
      e.preventDefault();
      e.stopPropagation();
      suppressNextClickRef.current = false;
    }
  };

  const resetPosition = () => {
    setCoords(null);
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const isDocked = coords === null;
  const posStyle: React.CSSProperties | undefined = coords
    ? { left: coords.x, top: coords.y, right: 'auto', bottom: 'auto' }
    : undefined;

  const pillClass = `${styles.floatingBar} ${isDocked ? styles.dockedPill : ''} ${
    isDragging ? styles.floatingBarDragging : ''
  }`;

  const pillContent = collapsed ? (
    <div
      ref={(node) => {
        barRef.current = node;
      }}
      className={pillClass}
      style={posStyle}
      onPointerDown={handlePointerDown}
      onClickCapture={handleClickCapture}
      onDragStart={(e) => e.preventDefault()}
    >
      <span
        className={styles.dragGrip}
        onDoubleClick={resetPosition}
        title="Giữ chuột để kéo di chuyển (Nhấp đúp để về vị trí gốc)"
        aria-hidden="true"
      >
        <GripVertical size={14} />
      </span>
      <Link to="/" className={styles.backLink} title="Quay lại trang lựa chọn Design Gallery">
        <ArrowLeft size={13} /> Gallery
      </Link>
      <LanguageSwitcher variant="dark" compact hideFlagOnMobile />
      <button
        type="button"
        className={styles.collapseBtn}
        onClick={() => setCollapsed(false)}
        title="Mở thanh chuyển đổi Concept"
      >
        <Layers size={14} />
      </button>
    </div>
  ) : (
    <nav
      ref={(node) => {
        barRef.current = node;
      }}
      className={pillClass}
      style={posStyle}
      aria-label="Điều hướng Design Gallery (Có thể kéo di chuyển)"
      onPointerDown={handlePointerDown}
      onClickCapture={handleClickCapture}
      onDragStart={(e) => e.preventDefault()}
    >
      <span
        className={styles.dragGrip}
        onDoubleClick={resetPosition}
        title="Giữ chuột để kéo thanh này đi bất kỳ đâu (Nhấp đúp để về vị trí mặc định)"
        aria-hidden="true"
      >
        <GripVertical size={14} />
      </span>
      <Link to="/" className={styles.backLink}>
        <ArrowLeft size={13} /> Gallery
      </Link>
      <span className={styles.badge} title="Giữ và kéo để di chuyển thanh điều hướng">
        #{current.number} · {current.name}
      </span>
      <div className={styles.stepNav}>
        <Link to={prev.route} className={styles.navBtn} title={`Mẫu trước: ${prev.name}`}>
          <ChevronLeft size={14} />
        </Link>
        <Link to={next.route} className={styles.navBtn} title={`Mẫu tiếp: ${next.name}`}>
          <ChevronRight size={14} />
        </Link>
      </div>
      <LanguageSwitcher variant="dark" compact hideFlagOnMobile />
      {!isDocked && (
        <button
          type="button"
          className={styles.collapseBtn}
          onClick={resetPosition}
          title="Gắn lại thanh lên đầu trang"
        >
          <RotateCcw size={13} />
        </button>
      )}
      <button
        type="button"
        className={styles.collapseBtn}
        onClick={() => setCollapsed(true)}
        title="Thu gọn thanh nổi để xem trọn giao diện"
      >
        <EyeOff size={13} />
      </button>
    </nav>
  );

  if (isDocked) {
    return <div className={styles.dockedStudioHost}>{pillContent}</div>;
  }

  return pillContent;
};
