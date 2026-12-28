'use client';

import { useEffect, useState } from 'react';

import { EMAIL } from '@/data/site';

export function CopyEmail() {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');

  useEffect(() => {
    if (status === 'idle') return undefined;
    const timer = setTimeout(() => setStatus('idle'), 2500);
    return () => clearTimeout(timer);
  }, [status]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
  };

  return (
    <button type="button" className="button button-quiet" onClick={copy}>
      <span aria-live="polite">
        {status === 'idle' && 'Скопировать почту'}
        {status === 'copied' && 'Почта скопирована'}
        {status === 'failed' && 'Не вышло, адрес ниже'}
      </span>
    </button>
  );
}
