import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import HomePage from './features/home/HomePage';
import VanHoaQuyTrinhPage from './features/van-hoa/VanHoaQuyTrinhPage';
import KeHoachNamPage from './features/chuyen-mon/KeHoachNamPage';
import KeHoachTuanPage from './features/chuyen-mon/KeHoachTuanPage';
import GiaoAnPage from './features/chuyen-mon/GiaoAnPage';
import QuanLyHubPage from './features/quan-ly/QuanLyHubPage';
import BangLuongPage from './features/quan-ly/BangLuongPage';
import HocPhiPage from './features/quan-ly/HocPhiPage';
import HoaVonPage from './features/quan-ly/HoaVonPage';
import KhoCongCuPage from './features/kho-cong-cu/KhoCongCuPage';

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/van-hoa-quy-trinh" element={<VanHoaQuyTrinhPage />} />
          <Route path="/ke-hoach-nam" element={<KeHoachNamPage />} />
          <Route path="/ke-hoach-tuan" element={<KeHoachTuanPage />} />
          <Route path="/giao-an" element={<GiaoAnPage />} />
          <Route path="/quan-ly" element={<QuanLyHubPage />} />
          <Route path="/bang-luong" element={<BangLuongPage />} />
          <Route path="/hoc-phi" element={<HocPhiPage />} />
          <Route path="/hoa-von" element={<HoaVonPage />} />
          <Route path="/kho-cong-cu" element={<KhoCongCuPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </AppLayout>
    </BrowserRouter>
  );
}
