"use client";
import Link from "next/link";

const IMAGE_URL = "https://images.unsplash.com/photo-1610375461246-83df859d849d?auto=format&fit=crop&w=1200&q=80";
// تم تحديث الرابط هنا وتحويله لصيغة العرض (Embed) لضمان عمله داخل الصفحة
const VIDEO_URL = "https://www.youtube.com/embed/5e2vHcpp49c";

export default function MineralsPage() {
  return (
    // نستخدم min-h-screen لضمان اتساق الصفحة مع الهيدر والفوتر
    <section className="min-h-screen bg-[#f8fbff] py-12 px-4 md:px-10" style={{ direction: 'rtl' }}>
      <div className="max-w-6xl mx-auto space-y-10">
        
        {/* --- رأس الصفحة (Header) --- */}
        <div className="text-center space-y-4 mb-16">
          <span className="bg-amber-100 text-amber-700 px-6 py-2 rounded-full text-md font-bold animate-pulse">
            ⛏️ الجزء الثاني: كنوز الأرض
          </span>
          <h1 className="text-5xl md:text-7xl font-black text-[#1e3a8a] leading-tight">
            المعادن والمواد الخام في وطننا العربي
          </h1>
          <p className="text-2xl text-slate-600 max-w-4xl mx-auto font-bold leading-relaxed">
            اكتشف الثروات المعدنية التي استخرجها الإنسان من باطن أرضنا العربية لصناعة أدواته وبناء حضارته.
          </p>
        </div>

        {/* --- القسم الأول: أهم المعادن --- */}
        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          <div className="bg-white/80 backdrop-blur-md p-10 rounded-[2.5rem] shadow-xl border border-blue-50 flex flex-col justify-center">
            <h2 className="text-3xl font-black text-[#1e40af] mb-8 flex items-center gap-3">
              <span className="bg-blue-100 p-3 rounded-lg">⛏️</span>
              أولاً: أهم المعادن في بلادنا
            </h2>
            <p className="text-slate-700 text-xl leading-relaxed mb-8 font-black">
              حبانا الله بتنوع كبير في المواد الخام والمعادن، مما جعل وطننا العربي مركزاً صناعياً هاماً.
            </p>
            <ul className="space-y-6">
              {[
                { title: "الذهب", desc: "ننتج 3% من الإنتاج العالمي، والسودان ومصر في المقدمة." },
                { title: "الفوسفات", desc: "ننتج ربع الإنتاج العالمي، والمغرب أولى الدول إنتاجاً." },
                { title: "الحديد", desc: "تحتل موريتانيا المرتبة الأولى عربياً في إنتاجه." }
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-4 bg-blue-50/50 p-5 rounded-2xl border border-blue-100 transition-transform hover:scale-[1.02]">
                  <span className="text-3xl text-blue-500 mt-1">✦</span>
                  <p className="text-slate-800 text-xl leading-snug">
                    <strong className="text-blue-900 text-2xl block mb-1">{item.title}:</strong> {item.desc}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* الصورة التوضيحية بتصميم مودرن */}
          <div className="relative group overflow-hidden rounded-[2.5rem] shadow-2xl border-4 border-white h-full flex">
            <img 
              src={IMAGE_URL} 
              alt="المعادن" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
            />
            <div className="absolute bottom-0 right-0 left-0 bg-linear-to-t from-black/90 to-transparent p-6 text-white text-center">
               <p className="font-black text-lg">📸 صورة توضيحية لجمال الثروات المعدنية</p>
            </div>
          </div>
        </div>

        {/* --- القسم الثاني: الاستخدامات والنشاط --- */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-linear-to-br from-slate-50 to-white p-10 rounded-[2.5rem] shadow-lg border border-slate-200">
            <h2 className="text-3xl font-black text-slate-700 mb-8 flex items-center gap-3">
              <span className="bg-slate-200 p-3 rounded-lg">🏗️</span>
              استخدامات المعادن
            </h2>
            <p className="text-slate-700 text-xl font-bold mb-8 italic">لكل معدن دور أساسي في حياتنا اليومية:</p>
            <div className="space-y-6">
               <div className="p-5 bg-white rounded-2xl shadow-sm border border-slate-100">
                  <p className="text-slate-800 text-xl font-black leading-snug">• <span className="text-amber-600">الذهب:</span> صناعة الحلي وعلاج بعض الأمراض.</p>
               </div>
               <div className="p-5 bg-white rounded-2xl shadow-sm border border-slate-100">
                  <p className="text-slate-800 text-xl font-black leading-snug">• <span className="text-emerald-600">الفوسفات:</span> صناعة الأسمدة والمبيدات الحشرية.</p>
               </div>
               <div className="p-5 bg-white rounded-2xl shadow-sm border border-slate-100">
                  <p className="text-slate-800 text-xl font-black leading-snug">• <span className="text-blue-600">الحديد:</span> الصناعات الثقيلة، الكباري، والمنشآت.</p>
               </div>
            </div>
          </div>

          <div className="bg-linear-to-br from-amber-50 to-white p-10 rounded-[2.5rem] shadow-lg border border-amber-100">
            <h2 className="text-3xl font-black text-amber-700 mb-6 flex items-center gap-3">
              <span className="bg-amber-100 p-3 rounded-lg">💡</span>
              نشاط التحدي
            </h2>
            <p className="text-slate-700 text-xl leading-relaxed font-black mb-8">
              تخيل أنك مهندس تعدين! اذكر مثالاً واحداً لكيفية الاستفادة من الفوسفات في زيادة إنتاج المحاصيل الزراعية؟
            </p>
            <div className="p-6 bg-white/80 rounded-3xl border-2 border-dashed border-amber-300">
               <h4 className="font-black text-amber-800 text-xl mb-3">📝 مهمة البحث:</h4>
               <p className="text-lg text-slate-600 font-bold leading-relaxed">
                اكتب في كراستك اسم دولة عربية مشهورة بإنتاج معدن لم نذكره اليوم، وابحث عن أهميته.
               </p>
            </div>
          </div>
        </div>

        {/* --- قسم الفيديو (Video Section) --- */}
        <div className="bg-white p-6 md:p-10 rounded-[3rem] shadow-2xl border border-blue-50 overflow-hidden">
          <h2 className="text-4xl font-black text-[#1e3a8a] mb-10 text-center flex items-center justify-center gap-4">
            <span className="animate-pulse text-red-600 text-5xl">🎬</span>
            رحلة داخل المناجم
          </h2>
          <div className="relative aspect-video rounded-3xl overflow-hidden shadow-inner border-8 border-slate-50 bg-slate-100">
            <iframe
              src={VIDEO_URL}
              title="فيديو تعليمي عن المعادن"
              className="absolute inset-0 w-full h-full"
              allowFullScreen
            ></iframe>
          </div>
        </div>

        {/* --- أزرار التنقل (Navigation) --- */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-10">
          <Link href="/lessons/mining-industry/energy-resources" 
            className="w-full md:w-auto px-12 py-6 rounded-full border-2 border-blue-200 text-blue-700 font-black hover:bg-blue-50 transition-all text-center text-xl shadow-md">
              ← السابق: مصادر الطاقة
          </Link>
          <Link href="/lessons/mining-industry/industry-types" 
            className="w-full md:w-auto px-14 py-6 rounded-full bg-[#60a5fa] text-white font-black hover:bg-[#3b82f6] shadow-xl hover:-translate-y-1 transition-all text-center text-xl">
            التالي: أنواع الصناعة ←
          </Link>
        </div>
      </div>
    </section>
  );
}