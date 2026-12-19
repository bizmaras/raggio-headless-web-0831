'use client';

import { useEffect } from 'react';

export default function ScrollTopOnMount() {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  return null;
}
