const services = [
  { icon: "01", title: "Qabulni rejalash", text: "Bemorlar navbati, bo'sh vaqtlar va yo'naltirishlarni bitta oqimda boshqarish." },
  { icon: "02", title: "Hamshira checklist", text: "Bosim, puls, harorat, allergiya va dorilarni qabul oldidan tez qayd etish." },
  { icon: "03", title: "Eslatma tizimi", text: "Qabul, tahlil va dori qabul qilish bo'yicha avtomatik eslatmalar." },
  { icon: "04", title: "Shifokor yo'nalishlari", text: "Mutaxassis, tajriba, ish vaqti va qabul narxi bo'yicha aniq filterlar." }
];

const doctors = [
  { id: 1, name: "Dildora Yuldosheva", specialty: "Hamshira koordinatori", department: "Triage", experience: "15 yil", rating: 4.9, shift: "08:00 - 16:00", bio: "Bemor oqimini tartibga solish va qabul oldi ko'rsatkichlarini tez to'plash bo'yicha yetakchi mutaxassis.", accent: ["#0f766e", "#0891b2"], focus: "Triage boshqaruvi", branchId: "yunusobod", price: "120 000 so'm", languages: ["UZ", "RU"], urgencyTags: ["today", "fast"], profileBullets: ["Qabul oldi ma'lumotlarini 7 daqiqada tayyorlaydi", "Hamshira oqimini tartiblaydi", "Navbatni tez optimallashtiradi"], review: "Navbat va qabul oldi jarayoni ancha tartibli bo'ldi." },
  { id: 5, name: "Alisher To'xtayev", specialty: "Nevrolog", department: "Diagnostika", experience: "14 yil", rating: 4.8, shift: "11:00 - 19:00", bio: "Asab tizimi bilan bog'liq muammolar uchun zamonaviy tekshiruv protokollarini qo'llaydi.", accent: ["#1d4ed8", "#0f766e"], focus: "Neuro consult", branchId: "chilonzor", price: "240 000 so'm", languages: ["UZ", "RU"], urgencyTags: ["fast"], profileBullets: ["Nevrologik screening", "Diagnostika bo'yicha aniq yo'nalish", "Murakkab simptomlarni tahlil qilish"], review: "Uzoq davom etgan og'riq sababini topishda yordam berdi." },
  { id: 2, name: "Aziza Rahimova", specialty: "Kardiolog", department: "Yurak markazi", experience: "12 yil", rating: 4.8, shift: "09:00 - 17:00", bio: "Qon bosimi monitoringi va yurak muammolarini erta aniqlash dasturlarini yuritadi.", accent: ["#2563eb", "#06b6d4"], focus: "Cardio check", branchId: "chilonzor", price: "220 000 so'm", languages: ["UZ", "RU", "EN"], urgencyTags: ["today", "fast"], profileBullets: ["EKG va bosim monitoringi", "Yurak xavflarini erta baholash", "Qisqa kutish bilan konsultatsiya"], review: "Tashxisni juda tushunarli qilib berdi va tez qabul qildi." },
  { id: 3, name: "Jasur Ismoilov", specialty: "Terapevt", department: "Umumiy qabul", experience: "10 yil", rating: 4.7, shift: "10:00 - 18:00", bio: "Birlamchi ko'rik, analiz yo'nalishi va davolash marshrutini aniqlashga ixtisoslashgan.", accent: ["#7c3aed", "#2563eb"], focus: "Primary care", branchId: "yunusobod", price: "160 000 so'm", languages: ["UZ", "RU"], urgencyTags: ["fast"], profileBullets: ["Birlamchi ko'rik", "Analiz yo'nalishi", "Davolash marshruti"], review: "Bir qabuldayoq keyingi qadamlar aniq bo'ldi." },
  { id: 4, name: "Dilnoza Karimova", specialty: "Stamatolog", department: "Tish shfokori", experience: "5 yil", rating: 4.5, shift: "08:30 - 15:30", bio: "Tish shifokori, og‘iz va tish salomatligi bo‘yicha kompleks yondashuv olib boradi.", accent: ["#ffb700ff", "#0095d4ff"], focus: "Tish doctori", branchId: "sergeli", price: "180 000 so'm", languages: ["UZ", "RU"], urgencyTags: ["kids", "today"], profileBullets: ["Bolalar ko'rigi", "Tish quyish", "Ota-onalar uchun aniq tavsiyalar"], review: "Farzandimizni juda yaxshi ko'rikdan o'tkazdi." },
  { id: 5, name: "Alisher Boburov", specialty: "Oftalmolog", department: "Diagnostika", experience: "10 yil", rating: 4.8, shift: "11:00 - 19:00", bio: "Ko‘z kasalliklarini davolash va operatsiya qilish.", accent: ["#fbfbfbff", "#0dff00ff"], focus: "Ko‘z kasalliklari konsultatsiyasi", branchId: "chilonzor", price: "240 000 so'm", languages: ["UZ", "RU"], urgencyTags: ["fast"], profileBullets: ["Ko‘z tekshiruvi (screening)", "Aniq diagnostika va tashxis qo‘yish", "Ko‘z bilan bog‘liq murakkab holatlarni tahlil qilish"], review: "Ko‘z muammosining sababini aniqlashda katta yordam berdi." },  { id: 6, name: "Malika Tursunova", specialty: "Ginekolog", department: "Ayollar salomatligi", experience: "11 yil", rating: 5.0, shift: "09:00 - 17:30", bio: "Homiladorlik kuzatuvi va ayollar salomatligi bo'yicha kompleks yondashuv olib boradi.", accent: ["#be185d", "#ec4899"], focus: "Women's care", branchId: "sergeli", price: "230 000 so'm", languages: ["UZ", "RU", "EN"], urgencyTags: ["women", "today"], profileBullets: ["Homiladorlik kuzatuvi", "Profilaktik ko'rik", "Ayollar salomatligi bo'yicha reja"], review: "Qabul juda muloyim va professional o'tdi." },
  { id: 7, name: "Shahnoza Karimova", specialty: "Pediatr", department: "Bolalar bo'limi", experience: "9 yil", rating: 4.9, shift: "08:30 - 15:30", bio: "Bolalar ko'rigi, emlash rejalari va ota-onalar bilan tushunarli muloqotga kuchli.", accent: ["#db2777", "#f97316"], focus: "Kids health", branchId: "sergeli", price: "180 000 so'm", languages: ["UZ", "RU"], urgencyTags: ["kids", "today"], profileBullets: ["Bolalar ko'rigi", "Emlash rejasi", "Ota-onalar uchun aniq tavsiyalar"], review: "Farzandimizni juda yaxshi ko'rikdan o'tkazdi." },
  { id: 8, name: "Bekzod Islomov", specialty: "Travmatolog", department: "travma", experience: "9 yil", rating: 4.9, shift: "08:30 - 15:30", bio: "oyoq qo'l singanlarni davolaydi.", accent: ["#000000ff", "#f97316"], focus: "Travma health", branchId: "sergeli", price: "180 000 so'm", languages: ["UZ", "RU"], urgencyTags: ["travma", "today"], profileBullets: ["Bolalar ko'rigi", "Emlash rejasi", "Ota-onalar uchun aniq tavsiyalar"], review: "Farzandimizni juda yaxshi ko'rikdan o'tkazdi." },


];

const reviews = [
  { name: "Madina, 27 yosh", title: "Tez yozilish", text: "Shifokorni topish, vaqtni tanlash va tasdiq olish juda oson bo'ldi.", score: "4.9/5" },
  { name: "Akmal, 34 yosh", title: "Aniq yo'naltirish", text: "Qaysi bo'limga borishni bilmasdim, filter va tavsiyalar juda qo'l keldi.", score: "4.8/5" },
  { name: "Dilnoza, 31 yosh", title: "Telegram tasdiq foydali", text: "Yozilganimdan keyin eslatma va qabul ma'lumoti bir joyda ko'rindi.", score: "5.0/5" }
];

const branches = [
  { id: "yunusobod", name: "Yunusobod filiali", address: "Yunusobod tumani, 9-mavze", hours: "Du - Sha 08:00 - 20:00", mapQuery: "Yunusobod Tashkent", phone: "+998 90 777 22 11" },
  { id: "chilonzor", name: "Chilonzor filiali", address: "Chilonzor tumani, Bunyodkor ko'chasi", hours: "Du - Ya 09:00 - 21:00", mapQuery: "Chilonzor Tashkent", phone: "+998 90 777 22 22" },
  { id: "sergeli", name: "Sergeli filiali", address: "Sergeli tumani, Yangi hayot ko'chasi", hours: "Du - Sha 08:30 - 19:00", mapQuery: "Sergeli Tashkent", phone: "+998 90 777 22 33" }
];

const faqs = [
  { q: "Qabulni oldindan band qilish shartmi?", a: "Ha. Onlayn yozilish qabulni tartibli qiladi va hamshira uchun kutish vaqtini kamaytiradi." },
  { q: "Hamshira panelida nimalar ko'rinadi?", a: "Bugungi navbat, bemor holati, triage yozuvlari, eslatmalar va tezkor kontaktlar." },
  { q: "Saytni real klinikada ishlatish mumkinmi?", a: "Frontend tayyor. Real klinikaga joriy qilish uchun autentifikatsiya, server va ma'lumotlar bazasi qo'shiladi." }
];

const translations = {
  uz: {
    pageTitles: { home: "Doctor.uz | Zamonaviy tibbiy platforma", services: "Xizmatlar | Doctor.uz", doctors: "Shifokorlar | Doctor.uz", booking: "Online yozilish | Doctor.uz", contact: "Kontakt | Doctor.uz", cabinet: "Shaxsiy kabinet | Doctor.uz" },
    nav: { home: "Bosh sahifa", services: "Xizmatlar", doctors: "Shifokorlar", booking: "Online yozilish", contact: "Kontakt", cabinet: "Kabinet" },
    chrome: { tagline: "Hamshira uchun qulay klinika platformasi", footerTitle: "Hamshira ishini tezlashtiradigan, bemorga esa tartibli tajriba beradigan sayt.", footerText: "Bu frontend klinika sayti, nurse workflow va online yozilish oqimini birlashtiradigan professional start nuqta sifatida yig'ildi.", sections: "Bo'limlar", quickContact: "Tezkor aloqa", sticky: "Qabulga yozilish", menuAria: "Menyuni ochish" },
    home: { detail: "Batafsil", book: "Shu shifokorga yozilish" },
    doctors: { title: "Bemor uchun to'g'ri shifokorni tez toping", description: "Filterlar bemorni chalkashtirmaydi, aksincha to'g'ri yo'naltiradi. Shu narsa hamshira yukini ham kamaytiradi.", searchPlaceholder: "Ism, yo'nalish yoki bio bo'yicha qidiring", allDepartments: "Barchasi", noResults: "Mos shifokor topilmadi. Filterlarni kengaytirib ko'ring.", quick: { all: "Barchasi", today: "Bugun bo'sh", fast: "Tez qabul", women: "Ayollar uchun", kids: "Bolalar uchun" } },
    booking: { title: "Bemor qabulini 1 daqiqada band qiling", description: "Bosqichma-bosqich oqim bilan filial, shifokor, sana va aloqa usulini aniq tanlang.", sidebarTitle: "Joriy booking oqimi", steps: ["Filial va shifokor", "Sana va vaqt", "Bemor ma'lumoti", "Tasdiqlash"], chooseBranch: "1. Filialni tanlang", chooseDoctor: "2. Mutaxassisni tanlang", chooseDate: "3. Sana va bo'sh slot", patientInfo: "4. Bemor ma'lumotlari", summary: "Tasdiqlash oynasi", availableSlots: "Bo'sh vaqtlar", noSlots: "Bu sana uchun bo'sh slot qolmagan.", patientName: "Bemor ismi va familiyasi", phone: "Telefon raqami", reasonPlaceholder: "Asosiy shikoyat yoki konsultatsiya sababi", notifications: "Tasdiq qayerga yuborilsin?", sms: "SMS", telegram: "Telegram", next: "Keyingi qadam", back: "Orqaga", confirm: "Qabulni tasdiqlash", selectedDoctor: "Tanlangan shifokor", selectedBranch: "Tanlangan filial", recentBookings: "So'nggi bookinglar", noBookings: "Hozircha booking yo'q. Bosqichlarni to'ldiring va bu yerda ko'rasiz.", saved: "Qabul muvaffaqiyatli band qilindi.", sent: "Tasdiq SMS va Telegram tayyor holatda saqlandi.", cabinet: "Kabinetga o'tish", branchMap: "Filial xaritasi" },
    contact: { title: "Bog'lanish, navbatchi liniya va klinika savollari", mapTitle: "Qaysi filial sizga qulayligini tanlang" },
    modal: { experience: "Tajriba", branch: "Filial", price: "Qabul narxi", languages: "Tillar", reviews: "Bemor fikri", book: "Qabulga yozilish", close: "Yopish", features: "Mutaxassis afzalliklari" }
  },
  ru: {
    pageTitles: { home: "Doctor.uz | Современная медицинская платформа", services: "Услуги | Doctor.uz", doctors: "Врачи | Doctor.uz", booking: "Онлайн запись | Doctor.uz", contact: "Контакты | Doctor.uz", cabinet: "Личный кабинет | Doctor.uz" },
    nav: { home: "Главная", services: "Услуги", doctors: "Врачи", booking: "Онлайн запись", contact: "Контакты", cabinet: "Кабинет" },
    chrome: { tagline: "Удобная платформа клиники для медсестры", footerTitle: "Сайт, который ускоряет работу медсестры и упорядочивает путь пациента.", footerText: "Этот frontend объединяет nurse workflow и онлайн запись в один понятный поток.", sections: "Разделы", quickContact: "Быстрый контакт", sticky: "Записаться", menuAria: "Открыть меню" },
    home: { detail: "Подробнее", book: "Записаться к врачу" },
    doctors: { title: "Быстро найдите подходящего врача", description: "Фильтры не путают пациента, а помогают быстрее попасть к нужному специалисту.", searchPlaceholder: "Поиск по имени, направлению или описанию", allDepartments: "Все отделения", noResults: "Подходящий врач не найден. Попробуйте расширить фильтры.", quick: { all: "Все", today: "Есть сегодня", fast: "Быстрый прием", women: "Для женщин", kids: "Для детей" } },
    booking: { title: "Запишите пациента за 1 минуту", description: "Пошаговый поток помогает выбрать филиал, врача, дату и способ подтверждения.", sidebarTitle: "Текущий поток записей", steps: ["Филиал и врач", "Дата и время", "Данные пациента", "Подтверждение"], chooseBranch: "1. Выберите филиал", chooseDoctor: "2. Выберите врача", chooseDate: "3. Дата и свободное время", patientInfo: "4. Данные пациента", summary: "Окно подтверждения", availableSlots: "Свободные слоты", noSlots: "На эту дату свободных слотов не осталось.", patientName: "Имя и фамилия пациента", phone: "Телефон", reasonPlaceholder: "Основная жалоба или причина консультации", notifications: "Куда отправить подтверждение?", sms: "SMS", telegram: "Telegram", next: "Далее", back: "Назад", confirm: "Подтвердить запись", selectedDoctor: "Выбранный врач", selectedBranch: "Выбранный филиал", recentBookings: "Последние записи", noBookings: "Пока нет записей. Заполните шаги и они появятся здесь.", saved: "Запись успешно оформлена.", sent: "Подтверждение для SMS и Telegram сохранено.", cabinet: "Перейти в кабинет", branchMap: "Карта филиала" },
    contact: { title: "Связь, дежурная линия и вопросы о клинике", mapTitle: "Выберите филиал, который вам удобен" },
    modal: { experience: "Опыт", branch: "Филиал", price: "Стоимость приема", languages: "Языки", reviews: "Отзыв пациента", book: "Записаться", close: "Закрыть", features: "Преимущества врача" }
  },
  en: {
    pageTitles: { home: "Doctor.uz | Modern Medical Platform", services: "Services | Doctor.uz", doctors: "Doctors | Doctor.uz", booking: "Online Booking | Doctor.uz", contact: "Contact | Doctor.uz", cabinet: "Cabinet | Doctor.uz" },
    nav: { home: "Home", services: "Services", doctors: "Doctors", booking: "Booking", contact: "Contact", cabinet: "Cabinet" },
    chrome: { tagline: "Clinic platform designed for nurses and patients", footerTitle: "A site that speeds up nurse workflow and gives patients a clear journey.", footerText: "This frontend combines nurse workflow and online booking into one practical flow.", sections: "Sections", quickContact: "Quick contact", sticky: "Book now", menuAria: "Open menu" },
    home: { detail: "Details", book: "Book this doctor" },
    doctors: { title: "Find the right doctor faster", description: "Filters reduce confusion and help patients reach the right specialist sooner.", searchPlaceholder: "Search by name, specialty, or bio", allDepartments: "All departments", noResults: "No matching doctor found. Try broader filters.", quick: { all: "All", today: "Available today", fast: "Fast consult", women: "Women's care", kids: "Kids care" } },
    booking: { title: "Book a patient visit in 1 minute", description: "Use a step-by-step flow to choose branch, doctor, date, and confirmation channel.", sidebarTitle: "Current booking flow", steps: ["Branch and doctor", "Date and time", "Patient details", "Confirmation"], chooseBranch: "1. Choose a branch", chooseDoctor: "2. Choose a doctor", chooseDate: "3. Pick date and free slot", patientInfo: "4. Patient details", summary: "Confirmation", availableSlots: "Available slots", noSlots: "No free slots remain for this date.", patientName: "Patient full name", phone: "Phone number", reasonPlaceholder: "Main complaint or consultation reason", notifications: "Where should we send confirmation?", sms: "SMS", telegram: "Telegram", next: "Next", back: "Back", confirm: "Confirm booking", selectedDoctor: "Selected doctor", selectedBranch: "Selected branch", recentBookings: "Recent bookings", noBookings: "No bookings yet. Complete the steps and they will appear here.", saved: "Booking confirmed successfully.", sent: "SMS and Telegram confirmation draft saved.", cabinet: "Open cabinet", branchMap: "Branch map" },
    contact: { title: "Contact, hotline, and clinic support", mapTitle: "Choose the branch that works best for you" },
    modal: { experience: "Experience", branch: "Branch", price: "Consultation fee", languages: "Languages", reviews: "Patient review", book: "Book appointment", close: "Close", features: "Doctor highlights" }
  }
};

const navItems = [
  { key: "home", href: "index.html" },
  { key: "services", href: "xizmatlar.html" },
  { key: "doctors", href: "shifokorlar.html" },
  { key: "booking", href: "onlineyozilish.html" },
  { key: "contact", href: "kontakt.html" },
  { key: "cabinet", href: "shaxsiy.html" }
];

const phoneNumber = "+998 90 777 10 10";
const supportedLocales = ["uz", "ru", "en"];
const currentLocale = supportedLocales.includes(localStorage.getItem("doctorLocale")) ? localStorage.getItem("doctorLocale") : "uz";

const state = {
  doctorUrgency: "all",
  bookingStep: 1,
  bookingBranchId: localStorage.getItem("selectedBranchId") || branches[0].id,
  bookingDoctorId: Number(localStorage.getItem("selectedDoctorId")) || doctors[0].id,
  bookingDate: "",
  bookingTime: "",
  bookingName: "",
  bookingPhone: "",
  bookingReason: "",
  bookingNotifications: ["sms", "telegram"],
  contactBranchId: branches[0].id
};

document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page || "home";
  document.title = t(`pageTitles.${page}`);
  document.documentElement.lang = currentLocale;
  renderChrome(page);
  applyPageCopy(page);
  setupHeaderState();
  setupRevealAnimations();
  setupHeroScene();
  setupGlobalHandlers();
  renderServicesPreview();
  renderHomeDoctorsPreview();
  renderHomeReviews();
  renderDoctors();
  setupBookingForm();
  setupContactForm();
  renderCabinet();
  renderFaqs();
  renderContactBranches();
});

function t(path) {
  const parts = path.split(".");
  let current = translations[currentLocale];
  for (const part of parts) current = current?.[part];
  return current ?? path;
}

function getDoctorById(id) {
  return doctors.find((doctor) => doctor.id === Number(id)) || doctors[0];
}

function getBranchById(id) {
  return branches.find((branch) => branch.id === id) || branches[0];
}

function getBranchMapEmbed(query) {
  return `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;
}

function getAppointments() {
  return JSON.parse(localStorage.getItem("appointments") || "[]");
}

function setupGlobalHandlers() {
  document.addEventListener("click", (event) => {
    const langButton = event.target.closest("[data-lang]");
    if (langButton) {
      localStorage.setItem("doctorLocale", langButton.dataset.lang);
      window.location.reload();
      return;
    }

    const modalOpen = event.target.closest("[data-open-doctor]");
    if (modalOpen) {
      openDoctorModal(modalOpen.dataset.openDoctor);
      return;
    }

    const bookDoctor = event.target.closest("[data-book-doctor]");
    if (bookDoctor) {
      const doctorId = Number(bookDoctor.dataset.bookDoctor);
      const doctor = getDoctorById(doctorId);
      localStorage.setItem("selectedDoctorId", String(doctorId));
      localStorage.setItem("selectedBranchId", doctor.branchId);
      window.location.href = "onlineyozilish.html";
      return;
    }

    if (event.target.closest("[data-close-modal]") || event.target.classList.contains("modal-backdrop")) {
      closeDoctorModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeDoctorModal();
  });
}

function renderChrome(page) {
  const headerTarget = document.querySelector("[data-site-header]");
  const footerTarget = document.querySelector("[data-site-footer]");

  if (headerTarget) {
    headerTarget.innerHTML = `
      <header class="site-header fixed inset-x-0 top-0 z-50 transition-all duration-300">
        <div class="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <a href="index.html" class="flex items-center gap-3">
            <span class="grid h-11 w-11 place-items-center rounded-2xl bg-slate-950 text-lg font-black text-white shadow-lg shadow-cyan-500/20">D</span>
            <div>
              <p class="text-lg font-black tracking-tight text-slate-950">Doctor.uz</p>
              <p class="text-xs font-medium text-slate-500">${t("chrome.tagline")}</p>
            </div>
          </a>
          <div class="hidden items-center gap-2 lg:flex">
            <div class="lang-switcher">
              ${supportedLocales.map((locale) => `<button type="button" data-lang="${locale}" class="lang-chip ${locale === currentLocale ? "is-active" : ""}">${locale.toUpperCase()}</button>`).join("")}
            </div>
            <nav class="flex items-center gap-2">
              ${navItems.map((item) => `<a href="${item.href}" class="rounded-full px-4 py-2 text-sm font-semibold transition ${item.key === page ? "bg-slate-950 text-white" : "text-slate-700 hover:bg-white/80"}">${t(`nav.${item.key}`)}</a>`).join("")}
            </nav>
            <a href="tel:${phoneNumber.replace(/\s+/g, "")}" class="btn-secondary">${phoneNumber}</a>
          </div>
          <button id="mobile-toggle" class="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white/80 text-slate-900 lg:hidden" aria-label="${t("chrome.menuAria")}">
            <span class="text-2xl leading-none">+</span>
          </button>
        </div>
        <div id="mobile-nav" class="mx-4 hidden rounded-[2rem] border border-slate-200 bg-white/95 p-4 shadow-2xl shadow-slate-950/10 lg:hidden">
          <div class="flex flex-col gap-2">
            <div class="lang-switcher mobile-lang">
              ${supportedLocales.map((locale) => `<button type="button" data-lang="${locale}" class="lang-chip ${locale === currentLocale ? "is-active" : ""}">${locale.toUpperCase()}</button>`).join("")}
            </div>
            ${navItems.map((item) => `<a href="${item.href}" class="rounded-2xl px-4 py-3 text-sm font-semibold ${item.key === page ? "bg-slate-950 text-white" : "bg-slate-50 text-slate-700"}">${t(`nav.${item.key}`)}</a>`).join("")}
            <a href="tel:${phoneNumber.replace(/\s+/g, "")}" class="btn-primary mt-2">${phoneNumber}</a>
          </div>
        </div>
      </header>
    `;
  }

  if (footerTarget) {
    footerTarget.innerHTML = `
      <footer class="mt-24 border-t border-white/60 bg-slate-950 pb-24 text-slate-200 lg:pb-0">
        <div class="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.3fr_1fr_1fr] lg:px-8">
          <div>
            <p class="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">Doctor.uz</p>
            <h3 class="mt-4 max-w-md text-3xl font-black tracking-tight text-white">${t("chrome.footerTitle")}</h3>
            <p class="mt-4 max-w-xl text-sm leading-7 text-slate-400">${t("chrome.footerText")}</p>
          </div>
          <div>
            <p class="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">${t("chrome.sections")}</p>
            <div class="mt-4 grid gap-3 text-sm text-slate-300">
              ${navItems.map((item) => `<a href="${item.href}" class="transition hover:text-white">${t(`nav.${item.key}`)}</a>`).join("")}
            </div>
          </div>
          <div>
            <p class="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">${t("chrome.quickContact")}</p>
            <div class="mt-4 grid gap-3 text-sm text-slate-300">
              <a href="tel:${phoneNumber.replace(/\s+/g, "")}" class="transition hover:text-white">${phoneNumber}</a>
              <a href="mailto:hello@doctor.uz" class="transition hover:text-white">hello@doctor.uz</a>
              <p>Toshkent shahri, Yunusobod tumani</p>
              <p>Du - Sha 08:00 - 20:00</p>
            </div>
          </div>
        </div>
      </footer>
      <a href="onlineyozilish.html" class="mobile-sticky-cta lg:hidden">${t("chrome.sticky")}</a>
      <div id="doctor-modal" class="modal-backdrop hidden">
        <div class="modal-card glass-card">
          <button type="button" class="modal-close" data-close-modal>${t("modal.close")}</button>
          <div id="doctor-modal-content"></div>
        </div>
      </div>
    `;
  }

  const toggle = document.getElementById("mobile-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  if (toggle && mobileNav) {
    toggle.addEventListener("click", () => mobileNav.classList.toggle("hidden"));
  }
}

function applyPageCopy(page) {
  document.title = t(`pageTitles.${page}`);
  document.getElementById("doctors-page-title")?.replaceChildren(document.createTextNode(t("doctors.title")));
  document.getElementById("doctors-page-description")?.replaceChildren(document.createTextNode(t("doctors.description")));
  const doctorSearch = document.getElementById("doctor-search");
  if (doctorSearch) doctorSearch.placeholder = t("doctors.searchPlaceholder");

  document.getElementById("booking-page-title")?.replaceChildren(document.createTextNode(t("booking.title")));
  document.getElementById("booking-page-description")?.replaceChildren(document.createTextNode(t("booking.description")));
  document.getElementById("booking-sidebar-title")?.replaceChildren(document.createTextNode(t("booking.sidebarTitle")));

  document.getElementById("contact-page-title")?.replaceChildren(document.createTextNode(t("contact.title")));
  document.getElementById("contact-map-title")?.replaceChildren(document.createTextNode(t("contact.mapTitle")));
}

function setupHeaderState() {
  const header = document.querySelector(".site-header");
  if (!header) return;
  const sync = () => header.classList.toggle("scrolled", window.scrollY > 12);
  sync();
  window.addEventListener("scroll", sync);
}

function setupRevealAnimations() {
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    document.querySelectorAll("[data-reveal]").forEach((element) => {
      gsap.to(element, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: element, start: "top 86%" } });
    });
    return;
  }
  document.querySelectorAll("[data-reveal]").forEach((element) => {
    element.style.opacity = "1";
    element.style.transform = "translateY(0)";
  });
}

function setupHeroScene() {
  const sceneHost = document.getElementById("hero-scene");
  if (!sceneHost || !window.THREE) return;

  const width = sceneHost.clientWidth;
  const height = sceneHost.clientHeight;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
  camera.position.z = 7;
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  sceneHost.appendChild(renderer.domElement);

  const ambient = new THREE.AmbientLight(0xffffff, 0.9);
  const point = new THREE.PointLight(0x67e8f9, 1.7, 100);
  point.position.set(4, 4, 6);
  scene.add(ambient, point);

  const torus = new THREE.Mesh(new THREE.TorusKnotGeometry(1.2, 0.38, 220, 32), new THREE.MeshPhysicalMaterial({ color: 0x0891b2, emissive: 0x0f766e, roughness: 0.18, metalness: 0.42, clearcoat: 1, clearcoatRoughness: 0.15 }));
  const ring = new THREE.Mesh(new THREE.TorusGeometry(2.35, 0.04, 16, 200), new THREE.MeshBasicMaterial({ color: 0x99f6e4, transparent: true, opacity: 0.6 }));
  ring.rotation.x = Math.PI / 2.3;

  const particles = new THREE.Points(new THREE.BufferGeometry(), new THREE.PointsMaterial({ color: 0xffffff, size: 0.035 }));
  const vertices = [];
  for (let i = 0; i < 240; i += 1) vertices.push((Math.random() - 0.5) * 7, (Math.random() - 0.5) * 7, (Math.random() - 0.5) * 7);
  particles.geometry.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));
  scene.add(torus, ring, particles);

  const animate = () => {
    torus.rotation.x += 0.006;
    torus.rotation.y += 0.01;
    ring.rotation.z += 0.004;
    particles.rotation.y += 0.0016;
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  };
  animate();

  window.addEventListener("resize", () => {
    const nextWidth = sceneHost.clientWidth;
    const nextHeight = sceneHost.clientHeight;
    camera.aspect = nextWidth / nextHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(nextWidth, nextHeight);
  });
}

function getDoctorImage(doctor) {
  const initials = doctor.name.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase();
  const [start, end] = doctor.accent;
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 320">
      <defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="${start}" /><stop offset="100%" stop-color="${end}" /></linearGradient></defs>
      <rect width="480" height="320" rx="40" fill="url(#g)" />
      <circle cx="240" cy="124" r="64" fill="rgba(255,255,255,0.18)" />
      <path d="M140 274c18-54 58-82 100-82s82 28 100 82" fill="rgba(255,255,255,0.22)" />
      <text x="50%" y="55%" text-anchor="middle" fill="white" font-family="Manrope, Arial, sans-serif" font-size="72" font-weight="800">${initials}</text>
      <text x="50%" y="87%" text-anchor="middle" fill="rgba(255,255,255,0.85)" font-family="Manrope, Arial, sans-serif" font-size="22" font-weight="700">${doctor.focus}</text>
    </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function renderServicesPreview() {
  const target = document.getElementById("services-preview");
  if (!target) return;

  target.innerHTML = services.map((service) => `
    <article class="glass-card rounded-[2rem] p-6" data-reveal>
      <div class="mb-5 inline-flex rounded-full bg-cyan-100 px-3 py-1 text-sm font-black text-cyan-700">${service.icon}</div>
      <h3 class="text-2xl font-black tracking-tight text-slate-950">${service.title}</h3>
      <p class="mt-3 text-sm leading-7 text-slate-600">${service.text}</p>
    </article>
  `).join("");

  setupRevealAnimations();
}

function createDoctorCard(doctor, compact = false) {
  return `
    <article class="glass-card ${compact ? "home-doctor-card" : ""} rounded-[2rem] p-6" data-reveal>
      <div class="doctor-media ${compact ? "home-doctor-media" : ""}">
        <img src="${getDoctorImage(doctor)}" alt="${doctor.name}" class="doctor-photo">
        <div class="doctor-media-badge">
          <span class="page-dot"></span>
          ${doctor.focus}
        </div>
      </div>
      <div class="flex items-start justify-between gap-4">
        <div>
          <p class="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-600">${doctor.department}</p>
          <h3 class="mt-3 text-2xl font-black tracking-tight text-slate-950">${doctor.name}</h3>
          <p class="mt-1 text-sm font-semibold text-slate-500">${doctor.specialty}</p>
        </div>
        <div class="metric-ring grid h-14 w-14 place-items-center rounded-2xl bg-slate-950 text-sm font-black text-white">${doctor.rating}</div>
      </div>
      <p class="mt-5 text-sm leading-7 text-slate-600">${doctor.bio}</p>
      <div class="mt-6 flex flex-wrap gap-3">
        <span class="doctor-chip">${doctor.experience}</span>
        <span class="doctor-chip">${doctor.shift}</span>
        <span class="doctor-chip">${doctor.price}</span>
      </div>
      <div class="mt-6 flex flex-wrap gap-3">
        <button type="button" class="btn-secondary" data-open-doctor="${doctor.id}">${t("home.detail")}</button>
        <button type="button" class="btn-primary" data-book-doctor="${doctor.id}">${t("home.book")}</button>
      </div>
    </article>
  `;
}

function renderHomeDoctorsPreview() {
  const target = document.getElementById("home-doctors-preview");
  if (!target) return;
  target.innerHTML = doctors.slice(0, 3).map((doctor) => createDoctorCard(doctor, true)).join("");
  setupRevealAnimations();
}

function renderHomeReviews() {
  const target = document.getElementById("reviews-preview");
  if (!target) return;

  target.innerHTML = reviews.map((review) => `
    <article class="glass-card review-card rounded-[2rem] p-6" data-reveal>
      <div class="flex items-center justify-between gap-4">
        <div>
          <p class="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-600">${review.title}</p>
          <h3 class="mt-3 text-2xl font-black tracking-tight text-slate-950">${review.name}</h3>
        </div>
        <div class="rounded-full bg-slate-950 px-4 py-2 text-sm font-black text-white">${review.score}</div>
      </div>
      <p class="mt-5 text-sm leading-7 text-slate-600">${review.text}</p>
    </article>
  `).join("");

  setupRevealAnimations();
}

function getDoctorSuggestions(term) {
  if (!term) return [];
  return doctors.filter((doctor) => `${doctor.name} ${doctor.specialty} ${doctor.bio}`.toLowerCase().includes(term.toLowerCase())).slice(0, 5);
}

function renderDoctors() {
  const list = document.getElementById("doctor-list");
  if (!list) return;

  const searchInput = document.getElementById("doctor-search");
  const departmentSelect = document.getElementById("department-filter");
  const suggestionTarget = document.getElementById("doctor-suggestions");
  const quickFilterTarget = document.getElementById("doctor-quick-filters");
  const allDepartmentsLabel = t("doctors.allDepartments");
  const departments = [allDepartmentsLabel, ...new Set(doctors.map((doctor) => doctor.department))];

  if (departmentSelect) {
    departmentSelect.innerHTML = departments.map((department) => `<option value="${department}">${department}</option>`).join("");
  }

  const renderQuickFilters = () => {
    if (!quickFilterTarget) return;
    const options = ["all", "today", "fast", "women", "kids"];
    quickFilterTarget.innerHTML = options.map((option) => `
      <button type="button" class="quick-filter-chip ${state.doctorUrgency === option ? "is-active" : ""}" data-urgency="${option}">
        ${t(`doctors.quick.${option}`)}
      </button>
    `).join("");

    quickFilterTarget.querySelectorAll("[data-urgency]").forEach((button) => {
      button.addEventListener("click", () => {
        state.doctorUrgency = button.dataset.urgency;
        draw();
      });
    });
  };

  const renderSuggestions = (term) => {
    if (!suggestionTarget) return;
    const suggestions = getDoctorSuggestions(term);
    suggestionTarget.innerHTML = suggestions.map((doctor) => `
      <button type="button" class="suggestion-card" data-suggestion-id="${doctor.id}">
        <span class="font-bold text-slate-950">${doctor.name}</span>
        <span class="text-sm text-slate-500">${doctor.specialty}</span>
      </button>
    `).join("");
    suggestionTarget.classList.toggle("hidden", suggestions.length === 0);

    suggestionTarget.querySelectorAll("[data-suggestion-id]").forEach((button) => {
      button.addEventListener("click", () => {
        const doctor = getDoctorById(button.dataset.suggestionId);
        if (searchInput) searchInput.value = doctor.name;
        suggestionTarget.classList.add("hidden");
        draw();
      });
    });
  };

  const draw = () => {
    const term = (searchInput?.value || "").trim().toLowerCase();
    const department = departmentSelect?.value || allDepartmentsLabel;

    const filtered = doctors.filter((doctor) => {
      const matchesText = `${doctor.name} ${doctor.specialty} ${doctor.bio}`.toLowerCase().includes(term);
      const matchesDepartment = department === allDepartmentsLabel || doctor.department === department;
      const matchesUrgency = state.doctorUrgency === "all" || doctor.urgencyTags.includes(state.doctorUrgency);
      return matchesText && matchesDepartment && matchesUrgency;
    });

    list.innerHTML = filtered.length
      ? filtered.map((doctor) => createDoctorCard(doctor)).join("")
      : `<div class="glass-card col-span-full rounded-[2rem] p-8 text-sm text-slate-600">${t("doctors.noResults")}</div>`;

    renderQuickFilters();
    renderSuggestions(term);
    setupRevealAnimations();
  };

  searchInput?.addEventListener("input", draw);
  searchInput?.addEventListener("focus", draw);
  departmentSelect?.addEventListener("change", draw);
  document.addEventListener("click", (event) => {
    if (!event.target.closest("#doctor-search") && !event.target.closest("#doctor-suggestions")) suggestionTarget?.classList.add("hidden");
  });

  draw();
}

function openDoctorModal(doctorId) {
  const doctor = getDoctorById(doctorId);
  const modal = document.getElementById("doctor-modal");
  const content = document.getElementById("doctor-modal-content");
  if (!modal || !content) return;

  content.innerHTML = `
    <div class="doctor-modal-grid">
      <div class="doctor-media modal-doctor-media">
        <img src="${getDoctorImage(doctor)}" alt="${doctor.name}" class="doctor-photo">
        <div class="doctor-media-badge">
          <span class="page-dot"></span>
          ${doctor.focus}
        </div>
      </div>
      <div>
        <p class="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-600">${doctor.department}</p>
        <h2 class="mt-3 text-4xl font-black tracking-tight text-slate-950">${doctor.name}</h2>
        <p class="mt-2 text-lg font-semibold text-slate-500">${doctor.specialty}</p>
        <p class="mt-5 text-sm leading-7 text-slate-600">${doctor.bio}</p>
        <div class="mt-6 grid gap-3 sm:grid-cols-2">
          <div class="modal-stat"><span>${t("modal.experience")}</span><strong>${doctor.experience}</strong></div>
          <div class="modal-stat"><span>${t("modal.branch")}</span><strong>${getBranchById(doctor.branchId).name}</strong></div>
          <div class="modal-stat"><span>${t("modal.price")}</span><strong>${doctor.price}</strong></div>
          <div class="modal-stat"><span>${t("modal.languages")}</span><strong>${doctor.languages.join(", ")}</strong></div>
        </div>
        <div class="mt-6">
          <p class="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-600">${t("modal.features")}</p>
          <div class="mt-3 flex flex-wrap gap-3">
            ${doctor.profileBullets.map((item) => `<span class="doctor-chip">${item}</span>`).join("")}
          </div>
        </div>
        <div class="mt-6 rounded-[1.5rem] bg-white/80 p-5">
          <p class="text-sm font-semibold text-slate-500">${t("modal.reviews")}</p>
          <p class="mt-3 text-sm leading-7 text-slate-600">${doctor.review}</p>
        </div>
        <div class="mt-6 flex flex-wrap gap-3">
          <button type="button" class="btn-primary" data-book-doctor="${doctor.id}">${t("modal.book")}</button>
          <button type="button" class="btn-secondary" data-close-modal>${t("modal.close")}</button>
        </div>
      </div>
    </div>
  `;

  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeDoctorModal() {
  const modal = document.getElementById("doctor-modal");
  if (!modal) return;
  modal.classList.add("hidden");
  document.body.style.overflow = "";
}

function buildTimeSlots(shift) {
  const [start, end] = shift.split(" - ");
  const [startHour, startMinute] = start.split(":").map(Number);
  const [endHour, endMinute] = end.split(":").map(Number);
  const slots = [];
  let total = startHour * 60 + startMinute;
  const endTotal = endHour * 60 + endMinute;

  while (total + 30 <= endTotal) {
    const hours = String(Math.floor(total / 60)).padStart(2, "0");
    const minutes = String(total % 60).padStart(2, "0");
    slots.push(`${hours}:${minutes}`);
    total += 60;
  }

  return slots;
}

function getAvailableSlots(doctor, date) {
  const taken = getAppointments().filter((item) => item.doctor === doctor.name && item.date === date).map((item) => item.time);
  return buildTimeSlots(doctor.shift).filter((slot) => !taken.includes(slot));
}

function setupBookingForm() {
  const shell = document.getElementById("booking-shell");
  if (!shell) return;

  state.bookingDate = state.bookingDate || new Date().toISOString().slice(0, 10);

  const renderBranchMapShell = () => {
    const target = document.getElementById("branch-map-shell");
    if (!target) return;
    const branch = getBranchById(state.bookingBranchId);
    const doctor = getDoctorById(state.bookingDoctorId);
    target.innerHTML = `
      <div class="branch-map-card">
        <p class="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-600">${t("booking.branchMap")}</p>
        <h3 class="mt-3 text-2xl font-black text-slate-950">${branch.name}</h3>
        <p class="mt-2 text-sm text-slate-600">${branch.address}</p>
        <p class="mt-2 text-sm text-slate-500">${doctor.name} · ${doctor.specialty}</p>
        <iframe class="branch-map-frame" src="${getBranchMapEmbed(branch.mapQuery)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
      </div>
    `;
  };

  const renderAppointmentsList = () => {
    const schedule = document.getElementById("booking-list");
    if (!schedule) return;
    const appointments = getAppointments();
    schedule.innerHTML = `
      <p class="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-600">${t("booking.recentBookings")}</p>
      <div class="mt-4 grid gap-4">
        ${appointments.length
          ? appointments.slice().reverse().map((item) => `
              <div class="rounded-[1.5rem] border border-cyan-100 bg-white/90 p-4">
                <div class="flex flex-wrap items-center justify-between gap-3">
                  <h4 class="text-lg font-black text-slate-950">${item.patientName}</h4>
                  <span class="status-pill"><span class="page-dot"></span>${item.status}</span>
                </div>
                <p class="mt-3 text-sm text-slate-600">${item.doctor} · ${item.branch}</p>
                <p class="mt-1 text-sm text-slate-500">${item.date} · ${item.time}</p>
              </div>
            `).join("")
          : `<div class="rounded-[1.5rem] border border-dashed border-slate-300 p-6 text-sm text-slate-500">${t("booking.noBookings")}</div>`}
      </div>
    `;
  };

  const validateBookingStep = () => {
    if (state.bookingStep === 2) return Boolean(state.bookingDate && state.bookingTime);
    if (state.bookingStep === 3) {
      state.bookingName = document.getElementById("booking-name")?.value.trim() || "";
      state.bookingPhone = document.getElementById("booking-phone")?.value.trim() || "";
      state.bookingReason = document.getElementById("booking-reason")?.value.trim() || "";
      return Boolean(state.bookingName && state.bookingPhone && state.bookingReason);
    }
    return true;
  };

  const submitBooking = () => {
    state.bookingName = document.getElementById("booking-name")?.value.trim() || state.bookingName;
    state.bookingPhone = document.getElementById("booking-phone")?.value.trim() || state.bookingPhone;
    state.bookingReason = document.getElementById("booking-reason")?.value.trim() || state.bookingReason;
    if (!(state.bookingName && state.bookingPhone && state.bookingReason && state.bookingDate && state.bookingTime)) return;

    const doctor = getDoctorById(state.bookingDoctorId);
    const branch = getBranchById(state.bookingBranchId);
    const appointment = { patientName: state.bookingName, phone: state.bookingPhone, doctor: doctor.name, branch: branch.name, date: state.bookingDate, time: state.bookingTime, reason: state.bookingReason, notifications: state.bookingNotifications, status: "Tasdiqlangan" };
    const appointments = getAppointments();
    appointments.push(appointment);
    localStorage.setItem("appointments", JSON.stringify(appointments));
    localStorage.setItem("userProfile", JSON.stringify({ name: appointment.patientName, phone: appointment.phone, preferredDoctor: appointment.doctor }));

    const result = document.getElementById("booking-result");
    if (result) result.innerHTML = `<div class="rounded-[1.5rem] border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">${t("booking.saved")} ${t("booking.sent")}</div>`;

    state.bookingStep = 1;
    state.bookingTime = "";
    state.bookingName = "";
    state.bookingPhone = "";
    state.bookingReason = "";
    state.bookingNotifications = ["sms", "telegram"];
    renderBooking();
  };

  function renderBooking() {
    const branch = getBranchById(state.bookingBranchId);
    const branchDoctors = doctors.filter((item) => item.branchId === branch.id);
    if (!branchDoctors.find((item) => item.id === state.bookingDoctorId)) state.bookingDoctorId = branchDoctors[0]?.id || doctors[0].id;
    const doctor = getDoctorById(state.bookingDoctorId);
    const slots = getAvailableSlots(doctor, state.bookingDate);

    shell.innerHTML = `
      <div class="booking-steps">
        ${t("booking.steps").map((step, index) => `<div class="booking-step ${state.bookingStep === index + 1 ? "is-active" : state.bookingStep > index + 1 ? "is-done" : ""}"><span>${index + 1}</span><strong>${step}</strong></div>`).join("")}
      </div>
      <div class="mt-8">
        ${state.bookingStep === 1 ? `
          <div class="grid gap-6">
            <div>
              <p class="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-600">${t("booking.chooseBranch")}</p>
              <div class="mt-4 grid gap-4 md:grid-cols-3">
                ${branches.map((item) => `<button type="button" class="branch-card ${item.id === state.bookingBranchId ? "is-active" : ""}" data-branch-option="${item.id}"><strong>${item.name}</strong><span>${item.address}</span><small>${item.hours}</small></button>`).join("")}
              </div>
            </div>
            <div>
              <p class="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-600">${t("booking.chooseDoctor")}</p>
              <select id="booking-doctor" class="form-select mt-4">
                ${branchDoctors.map((item) => `<option value="${item.id}" ${item.id === state.bookingDoctorId ? "selected" : ""}>${item.name} - ${item.specialty}</option>`).join("")}
              </select>
              <div class="mt-4 rounded-[1.5rem] bg-white/80 p-5">
                <p class="text-sm text-slate-500">${t("booking.selectedDoctor")}</p>
                <h3 class="mt-2 text-2xl font-black text-slate-950">${doctor.name}</h3>
                <p class="mt-2 text-sm text-slate-600">${doctor.specialty} · ${doctor.price} · ${doctor.shift}</p>
              </div>
            </div>
          </div>
        ` : ""}
        ${state.bookingStep === 2 ? `
          <div>
            <p class="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-600">${t("booking.chooseDate")}</p>
            <input id="booking-date" type="date" class="form-input mt-4 max-w-xs" min="${new Date().toISOString().slice(0, 10)}" value="${state.bookingDate}">
            <div class="mt-6">
              <p class="text-sm font-semibold text-slate-500">${t("booking.availableSlots")}</p>
              <div class="mt-4 grid gap-3 sm:grid-cols-3">
                ${slots.length ? slots.map((slot) => `<button type="button" class="slot-chip ${slot === state.bookingTime ? "is-active" : ""}" data-slot="${slot}">${slot}</button>`).join("") : `<div class="rounded-[1.5rem] border border-dashed border-slate-300 p-5 text-sm text-slate-500 sm:col-span-3">${t("booking.noSlots")}</div>`}
              </div>
            </div>
          </div>
        ` : ""}
        ${state.bookingStep === 3 ? `
          <div class="grid gap-4">
            <p class="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-600">${t("booking.patientInfo")}</p>
            <input id="booking-name" type="text" class="form-input" placeholder="${t("booking.patientName")}" value="${state.bookingName}">
            <input id="booking-phone" type="tel" class="form-input" placeholder="${t("booking.phone")}" value="${state.bookingPhone}">
            <textarea id="booking-reason" rows="5" class="form-textarea" placeholder="${t("booking.reasonPlaceholder")}">${state.bookingReason}</textarea>
            <div>
              <p class="text-sm font-semibold text-slate-500">${t("booking.notifications")}</p>
              <div class="mt-3 flex flex-wrap gap-3">
                ${["sms", "telegram"].map((item) => `<button type="button" class="quick-filter-chip ${state.bookingNotifications.includes(item) ? "is-active" : ""}" data-notify-option="${item}">${t(`booking.${item}`)}</button>`).join("")}
              </div>
            </div>
          </div>
        ` : ""}
        ${state.bookingStep === 4 ? `
          <div class="grid gap-4">
            <p class="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-600">${t("booking.summary")}</p>
            <div class="summary-card">
              <div><span>${t("booking.selectedBranch")}</span><strong>${getBranchById(state.bookingBranchId).name}</strong></div>
              <div><span>${t("booking.selectedDoctor")}</span><strong>${getDoctorById(state.bookingDoctorId).name}</strong></div>
              <div><span>${t("booking.chooseDate")}</span><strong>${state.bookingDate} · ${state.bookingTime || "--:--"}</strong></div>
              <div><span>${t("booking.patientName")}</span><strong>${state.bookingName || "-"}</strong></div>
              <div><span>${t("booking.phone")}</span><strong>${state.bookingPhone || "-"}</strong></div>
              <div><span>${t("booking.notifications")}</span><strong>${state.bookingNotifications.map((item) => t(`booking.${item}`)).join(", ") || "-"}</strong></div>
            </div>
          </div>
        ` : ""}
      </div>
      <div class="mt-8 flex flex-wrap gap-3">
        ${state.bookingStep > 1 ? `<button type="button" class="btn-secondary" id="booking-prev">${t("booking.back")}</button>` : ""}
        ${state.bookingStep < 4 ? `<button type="button" class="btn-primary" id="booking-next">${t("booking.next")}</button>` : `<button type="button" class="btn-primary" id="booking-confirm">${t("booking.confirm")}</button>`}
        <a href="shaxsiy.html" class="btn-secondary">${t("booking.cabinet")}</a>
      </div>
    `;

    renderBranchMapShell();
    renderAppointmentsList();

    shell.querySelectorAll("[data-branch-option]").forEach((button) => button.addEventListener("click", () => {
      state.bookingBranchId = button.dataset.branchOption;
      localStorage.setItem("selectedBranchId", state.bookingBranchId);
      const nextDoctors = doctors.filter((doctorItem) => doctorItem.branchId === state.bookingBranchId);
      state.bookingDoctorId = nextDoctors[0]?.id || doctors[0].id;
      renderBooking();
    }));

    document.getElementById("booking-doctor")?.addEventListener("change", (event) => {
      state.bookingDoctorId = Number(event.target.value);
      localStorage.setItem("selectedDoctorId", String(state.bookingDoctorId));
      renderBooking();
    });
    document.getElementById("booking-date")?.addEventListener("change", (event) => {
      state.bookingDate = event.target.value;
      state.bookingTime = "";
      renderBooking();
    });
    document.getElementById("booking-name")?.addEventListener("input", (event) => {
      state.bookingName = event.target.value;
    });
    document.getElementById("booking-phone")?.addEventListener("input", (event) => {
      state.bookingPhone = event.target.value;
    });
    document.getElementById("booking-reason")?.addEventListener("input", (event) => {
      state.bookingReason = event.target.value;
    });
    shell.querySelectorAll("[data-slot]").forEach((button) => button.addEventListener("click", () => {
      state.bookingTime = button.dataset.slot;
      renderBooking();
    }));
    shell.querySelectorAll("[data-notify-option]").forEach((button) => button.addEventListener("click", () => {
      const key = button.dataset.notifyOption;
      state.bookingNotifications = state.bookingNotifications.includes(key) ? state.bookingNotifications.filter((item) => item !== key) : [...state.bookingNotifications, key];
      renderBooking();
    }));
    document.getElementById("booking-prev")?.addEventListener("click", () => {
      state.bookingStep = Math.max(1, state.bookingStep - 1);
      renderBooking();
    });
    document.getElementById("booking-next")?.addEventListener("click", () => {
      if (!validateBookingStep()) return;
      state.bookingStep = Math.min(4, state.bookingStep + 1);
      renderBooking();
    });
    document.getElementById("booking-confirm")?.addEventListener("click", submitBooking);
  }

  renderBooking();
}

function setupContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;
  const result = document.getElementById("contact-result");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const messages = JSON.parse(localStorage.getItem("contactMessages") || "[]");
    messages.push({ name: formData.get("name"), phone: formData.get("phone"), message: formData.get("message"), createdAt: new Date().toLocaleString(currentLocale === "uz" ? "uz-UZ" : currentLocale) });
    localStorage.setItem("contactMessages", JSON.stringify(messages));
    form.reset();
    if (result) result.innerHTML = `<div class="rounded-[1.5rem] border border-cyan-200 bg-cyan-50 p-4 text-sm text-cyan-900">So'rovingiz qabul qilindi. Operator siz bilan tez orada bog'lanadi.</div>`;
  });
}

function renderContactBranches() {
  const shell = document.getElementById("contact-branches-shell");
  if (!shell) return;
  const branch = getBranchById(state.contactBranchId);

  shell.innerHTML = `
    <div class="grid gap-4">
      <div class="grid gap-4 md:grid-cols-3">
        ${branches.map((item) => `<button type="button" class="branch-card ${item.id === state.contactBranchId ? "is-active" : ""}" data-contact-branch="${item.id}"><strong>${item.name}</strong><span>${item.address}</span><small>${item.phone}</small></button>`).join("")}
      </div>
      <div class="branch-map-card">
        <h3 class="text-2xl font-black text-slate-950">${branch.name}</h3>
        <p class="mt-2 text-sm text-slate-600">${branch.address}</p>
        <p class="mt-2 text-sm text-slate-500">${branch.hours}</p>
        <iframe class="branch-map-frame" src="${getBranchMapEmbed(branch.mapQuery)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
      </div>
    </div>
  `;

  shell.querySelectorAll("[data-contact-branch]").forEach((button) => button.addEventListener("click", () => {
    state.contactBranchId = button.dataset.contactBranch;
    renderContactBranches();
  }));
}

function renderCabinet() {
  const shell = document.getElementById("cabinet-shell");
  if (!shell) return;

  const profile = JSON.parse(localStorage.getItem("userProfile") || "{}");
  const appointments = getAppointments();
  const messages = JSON.parse(localStorage.getItem("contactMessages") || "[]");
  const nextAppointment = appointments[appointments.length - 1];

  shell.innerHTML = `
    <div class="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
      <section class="glass-card rounded-[2rem] p-6" data-reveal>
        <div class="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p class="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-600">Shaxsiy profil</p>
            <h2 class="mt-3 text-3xl font-black tracking-tight text-slate-950">${profile.name || "Mehmon foydalanuvchi"}</h2>
            <p class="mt-2 text-sm text-slate-600">Qabul, hamshira yozuvlari va aloqa statuslari bir joyda.</p>
          </div>
          <div class="metric-ring grid h-20 w-20 place-items-center rounded-[1.75rem] bg-slate-950 text-white">
            <span class="text-2xl font-black">${appointments.length}</span>
          </div>
        </div>
        <div class="mt-8 grid gap-4 sm:grid-cols-2">
          <div class="rounded-[1.5rem] bg-white/90 p-5"><p class="text-sm text-slate-500">Telefon</p><p class="mt-2 text-lg font-bold text-slate-950">${profile.phone || "Kiritilmagan"}</p></div>
          <div class="rounded-[1.5rem] bg-white/90 p-5"><p class="text-sm text-slate-500">Tanlangan mutaxassis</p><p class="mt-2 text-lg font-bold text-slate-950">${profile.preferredDoctor || "Tanlanmagan"}</p></div>
        </div>
      </section>
      <section class="glass-card rounded-[2rem] p-6" data-reveal>
        <p class="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-600">Keyingi qadam</p>
        <h3 class="mt-3 text-2xl font-black tracking-tight text-slate-950">${nextAppointment ? nextAppointment.date : "Hozircha booking yo'q"}</h3>
        <p class="mt-3 text-sm leading-7 text-slate-600">${nextAppointment ? `${nextAppointment.doctor} bilan ${nextAppointment.time} da uchrashuv rejalashtirilgan.` : "Online yozilish bo'limidan qabul yarating va bu yerda holatni kuzating."}</p>
        <a href="onlineyozilish.html" class="btn-primary mt-6">Qabul yaratish</a>
      </section>
    </div>
    <section class="mt-6 glass-card rounded-[2rem] p-6" data-reveal>
      <div class="flex flex-wrap items-center justify-between gap-4">
        <div><p class="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-600">Qabul tarixi</p><h3 class="mt-2 text-2xl font-black tracking-tight text-slate-950">So'nggi yozilishlar</h3></div>
        <button id="clear-storage" class="btn-secondary">Local ma'lumotlarni tozalash</button>
      </div>
      <div class="mt-6 table-shell bg-white/90">
        <table>
          <thead class="bg-slate-950 text-sm text-white"><tr><th>Bemor</th><th>Shifokor</th><th>Filial</th><th>Sana</th></tr></thead>
          <tbody>${appointments.length ? appointments.slice().reverse().map((appointment) => `<tr><td>${appointment.patientName}</td><td>${appointment.doctor}</td><td>${appointment.branch || "-"}</td><td>${appointment.date} ${appointment.time}</td></tr>`).join("") : `<tr><td colspan="4" class="text-sm text-slate-500">Hozircha ma'lumot yo'q.</td></tr>`}</tbody>
        </table>
      </div>
      <div class="mt-6 rounded-[1.5rem] bg-white/80 p-5"><p class="text-sm font-semibold text-slate-500">Kontakt xabarlari</p><p class="mt-2 text-lg font-bold text-slate-950">${messages.length} ta yuborilgan so'rov</p></div>
    </section>
  `;

  document.getElementById("clear-storage")?.addEventListener("click", () => {
    localStorage.removeItem("appointments");
    localStorage.removeItem("userProfile");
    localStorage.removeItem("contactMessages");
    renderCabinet();
  });

  setupRevealAnimations();
}

function renderFaqs() {
  const target = document.getElementById("faq-list");
  if (!target) return;
  target.innerHTML = faqs.map((faq) => `<details class="glass-card rounded-[1.75rem] p-5" data-reveal><summary class="cursor-pointer list-none text-lg font-black tracking-tight text-slate-950">${faq.q}</summary><p class="mt-4 text-sm leading-7 text-slate-600">${faq.a}</p></details>`).join("");
  setupRevealAnimations();
}
