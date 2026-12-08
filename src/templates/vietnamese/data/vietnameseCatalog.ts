import { IMG } from '../../../data/conceptsCatalog';
import { registerTemplateCatalog, TemplateDomainCatalog } from '../../../shared/services';

export interface VietnameseRegionHighlight {
  id: 'bac' | 'trung' | 'nam';
  regionLabel: string;
  bambooTag: string;
  headline: string;
  description: string;
  signatureSlug: string;
  image: string;
}

export const VIETNAMESE_REGION_TRAYS: VietnameseRegionHighlight[] = [
  {
    id: 'bac',
    regionLabel: 'Mâm Vị Bắc · Hà Thành',
    bambooTag: 'THANH TAO & TINH TẾ',
    headline: 'Hương Cốm Mùa Thu, Nước Dùng Trong Vắt & Bún Chả Kẹp Tre Hun Khói',
    description:
      'Gìn giữ nét thanh cảnh đất Kinh Kỳ với vị ngọt tự nhiên từ xương ống ninh chậm, thoảng hương tiêu Bắc, lá chanh non và chén nước chấm đu đủ xanh hài hòa.',
    signatureSlug: 'bun-cha-hang-manh-nuong-kep-tre-than-hoa',
    image: IMG.vietnamese.bun,
  },
  {
    id: 'trung',
    regionLabel: 'Mâm Vị Trung · Cố Đô Huế',
    bambooTag: 'ĐẬM ĐÀ & CẦU KỲ',
    headline: 'Mỹ Vị Sông Hương Núi Ngự & Niêu Đất Kho Lửa Rơm Đượm Vị',
    description:
      'Sự giao thoa giữa nghệ thuật chế biến tỉ mỉ chốn cung đình và vị cay nồng ấm áp của sả tươi, ớt chỉ thiên cùng mắm ruốc Huế chính gốc.',
    signatureSlug: 'bun-bo-co-do-hue-gio-heo-cha-cua',
    image: IMG.vietnamese.hero,
  },
  {
    id: 'nam',
    regionLabel: 'Mâm Vị Nam · Phù Sa Cửu Long',
    bambooTag: 'HÀO SẢNG & DÂN DÃ',
    headline: 'Cá Kho Tộ Đất Nước Dừa Tươi & Hơi Ấm Bữa Cơm Quê Sum Vầy',
    description:
      'Hương vị phóng khoáng miền sông nước với nồi cá kho tộ sệt kẹo màu cánh gián, ăn kèm bông súng đồng, rau luộc thập cẩm và cơm gạo ST25 dẻo thơm.',
    signatureSlug: 'ca-bong-song-kho-to-dat-nuoc-dua-tuoi',
    image: IMG.vietnamese.claypot,
  },
];

export const VIETNAMESE_CATALOG: TemplateDomainCatalog = {
  categories: [
    {
      id: 'khai-vi-que',
      templateId: 'vietnamese',
      label: 'Khai Vị & Gỏi Cuốn Quê Hương',
      nativeLabel: 'Mẹt Tre Khai Vị',
    },
    {
      id: 'com-nha-nieu-dat',
      templateId: 'vietnamese',
      label: 'Cơm Nhà & Món Kho Niêu Đất',
      nativeLabel: 'Bếp Củi & Tộ Đất',
    },
    {
      id: 'bun-pho-ba-mien',
      templateId: 'vietnamese',
      label: 'Bún & Nước Dùng Truyền Thống',
      nativeLabel: 'Tinh Hoa Ba Miền',
    },
    {
      id: 'che-tra-sen',
      templateId: 'vietnamese',
      label: 'Chè Quê & Trà Sen Ủ Sớm',
      nativeLabel: 'Trà Thất & Quà Ngọt',
    },
  ],
  dishes: [
    {
      id: 'vn-01',
      templateId: 'vietnamese',
      slug: 'bun-cha-hang-manh-nuong-kep-tre-than-hoa',
      name: 'Bún Chả Hàng Mành Nướng Kẹp Tre Tươi & Nem Cua Bể Giòn Rụm',
      subtitle: 'Đặc sản Hà Nội · Kẹp thanh tre xanh nướng trên than hoa',
      category: 'bun-pho-ba-mien',
      price: 185000,
      availability: 'available',
      isSignature: true,
      prepMinutes: 14,
      kcal: 640,
      ingredients: [
        'Thịt ba chỉ & Chả viên băm tay kẹp thanh tre tươi nướng than hoa',
        '2 Cuốn nem cua bể Hải Phòng gói bánh đa giòn',
        'Bún rối sợi nhỏ, đu đủ xanh muối xổi & Rau sống Láng',
      ],
      allergens: ['Giáp xác (Cua bể)', 'Cá (Nước mắm truyền thống)', 'Trứng'],
      shortDesc:
        'Hương nhựa tre tươi quyện vào từng miếng chả nướng xém cạnh thơm nức, chấm ngập trong bát nước mắm ấm pha thanh dịu.',
      storyDesc:
        'Bí quyết nằm ở những thanh nẹp tre bánh tẻ chẻ mới mỗi sáng: khi đặt lên bếp than hồng, tinh dầu tre tươi thấm nhẹ giúp thịt nướng mềm ẩm mà không bị khô.',
      images: [IMG.vietnamese.bun, IMG.vietnamese.rolls],
      drinkPairing: {
        name: 'Ấm Trà Sen Bách Diệp Hồ Tây Ủ Sương Sớm',
        extraPrice: 75000,
        note: 'Hương sen thanh khiết làm dịu vị giác sau món nướng than hoa.',
      },
      optionGroups: [
        {
          id: 'nem-option',
          title: 'Tùy chọn nem dùng kèm mẹt bún chả',
          required: true,
          choices: [
            { id: 'std-2-nem', label: 'Kèm 2 Nem cua bể tiêu chuẩn', extraPrice: 0 },
            { id: 'extra-4-nem', label: 'Nâng cấp 4 Nem cua bể cho 2 người cùng thưởng thức', extraPrice: 55000 },
          ],
        },
      ],
      badge: 'KẸP TRE NƯỚNG THAN',
    },
    {
      id: 'vn-02',
      templateId: 'vietnamese',
      slug: 'ca-bong-song-kho-to-dat-nuoc-dua-tuoi',
      name: 'Cá Bống Sông Kho Tộ Đất Lửa Riu Nước Dừa Xiêm & Cơm Niêu Gạo ST25',
      subtitle: 'Bữa cơm nhà ấm cúng · Kho chậm 3 giờ trong tộ gốm Bình Dương',
      category: 'com-nha-nieu-dat',
      price: 235000,
      availability: 'available',
      isSignature: true,
      prepMinutes: 16,
      kcal: 590,
      ingredients: [
        'Cá bống sông tươi đánh vảy ướp nước mắm nhĩ Phú Quốc 40 độ đạm',
        'Nước dừa xiêm Bến Tre, tóp mỡ giòn & Tiêu xanh Phú Quốc',
        '1 Niêu cơm gạo ST25 nấu cháy đáy giòn thơm',
      ],
      allergens: ['Cá (Cá bống & Nước mắm)'],
      shortDesc:
        'Mở nắp tộ đất nóng hổi là làn khói thơm lừng mùi tiêu xanh và nước kho kẹo sánh màu nâu cánh gián, ăn cùng cơm niêu dẻo ngọt.',
      storyDesc:
        'Kho hai lửa trong nồi đất nung truyền thống giúp xương cá mềm rục mà thân cá vẫn săn chắc, gói trọn ký ức bữa cơm chiều bên hiên nhà gỗ.',
      images: [IMG.vietnamese.claypot, IMG.vietnamese.lotusFeast],
      optionGroups: [
        {
          id: 'rice-crust',
          title: 'Độ giòn lớp cơm cháy đáy niêu',
          required: true,
          choices: [
            { id: 'soft-st25', label: 'Cơm niêu dẻo mềm truyền thống', extraPrice: 0 },
            { id: 'golden-crust', label: 'Cơm niêu áp lửa tạo lớp cháy vàng giòn đáy tộ', extraPrice: 15000 },
          ],
        },
      ],
      badge: 'CƠM NHÀ NIÊU ĐẤT',
    },
    {
      id: 'vn-03',
      templateId: 'vietnamese',
      slug: 'com-hap-la-sen-ho-tay-hat-sen-tuoi-tom-thit',
      name: 'Cơm Hấp Lá Sen Hồ Tây Hạt Sen Bách Diệp, Nấm Hương Rừng & Tôm Đất',
      subtitle: 'Gói trọn trong lá sen tươi · Thanh tao hương đồng nội',
      category: 'com-nha-nieu-dat',
      price: 215000,
      availability: 'available',
      isSignature: true,
      prepMinutes: 15,
      kcal: 540,
      ingredients: [
        'Gạo tám thơm hấp trong lá sen tươi bánh tẻ',
        'Hạt sen tươi Huế ninh bùi mềm, tôm đất bóc nõn & Nấm hương rừng',
        'Giò lụa thái hạt lựu & Hành phi mỡ gà',
      ],
      allergens: ['Giáp xác (Tôm đất)'],
      shortDesc:
        'Khi mở từng nếp lá sen xanh mướt, hương sen dịu dàng lan tỏa ôm lấy từng hạt cơm bóng bẩy quyện vị bùi ngọt của hạt sen non.',
      images: [IMG.vietnamese.lotusFeast, IMG.vietnamese.claypot],
      optionGroups: [],
      badge: 'HƯƠNG SEN MÙA HẠ',
    },
    {
      id: 'vn-04',
      templateId: 'vietnamese',
      slug: 'com-la-sen-ngu-sac-nam-rung-hat-dieu-chay',
      name: 'Cơm Lá Sen Chay Ngũ Sắc Hạt Sen Tươi, Nấm Đông Cô & Hạt Điều Rang (Chay)',
      subtitle: 'Ẩm thực Chay thanh tịnh · Thuần nguyên liệu tự nhiên',
      category: 'com-nha-nieu-dat',
      price: 175000,
      availability: 'available',
      isVegetarian: true,
      prepMinutes: 14,
      kcal: 480,
      ingredients: [
        'Hạt sen tươi, hạt điều Bình Phước rang củi & Đậu Hà Lan',
        'Nấm đông cô, cà rốt & Cơm gạo lứt huyết rồng pha gạo ST25 gói lá sen',
      ],
      allergens: ['Hạt cây (Hạt điều)'],
      shortDesc:
        'Thanh đạm, nhẹ nhàng mà trọn vị bùi béo tự nhiên từ hạt sen và hạt điều rang củi, gói trong lá sen xanh mát.',
      images: [IMG.minimalist.bowl1, IMG.vietnamese.lotusFeast],
      optionGroups: [],
    },
    {
      id: 'vn-05',
      templateId: 'vietnamese',
      slug: 'met-tre-goi-cuon-tom-thit-va-cha-gio-re-mien-tay',
      name: 'Mẹt Tre Đan Đôi Vị: Gỏi Cuốn Tôm Thịt Nước Tương Đậu Phộng & Chả Giò Rế Giòn',
      subtitle: 'Trình bày trên mẹt tre lót lá chuối tươi',
      category: 'khai-vi-que',
      price: 155000,
      availability: 'available',
      prepMinutes: 10,
      kcal: 450,
      ingredients: [
        '3 Cuốn gỏi tôm sú, thịt ba chỉ luộc, bún tươi & Hẹ xanh',
        '4 Cuốn chả giò bánh tráng rế nhân khoai môn thịt cua chiên vàng',
        'Tương đen xay gan mè rang & Nước mắm chua ngọt tỏi ớt',
      ],
      allergens: ['Giáp xác (Tôm, Cua)', 'Đậu phộng', 'Đậu nành'],
      shortDesc:
        'Sự kết hợp hài hòa trên một mẹt tre: một bên tươi mát thanh nhẹ của gỏi cuốn, một bên giòn tan bùi ngậy của chả giò rế.',
      images: [IMG.vietnamese.rolls, IMG.vietnamese.bun],
      optionGroups: [],
    },
    {
      id: 'vn-06',
      templateId: 'vietnamese',
      slug: 'goi-ngo-sen-tom-thit-banh-phong-tom-sa-dec',
      name: 'Gỏi Ngó Sen Tươi Đồng Tháp Tôm Thịt & Bánh Phồng Tôm Sa Đéc Nướng Lửa',
      subtitle: 'Giòn mát chua thanh · Khai vị truyền thống phương Nam',
      category: 'khai-vi-que',
      price: 165000,
      availability: 'available',
      prepMinutes: 11,
      kcal: 390,
      ingredients: [
        'Ngó sen non ngâm giấm đường giòn trắng tinh',
        'Tôm sú chẻ đôi, thịt ba rọi rút sườn, rau răm & Đậu phộng rang tay',
        'Bánh phồng tôm Sa Đéc truyền thống',
      ],
      allergens: ['Giáp xác (Tôm)', 'Đậu phộng', 'Cá (Nước mắm)'],
      shortDesc:
        'Ngó sen giòn sần sật thấm vị chua thanh ngọt dịu, xúc trên miếng bánh phồng tôm thơm giòn mở đầu bữa cơm sum họp.',
      images: [IMG.tropical.herbDish, IMG.vietnamese.rolls],
      optionGroups: [],
    },
    {
      id: 'vn-07',
      templateId: 'vietnamese',
      slug: 'bun-bo-co-do-hue-gio-heo-cha-cua',
      name: 'Bún Bò Cố Đô Huế Nấu Sả Tươi — Bắp Bò Hoa, Giò Heo & Chả Cua Quết Tay',
      subtitle: 'Nước dùng ninh xương bò & sả cây 12 giờ đúng điệu kinh thành',
      category: 'bun-pho-ba-mien',
      price: 175000,
      availability: 'limited',
      remainingPortions: 10,
      isSignature: true,
      prepMinutes: 12,
      kcal: 670,
      ingredients: [
        'Bắp bò hoa thái lát mỏng, khoanh giò heo rút xương & Viên chả cua đỏ cam',
        'Nước dùng xương ống quyện sả cây đập dập và mắm ruốc Huế lắng trong',
        'Bắp chuối bào, giá sống & Rau kinh giới',
      ],
      allergens: ['Giáp xác (Chả cua, Mắm ruốc)'],
      shortDesc:
        'Tô bún nóng nghi ngút khói dậy mùi sả tươi và ớt chưng dầu điều ấm nồng, đậm đà bản sắc ẩm thực miền Trung.',
      images: [IMG.vietnamese.hero, IMG.vietnamese.bun],
      optionGroups: [],
      badge: 'VỊ XỨ HUẾ XƯA',
    },
    {
      id: 'vn-08',
      templateId: 'vietnamese',
      slug: 'che-hat-sen-long-nhan-hung-yen-kem-am-tra-o-long',
      name: 'Chè Hạt Sen Bọc Long Nhãn Hưng Yên Đường Phèn & Ấm Trà Sen Ấm',
      subtitle: 'Tráng miệng thanh nhiệt cổ truyền trong chén gốm Chu Đậu',
      category: 'che-tra-sen',
      price: 115000,
      availability: 'available',
      isVegetarian: true,
      prepMinutes: 7,
      kcal: 240,
      ingredients: [
        'Hạt sen Huế ninh mềm lồng khéo léo trong cùi nhãn lồng Hưng Yên dày mọng',
        'Nước đường phèn kết tinh nấu lá dứa thanh mát',
        'Chén trà sen nóng tráng miệng',
      ],
      allergens: [],
      shortDesc:
        'Vị ngọt thanh tao như sương mai của đường phèn nâng đỡ cùi nhãn giòn ngọt ôm hạt sen bùi, khép lại bữa ăn trọn vẹn bình yên.',
      images: [IMG.tropical.botanicalDrink, IMG.vietnamese.lotusFeast],
      optionGroups: [],
    },
  ],
  seatingZones: [
    {
      id: 'vn-bamboo-veranda',
      templateId: 'vietnamese',
      name: 'Hiên Nhà Gỗ Mái Ngói & Rặng Tre Xanh Rì Rào',
      capacityLabel: '2 – 6 thực khách',
      minGuests: 2,
      maxGuests: 6,
      tablesPerSlot: 6,
      description:
        'Bàn gỗ lim mộc mạc dưới hiên ngói âm dương thoáng đãng, nhìn ra giếng nước đá ong và khóm trúc xanh yên bình.',
      image: IMG.vietnamese.lanternSpace,
    },
    {
      id: 'vn-ancestral-hall',
      templateId: 'vietnamese',
      name: 'Gian Nhà Chính Cột Gỗ Xoan & Đèn Lồng Lụa Ấm',
      capacityLabel: '2 – 8 thực khách',
      minGuests: 2,
      maxGuests: 8,
      tablesPerSlot: 5,
      description:
        'Không gian trong nhà ấm cúng sắc nâu trầm của gỗ cổ và ánh sáng dịu nhẹ từ những chiếc đèn lồng tre đan thủ công.',
      image: IMG.vietnamese.lotusFeast,
    },
    {
      id: 'vn-lotus-pavilion',
      templateId: 'vietnamese',
      name: 'Phòng Riêng Thủy Tạ Hồ Sen — Bàn Tròn Sum Họp Đại Gia Đình',
      capacityLabel: '6 – 14 thực khách',
      minGuests: 6,
      maxGuests: 14,
      tablesPerSlot: 2,
      description:
        'Gian phòng gỗ biệt lập vây quanh bởi mặt hồ hoa sen, có mâm xoay gỗ lớn cho đại gia đình ba thế hệ hoặc tiệc chiêu đãi khách quý.',
      image: IMG.vietnamese.claypot,
    },
  ],
  vouchers: [
    {
      code: 'COMNHA15',
      templateId: 'vietnamese',
      title: 'Hơi Ấm Cơm Nhà — Ưu Đãi 15% Mâm Cơm Gia Đình & Món Kho Niêu Đất',
      subtitle: 'Áp dụng cho hóa đơn từ 22,00 € (Giảm tối đa 6,40 €)',
      category: 'order',
      discountType: 'percent',
      discountValue: 15,
      maxDiscount: 160000,
      minOrderAmount: 550000,
      validUntil: '31/12/2026',
      status: 'active',
      conditions: 'Áp dụng khi dùng bữa tại Hiên Tre hoặc giao giỏ mây lót lá chuối giữ nhiệt.',
    },
    {
      code: 'TRASENVIP',
      templateId: 'vietnamese',
      title: 'Tri Ân Khách Quý — Giảm Ngay 4,00 € Cho Thành Viên Đăng Nhập SSO',
      subtitle: 'Dành cho Hội viên SSO với đơn đặt mâm cơm từ 32,00 €',
      category: 'member',
      discountType: 'fixed',
      discountValue: 100000,
      minOrderAmount: 800000,
      requiresAuth: true,
      validUntil: '31/12/2026',
      status: 'active',
      conditions: 'Vui lòng đăng nhập tài khoản SSO dùng chung để nhận lộc ưu đãi.',
    },
    {
      code: 'WELCOME2EUR',
      templateId: 'GLOBAL',
      title: 'Ưu Đãi Chào Thực Khách Mới — Giảm Ngay 2,00 €',
      subtitle: 'Áp dụng cho mọi đơn đặt món từ 14,00 €',
      category: 'order',
      discountType: 'fixed',
      discountValue: 50000,
      minOrderAmount: 350000,
      validUntil: '31/12/2026',
      status: 'active',
      conditions: 'Áp dụng cho mọi hình thức nhận món.',
    },
  ],
  seedReviews: [
    {
      id: 'rev-vn-01',
      templateId: 'vietnamese',
      authorName: 'Bác Minh Đức & Gia đình',
      occasionOrRole: 'Sum họp ba thế hệ tối Chủ nhật tại Phòng Thủy Tạ Hồ Sen',
      rating: 5,
      comment:
        'Tộ cá bống sông kho nước dừa xiêm mở nắp thơm nức mũi, hạt cơm ST25 dẻo ngọt làm ông bà nhớ đúng hương vị quê nhà xưa.',
      createdAt: '05/12/2026',
    },
    {
      id: 'rev-vn-02',
      templateId: 'vietnamese',
      authorName: 'Chị Thu Thảo · Kiến trúc sư',
      occasionOrRole: 'Mời bạn bè quốc tế dùng bữa tại Hiên Tre',
      rating: 5,
      comment:
        'Không gian tre gỗ nâu trầm mộc mạc, yên ả. Bún chả nướng kẹp tre tươi và chè sen long nhãn khiến các vị khách nước ngoài tấm tắc khen ngợi.',
      createdAt: '01/12/2026',
    },
  ],
};

registerTemplateCatalog('vietnamese', VIETNAMESE_CATALOG);
