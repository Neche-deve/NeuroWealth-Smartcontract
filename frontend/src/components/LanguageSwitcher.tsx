'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { AMOUNT_CARRY_KEY } from '@/components/ActionModal';
import { parseLocaleAmount } from '@/lib/useAmountInput';

export function LanguageSwitcher() {
  const t = useTranslations('Index');
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const nextLocale = e.target.value;

    // Before navigating, snapshot the current amount input so ActionModal can
    // restore it after the page reloads into the new locale.
    try {
      const input = document.querySelector<HTMLInputElement>(
        '[data-testid="amount-input"]',
      );
      if (input && input.value.trim() !== '') {
        const canonical = parseLocaleAmount(input.value, locale);
        if (canonical !== null && canonical > 0) {
          sessionStorage.setItem(AMOUNT_CARRY_KEY, String(canonical));
        }
      }
    } catch {
      // sessionStorage may be unavailable; swallow and continue.
    }

    const currentPathname = pathname.replace(`/${locale}`, '');
    router.replace(`/${nextLocale}${currentPathname}`);
  };

  return (
    <div className="flex items-center gap-2">
      <label htmlFor="language-select" className="sr-only">
        {t('language')}
      </label>
      <select
        id="language-select"
        value={locale}
        onChange={handleLanguageChange}
        className="bg-transparent text-sm border-none focus:ring-0 dark:text-white"
      >
        <option value="en">English</option>
        <option value="es">Español</option>
        <option value="fr">Français</option>
        <option value="pt">Português</option>
        <option value="zh">中文</option>
        <option value="ja">日本語</option>
      </select>
    </div>
  );
}
