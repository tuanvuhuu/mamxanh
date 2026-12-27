import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LangProvider } from './data/i18n';
import AppLayout from './components/layout/AppLayout';
import LoginPage from './features/auth/LoginPage';
import { clearSession, getStoredSession } from './data/auth';
import { installClientProtection } from './utils/security';
import HomePage from './features/home/HomePage';
import VanHoaQuyTrinhPage from './features/van-hoa/VanHoaQuyTrinhPage';
import Kpi2027Page from './features/van-hoa/Kpi2027Page';
import KeHoachNamPage from './features/chuyen-mon/KeHoachNamPage';
import KeHoachTuanPage from './features/chuyen-mon/KeHoachTuanPage';
import GiaoAnPage from './features/chuyen-mon/GiaoAnPage';
import LichTiengAnhPage from './features/chuyen-mon/LichTiengAnhPage';
import KeHoachHoatDongPage from './features/chuyen-mon/KeHoachHoatDongPage';
import QuanLyHubPage from './features/quan-ly/QuanLyHubPage';
import BangLuongPage from './features/quan-ly/BangLuongPage';
import HocPhiPage from './features/quan-ly/HocPhiPage';
import HoaVonPage from './features/quan-ly/HoaVonPage';
import KhoCongCuPage from './features/kho-cong-cu/KhoCongCuPage';
import LegacyToolPage from './features/common/LegacyToolPage';

export default function App() {
  const [user, setUser] = useState(() => getStoredSession());
  const [devtoolsOpen, setDevtoolsOpen] = useState(false);

  useEffect(() => {
    return installClientProtection(setDevtoolsOpen);
  }, []);

  const handleLogout = () => {
    clearSession();
    setUser(null);
  };

  if (devtoolsOpen) {
    return (
      <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center p-6 text-center">
        <div className="max-w-md space-y-3 rounded-2xl border border-slate-700 bg-slate-800 p-6">
          <h2 className="font-display text-xl font-extrabold text-orange-400">
            Chế độ bảo vệ nội dung
          </h2>
          <p className="text-sm text-slate-300">
            Phát hiện công cụ kiểm tra trình duyệt (DevTools / F12) đang mở. Vui lòng đóng cửa sổ kiểm tra để tiếp tục sử dụng hệ thống Mầm Xanh Preschool.
          </p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <LangProvider>
        <LoginPage onSuccess={setUser} />
      </LangProvider>
    );
  }

  return (
    <LangProvider>
      <BrowserRouter>
        <AppLayout user={user} onLogout={handleLogout}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/van-hoa-quy-trinh" element={<VanHoaQuyTrinhPage />} />
            <Route path="/kpi-2027" element={<Kpi2027Page />} />
            <Route path="/ke-hoach-nam" element={<KeHoachNamPage />} />
            <Route path="/ke-hoach-tuan" element={<KeHoachTuanPage />} />
            <Route path="/giao-an" element={<GiaoAnPage />} />
            <Route path="/lich-tieng-anh" element={<LichTiengAnhPage />} />
            <Route path="/ke-hoach-hoat-dong" element={<KeHoachHoatDongPage />} />
            <Route path="/quan-ly" element={<QuanLyHubPage />} />
            <Route path="/bang-luong" element={<BangLuongPage />} />
            <Route path="/hoc-phi" element={<HocPhiPage />} />
            <Route path="/hoa-von" element={<HoaVonPage />} />
            <Route path="/kho-cong-cu" element={<KhoCongCuPage />} />
            <Route path="/cong-cu/:slug" element={<LegacyToolPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </AppLayout>
      </BrowserRouter>
    </LangProvider>
  );
}
