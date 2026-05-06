"use client";

import React from "react";

export default function ProjectAboutPage() {
  const RANA_IMAGE = "https://i.pinimg.com/736x/3f/97/20/3f9720c3eed3ca88000332939faff1bd.jpg";

  const projectFeatures = [
    { title: "تعلم تفاعلي", desc: "دروس مدعومة بالوسائط المتعددة لتبسيط مفاهيم التعدين.", icon: "💎" },
    { title: "خرائط ذكية", desc: "تحديد أماكن الثروات المعدنية في الوطن العربي بشكل بصري.", icon: "🗺️" },
    { title: "اختبارات فورية", desc: "قياس مستوى الطالب بعد كل وحدة تعليمية بشكل آلي.", icon: "📝" },
    { title: "محتوى معتمد", desc: "مناهج مطابقة لمعايير وزارة التربية والتعليم المصرية.", icon: "✅" },
  ];

  return (
    // خلفية أزرق سماوي فاتح جداً ومنعش
    <main dir="rtl" className="min-h-screen bg-[#f0f9ff] p-4 md:p-10 font-sans antialiased text-[#1e3a8a]">
      <div className="mx-auto max-w-[1400px]">
        
        {/* --- Header: العنوان --- */}
        <header className="flex flex-col items-center text-center bg-white/80 backdrop-blur-sm rounded-[3rem] p-10 shadow-lg border border-white mb-12">
          <div className="bg-blue-600 p-5 rounded-3xl shadow-xl mb-6">
              <span className="text-4xl text-white">🏭</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-black tracking-tight text-[#1e3a8a] mb-3">
            منصة التعدين والصناعة
          </h1>
          <p className="text-blue-500 font-bold text-lg md:text-xl tracking-wide">
            رحلة تعليمية تفاعلية لاستكشاف كنوز الوطن العربي
          </p>
        </header>

        <div className="grid lg:grid-cols-12 gap-10">
          
          {/* --- الجانب الأيمن: البطاقة الشخصية (تم تفتيحها وتمييز الاسم) --- */}
          <div className="lg:col-span-4">
            <div className="bg-white rounded-[3rem] p-8 shadow-xl border border-blue-50 relative overflow-hidden">
              {/* إطار الصورة */}
              <div className="relative border-[10px] border-[#eff6ff] rounded-[2.5rem] overflow-hidden shadow-sm mb-8">
                <img 
                  src={RANA_IMAGE} 
                  alt="رنا محمد" 
                  className="w-full h-auto aspect-square object-cover"
                />
              </div>

              <div className="space-y-6 text-center">
                <div>
                   <p className="text-blue-400 text-[11px] font-black uppercase tracking-widest mb-2">إعداد وتطوير</p>
                   {/* تمييز الاسم بأيقونة */}
                   <h3 className="text-2xl font-black text-[#1e3a8a] flex items-center justify-center gap-2">
                     <span className="text-amber-500">✨</span>
                     رنا محمد الأمير صالح
                     <span className="text-amber-500">✨</span>
                   </h3>
                </div>
                
                {/* قسم تحت إشراف مع أيقونات بجانب الأسماء */}
                <div className="bg-[#f8fbff] p-6 rounded-[2.5rem] border border-blue-100 shadow-inner">
                   <p className="text-blue-300 text-[10px] font-black uppercase mb-5 text-center tracking-widest border-b border-blue-50 pb-2">
                     تحت إشراف علمي
                   </p>
                   <div className="space-y-4">
                      <div className="flex items-center justify-center gap-3 bg-white p-3 rounded-2xl border border-blue-50 shadow-sm">
                        <span className="text-xl">👨‍🏫</span>
                        <div className="text-right">
                          <p className="text-[#1e3a8a] font-black text-base">د/ محمد عادل</p>
                          <p className="text-blue-400 text-[9px] font-bold">تكنولوجيا التعليم</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-center gap-3 bg-white p-3 rounded-2xl border border-blue-50 shadow-sm">
                        <span className="text-xl">👩‍🏫</span>
                        <div className="text-right">
                          <p className="text-[#1e3a8a] font-black text-base">د/ أمل حسان</p>
                          <p className="text-blue-400 text-[9px] font-bold">تكنولوجيا التعليم</p>
                        </div>
                      </div>
                   </div>
                </div>
              </div>
            </div>
          </div>

          {/* --- الجانب الأيسر: المحتوى --- */}
          <div className="lg:col-span-8 space-y-8">
            <div className="bg-white p-10 rounded-[3rem] shadow-md border border-blue-50">
               <h2 className="text-3xl font-black text-[#1e3a8a] mb-6 flex items-center gap-3">
                  <span className="w-2 h-8 bg-blue-600 rounded-full"></span>
                  عن الموقع التعليمي
               </h2>
               <p className="text-slate-600 text-lg md:text-xl leading-relaxed font-bold">
                 صُممت هذه المنصة لتكون دليلاً رقمياً شاملاً لطلاب الصف السادس الابتدائي، لتبسيط دراسة قطاعي التعدين والصناعة بأسلوب تفاعلي حديث.
               </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {projectFeatures.map((f, i) => (
                <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-blue-50 shadow-sm hover:border-blue-200 transition-all group">
                   <div className="text-3xl mb-4 bg-blue-50 w-14 h-14 flex items-center justify-center rounded-2xl group-hover:bg-blue-600 group-hover:text-white transition-all">
                     {f.icon}
                   </div>
                   <h4 className="text-xl font-black text-[#1e3a8a] mb-2">{f.title}</h4>
                   <p className="text-slate-500 text-sm font-bold">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-16 py-8 border-t border-blue-100 text-center text-[12px] font-black text-blue-300">
          <p>جميع الحقوق محفوظة © 2026 - رنا محمد الأمير</p>
        </footer>
      </div>
    </main>
  );
}