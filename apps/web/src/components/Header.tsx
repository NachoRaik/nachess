import { LOCALES } from '@nachess/core';
import { useI18n } from '../i18n/I18nContext';
import { href } from '../router';

const NAV = [
  { path: '/', key: 'nav.openings' },
  { path: '/explore', key: 'nav.explore' },
  { path: '/train', key: 'nav.train' },
] as const;

export function Header({ path }: { path: string }) {
  const { t, locale, setLocale } = useI18n();
  const isActive = (p: string) => (p === '/' ? path === '/' || path.startsWith('/opening') : path.startsWith(p));

  return (
    <header className="header">
      <a className="brand" href={href('/')}>
        <span className="brand-icon">♞</span>
        <span>{t('app.title')}</span>
      </a>
      <nav className="nav">
        {NAV.map((item) => (
          <a key={item.path} href={href(item.path)} className={isActive(item.path) ? 'active' : ''}>
            {t(item.key)}
          </a>
        ))}
      </nav>
      <div className="lang" role="group" aria-label={t('lang.label')}>
        {LOCALES.map((l) => (
          <button key={l} type="button" className={l === locale ? 'active' : ''} onClick={() => setLocale(l)}>
            {l.toUpperCase()}
          </button>
        ))}
      </div>
    </header>
  );
}
