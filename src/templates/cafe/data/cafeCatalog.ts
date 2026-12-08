import { IMG } from '../../../data/conceptsCatalog';
import { registerTemplateCatalog, TemplateDomainCatalog } from '../../../shared/services';

export interface CafeEditorialSlide {
  id: string;
  issueCaption: string;
  bakeTimeTag: string;
  title: string;
  editorialNote: string;
  tastingNotes: string;
  pastelTone: string;
  image: string;
  dishSlug: string;
}

export interface CoffeePastryPairingRitual {
  id: 'pour-over' | 'oat-cortado' | 'bergamot-coldbrew';
  methodLabel: string;
  roastLevel: string;
  coffeeTitle: string;
  originBean: string;
  aromaNotes: string[];
  floralScore: number;
  sweetnessScore: number;
  bodyScore: number;
  pairedPastryName: string;
  pairingHarmony: string;
  coffeeSlug: string;
  pastrySlug: string;
  image: string;
}

export const CAFE_LOOKBOOK_SLIDES: CafeEditorialSlide[] = [
  {
    id: 'slide-morning-bake',
    issueCaption: 'ÉDITION 01 · MẺ BÁNH ĐẦU NGÀY 07:15',
    bakeTimeTag: 'RA LÒ MỖI 45 PHÚT',
    title: 'Croissant 27 Lớp Bơ Pháp Isigny & Lớp Kem Hạt Dẻ Cười Pastel Mịn Màng',
    editorialNote:
      'Tiếng vỏ bánh ngàn lớp vỡ giòn tan hòa cùng hương bơ lên men Normandy ấm áp lan khắp căn phòng nhỏ trên phố Mạc Thị Bưởi.',
    tastingNotes: 'Nốt hương: Bơ nâu hạt phỉ · Mật ong hoa rừng · Hạt dẻ cười Bronte',
    pastelTone: '#f4dce2',
    image: IMG.french.croissant,
    dishSlug: 'croissant-bo-phap-27-lop-kem-pistachio',
  },
  {
    id: 'slide-afternoon-pastry',
    issueCaption: 'ÉDITION 02 · SALON TRÀ CHIỀU 14:30',
    bakeTimeTag: 'BỘ SƯU TẬP PASTEL',
    title: 'Hộp Quà Macaron Hồng Phấn Hoa Hồng Damask, Mâm Xôi & Trà Bá Tước',
    editorialNote:
      'Vỏ bánh hạnh nhân mỏng nhẹ ôm lấy nhân ganache sô-cô-la trắng đánh bông cùng cánh hoa hồng hữu cơ và quả mọng tươi.',
    tastingNotes: 'Nốt hương: Cánh hoa hồng sớm · Quả mâm xôi chín · Cam Bergamot',
    pastelTone: '#efe8f6',
    image: IMG.french.macaron,
    dishSlug: 'hop-qua-coffret-macaron-pastel-6-vi',
  },
  {
    id: 'slide-evening-tart',
    issueCaption: 'ÉDITION 03 · PÂTISSERIE THỦ CÔNG 16:00',
    bakeTimeTag: 'ĐẾ BÁNH BƠ HẠNH NHÂN',
    title: 'Tart Dâu Tây & Phúc Bồn Tử Trên Nền Kem Vani Bourbon Madagascar',
    editorialNote:
      'Sự cân bằng duyên dáng giữa đế bánh pâte sucrée giòn thơm, kem trứng vani nấu hạt thật và sắc đỏ hồng tươi mọng của trái cây vùng cao.',
    tastingNotes: 'Nốt hương: Vani hạt đen · Dâu tây sương sớm · Vỏ chanh vàng bào',
    pastelTone: '#f8e5d7',
    image: IMG.french.tart,
    dishSlug: 'tart-dau-tay-phuc-bon-tu-kem-vani-bourbon',
  },
];

export const COFFEE_PASTRY_PAIRINGS: CoffeePastryPairingRitual[] = [
  {
    id: 'pour-over',
    methodLabel: 'Pour-Over V60 Thủ Công',
    roastLevel: 'Rang Sáng (Light-Medium Roast · 92°C)',
    coffeeTitle: 'Ethiopia Yirgacheffe Washed — Chiết Xuất Bình Thủy Tinh V60',
    originBean: 'Độ cao 1.950m · Sơ chế ướt truyền thống',
    aromaNotes: ['Hoa nhài trắng', 'Quả đào chín', 'Mật ong thanh'],
    floralScore: 94,
    sweetnessScore: 82,
    bodyScore: 64,
    pairedPastryName: 'Tart Dâu Tây & Phúc Bồn Tử Kem Vani Bourbon',
    pairingHarmony:
      'Vị chua thanh tựa trà hoa nhài của Ethiopia làm bừng sáng lớp kem vani mượt mà và vị ngọt mọng của dâu tây tươi.',
    coffeeSlug: 'pour-over-v60-ethiopia-yirgacheffe-hoa-nhai',
    pastrySlug: 'tart-dau-tay-phuc-bon-tu-kem-vani-bourbon',
    image: IMG.french.tart,
  },
  {
    id: 'oat-cortado',
    methodLabel: 'Espresso & Sữa Hạt Cortado',
    roastLevel: 'Rang Vừa Đậm (Medium Espresso · Crema Nâu Óng)',
    coffeeTitle: 'Velvet Oat Cortado — Hạt Colombia Huila & Sữa Yến Mạch Barista',
    originBean: 'Độ cao 1.750m · Nốt sô-cô-la sữa & hạt phỉ nướng',
    aromaNotes: ['Caramel bơ nâu', 'Hạt phỉ rang', 'Sô-cô-la sữa'],
    floralScore: 68,
    sweetnessScore: 90,
    bodyScore: 92,
    pairedPastryName: 'Croissant 27 Lớp Bơ Pháp Isigny Kem Pistachio',
    pairingHarmony:
      'Độ sánh mượt béo dịu của Cortado ôm trọn từng lớp bánh croissant bơ Pháp giòn rụm và hậu vị bùi ngậy của hạt dẻ cười.',
    coffeeSlug: 'velvet-oat-cortado-colombia-huila',
    pastrySlug: 'croissant-bo-phap-27-lop-kem-pistachio',
    image: IMG.french.croissant,
  },
  {
    id: 'bergamot-coldbrew',
    methodLabel: 'Cold Brew Ủ Lạnh 18 Giờ',
    roastLevel: 'Rang Vừa Sáng (Slow Cold Steep · 4°C)',
    coffeeTitle: 'Rose & Bergamot Cold Brew — Ủ Lạnh 18 Giờ Phủ Bọt Kem Muối Hồng',
    originBean: 'Phối trộn Arabica Cầu Đất & Kenya AA',
    aromaNotes: ['Vỏ cam Bergamot', 'Hồng cổ sương mai', 'Đường nâu mía'],
    floralScore: 88,
    sweetnessScore: 86,
    bodyScore: 76,
    pairedPastryName: 'Hộp Coffret 6 Macaron Pastel Hồng Phấn & Bá Tước',
    pairingHarmony:
      'Lớp bọt kem muối hồng mịn như nhung nâng tầm từng chiếc macaron hạnh nhân tan nhẹ nơi đầu lưỡi trong buổi chiều thư thái.',
    coffeeSlug: 'cold-brew-u-lanh-18h-cam-bergamot-kem-muoi',
    pastrySlug: 'hop-qua-coffret-macaron-pastel-6-vi',
    image: IMG.french.macaron,
  },
];

export const CAFE_CATALOG: TemplateDomainCatalog = {
  categories: [
    {
      id: 'specialty-coffee',
      templateId: 'cafe',
      label: 'Cà Phê Đặc Sản Single-Origin',
      nativeLabel: "L'Art du Café & Roastery",
    },
    {
      id: 'viennoiserie',
      templateId: 'cafe',
      label: 'Bánh Nướng Ngàn Lớp Bơ Pháp',
      nativeLabel: 'La Viennoiserie du Matin',
    },
    {
      id: 'pastel-patisserie',
      templateId: 'cafe',
      label: 'Bánh Ngọt Pâtisserie Pastel',
      nativeLabel: 'Haute Pâtisserie',
    },
    {
      id: 'coffret-afternoon-tea',
      templateId: 'cafe',
      label: 'Hộp Quà Coffret & Trà Chiều',
      nativeLabel: 'Salon de Thé & Coffrets',
    },
  ],
  dishes: [
    {
      id: 'cf-01',
      templateId: 'cafe',
      slug: 'croissant-bo-phap-27-lop-kem-pistachio',
      name: 'Croissant Ngàn Lớp Bơ Pháp Isigny AOP Nhân Kem Hạt Dẻ Cười Pastel',
      subtitle: 'Cán tay 27 lớp · Ra lò nóng mỗi 45 phút · Bơ lên men Normandy',
      category: 'viennoiserie',
      price: 115000,
      availability: 'available',
      isSignature: true,
      isVegetarian: true,
      prepMinutes: 6,
      kcal: 360,
      dietaryTags: ['Mẻ Bánh 07:15', 'Bơ Isigny AOP', 'Thủ Công'],
      ingredients: [
        'Bột mì T55 Pháp ủ men tự nhiên 24 giờ & Bơ lạt lên men Isigny Sainte-Mère',
        'Kem diplomat hạt dẻ cười Bronte nghiền mịn màu xanh pastel dịu nhẹ',
        'Vụn hạt pistachio rang giòn & bụi đường tuyết mỏng',
      ],
      allergens: ['Lúa mì (Gluten)', 'Sữa & Bơ Pháp', 'Hạt dẻ cười', 'Trứng'],
      shortDesc:
        'Vỏ bánh vàng nâu óng ả vỡ giòn rụm thành từng mảnh mỏng, bên trong là cấu trúc tổ ong mềm ẩm đẫm hương bơ và kem pistachio thanh ngọt.',
      storyDesc:
        'Thợ bánh tại Atelier bắt đầu cán bột trong phòng lạnh 16°C từ 4 giờ sáng để 27 lớp bơ Pháp tách bạch hoàn hảo khi gặp nhiệt lò đá 195°C.',
      images: [IMG.french.croissant, IMG.french.teaSalon],
      drinkPairing: {
        name: 'Velvet Oat Cortado — Hạt Colombia Huila',
        extraPrice: 88000,
        note: 'Nốt hạt phỉ và caramel của Cortado tôn trọn hương bơ Pháp nồng nàn.',
      },
      optionGroups: [
        {
          id: 'warming-style',
          title: 'Trải nghiệm thưởng thức bánh nướng',
          required: true,
          choices: [
            { id: 'oven-warm', label: 'Ủ ấm lò 3 phút cho vỏ giòn tan trước khi dọn', extraPrice: 0 },
            { id: 'room-temp', label: 'Dùng nhiệt độ phòng để kem Pistachio mát mịn', extraPrice: 0 },
          ],
        },
      ],
      badge: 'RA LÒ MỖI 45 PHÚT',
    },
    {
      id: 'cf-02',
      templateId: 'cafe',
      slug: 'pour-over-v60-ethiopia-yirgacheffe-hoa-nhai',
      name: 'Pour-Over V60 Ethiopia Yirgacheffe — Hương Hoa Nhài Trắng & Đào Chín',
      subtitle: 'Rang sáng thủ công tại xưởng · Chiết xuất bình thủy tinh 92°C',
      category: 'specialty-coffee',
      price: 128000,
      availability: 'available',
      isSignature: true,
      isVegetarian: true,
      prepMinutes: 8,
      kcal: 15,
      dietaryTags: ['Single-Origin', 'Light Roast', 'Hoa Nhài & Đào'],
      ingredients: [
        '18g Hạt Arabica Ethiopia Yirgacheffe Grade 1 rang mới trong 7 ngày',
        'Nước khoáng cân bằng TDS 110ppm rót tay 3 giai đoạn qua phễu gốm V60',
      ],
      allergens: [],
      shortDesc:
        'Trong trẻo tựa một tách trà hoa buổi sớm với hương nhài trắng thanh khiết, vị chua dịu của đào vàng và hậu ngọt mật ong kéo dài.',
      storyDesc:
        'Phục vụ trong bình thủy tinh giữ nhiệt kèm thẻ ghi chú vùng trồng và thông số chiết xuất từ Barista trưởng của Atelier.',
      images: [IMG.french.teaSalon, IMG.french.croissant],
      optionGroups: [
        {
          id: 'serve-temp',
          title: 'Cách thưởng thức Pour-Over',
          required: true,
          choices: [
            { id: 'hot-carafe', label: 'Bình thủy tinh nóng 92°C kèm tách sứ mỏng', extraPrice: 0 },
            { id: 'japanese-iced', label: 'Japanese Iced Pour-Over (Nhỏ trực tiếp lên đá già trong suốt)', extraPrice: 0 },
          ],
        },
      ],
      badge: 'SINGLE-ORIGIN V60',
    },
    {
      id: 'cf-03',
      templateId: 'cafe',
      slug: 'velvet-oat-cortado-colombia-huila',
      name: 'Velvet Oat Cortado — Double Ristretto Colombia Huila & Sữa Yến Mạch Mịn',
      subtitle: 'Crema nâu hạt dẻ · Cân bằng sô-cô-la sữa & bơ nâu',
      category: 'specialty-coffee',
      price: 105000,
      availability: 'available',
      isVegetarian: true,
      prepMinutes: 5,
      kcal: 140,
      dietaryTags: ['Medium Roast', 'Latte Art', 'Hạt Phỉ & Caramel'],
      ingredients: [
        'Double Ristretto chiết xuất từ hạt Arabica Colombia Huila sơ chế mật ong',
        'Sữa yến mạch Barista hoặc sữa tươi thanh trùng đánh bọt micro-foam 58°C',
      ],
      allergens: ['Yến mạch (hoặc Sữa tươi tùy chọn)'],
      shortDesc:
        'Đậm đà nhưng êm mượt như nhung: lớp bọt sữa mỏng óng ả quyện chặt vào lớp crema nâu đỏ thơm lừng mùi kẹo bơ cứng.',
      images: [IMG.french.cremeBrulee, IMG.french.teaSalon],
      optionGroups: [
        {
          id: 'milk-choice',
          title: 'Tùy chọn dòng sữa đánh bọt',
          required: true,
          choices: [
            { id: 'oat-barista', label: 'Sữa Yến Mạch Barista thơm bùi tự nhiên', extraPrice: 0 },
            { id: 'fresh-dairy', label: 'Sữa tươi thanh trùng nguyên kem Đà Lạt', extraPrice: 0 },
            { id: 'almond-milk', label: 'Sữa Hạnh Nhân rang mộc ít ngọt', extraPrice: 15000 },
          ],
        },
      ],
      badge: 'SIGNATURE ROAST',
    },
    {
      id: 'cf-04',
      templateId: 'cafe',
      slug: 'hop-qua-coffret-macaron-pastel-6-vi',
      name: 'Hộp Quà Coffret 6 Bánh Macaron Pastel — Hoa Hồng, Bá Tước, Pistachio & Mâm Xôi',
      subtitle: 'Hộp giấy mỹ thuật buộc ruy-băng lụa · Giảm 30% độ ngọt truyền thống',
      category: 'coffret-afternoon-tea',
      price: 245000,
      availability: 'available',
      isSignature: true,
      isVegetarian: true,
      prepMinutes: 5,
      kcal: 480,
      dietaryTags: ['Coffret 6 Vị', 'Ít Ngọt', 'Quà Tặng Tinh Tế'],
      ingredients: [
        'Bột hạnh nhân California nghiền siêu mịn & lòng trắng trứng đánh meringue Ý',
        '6 vị nhân pastel: Hồng Damask, Trà Earl Grey, Hạt Dẻ Cười, Vani Bourbon, Chanh Vàng & Mâm Xôi',
      ],
      allergens: ['Hạnh nhân', 'Hạt dẻ cười', 'Trứng', 'Sữa (Ganache)'],
      shortDesc:
        'Sáu sắc màu pastel dịu dàng đặt trong hộp cứng dập nổi ánh đồng, vỏ ngoài giòn mỏng và lớp nhân ganache mềm ẩm thanh tao.',
      storyDesc:
        'Mỗi mẻ macaron tại Atelier được ủ lạnh 24 giờ trước khi lên tủ kính để hương hoa và trà thấm sâu vào lớp vỏ hạnh nhân.',
      images: [IMG.french.macaron, IMG.french.cake],
      drinkPairing: {
        name: 'Ấm Trà Trắng Hoa Mẫu Đơn & Cam Bergamot',
        extraPrice: 85000,
        note: 'Hương trà thanh nhẹ tôn vinh trọn vẹn 6 cung bậc vị bánh macaron.',
      },
      optionGroups: [
        {
          id: 'ribbon-card',
          title: 'Dịch vụ gói hộp & thiệp viết tay',
          required: true,
          choices: [
            { id: 'salon-plate', label: 'Bày trên khay sứ viền vàng dùng tại bàn kèm nĩa bạc', extraPrice: 0 },
            { id: 'silk-giftbox', label: 'Hộp quà Pastel buộc ruy-băng lụa & thiệp chữ viết tay', extraPrice: 15000 },
          ],
        },
      ],
      badge: 'COFFRET PASTEL',
    },
    {
      id: 'cf-05',
      templateId: 'cafe',
      slug: 'tart-dau-tay-phuc-bon-tu-kem-vani-bourbon',
      name: 'Tart Dâu Tây Đà Lạt & Phúc Bồn Tử Trên Kem Vani Hạt Đen Madagascar',
      subtitle: 'Đế bánh hạnh nhân giòn thơm · Trái cây tươi chọn từng quả mỗi sáng',
      category: 'pastel-patisserie',
      price: 138000,
      availability: 'available',
      isVegetarian: true,
      prepMinutes: 6,
      kcal: 340,
      dietaryTags: ['Pâtisserie', 'Vani Madagascar', 'Trái Cây Tươi'],
      ingredients: [
        'Đế tart pâte sucrée nhào bơ Pháp & bột hạnh nhân nướng vàng đều',
        'Kem Crème Pâtissière nấu từ quả vani Bourbon nguyên hạt',
        'Dâu tây giống Pháp, phúc bồn tử tươi & lớp mứt mơ mỏng bóng nhẹ',
      ],
      allergens: ['Lúa mì', 'Hạnh nhân', 'Trứng', 'Sữa'],
      shortDesc:
        'Vẻ đẹp thanh lịch như một món trang sức ngọt ngào: kem vani thơm ngát quyện vị chua ngọt mọng nước của dâu tươi và đế bánh bơ giòn.',
      images: [IMG.french.tart, IMG.french.macaron],
      optionGroups: [],
      badge: 'BÁNH TƯƠI TRONG NGÀY',
    },
    {
      id: 'cf-06',
      templateId: 'cafe',
      slug: 'cold-brew-u-lanh-18h-cam-bergamot-kem-muoi',
      name: 'Cold Brew Ủ Lạnh 18 Giờ Hương Cam Bergamot & Lớp Kem Muối Hồng Pastel',
      subtitle: 'Êm dịu không gắt · Bọt kem hồng phấn mịn màng',
      category: 'specialty-coffee',
      price: 118000,
      availability: 'available',
      isVegetarian: true,
      prepMinutes: 5,
      kcal: 155,
      dietaryTags: ['Cold Steep 18h', 'Kem Muối Hồng', 'Hương Cam Hoa'],
      ingredients: [
        'Cà phê Arabica Cầu Đất & Kenya ủ nước lạnh tinh khiết suốt 18 giờ',
        'Syrup vỏ cam Bergamot nấu thủ công & lớp kem tươi đánh muối hồng Himalaya',
      ],
      allergens: ['Kem sữa (trong lớp bọt muối hồng)'],
      shortDesc:
        'Ngụm đầu tiên chạm qua lớp kem mặn nhẹ béo mịn, tiếp nối là dòng cà phê ủ lạnh thanh mát thơm hương vỏ cam quýt.',
      images: [IMG.rooftop.cocktail, IMG.french.teaSalon],
      optionGroups: [],
    },
    {
      id: 'cf-07',
      templateId: 'cafe',
      slug: 'entremet-hoa-hong-vai-thieu-mousse-trang',
      name: 'Bánh Entremet Hồng Phấn Ispahan — Mousse Sô-Cô-La Trắng, Vải Thiều & Hoa Hồng',
      subtitle: 'Mềm tan như mây · Tráng gương hồng pastel thanh nhã',
      category: 'pastel-patisserie',
      price: 148000,
      availability: 'available',
      isVegetarian: true,
      prepMinutes: 6,
      kcal: 370,
      dietaryTags: ['Signature Entremet', 'Hồng Pastel', 'Ít Ngọt'],
      ingredients: [
        'Lớp mousse sô-cô-la trắng Ivoire 35% đánh bông nhẹ cùng nước hoa hồng tự nhiên',
        'Nhân thạch vải thiều & mâm xôi đỏ chua thanh cân bằng vị béo',
        'Đế bánh biscuit hạnh nhân mềm ẩm',
      ],
      allergens: ['Hạnh nhân', 'Sữa', 'Trứng'],
      shortDesc:
        ' Chiếc bánh mang sắc hồng phấn đặc trưng của tiệm bánh Paris, từng lớp mousse tan nhẹ để lại hương vải thiều và hoa hồng quyến rũ.',
      images: [IMG.french.cake, IMG.french.tart],
      optionGroups: [],
      badge: 'PASTEL SIGNATURE',
    },
    {
      id: 'cf-08',
      templateId: 'cafe',
      slug: 'set-tra-chieu-parisian-salon-hai-nguoi',
      name: 'Khay Thưởng Trà Chiều Atelier Cho 2 Người — Tháp Bánh Pastel & 2 Đồ Uống Tự Chọn',
      subtitle: 'Trải nghiệm trọn vẹn cà phê đặc sản & tinh hoa bánh ngọt Pháp',
      category: 'coffret-afternoon-tea',
      price: 465000,
      availability: 'available',
      isSignature: true,
      isVegetarian: true,
      prepMinutes: 14,
      kcal: 920,
      dietaryTags: ['Set 2 Khách', 'Trà Chiều & Cà Phê', 'Tháp Sứ 2 Tầng'],
      ingredients: [
        'Tầng 1: 2 Mini Croissant bơ Pháp, 2 Bánh Scone kem Clotted Cream & Mứt dâu nấu tay',
        'Tầng 2: 2 Tart trái cây mini, 2 Entremet hồng pastel & 4 Macaron theo mùa',
        'Kèm 2 bình Pour-Over Single-Origin hoặc Ấm trà hoa Bá Tước tùy chọn',
      ],
      allergens: ['Lúa mì', 'Bơ sữa', 'Hạnh nhân', 'Trứng'],
      shortDesc:
        'Buổi chiều thong thả bên ô cửa kính ngập nắng với tháp bánh 2 tầng đầy ắp sắc màu pastel và hương cà phê mới xay nồng nàn.',
      images: [IMG.french.teaSalon, IMG.french.macaron],
      optionGroups: [],
      badge: 'TRÀ CHIỀU 2 NGƯỜI',
    },
  ],
  seatingZones: [
    {
      id: 'cafe-zone-vitrine',
      templateId: 'cafe',
      name: 'Bàn Cửa Sổ Kính Vòm Phố Mạc Thị Bưởi (Sunlit Patisserie Window)',
      capacityLabel: '1 – 3 khách · Ngắm phố & đón ánh sáng tự nhiên đẹp nhất',
      minGuests: 1,
      maxGuests: 3,
      tablesPerSlot: 6,
      description:
        'Bàn đá cẩm thạch kem tròn nhỏ bên rèm voan trắng, lý tưởng để đọc sách, nhâm nhi ly Cortado ấm và thưởng thức bánh croissant mới ra lò.',
      image: IMG.french.teaSalon,
    },
    {
      id: 'cafe-zone-roastery-bar',
      templateId: 'cafe',
      name: 'Quầy Trải Nghiệm Hand-Brew & Roastery Bar',
      capacityLabel: '1 – 4 khách · Trò chuyện cùng Barista & xem rót V60 trực tiếp',
      minGuests: 1,
      maxGuests: 4,
      tablesPerSlot: 5,
      description:
        'Ghế gỗ sồi bọc nệm kem đối diện dàn phễu gốm và bình đồng cổ ngỗng, nơi bạn thưởng thức hương cà phê vừa xay ngay trước mắt.',
      image: IMG.french.croissant,
    },
    {
      id: 'cafe-zone-pastel-salon',
      templateId: 'cafe',
      name: 'Phòng Salon Sofa Hồng Pastel & Tiệc Trà Chiều Riêng Tư',
      capacityLabel: '4 – 10 khách · Thưởng trà chiều, sinh nhật nhẹ nhàng & họp mặt bạn bè',
      minGuests: 4,
      maxGuests: 10,
      tablesPerSlot: 3,
      description:
        'Không gian sofa nhung kem – hồng phấn yên ả điểm xuyết hoa tươi trên bàn, chuyên phục vụ các buổi trà chiều tinh tế.',
      image: IMG.french.macaron,
    },
  ],
  vouchers: [
    {
      code: 'CAFEPASTEL15',
      templateId: 'cafe',
      title: 'Ưu Đãi Buổi Thưởng Cà Phê & Bánh Ngọt — Giảm 15%',
      subtitle: 'Giảm 15% (tối đa 5,00 €) cho khay cà phê & hộp bánh từ 16,00 € trở lên.',
      category: 'order',
      discountType: 'percent',
      discountValue: 15,
      maxDiscount: 125000,
      minOrderAmount: 400000,
      validUntil: '2027-12-31',
      status: 'active',
      conditions: 'Áp dụng cho dùng tại Salon hoặc giao Hộp Bánh Pastel buộc ruy-băng tận nơi.',
    },
    {
      code: 'ATELIERVIP',
      templateId: 'cafe',
      title: 'Đặc Quyền Khách Quen SSO — Tặng 4,00 € Khi Đặt Hộp Coffret & Trà Chiều',
      subtitle: 'Ưu đãi dành riêng cho hội viên đăng nhập SSO với hóa đơn từ 22,00 €.',
      category: 'member',
      discountType: 'fixed',
      discountValue: 100000,
      minOrderAmount: 550000,
      requiresAuth: true,
      validUntil: '2027-12-31',
      status: 'active',
      conditions: 'Đăng nhập tài khoản SSO dùng chung toàn hệ thống trước khi áp mã.',
    },
    {
      code: 'WELCOME2EUR',
      templateId: 'GLOBAL',
      title: 'Ưu Đãi Chào Khách Mới — Giảm Ngay 2,00 €',
      subtitle: 'Áp dụng cho mọi đơn cà phê & bánh ngọt từ 14,00 €.',
      category: 'order',
      discountType: 'fixed',
      discountValue: 50000,
      minOrderAmount: 350000,
      validUntil: '2027-12-31',
      status: 'active',
      conditions: 'Áp dụng cho dùng tại Salon hoặc giao hộp bánh tận nơi.',
    },
  ],
  seedReviews: [
    {
      id: 'cf-rev-01',
      templateId: 'cafe',
      authorName: 'Khánh Linh · Biên tập viên Thời trang',
      occasionOrRole: 'Buổi sáng làm việc bên Bàn Cửa Sổ Kính Vòm',
      rating: 5,
      comment:
        'Bước qua cửa là hương bơ Pháp nướng và mùi cà phê Ethiopia mới xay quyện vào nhau mê hoặc. Chiếc croissant 27 lớp nhân kem hạt dẻ cười giòn rụm mà không hề ngấy, uống cùng bình V60 nóng quá tuyệt vời.',
      createdAt: '2026-11-26',
    },
    {
      id: 'cf-rev-02',
      templateId: 'cafe',
      authorName: 'Julien & Mai Anh',
      occasionOrRole: 'Trà chiều cuối tuần tại Phòng Salon Sofa Hồng Pastel',
      rating: 5,
      comment:
        'Hộp Macaron Pastel và bánh Entremet hoa hồng vải thiều có độ ngọt vừa phải, tinh tế đúng chuẩn tiệm bánh thủ công tại Paris. Cách bài trí như một cuốn tạp chí nghệ thuật ấm cúng.',
      createdAt: '2026-12-03',
    },
  ],
};

registerTemplateCatalog('cafe', CAFE_CATALOG);
