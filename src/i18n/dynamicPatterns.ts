export type TargetLang = 'de' | 'en';

type LookupFn = (text: string, lang: TargetLang) => string | undefined;

interface PatternRule {
  regex: RegExp;
  de: (m: RegExpMatchArray, tr: (s: string) => string) => string;
  en: (m: RegExpMatchArray, tr: (s: string) => string) => string;
}

const PATTERN_RULES: PatternRule[] = [
  // Cart & Tray counters with dynamic numbers
  {
    regex: /^Giỏ\s*\((\d+)\)$/i,
    de: (m) => `Warenkorb (${m[1]})`,
    en: (m) => `Cart (${m[1]})`,
  },
  {
    regex: /^\(Giỏ:\s*(\d+)\)$/i,
    de: (m) => `(Warenkorb: ${m[1]})`,
    en: (m) => `(Cart: ${m[1]})`,
  },
  {
    regex: /^Demo Các Chức Năng\s*\(Giỏ:\s*(\d+)\)$/i,
    de: (m) => `Funktions-Demos (Warenkorb: ${m[1]})`,
    en: (m) => `Feature Demos (Cart: ${m[1]})`,
  },
  {
    regex: /^Giỏ Bàn Ăn\s*\((\d+)(?:\s*món)?\)$/i,
    de: (m) => `Tisch-Warenkorb (${m[1]})`,
    en: (m) => `Table Cart (${m[1]})`,
  },
  {
    regex: /^Giỏ Quà Ngọt\s*\((\d+)\)$/i,
    de: (m) => `Pâtisserie-Korb (${m[1]})`,
    en: (m) => `Sweet Gift Bag (${m[1]})`,
  },
  {
    regex: /^🎀\s*Túi Quà Bánh\s*\((\d+)\)$/i,
    de: (m) => `🎀 Geschenkbeutel (${m[1]})`,
    en: (m) => `🎀 Pastry Gift Bag (${m[1]})`,
  },
  {
    regex: /^Giỏ Fiesta\s*\((\d+)\)$/i,
    de: (m) => `Fiesta-Korb (${m[1]})`,
    en: (m) => `Fiesta Cart (${m[1]})`,
  },
  {
    regex: /^🌮\s*Xe Tacos\s*\((\d+)\)$/i,
    de: (m) => `🌮 Taco-Wagen (${m[1]})`,
    en: (m) => `🌮 Taco Cart (${m[1]})`,
  },
  {
    regex: /^Giỏ Mây\s*\((\d+)\)$/i,
    de: (m) => `Weidenkorb (${m[1]})`,
    en: (m) => `Wicker Basket (${m[1]})`,
  },
  {
    regex: /^Khay Đồ Ăn\s*\((\d+)\)$/i,
    de: (m) => `Speisetablett (${m[1]})`,
    en: (m) => `Food Tray (${m[1]})`,
  },
  {
    regex: /^Mâm Đồng(?:\s*Đã Chọn)?\s*\((\d+)\)$/i,
    de: (m) => `Messingtablett (${m[1]})`,
    en: (m) => `Brass Tray (${m[1]})`,
  },
  {
    regex: /^Phiếu Nếm Thử\s*\((\d+)\)$/i,
    de: (m) => `Degustationsauswahl (${m[1]})`,
    en: (m) => `Tasting Selection (${m[1]})`,
  },
  {
    regex: /^Vỉ Nướng\s*\[(\d+)\]$/i,
    de: (m) => `Grillrost [${m[1]}]`,
    en: (m) => `Grill Rack [${m[1]}]`,
  },
  {
    regex: /^HÓA ĐƠN\s*\[(\d+)\]$/i,
    de: (m) => `BELEG [${m[1]}]`,
    en: (m) => `RECEIPT [${m[1]}]`,
  },
  {
    regex: /^Mâm Lẩu\s*\((\d+)\)$/i,
    de: (m) => `Hotpot-Tisch (${m[1]})`,
    en: (m) => `Hotpot Tray (${m[1]})`,
  },
  {
    regex: /^Phiếu Bàn\s*B-08\s*\((\d+)\)$/i,
    de: (m) => `Tischbon B-08 (${m[1]})`,
    en: (m) => `Table Bill B-08 (${m[1]})`,
  },
  {
    regex: /^Đơn Món Của Bạn\s*\((\d+)\)$/i,
    de: (m) => `Ihre Bestellung (${m[1]})`,
    en: (m) => `Your Order (${m[1]})`,
  },
  {
    regex: /^Bảng Tạm Tính\s*\((\d+)\)$/i,
    de: (m) => `Kalkulation (${m[1]})`,
    en: (m) => `Estimate (${m[1]})`,
  },
  {
    regex: /^Lịch Sử Đơn Nháp\s*\((\d+)\)$/i,
    de: (m) => `Bestellentwürfe (${m[1]})`,
    en: (m) => `Draft Order History (${m[1]})`,
  },
  {
    regex: /^Lịch Đặt Bàn\s*\((\d+)\)$/i,
    de: (m) => `Reservierungen (${m[1]})`,
    en: (m) => `Table Bookings (${m[1]})`,
  },
  {
    regex: /^Hộp Lụa\s*(\d+)\/6\s*Viên(?:\s*·\s*(.+))?$/i,
    de: (m, tr) => `Seidenbox ${m[1]}/6 Macarons${m[2] ? ` · ${tr(m[2])}` : ''}`,
    en: (m, tr) => `Silk Box ${m[1]}/6 Macarons${m[2] ? ` · ${tr(m[2])}` : ''}`,
  },
  {
    regex: /^🎀\s*Hộp Lụa\s*(\d+)\/6\s*Viên$/i,
    de: (m) => `🎀 Seidenbox ${m[1]}/6 Stück`,
    en: (m) => `🎀 Silk Box ${m[1]}/6 Pcs`,
  },
  {
    regex: /^Chén Sốt Của Riêng Bạn\s*\((\d+)\s*vị\)$/i,
    de: (m) => `Ihre eigene Dip-Sauce (${m[1]} Zutaten)`,
    en: (m) => `Your Custom Dipping Bowl (${m[1]} ingredients)`,
  },

  // User & Account greetings
  {
    regex: /^Xin chào,\s*(.+)!$/i,
    de: (m) => `Willkommen, ${m[1]}!`,
    en: (m) => `Welcome, ${m[1]}!`,
  },
  {
    regex: /^Hồ Sơ Thành Viên\s*\((.+)\)$/i,
    de: (m) => `Mitgliedsprofil (${m[1]})`,
    en: (m) => `Member Profile (${m[1]})`,
  },

  // Toast & Cart action messages
  {
    regex: /^Đã thêm\s*(\d+)×\s*(.+)$/i,
    de: (m, tr) => `${m[1]}× ${tr(m[2])} hinzugefügt`,
    en: (m, tr) => `Added ${m[1]}× ${tr(m[2])}`,
  },
  {
    regex: /^(\d+)×\s*(.+)$/,
    de: (m, tr) => `${m[1]}× ${tr(m[2])}`,
    en: (m, tr) => `${m[1]}× ${tr(m[2])}`,
  },
  {
    regex: /^Đã kích hoạt mã ưu đãi\s+(.+)$/i,
    de: (m) => `Gutscheincode ${m[1]} aktiviert`,
    en: (m) => `Promo code ${m[1]} activated`,
  },
  {
    regex: /^Đã áp dụng mã\s+(.+)\s+thành công vào Giỏ bàn ăn của bạn!$/i,
    de: (m) => `Gutscheincode ${m[1]} wurde erfolgreich im Warenkorb eingelöst!`,
    en: (m) => `Voucher code ${m[1]} applied to your table cart!`,
  },
  {
    regex: /^Mã\s+"([^"]+)"\s+không tồn tại\.\s*Vui lòng kiểm tra tại trang Ưu Đãi\.$/i,
    de: (m) => `Code „${m[1]}“ existiert nicht. Bitte prüfen Sie unsere Angebotsseite.`,
    en: (m) => `Code "${m[1]}" does not exist. Please check the Promotions page.`,
  },
  {
    regex: /^Mã\s+"([^"]+)"\s+chưa đến thời gian mở áp dụng\s*\((.+)\)\.$/i,
    de: (m, tr) => `Code „${m[1]}“ ist noch nicht freigeschaltet (${tr(m[2])}).`,
    en: (m, tr) => `Code "${m[1]}" is not open yet (${tr(m[2])}).`,
  },
  {
    regex: /^Đơn hàng cần đạt tối thiểu\s+(.+)\s+để dùng mã\s+(.+)\.$/i,
    de: (m) => `Mindestbestellwert von ${m[1]} erforderlich für den Code ${m[2]}.`,
    en: (m) => `A minimum order of ${m[1]} is required to use code ${m[2]}.`,
  },
  {
    regex: /^Mã\s+(.+)\s+tạm ngưng trừ tiền vì tạm tính hiện tại thấp hơn mức tối thiểu\s+(.+)\.$/i,
    de: (m) => `Code ${m[1]} pausiert, da die aktuelle Zwischensumme unter ${m[2]} liegt.`,
    en: (m) => `Code ${m[1]} is paused because the current subtotal is below ${m[2]}.`,
  },
  {
    regex: /^Giỏ hàng hiện đang trống\s*\(([^)]+)\)\.\s*Hãy chọn món đạt từ\s+(.+)\s+rồi áp mã\s+(.+)\s+nhé!$/i,
    de: (m) => `Ihr Warenkorb ist leer (${m[1]}). Bitte wählen Sie Speisen ab ${m[2]}, um ${m[3]} einzulösen!`,
    en: (m) => `Your cart is empty (${m[1]}). Add dishes totaling at least ${m[2]} to apply ${m[3]}!`,
  },
  {
    regex: /^Giỏ hàng hiện tại\s*\(([^)]+)\)\s*chưa đủ mức tối thiểu\s+(.+)\s+của mã\s+(.+)\.$/i,
    de: (m) => `Ihr aktueller Warenkorb (${m[1]}) erreicht noch nicht den Mindestwert ${m[2]} für ${m[3]}.`,
    en: (m) => `Your current cart (${m[1]}) is below the ${m[2]} minimum for ${m[3]}.`,
  },

  // Checkout & Order buttons
  {
    regex: /^Xác Nhận Đặt Món\s*\((.+)\)$/i,
    de: (m) => `Bestellung bestätigen (${m[1]})`,
    en: (m) => `Confirm Order (${m[1]})`,
  },
  {
    regex: /^Thêm Vào Giỏ\s*\((.+)\)$/i,
    de: (m) => `In den Warenkorb (${m[1]})`,
    en: (m) => `Add to Cart (${m[1]})`,
  },
  {
    regex: /^Đặt trước\s+(\d+)\s+món\s*\((.+)\)$/i,
    de: (m) => `${m[1]} Gänge vorbestellen (${m[2]})`,
    en: (m) => `Pre-order ${m[1]} dishes (${m[2]})`,
  },
  {
    regex: /^\+\s*Đặt Ngay Món Trên Mâm\s*\((.+)\)$/i,
    de: (m) => `+ Dieses Gericht bestellen (${m[1]})`,
    en: (m) => `+ Order Active Dish (${m[1]})`,
  },
  {
    regex: /^🫖\s*Đặt Trọn Tháp Trà Chiều 3 Tầng\s*\((.+)\)$/i,
    de: (m) => `🫖 3-stöckige High-Tea-Etagere bestellen (${m[1]})`,
    en: (m) => `🫖 Order 3-Tier High-Tea Stand (${m[1]})`,
  },
  {
    regex: /^Thắt Nơ Ruy-băng & Cho Vào Túi Quà\s*\((.+)\)$/i,
    de: (m) => `Mit Seidenband verpacken & in den Korb (${m[1]})`,
    en: (m) => `Tie Ribbon & Add to Gift Bag (${m[1]})`,
  },
  {
    regex: /^Đặt Nồi Uyên Ương Đang Sôi\s*\((.+)\)$/i,
    de: (m) => `Köchelnden Yin-Yang-Hotpot wählen (${m[1]})`,
    en: (m) => `Add Simmering Yin-Yang Broth (${m[1]})`,
  },
  {
    regex: /^Thêm Vé Quầy Sốt\s*\((.+)\)$/i,
    de: (m) => `Saucen-Buffet hinzufügen (${m[1]})`,
    en: (m) => `Add Sauce Bar Pass (${m[1]})`,
  },
  {
    regex: /^Đặt Trước Cho Bàn Gia Đình\s*\((.+)\)$/i,
    de: (m) => `Für Familientisch vorbestellen (${m[1]})`,
    en: (m) => `Pre-order for Family Table (${m[1]})`,
  },
  {
    regex: /^Giao tận nơi tới:\s*(.+)$/i,
    de: (m) => `Lieferung an: ${m[1]}`,
    en: (m) => `Delivery to: ${m[1]}`,
  },
  {
    regex: /^Nhận tại quầy 26 Thảo Điền\s*\((.+)\)$/i,
    de: (m, tr) => `Abholung im Restaurant 26 Thảo Điền (${tr(m[1])})`,
    en: (m, tr) => `Counter pickup at 26 Thảo Điền (${tr(m[1])})`,
  },
  {
    regex: /^Chuẩn bị sẵn cho bàn tại quán\s*\((.+)\)$/i,
    de: (m, tr) => `Vorbereitet für Ihren Tisch im Haus (${tr(m[1])})`,
    en: (m, tr) => `Prepared for dine-in table (${tr(m[1])})`,
  },
  {
    regex: /^Sẽ báo mã bàn tại quầy$/i,
    de: () => 'Tischnummer wird am Empfang genannt',
    en: () => 'Will provide table ref at reception',
  },

  // Navigator & Wine pairing & Concept dynamic badges
  {
    regex: /^Mẫu trước:\s*(.+)$/i,
    de: (m, tr) => `Vorheriges Konzept: ${tr(m[1])}`,
    en: (m, tr) => `Previous concept: ${tr(m[1])}`,
  },
  {
    regex: /^Mẫu tiếp:\s*(.+)$/i,
    de: (m, tr) => `Nächstes Konzept: ${tr(m[1])}`,
    en: (m, tr) => `Next concept: ${tr(m[1])}`,
  },
  {
    regex: /^Kèm 1 ly vang\s+(.+)$/i,
    de: (m) => `Inkl. 1 Glas ${m[1]}`,
    en: (m) => `With 1 glass of ${m[1]}`,
  },
  {
    regex: /^Kèm vang\s+(.+)$/i,
    de: (m) => `Weinbegleitung: ${m[1]}`,
    en: (m) => `With wine: ${m[1]}`,
  },
  {
    regex: /^Ghép đôi ly\s+(.+)$/i,
    de: (m) => `Weinempfehlung: ${m[1]}`,
    en: (m) => `Paired with ${m[1]}`,
  },
  {
    regex: /^Ghép theo đĩa\s+(.+)$/i,
    de: (m) => `Abgestimmt auf Vinyl ${m[1]}`,
    en: (m) => `Paired with vinyl ${m[1]}`,
  },
  {
    regex: /^\[Băng Chuyền\]\s*(.+)$/i,
    de: (m, tr) => `[Laufband] ${tr(m[1])}`,
    en: (m, tr) => `[Conveyor] ${tr(m[1])}`,
  },
  {
    regex: /^(.+)\s*·\s*Nhúng\s+(.+)$/i,
    de: (m, tr) => `${tr(m[1])} · Garzeit ${tr(m[2])}`,
    en: (m, tr) => `${tr(m[1])} · Dip ${tr(m[2])}`,
  },
  {
    regex: /^([A-Z_]+)\s*·\s*Lò\s*(\d+°C)$/i,
    de: (m) => `${m[1]} · Holzfeuer ${m[2]}`,
    en: (m) => `${m[1]} · Fire Pit ${m[2]}`,
  },
  {
    regex: /^Sốt:\s*(.+)$/i,
    de: (m, tr) => `Salsa: ${tr(m[1])}`,
    en: (m, tr) => `Salsa: ${tr(m[1])}`,
  },
  {
    regex: /^⚡\s*Thêm\s+(.+)\s+nữa để được TẶNG FREE 01 Trà Tắc Khổng Lồ!$/i,
    de: (m) => `⚡ Noch ${m[1]} bis zum GRATIS 1L Riesen-Kumquat-Eistee!`,
    en: (m) => `⚡ Add ${m[1]} more to unlock a FREE 1L Giant Kumquat Iced Tea!`,
  },
  {
    regex: /^(.+)\s+góc\s+(\d+)$/i,
    de: (m, tr) => `${tr(m[1])} Ansicht ${m[2]}`,
    en: (m, tr) => `${tr(m[1])} view ${m[2]}`,
  },
  {
    regex: /^([\d.,]+)\s*kg\s*·\s*(.+)$/i,
    de: (m, tr) => `${m[1]} kg · ${tr(m[2])}`,
    en: (m, tr) => `${m[1]} kg · ${tr(m[2])}`,
  },

  // Generic counters & units
  {
    regex: /^Còn\s+(\d+)\s+phần(?:\s+tối nay)?$/i,
    de: (m) => `Noch ${m[1]} Portionen verfügbar`,
    en: (m) => `${m[1]} portions left`,
  },
  {
    regex: /^(\d+)\s+khách$/i,
    de: (m) => `${m[1]} Gäste`,
    en: (m) => `${m[1]} guests`,
  },
  {
    regex: /^(\d+)\s+người$/i,
    de: (m) => `${m[1]} Personen`,
    en: (m) => `${m[1]} guests`,
  },
  {
    regex: /^(\d+)\s+vị$/i,
    de: (m) => `${m[1]} Gäste`,
    en: (m) => `${m[1]} guests`,
  },
  {
    regex: /^(\d+)\s+món$/i,
    de: (m) => `${m[1]} Gerichte`,
    en: (m) => `${m[1]} dishes`,
  },
  {
    regex: /^(\d+)\s+phút$/i,
    de: (m) => `${m[1]} Min.`,
    en: (m) => `${m[1]} mins`,
  },
  {
    regex: /^(\d+)\s+giây$/i,
    de: (m) => `${m[1]} Sek.`,
    en: (m) => `${m[1]} sec`,
  },
  {
    regex: /^(\d+)s$/i,
    de: (m) => `${m[1]} Sek.`,
    en: (m) => `${m[1]}s`,
  },
  {
    regex: /^Ô\s*#(\d+)$/i,
    de: (m) => `Fach #${m[1]}`,
    en: (m) => `Slot #${m[1]}`,
  },
  {
    regex: /^CÁNH\s*0?(\d+)$/i,
    de: (m) => `TAFEL 0${m[1]}`,
    en: (m) => `PANEL 0${m[1]}`,
  },
  {
    regex: /^🏮\s*BÁT SỨ CHÍNH DIỆN\s*\(#(\d+)\)$/i,
    de: (m) => `🏮 HAUPTSCHALE IM FOKUS (#${m[1]})`,
    en: (m) => `🏮 FEATURED PORCELAIN BOWL (#${m[1]})`,
  },
  {
    regex: /^Forno a Legna 450°C\s*·\s*Đang Chiếu Trên Mâm Gỗ\s*#(\d+)$/i,
    de: (m) => `Forno a Legna 450°C · Aktuell auf dem Holzbrett #${m[1]}`,
    en: (m) => `Forno a Legna 450°C · Featured on Wooden Peel #${m[1]}`,
  },
];

const DELIMITERS = [' · ', ' — ', ' | ', ' + ', ': '] as const;

export function translateWithPatternsAndSegments(
  normText: string,
  lang: TargetLang,
  exactLookup: LookupFn
): string {
  const direct = exactLookup(normText, lang);
  if (direct !== undefined) return direct;

  const trSub = (sub: string): string => {
    const s = sub.trim();
    if (!s) return sub;
    const hit = exactLookup(s, lang);
    if (hit !== undefined) return hit;
    return translateWithPatternsAndSegments(s, lang, exactLookup);
  };

  for (const rule of PATTERN_RULES) {
    const m = normText.match(rule.regex);
    if (m) {
      return lang === 'de' ? rule.de(m, trSub) : rule.en(m, trSub);
    }
  }

  // Multi-delimiter composite splitting (e.g. cart option summaries joined with " · " or " + ")
  for (const delim of DELIMITERS) {
    if (normText.includes(delim)) {
      const parts = normText.split(delim);
      if (parts.length > 1) {
        let changed = false;
        const mapped = parts.map((part) => {
          const trimmed = part.trim();
          if (!trimmed) return part;
          const translatedPart = trSub(trimmed);
          if (translatedPart !== trimmed) changed = true;
          return translatedPart;
        });
        if (changed) {
          return mapped.join(delim);
        }
      }
    }
  }

  // Handle trailing arrow "→" or leading "← " if base phrase exists in dictionary
  if (normText.endsWith(' →')) {
    const core = normText.slice(0, -2).trim();
    const coreTr = exactLookup(core, lang);
    if (coreTr) return `${coreTr} →`;
  }
  if (normText.startsWith('← ')) {
    const core = normText.slice(2).trim();
    const coreTr = exactLookup(core, lang);
    if (coreTr) return `← ${coreTr}`;
  }

  return normText;
}
