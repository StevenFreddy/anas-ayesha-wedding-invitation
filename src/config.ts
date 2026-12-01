export const SCENE_DURATIONS: (number | null)[] = [3000, 3000, 4000, 4000, 4500, 4500, 4500, 4500, 4500, null];

export const PETAL_RAIN_MS = 4500;

export const COUPLE = {
  monogram: "A&A",
  groom: "Anas Qureshi",
  groomParent: "(S/O. Late Arif Nisar Qureshi)",
  bride: "Ayesha Shaikh",
  brideParent: "(D/O. Mr. Subhani Shaikh)",
};

export const COPY = {
  salamArabic: "السلام عليكم",
  salam: "Assalamualaikum",
  bismillahArabic: "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ",
  bismillah: "In the name of Allah, The Most Gracious and The Most Merciful",
  blessingsOf: "With the blessings of",
  host: "LATE. ARIF NISAR QURESHI",
  request:
    "Request the honor of your presence and blessings to celebrate the wedding ceremony of their beloved son.",
  inshaAllah: "إِنْ شَاءَ ٱللَّهُ",
  saveTheDate: "Save the Date",
  barakallah: "BARAKALLAH",
  duaTitle: "Dua for Marriage",
  duaArabic: "بَارَكَ ٱللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ",
  duaTranslit: "Barakallahu lakuma wa baraka 'alaykuma wa jama'a baynakuma fi khayr.",
  duaMeaning:
    "May Allah bless you both and shower His blessings upon you and may He unite you both in goodness.",
  compliments: "Best Compliments From",
  complimentsFrom: "All Relative & Friends",
  phoneDisplay: "+91 84529 59229",
  phoneTel: "tel:+918452959229",
  finalHeading: "Join us for both celebrations",
};

export type InviteEvent = {
  id: "nikah" | "walima";
  title: string;
  dateLabel: string;
  shortDate: string;
  timeLabel: string;
  venue: string;
  venueSub?: string;
  address: string;
  mapUrl: string;
  start: string;
  end: string;
  icsLocation: string;
  day: number;
};

export const EVENTS: InviteEvent[] = [
  {
    id: "nikah",
    title: "Nikah",
    dateLabel: "Saturday, 19th December 2026",
    shortDate: "Sat, 19 Dec 2026",
    timeLabel: "At 7:30 PM, After Namaz-E-Magrib",
    venue: "KINJAL WEDDING LAWN",
    address: "Opp. Mek Company, Mumbra",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Kinjal+Wedding+Lawn+Mumbra",
    start: "2026-12-19T19:30:00+05:30",
    end: "2026-12-19T22:30:00+05:30",
    icsLocation: "Kinjal Wedding Lawn, Opp. Mek Company, Mumbra",
    day: 19,
  },
  {
    id: "walima",
    title: "Walima",
    dateLabel: "Monday, 21st December 2026",
    shortDate: "Mon, 21 Dec 2026",
    timeLabel: "At 7:30 PM",
    venue: "DECENT HALL",
    venueSub: "RETIBUNDER NO.1",
    address: "Opp. Rana Bungalow Road, Bypass Bridge Start, Mumbra",
    mapUrl: "https://maps.app.goo.gl/3zifQanA792FVm2AA?g_st=iw",
    start: "2026-12-21T19:30:00+05:30",
    end: "2026-12-21T22:30:00+05:30",
    icsLocation: "Decent Hall, Retibunder No.1, Opp. Rana Bungalow Road, Bypass Bridge Start, Mumbra",
    day: 21,
  },
];

/** December 2026: Dec 1 is a Tuesday (index 2, Su=0). */
export const CALENDAR = { year: 2026, monthLabel: "DECEMBER", firstWeekday: 2, days: 31 };

/** Set to true after adding /public/flowers-tl.png and /public/flowers-tr.png to use them instead of the drawn flowers. */
export const USE_FLOWER_IMAGES = false;
export const MUSIC_SRC = "/music.mp3";
