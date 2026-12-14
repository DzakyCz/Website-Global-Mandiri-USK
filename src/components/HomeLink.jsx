'use client';

import Link from 'next/link';
import { useLanguage } from '../i18n/LanguageProvider';

export default function HomeLink({ children, ...props }) {
  const { href } = useLanguage();
  const homePath = href('/');

  return (
    <Link
      href={`${homePath === '/' ? '' : homePath}/#home`}
      onClick={() => {
        if (window.location.pathname.replace(/\/$/, '') === homePath.replace(/\/$/, '')) {
          document.getElementById('home')?.scrollIntoView({ behavior: 'instant' });
        }
      }}
      {...props}
    >
      {children}
    </Link>
  );
}
