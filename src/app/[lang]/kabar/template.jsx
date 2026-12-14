'use client';

import { usePathname } from 'next/navigation';
import { stripLocale } from '../../../i18n/config';

export default function KabarTemplate({ children }) {
  const pathname = usePathname();
  const isListPage = stripLocale(pathname) === '/kabar';

  return (
    <div className={`kabar-page-transition${isListPage ? ' is-back' : ' is-enter'}`}>
      {children}
    </div>
  );
}
