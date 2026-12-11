// src/components/Reveal.jsx
// Обёртка, которая плавно «всплывает», когда блок появляется на экране при прокрутке.
// Использует IntersectionObserver: срабатывает один раз и перестаёт следить.
//
// <Reveal as="li" delay={120} from="left">...</Reveal>
import { useEffect, useRef, useState } from 'react';
import './Reveal.css';

export default function Reveal({
  as: Tag = 'div',
  delay = 0,
  from = 'bottom', // 'bottom' | 'left' | 'right' | 'zoom'
  className = '',
  style,
  children,
  ...rest
}) {
  const ref = useRef(null);
  // В старых браузерах без IntersectionObserver просто показываем блок сразу
  const [visible, setVisible] = useState(() => typeof IntersectionObserver === 'undefined');

  useEffect(() => {
    const node = ref.current;
    if (!node || visible) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [visible]);

  return (
    <Tag
      ref={ref}
      className={`reveal reveal--${from} ${visible ? 'is-visible' : ''} ${className}`}
      style={{ ...style, '--reveal-delay': `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
