import { IMG } from '../../../data/conceptsCatalog';
import { registerTemplateCatalog, TemplateDomainCatalog } from '../../../shared/services';

export interface RooftopHorizonStoryStep {
  id: 'golden-1645' | 'sunset-1745' | 'twilight-1930' | 'starlight-2200';
  timeMarker: string;
  altitudeNote: string;
  skyPhase: string;
  headline: string;
  narrative: string;
  featuredDishSlug: string;
  featuredLabel: string;
  image: string;
}

export const ROOFTOP_SCROLL_STORY_CHAPTERS: RooftopHorizonStoryStep[] = [
  {
    id: 'golden-1645',
    timeMarker: '16:45 · CHƯƠNG I',
    altitudeNote: 'ĐỘ CAO 238M · HƯỚNG TÂY 274°',
    skyPhase: 'GOLDEN APERTURE — NẮNG CHIỀU VÀNG CAM',
    headline: 'Khoảnh Khắc Cửa Sổ Chân Trời Mở Rộng Đón Gió Sông Từ Tầng 58',
    narrative:
      'Khi nắng chiều chuyển sang sắc mật ong ấm áp trải dài trên dòng sông uốn lượn, tiếng đá pha lê chạm thành ly Aperitivo Bergamot Spritz mở đầu cho buổi chiều thư thái trên tầng mây.',
    featuredDishSlug: 'sunset-aperol-bergamot-spritz-tangerine-foam',
    featuredLabel: 'Thưởng thức Golden Horizon Bergamot Spritz',
    image: IMG.rooftop.hero,
  },
  {
    id: 'sunset-1745',
    timeMarker: '17:45 · CHƯƠNG II',
    altitudeNote: 'RÁNG CHIỀU ĐỎ CAM · BẾP LỬA TAPAS',
    skyPhase: 'CRIMSON HORIZON — TAPAS ĐỊA TRUNG HẢI',
    headline: 'Hương Khói Paprika Tây Ban Nha Hòa Trong Ráng Hoàng Hôn Rực Rỡ',
    narrative:
      'Dưới bầu trời nhuộm cam rực phía chân trời, khay đùi heo muối Jamón Ibérico 36 tháng và bạch tuộc nướng than hồng dọn ra nóng hổi để cả bàn cùng sẻ chia.',
    featuredDishSlug: 'khay-tapas-iberico-36-thang-pho-mai-manchego',
    featuredLabel: 'Khám phá Khay Tapas Hoàng Hôn Ibérico',
    image: IMG.rooftop.charcuterie,
  },
  {
    id: 'twilight-1930',
    timeMarker: '19:30 · CHƯƠNG III',
    altitudeNote: 'CHẠNG VẠNG XANH ĐẬM · CRAFT MIXOLOGY',
    skyPhase: 'TWILIGHT NAVY — NGHỆ THUẬT PHA CHẾ THỦ CÔNG',
    headline: 'Khi Bầu Trời Lắng Vào Sắc Xanh Navy Sâu Thẳm & Ánh Đèn Đô Thị Lên Ngôi',
    narrative:
      'Sự chuyển mình kỳ diệu từ cam ấm sang xanh chàm sâu thẳm: Bartender khò vỏ cam cháy thơm lừng trên miệng ly Bourbon ủ thùng gỗ sồi khói quế.',
    featuredDishSlug: 'smoked-cinnamon-bourbon-sunset-old-fashioned',
    featuredLabel: 'Thưởng thức Smoked Sunset Old Fashioned',
    image: IMG.rooftop.cocktail,
  },
  {
    id: 'starlight-2200',
    timeMarker: '22:00 · CHƯƠNG IV',
    altitudeNote: '360° SKYLINE · SOFA VÒM NGOÀI TRỜI',
    skyPhase: 'STARLIGHT LOUNGE — ĐÊM TRÊN ĐỈNH THÁP',
    headline: 'Giai Điệu Vinyl Deep-House Êm Dịu Bên Sofa Vòm Sky-Pod Ngắm Toàn Cảnh Thành Phố',
    narrative:
      'Ngả lưng trên ghế sofa vòm hướng thẳng ra biển đèn lấp lánh dưới chân tháp, nhâm nhi đĩa sò điệp áp chảo bơ cam cháy và trò chuyện bất tận trong gió đêm mát lành.',
    featuredDishSlug: 'so-diep-ap-chao-bo-cam-chay-xot-saffron',
    featuredLabel: 'Xem Sò Điệp Áp Chảo Bơ Cam & Saffron',
    image: IMG.rooftop.tapas,
  },
];

export const ROOFTOP_CATALOG: TemplateDomainCatalog = {
  categories: [
    {
      id: 'sunset-mixology',
      templateId: 'rooftop',
      label: 'Cocktail Hoàng Hôn & Đêm Xanh',
      nativeLabel: '58F Horizon Mixology',
    },
    {
      id: 'iberian-tapas',
      templateId: 'rooftop',
      label: 'Tapas Địa Trung Hải Chia Sẻ',
      nativeLabel: 'Skyline Sharing Tapas',
    },
    {
      id: 'skyline-grill',
      templateId: 'rooftop',
      label: 'Món Chính Nướng Lửa Tầng Mây',
      nativeLabel: '238m Open-Deck Mains',
    },
    {
      id: 'zero-proof-sweets',
      templateId: 'rooftop',
      label: 'Mocktail Hoàng Hôn & Tráng Miệng',
      nativeLabel: 'Zero-Proof & Night Sweets',
    },
  ],
  dishes: [
    {
      id: 'rft-01',
      templateId: 'rooftop',
      slug: 'sunset-aperol-bergamot-spritz-tangerine-foam',
      name: 'Golden Horizon Spritz — Aperol Cam Bergamot, Rượu Sủi Prosecco & Bọt Quýt Ấm',
      subtitle: '11.5% ABV · Sắc cam hoàng hôn rực rỡ · Thức uống biểu tượng khung giờ 17:00',
      category: 'sunset-mixology',
      price: 235000,
      availability: 'available',
      isSignature: true,
      isVegetarian: true,
      prepMinutes: 5,
      kcal: 175,
      dietaryTags: ['11.5% ABV', 'Golden Hour', 'Citrus & Floral'],
      ingredients: [
        'Aperol thảo mộc Ý kết hợp tinh chất cam Bergamot Calabria & Prosecco Brut ướp lạnh',
        'Lớp bọt quýt hồng mịn màng trên mặt ly & lát cam sấy giòn phủ bụi vàng',
      ],
      allergens: ['Sulfite tự nhiên (Prosecco)'],
      shortDesc:
        'Tươi sáng như tia nắng cuối ngày trên tầng 58: vị đắng thanh của vỏ cam quýt quyện bọt sủi li ti mát lạnh sảng khoái.',
      storyDesc:
        'Được pha chế riêng cho thời khắc mặt trời chạm đường chân trời hướng Tây, tạo hiệu ứng đồng điệu sắc cam rực rỡ khi nâng ly trước ống kính.',
      images: [IMG.rooftop.cocktail, IMG.rooftop.neonDrink],
      optionGroups: [
        {
          id: 'abv-balance',
          title: 'Tùy chỉnh nồng độ thưởng thức',
          required: true,
          choices: [
            { id: 'std-11abv', label: 'Chuẩn Aperitivo Ý 11.5% ABV', extraPrice: 0 },
            { id: 'light-6abv', label: 'Nhẹ dịu 6% ABV (Tăng Soda thảo mộc cam đào)', extraPrice: 0 },
          ],
        },
      ],
      badge: '17:30 SUNSET ICON',
    },
    {
      id: 'rft-02',
      templateId: 'rooftop',
      slug: 'khay-tapas-iberico-36-thang-pho-mai-manchego',
      name: 'Khay Tapas Hoàng Hôn — Đùi Heo Muối Jamón Ibérico 36 Tháng, Manchego & Ô-Liu Nướng',
      subtitle: 'Phục vụ 2–4 khách · Cắt lát thủ công dùng kèm bánh mì nướng dầu tỏi cà chua',
      category: 'iberian-tapas',
      price: 545000,
      availability: 'available',
      isSignature: true,
      prepMinutes: 10,
      kcal: 680,
      proteinGrams: 42,
      dietaryTags: ['Sharing Board', 'Ibérico 36M', 'Manchego DOP'],
      ingredients: [
        '80g Đùi heo đen Tây Ban Nha Jamón Ibérico ủ 36 tháng mềm béo vị hạt sồi',
        'Phô mai cừu Manchego ủ 12 tháng, quả sung tươi, hạt hạnh nhân rang muối & ô-liu xanh',
        'Bánh mì Pan con Tomate chà cà chua chín và dầu ô-liu Extra Virgin',
      ],
      allergens: ['Sữa (Phô mai Manchego)', 'Hạnh nhân', 'Lúa mì'],
      shortDesc:
        'Khay nhâm nhi hoàn hảo để bắt đầu buổi tối trên cao: lát thịt muối mỏng tang tan nhẹ trên đầu lưỡi cùng vị mặn bùi của phô mai cừu.',
      images: [IMG.rooftop.charcuterie, IMG.rooftop.tapas],
      drinkPairing: {
        name: 'Golden Horizon Spritz — Aperol Cam Bergamot',
        extraPrice: 210000,
        note: 'Bọt sủi Prosecco và hương cam quýt cân bằng tuyệt vời vị béo của Jamón Ibérico.',
      },
      optionGroups: [],
      badge: 'SHARING TAPAS',
    },
    {
      id: 'rft-03',
      templateId: 'rooftop',
      slug: 'bach-tuoc-dia-trung-hai-nuong-khoi-paprika-cam',
      name: 'Bạch Tuộc Địa Trung Hải Nướng Lửa Than, Khoai Tây Confit & Dầu Ớt Ngọt Paprika',
      subtitle: 'Pulpo a la Brasa · Giòn ngoài mềm trong · Thơm khói gỗ cam ấm',
      category: 'iberian-tapas',
      price: 395000,
      availability: 'available',
      isSignature: true,
      prepMinutes: 14,
      kcal: 450,
      proteinGrams: 38,
      dietaryTags: ['Charcoal Seared', 'Smoked Paprika', 'Gluten-Free'],
      ingredients: [
        'Xúc tu bạch tuộc nấu chậm mềm mọng rồi nướng xém cạnh trên vỉ than nóng',
        'Khoai tây bi nghiền dầu ô-liu nghệ tây, sốt Aioli tỏi nướng & bột ớt hun khói Pimentón',
      ],
      allergens: ['Nhuyễn thể (Bạch tuộc)', 'Trứng (Sốt Aioli)'],
      shortDesc:
        'Lớp da ngoài xém giòn thơm nức mùi paprika hun khói đỏ cam, phần thịt bên trong mềm ngọt chấm đẫm sốt tỏi nướng béo mịn.',
      images: [IMG.rooftop.tapas, IMG.seafood.grilledFish],
      optionGroups: [],
      badge: 'SKYLINE FAVORITE',
    },
    {
      id: 'rft-04',
      templateId: 'rooftop',
      slug: 'smoked-cinnamon-bourbon-sunset-old-fashioned',
      name: 'Twilight Navy Old Fashioned — Bourbon Ủ Thùng Sồi, Khói Quế Ấm & Đắng Vỏ Cam Cháy',
      subtitle: '24% ABV · Xông khói gỗ quế trực tiếp trên bàn kính ban công',
      category: 'sunset-mixology',
      price: 265000,
      availability: 'available',
      isVegetarian: true,
      prepMinutes: 6,
      kcal: 190,
      dietaryTags: ['24% ABV', 'Cinnamon Smoke', 'Nightcap Classic'],
      ingredients: [
        '60ml Kentucky Straight Bourbon ủ 8 năm, syrup đường thốt nốt nướng & Angostura Bitters',
        'Khói thanh quế Thanh Hóa & tinh dầu vỏ cam vàng khò lửa trực tiếp',
      ],
      allergens: [],
      shortDesc:
        'Trầm ấm, sâu lắng như bầu trời đêm xanh thẫm lúc 20:00: hương gỗ sồi, vani và khói quế vương vấn thật lâu nơi hậu vị.',
      images: [IMG.steakhouse.whisky, IMG.rooftop.cocktail],
      optionGroups: [],
      badge: '24% ABV · SMOKED',
    },
    {
      id: 'rft-05',
      templateId: 'rooftop',
      slug: 'so-diep-ap-chao-bo-cam-chay-xot-saffron',
      name: 'Sò Điệp Đại Dương Áp Chảo Bơ Cam Cháy, Nhụy Hoa Nghệ Tây Saffron & Măng Tây Nướng',
      subtitle: 'Món chính sang trọng giữa gió trời tầng 58 · Sốt cam vàng óng ả',
      category: 'skyline-grill',
      price: 590000,
      availability: 'available',
      prepMinutes: 16,
      kcal: 480,
      proteinGrams: 36,
      dietaryTags: ['Saffron Butter', 'Pan-Seared', 'Fine Skyline Dining'],
      ingredients: [
        '4 Cồi sò điệp cỡ đại áp chảo vàng nâu hai mặt giữ tâm mềm mọng',
        'Sốt bơ cam vàng khử rượu vang trắng cùng nhụy hoa nghệ tây Saffron Tây Ban Nha',
        'Đọt măng tây xanh nướng & trứng cá chuồn giòn màu cam hổ phách',
      ],
      allergens: ['Nhuyễn thể', 'Sữa (Bơ cam)', 'Cá'],
      shortDesc:
        'Sắc vàng cam rực rỡ của sốt nghệ tây Saffron tôn vinh trọn vẹn vị ngọt thanh nhã của cồi sò điệp áp chảo vừa chín tới.',
      images: [IMG.luxury.scallop, IMG.rooftop.tapas],
      optionGroups: [],
    },
    {
      id: 'rft-06',
      templateId: 'rooftop',
      slug: 'than-ngoai-bo-wagyu-cat-lat-sot-chimichurri-cam-do',
      name: 'Thăn Ngoại Bò Wagyu Nướng Lửa Hồng Thái Lát Sẻ Chia & Sốt Thảo Mộc Vỏ Cam Đỏ',
      subtitle: '300g Wagyu Striploin · Sẵn sàng chia sẻ cùng ly vang hoặc cocktail đậm vị',
      category: 'skyline-grill',
      price: 890000,
      availability: 'available',
      isSignature: true,
      prepMinutes: 18,
      kcal: 760,
      proteinGrams: 64,
      dietaryTags: ['300g Wagyu Share', 'Medium Rare', 'Citrus Chimichurri'],
      ingredients: [
        '300g Thăn ngoại Wagyu nướng chuẩn hồng đào, cắt lát sẵn trên đĩa đá giữ nhiệt',
        'Sốt Chimichurri rau mùi tây, kinh giới cay pha vỏ cam đỏ bào thơm mát & khoai tây giòn',
      ],
      allergens: [],
      shortDesc:
        'Thớ thịt bò Wagyu mềm béo quyện chút chua the tươi mới từ sốt thảo mộc vỏ cam giúp cả bàn thưởng thức hào hứng suốt đêm.',
      images: [IMG.steakhouse.ribeye, IMG.rooftop.charcuterie],
      optionGroups: [
        {
          id: 'skyline-doneness',
          title: 'Độ chín yêu thích',
          required: true,
          choices: [
            { id: 'mr', label: 'Medium Rare (Hồng mọng chuẩn Rooftop Grill)', extraPrice: 0 },
            { id: 'med', label: 'Medium (Chín hồng ấm vừa vặn)', extraPrice: 0 },
          ],
        },
      ],
      badge: '300G WAGYU SHARE',
    },
    {
      id: 'rft-07',
      templateId: 'rooftop',
      slug: 'mocktail-horizon-amber-glow-khong-con-0-abv',
      name: 'Horizon Amber Glow (0% ABV) — Đào Vàng Nướng, Cam Đỏ, Trà Ô Long Rang & Soda Sủi',
      subtitle: 'Không cồn · Ngọt thanh hương trái cây hoàng hôn & hậu trà rang ấm',
      category: 'zero-proof-sweets',
      price: 165000,
      availability: 'available',
      isVegetarian: true,
      prepMinutes: 5,
      kcal: 115,
      dietaryTags: ['0.0% ABV', 'Sunset Mocktail', 'Roasted Oolong'],
      ingredients: [
        'Nước cốt cam đỏ tươi, đào vàng nướng mật ong nhẹ & trà Ô Long rang lạnh 12 giờ',
        'Nước khoáng có gas mịn & nhánh hương thảo tươi thơm dịu',
      ],
      allergens: [],
      shortDesc:
        'Dành cho thực khách muốn tận hưởng trọn vẹn bầu không khí chill trên tầng thượng mà hoàn toàn không dùng đồ uống có cồn.',
      images: [IMG.rooftop.neonDrink, IMG.tropical.botanicalDrink],
      optionGroups: [],
      badge: '0.0% ABV SUNSET',
    },
    {
      id: 'rft-08',
      templateId: 'rooftop',
      slug: 'churros-gion-nong-xot-socola-cam-que-kem-vani',
      name: 'Bánh Churros Tây Ban Nha Nướng Giòn Chấm Sốt Sô-Cô-La Đen Vỏ Cam & Kem Vani',
      subtitle: 'Món ngọt ấm áp giữa gió đêm tầng 58 · Thơm hương quế & vỏ cam tươi',
      category: 'zero-proof-sweets',
      price: 185000,
      availability: 'available',
      isVegetarian: true,
      prepMinutes: 9,
      kcal: 410,
      dietaryTags: ['Warm Dessert', 'Dark Chocolate Orange', 'Sharing Sweet'],
      ingredients: [
        '6 Thanh bánh Churros nóng giòn áo lớp đường quế mịn vừa phải',
        'Chén sốt sô-cô-la đen 70% nấu cùng vỏ cam vàng bào tươi & 1 viên kem vani mát lạnh',
      ],
      allergens: ['Lúa mì', 'Sữa', 'Trứng'],
      shortDesc:
        'Sự đối lập ngọt ngào giữa thanh bánh giòn ấm, sốt sô-cô-la cam đắng nhẹ nồng nàn và viên kem vani mát mịn trong gió đêm.',
      images: [IMG.french.cremeBrulee, IMG.french.tart],
      optionGroups: [],
    },
  ],
  seatingZones: [
    {
      id: 'rft-zone-west-sunset',
      templateId: 'rooftop',
      name: 'Lan Can Kính Hướng Tây Đón Hoàng Hôn (West Sunset Panorama Edge)',
      capacityLabel: '2 – 4 khách · Tầm nhìn trực diện mặt trời lặn & khúc sông Sài Gòn',
      minGuests: 2,
      maxGuests: 4,
      tablesPerSlot: 7,
      description:
        'Vị trí đắt giá nhất khung giờ 16:45 – 18:30 với vách kính cường lực không viền mở trọn đường chân trời cam vàng rực rỡ.',
      image: IMG.rooftop.hero,
    },
    {
      id: 'rft-zone-skypod-sofa',
      templateId: 'rooftop',
      name: 'Sofa Vòm Ngoài Trời Sky-Pod 360° (Starlight Sunken Lounge)',
      capacityLabel: '4 – 10 khách · Nệm sofa vòng cung êm ái cho nhóm bạn & tiệc sinh nhật',
      minGuests: 4,
      maxGuests: 10,
      tablesPerSlot: 4,
      description:
        'Khu sofa chìm ngoài trời tích hợp đèn hắt cam ấm dưới chân ghế, lý tưởng để gọi khay Tapas chia sẻ và tận hưởng âm nhạc đêm.',
      image: IMG.rooftop.tapas,
    },
    {
      id: 'rft-zone-navy-bar',
      templateId: 'rooftop',
      name: 'Quầy Mixology Đá Xanh Navy Có Mái Che (The 58F Mixology Counter)',
      capacityLabel: '1 – 4 khách · Ngắm Bartender pha chế & an tâm mọi điều kiện thời tiết',
      minGuests: 1,
      maxGuests: 4,
      tablesPerSlot: 6,
      description:
        'Không gian bán lộ thiên có mái kính cao thoáng, nơi bạn trò chuyện cùng Head Mixologist để pha chế ly cocktail hợp tâm trạng riêng.',
      image: IMG.rooftop.cocktail,
    },
  ],
  vouchers: [
    {
      code: 'SUNSET58',
      templateId: 'rooftop',
      title: 'Ưu Đãi Khung Giờ Hoàng Hôn Tầng 58 — Giảm 15%',
      subtitle: 'Giảm 15% (tối đa 8,00 €) cho đơn Tapas & Cocktail từ 26,00 € trở lên.',
      category: 'order',
      discountType: 'percent',
      discountValue: 15,
      maxDiscount: 200000,
      minOrderAmount: 650000,
      validUntil: '2027-12-31',
      status: 'active',
      conditions: 'Áp dụng khi đặt bàn trước tại Cielo 58 hoặc giao Set Tapas tiệc tối.',
    },
    {
      code: 'CIELOVIP',
      templateId: 'rooftop',
      title: 'Đặc Quyền Hội Viên SSO — Tặng 6,00 € Cho Bàn Sofa Sky-Pod',
      subtitle: 'Ưu đãi dành riêng cho hội viên đăng nhập SSO với hóa đơn từ 38,00 €.',
      category: 'member',
      discountType: 'fixed',
      discountValue: 150000,
      minOrderAmount: 950000,
      requiresAuth: true,
      validUntil: '2027-12-31',
      status: 'active',
      conditions: 'Đăng nhập tài khoản SSO dùng chung 14 nhà hàng trước khi kích hoạt mã.',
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
      conditions: 'Áp dụng cho mọi hình thức đặt món.',
    },
  ],
  seedReviews: [
    {
      id: 'rft-rev-01',
      templateId: 'rooftop',
      authorName: ' Thảo Vy & Alexandre',
      occasionOrRole: 'Ngắm hoàng hôn kỷ niệm tại Lan Can Kính Hướng Tây',
      rating: 5,
      comment:
        'Khoảnh khắc 17:30 khi bầu trời chuyển từ cam rực sang xanh chàm sâu thẳm nhìn từ tầng 58 đẹp nghẹt thở! Ly Golden Horizon Spritz và đĩa bạch tuộc nướng khói paprika cực kỳ hợp nhau.',
      createdAt: '2026-12-01',
    },
    {
      id: 'rft-rev-02',
      templateId: 'rooftop',
      authorName: 'Anh Tuấn Kiệt · Kiến trúc sư',
      occasionOrRole: 'Tụ họp cuối tuần tại Sofa Vòm Sky-Pod 360°',
      rating: 5,
      comment:
        'Website xem trên điện thoại cuộn cực mượt, chọn sofa Sky-Pod và đặt trước khay đùi heo muối Ibérico nhanh gọn. Gió tầng 58 mát rượi và nhạc deep-house vừa đủ để trò chuyện rất dễ chịu.',
      createdAt: '2026-12-07',
    },
  ],
};

registerTemplateCatalog('rooftop', ROOFTOP_CATALOG);
