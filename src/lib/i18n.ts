export const SUPPORTED_LOCALES = [
  "en",
  "vi",
  "ko",
  "zh",
  "th",
  "id",
  "ja",
  "es",
  "fr",
  "de",
] as const;

export type Locale = (typeof SUPPORTED_LOCALES)[number];
export const LOCALE_STORAGE_KEY = "language";

export const LOCALE_INTL_MAP: Record<Locale, string> = {
  en: "en-US",
  vi: "vi-VN",
  ko: "ko-KR",
  zh: "zh-CN",
  th: "th-TH",
  id: "id-ID",
  ja: "ja-JP",
  es: "es-ES",
  fr: "fr-FR",
  de: "de-DE",
};

export const LOCALE_NATIVE_NAMES: Record<Locale, string> = {
  en: "English",
  vi: "Tiếng Việt",
  ko: "한국어",
  zh: "中文",
  th: "ไทย",
  id: "Bahasa Indonesia",
  ja: "日本語",
  es: "Español",
  fr: "Français",
  de: "Deutsch",
};

export function isLocale(value: string | undefined): value is Locale {
  return !!value && (SUPPORTED_LOCALES as readonly string[]).includes(value);
}

export function getLocale(value: string | undefined): Locale {
  return isLocale(value) ? value : "en";
}

export function getIntlLocale(locale: Locale): string {
  return LOCALE_INTL_MAP[locale];
}

export function getStoredLocale(): Locale | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(LOCALE_STORAGE_KEY) ?? undefined;
  return isLocale(raw) ? raw : null;
}

export function persistLocale(locale: Locale): void {
  if (typeof window !== "undefined") {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  }

  if (typeof document !== "undefined") {
    document.cookie = `${LOCALE_STORAGE_KEY}=${locale}; path=/; max-age=${365 * 24 * 60 * 60}; SameSite=Lax`;
  }
}

export type I18nMessages = {
  seo: {
    title: string;
    description: string;
    ogLocale: string;
  };
  header: {
    compareByCountry: string;
    toggleTheme: string;
    languageLabel: string;
    languageNames: Record<Locale, string>;
  };
  timeConverter: {
    title: string;
    subtitle: string;
    zones: (count: number) => string;
    homeCountry: string;
    addCountry: string;
    addCountryPlaceholder: string;
    now: string;
    calendarTime: string;
    realtimeClock: string;
    baseTime: (offset: string) => string;
    infoCards: Array<{ title: string; body: string }>;
  };
  dateTimePicker: {
    calendar: string;
    openCalendarAria: (date: string, time: string) => string;
    date: string;
    time12h: string;
    timePlaceholder: string;
    timeInputAria: string;
    timeFormatError: string;
    hour: string;
    minute: string;
    mode: string;
  };
  countryRow: {
    dragCountry: string;
    removeCountry: string;
    daytimeHours: string;
    nighttimeHours: string;
  };
  combobox: {
    searchPlaceholder: string;
    noTimezoneFound: string;
  };
};

const enMessages: I18nMessages = {
  seo: {
    title: "Time Converter — Realtime Timezone Converter",
    description:
      "Compare current time across countries, cities, and time zones instantly. Free, fast, and beautifully simple.",
    ogLocale: "en_US",
  },
  header: {
    compareByCountry: "Compare time by country",
    toggleTheme: "Toggle theme",
    languageLabel: "Language",
    languageNames: LOCALE_NATIVE_NAMES,
  },
  timeConverter: {
    title: "Time compare",
    subtitle: "Drag countries to reorder your view.",
    zones: (count) => `${count} zones`,
    homeCountry: "Home country",
    addCountry: "Add country",
    addCountryPlaceholder: "Search city or country...",
    now: "Now",
    calendarTime: "Calendar time",
    realtimeClock: "Realtime clock",
    baseTime: (offset) => `Base time: ${offset}. Every row updates against this moment.`,
    infoCards: [
      {
        title: "Compare",
        body: "Keep your home time in the center while each country shows its matching local time.",
      },
      {
        title: "Drag order",
        body: "Move countries up or down to match your meeting priority or travel route.",
      },
      {
        title: "Day shifts",
        body: "Tomorrow and yesterday badges make late-night calls easy to spot.",
      },
      {
        title: "Live or custom",
        body: "Use the live clock or pin a future meeting time for planning.",
      },
    ],
  },
  dateTimePicker: {
    calendar: "Calendar",
    openCalendarAria: (date, time) => `Open calendar, ${date} at ${time}`,
    date: "Date",
    time12h: "Time (12h)",
    timePlaceholder: "03:10 PM",
    timeInputAria: "Meeting time in 12-hour format",
    timeFormatError: "Use format HH:MM AM/PM",
    hour: "Hour",
    minute: "Min",
    mode: "Mode",
  },
  countryRow: {
    dragCountry: "Drag country",
    removeCountry: "Remove country",
    daytimeHours: "Daytime hours",
    nighttimeHours: "Nighttime hours",
  },
  combobox: {
    searchPlaceholder: "Search city or country...",
    noTimezoneFound: "No timezone found.",
  },
};

const viMessages: I18nMessages = {
  seo: {
    title: "Giờ Thế Giới — Công Cụ So Sánh Múi Giờ Theo Thời Gian Thực",
    description:
      "So sánh thời gian hiện tại giữa các quốc gia, thành phố và múi giờ ngay lập tức. Miễn phí, nhanh và dễ dùng.",
    ogLocale: "vi_VN",
  },
  header: {
    compareByCountry: "So sánh giờ theo quốc gia",
    toggleTheme: "Chuyển giao diện",
    languageLabel: "Ngôn ngữ",
    languageNames: LOCALE_NATIVE_NAMES,
  },
  timeConverter: {
    title: "So sánh thời gian",
    subtitle: "Kéo các quốc gia để sắp xếp thứ tự hiển thị.",
    zones: (count) => `${count} múi giờ`,
    homeCountry: "Quốc gia chính",
    addCountry: "Thêm quốc gia",
    addCountryPlaceholder: "Tìm thành phố hoặc quốc gia...",
    now: "Hiện tại",
    calendarTime: "Giờ theo lịch",
    realtimeClock: "Đồng hồ thời gian thực",
    baseTime: (offset) => `Giờ gốc: ${offset}. Mỗi hàng sẽ cập nhật theo thời điểm này.`,
    infoCards: [
      {
        title: "So sánh",
        body: "Giữ giờ tại nơi bạn ở làm mốc trung tâm, mỗi quốc gia sẽ hiển thị giờ tương ứng.",
      },
      {
        title: "Kéo thả",
        body: "Di chuyển quốc gia lên/xuống theo mức ưu tiên cuộc họp hoặc lịch trình di chuyển.",
      },
      {
        title: "Chênh ngày",
        body: "Nhãn hôm qua/ngày mai giúp bạn nhận ra các cuộc gọi khuya sớm dễ hơn.",
      },
      {
        title: "Giờ thực hoặc tùy chỉnh",
        body: "Dùng đồng hồ thời gian thực hoặc ghim thời điểm họp trong tương lai để lập kế hoạch.",
      },
    ],
  },
  dateTimePicker: {
    calendar: "Lịch",
    openCalendarAria: (date, time) => `Mở lịch, ${date} lúc ${time}`,
    date: "Ngày",
    time12h: "Giờ (12h)",
    timePlaceholder: "03:10 PM",
    timeInputAria: "Giờ cuộc họp theo định dạng 12 giờ",
    timeFormatError: "Dùng định dạng HH:MM AM/PM",
    hour: "Giờ",
    minute: "Phút",
    mode: "Chế độ",
  },
  countryRow: {
    dragCountry: "Kéo quốc gia",
    removeCountry: "Xóa quốc gia",
    daytimeHours: "Ban ngày",
    nighttimeHours: "Ban đêm",
  },
  combobox: {
    searchPlaceholder: "Tìm thành phố hoặc quốc gia...",
    noTimezoneFound: "Không tìm thấy múi giờ phù hợp.",
  },
};

const messages: Record<Locale, I18nMessages> = {
  en: enMessages,
  vi: viMessages,
  ko: {
    ...enMessages,
    seo: {
      title: "월드 타임 - 실시간 시간대 변환기",
      description: "국가와 도시의 현재 시간을 빠르게 비교하세요.",
      ogLocale: "ko_KR",
    },
    header: { ...enMessages.header, languageLabel: "언어" },
    timeConverter: {
      ...enMessages.timeConverter,
      title: "시간 비교",
      subtitle: "국가를 드래그해서 순서를 바꿔보세요.",
      zones: (count) => `${count}개 시간대`,
      homeCountry: "기준 국가",
      addCountry: "국가 추가",
      now: "현재",
      calendarTime: "캘린더 시간",
      realtimeClock: "실시간 시계",
    },
    dateTimePicker: { ...enMessages.dateTimePicker, calendar: "달력", date: "날짜", mode: "구분" },
  },
  zh: {
    ...enMessages,
    seo: {
      title: "世界时间 - 实时时区转换器",
      description: "快速比较不同国家和城市的当前时间。",
      ogLocale: "zh_CN",
    },
    header: { ...enMessages.header, languageLabel: "语言" },
    timeConverter: {
      ...enMessages.timeConverter,
      title: "时间对比",
      subtitle: "拖动国家以调整显示顺序。",
      zones: (count) => `${count} 个时区`,
      homeCountry: "基准国家",
      addCountry: "添加国家",
      now: "现在",
      calendarTime: "日历时间",
      realtimeClock: "实时时钟",
    },
    dateTimePicker: { ...enMessages.dateTimePicker, calendar: "日历", date: "日期", mode: "时段" },
  },
  th: {
    ...enMessages,
    seo: {
      title: "เวลาโลก - ตัวแปลงเขตเวลาแบบเรียลไทม์",
      description: "เปรียบเทียบเวลาปัจจุบันของประเทศและเมืองต่างๆ ได้ทันที",
      ogLocale: "th_TH",
    },
    header: { ...enMessages.header, languageLabel: "ภาษา" },
    timeConverter: {
      ...enMessages.timeConverter,
      title: "เปรียบเทียบเวลา",
      subtitle: "ลากประเทศเพื่อจัดลำดับการแสดงผล",
      zones: (count) => `${count} โซนเวลา`,
      homeCountry: "ประเทศหลัก",
      addCountry: "เพิ่มประเทศ",
      now: "ตอนนี้",
      calendarTime: "เวลาปฏิทิน",
      realtimeClock: "นาฬิกาเรียลไทม์",
    },
    dateTimePicker: {
      ...enMessages.dateTimePicker,
      calendar: "ปฏิทิน",
      date: "วันที่",
      mode: "ช่วงเวลา",
    },
  },
  id: {
    ...enMessages,
    seo: {
      title: "Waktu Dunia - Konverter Zona Waktu Real-time",
      description: "Bandingkan waktu saat ini di berbagai negara dan kota secara instan.",
      ogLocale: "id_ID",
    },
    header: { ...enMessages.header, languageLabel: "Bahasa" },
    timeConverter: {
      ...enMessages.timeConverter,
      title: "Bandingkan waktu",
      subtitle: "Seret negara untuk mengurutkan tampilan Anda.",
      zones: (count) => `${count} zona waktu`,
      homeCountry: "Negara utama",
      addCountry: "Tambah negara",
      now: "Sekarang",
      calendarTime: "Waktu kalender",
      realtimeClock: "Jam real-time",
    },
    dateTimePicker: {
      ...enMessages.dateTimePicker,
      calendar: "Kalender",
      date: "Tanggal",
      mode: "Mode",
    },
  },
  ja: {
    ...enMessages,
    seo: {
      title: "ワールドタイム - リアルタイムタイムゾーン変換",
      description: "国や都市ごとの現在時刻をすばやく比較できます。",
      ogLocale: "ja_JP",
    },
    header: { ...enMessages.header, languageLabel: "言語" },
    timeConverter: {
      ...enMessages.timeConverter,
      title: "時刻比較",
      subtitle: "国をドラッグして表示順を入れ替えます。",
      zones: (count) => `${count} ゾーン`,
      homeCountry: "基準の国",
      addCountry: "国を追加",
      now: "現在",
      calendarTime: "カレンダー時間",
      realtimeClock: "リアルタイム時計",
    },
    dateTimePicker: {
      ...enMessages.dateTimePicker,
      calendar: "カレンダー",
      date: "日付",
      mode: "区分",
    },
  },
  es: {
    ...enMessages,
    seo: {
      title: "Hora Mundial - Conversor de zonas horarias en tiempo real",
      description: "Compara al instante la hora actual entre países y ciudades.",
      ogLocale: "es_ES",
    },
    header: { ...enMessages.header, languageLabel: "Idioma" },
    timeConverter: {
      ...enMessages.timeConverter,
      title: "Comparar hora",
      subtitle: "Arrastra países para reordenar tu vista.",
      zones: (count) => `${count} zonas`,
      homeCountry: "País base",
      addCountry: "Agregar país",
      now: "Ahora",
      calendarTime: "Hora del calendario",
      realtimeClock: "Reloj en tiempo real",
    },
    dateTimePicker: {
      ...enMessages.dateTimePicker,
      calendar: "Calendario",
      date: "Fecha",
      mode: "Modo",
    },
  },
  fr: {
    ...enMessages,
    seo: {
      title: "Heure Mondiale - Convertisseur de fuseaux horaires en temps réel",
      description: "Comparez instantanément l'heure actuelle entre pays et villes.",
      ogLocale: "fr_FR",
    },
    header: { ...enMessages.header, languageLabel: "Langue" },
    timeConverter: {
      ...enMessages.timeConverter,
      title: "Comparer l'heure",
      subtitle: "Faites glisser les pays pour réorganiser l'affichage.",
      zones: (count) => `${count} zones`,
      homeCountry: "Pays d'origine",
      addCountry: "Ajouter un pays",
      now: "Maintenant",
      calendarTime: "Heure du calendrier",
      realtimeClock: "Horloge en temps réel",
    },
    dateTimePicker: {
      ...enMessages.dateTimePicker,
      calendar: "Calendrier",
      date: "Date",
      mode: "Mode",
    },
  },
  de: {
    ...enMessages,
    seo: {
      title: "Weltzeit - Echtzeit-Zeitzonen-Konverter",
      description: "Vergleichen Sie aktuelle Uhrzeiten zwischen Ländern und Städten sofort.",
      ogLocale: "de_DE",
    },
    header: { ...enMessages.header, languageLabel: "Sprache" },
    timeConverter: {
      ...enMessages.timeConverter,
      title: "Zeitvergleich",
      subtitle: "Ziehen Sie Länder, um die Ansicht neu zu ordnen.",
      zones: (count) => `${count} Zeitzonen`,
      homeCountry: "Heimatland",
      addCountry: "Land hinzufügen",
      now: "Jetzt",
      calendarTime: "Kalenderzeit",
      realtimeClock: "Echtzeituhr",
    },
    dateTimePicker: {
      ...enMessages.dateTimePicker,
      calendar: "Kalender",
      date: "Datum",
      mode: "Modus",
    },
  },
};

export function getMessages(locale: Locale): I18nMessages {
  return messages[locale] ?? enMessages;
}
