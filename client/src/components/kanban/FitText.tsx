'use client';

import {
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';

interface FitTextProps {
  text: string;
  baseFontSize: string;
  minFontSize: string;
  className?: string;
  title?: string;
  allowWrap?: boolean;
  maxLines?: number;
  onWrapChange?: (wrapped: boolean) => void;
  /**
   * Phần tử hiển thị ngay sau text trên cùng một dòng (ví dụ badge số bản ghi).
   * Khi có `trailing`, text vẫn được canh theo bề rộng còn lại nên không bị thu nhỏ
   * quá mức, và badge luôn bám sát cuối text.
   */
  trailing?: ReactNode;
}

const MEASURE_SIZE = 100;
const SAFETY = 1.01;
const SHRINK_STEP = 0.94;
const SHRINK_FLOOR = 0.78;

export const FitText = ({
  text,
  baseFontSize,
  minFontSize,
  className = '',
  title,
  allowWrap = false,
  maxLines,
  onWrapChange,
  trailing,
}: FitTextProps) => {
  const wrapRef = useRef<HTMLSpanElement>(null);
  const measureRef = useRef<HTMLSpanElement>(null);
  const minRef = useRef<HTMLSpanElement>(null);
  const trailingRef = useRef<HTMLSpanElement>(null);
  const [avail, setAvail] = useState(0);
  const [ratio, setRatio] = useState(0);
  const [minPx, setMinPx] = useState(0);
  const [shrink, setShrink] = useState(1);

  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    const measure = measureRef.current;
    const minProbe = minRef.current;
    if (!wrap || !measure || !minProbe) return;

    let frame = 0;

    const update = (): void => {
      const trailingNode = trailingRef.current;
      const gapPx: number = parseFloat(window.getComputedStyle(wrap).columnGap);
      const reserve: number = trailingNode
        ? trailingNode.getBoundingClientRect().width + (Number.isNaN(gapPx) ? 0 : gapPx)
        : 0;
      setAvail(Math.max(0, wrap.clientWidth - reserve));
      setRatio(
        (measure.getBoundingClientRect().width / MEASURE_SIZE) * SAFETY,
      );
      setMinPx(parseFloat(window.getComputedStyle(minProbe).fontSize));
    };

    const schedule = (): void => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    update();

    const observer = new ResizeObserver(schedule);
    observer.observe(wrap);
    observer.observe(measure);
    if (trailingRef.current) observer.observe(trailingRef.current);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [text, minFontSize, trailing]);

  const needed: number = ratio > 0 ? avail / ratio : 0;
  const wrapped: boolean = allowWrap && needed > 0 && needed < minPx;
  const fontSize: string = wrapped
    ? maxLines
      ? `calc(${minFontSize} * ${shrink})`
      : minFontSize
    : needed > 0
      ? `max(${minFontSize}, min(${baseFontSize}, ${needed.toFixed(2)}px))`
      : baseFontSize;

  useEffect(() => {
    setShrink(1);
  }, [text, avail, minPx]);

  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    const inner = wrap?.firstElementChild;
    if (!wrap || !inner || !wrapped || !maxLines) return;
    const lineHeight = parseFloat(window.getComputedStyle(wrap).lineHeight);
    if (!lineHeight || lineHeight <= 0) return;
    const lines: number = inner.getBoundingClientRect().height / lineHeight;
    if (lines > maxLines + 0.1 && shrink > SHRINK_FLOOR) {
      setShrink((current: number) => Math.max(SHRINK_FLOOR, current * SHRINK_STEP));
    }
  }, [wrapped, maxLines, shrink, avail, text, minPx]);

  useEffect(() => {
    onWrapChange?.(wrapped);
  }, [wrapped, onWrapChange]);

  return (
    <span
      ref={wrapRef}
      className={`relative ${trailing ? 'flex min-w-0 items-center' : 'block min-w-0'} ${className}`}
      style={{ fontSize }}
      title={title}
    >
      <span
        className={
          wrapped
            ? `block ${maxLines ? 'break-all' : 'break-words'}`
            : 'block whitespace-nowrap'
        }
      >
        {text}
      </span>
      {trailing ? (
        <span ref={trailingRef} className="shrink-0">
          {trailing}
        </span>
      ) : null}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 h-0 w-0 overflow-hidden"
      >
        <span
          ref={measureRef}
          className="inline-block whitespace-nowrap"
          style={{ fontSize: `${MEASURE_SIZE}px` }}
        >
          {text}
        </span>
      </span>
      <span
        ref={minRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 h-0 w-0 overflow-hidden"
        style={{ fontSize: minFontSize }}
      />
    </span>
  );
};
