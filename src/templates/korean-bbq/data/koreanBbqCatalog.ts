import { IMG } from '../../../data/conceptsCatalog';
import { registerTemplateCatalog, TemplateDomainCatalog } from '../../../shared/services';

export interface HwaroCarouselSlide {
  id: string;
  hangulBadge: string;
  emberTag: string;
  title: string;
  subtitle: string;
  ssamTip: string;
  dishSlug: string;
  image: string;
}

export interface KoreanPartySetPreset {
  id: 'couple-2' | 'friends-4' | 'feast-6';
  partyLabel: string;
  hangulTitle: string;
  headline: string;
  includedHighlights: string[];
  banchanCount: number;
  targetDishSlug: string;
  savingNote: string;
}

export const HWARO_CAROUSEL_SLIDES: HwaroCarouselSlide[] = [
  {
    id: 'slide-hanwoo',
    hangulBadge: '꽃갈비살 · PRIME MARBLING',
    emberTag: 'THAN TRẮNG BINCHOTAN 450°C',
    title: 'Dẻ Sườn Bò Thượng Hạng Vân Tuyết Cẩm Thạch Nướng Muối Hồng',
    subtitle:
      'Từng lát thịt dày 1.2cm xèo xèo trên vỉ đồng nóng, giữ trọn vị ngọt béo tan chảy khi chấm muối mè rang dầu mè Hàn Quốc.',
    ssamTip: 'Cuốn lá mè Perilla tươi + lát tỏi nướng bùi + chấm muối dầu mè rang.',
    dishSlug: 'de-suon-bo-van-cam-thach-galbisal-binchotan',
    image: IMG.hotpot.wagyuPlate,
  },
  {
    id: 'slide-la-galbi',
    hangulBadge: '양념갈비 · PEAR MARINADE',
    emberTag: 'ƯỚP QUẢ LÊ HÀN QUỐC 24 GIỜ',
    title: 'Sườn Bò Có Xương LA Yangnyeom Galbi Ướp Nước Ép Lê & Táo Đỏ',
    subtitle:
      'Nước ướp truyền thống Seoul từ lê Naju nghiền tự nhiên giúp thớ thịt mềm mọng, xém bóng màu hổ phách thơm nức trên bếp than hồng.',
    ssamTip: 'Cuốn xà lách giòn + hành paro trộn chua cay + tương đậu Ssamjang nhà ủ.',
    dishSlug: 'suon-bo-co-xuong-uop-le-han-quoc-la-galbi',
    image: IMG.steakhouse.ribeye,
  },
  {
    id: 'slide-samgyeopsal',
    hangulBadge: '숙성 삼겹살 · AGED PORK BELLY',
    emberTag: 'KÈM KIMCHI NƯỚNG CHảo ĐÁ',
    title: 'Ba Chỉ Heo Iberico Ủ Lạnh 14 Ngày Nướng Giòn Cạnh Cùng Kimchi Cổ Truyền',
    subtitle:
      'Lớp mỡ trắng giòn sần sật không hề ngấy, chảy nhẹ xuống khay kimchi cải thảo 90 ngày và nấm kim châm tạo nên hương vị chuẩn quán đêm Seoul.',
    ssamTip: 'Kẹp miếng ba chỉ nóng + lát kimchi nướng chua cay + ớt xanh Hàn Quốc.',
    dishSlug: 'ba-chi-heo-iberico-samgyeopsal-nuong-kimchi',
    image: IMG.street.skewers,
  },
  {
    id: 'slide-feast-set',
    hangulBadge: '한남동 한상 · ROYAL SET',
    emberTag: 'MIỄN PHÍ 8 KHAY BANCHAN REFILL',
    title: 'Bàn Tiệc Nướng Hoàng Gia Hannam-dong & Thố Canh Kimchi Sôi Sùng Sục',
    subtitle:
      'Trải nghiệm trọn vẹn văn hóa nướng Hàn Quốc: Grill Master nướng trực tiếp tại bàn hút khói âm cùng 8 món ăn kèm lên men thủ công châm thêm không giới hạn.',
    ssamTip: 'Thưởng thức thịt nướng xen kẽ muỗng canh Kimchi Jjigae nóng cay ấm bụng.',
    dishSlug: 'set-nuong-hoang-gia-hwaro-seoul-cho-nhom',
    image: IMG.hotpot.hero,
  },
];

export const KOREAN_PARTY_PRESETS: KoreanPartySetPreset[] = [
  {
    id: 'couple-2',
    partyLabel: 'Bàn Đôi 2 Khách',
    hangulTitle: '커플 화로 세트',
    headline: 'Combo Hẹn Hò Seoul — Dẻ Sườn Bò Vân Tuyết + Ba Chỉ Iberico & Canh Kimchi',
    includedHighlights: [
      '220g Dẻ sườn bò vân cẩm thạch Galbisal nướng muối hồng',
      '200g Ba chỉ heo Iberico Samgyeopsal & Nấm đùi gà nướng bơ tỏi',
      '1 Thố đá canh Kimchi Jjigae sôi nóng + 8 Khay Banchan châm miễn phí',
    ],
    banchanCount: 8,
    targetDishSlug: 'de-suon-bo-van-cam-thach-galbisal-binchotan',
    savingNote: 'Grill Master nướng phục vụ trọn bữa tại bàn hút khói âm',
  },
  {
    id: 'friends-4',
    partyLabel: 'Nhóm Bạn 3 – 4 Khách',
    hangulTitle: '한남동 시그니처 세트',
    headline: 'Set Nướng Hoàng Gia Hannam-dong — 4 Phần Thịt Thượng Hạng & Bánh Xèo Hải Sản',
    includedHighlights: [
      '550g Tổng hợp Dẻ sườn bò 1++, Sườn LA Galbi ướp lê Hàn & Thăn ngoại Wagyu',
      '250g Má heo giòn Hangjeongsal + 1 Đĩa bánh xèo hải sản Haemul Pajeon giòn rụm',
      'Trứng hấp thố đá Gyeranjjim phồng mịn + 8 Khay Banchan & Rau cuốn Ssam tươi',
    ],
    banchanCount: 8,
    targetDishSlug: 'set-nuong-hoang-gia-hwaro-seoul-cho-nhom',
    savingNote: 'Tiết kiệm 15% so với gọi lẻ từng đĩa thịt',
  },
  {
    id: 'feast-6',
    partyLabel: 'Tiệc Nhóm 6 – 8 Khách',
    hangulTitle: '회식 프리미엄 한상',
    headline: 'Đại Tiệc Hoesik Phòng Riêng — Thuyền Thịt Nướng Binchotan & Cơm Trộn Thố Đá',
    includedHighlights: [
      '1.2kg Đại tiệc Bò Vân Tuyết, Sườn LA Galbi, Ba chỉ Iberico & Bạch tuộc xốt cay Gochujang',
      '2 Thố canh Kimchi & Tương đậu hải sản + Cơm trộn thố đá nóng Dolsot Bibimbap',
      'Không gian phòng riêng Ondol cách âm + Châm miễn phí toàn bộ Banchan & Rau lá mè',
    ],
    banchanCount: 8,
    targetDishSlug: 'set-nuong-hoang-gia-hwaro-seoul-cho-nhom',
    savingNote: 'Áp thêm mã SEOULBBQ15 giảm trực tiếp 15% trên tổng hóa đơn',
  },
];

export const KOREAN_BANCHAN_8_LIST = [
  'Kimchi cải thảo ủ chum đất 90 ngày',
  'Củ cải muối vàng giòn chua ngọt',
  'Rau cải bó xôi trộn dầu mè rang',
  'Hành paro chẻ sợi trộn ớt bột Gochugaru',
  'Khoai tây bi rim nước tương mật ngô',
  'Giá đỗ tương Hàn Quốc trộn tỏi giòn',
  'Trứng cút kho tương đen đậm đà',
  'Rổ lá mè Perilla, xà lách & ớt xanh tươi',
];

export const KOREAN_BBQ_CATALOG: TemplateDomainCatalog = {
  categories: [
    {
      id: 'prime-beef-bbq',
      templateId: 'korean-bbq',
      label: 'Thịt Bò Thượng Hạng 1++',
      nativeLabel: '프리미엄 소고기 구이',
    },
    {
      id: 'pork-marinated-galbi',
      templateId: 'korean-bbq',
      label: 'Heo Iberico & Sườn Ướp Lê Hàn',
      nativeLabel: '숙성 돼지고기 & 양념구이',
    },
    {
      id: 'stone-pot-pocha',
      templateId: 'korean-bbq',
      label: 'Canh Thố Đá & Món Nóng Seoul',
      nativeLabel: '뚝배기 찌개 & 일품요리',
    },
    {
      id: 'group-bbq-sets',
      templateId: 'korean-bbq',
      label: 'Set Nướng Nhóm Kèm 8 Banchan',
      nativeLabel: '화로 모둠 세트',
    },
  ],
  dishes: [
    {
      id: 'kbbq-01',
      templateId: 'korean-bbq',
      slug: 'de-suon-bo-van-cam-thach-galbisal-binchotan',
      name: 'Dẻ Sườn Bò Thượng Hạng Vân Tuyết Galbisal Nướng Than Trắng (200g)',
      subtitle: '꽃갈비살 · Cắt tay từng dải vân mỡ cẩm thạch · Kèm 8 khay Banchan miễn phí',
      category: 'prime-beef-bbq',
      price: 465000,
      availability: 'available',
      isSignature: true,
      prepMinutes: 10,
      kcal: 540,
      proteinGrams: 46,
      spiceLevel: 0,
      dietaryTags: ['200g Galbisal', 'Nướng Muối Hồng', '8 Banchan Free'],
      ingredients: [
        'Dẻ sườn bò rút xương hạng vân mỡ cẩm thạch cao thái miếng con chì dày 1.2cm',
        'Muối hồng Andes, dầu mè rang Hàn Quốc ép nguyên chất & nấm đùi gà thái lát',
        'Kèm trọn bộ 8 khay Banchan lên men thủ công & rổ rau lá mè Perilla tươi',
      ],
      allergens: ['Mè (Vừng)', 'Đậu nành (trong tương chấm Ssamjang)'],
      shortDesc:
        'Phần thịt nằm giữa các dẻ sườn giàu vân mỡ li ti: khi chạm mặt vỉ đồng 450°C liền dậy mùi thơm bơ béo ngậy, bên trong mọng ngọt tự nhiên.',
      storyDesc:
        'Nhân viên Grill Master tại Hwaro Seoul sẽ đo nhiệt vỉ đồng bằng tia hồng ngoại trước khi đặt thịt để khóa trọn dịch ngọt trong 90 giây nướng.',
      images: [IMG.hotpot.wagyuPlate, IMG.steakhouse.ribeye],
      drinkPairing: {
        name: 'Chai Rượu Gạo Tươi Makgeolli Hạt Dẻ Ướp Lạnh (750ml)',
        extraPrice: 185000,
        note: 'Vị ngọt dịu có gas nhẹ của rượu gạo làm tươi mới vị giác giữa các lượt thịt nướng.',
      },
      optionGroups: [
        {
          id: 'seasoning-choice',
          title: 'Chọn phong cách tẩm ướp trước khi lên vỉ',
          required: true,
          choices: [
            { id: 'pure-salt', label: 'Mộc nguyên bản chấm muối hồng & dầu mè rang (Khuyên dùng)', extraPrice: 0 },
            { id: 'garlic-sesame', label: 'Xóc nhẹ dầu mè tỏi tươi & tiêu đen Hàn Quốc', extraPrice: 0 },
          ],
        },
      ],
      badge: '꽃갈비살 · BEST SELLER',
    },
    {
      id: 'kbbq-02',
      templateId: 'korean-bbq',
      slug: 'suon-bo-co-xuong-uop-le-han-quoc-la-galbi',
      name: 'Sườn Bò Có Xương LA Yangnyeom Galbi Ướp Nước Ép Lê Hàn 24 Giờ (280g)',
      subtitle: 'LA 양념갈비 · Sốt tương Ganjang ủ lê Naju & táo đỏ ngọt thanh',
      category: 'pork-marinated-galbi',
      price: 425000,
      availability: 'available',
      isSignature: true,
      prepMinutes: 12,
      kcal: 620,
      proteinGrams: 48,
      spiceLevel: 1,
      dietaryTags: ['280g LA Galbi', 'Sốt Lê Naju 24h', 'Đậm Đà Dễ Ăn'],
      ingredients: [
        'Dải sườn bò Mỹ cắt ngang 3 mắt xương dày 1cm ướp lạnh suốt 24 giờ',
        'Nước cốt lê Hàn Quốc, táo đỏ, nước tương Ganjang ủ tự nhiên, dầu mè & hành boa-rô',
        'Hạt mè trắng rang thơm & bộ 8 khay Banchan ăn kèm không giới hạn',
      ],
      allergens: ['Đậu nành', 'Lúa mì (Nước tương Hàn)', 'Mè'],
      shortDesc:
        'Enzyme tự nhiên từ quả lê Hàn giúp thớ sườn mềm tan, lớp sốt caramel hóa trên than đỏ tạo màu nâu cánh gián bóng bẩy quyến rũ.',
      images: [IMG.steakhouse.ribeye, IMG.hotpot.wagyuPlate],
      drinkPairing: {
        name: 'Trà Mận Xanh Hàn Quốc Maesil-cha Đá Viên Thanh Mát',
        extraPrice: 68000,
        note: 'Vị chua ngọt của mận xanh cân bằng hoàn hảo vị đậm đà của sốt nướng Galbi.',
      },
      optionGroups: [
        {
          id: 'grill-service',
          title: 'Dịch vụ nướng tại bàn',
          required: true,
          choices: [
            { id: 'master-grill', label: 'Grill Master nướng & cắt miếng vừa ăn trực tiếp tại bàn', extraPrice: 0 },
            { id: 'kitchen-charcoal', label: 'Bếp nướng sẵn trên than Binchotan, dọn trên đĩa gang nóng', extraPrice: 0 },
          ],
        },
      ],
      badge: '양념갈비 · 24H MARINADE',
    },
    {
      id: 'kbbq-03',
      templateId: 'korean-bbq',
      slug: 'ba-chi-heo-iberico-samgyeopsal-nuong-kimchi',
      name: 'Ba Chỉ Heo Iberico Ủ Lạnh 14 Ngày Samgyeopsal & Kimchi Nướng Vỉ Đá (240g)',
      subtitle: '숙성 삼겹살 · Vỏ giòn rụm, mỡ thơm hạt sồi · Cuốn lá mè Perilla',
      category: 'pork-marinated-galbi',
      price: 335000,
      availability: 'available',
      isSignature: true,
      prepMinutes: 10,
      kcal: 640,
      proteinGrams: 39,
      spiceLevel: 1,
      dietaryTags: ['240g Iberico', 'Ủ Lạnh 14 Ngày', 'Kèm Kimchi Nướng'],
      ingredients: [
        'Thịt ba chỉ heo Iberico dày 1.8cm khứa vảy rồng giúp chín giòn đều từ ngoài vào trong',
        'Kimchi cải thảo 90 ngày, tỏi tép tươi, nấm kim châm & tương chấm Ssamjang hạt óc chó',
      ],
      allergens: ['Đậu nành', 'Hạt óc chó (trong tương Ssamjang)'],
      shortDesc:
        'Linh hồn của những buổi tụ họp Seoul: miếng ba chỉ vàng ruộm giòn cạnh kẹp cùng kimchi nướng xém chua cay và lá mè thơm nồng.',
      images: [IMG.street.skewers, IMG.hotpot.hero],
      optionGroups: [],
      badge: '삼겹살 · SEOUL CLASSIC',
    },
    {
      id: 'kbbq-04',
      templateId: 'korean-bbq',
      slug: 'than-ngoai-wagyu-nuong-da-muoi-ssamjang',
      name: 'Thăn Ngoại Bò Wagyu Cắt Khối Vuông Saeng-Deungsim & Sốt Tỏi Nướng Bơ (220g)',
      subtitle: '와규 등심 · Thớ thịt dày mọng nước · Chấm muối tiêu chanh Hàn',
      category: 'prime-beef-bbq',
      price: 520000,
      availability: 'available',
      prepMinutes: 11,
      kcal: 580,
      proteinGrams: 49,
      spiceLevel: 0,
      dietaryTags: ['220g Wagyu Cube', 'MBS 6+', 'Bơ Tỏi Nướng'],
      ingredients: [
        'Thăn ngoại Wagyu cắt khối vuông 2.5cm nướng áp nhanh 4 mặt trên than trắng',
        'Chén nhỏ bơ tỏi tép Hàn Quốc sôi lăn tăn trên mặt vỉ nướng & hành tây tím ngọt',
      ],
      allergens: ['Sữa (Bơ tỏi)', 'Mè'],
      shortDesc:
        'Bên ngoài xém thơm bốn cạnh, bên trong giữ nguyên tâm hồng mọng nước, chấm ngập vào chén tỏi nướng bơ sôi sùng sục trên vỉ.',
      images: [IMG.steakhouse.lambChop, IMG.hotpot.wagyuPlate],
      optionGroups: [],
    },
    {
      id: 'kbbq-05',
      templateId: 'korean-bbq',
      slug: 'bach-tuoc-xot-cay-gochujang-nuong-than-hong',
      name: 'Bạch Tuộc Baby & Má Heo Giòn Xốt Tương Ớt Gochujang Lửa Hồng (250g)',
      subtitle: '쭈꾸미 불고기 · Cay nồng bắt vị · Đậm chất quán nhậu đêm Pocha',
      category: 'pork-marinated-galbi',
      price: 315000,
      availability: 'available',
      prepMinutes: 12,
      kcal: 470,
      proteinGrams: 38,
      spiceLevel: 3,
      dietaryTags: ['Cay Nồng 🌶🌶', 'Gochujang Ủ Chum', 'Giòn Sần Sật'],
      ingredients: [
        'Bạch tuộc baby tươi giòn & má heo Hangjeongsal thái lát mỏng',
        'Tương ớt đỏ Gochujang lên men truyền thống, mật mạch nha, tỏi băm & lá vừng',
      ],
      allergens: ['Nhuyễn thể (Bạch tuộc)', 'Đậu nành', 'Lúa mì', 'Mè'],
      shortDesc:
        'Sắc đỏ cam rực rỡ trên vỉ gang nóng cùng mùi thơm cay nồng của tương ớt Hàn Quốc khiến ai đi ngang cũng không thể cưỡng lại.',
      images: [IMG.hotpot.spicyBroth, IMG.street.skewers],
      optionGroups: [],
      badge: '매운맛 · SPICY FIRE',
    },
    {
      id: 'kbbq-06',
      templateId: 'korean-bbq',
      slug: 'canh-kimchi-thit-heo-dau-hu-non-tho-da',
      name: 'Canh Kimchi Cổ Truyền Hầm Thịt Ba Chỉ & Đậu Hũ Non Sôi Thố Đá (Kimchi Jjigae)',
      subtitle: '김치찌개 · Sôi sùng sục tại bàn · Tặng kèm 1 chén cơm gạo dẻo Hàn Quốc',
      category: 'stone-pot-pocha',
      price: 175000,
      availability: 'available',
      isSignature: true,
      prepMinutes: 12,
      kcal: 430,
      proteinGrams: 24,
      spiceLevel: 2,
      dietaryTags: ['Thố Đá Ttukbaegi', 'Kèm Cơm Trắng', 'Cay Ấm Bụng'],
      ingredients: [
        'Kimchi cải thảo ủ chín 120 ngày xào thơm cùng thịt ba chỉ heo & hành boa-rô',
        'Nước dùng cá cơm tảo bẹ ninh 6 giờ, đậu hũ non mềm mượt & bánh gạo Tteok',
      ],
      allergens: ['Cá (Nước dùng cá cơm)', 'Đậu nành'],
      shortDesc:
        'Vị chua cay sâu lắng và nóng hổi tới tận muỗng cuối cùng trong chiếc thố đá đen giữ nhiệt truyền thống.',
      images: [IMG.japanese.ramen, IMG.hotpot.spicyBroth],
      optionGroups: [],
    },
    {
      id: 'kbbq-07',
      templateId: 'korean-bbq',
      slug: 'banh-xeo-hai-san-hanh-la-gion-haemul-pajeon',
      name: 'Bánh Xèo Hải Sản Hành Lá Non Giòn Rụm Chấm Tương Giấm Hành (Haemul Pajeon)',
      subtitle: '해물파전 · Đầy ắp mực tươi, tôm biển & hành lá nướng chảo gang',
      category: 'stone-pot-pocha',
      price: 215000,
      availability: 'available',
      prepMinutes: 13,
      kcal: 510,
      proteinGrams: 26,
      spiceLevel: 0,
      dietaryTags: ['Chảo Gang Giòn', 'Hải Sản Tươi', 'Dễ Chia Sẻ'],
      ingredients: [
        'Mực ống tươi, tôm sú nõn, nghêu sạch & hành lá non xếp nguyên cây trên chảo gang',
        'Lớp bột gạo giòn mỏng phủ trứng gà tươi & chén nước tương giấm hành ớt nhẹ',
      ],
      allergens: ['Giáp xác (Tôm)', 'Nhuyễn thể (Mực)', 'Trứng', 'Lúa mì'],
      shortDesc:
        'Vành bánh vàng giòn rụm như bánh quy trong khi phần nhân giữa mềm ngọt ngập tràn hải sản tươi và hương hành nướng thơm lừng.',
      images: [IMG.japanese.gyoza, IMG.street.feast],
      optionGroups: [],
    },
    {
      id: 'kbbq-08',
      templateId: 'korean-bbq',
      slug: 'set-nuong-hoang-gia-hwaro-seoul-cho-nhom',
      name: 'Set Nướng Hoàng Gia Hannam-dong Cho 3–4 Khách (550g Thịt Tuyển & 8 Banchan)',
      subtitle: '한남동 모둠 한상 · Dẻ sườn bò 1++, Sườn LA Galbi, Ba chỉ Iberico & Trứng hấp thố đá',
      category: 'group-bbq-sets',
      price: 1180000,
      availability: 'available',
      isSignature: true,
      prepMinutes: 15,
      kcal: 1680,
      proteinGrams: 132,
      spiceLevel: 1,
      dietaryTags: ['Set 3–4 Khách', '550g Thịt Thượng Hạng', 'Tặng Trứng Hấp'],
      ingredients: [
        '180g Dẻ sườn bò Galbisal + 200g Sườn bò LA Galbi ướp lê + 170g Ba chỉ heo Iberico',
        '1 Thố trứng hấp phô mai phồng Gyeranjjim + 1 Thố canh Kimchi hoặc Canh tương đậu',
        'Châm thêm miễn phí không giới hạn 8 khay Banchan & rổ rau cuốn lá mè tươi',
      ],
      allergens: ['Đậu nành', 'Trứng', 'Sữa', 'Mè'],
      shortDesc:
        'Lựa chọn hoàn hảo và kinh tế nhất cho bàn gia đình hoặc nhóm bạn: thưởng thức trọn 3 dòng thịt nướng đắt giá nhất cùng bàn tiệc đầy ắp món kèm.',
      images: [IMG.hotpot.hero, IMG.hotpot.wagyuPlate],
      optionGroups: [
        {
          id: 'stew-choice',
          title: 'Chọn thố canh nóng đi kèm trong Set',
          required: true,
          choices: [
            { id: 'kimchi-stew', label: 'Canh Kimchi Thịt Heo Đậu Hũ Non (Cay vừa đậm đà)', extraPrice: 0 },
            { id: 'doenjang-stew', label: 'Canh Tương Đậu Hải Sản Doenjang Jjigae (Không cay, thanh ngọt)', extraPrice: 0 },
          ],
        },
      ],
      badge: '모둠 한상 · GROUP VALUE',
    },
  ],
  seatingZones: [
    {
      id: 'kbbq-zone-main-grill',
      templateId: 'korean-bbq',
      name: 'Bàn Nướng Đá Đen Hút Khói Âm Sảnh Hannam-dong',
      capacityLabel: '2 – 4 khách · Vỉ nướng đồng than trắng Binchotan không ám mùi áo',
      minGuests: 2,
      maxGuests: 4,
      tablesPerSlot: 8,
      description:
        'Không gian sôi động ánh đèn cam đỏ ấm áp chuẩn Seoul đương đại với hệ thống hút khói âm dưới mặt bàn giữ trang phục luôn thơm tho.',
      image: IMG.hotpot.hero,
    },
    {
      id: 'kbbq-zone-pocha-booth',
      templateId: 'korean-bbq',
      name: 'Ghế Booth Da Đen Bán Riêng Tư (Seoul Night Booth)',
      capacityLabel: '3 – 6 khách · Tụ họp bạn bè, liên hoan sau giờ làm & cạn ly Soju/Makgeolli',
      minGuests: 3,
      maxGuests: 6,
      tablesPerSlot: 6,
      description:
        'Bàn rộng bày thoải mái 8 khay Banchan cùng hai bếp than song song giúp nướng nhanh cho nhóm 4–6 người.',
      image: IMG.street.feast,
    },
    {
      id: 'kbbq-zone-ondol-vip',
      templateId: 'korean-bbq',
      name: 'Phòng VIP Khép Kín Phong Cách Hàn Hiện Đại (Hoesik Private Room)',
      capacityLabel: '6 – 16 khách · Grill Master phục vụ riêng & cách âm tuyệt đối',
      minGuests: 6,
      maxGuests: 16,
      tablesPerSlot: 3,
      description:
        'Phòng riêng sang trọng dành cho đại gia đình hoặc tiệc liên hoan công ty (Hoesik) với nhân viên nướng chuyên trách suốt buổi.',
      image: IMG.luxury.interior,
    },
  ],
  vouchers: [
    {
      code: 'SEOULBBQ15',
      templateId: 'korean-bbq',
      title: 'Ưu Đãi Lửa Hồng Hwaro Seoul — Giảm 15% Bàn Tiệc Nướng',
      subtitle: 'Giảm 15% (tối đa 8,00 €) cho đơn thịt nướng & Set nhóm từ 28,00 €.',
      category: 'order',
      discountType: 'percent',
      discountValue: 15,
      maxDiscount: 200000,
      minOrderAmount: 700000,
      validUntil: '2027-12-31',
      status: 'active',
      conditions: 'Áp dụng tại nhà hàng hoặc giao Set thịt nướng kèm đủ 8 hộp Banchan tận nhà.',
    },
    {
      code: 'HWAROVIP',
      templateId: 'korean-bbq',
      title: 'Đặc Quyền Hội Viên SSO — Giảm Ngay 5,00 € Khi Đặt Set Hoàng Gia',
      subtitle: 'Ưu đãi tài khoản SSO dùng chung hệ thống cho hóa đơn từ 36,00 €.',
      category: 'member',
      discountType: 'fixed',
      discountValue: 125000,
      minOrderAmount: 900000,
      requiresAuth: true,
      validUntil: '2027-12-31',
      status: 'active',
      conditions: 'Đăng nhập tài khoản hội viên SSO trước khi áp dụng mã tại Vỉ Nướng.',
    },
    {
      code: 'WELCOME2EUR',
      templateId: 'GLOBAL',
      title: 'Ưu Đãi Chào Thực Khách Mới — Giảm Ngay 2,00 €',
      subtitle: 'Áp dụng cho mọi đơn đặt món từ 14,00 €.',
      category: 'order',
      discountType: 'fixed',
      discountValue: 50000,
      minOrderAmount: 350000,
      validUntil: '2027-12-31',
      status: 'active',
      conditions: 'Áp dụng cho mọi hình thức nhận món.',
    },
  ],
  seedReviews: [
    {
      id: 'kbbq-rev-01',
      templateId: 'korean-bbq',
      authorName: 'Jisoo Kim & Nhóm bạn',
      occasionOrRole: 'Tiệc nướng cuối tuần tại Booth Da Đen Hannam-dong',
      rating: 5,
      comment:
        'Dẻ sườn bò Galbisal và sườn LA Galbi ướp lê mềm ngọt đúng chuẩn những quán nướng cao cấp ở Seoul! Hệ thống hút khói âm cực êm, ăn xong áo khoác không hề ám mùi và 8 món Banchan được châm thêm liên tục rất hào phóng.',
      createdAt: '2026-11-30',
    },
    {
      id: 'kbbq-rev-02',
      templateId: 'korean-bbq',
      authorName: 'Anh Hoàng Nam · Trưởng phòng Marketing',
      occasionOrRole: 'Tiệc Hoesik phòng riêng 10 người',
      rating: 5,
      comment:
        'Bạn Grill Master nướng thịt canh lửa than trắng cực khéo, miếng ba chỉ Iberico giòn cạnh cuốn lá mè tươi và tương Ssamjang hạt óc chó ăn mê mẩn. Set nhóm 4 người rất đầy đặn và dễ chọn.',
      createdAt: '2026-12-05',
    },
  ],
};

registerTemplateCatalog('korean-bbq', KOREAN_BBQ_CATALOG);
