import React from 'react';
import { Button } from '../components/Button';
import { ArrowRight, Users, TrendingUp, Zap, ShieldCheck, CheckCircle, PlayCircle, Star, HelpCircle, ChevronDown, BarChart3, Wallet, Bell } from 'lucide-react';

interface LandingProps {
  onLoginClick: () => void;
  onRegisterClick: () => void;
}

export const Landing: React.FC<LandingProps> = ({ onLoginClick, onRegisterClick }) => {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      {/* Navbar */}
      <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => window.scrollTo(0,0)}>
             <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
                <TrendingUp className="w-6 h-6 text-white" />
             </div>
            <span className="text-xl md:text-2xl font-bold tracking-tight text-gray-900">Kampung<span className="text-emerald-600">Affiliator</span></span>
          </div>
          <div className="hidden md:flex space-x-8">
            <a href="#keunggulan" className="text-sm font-semibold text-gray-600 hover:text-emerald-600 transition-colors">Keunggulan</a>
            <a href="#testimoni" className="text-sm font-semibold text-gray-600 hover:text-emerald-600 transition-colors">Kisah Sukses</a>
            <a href="#faq" className="text-sm font-semibold text-gray-600 hover:text-emerald-600 transition-colors">FAQ</a>
          </div>
          <div className="flex items-center space-x-3">
            <button onClick={onLoginClick} className="text-gray-600 hover:text-emerald-600 font-bold px-3 py-2 text-sm">Masuk</button>
            <Button onClick={onRegisterClick} variant="primary" size="md" className="shadow-none ring-1 ring-emerald-500/20">Daftar Warga</Button>
          </div>
        </div>
      </header>

      {/* Hero Section: Trust & Authority */}
      <div className="relative overflow-hidden bg-white pt-16 pb-20 lg:pt-24 lg:pb-32">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full z-0 pointer-events-none">
           <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-emerald-100/40 rounded-full blur-[100px]"></div>
           <div className="absolute bottom-[10%] left-[-10%] w-[600px] h-[600px] bg-blue-50/40 rounded-full blur-[120px]"></div>
           <div className="absolute top-[20%] left-[20%] w-32 h-32 bg-yellow-100/30 rounded-full blur-[40px]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left Content */}
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 font-bold text-xs md:text-sm mb-8 animate-fade-in-up">
                <span className="flex h-2 w-2 rounded-full bg-emerald-500 mr-2 animate-pulse"></span>
                Platform Belajar Affiliate Marketing No. 1 di Indonesia
              </div>
              
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-gray-900 mb-6 leading-[1.15]">
                Jalan Pintas Menjadi <span className="text-emerald-600 relative inline-block">
                  Top Affiliator
                  <svg className="absolute w-full h-3 -bottom-1 left-0 text-emerald-200 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                     <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                  </svg>
                </span> TikTok & Shopee
              </h1>
              
              <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Akses ratusan <strong>Produk Viral</strong>, tool <strong>AI Copywriting</strong>, dan <strong>Mentor Praktisi</strong> yang siap bantu kamu pecah telor dalam 7 hari pertama. Tanpa stok, tanpa pusing.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10">
                <Button onClick={onRegisterClick} size="lg" variant="primary" className="text-lg px-10 py-4 shadow-xl shadow-emerald-500/20 hover:shadow-emerald-500/40 transition-all transform hover:-translate-y-1">
                  Daftar Jadi Warga
                </Button>
                <div className="flex items-center justify-center space-x-4 text-sm font-medium text-gray-500">
                   <div className="flex -space-x-2">
                      <img className="w-8 h-8 rounded-full border-2 border-white" src="https://ui-avatars.com/api/?name=A&background=random" alt="User" />
                      <img className="w-8 h-8 rounded-full border-2 border-white" src="https://ui-avatars.com/api/?name=B&background=random" alt="User" />
                      <img className="w-8 h-8 rounded-full border-2 border-white" src="https://ui-avatars.com/api/?name=C&background=random" alt="User" />
                      <div className="w-8 h-8 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center text-xs">+15k</div>
                   </div>
                   <span>Telah bergabung</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 border-t border-gray-100 pt-8">
                <div>
                   <p className="font-bold text-2xl text-gray-900">15.000+</p>
                   <p className="text-xs text-gray-500 uppercase tracking-wide">Member Aktif</p>
                </div>
                <div>
                   <p className="font-bold text-2xl text-gray-900">Rp 5 M+</p>
                   <p className="text-xs text-gray-500 uppercase tracking-wide">Komisi Cair</p>
                </div>
                <div>
                   <p className="font-bold text-2xl text-gray-900">4.9/5</p>
                   <p className="text-xs text-gray-500 uppercase tracking-wide">Rating Kelas</p>
                </div>
              </div>
            </div>

            {/* Right Image: Realistic Dashboard Visualization */}
            <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
              <div className="relative rounded-2xl bg-gray-900/5 p-4 md:p-6 backdrop-blur-sm">
                 <div className="relative bg-white rounded-xl shadow-2xl overflow-hidden border border-gray-100">
                    {/* Fake Browser Header */}
                    <div className="bg-gray-50 border-b border-gray-100 p-3 flex items-center space-x-2">
                       <div className="w-3 h-3 rounded-full bg-red-400"></div>
                       <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                       <div className="w-3 h-3 rounded-full bg-green-400"></div>
                       <div className="ml-4 bg-white border border-gray-200 rounded text-xs text-gray-400 px-3 py-1 flex-1 text-center font-mono">
                          dashboard.kampungaffiliator.id
                       </div>
                    </div>

                    {/* Dashboard Content */}
                    <div className="p-6">
                       <div className="flex justify-between items-center mb-6">
                          <div>
                             <p className="text-sm text-gray-500">Saldo Dompet</p>
                             <h3 className="text-3xl font-bold text-gray-900">Rp 12.450.000</h3>
                          </div>
                          <div className="bg-emerald-50 text-emerald-600 p-2 rounded-lg">
                             <Wallet className="w-6 h-6" />
                          </div>
                       </div>

                       {/* Simulated Chart */}
                       <div className="h-32 flex items-end justify-between space-x-2 mb-6 px-1">
                          {[30, 45, 35, 60, 50, 75, 90].map((h, i) => (
                             <div key={i} className="w-full bg-emerald-100 rounded-t-sm relative group cursor-pointer hover:bg-emerald-500 transition-colors" style={{height: `${h}%`}}>
                                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-[10px] py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                                   Rp {(h * 15000).toLocaleString('id-ID')}
                                </div>
                             </div>
                          ))}
                       </div>

                       {/* Recent Activity List */}
                       <div className="space-y-3">
                          <p className="text-xs font-bold text-gray-400 uppercase">Aktivitas Terbaru</p>
                          <div className="flex items-center p-3 bg-gray-50 border border-gray-100 rounded-lg shadow-sm">
                             <div className="w-10 h-10 rounded-full bg-black flex items-center justify-center text-white mr-3">
                                <span className="font-bold text-xs">TT</span>
                             </div>
                             <div className="flex-1">
                                <p className="text-sm font-bold text-gray-800">Komisi TikTok Shop</p>
                                <p className="text-xs text-gray-500">Baru saja</p>
                             </div>
                             <span className="text-emerald-600 font-bold text-sm">+Rp 85.000</span>
                          </div>
                          <div className="flex items-center p-3 bg-gray-50 border border-gray-100 rounded-lg shadow-sm">
                             <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center text-white mr-3">
                                <span className="font-bold text-xs">S</span>
                             </div>
                             <div className="flex-1">
                                <p className="text-sm font-bold text-gray-800">Komisi Shopee Video</p>
                                <p className="text-xs text-gray-500">5 menit lalu</p>
                             </div>
                             <span className="text-emerald-600 font-bold text-sm">+Rp 120.000</span>
                          </div>
                       </div>
                    </div>
                 </div>

                 {/* Floating Notif Badge */}
                 <div className="absolute -right-6 top-20 bg-white p-4 rounded-xl shadow-xl border border-gray-100 animate-bounce duration-[2000ms]">
                    <div className="flex items-center space-x-3">
                       <div className="bg-green-100 p-2 rounded-full">
                          <CheckCircle className="w-5 h-5 text-green-600" />
                       </div>
                       <div>
                          <p className="text-xs text-gray-500">Penarikan Berhasil</p>
                          <p className="text-sm font-bold text-gray-900">Rp 2.500.000</p>
                       </div>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Partner Logos Strip */}
      <div className="bg-gray-50 border-y border-gray-100 py-10">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-sm font-semibold text-gray-400 mb-6 uppercase tracking-wider">Belajar Strategi Platform Ternama</p>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
               {/* Text Logos for demo purposes */}
               <h3 className="text-2xl font-extrabold text-gray-800">TikTok Shop</h3>
               <h3 className="text-2xl font-extrabold text-orange-500">Shopee</h3>
               <h3 className="text-2xl font-extrabold text-blue-600">Lazada</h3>
               <h3 className="text-2xl font-extrabold text-green-600">Tokopedia</h3>
               <h3 className="text-2xl font-extrabold text-blue-400">CapCut</h3>
            </div>
         </div>
      </div>

      {/* Value Proposition: Why Us? */}
      <div id="keunggulan" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-emerald-600 font-bold tracking-wide uppercase text-sm mb-3">Keunggulan Kami</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Bukan Sekedar Grup Belajar Biasa</h3>
            <p className="text-lg text-gray-500">Kami menyediakan ekosistem lengkap dari hulu ke hilir untuk memastikan Anda tidak hanya belajar, tapi juga menghasilkan.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
               <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 text-blue-600">
                  <Users className="w-7 h-7" />
               </div>
               <h4 className="text-xl font-bold text-gray-900 mb-3">Mentor Praktisi Asli</h4>
               <p className="text-gray-500 leading-relaxed">Belajar langsung dari mereka yang sudah menghasilkan ratusan juta, bukan teoretikus yang hanya jago bicara.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
               <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center mb-6 text-emerald-600">
                  <Zap className="w-7 h-7" />
               </div>
               <h4 className="text-xl font-bold text-gray-900 mb-3">AI Copywriting Tool</h4>
               <p className="text-gray-500 leading-relaxed">Bingung nulis caption? Bot AI kami akan membuatkan copywriting persuasif dalam hitungan detik untuk produk apapun.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
               <div className="w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center mb-6 text-orange-600">
                  <Star className="w-7 h-7" />
               </div>
               <h4 className="text-xl font-bold text-gray-900 mb-3">Produk Winning Kurasi</h4>
               <p className="text-gray-500 leading-relaxed">Tidak perlu riset manual. Kami sediakan daftar produk dengan konversi tinggi dan komisi besar yang siap dipromosikan.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials with Proof Context */}
      <div id="testimoni" className="py-24 bg-gray-50 relative overflow-hidden">
        {/* BG pattern */}
        <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] bg-[radial-gradient(#059669_1px,transparent_1px)] [background-size:16px_16px]"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Bukti Nyata Warga Kampung</h2>
              <p className="text-gray-500 text-lg">Mereka memulai dari nol, sama seperti Anda. Lihat hasilnya sekarang.</p>
            </div>
            <div className="mt-6 md:mt-0">
               <div className="flex items-center space-x-1 text-yellow-400">
                  <Star className="fill-current w-6 h-6" />
                  <Star className="fill-current w-6 h-6" />
                  <Star className="fill-current w-6 h-6" />
                  <Star className="fill-current w-6 h-6" />
                  <Star className="fill-current w-6 h-6" />
                  <span className="text-gray-900 font-bold text-lg ml-2">4.9/5 Rating</span>
               </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                 name: "Siti Aminah", 
                 role: "Ibu Rumah Tangga", 
                 earn: "Rp 5.400.000", 
                 source: "Shopee Video",
                 quote: "Awalnya ragu karena gaptek. Tapi modul 'Cara Ternak Akun' bener-bener daging! Bulan pertama langsung balik modal berkali-kali lipat." 
              },
              { 
                 name: "Rudi Hartono", 
                 role: "Mahasiswa", 
                 earn: "Rp 3.200.000", 
                 source: "TikTok Affiliate",
                 quote: "Lumayan banget buat bayar UKT. Yang paling ngebantu itu fitur AI Copywriter-nya, jadi gak pusing mikirin caption lagi." 
              },
              { 
                 name: "Dina Lorenza", 
                 role: "Karyawan Swasta", 
                 earn: "Rp 8.900.000", 
                 source: "Live Streaming",
                 quote: "Saya kerja kantoran, cuma bisa live malem. Tapi mentor ngajarin trik FYP di jam malam. Hasilnya gila, komisi ngalahin gaji utama!" 
              },
            ].map((testi, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col h-full">
                <div className="flex items-center mb-6">
                  <img src={`https://ui-avatars.com/api/?name=${testi.name}&background=random`} alt={testi.name} className="w-12 h-12 rounded-full mr-4 shadow-sm" />
                  <div>
                    <h4 className="font-bold text-gray-900">{testi.name}</h4>
                    <p className="text-xs text-gray-500">{testi.role}</p>
                  </div>
                </div>
                <div className="flex-1">
                   <p className="text-gray-600 italic mb-6 leading-relaxed">"{testi.quote}"</p>
                </div>
                <div className="pt-6 border-t border-gray-50">
                   <div className="flex justify-between items-center bg-emerald-50 p-3 rounded-lg">
                      <div>
                         <p className="text-[10px] text-gray-500 uppercase font-bold">Sumber Cuan</p>
                         <p className="text-xs font-semibold text-emerald-700">{testi.source}</p>
                      </div>
                      <div className="text-right">
                         <p className="text-[10px] text-gray-500 uppercase font-bold">Total Profit</p>
                         <p className="text-emerald-600 font-bold text-lg">{testi.earn}</p>
                      </div>
                   </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div id="faq" className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900">Pertanyaan Sering Diajukan</h2>
              <p className="text-gray-500 mt-4">Masih ragu? Berikut jawaban untuk pertanyaan umum.</p>
           </div>
           
           <div className="space-y-4">
              {[
                 { q: "Apakah benar-benar gratis?", a: "Pendaftaran akun 100% GRATIS. Anda bisa langsung akses marketplace produk dan beberapa materi dasar. Untuk kelas premium (advanced), opsional berbayar." },
                 { q: "Saya gaptek, apakah bisa ikut?", a: "Sangat bisa! Kurikulum kami didesain 'Baby-Friendly'. Ada video panduan step-by-step dari cara buat akun sampai cara tarik uang." },
                 { q: "Kapan komisi dicairkan?", a: "Komisi bisa ditarik kapan saja (harian) ke semua bank lokal dan E-Wallet (OVO, Dana, GoPay) dengan proses maksimal 1x24 jam." },
                 { q: "Apakah butuh stok barang?", a: "TIDAK. Sistem kami dropship/affiliate. Anda hanya fokus promosi link, pengiriman diurus oleh vendor kami." },
              ].map((item, idx) => (
                 <div key={idx} className="bg-gray-50 border border-gray-100 rounded-2xl p-6 cursor-pointer hover:bg-white hover:shadow-md transition-all duration-300">
                    <h3 className="font-bold text-gray-900 flex justify-between items-center text-lg">
                       {item.q}
                       <ChevronDown className="w-5 h-5 text-gray-400" />
                    </h3>
                    <p className="text-gray-600 mt-3 text-sm leading-relaxed">{item.a}</p>
                 </div>
              ))}
           </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-20 bg-white">
         <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-[2.5rem] p-10 md:p-16 text-center text-white relative overflow-hidden shadow-2xl shadow-gray-500/30">
               {/* Decorative glow */}
               <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500 rounded-full mix-blend-overlay filter blur-[64px] opacity-20"></div>
               <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500 rounded-full mix-blend-overlay filter blur-[64px] opacity-20"></div>

               <div className="relative z-10">
                  <h2 className="text-3xl md:text-5xl font-extrabold mb-6">Siap Mencetak Rupiah Pertama?</h2>
                  <p className="text-gray-300 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
                     Jangan biarkan keraguan menunda kesuksesanmu. Ribuan orang sudah membuktikan, sekarang giliran kamu. Gabung komunitas sekarang, gratis!
                  </p>
                  
                  <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                     <Button onClick={onRegisterClick} variant="primary" size="lg" className="w-full sm:w-auto text-lg px-12 py-4 font-extrabold shadow-lg hover:scale-105">
                        Daftar Jadi Warga Sekarang
                     </Button>
                  </div>
                  
                  <p className="mt-6 text-xs text-gray-400">
                     <ShieldCheck className="w-4 h-4 inline mr-1 text-emerald-500" /> 
                     Data aman & terenkripsi. Bergabunglah dengan 15.000+ member lainnya.
                  </p>
               </div>
            </div>
         </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center space-x-2 mb-4">
                 <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-white" />
                 </div>
                 <span className="text-xl font-bold text-gray-900">Kampung<span className="text-emerald-600">Affiliator</span></span>
              </div>
              <p className="text-sm text-gray-500 leading-relaxed mb-6">
                Platform edukasi dan marketplace afiliasi terpadu. Misi kami adalah mendigitalkan ekonomi rumah tangga Indonesia melalui affiliate marketing.
              </p>
            </div>
            
            <div>
               <h4 className="text-gray-900 font-bold mb-4 text-sm tracking-wider">Perusahaan</h4>
               <ul className="space-y-3 text-sm text-gray-600">
                  <li><a href="#" className="hover:text-emerald-600 transition">Tentang Kami</a></li>
                  <li><a href="#" className="hover:text-emerald-600 transition">Karir</a></li>
                  <li><a href="#" className="hover:text-emerald-600 transition">Blog Edukasi</a></li>
               </ul>
            </div>

            <div>
               <h4 className="text-gray-900 font-bold mb-4 text-sm tracking-wider">Bantuan</h4>
               <ul className="space-y-3 text-sm text-gray-600">
                  <li><a href="#" className="hover:text-emerald-600 transition">Syarat & Ketentuan</a></li>
                  <li><a href="#" className="hover:text-emerald-600 transition">Kebijakan Privasi</a></li>
                  <li><a href="#" className="hover:text-emerald-600 transition">Hubungi Support</a></li>
               </ul>
            </div>

            <div>
               <h4 className="text-gray-900 font-bold mb-4 text-sm tracking-wider">Kantor</h4>
               <ul className="space-y-3 text-sm text-gray-600">
                  <li className="flex items-start">
                     Jl. Rasuna Said Kav. 99, Kuningan, Jakarta Selatan
                  </li>
                  <li className="flex items-center text-emerald-600 font-medium">
                     halo@kampungaffiliator.id
                  </li>
               </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
            <p>© 2024 PT Kampung Digital Indonesia. All Rights Reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
               <span className="flex items-center"><ShieldCheck className="w-4 h-4 mr-1 text-emerald-500"/> Transaksi Terjamin Aman</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};