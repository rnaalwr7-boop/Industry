export default function AboutPage() {
  const RANA_IMAGE =
    "https://i.pinimg.com/736x/cb/bf/ba/cbbfba0c8f9c1f59e3f945ee33bf2264.jpg";

  const UNIVERSITY_LOGO =
    "https://upload.wikimedia.org/wikipedia/ar/0/03/Ain_Shams_University_Logo.png";

  const FACULTY_LOGO = "https://sedu.asu.edu.eg/images/logo.png";

  const personalInfo = [
    {
      label: "القسم والشعبة",
      value: "تكنولوجيا التعليم - معلم حاسب آلي",
      color: "border-cyan-500 bg-cyan-50 text-cyan-700",
    },
    {
      label: "التخصص الدقيق",
      value: "تربية خاصة",
      color: "border-orange-500 bg-orange-50 text-orange-700",
    },
    {
      label: "الكلية والجامعة",
      value: "التربية النوعية - عين شمس",
      color: "border-green-500 bg-green-50 text-green-700",
    },
    {
      label: "المستوى الدراسي",
      value: "الفرقة الثالثة - 2026",
      color: "border-purple-500 bg-purple-50 text-purple-700",
    },
  ];

  const supervisors = [
    {
      name: "د/ مروة عبد النبي",
      title: "أستاذ دكتور بقسم تكنولوجيا التعليم",
      icon: "👩‍🏫",
    },
    {
      name: "د/ مها محمود",
      title: "أستاذ دكتور بقسم تكنولوجيا التعليم",
      icon: "👩‍🏫",
    },
  ];

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-linear-to-br from-slate-100 via-cyan-50 to-slate-200 py-10 dark:from-slate-950 dark:via-slate-900 dark:to-cyan-950"
    >
      <div className="mx-auto w-full max-w-7xl px-5">
        {/* Header */}
        <section className="overflow-hidden rounded-4xl bg-linear-to-l from-cyan-700 via-blue-700 to-violet-700 p-8 text-white shadow-2xl md:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-3">
            <div className="flex justify-center lg:justify-start">
              <div className="rounded-3xl bg-white/15 p-4 backdrop-blur">
                <img
                  src={UNIVERSITY_LOGO}
                  alt="جامعة عين شمس"
                  className="h-24 w-24 object-contain"
                />
              </div>
            </div>

            <div className="text-center">
              <p className="mx-auto mb-4 w-fit rounded-full bg-white/15 px-5 py-2 text-sm font-black backdrop-blur">
                مشروع مادة تكنولوجيا التعليم
              </p>

              <h1 className="text-4xl font-black leading-normal md:text-6xl">
                بطاقة تعريفية
              </h1>

              <p className="mt-4 text-lg font-bold text-white/90 md:text-xl">
                جامعة عين شمس - كلية التربية النوعية
              </p>
            </div>

            <div className="flex justify-center lg:justify-end">
              <div className="rounded-3xl bg-white/15 p-4 backdrop-blur">
                <img
                  src={FACULTY_LOGO}
                  alt="كلية التربية النوعية"
                  className="h-24 w-24 object-contain"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Main Card */}
        <section className="mt-10 rounded-4xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-white/10 dark:bg-white/10 md:p-10">
          <div className="grid items-center gap-10 lg:grid-cols-3">
            {/* Image */}
            <div className="flex justify-center">
              <div className="rounded-4xl bg-linear-to-br from-cyan-100 via-white to-blue-100 p-4 shadow-xl dark:from-cyan-950 dark:via-slate-900 dark:to-blue-950">
                <img
                  src={RANA_IMAGE}
                  alt="رنا محمد الأمير صالح"
                  className="h-80 w-72 rounded-3xl border-4 border-cyan-600 object-cover shadow-xl"
                />
              </div>
            </div>

            {/* Info */}
            <div className="lg:col-span-2">
              <div className="text-center lg:text-right">
                <p className="mx-auto inline-flex items-center gap-2 rounded-full bg-cyan-100 px-5 py-2 text-sm font-black text-cyan-700 dark:bg-cyan-950/60 dark:text-cyan-100 lg:mx-0">
                  <span>👩‍🎓</span>
                  <span>بيانات الطالبة</span>
                </p>

                <h2 className="mt-5 text-4xl font-black leading-normal text-slate-900 dark:text-white md:text-5xl">
                  رنا محمد الأمير صالح
                </h2>

                <p className="mt-4 text-lg font-bold leading-8 text-slate-600 dark:text-slate-200">
                  بطاقة تعريفية منظمة تعرض بيانات الطالبة والمشروع الدراسي
                  بشكل واضح واحترافي.
                </p>
              </div>

              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                {personalInfo.map((item) => (
                  <div
                    key={item.label}
                    className={`rounded-3xl border-r-4 p-6 shadow-md transition hover:-translate-y-1 hover:shadow-xl dark:border-white/20 dark:bg-white/10 ${item.color}`}
                  >
                    <p className="text-sm font-black">{item.label}</p>

                    <p className="mt-3 text-xl font-black leading-8 text-slate-900 dark:text-white">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Supervisors Section */}
        <section className="mt-10 rounded-4xl border border-slate-200 bg-white p-6 shadow-xl dark:border-white/10 dark:bg-white/10 md:p-10">
          <div className="mb-8 flex flex-col gap-3 text-center md:flex-row md:items-center md:justify-between md:text-right">
            <div>
              <p className="mx-auto inline-flex items-center gap-2 rounded-full bg-blue-100 px-5 py-2 text-sm font-black text-blue-700 dark:bg-blue-950/60 dark:text-blue-100 md:mx-0">
                <span>👨‍🏫</span>
                <span>الإشراف العلمي</span>
              </p>

              <h3 className="mt-4 text-3xl font-black text-slate-900 dark:text-white">
                تحت إشراف أعضاء هيئة التدريس
              </h3>
            </div>

            <p className="text-base font-bold text-slate-500 dark:text-slate-300">
              إشراف أكاديمي على المشروع التعليمي
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {supervisors.map((supervisor) => (
              <div
                key={supervisor.name}
                className="flex items-center gap-5 rounded-4xl border border-cyan-100 bg-cyan-50 p-6 shadow-md transition hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-white/10"
              >
                <div className="grid h-20 w-20 shrink-0 place-items-center rounded-3xl bg-white text-5xl shadow-md dark:bg-white/15">
                  {supervisor.icon}
                </div>

                <div>
                  <p className="text-2xl font-black text-slate-900 dark:text-white">
                    {supervisor.name}
                  </p>

                  <p className="mt-2 text-base font-bold leading-7 text-slate-500 dark:text-slate-300">
                    {supervisor.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Footer Logos */}
        <section className="mt-10 rounded-4xl border border-slate-200 bg-white p-6 shadow-xl dark:border-white/10 dark:bg-white/10 md:p-8">
          <div className="grid items-center gap-8 text-center md:grid-cols-3">
            <div className="flex justify-center">
              <img
                src={UNIVERSITY_LOGO}
                alt="جامعة عين شمس"
                className="h-24 object-contain"
              />
            </div>

            <div>
              <p className="text-3xl font-black text-slate-800 dark:text-white">
                مشروع التخرج الرقمي
              </p>

              <p className="mt-2 text-xl font-bold text-slate-500 dark:text-slate-300">
                2026
              </p>
            </div>

            <div className="flex justify-center">
              <img
                src={FACULTY_LOGO}
                alt="كلية التربية النوعية"
                className="h-24 object-contain"
              />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}