import { useState } from 'react';
import { Eye, EyeOff, Lock, LogIn, ShieldCheck, User } from 'lucide-react';
import { authenticate } from '../../data/auth';
import PageWatermark from '../../components/common/PageWatermark';
import NoelEffects from '../../components/common/NoelEffects';
import { SproutSvg } from '../../components/common/SproutEffect';

export default function LoginPage({ onSuccess }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await authenticate(username, password, remember);
      if (res.ok) {
        onSuccess(res.user);
      } else {
        setError(res.error);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-emerald-50 via-white to-orange-50 flex items-center justify-center p-4">
      <PageWatermark />
      <NoelEffects enabled />
      <div className="relative z-10 w-full max-w-md rounded-3xl border border-emerald-100 bg-white/95 backdrop-blur p-6 sm:p-8 shadow-xl space-y-6">
        {/* Thương hiệu Mầm Xanh Preschool */}
        <div className="text-center space-y-2">
          <div className="relative w-24 h-20 mx-auto flex items-center justify-center">
            <img
              src="/logo/logo.png"
              alt="Mầm Xanh Preschool"
              className="w-20 h-20 object-contain rounded-2xl border border-emerald-100 p-1.5 bg-white shadow-xs"
            />
            <SproutSvg className="w-10 h-10 -ml-3 self-end" />
          </div>
          <p className="text-xs font-extrabold uppercase tracking-wider text-orange-600">
            Cổng điều hành nội bộ
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-emerald-900">
            Mầm Xanh Preschool
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 italic">
            “Nơi ươm mầm nhân cách và tài năng.” · Lạc Đạo – Hưng Yên
          </p>
        </div>

        {/* Form đăng nhập */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label
              htmlFor="mx-login-user"
              className="block text-xs font-extrabold uppercase text-slate-600"
            >
              Tên đăng nhập
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="mx-login-user"
                type="text"
                autoComplete="username"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Nhập tên đăng nhập (VD: admin)"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="mx-login-pass"
              className="block text-xs font-extrabold uppercase text-slate-600"
            >
              Mật khẩu
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="mx-login-pass"
                type={showPwd ? 'text' : 'password'}
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Nhập mật khẩu nội bộ"
                className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
              />
              <button
                type="button"
                onClick={() => setShowPwd((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                aria-label={showPwd ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
              >
                {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs">
            <label className="inline-flex items-center gap-2 text-slate-600 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="rounded border-slate-300 text-emerald-700 focus:ring-emerald-600"
              />
              Ghi nhớ đăng nhập (7 ngày)
            </label>
          </div>

          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 text-white font-bold text-sm shadow-sm transition cursor-pointer"
          >
            <LogIn className="w-4 h-4" />
            {loading ? 'Đang kiểm tra...' : 'Đăng nhập hệ thống'}
          </button>
        </form>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          <span>Hệ thống học liệu & điều hành nội bộ Mầm Xanh Preschool</span>
        </div>
      </div>
    </div>
  );
}
