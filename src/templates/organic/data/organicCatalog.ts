import { IMG } from '../../../data/conceptsCatalog';
import { registerTemplateCatalog, TemplateDomainCatalog } from '../../../shared/services';

export interface OrganicWellnessGoal {
  id: 'eat-clean' | 'high-protein' | 'plant-based' | 'keto-green';
  label: string;
  farmTag: string;
  headline: string;
  philosophy: string;
  targetKcal: number;
  proteinGrams: number;
  fiberGrams: number;
  harvestOrigin: string;
  signatureSlug: string;
  image: string;
}

export const ORGANIC_WELLNESS_GOALS: OrganicWellnessGoal[] = [
  {
    id: 'eat-clean',
    label: 'Eat Clean Cân Bằng',
    farmTag: 'CÂN BẰNG TỰ NHIÊN · 0% ĐƯỜNG TINH LUYỆN',
    headline: 'Tô Hạt Diêm Mạch Đỏ, Bơ Sáp Đắk Lắk & Rau Mầm Thu Hoạch Sớm 05:30',
    philosophy:
      'Kết hợp tinh bột hấp thu chậm từ hạt quinoa hữu cơ, chất béo lành mạnh của trái bơ chín cây và sốt tahini mè rang ép lạnh giữ trọn enzyme tự nhiên.',
    targetKcal: 460,
    proteinGrams: 24,
    fiberGrams: 14,
    harvestOrigin: 'Nông trại Cầu Đất (1.500m) & Vườn bơ hữu cơ Buôn Ma Thuột',
    signatureSlug: 'to-hat-diem-mach-bo-sap-rau-mam-tahini',
    image: IMG.minimalist.bowl1,
  },
  {
    id: 'high-protein',
    label: 'Đạm Sạch Phục Hồi',
    farmTag: 'OMEGA-3 & PROTEIN TỰ NHIÊN ≥ 36G',
    headline: 'Cá Hồi Na Uy Áp Chảo Thảo Mộc Tươi & Măng Tây Xanh Nướng Dầu Ô-Liu',
    philosophy:
      'Nguồn đạm sạch giàu axit béo Omega-3 áp chảo nhanh không bơ động vật, dùng kèm hạt diêm mạch đỏ và lá hương thảo hái trực tiếp tại vườn nhà kính Thảo Điền.',
    targetKcal: 520,
    proteinGrams: 38,
    fiberGrams: 11,
    harvestOrigin: 'Cá hồi lạnh Bắc Âu & Vườn thảo mộc Lá & Mầm Thảo Điền',
    signatureSlug: 'ca-hoi-ap-chao-thao-moc-diem-mach-do',
    image: IMG.minimalist.salmon,
  },
  {
    id: 'plant-based',
    label: 'Thuần Thực Vật 100%',
    farmTag: '100% PLANT-BASED · GIÀU CHẤT XƠ & VI KHOÁNG',
    headline: 'Salad Cải Xoăn Kale Hữu Cơ, Đậu Gà Rang Nghệ & Hạt Bí Xanh Rang Mộc',
    philosophy:
      'Lá cải xoăn kale non được massage nhẹ cùng dầu ô-liu ép lạnh lần đầu và cốt chanh vàng giúp mềm ngọt tự nhiên, giàu diệp lục và chất chống oxy hóa.',
    targetKcal: 390,
    proteinGrams: 19,
    fiberGrams: 16,
    harvestOrigin: 'Nhà kính hữu cơ Đơn Dương, Lâm Đồng (thu hoạch trong 6 giờ)',
    signatureSlug: 'salad-cai-xoan-kale-dau-ga-rang-moc',
    image: IMG.tropical.greenSalad,
  },
  {
    id: 'keto-green',
    label: 'Keto Xanh Ít Tinh Bột',
    farmTag: 'LOW-CARB KETO · NĂNG LƯỢNG BỀN BỈ',
    headline: 'Nửa Trái Bơ Sáp Nướng Trứng Gà Thảo Dược, Hạt Gai Dầu & Lá Rocket',
    philosophy:
      'Cắt giảm tinh bột xuống dưới 9g net-carb nhưng vẫn no lâu và tỉnh táo nhờ chất béo không bão hòa đơn từ bơ sáp, dầu hạt lanh và hạt óc chó.',
    targetKcal: 440,
    proteinGrams: 26,
    fiberGrams: 13,
    harvestOrigin: 'Trại gà thảo dược Bảo Lộc & Vườn rau rocket thủy canh sạch',
    signatureSlug: 'bo-sap-dak-lak-trung-thao-duoc-la-rocket',
    image: IMG.minimalist.avocado,
  },
];

export const ORGANIC_CATALOG: TemplateDomainCatalog = {
  categories: [
    {
      id: 'nourish-bowls',
      templateId: 'organic',
      label: 'Tô Dinh Dưỡng Thuần Xanh',
      nativeLabel: 'Mindful Nourish Bowls',
    },
    {
      id: 'farm-greens',
      templateId: 'organic',
      label: 'Salad Thu Hoạch Sớm',
      nativeLabel: 'Zero-Mile Harvest Greens',
    },
    {
      id: 'clean-protein',
      templateId: 'organic',
      label: 'Đạm Sạch & Thảo Mộc',
      nativeLabel: 'Clean Protein Plates',
    },
    {
      id: 'botanical-elixirs',
      templateId: 'organic',
      label: 'Nước Ép Lạnh & Kombucha',
      nativeLabel: 'Cold-Pressed Botanicals',
    },
  ],
  dishes: [
    {
      id: 'org-01',
      templateId: 'organic',
      slug: 'to-hat-diem-mach-bo-sap-rau-mam-tahini',
      name: 'Tô Hạt Diêm Mạch Đỏ, Bơ Sáp Đắk Lắk & Sốt Mè Rang Tahini Ép Lạnh',
      subtitle: 'Thu hoạch sáng 05:30 · 460 kcal · 24g Protein thực vật',
      category: 'nourish-bowls',
      price: 175000,
      availability: 'available',
      isSignature: true,
      isVegetarian: true,
      prepMinutes: 10,
      kcal: 460,
      proteinGrams: 24,
      dietaryTags: ['Plant-Based', 'Gluten-Free', '0% Đường Tinh Luyện'],
      ingredients: [
        'Hạt diêm mạch đỏ & trắng hữu cơ nấu nước rau củ thanh ngọt',
        'Bơ sáp Đắk Lắk chín tự nhiên, đậu gà rang thảo mộc & củ dền nướng',
        'Rau mầm hướng dương, cải bó xôi baby & sốt Tahini chanh vàng ép lạnh',
      ],
      allergens: ['Mè (Vừng trong sốt Tahini)'],
      shortDesc:
        'Sự hòa quyện tươi mát giữa hạt quinoa bùi dẻo, bơ sáp béo mịn và rau mầm giòn ngọt vừa hái trong sương sớm.',
      storyDesc:
        'Mỗi tô dinh dưỡng tại Lá & Mầm đều được cân định lượng từng nhóm chất trước khi lên bàn: không chiên ngập dầu, không bột ngọt và giữ nguyên sắc xanh diệp lục tự nhiên.',
      images: [IMG.minimalist.bowl1, IMG.tropical.greenSalad],
      drinkPairing: {
        name: 'Nước Ép Lạnh Cần Tây, Táo Xanh & Gừng Sẻ Non',
        extraPrice: 65000,
        note: 'Bổ sung điện giải tự nhiên và enzyme tiêu hóa tươi sống.',
      },
      optionGroups: [
        {
          id: 'base-grain',
          title: 'Chọn nền ngũ cốc / rau xanh',
          required: true,
          choices: [
            { id: 'quinoa-base', label: '100% Hạt diêm mạch đỏ hữu cơ nguyên bản', extraPrice: 0 },
            { id: 'half-greens', label: '50% Hạt diêm mạch + 50% Cải xoăn Kale non (Giảm 70 kcal)', extraPrice: 0 },
            { id: 'extra-tempeh', label: 'Thêm Đậu nành lên men Tempeh áp chảo (+12g Protein)', extraPrice: 35000 },
          ],
        },
      ],
      badge: 'THU HOẠCH 05:30 SÁNG',
    },
    {
      id: 'org-02',
      templateId: 'organic',
      slug: 'ca-hoi-ap-chao-thao-moc-diem-mach-do',
      name: 'Cá Hồi Na Uy Áp Chảo Lá Hương Thảo, Măng Tây Xanh & Quinoa Đỏ',
      subtitle: 'Giàu Omega-3 · 520 kcal · 38g Đạm sạch tự nhiên',
      category: 'clean-protein',
      price: 245000,
      availability: 'available',
      isSignature: true,
      prepMinutes: 14,
      kcal: 520,
      proteinGrams: 38,
      dietaryTags: ['High-Protein', 'Omega-3', 'Dairy-Free'],
      ingredients: [
        'Phi-lê cá hồi tươi Na Uy 150g áp chảo dầu ô-liu Extra Virgin',
        'Măng tây xanh Đà Lạt, bông cải baby hấp giữ nhiệt độ 85°C',
        'Hạt diêm mạch đỏ, hạt bí xanh & sốt Miso chanh vàng thanh nhẹ',
      ],
      allergens: ['Cá biển', 'Đậu nành lên men (Miso hữu cơ)'],
      shortDesc:
        'Lớp da cá hồi giòn mỏng thơm mùi hương thảo tươi, phần thịt hồng mọng nước kết hợp măng tây xanh giòn ngọt.',
      storyDesc:
        'Chúng tôi kiểm soát nhiệt chảo gang vừa đủ để bảo toàn chuỗi axit béo Omega-3 quý giá trong thớ cá hồi mà không cần dùng bất kỳ loại bơ kem nặng nề nào.',
      images: [IMG.minimalist.salmon, IMG.tropical.herbDish],
      drinkPairing: {
        name: 'Kombucha Trà Trắng Hoa Nhài & Chanh Dây Ủ Mộc',
        extraPrice: 68000,
        note: 'Lợi khuẩn tự nhiên cân bằng vị giác sau món cá hồi áp chảo.',
      },
      optionGroups: [
        {
          id: 'protein-portion',
          title: 'Tùy chọn định lượng đạm sạch',
          required: true,
          choices: [
            { id: 'std-150g', label: 'Phi-lê chuẩn 150g (38g Protein)', extraPrice: 0 },
            { id: 'athlete-210g', label: 'Khẩu phần vận động 210g (51g Protein)', extraPrice: 65000 },
          ],
        },
      ],
      badge: '38G ĐẠM SẠCH',
    },
    {
      id: 'org-03',
      templateId: 'organic',
      slug: 'salad-cai-xoan-kale-dau-ga-rang-moc',
      name: 'Salad Cải Xoăn Kale Non Đơn Dương, Đậu Gà Rang Nghệ & Táo Xanh',
      subtitle: '100% Thuần thực vật · 390 kcal · 16g Chất xơ tự nhiên',
      category: 'farm-greens',
      price: 155000,
      availability: 'available',
      isVegetarian: true,
      prepMinutes: 9,
      kcal: 390,
      proteinGrams: 19,
      dietaryTags: ['Plant-Based', 'Vegan', 'Giàu Diệp Lục'],
      ingredients: [
        'Lá cải xoăn Kale hữu cơ hái sáng sớm tại Đơn Dương',
        'Đậu gà hữu cơ rang giòn với bột nghệ vàng & tiêu đen Phú Quốc',
        'Táo xanh Granny Smith, hạt óc chó, nho khô tự nhiên & sốt giấm táo mật hoa dừa',
      ],
      allergens: ['Hạt cây (Óc chó)'],
      shortDesc:
        'Lá kale non mềm dịu không hề đắng chát, quyện vị bùi giòn của đậu gà rang nghệ và vị chua thanh của giấm táo hữu cơ.',
      storyDesc:
        'Toàn bộ rau lá tại Lá & Mầm đều có mã lô thu hoạch trong ngày từ các nông hộ canh tác không hóa chất tại cao nguyên Lâm Đồng.',
      images: [IMG.tropical.greenSalad, IMG.minimalist.salad],
      optionGroups: [
        {
          id: 'dressing-style',
          title: 'Cách phục vụ sốt trộn hữu cơ',
          required: true,
          choices: [
            { id: 'tossed-light', label: 'Massage nhẹ sốt giấm táo mật hoa dừa vừa ăn', extraPrice: 0 },
            { id: 'dressing-side', label: 'Để riêng sốt trong hũ thủy tinh nhỏ', extraPrice: 0 },
          ],
        },
      ],
      badge: '100% VEGAN',
    },
    {
      id: 'org-04',
      templateId: 'organic',
      slug: 'bo-sap-dak-lak-trung-thao-duoc-la-rocket',
      name: 'Đĩa Bơ Sáp Đắk Lắk, Trứng Gà Thảo Dược Lòng Đào & Lá Rocket Hoang Dã',
      subtitle: 'Keto Xanh ít tinh bột · 440 kcal · 26g Protein',
      category: 'farm-greens',
      price: 168000,
      availability: 'available',
      isSignature: true,
      isVegetarian: true,
      prepMinutes: 11,
      kcal: 440,
      proteinGrams: 26,
      dietaryTags: ['Keto-Friendly', 'Low-Carb', 'Vegetarian'],
      ingredients: [
        '1 Trái bơ sáp Đắk Lắk chín dẻo thái lát cánh quạt',
        '2 Trứng gà thảo dược Bảo Lộc chần lòng đào 64°C',
        'Lá rocket cay nhẹ, cà chua bi hữu cơ, hạt gai dầu (hemp seeds) & dầu ô-liu chanh tươi',
      ],
      allergens: ['Trứng gà thảo dược'],
      shortDesc:
        'Nguồn năng lượng xanh mượt mà cho buổi sáng tỉnh táo với bơ sáp béo ngậy, trứng lòng đào tan chảy và hạt gai dầu giàu khoáng.',
      images: [IMG.minimalist.avocado, IMG.tropical.brunch],
      optionGroups: [],
      badge: 'KETO XANH',
    },
    {
      id: 'org-05',
      templateId: 'organic',
      slug: 'uc-ga-thao-moc-nuong-cham-khoai-lang-mat',
      name: 'Ức Gà Thả Vườn Ướp Lá Xạ Hương Nướng Chậm & Khoai Lang Mật Nướng Vỏ',
      subtitle: 'Mềm mọng 68°C · 475 kcal · 41g Protein ít béo',
      category: 'clean-protein',
      price: 195000,
      availability: 'available',
      prepMinutes: 15,
      kcal: 475,
      proteinGrams: 41,
      dietaryTags: ['High-Protein', 'Lean Clean', 'Gluten-Free'],
      ingredients: [
        'Ức gà thả vườn 180g nấu chậm giữ ẩm 68°C rồi áp chảo lá xạ hương (thyme)',
        'Khoai lang mật Đà Lạt nướng nguyên vỏ giàu beta-carotene',
        'Đậu cô-ve non, bông cải xanh & sốt Pesto hạt điều húng quế tươi',
      ],
      allergens: ['Hạt điều (trong sốt Pesto thuần thực vật)'],
      shortDesc:
        'Ức gà mềm ngọt mọng nước nhờ kiểm soát nhiệt chuẩn xác, dùng kèm sốt pesto lá húng quế xanh mướt không phô mai.',
      images: [IMG.tropical.herbDish, IMG.minimalist.salad],
      optionGroups: [],
    },
    {
      id: 'org-06',
      templateId: 'organic',
      slug: 'to-nam-rung-truffle-gao-lut-tim-huu-co',
      name: 'Tô Cơm Gạo Lứt Tím Than Hữu Cơ, Nấm Rừng Áp Chảo & Đậu Hũ Non Mè Đen',
      subtitle: 'Ấm bụng nhẹ nhàng · 430 kcal · 21g Protein thực vật',
      category: 'nourish-bowls',
      price: 165000,
      availability: 'available',
      isVegetarian: true,
      prepMinutes: 12,
      kcal: 430,
      proteinGrams: 21,
      dietaryTags: ['Plant-Based', 'Whole-Grain', '0% Cholesterol'],
      ingredients: [
        'Gạo lứt tím than Sóc Trăng ngâm ủ nảy mầm giàu GABA',
        'Nấm đùi gà, nấm hương tươi & nấm mối áp chảo dầu mè nguyên chất',
        'Đậu hũ non làm thủ công trong ngày, rong biển wakame & đậu Hà Lan non',
      ],
      allergens: ['Đậu nành hữu cơ', 'Mè đen'],
      shortDesc:
        'Hạt cơm gạo lứt nảy mầm dẻo mềm thơm dịu, kết hợp vị ngọt umami thuần khiết từ ba loại nấm tươi cao nguyên.',
      images: [IMG.minimalist.salad, IMG.minimalist.bowl1],
      optionGroups: [],
    },
    {
      id: 'org-07',
      templateId: 'organic',
      slug: 'nuoc-ep-lanh-dieu-luc-can-tay-tao-xanh',
      name: 'Chai Thủy Tinh Ép Lạnh Emerald Detox — Cần Tây, Cải Kale, Táo Xanh & Gừng Sẻ',
      subtitle: '100% Nước cốt rau quả tươi · Không pha nước · Không đường · 110 kcal',
      category: 'botanical-elixirs',
      price: 85000,
      availability: 'available',
      isSignature: true,
      isVegetarian: true,
      prepMinutes: 5,
      kcal: 110,
      proteinGrams: 3,
      dietaryTags: ['Cold-Pressed', 'Raw Enzyme', 'Vegan'],
      ingredients: [
        '250g Cần tây hữu cơ & Lá cải xoăn Kale tươi',
        '1 Trái táo xanh, dưa leo Nhật, cốt chanh vàng & lát gừng sẻ ấm bụng',
      ],
      allergens: [],
      shortDesc:
        'Ép thủy lực tốc độ chậm dưới 45 vòng/phút để không sinh nhiệt, giữ trọn sắc xanh ngọc lục bảo và vitamin sống.',
      images: [IMG.tropical.botanicalDrink, IMG.tropical.greenSalad],
      optionGroups: [],
      badge: 'COLD-PRESSED 100%',
    },
    {
      id: 'org-08',
      templateId: 'organic',
      slug: 'to-sinh-to-spirulina-hat-chia-trai-cay-rung',
      name: 'Green Smoothie Bowl — Tảo Xoắn Xanh, Chuối Chín Cây, Hạt Chia & Granola Nướng Mật Dừa',
      subtitle: 'Bữa sáng hoặc tráng miệng lành mạnh · 340 kcal · 12g Protein',
      category: 'botanical-elixirs',
      price: 135000,
      availability: 'available',
      isVegetarian: true,
      prepMinutes: 7,
      kcal: 340,
      proteinGrams: 12,
      dietaryTags: ['Superfood', 'Plant-Based', 'Antioxidant'],
      ingredients: [
        'Tảo xoắn Spirulina hữu cơ xay mịn cùng chuối Laba Đà Lạt & sữa hạnh nhân nhà làm',
        'Granola yến mạch cán dẹt nướng mật hoa dừa, hạt chia hữu cơ & dâu tằm tươi',
      ],
      allergens: ['Hạt hạnh nhân'],
      shortDesc:
        'Mát lạnh, sánh mịn tự nhiên không kem sữa bò, điểm xuyết lớp granola giòn rụm thơm hương dừa nướng mộc.',
      images: [IMG.tropical.brunch, IMG.tropical.botanicalDrink],
      optionGroups: [],
    },
  ],
  seatingZones: [
    {
      id: 'org-zone-greenhouse',
      templateId: 'organic',
      name: 'Nhà Kính Nắng Sớm (Sunlit Botanical Conservatory)',
      capacityLabel: '2 – 4 khách · Ánh sáng tự nhiên & cây dương xỉ rủ',
      minGuests: 1,
      maxGuests: 4,
      tablesPerSlot: 7,
      description:
        'Không gian mái kính lọc tia UV tràn ngập nắng mai nhẹ nhàng, bao quanh bởi giàn trầu bà lá xẻ và kệ rau mầm thủy canh xanh mát.',
      image: IMG.tropical.hero,
    },
    {
      id: 'org-zone-courtyard',
      templateId: 'organic',
      name: 'Hiên Vườn Thảo Mộc Dưới Tán Bơ Xanh',
      capacityLabel: '2 – 6 khách · Gió trời tự nhiên & hương thảo tươi',
      minGuests: 2,
      maxGuests: 6,
      tablesPerSlot: 5,
      description:
        'Bàn gỗ tần bì mộc mạc đặt giữa khu vườn trồng hương thảo, bạc hà và húng quế hữu cơ tại Thảo Điền yên tĩnh.',
      image: IMG.tropical.gardenCafe,
    },
    {
      id: 'org-zone-mindful-table',
      templateId: 'organic',
      name: 'Bàn Dài Gỗ Thông Tĩnh Tâm (Mindful Communal & Workshop Room)',
      capacityLabel: '6 – 14 khách · Tiệc chay thanh tịnh & họp mặt Wellness',
      minGuests: 6,
      maxGuests: 14,
      tablesPerSlot: 2,
      description:
        'Phòng riêng yên tĩnh trang bị bàn gỗ thông nguyên tấm, phù hợp cho buổi dùng bữa nhóm Yoga, câu lạc bộ chạy bộ hoặc workshop dinh dưỡng.',
      image: IMG.minimalist.space,
    },
  ],
  vouchers: [
    {
      code: 'GREENLIFE15',
      templateId: 'organic',
      title: 'Ưu Đãi Sống Xanh 15% Cho Thực Đơn Thuần Tự Nhiên',
      subtitle: 'Giảm 15% (tối đa 5,00 €) cho đơn món lành mạnh từ 18,00 € trở lên.',
      category: 'order',
      discountType: 'percent',
      discountValue: 15,
      maxDiscount: 125000,
      minOrderAmount: 450000,
      validUntil: '2027-12-31',
      status: 'active',
      conditions: 'Áp dụng cho dùng bữa tại vườn Lá & Mầm hoặc giao hộp bã mía sinh học tận nơi.',
    },
    {
      code: 'BOTANICALVIP',
      templateId: 'organic',
      title: 'Quà Thành Viên SSO — Tặng 4,00 € Khẩu Phần Nước Ép Lạnh',
      subtitle: 'Đặc quyền tài khoản SSO dùng chung hệ thống cho đơn từ 22,00 €.',
      category: 'member',
      discountType: 'fixed',
      discountValue: 100000,
      minOrderAmount: 550000,
      requiresAuth: true,
      validUntil: '2027-12-31',
      status: 'active',
      conditions: 'Đăng nhập tài khoản hội viên SSO trước khi áp mã tại Giỏ Thu Hoạch Xanh.',
    },
    {
      code: 'WELCOME2EUR',
      templateId: 'GLOBAL',
      title: 'Ưu Đãi Chào Thực Khách Mới — Giảm Ngay 2,00 €',
      subtitle: 'Áp dụng cho mọi đơn đặt món lành mạnh từ 14,00 €.',
      category: 'order',
      discountType: 'fixed',
      discountValue: 50000,
      minOrderAmount: 350000,
      validUntil: '2027-12-31',
      status: 'active',
      conditions: 'Áp dụng cho mọi hình thức thưởng thức tại vườn hoặc giao hộp bã mía.',
    },
  ],
  seedReviews: [
    {
      id: 'org-rev-01',
      templateId: 'organic',
      authorName: 'BS. Bảo Trân',
      occasionOrRole: 'Chuyên gia Dinh dưỡng · Khách quen bữa trưa Thảo Điền',
      rating: 5,
      comment:
        'Hiếm có bếp nào công bố minh bạch từng gam Protein, Kcal và giờ thu hoạch rau từ Đơn Dương như Lá & Mầm. Tô diêm mạch bơ sáp sốt tahini ép lạnh tươi ngon, ăn xong nhẹ bụng mà no tới chiều.',
      createdAt: '2026-11-22',
    },
    {
      id: 'org-rev-02',
      templateId: 'organic',
      authorName: 'Minh Khôi & Clara',
      occasionOrRole: 'Bữa sáng sau buổi chạy bộ cuối tuần tại Nhà Kính Nắng Sớm',
      rating: 5,
      comment:
        'Không gian xanh mướt ngập nắng sớm và mùi lá hương thảo tươi dễ chịu vô cùng. Cá hồi áp chảo vừa chín tới mọng nước, kết hợp chai ép lạnh cần tây táo xanh rất sảng khoái.',
      createdAt: '2026-12-01',
    },
  ],
};

registerTemplateCatalog('organic', ORGANIC_CATALOG);
