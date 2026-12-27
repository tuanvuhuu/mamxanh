import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { NAV_MENU } from '../../data/menu';
import { useLang } from '../../data/i18n';
import PageWatermark from '../common/PageWatermark';
import NoelEffects from '../common/NoelEffects';
import SproutCornerBadge from '../common/SproutEffect';
import MusicPlayerPopover from '../common/MusicPlayerPopover';
import {
  getNoelPlayerState,
  playNoelTrack,
  setMusicTheme,
  startNoelMusic,
  stopNoelMusic,
  subscribeNoelTrack,
} from '../../utils/noelMusic';

function DynIcon({ name, className = 'w-4 h-4' }) {
  const Comp = Icons[name] || Icons.FileText;
  return <Comp className={className} />;
}

export default function AppLayout({ children, user, onLogout }) {
  const { pathname } = useLocation();
  const { lang, toggleLang, t } = useLang();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('mx-theme-v1');
      if (saved && ['noel', 'lunar', 'nature', 'off'].includes(saved)) return saved;
      return 'noel';
    } catch {
      return 'noel';
    }
  });
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const [musicOn, setMusicOn] = useState(() => {
    try {
      const saved = localStorage.getItem('mx-noel-music-v1');
      return saved === null ? true : saved === '1';
    } catch {
      return true;
    }
  });
  const [playerState, setPlayerState] = useState(() => getNoelPlayerState());
  const [musicMenuOpen, setMusicMenuOpen] = useState(false);
  const headerRef = useRef(null);
  const trackTitle = playerState.track?.title || '';

  useEffect(() => {
    setOpenMenu(null);
    setThemeMenuOpen(false);
    setMusicMenuOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setOpenMenu(null);
        setThemeMenuOpen(false);
        setMusicMenuOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setThemeMenuOpen(false);
        setMusicMenuOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('pointerdown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('pointerdown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('mx-theme-v1', theme);
    } catch {}
    setMusicTheme(theme);
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem('mx-noel-music-v1', musicOn ? '1' : '0');
    } catch {}
  }, [musicOn]);

  useEffect(() => {
    const unsub = subscribeNoelTrack((st) => setPlayerState(st));
    if (!musicOn) {
      stopNoelMusic();
      return () => {
        unsub();
        stopNoelMusic();
      };
    }

    // Tự phát mặc định; nếu trình duyệt chặn autoplay trước khi chạm, phát ngay ở lần chạm đầu tiên
    startNoelMusic();
    const unlock = () => {
      startNoelMusic();
    };
    window.addEventListener('pointerdown', unlock, { once: true });
    window.addEventListener('keydown', unlock, { once: true });

    return () => {
      unsub();
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
      stopNoelMusic();
    };
  }, [musicOn]);

  const toggleMusic = () => {
    if (musicOn) {
      stopNoelMusic();
      setMusicOn(false);
    } else {
      startNoelMusic();
      setMusicOn(true);
    }
  };

  const themeMeta =
    theme === 'noel'
      ? { label: 'Noel', Icon: Icons.Snowflake, cls: 'bg-emerald-50 border-emerald-200 text-emerald-700' }
      : theme === 'lunar'
      ? { label: 'Lunar', Icon: Icons.Flower2, cls: 'bg-rose-50 border-rose-200 text-rose-700' }
      : theme === 'nature'
      ? { label: 'Nature', Icon: Icons.Leaf, cls: 'bg-lime-50 border-lime-200 text-emerald-800' }
      : { label: 'Theme', Icon: Icons.Sparkles, cls: 'bg-white border-slate-200 text-slate-500' };
  const ThemeIcon = themeMeta.Icon;

  const isActiveGroup = (item) => {
    if (item.to === pathname) return true;
    if (item.sub) return item.sub.some((s) => s.to && s.to === pathname);
    return false;
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 relative">
      <PageWatermark />
      <NoelEffects theme={theme} musicOn={musicOn} trackTitle={trackTitle} />
      <SproutCornerBadge />
      <header
        ref={headerRef}
        className="no-print sticky top-0 z-40 w-full border-b border-emerald-100/80 bg-gradient-to-r from-emerald-50/70 via-white/75 to-orange-50/70 backdrop-blur-md shadow-xs"
      >
        <div className="mx-auto max-w-[1380px] px-3 sm:px-5 h-16 flex items-center justify-between gap-3">
          <Link to="/" className="flex items-center gap-2 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60 rounded-xl">
            <img
              src="/logo/logo.png"
              alt="Mầm Xanh Preschool"
              className="h-10 w-10 2xl:h-11 2xl:w-11 rounded-xl object-contain"
            />
            <div className="leading-tight">
              <span className="font-display text-base 2xl:text-lg font-extrabold text-slate-900 block whitespace-nowrap">
                Mầm Xanh
              </span>
              <span className="text-[11px] font-semibold text-emerald-700 hidden 2xl:block whitespace-nowrap">
                {t.brandSub}
              </span>
            </div>
          </Link>

          {/* Desktop Menu + Submenu */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 shrink-0" aria-label="Điều hướng chính">
            {NAV_MENU.map((item) => {
              const active = isActiveGroup(item);
              if (!item.sub) {
                return (
                  <Link
                    key={item.id}
                    to={item.to}
                    className={`inline-flex items-center gap-1.5 px-2.5 2xl:px-3.5 py-2 rounded-full text-[13px] 2xl:text-sm font-bold whitespace-nowrap shrink-0 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60 ${
                      active
                        ? 'bg-gradient-to-r from-emerald-50 to-teal-50 text-emerald-800 border border-emerald-200 shadow-xs'
                        : 'text-slate-700 hover:bg-emerald-50/50 hover:text-emerald-700 border border-transparent'
                    }`}
                  >
                    <DynIcon name={item.icon} className="w-4 h-4 shrink-0" />
                    {t.nav[item.id] || item.label}
                  </Link>
                );
              }

              const isOpen = openMenu === item.id;
              return (
                <div
                  key={item.id}
                  className="relative shrink-0"
                  onMouseEnter={() => {
                    setOpenMenu(item.id);
                    setThemeMenuOpen(false);
                    setMusicMenuOpen(false);
                  }}
                  onMouseLeave={() => setOpenMenu(null)}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setOpenMenu(isOpen ? null : item.id);
                      setThemeMenuOpen(false);
                      setMusicMenuOpen(false);
                    }}
                    className={`inline-flex items-center gap-1.5 px-2.5 2xl:px-3.5 py-2 rounded-full text-[13px] 2xl:text-sm font-bold whitespace-nowrap transition cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60 ${
                      active
                        ? 'bg-gradient-to-r from-emerald-50 to-teal-50 text-emerald-800 border border-emerald-200 shadow-xs'
                        : 'text-slate-700 hover:bg-emerald-50/50 hover:text-emerald-700 border border-transparent'
                    }`}
                  >
                    <DynIcon name={item.icon} className="w-4 h-4 shrink-0" />
                    {t.nav[item.id] || item.label}
                    <Icons.ChevronDown
                      className={`w-3.5 h-3.5 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>

                  {isOpen && (
                    <div
                      className={`mx-dropdown-in absolute top-full pt-2 z-50 max-w-[calc(100vw-2rem)] ${
                        item.wide ? 'right-0 w-[560px]' : 'left-0 w-[340px]'
                      }`}
                    >
                      <div className="rounded-3xl border border-emerald-100 bg-white/95 backdrop-blur p-3.5 shadow-xl">
                        <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-slate-100 px-2">
                          <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">
                            {t.nav[item.id] || item.label}
                          </span>
                          <Link
                            to={item.to}
                            onClick={() => setOpenMenu(null)}
                            className="text-xs font-bold px-2.5 py-1 rounded-full bg-orange-50 text-orange-600 hover:bg-orange-100 transition"
                          >
                            {t.viewAll}
                          </Link>
                        </div>
                        <div
                          className={`grid gap-1.5 max-h-[65vh] overflow-y-auto ${
                            item.wide ? 'grid-cols-2' : 'grid-cols-1'
                          }`}
                        >
                          {item.sub.map((s) => {
                            const content = (
                              <>
                                <span className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50 text-emerald-700 border border-emerald-100 flex items-center justify-center shrink-0">
                                  <DynIcon name={s.icon} className="w-4 h-4" />
                                </span>
                                <span className="min-w-0">
                                  <b className="block text-sm font-bold text-slate-900 truncate">
                                    {lang === 'en' ? s.labelEn || s.label : s.label}
                                  </b>
                                  <small className="block text-xs text-slate-500 truncate">
                                    {lang === 'en' ? s.descEn || s.desc : s.desc}
                                  </small>
                                </span>
                              </>
                            );
                            if (s.to) {
                              return (
                                <Link
                                  key={s.label}
                                  to={s.to}
                                  onClick={() => setOpenMenu(null)}
                                  className="flex items-center gap-3 p-2.5 rounded-2xl hover:bg-gradient-to-r hover:from-emerald-50/80 hover:to-orange-50/40 transition"
                                >
                                  {content}
                                </Link>
                              );
                            }
                            return (
                              <a
                                key={s.label}
                                href={s.href}
                                onClick={() => setOpenMenu(null)}
                                className="flex items-center gap-3 p-2.5 rounded-2xl hover:bg-gradient-to-r hover:from-emerald-50/80 hover:to-orange-50/40 transition"
                              >
                                {content}
                              </a>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Desktop Noel Toggle + User + Logout & Mobile Menu Toggle */}
          <div className="flex items-center gap-1.5 xl:gap-2 shrink-0">
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setMusicMenuOpen((v) => !v);
                  setThemeMenuOpen(false);
                  setOpenMenu(null);
                }}
                title="Mở danh sách nhạc Noel & không lời"
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full border text-xs font-bold whitespace-nowrap transition cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 ${
                  musicOn
                    ? 'bg-orange-50 border-orange-200 text-orange-700 hover:bg-orange-100'
                    : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'
                }`}
              >
                {musicOn ? (
                  <Icons.Volume2 className="w-3.5 h-3.5 shrink-0" />
                ) : (
                  <Icons.Music className="w-3.5 h-3.5 shrink-0" />
                )}
                <span className="hidden xl:inline">{t.music}</span>
                <Icons.ChevronDown className="w-3 h-3 opacity-70 shrink-0" />
              </button>

              <MusicPlayerPopover
                open={musicMenuOpen}
                onClose={() => setMusicMenuOpen(false)}
                playerState={playerState}
                musicOn={musicOn}
                onTogglePlay={toggleMusic}
                onSelectTrack={(idx) => {
                  if (!musicOn) setMusicOn(true);
                  if (idx !== -999) playNoelTrack(idx);
                }}
              />
            </div>

            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setThemeMenuOpen((v) => !v);
                  setMusicMenuOpen(false);
                  setOpenMenu(null);
                }}
                title="Chọn giao diện hiệu ứng (Noel, Lunar New Year, Nature)"
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full border text-xs font-bold whitespace-nowrap transition cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60 ${themeMeta.cls}`}
              >
                <ThemeIcon className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden xl:inline">{themeMeta.label}</span>
                <Icons.ChevronDown className="w-3 h-3 opacity-70 shrink-0" />
              </button>

              {themeMenuOpen && (
                <div className="mx-dropdown-in absolute right-0 top-full mt-2 z-50 w-52 rounded-3xl border border-emerald-100 bg-white/95 backdrop-blur p-2 shadow-xl space-y-1">
                  <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 px-2.5 py-1">
                    {lang === 'en' ? 'Background theme' : 'Chọn hiệu ứng nền'}
                  </div>
                  {[
                    { id: 'noel', label: 'Noel (Christmas)', Icon: Icons.Snowflake, color: 'text-sky-600' },
                    { id: 'lunar', label: 'Lunar New Year', Icon: Icons.Flower2, color: 'text-rose-600' },
                    { id: 'nature', label: 'Nature (Mầm Xanh)', Icon: Icons.Leaf, color: 'text-emerald-700' },
                    { id: 'off', label: t.themeOff, Icon: Icons.EyeOff, color: 'text-slate-500' },
                  ].map((opt) => {
                    const OptIcon = opt.Icon;
                    const active = theme === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setTheme(opt.id);
                          setThemeMenuOpen(false);
                        }}
                        className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-2xl text-xs font-bold transition cursor-pointer ${
                          active
                            ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                            : 'text-slate-700 hover:bg-slate-50 border border-transparent'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <OptIcon className={`w-4 h-4 ${opt.color}`} />
                          {opt.label}
                        </span>
                        {active && <Icons.Check className="w-3.5 h-3.5 text-emerald-700" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={toggleLang}
              title={lang === 'vi' ? 'Switch to English' : 'Chuyển sang Tiếng Việt'}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full border border-emerald-200 bg-white hover:bg-emerald-50 text-xs font-extrabold text-emerald-800 whitespace-nowrap transition cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60"
            >
              <Icons.Languages className="w-3.5 h-3.5 text-orange-600 shrink-0" />
              <span>{lang.toUpperCase()}</span>
            </button>

            {user && (
              <div className="hidden lg:flex items-center gap-2 pl-2 border-l border-slate-200">
                <div className="hidden 2xl:block text-right leading-tight max-w-[125px]">
                  <span className="block text-xs font-extrabold text-slate-800 truncate">
                    {user.name}
                  </span>
                  <span className="block text-[10px] font-semibold text-emerald-700 truncate">
                    {user.role}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onLogout}
                  title={t.signOut}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:border-orange-300 hover:text-orange-700 hover:bg-orange-50 whitespace-nowrap transition cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-300"
                >
                  <Icons.LogOut className="w-3.5 h-3.5 shrink-0" />
                  <span className="hidden xl:inline">{t.logout}</span>
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Mở menu"
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50"
            >
              {mobileOpen ? <Icons.X className="w-5 h-5" /> : <Icons.Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="mx-dropdown-in lg:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-2 max-h-[80vh] overflow-y-auto">
            {NAV_MENU.map((item) => (
              <div key={item.id} className="rounded-xl border border-slate-100 bg-slate-50/50 p-2">
                <Link
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 px-2 py-1.5 font-bold text-slate-900 text-sm"
                >
                  <DynIcon name={item.icon} className="w-4 h-4 text-emerald-700" />
                  {t.nav[item.id] || item.label}
                </Link>
                {item.sub && (
                  <div className="mt-1 grid grid-cols-1 sm:grid-cols-2 gap-1 pl-6">
                    {item.sub.map((s) =>
                      s.to ? (
                        <Link
                          key={s.label}
                          to={s.to}
                          onClick={() => setMobileOpen(false)}
                          className="text-xs font-semibold text-slate-600 hover:text-emerald-700 py-1.5"
                        >
                          • {lang === 'en' ? s.labelEn || s.label : s.label}
                        </Link>
                      ) : (
                        <a
                          key={s.label}
                          href={s.href}
                          onClick={() => setMobileOpen(false)}
                          className="text-xs font-semibold text-slate-600 hover:text-emerald-700 py-1.5"
                        >
                          • {lang === 'en' ? s.labelEn || s.label : s.label}
                        </a>
                      )
                    )}
                  </div>
                )}
              </div>
            ))}
            {user && (
              <div className="pt-2 border-t border-slate-200 flex items-center justify-between px-2">
                <div>
                  <b className="block text-xs text-slate-800">{user.name}</b>
                  <small className="text-[11px] text-emerald-700">{user.role}</small>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onLogout?.();
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-orange-50 text-orange-700 border border-orange-200 text-xs font-bold"
                >
                  <Icons.LogOut className="w-3.5 h-3.5" />
                  {t.signOut}
                </button>
              </div>
            )}
          </div>
        )}
      </header>

      <main
        key={pathname}
        className="mx-page-enter relative z-10 flex-1 mx-auto w-full max-w-[1380px] px-4 sm:px-6 py-6 sm:py-8 pb-16"
      >
        {children}
      </main>

      <footer className="no-print border-t border-slate-200 bg-slate-50/60 py-6 pb-20 sm:pb-6 mt-10">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>
            <b className="text-slate-700">Mầm Xanh Preschool</b> · Lạc Đạo – Hưng Yên · {t.slogan}
          </span>
          <span>{t.footerRight}</span>
        </div>
      </footer>
    </div>
  );
}
