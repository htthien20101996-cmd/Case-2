/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronRight, 
  ChevronLeft, 
  ShieldCheck, 
  Smartphone, 
  User, 
  CheckCircle2, 
  AlertCircle, 
  Loader2, 
  ArrowRight,
  Stamp,
  LogOut,
  X
} from 'lucide-react';
import { FlowStep, AuthType, ShareholderInfo, ValidationStatus } from './types';
import { mockApi } from './services/api';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function App() {
  const [step, setStep] = useState<FlowStep>(FlowStep.WELCOME);
  const [authType, setAuthType] = useState<AuthType>(null);
  const [info, setInfo] = useState<ShareholderInfo>({});
  const [validation, setValidation] = useState<ValidationStatus | null>(null);
  const [loading, setLoading] = useState(false);
  const [otpValue, setOtpValue] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [voucherTab, setVoucherTab] = useState('Tất cả');
  const [selectedVoucher, setSelectedVoucher] = useState<any>(null);
  const [selectedNews, setSelectedNews] = useState<any>(null);
  const [agreed, setAgreed] = useState(false);

  const newsData = [
    { 
      id: 1,
      title: 'Chi tiết kế hoạch chi trả cổ tức bằng cổ phiếu tỷ lệ 15%', 
      date: 'Hôm nay, 09:30', 
      tag: 'Cổ tức',
      img: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&q=80&w=800',
      content: 'Hội đồng quản trị VNDIRECT trình cổ đông phương án phát hành thêm cổ phiếu từ nguồn vốn chủ sở hữu nhằm tăng vốn điều lệ và chi trả cổ tức năm 2025. Theo đó, tỷ lệ thực hiện quyền là 15%, tương ứng cổ đông sở hữu 100 cổ phiếu sẽ nhận được 15 cổ phiếu mới. Thời gian thực hiện dự kiến trong quý II và quý III/2026 sau khi có chấp thuận của cơ quan quản lý.'
    },
    { 
      id: 2,
      title: 'VNDIRECT đặt mục tiêu lợi nhuận 2.500 tỷ đồng trong năm 2026', 
      date: '25/04/2026', 
      tag: 'Mục tiêu',
      img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
      content: 'Trong năm 2026, VNDIRECT hướng tới mục tiêu duy trì vị thế dẫn đầu trong mảng môi giới và tư vấn đầu tư. Kế hoạch kinh doanh dự kiến đạt 2.500 tỷ đồng lợi nhuận trước thuế, tăng trưởng 12% so với cùng kỳ. Đặc biệt, công ty sẽ tập trung mạnh mẽ vào chuyển đổi số và nâng cao trải nghiệm khách hàng thông qua hệ sinh thái VNDGO.'
    },
    { 
      id: 3,
      title: 'Mở rộng hệ sinh thái dịch vụ tài chính đa kênh', 
      date: '24/04/2026', 
      tag: 'Chiến lược',
      img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
      content: 'Chiến lược phát triển giai đoạn 2026 - 2030 tập trung vào việc kiến tạo hệ sinh thái đầu tư đa kênh. Kết hợp giữa đầu tư chứng khoán truyền thống và các sản phẩm tài chính hiện đại như bảo hiểm sức khỏe (PTI), dinh dưỡng (Anvie Life) giúp mang lại sự an tâm và thịnh vượng bền vững cho khách hàng.'
    }
  ];

  const NewsDetail = () => (
    <motion.div 
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      className="min-h-screen bg-white font-sans flex flex-col"
    >
      <div className="bg-white border-b border-gray-100 p-4 sticky top-0 z-50 flex items-center gap-4">
        <button 
          onClick={() => setStep(FlowStep.LANDING_PAGE)}
          className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200"
        >
          <ChevronLeft className="w-5 h-5 text-vnd-black" />
        </button>
        <h3 className="font-bold text-lg text-vnd-black">Chi tiết tin tức</h3>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="w-full h-64 md:h-96 relative">
          <img src={selectedNews?.img} className="w-full h-full object-cover" alt={selectedNews?.title} />
          <div className="absolute top-6 left-6 bg-vnd-orange text-white px-3 py-1 rounded-full text-xs font-bold uppercase">
            {selectedNews?.tag}
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-6 py-8">
          <p className="text-vnd-orange text-sm font-bold mb-2 uppercase tracking-widest">{selectedNews?.date}</p>
          <h1 className="text-3xl md:text-4xl font-extrabold text-vnd-black mb-8 leading-tight italic">
            {selectedNews?.title}
          </h1>

          <div className="prose prose-orange max-w-none">
            <p className="text-lg text-vnd-black font-semibold mb-6 leading-relaxed bg-orange-50/50 p-6 rounded-3xl border border-orange-100 shadow-sm">
              {selectedNews?.content?.slice(0, 150)}...
            </p>
            <p className="text-vnd-gray leading-relaxed text-lg mb-6">
              {selectedNews?.content}
            </p>
            <p className="text-vnd-gray leading-relaxed text-lg">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. 
            </p>
          </div>

          <div className="mt-12 pt-12 border-t border-gray-100 italic font-medium text-vnd-gray">
            Cảm ơn Quý cổ đông đã luôn tin tưởng và đồng hành cùng VNDIRECT.
          </div>
        </div>
      </div>

      <footer className="bg-vnd-black p-8 text-center">
        <button 
          onClick={() => setStep(FlowStep.LANDING_PAGE)}
          className="vnd-button-primary bg-vnd-orange px-8 py-3 rounded-xl font-bold"
        >
          Quay lại Landing Page
        </button>
      </footer>
    </motion.div>
  );

  // Transitions
  const variants = {
    enter: { opacity: 0, x: 20 },
    center: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 },
  };

  const handleStart = () => setStep(FlowStep.SELECTION);

  const handleSelectAuth = (type: AuthType) => {
    setAuthType(type);
    setStep(type === 'existing' ? FlowStep.AUTH_CCCD : FlowStep.AUTH_INFO);
  };

  const handleCCCDSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!info.cccd) return;
    
    setLoading(true);
    const exists = await mockApi.checkCCCD(info.cccd);
    if (exists) {
      // Mock finding shareholder info
      setInfo(prev => ({
        ...prev,
        fullName: 'NGUYỄN VĂN A',
        birthDate: '01/01/1990'
      }));
      setLoading(false);
      setStep(FlowStep.CONSENT);
    } else {
      setLoading(false);
      setErrorMessage('Số CCCD không tồn tại trên hệ thống USERID.');
      setStep(FlowStep.ERROR);
    }
  };

  const handleInfoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!info.fullName || !info.phone || !info.email) return;
    handleValidation();
  };

  const handleValidation = async () => {
    setLoading(true);
    setStep(FlowStep.VALIDATING);
    const result = await mockApi.validateConditions(info);
    setValidation(result);
    setLoading(false);
    setStep(FlowStep.VALIDATION_RESULT);
  };

  const handleConsent = () => {
    setStep(FlowStep.CONSENT);
  };

  const handleConfirmAndGetOTP = async () => {
    if (!agreed || loading) return;
    setLoading(true);
    try {
      await mockApi.requestOTP(info.phone || '0912345678');
      setStep(FlowStep.OTP);
    } catch (error) {
      console.error(error);
      setErrorMessage('Không thể gửi mã OTP. Vui lòng thử lại.');
      setStep(FlowStep.ERROR);
    } finally {
      setLoading(false);
    }
  };

  const handleOTPVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    try {
      const success = await mockApi.verifyOTP(otpValue);
      if (success) {
        await mockApi.syncSystems();
        setStep(FlowStep.LANDING_PAGE);
      } else {
        alert('Mã OTP không đúng. Vui lòng nhập 123456 để thử nghiệm.');
      }
    } catch (error) {
      console.error(error);
      setErrorMessage('Xác thực OTP thất bại.');
      setStep(FlowStep.ERROR);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    setStep(FlowStep.WELCOME);
    setAuthType(null);
    setInfo({});
    setValidation(null);
  };

  // Sub-component for Landing Page
  const LandingPage = () => (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-gray-50 flex flex-col w-full font-sans"
    >
      {/* 1: Hero Banner - High Impact */}
      <div className="w-full h-[350px] md:h-[450px] bg-vnd-black relative overflow-hidden flex items-center justify-center">
        {/* Logout Button Floating */}
        <button 
          onClick={handleLogout}
          className="absolute top-6 right-6 z-20 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all"
        >
          <LogOut className="w-4 h-4" /> Thoát
        </button>
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover opacity-40 scale-110 blur-[2px]" 
            alt="AGM Background" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-vnd-black via-vnd-black/40 to-transparent"></div>
        </div>

        <div className="relative z-10 text-center px-6 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-block px-4 py-1 rounded-full bg-vnd-orange/20 border border-vnd-orange/30 text-vnd-orange text-xs font-bold tracking-widest uppercase mb-6 backdrop-blur-sm">
              Đại hội Đồng cổ đông Thường niên 2026
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight tracking-tighter italic">
              VNDIRECT <span className="text-vnd-orange">AGM 2026</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 font-medium max-w-2xl mx-auto leading-relaxed">
              Kiến tạo hệ sinh thái đầu tư đa kênh, đồng hành cùng Quý cổ đông chinh phục <span className="text-white border-b-2 border-vnd-orange">Tự do tài chính</span>.
            </p>
            
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <button className="bg-vnd-orange hover:bg-vnd-orange-dark text-white px-8 py-4 rounded-xl font-bold shadow-xl shadow-vnd-orange/20 transition-all flex items-center gap-2 group">
                Xem Tài liệu Đại hội <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <div className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-6 py-4 rounded-xl font-bold flex items-center gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                Trực tuyến: 08:30 - 26/04/2026
              </div>
            </div>
          </motion.div>
        </div>

        {/* Floating Stock Ticker effect */}
        <div className="absolute bottom-0 left-0 right-0 h-12 bg-white/5 backdrop-blur-md border-t border-white/10 flex items-center overflow-hidden">
          <div className="flex animate-infinite-scroll whitespace-nowrap gap-12 text-sm font-bold">
            {['VND 18,450 (+2.5%)', 'VN-INDEX 1,284.5 (+12.4)', 'HCM 22,100 (-0.5%)', 'SSI 34,200 (+1.2%)', 'VCB 92,000 (0.0%)', 'HPG 28,500 (+3.1%)'].map((item, i) => (
              <span key={i} className={item.includes('+') ? 'text-green-400' : item.includes('-') ? 'text-red-400' : 'text-gray-300'}>
                {item}
              </span>
            ))}
            {/* Duplicate for seamless loop */}
            {['VND 18,450 (+2.5%)', 'VN-INDEX 1,284.5 (+12.4)', 'HCM 22,100 (-0.5%)', 'SSI 34,200 (+1.2%)', 'VCB 92,000 (0.0%)', 'HPG 28,500 (+3.1%)'].map((item, i) => (
              <span key={i} className={item.includes('+') ? 'text-green-400' : item.includes('-') ? 'text-red-400' : 'text-gray-300'}>
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto w-full px-6 py-12 space-y-16">
        {/* Profile Card Overlay */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          <div className="md:col-span-1">
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 sticky top-12">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 bg-gradient-to-br from-vnd-orange to-orange-600 rounded-2xl flex items-center justify-center text-white shadow-lg shrink-0">
                  <User className="w-8 h-8" />
                </div>
                <div>
                  <p className="text-vnd-gray text-[10px] font-extrabold uppercase tracking-widest">Cổ đông xác thực</p>
                  <h2 className="text-xl font-bold text-vnd-black line-clamp-1">{info.fullName || 'QUÝ CỔ ĐÔNG'}</h2>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-gray-50 text-sm">
                  <span className="text-vnd-gray">Trạng thái</span>
                  <span className="text-green-600 font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" /> Đã kết nối
                  </span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-50 text-sm">
                  <span className="text-vnd-gray">Mã định danh</span>
                  <span className="font-mono text-vnd-black font-bold">VND-***{info.cccd?.slice(-4)}</span>
                </div>
                <div className="flex justify-between items-center py-3 text-sm">
                  <span className="text-vnd-gray">Hạng cổ đông</span>
                  <span className="text-vnd-orange font-bold italic">PRO-INVESTOR</span>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-gray-100">
                <p className="text-xs text-vnd-gray leading-relaxed mb-4">
                  Quý khách đã hoàn tất các bước xác thực. Vui lòng sử dụng các đặc quyền dành riêng cho cổ đông dưới đây.
                </p>
                <div className="w-full bg-orange-50 p-4 rounded-2xl flex flex-col items-center">
                  <Stamp className="w-10 h-10 text-vnd-orange mb-2" />
                  <p className="text-[10px] font-bold text-vnd-black">TÀI KHOẢN ĐÃ ĐỒNG BỘ</p>
                  <p className="text-[9px] text-vnd-gray mt-1 uppercase">DID • DAccount • Homefood</p>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-2 space-y-12">
            {/* 2: Voucher Section - High Visual Appeal */}
            <section>
              <div className="flex items-end justify-between mb-8">
                <div>
                  <h3 className="text-2xl font-black text-vnd-black tracking-tight uppercase">Đặc quyền Cổ đông</h3>
                  <div className="h-1.5 w-16 bg-vnd-orange mt-2 rounded-full"></div>
                </div>
                <p className="text-vnd-orange text-sm font-bold cursor-pointer hover:underline">Xem tất cả đặc quyền</p>
              </div>
              
              <div className="flex gap-2 mb-8 bg-gray-100 p-1.5 rounded-2xl w-fit">
                {['Tất cả', 'VNDGO', 'PTI Care', 'Anvie Life'].map(tab => (
                  <button
                    key={tab}
                    onClick={() => setVoucherTab(tab)}
                    className={cn(
                      "px-6 py-2.5 rounded-xl text-sm font-bold transition-all",
                      voucherTab === tab 
                        ? "bg-white text-vnd-orange shadow-md scale-105" 
                        : "text-vnd-gray hover:bg-gray-200"
                    )}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { 
                    id: 1, 
                    title: 'Gói VNDGO Premium', 
                    disc: 'Giảm 50% phí thường niên VIP', 
                    type: 'VNDGO', 
                    img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800' 
                  },
                  { 
                    id: 2, 
                    title: 'Bảo hiểm An tâm Sức khỏe', 
                    disc: 'Tặng Voucher 1.000.000đ khi đăng ký', 
                    type: 'PTI Care', 
                    img: 'https://images.unsplash.com/photo-1576091160550-217359f4ecf8?auto=format&fit=crop&q=80&w=800' 
                  },
                  { 
                    id: 3, 
                    title: 'Dinh dưỡng Anvie Life', 
                    disc: 'Mua 1 tặng 1 combo sức khỏe vàng', 
                    type: 'Anvie Life', 
                    img: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=800' 
                  },
                  { 
                    id: 4, 
                    title: 'Đặc quyền Vay ký quỹ', 
                    disc: 'Ưu đãi Lãi suất chỉ từ 8.5%/năm', 
                    type: 'VNDIRECT', 
                    img: 'https://images.unsplash.com/photo-1544377193-33dcf4d68fb5?auto=format&fit=crop&q=80&w=800' 
                  },
                ].filter(v => voucherTab === 'Tất cả' || v.type === voucherTab).map(v => (
                  <motion.div 
                    layout
                    key={v.id} 
                    onClick={() => setSelectedVoucher({
                      ...v,
                      description: 'Chương trình ưu đãi độc quyền dành riêng cho Cổ đông và Khách hàng thân thiết của VNDIRECT. Vui lòng xuất trình mã ưu đãi hoặc áp dụng trực tiếp trên ứng dụng VNDIRECT Mobile App.',
                      brand: v.type,
                      code: 'VND_OFFER_' + v.id + '_2026'
                    })}
                    className="group bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all hover:scale-[1.02] cursor-pointer"
                  >
                    <div className="h-40 overflow-hidden relative">
                      <img src={v.img} alt={v.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black italic text-vnd-orange shadow-sm">
                        {v.type}
                      </div>
                    </div>
                    <div className="p-6">
                      <h4 className="font-bold text-lg mb-1 leading-tight">{v.title}</h4>
                      <p className="text-sm font-medium text-vnd-orange mb-4">{v.disc}</p>
                      <button className="w-full py-3 rounded-2xl bg-gray-50 border border-gray-100 text-vnd-black font-bold text-xs uppercase tracking-widest group-hover:bg-vnd-orange group-hover:text-white group-hover:border-vnd-orange transition-all flex items-center justify-center gap-2">
                        Nhận Ưu đãi <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* 3: News Section with Better Visuals */}
            <section className="pt-8">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-black text-vnd-black uppercase">Tiêu điểm AGM</h3>
                <div className="flex gap-2">
                  <div className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center cursor-pointer hover:bg-gray-50">
                    <ChevronLeft className="w-4 h-4" />
                  </div>
                  <div className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center cursor-pointer hover:bg-gray-50">
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                {newsData.map((news) => (
                  <div 
                    key={news.id} 
                    onClick={() => {
                        setSelectedNews(news);
                        setStep(FlowStep.NEWS_DETAIL);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="flex flex-col sm:flex-row gap-6 p-4 rounded-3xl hover:bg-white hover:shadow-lg transition-all group cursor-pointer"
                  >
                    <div className="w-full sm:w-48 h-32 rounded-2xl overflow-hidden shrink-0">
                      <img src={news.img} alt={news.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    </div>
                    <div className="flex flex-col justify-center">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-[10px] font-bold text-white bg-vnd-orange px-2 py-0.5 rounded uppercase">{news.tag}</span>
                        <span className="text-[10px] text-vnd-gray font-bold">{news.date}</span>
                      </div>
                      <h4 className="font-bold text-lg mb-2 leading-snug group-hover:text-vnd-orange transition-colors">{news.title}</h4>
                      <p className="text-sm text-vnd-gray line-clamp-2">{news.content.slice(0, 120)}...</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>

      {/* Final Call to Action */}
      <section className="bg-gradient-to-br from-vnd-orange to-orange-600 py-16 px-6 text-center text-white mt-12">
        <div className="max-w-3xl mx-auto">
          <Stamp className="w-16 h-16 mx-auto mb-6 opacity-20" />
          <h2 className="text-3xl md:text-5xl font-black mb-6 italic">SẴN SÀNG CHO ĐẠI HỘI?</h2>
          <p className="text-lg opacity-90 mb-10 max-w-xl mx-auto">
            Hệ thống bỏ phiếu trực tuyến sẽ chính thức mở vào ngày 26/04. Quý cổ đông có thể thực hiện quyền biểu quyết ngay tại đây.
          </p>
          <button className="bg-white text-vnd-orange px-12 py-5 rounded-2xl font-black text-lg shadow-2xl hover:scale-105 transition-transform">
            TRUY CẬP HỆ THỐNG BIỂU QUYẾT
          </button>
        </div>
      </section>

      {/* 4: Footer - Modern High Density */}
      <footer className="bg-vnd-black text-white pt-24 pb-12 px-6 w-full mt-auto">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
            <div className="md:col-span-5">
              <h2 className="text-3xl font-black italic tracking-tighter mb-8 italic">VNDIRECT</h2>
              <p className="text-gray-400 text-sm leading-relaxed max-w-sm mb-8 italic">
                Chúng tôi tự hào là đơn vị tiên phong dẫn dắt thế hệ nhà đầu tư mới tiếp cận các giá trị của sự giàu có thông qua các nền tảng dịch vụ đa dạng và hiện đại.
              </p>
              <div className="bg-white/5 border border-white/10 p-6 rounded-3xl">
                <p className="text-xs font-bold text-vnd-orange mb-1 uppercase tracking-widest">Trung tâm Hỗ trợ Cổ đông</p>
                <p className="text-2xl font-black text-white">1900 54 54 09</p>
                <p className="text-[10px] text-gray-500 mt-2 uppercase">Hỗ trợ 24/7 • Hotline ưu tiên cổ đông</p>
              </div>
            </div>
            
            <div className="md:col-span-2 space-y-8">
              <h4 className="text-vnd-orange font-bold text-xs uppercase tracking-widest border-b border-white/10 pb-4">Công ty</h4>
              <ul className="text-gray-400 text-sm space-y-4 font-medium">
                <li className="hover:text-vnd-orange cursor-pointer transition-colors">Về VNDIRECT</li>
                <li className="hover:text-vnd-orange cursor-pointer transition-colors">Cơ hội Nghề nghiệp</li>
                <li className="hover:text-vnd-orange cursor-pointer transition-colors">Quan hệ Cổ đông (IR)</li>
                <li className="hover:text-vnd-orange cursor-pointer transition-colors">Báo cáo Thường niên</li>
              </ul>
            </div>

            <div className="md:col-span-2 space-y-8">
              <h4 className="text-vnd-orange font-bold text-xs uppercase tracking-widest border-b border-white/10 pb-4">Sản phẩm</h4>
              <ul className="text-gray-400 text-sm space-y-4 font-medium">
                <li className="hover:text-vnd-orange cursor-pointer transition-colors">VNDGO</li>
                <li className="hover:text-vnd-orange cursor-pointer transition-colors">PTI Care</li>
                <li className="hover:text-vnd-orange cursor-pointer transition-colors">Anvie Life</li>
                <li className="hover:text-vnd-orange cursor-pointer transition-colors">D-Wealth</li>
              </ul>
            </div>

            <div className="md:col-span-3 space-y-8">
              <h4 className="text-vnd-orange font-bold text-xs uppercase tracking-widest border-b border-white/10 pb-4">Đăng ký bản tin IR</h4>
              <p className="text-gray-500 text-xs">Cập nhật những thông tin tài chính mới nhất trực tiếp vào Email.</p>
              <div className="flex gap-2">
                <input type="email" placeholder="Email của bạn" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm flex-1 focus:outline-none focus:border-vnd-orange transition-colors" />
                <button className="bg-vnd-orange w-12 h-12 rounded-xl flex items-center justify-center hover:scale-105 transition-transform shrink-0">
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>
            </div>
          </div>

          <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-[10px] text-gray-500 uppercase font-black tracking-widest">
              © 2026 CTCP Chứng khoán VNDIRECT. All rights reserved.
            </p>
            <div className="flex gap-8 text-[10px] text-gray-500 font-bold uppercase tracking-widest">
              <span className="hover:text-white cursor-pointer transition-colors">Điều khoản dịch vụ</span>
              <span className="hover:text-white cursor-pointer transition-colors">Chính sách Bảo mật</span>
              <span className="hover:text-white cursor-pointer transition-colors">Quy chế hoạt động</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Voucher Detail Modal */}
      <AnimatePresence>
        {selectedVoucher && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedVoucher(null)}
              className="absolute inset-0 bg-vnd-black/80 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 50 }}
              className="relative bg-white w-full max-w-lg rounded-[40px] overflow-hidden shadow-2xl flex flex-col"
            >
              <div className="h-48 relative overflow-hidden">
                <img src={selectedVoucher.img} alt="" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/50 to-transparent"></div>
                <button 
                  onClick={() => setSelectedVoucher(null)}
                  className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center hover:bg-white/40 transition-colors z-10"
                >
                  <ChevronLeft className="w-6 h-6 text-vnd-black rotate-180" />
                </button>
              </div>
              
              <div className="px-10 pb-10 -mt-16 relative z-10 flex flex-col items-center">
                <div className="w-24 h-24 bg-white rounded-3xl flex items-center justify-center text-vnd-orange shadow-2xl border border-gray-100 mb-6">
                   <Stamp className="w-14 h-14" />
                </div>
                
                <p className="text-xs font-black text-vnd-orange tracking-[0.3em] uppercase mb-2">{selectedVoucher.brand}</p>
                <h3 className="text-3xl font-black text-vnd-black text-center mb-4 leading-tight">{selectedVoucher.title}</h3>
                <p className="text-center text-vnd-gray text-sm leading-relaxed mb-10 max-w-xs">{selectedVoucher.description}</p>
                
                <div className="w-full space-y-4">
                  <div className="bg-gray-50 border-2 border-dashed border-gray-200 rounded-3xl p-6 flex flex-col items-center">
                     <p className="text-[10px] text-vnd-gray font-bold uppercase tracking-widest mb-2">QUÉT MÃ HOẶC COPY MÃ</p>
                     <p className="font-mono font-black text-2xl text-vnd-black tracking-[0.2em]">{selectedVoucher.code}</p>
                     <button className="text-vnd-orange text-[10px] font-black mt-4 uppercase tracking-[0.2em] hover:scale-105 transition-transform px-6 py-2 border border-vnd-orange/20 rounded-full">SAO CHÉP MÃ</button>
                  </div>
                  
                  <button onClick={() => setSelectedVoucher(null)} className="vnd-button-primary w-full py-5 rounded-[24px] text-lg font-black shadow-xl shadow-vnd-orange/20">
                     SỬ DỤNG ƯU ĐÃI NGAY
                  </button>
                </div>

                <p className="text-[9px] text-gray-400 mt-6 uppercase font-bold tracking-widest italic">Áp dụng đến hết ngày 31/05/2026. Điều khoản và điều kiện được áp dụng.</p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <style>{`
        @keyframes infinite-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .animate-infinite-scroll {
          animation: infinite-scroll 40s linear infinite;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </motion.div>
  );

  if (step === FlowStep.LANDING_PAGE) {
    return <LandingPage />;
  }

  if (step === FlowStep.NEWS_DETAIL) {
    return <NewsDetail />;
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      {/* Header */}
      <div className="mb-8 text-center max-w-md w-full">
        <div className="bg-vnd-orange w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-lg shadow-vnd-orange/20">
          <Stamp className="text-white w-10 h-10" />
        </div>
        <h1 className="text-2xl font-bold text-vnd-black tracking-tight">VNDIRECT AGM 2026</h1>
        <p className="text-vnd-gray text-sm mt-1">Đăng ký tham dự Đại hội Cổ đông trực tuyến</p>
      </div>

      <div className="vnd-card w-full max-w-md min-h-[400px] flex flex-col">
        {/* Progress bar */}
        <div className="h-1 bg-gray-100 w-full flex">
          <motion.div 
            className="h-full bg-vnd-orange"
            initial={{ width: "0%" }}
            animate={{ 
              width: `${(Object.values(FlowStep).indexOf(step) / (Object.values(FlowStep).length - 1)) * 100}%` 
            }}
          />
        </div>

        <div className="p-8 flex-1 flex flex-col relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="flex-1 flex flex-col"
            >
              {/* Step: WELCOME */}
              {step === FlowStep.WELCOME && (
                <div className="flex flex-col h-full">
                  <div className="flex-1 space-y-4">
                    <h2 className="text-xl font-bold">Chào mừng Quý Cổ đông</h2>
                    <p className="text-vnd-gray leading-relaxed">
                      Để chuẩn bị cho công tác tổ chức Đại hội được chu đáo, Quý cổ đông vui lòng thực hiện xác nhận tham dự qua các bước trực tuyến.
                    </p>
                    <div className="bg-orange-50 p-4 rounded-lg border border-orange-100">
                      <p className="text-vnd-orange text-sm font-medium flex items-center gap-2">
                        <ShieldCheck className="w-4 h-4" /> Hệ thống bảo mật theo tiêu chuẩn VNDIRECT
                      </p>
                    </div>
                  </div>
                  <button onClick={handleStart} className="vnd-button-primary mt-8">
                    Bắt đầu đăng ký <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              )}

              {/* Step: SELECTION */}
              {step === FlowStep.SELECTION && (
                <div className="flex flex-col h-full">
                  <h2 className="text-xl font-bold mb-6">Xác thực danh tính</h2>
                  <div className="space-y-4 flex-1">
                    <button 
                      onClick={() => handleSelectAuth('existing')}
                      className="w-full p-4 border-2 border-gray-100 rounded-xl flex items-center gap-4 hover:border-vnd-orange hover:bg-orange-50 transition-all text-left"
                    >
                      <div className="w-12 h-12 bg-vnd-orange/10 rounded-full flex items-center justify-center text-vnd-orange">
                        <Smartphone className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="font-bold">Đã có tài khoản VNDIRECT</p>
                        <p className="text-xs text-vnd-gray italic">Dành cho khách hàng đang mở tài khoản</p>
                      </div>
                    </button>

                    <button 
                      onClick={() => handleSelectAuth('new')}
                      className="w-full p-4 border-2 border-gray-100 rounded-xl flex items-center gap-4 hover:border-vnd-orange hover:bg-orange-50 transition-all text-left"
                    >
                      <div className="w-12 h-12 bg-vnd-orange/10 rounded-full flex items-center justify-center text-vnd-orange">
                        <User className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="font-bold">Cổ đông mới</p>
                        <p className="text-xs text-vnd-gray italic">Chưa có tài khoản chứng khoán tại VNDIRECT</p>
                      </div>
                    </button>
                  </div>
                  <button onClick={() => setStep(FlowStep.WELCOME)} className="text-vnd-gray flex items-center gap-1 justify-center mt-6 text-sm">
                    <ChevronLeft className="w-4 h-4" /> Quay lại
                  </button>
                </div>
              )}

              {/* Step: AUTH_CCCD */}
              {step === FlowStep.AUTH_CCCD && (
                <form onSubmit={handleCCCDSubmit} className="flex flex-col h-full">
                  <h2 className="text-xl font-bold mb-2">Nhập số CCCD/CMND</h2>
                  <p className="text-vnd-gray text-sm mb-6">Hệ thống sẽ kiểm tra quyền sở hữu cổ phần của Quý khách.</p>
                  
                  <div className="flex-1">
                    <label className="block text-sm font-medium mb-1.5 ml-1">Số CCCD / Hộ chiếu</label>
                    <input 
                      required
                      type="text" 
                      placeholder="VD: 123456789"
                      className="vnd-input"
                      value={info.cccd || ''}
                      onChange={e => setInfo({...info, cccd: e.target.value})}
                    />
                    <p className="text-[10px] text-vnd-gray mt-2 italic px-1">
                      (Thử nghiệm: Nhập '123456789' để tiếp tục)
                    </p>
                  </div>

                  <button type="submit" disabled={loading} className="vnd-button-primary mt-8">
                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Gửi thông tin"}
                  </button>
                </form>
              )}

              {/* Step: AUTH_INFO */}
              {step === FlowStep.AUTH_INFO && (
                <form onSubmit={handleInfoSubmit} className="flex flex-col h-full">
                  <h2 className="text-xl font-bold mb-1">Thông tin cá nhân</h2>
                  <p className="text-vnd-gray text-sm mb-4">Vui lòng cung cấp thông tin chính xác theo sổ cổ đông.</p>
                  
                  <div className="space-y-4 flex-1">
                    <div>
                      <label className="block text-sm font-medium mb-1 ml-1">Họ và tên</label>
                      <input 
                        required
                        type="text" 
                        placeholder="Nguyễn Văn A"
                        className="vnd-input"
                        value={info.fullName || ''}
                        onChange={e => setInfo({...info, fullName: e.target.value})}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-sm font-medium mb-1 ml-1">Số điện thoại</label>
                        <input 
                          required
                          type="tel" 
                          placeholder="09..."
                          className="vnd-input"
                          value={info.phone || ''}
                          onChange={e => setInfo({...info, phone: e.target.value})}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1 ml-1">Email</label>
                        <input 
                          required
                          type="email" 
                          placeholder="abc@gmail.com"
                          className="vnd-input"
                          value={info.email || ''}
                          onChange={e => setInfo({...info, email: e.target.value})}
                        />
                      </div>
                    </div>
                  </div>

                  <button type="submit" className="vnd-button-primary mt-8">
                    Kiểm tra điều kiện
                  </button>
                </form>
              )}

              {/* Step: VALIDATING */}
              {step === FlowStep.VALIDATING && (
                <div className="flex flex-col items-center justify-center h-full flex-1 gap-6">
                  <div className="relative">
                    <div className="w-20 h-20 border-4 border-gray-100 rounded-full"></div>
                    <div className="w-20 h-20 border-4 border-t-vnd-orange border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin absolute top-0 left-0"></div>
                  </div>
                  <div className="text-center">
                    <p className="font-bold text-lg">Đang xác thực thông tin...</p>
                    <p className="text-vnd-gray text-sm">Vui lòng đợi trong giây lát</p>
                  </div>
                </div>
              )}

              {/* Step: VALIDATION_RESULT */}
              {step === FlowStep.VALIDATION_RESULT && validation && (
                <div className="flex flex-col h-full">
                  <div className="flex-1 flex flex-col items-center justify-center text-center">
                    {validation.isValid ? (
                      <>
                        <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center text-green-500 mb-6">
                          <CheckCircle2 className="w-12 h-12" />
                        </div>
                        <h2 className="text-xl font-bold text-green-600 mb-2">Điều kiện thỏa mãn</h2>
                        <p className="text-vnd-gray text-sm px-4">
                          Hệ thống đã ghi nhận Quý cổ đông sở hữu cổ phần đủ điều kiện tham gia đại hội lần này.
                        </p>
                      </>
                    ) : (
                      <>
                        <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center text-red-500 mb-6">
                          <AlertCircle className="w-12 h-12" />
                        </div>
                        <h2 className="text-xl font-bold text-red-600 mb-2">Không thỏa mãn điều kiện</h2>
                        <p className="text-vnd-gray text-sm px-4">{validation.message}</p>
                      </>
                    )}
                  </div>

                  {validation.isValid ? (
                    <button onClick={handleConsent} className="vnd-button-primary mt-8">
                      Tiếp tục <ChevronRight className="w-5 h-5" />
                    </button>
                  ) : (
                    <button onClick={() => setStep(FlowStep.SELECTION)} className="vnd-button-secondary mt-8">
                      Thử lại bằng phương thức khác
                    </button>
                  )}
                </div>
              )}

              {/* Step: CONSENT */}
              {step === FlowStep.CONSENT && (
                <div className="flex flex-col h-full relative">
                  {/* Close button */}
                  <button 
                    onClick={() => setStep(FlowStep.SELECTION)}
                    className="absolute -top-4 -right-4 p-2 text-gray-400 hover:text-vnd-black transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>

                  <div className="flex-1 flex flex-col items-center">
                    {/* Success Icon */}
                    <div className="w-20 h-20 bg-green-50 rounded-3xl flex items-center justify-center mb-8">
                       <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white shadow-lg shadow-green-200">
                          <CheckCircle2 className="w-6 h-6" />
                       </div>
                    </div>

                    <h2 className="text-[28px] font-black text-vnd-black text-center leading-tight mb-6">
                      Tìm thấy thông tin!
                    </h2>

                    <div className="w-full bg-gray-50 border border-gray-100 rounded-[32px] p-8 mb-8 text-center">
                      <p className="text-[10px] font-black text-vnd-gray uppercase tracking-[0.2em] mb-2">CỔ ĐÔNG XÁC ĐỊNH</p>
                      <h3 className="text-2xl font-black text-vnd-black">{info.fullName}</h3>
                      {info.birthDate && (
                        <p className="text-sm text-vnd-gray mt-1 font-bold italic">Ngày sinh: {info.birthDate}</p>
                      )}
                    </div>

                    <p className="text-center text-vnd-gray text-sm leading-relaxed mb-10 max-w-[280px]">
                      Để tiếp tục nhận ưu đãi, vui lòng đồng ý cho phép VNDIRECT truy xuất thông tin của Quý khách từ hệ thống.
                    </p>

                    <label className="flex items-start gap-4 p-6 bg-gray-50 rounded-[28px] border border-gray-100 cursor-pointer hover:bg-orange-50/50 transition-colors group mb-8">
                      <div className="relative flex items-center pt-1">
                        <input 
                          type="checkbox" 
                          className="peer sr-only"
                          checked={agreed}
                          onChange={() => setAgreed(!agreed)}
                        />
                        <div className="w-6 h-6 border-2 border-gray-300 rounded-lg peer-checked:bg-vnd-orange peer-checked:border-vnd-orange transition-all flex items-center justify-center">
                          {agreed && <CheckCircle2 className="w-4 h-4 text-white" />}
                        </div>
                      </div>
                      <span className="text-sm font-bold text-gray-700 leading-snug group-hover:text-vnd-orange transition-colors">
                        Tôi xác nhận thông tin trên là chính xác và đồng ý với điều khoản chia sẻ thông tin cổ đông.
                      </span>
                    </label>
                  </div>

                  <button 
                    onClick={handleConfirmAndGetOTP} 
                    disabled={!agreed || loading} 
                    className={cn(
                      "vnd-button-primary mt-auto py-5 rounded-[24px] text-lg font-black shadow-xl uppercase tracking-wider",
                      (!agreed || loading) && "opacity-50 grayscale cursor-not-allowed"
                    )}
                  >
                    {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : "Xác nhận & Nhận mã OTP"}
                  </button>
                </div>
              )}

              {/* Step: OTP */}
              {step === FlowStep.OTP && (
                <form onSubmit={handleOTPVerify} className="flex flex-col h-full">
                  <h2 className="text-xl font-bold mb-1">Xác minh OTP</h2>
                  <p className="text-vnd-gray text-sm mb-8 italic">
                    Mã xác thực đã được gửi tới số điện thoại của Quý khách.
                  </p>
                  
                  <div className="flex-1 space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2 text-center">Tất cả mã xác thực (6 số)</label>
                      <input 
                        required
                        maxLength={6}
                        type="text" 
                        placeholder="______"
                        className="vnd-input text-center text-2xl tracking-[0.5em] font-mono"
                        value={otpValue}
                        onChange={e => setOtpValue(e.target.value.replace(/[^0-9]/g, ''))}
                      />
                    </div>
                    <button type="button" className="text-vnd-orange text-sm font-medium text-center w-full hover:underline decoration-vnd-orange underline-offset-4">
                      Gửi lại mã OTP
                    </button>
                  </div>

                  <button type="submit" disabled={loading} className="vnd-button-primary mt-8">
                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Xác nhận OTP"}
                  </button>
                </form>
              )}

              {/* Step: SUCCESS */}
              {step === FlowStep.SUCCESS && (
                <div className="flex flex-col h-full items-center justify-center text-center">
                  <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center text-green-500 mb-8 relative">
                    <motion.div 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", damping: 12 }}
                    >
                      <CheckCircle2 className="w-16 h-16" />
                    </motion.div>
                    <motion.div 
                      className="absolute -top-1 -right-1 w-6 h-6 bg-white border-2 border-green-500 rounded-full flex items-center justify-center"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.5 }}
                    >
                      <ArrowRight className="w-3 h-3" />
                    </motion.div>
                  </div>
                  
                  <h2 className="text-2xl font-bold mb-2">Đăng ký thành công!</h2>
                  <p className="text-vnd-gray mb-8">
                    Thông tin của Quý cổ đông đã được ghi nhận và đồng bộ trên toàn hệ thống VNDIRECT.
                  </p>

                  <div className="w-full space-y-3">
                    <button onClick={() => window.location.reload()} className="vnd-button-primary w-full">
                      Về trang chủ
                    </button>
                    <button className="vnd-button-secondary w-full">
                      Tải tài liệu đại hội
                    </button>
                  </div>
                </div>
              )}

              {/* Step: ERROR */}
              {step === FlowStep.ERROR && (
                <div className="flex flex-col h-full items-center justify-center text-center">
                  <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center text-red-500 mb-6">
                    <AlertCircle className="w-12 h-12" />
                  </div>
                  <h2 className="text-xl font-bold text-red-600 mb-2">Thông báo lỗi</h2>
                  <p className="text-vnd-gray mb-8">{errorMessage}</p>
                  
                  <button onClick={() => setStep(FlowStep.SELECTION)} className="vnd-button-primary w-full">
                    Gửi lại thông tin
                  </button>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-12 text-center text-vnd-gray text-xs space-y-1">
        <p>© 2026 Bản quyền thuộc về CTCP Chứng khoán VNDIRECT</p>
        <p>Hướng dẫn hỗ trợ & Hotline: 1900 54 54 09</p>
      </div>
    </div>
  );
}
