export interface LanguageOption {
  code: string;
  gtCode: string;
  label: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: 'EN', gtCode: 'en', label: 'English' },
  { code: 'HI', gtCode: 'hi', label: 'हिंदी (Hindi)' },
  { code: 'MR', gtCode: 'mr', label: 'मराठी (Marathi)' },
  { code: 'GU', gtCode: 'gu', label: 'ગુજરાતી (Gujarati)' },
  { code: 'TA', gtCode: 'ta', label: 'தமிழ் (Tamil)' },
  { code: 'TE', gtCode: 'te', label: 'తెలుగు (Telugu)' },
  { code: 'BN', gtCode: 'bn', label: 'বাংলা (Bengali)' },
  { code: 'KN', gtCode: 'kn', label: 'ಕನ್ನಡ (Kannada)' },
];

const STORAGE_KEY = 'feonkpay_lang';

function readGoogTransCookie(): string | null {
  if (typeof document === 'undefined') return null;
  const match = document.cookie.match(/(?:^|;\s*)googtrans=([^;]+)/);
  if (!match) return null;
  const val = decodeURIComponent(match[1]);
  const parts = val.split('/');
  return parts[parts.length - 1] || null;
}

export function getSavedLanguage(): string {
  if (typeof window === 'undefined') return 'EN';
  const cookieGt = readGoogTransCookie();
  if (cookieGt) {
    const found = LANGUAGES.find((l) => l.gtCode === cookieGt);
    if (found) return found.code;
  }
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored && LANGUAGES.some((l) => l.code === stored)) {
    return stored;
  }
  return 'EN';
}

function setGoogTransCookie(gtCode: string | null) {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;
  const host = window.location.hostname;
  const isIpOrLocal =
    host === 'localhost' ||
    host === '127.0.0.1' ||
    /^\d{1,3}(\.\d{1,3}){3}$/.test(host);

  if (!gtCode || gtCode === 'en') {
    document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
    if (!isIpOrLocal) {
      document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${host}`;
      document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=.${host}`;
    }
    return;
  }

  const value = `/en/${gtCode}`;
  document.cookie = `googtrans=${value}; path=/; SameSite=Lax`;
  if (!isIpOrLocal) {
    document.cookie = `googtrans=${value}; path=/; domain=${host}; SameSite=Lax`;
    document.cookie = `googtrans=${value}; path=/; domain=.${host}; SameSite=Lax`;
  }
}

export function applyLanguageAndReload(code: string) {
  const option = LANGUAGES.find((l) => l.code === code) ?? LANGUAGES[0];
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(STORAGE_KEY, option.code);
  }
  setGoogTransCookie(option.gtCode);
  if (typeof document !== 'undefined') {
    document.documentElement.lang = option.gtCode;
    document.documentElement.setAttribute('data-translating', 'true');
  }
  if (typeof window !== 'undefined') {
    window.location.reload();
  }
}
