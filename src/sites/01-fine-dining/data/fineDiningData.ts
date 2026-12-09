import { registerSiteCatalog } from '@core/index';
import type { MenuCategory, MenuDish, ReviewRecord, SeatingZone } from '@shared/models';

export interface SignatureCreation {
  id: string;
  romanAct: string;
  frenchTitle: string;
  vietnameseTitle: string;
  provenance: string;
  description: string;
  sommelierNote: string;
  pairingLabel: string;
  coursePriceEur: string;
  image: string;
  aspect: 'portrait' | 'landscape';
}

export interface FineMenuCourseItem {
  id: string;
  courseCode?: string;
  title: string;
  frenchSubtitle: string;
  description: string;
  provenance: string;
  priceVndBase: number;
  pairingWine?: string;
  pairingGlassBase?: number;
  isChefHighlight?: boolean;
}

export interface FineMenuTabCategory {
  id: 'degustation' | 'entrees' | 'plats' | 'desserts' | 'cave';
  roman: string;
  label: string;
  frenchLabel: string;
  editorialNote: string;
  tastingSetSummary?: {
    title: string;
    pricePerGuestEur: string;
    winePairingAddOnEur: string;
    durationNote: string;
  };
  items: readonly FineMenuCourseItem[];
}

export interface LuxuryGallerySlide {
  id: string;
  roman: string;
  title: string;
  subtitle: string;
  caption: string;
  architecturalNote: string;
  image: string;
}

export interface EditorialPressQuote {
  id: string;
  publication: string;
  distinction: string;
  quote: string;
  author: string;
  role: string;
}

export const LUXURY_PHILOSOPHY_STATS = [
  { value: 'III', label: 'Ngôi Sao Tuyệt Đối', detail: 'Chuẩn mực Haute Gastronomie Pháp' },
  { value: '28', label: 'Thực Khách Mỗi Đêm', detail: 'Giới hạn phục vụ để đạt độ hoàn mỹ' },
  { value: '1.280', label: 'Nhãn Vang Grand Cru', detail: 'Lưu trữ hầm đá vôi 13°C chuẩn Bordeaux' },
  { value: 'VII', label: 'Chương Nếm Thử', detail: 'Biến chuyển theo nhịp mùa Bắc Bán Cầu' },
] as const;

export const SIGNATURE_CREATIONS: readonly SignatureCreation[] = [
  {
    id: 'sig-scallop-caviar',
    romanAct: 'CRÉATION I',
    frenchTitle: "Saint-Jacques d'Hokkaido & Caviar Oscietra",
    vietnameseTitle: 'Sò Điệp Hokkaido Áp Chảo Bơ Nâu & Trứng Cá Tầm Hoàng Gia',
    provenance: 'Hokkaido · Sologne · Champagne',
    description:
      'Cồi sò điệp sống bay thẳng trong ngày từ vùng biển lạnh Hokkaido, áp chảo vỏ vàng tơ trên bơ nâu hạt dẻ Pháp, phủ trứng cá tầm Oscietra ủ 12 tháng và nhũ tương Champagne Krug.',
    sommelierNote: 'Hậu vị khoáng chất sắc nét nâng tầm vị ngọt thanh tự nhiên của sò điệp.',
    pairingLabel: 'Krug Grande Cuvée 171ème Édition, Reims',
    coursePriceEur: '48,00 €',
    image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de',
    aspect: 'portrait',
  },
  {
    id: 'sig-wagyu-truffle',
    romanAct: 'CRÉATION II',
    frenchTitle: 'Filet de Wagyu A5 Miyazaki & Truffe Noire',
    vietnameseTitle: 'Thăn Nội Wagyu A5 Nướng Than Binchotan & Nấm Truffle Đen Périgord',
    provenance: 'Miyazaki · Périgord · Bordeaux',
    description:
      'Thăn nội bò Wagyu A5 vân cẩm thạch BMS 11 hun khói nhẹ trên gỗ sồi trắng, bào nấm Truffle đen mùa đông Périgord tại bàn, dùng kèm sốt Jus tủy bò cô đặc 72 giờ.',
    sommelierNote: 'Cấu trúc tannin lụa mà sâu thẳm ôm trọn vân mỡ tan chảy và hương đất rừng Truffle.',
    pairingLabel: 'Château Margaux, Premier Grand Cru Classé 2015',
    coursePriceEur: '96,00 €',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947',
    aspect: 'landscape',
  },
  {
    id: 'sig-blue-lobster',
    romanAct: 'CRÉATION III',
    frenchTitle: 'Homard Bleu de Bretagne au Beurre Blanc Safrané',
    vietnameseTitle: 'Tôm Hùm Xanh Bretagne Chần Bơ Thảo Mộc & Nhụy Nghệ Tây',
    provenance: 'Bretagne · Kashmir · Bourgogne',
    description:
      'Tôm hùm xanh đánh bắt tự nhiên vùng bờ đá Bretagne chần ở chính xác 56°C, đặt trên măng tây trắng Landes và sốt Beurre Blanc nhụy nghệ tây thơm dịu hương cam Bergamot.',
    sommelierNote: 'Độ chua thanh tao cùng nốt gỗ sồi Pháp cổ điển tạo sự cân bằng tuyệt đối.',
    pairingLabel: 'Domaine Leflaive, Puligny-Montrachet 1er Cru 2019',
    coursePriceEur: '82,00 €',
    image: 'https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab',
    aspect: 'landscape',
  },
  {
    id: 'sig-eclipse-sphere',
    romanAct: 'CRÉATION IV',
    frenchTitle: "L'Éclipse d'Or 24K — Grand Chocolat & Cognac XO",
    vietnameseTitle: 'Nhật Thực Vàng Lá 24K — Sô-cô-la Đen Valrhona & Hạt Phỉ Piedmont',
    provenance: 'Tain-l’Hermitage · Piemonte · Cognac',
    description:
      'Quả cầu mỏng từ sô-cô-la đơn vùng Guanaja 70% dát vàng lá 24K thủ công, tan chảy dưới dòng sốt sô-cô-la nóng ủ Cognac XO để lộ lớp kem lạnh hạt phỉ Piedmont rang củi.',
    sommelierNote: 'Hương mật ong hoa cúc và mơ khô quý phái kéo dài dư vị đêm tiệc.',
    pairingLabel: "Château d'Yquem, Sauternes 1er Cru Supérieur 2014",
    coursePriceEur: '34,00 €',
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b',
    aspect: 'portrait',
  },
] as const;

export const CHEF_BIOGRAPHY = {
  eyebrow: 'LE CHEF EXÉCUTIF · NGƯỜI KIẾN TẠO',
  name: 'Chef Laurent Vance',
  honorific: 'Ancien Sous-Chef 3 Étoiles Michelin — Paris & Kyoto',
  portrait: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c',
  quote:
    '“Sang trọng đích thực không nằm ở sự phô trương, mà ở khoảnh khắc tĩnh lặng tuyệt đối khi hương vị nguyên bản chạm tới ký ức của thực khách dưới ánh nến.”',
  narrative: [
    'Sau hơn hai thập kỷ rèn giũa tại các gian bếp 3 sao Michelin danh giá bậc nhất đại lộ George V (Paris) và những trà thất Kaiseki ẩn mình tại Kyoto, Bếp trưởng Laurent Vance sáng lập L’Éclipse Nocturne như một thánh đường của nghệ thuật ẩm thực chậm.',
    'Mỗi tối chỉ đúng 28 vị khách được đón tiếp. Từng chiếc đĩa sứ Limoges được làm ấm ở 42°C, từng giọt sốt cô đặc suốt ba ngày đêm để tôn vinh trọn vẹn linh hồn của nguyên liệu theo mùa.',
  ],
  credentials: [
    { year: '2006 – 2014', milestone: 'Chef de Partie & Sous-Chef tại Maison Étoile, Paris' },
    { year: '2015 – 2020', milestone: 'Nghiên cứu kỹ thuật chín nhiệt thấp & Wabi-Sabi tại Kyoto' },
    { year: '2021 – Nay', milestone: "Bếp trưởng Điều hành & Đồng sáng lập L'Éclipse Nocturne" },
  ],
} as const;

export const FINE_DINING_MENU_CHAPTERS: readonly FineMenuTabCategory[] = [
  {
    id: 'degustation',
    roman: 'I',
    label: 'Thực Đơn Nếm Thử 7 Chương',
    frenchLabel: "Menu Dégustation « L'Éclipse »",
    editorialNote:
      'Hành trình 7 chương ẩm thực được phục vụ đồng bộ cho toàn bộ bàn tiệc. Nhận đặt món cuối cùng lúc 20:45.',
    tastingSetSummary: {
      title: 'Hành Trình Giao Hưởng Đêm Nhật Thực — 7 Chương Trọn Vẹn',
      pricePerGuestEur: '245,00 € / thực khách',
      winePairingAddOnEur: '+ 135,00 € (5 ly Grand Cru Sommelier Pairing)',
      durationNote: 'Thời lượng thưởng thức tiêu chuẩn: 2 giờ 45 phút',
    },
    items: [
      {
        id: 'deg-1',
        courseCode: 'ACTE I',
        title: 'Bánh Tartlet Rong Biển Nori, Nhum Biển Bafun & Bọt Yuzu Trắng',
        frenchSubtitle: 'Oursin d’Hokkaido, Tartelette Fine & Émulsion Yuzu',
        description: 'Lời chào từ đại dương lạnh với nhum biển tươi béo mịn và vỏ bánh mỏng dưới 1mm.',
        provenance: 'Hokkaido · Kochi',
        priceVndBase: 850000,
        pairingWine: 'Dom Pérignon Vintage 2013, Champagne',
        pairingGlassBase: 750000,
        isChefHighlight: true,
      },
      {
        id: 'deg-2',
        courseCode: 'ACTE II',
        title: 'Sò Điệp Hokkaido Áp Chảo Bơ Hạt Dẻ & Trứng Cá Tầm Oscietra',
        frenchSubtitle: "Saint-Jacques Rôtie au Beurre Noisette & Caviar Impérial",
        description: 'Độ chín tái hoàn hảo giữ nguyên thớ thịt ngọt trong veo cùng muối biển trứng cá tầm.',
        provenance: 'Hokkaido · Sologne',
        priceVndBase: 1200000,
        pairingWine: 'Krug Grande Cuvée 171ème Édition',
        pairingGlassBase: 820000,
        isChefHighlight: true,
      },
      {
        id: 'deg-3',
        courseCode: 'ACTE III',
        title: 'Gan Ngỗng Pháp Rougié Chần Rượu Port Cổ Điển & Sung Tươi Nướng',
        frenchSubtitle: 'Foie Gras de Canard Poché au Porto Vieux & Figue Rôtie',
        description: 'Cân bằng độ béo mịn như nhung với vị chua thanh của giấm Balsamic 25 năm Modena.',
        provenance: 'Périgord · Douro Valley',
        priceVndBase: 980000,
        pairingWine: 'Domaine Weinbach Gewurztraminer Vendanges Tardives',
        pairingGlassBase: 550000,
      },
      {
        id: 'deg-4',
        courseCode: 'ACTE IV',
        title: 'Cá Tuyết Đen Đại Tây Dương Hấp Sâm Panh & Sốt Nấm Morel Rừng',
        frenchSubtitle: 'Morue Noire Nacrée au Champagne & Morilles Sauvages',
        description: 'Từng thớ cá tách lớp óng ánh xà cừ, thấm đẫm hương nấm bụng dê đầu mùa.',
        provenance: 'Atlantique Nord · Jura',
        priceVndBase: 1350000,
        pairingWine: 'Meursault 1er Cru « Les Perrières » 2020',
        pairingGlassBase: 780000,
      },
      {
        id: 'deg-5',
        courseCode: 'ACTE V',
        title: 'Thăn Nội Wagyu A5 Miyazaki Hun Gỗ Sồi & Truffle Đen Périgord',
        frenchSubtitle: 'Cœur de Filet Wagyu A5 Fumée & Lamelles de Truffe Noire',
        description: 'Cao trào của đêm tiệc với sốt Jus cô đặc 72 giờ và tỏi đen lên men thủ công.',
        provenance: 'Miyazaki · Périgord',
        priceVndBase: 2400000,
        pairingWine: 'Château Margaux Premier Grand Cru Classé 2015',
        pairingGlassBase: 1150000,
        isChefHighlight: true,
      },
      {
        id: 'deg-6',
        courseCode: 'ACTE VI',
        title: 'Bộ Sưu Tập Phô Mai Ủ Hầm Đá Nghệ Nhân Pháp & Mật Ong Hoa Dẻ',
        frenchSubtitle: 'Chariot de Fromages Affinés Maître Antony & Miel de Châtaignier',
        description: 'Comté ủ 36 tháng, Époisses rửa rượu Marc de Bourgogne và bánh mì Sourdough.',
        provenance: 'Alsace · Franche-Comté',
        priceVndBase: 650000,
        pairingWine: ' Graham’s Tawny Port 30 Years Old',
        pairingGlassBase: 520000,
      },
      {
        id: 'deg-7',
        courseCode: 'ACTE VII',
        title: 'Nhật Thực Vàng Lá 24K — Sô-cô-la Guanaja 70% & Kem Cognac XO',
        frenchSubtitle: "Sphère L'Éclipse d'Or 24 Carats & Glace Cognac Grande Champagne",
        description: 'Màn khép lại đầy kịch tính với dòng sô-cô-la ấm rót trực tiếp tại bàn.',
        provenance: 'Valrhona · Piemonte',
        priceVndBase: 850000,
        pairingWine: "Château d'Yquem Sauternes 1er Cru Supérieur",
        pairingGlassBase: 920000,
      },
    ],
  },
  {
    id: 'entrees',
    roman: 'II',
    label: 'Khai Vị & Caviar',
    frenchLabel: 'Préludes & Caviar d’Exception',
    editorialNote: 'Tuyển chọn khai vị tinh tế đánh thức vị giác bằng nhiệt độ và kết cấu tương phản.',
    items: [
      {
        id: 'ent-1',
        title: 'Hộp Trứng Cá Tầm Beluga Imperial (30g) & Bánh Blinis Kiều Mạch Ấm',
        frenchSubtitle: 'Caviar Beluga Impérial 30g, Blinis Tièdes & Crème Crue Normande',
        description: 'Phục vụ trên khay đá pha lê cùng muỗng xà cừ thủ công và kem tươi vùng Normandie.',
        provenance: 'Mer Caspienne · Normandie',
        priceVndBase: 3600000,
        pairingWine: 'Salon Blanc de Blancs Le Mesnil Grand Cru',
        pairingGlassBase: 1200000,
        isChefHighlight: true,
      },
      {
        id: 'ent-2',
        title: 'Carpaccio Tôm Đỏ Carabinero Tây Ban Nha & Dầu Thảo Mộc Chanh Vàng',
        frenchSubtitle: 'Carabinero Rouge en Carpaccio, Huile Vierge au Citron de Menton',
        description: 'Vị ngọt đậm như san hô biển sâu hòa quyện hương vỏ chanh Menton thanh khiết.',
        provenance: 'Huelva · Menton',
        priceVndBase: 1150000,
        pairingWine: 'Chablis Grand Cru « Les Clos » William Fèvre',
        pairingGlassBase: 640000,
      },
      {
        id: 'ent-3',
        title: 'Súp Kem Nấm Cục Trắng Alba & Trứng Chần Lòng Đào 63°C',
        frenchSubtitle: 'Velouté Châtaigne, Œuf Parfait 63°C & Truffe Blanche d’Alba',
        description: 'Lớp bọt kem hạt dẻ rừng mịn màng ôm lấy lòng đỏ trứng gà hữu cơ béo ngậy.',
        provenance: 'Alba · Ardèche',
        priceVndBase: 1280000,
        pairingWine: 'Condrieu « La Doriane » E. Guigal',
        pairingGlassBase: 690000,
      },
      {
        id: 'ent-4',
        title: 'Terrine Gan Ngỗng Áp Chảo & Mứt Rượu Sauternes Nho Vàng',
        frenchSubtitle: 'Marbré de Foie Gras des Landes & Gelée d’Or au Sauternes',
        description: 'Dùng kèm bánh mì Brioche nướng bơ mặn vừa ra lò giòn rụm bên ngoài.',
        provenance: 'Landes · Bordeaux',
        priceVndBase: 980000,
        pairingWine: 'Château Rieussec 1er Grand Cru Classé Sauternes',
        pairingGlassBase: 540000,
      },
    ],
  },
  {
    id: 'plats',
    roman: 'III',
    label: 'Món Chính Thượng Hạng',
    frenchLabel: 'Les Grands Plats de la Mer & de la Terre',
    editorialNote: 'Chế tác từ hải sản đánh bắt tự nhiên trong ngày và các giống bò/gia cầm quý hiếm.',
    items: [
      {
        id: 'plt-1',
        title: 'Tôm Hùm Xanh Bretagne Chần Bơ Thảo Mộc & Măng Tây Trắng',
        frenchSubtitle: 'Homard Bleu de Bretagne Poché, Asperges Blanches & Safran',
        description: 'Thớ tôm giòn ngọt chuẩn xác đến từng giây nhiệt độ, điểm nhụy nghệ tây Kashmir.',
        provenance: 'Bretagne · Landes',
        priceVndBase: 2050000,
        pairingWine: 'Puligny-Montrachet 1er Cru Domaine Leflaive',
        pairingGlassBase: 890000,
        isChefHighlight: true,
      },
      {
        id: 'plt-2',
        title: 'Cá Bơn Dover Sole Nguyên Con Phi-lê Tại Bàn & Bơ Nâu Nụ Bạch Hoa',
        frenchSubtitle: 'Sole de Douvres Meunière Découpée en Salle, Câpres & Citron',
        description: 'Nghi thức phục vụ cổ điển Pháp được trưởng sảnh thực hiện trực tiếp cạnh bàn tiệc.',
        provenance: 'Manche · Bretagne',
        priceVndBase: 1950000,
        pairingWine: 'Corton-Charlemagne Grand Cru Louis Latour',
        pairingGlassBase: 850000,
      },
      {
        id: 'plt-3',
        title: 'Ức Bồ Câu Bresse Ủ Khô 14 Ngày & Sốt Nho Đen Cassis Rừng',
        frenchSubtitle: 'Pigeon Royal de Bresse Maturé sur Coffre, Jus Corsé au Cassis',
        description: 'Da giòn màu hổ phách, thịt hồng mọng nước kết hợp củ dền nướng muối tuyết.',
        provenance: 'Bresse · Bourgogne',
        priceVndBase: 1780000,
        pairingWine: 'Gevrey-Chambertin 1er Cru Armand Rousseau',
        pairingGlassBase: 980000,
      },
      {
        id: 'plt-4',
        title: 'Thăn Nội Bò Wagyu A5 Miyazaki & Nấm Truffle Đen Périgord',
        frenchSubtitle: 'Filet de Bœuf Wagyu A5 Rôti au Binchotan & Sauce Périgueux',
        description: 'Tuyệt phẩm thịt đỏ tan chảy cùng khoai tây Mille-feuille ngàn lớp chiên bơ tỏi.',
        provenance: 'Miyazaki · Périgord',
        priceVndBase: 2400000,
        pairingWine: 'Château Latour Premier Grand Cru Classé Pauillac',
        pairingGlassBase: 1250000,
        isChefHighlight: true,
      },
    ],
  },
  {
    id: 'desserts',
    roman: 'IV',
    label: 'Tráng Miệng Nghệ Thuật',
    frenchLabel: 'Haute Pâtisserie & Douceurs Nocturnes',
    editorialNote: 'Thiết kế bởi Bếp trưởng Bánh ngọt Claire Moreau với lượng đường tiết chế tinh xảo.',
    items: [
      {
        id: 'des-1',
        title: 'Quả Cầu Nhật Thực Vàng 24K — Sô-cô-la Guanaja & Cognac XO',
        frenchSubtitle: "L'Éclipse d'Or 24K, Chocolat Noir 70% & Praliné Piémont",
        description: 'Tráng miệng biểu tượng của nhà hàng với màn trình diễn sô-cô-la nóng tan chảy.',
        provenance: 'Valrhona · Cognac',
        priceVndBase: 850000,
        pairingWine: "Château d'Yquem Sauternes 2014",
        pairingGlassBase: 920000,
        isChefHighlight: true,
      },
      {
        id: 'des-2',
        title: 'Mille-Feuille Vani Bourbon Madagascar Nướng Caramel Giòn',
        frenchSubtitle: 'Mille-Feuille Minute à la Vanille Bleue & Feuilletage Inversé',
        description: 'Ngàn lớp vỏ bánh bơ Pháp cán ngược siêu mỏng kẹp kem vani ủ 18 tháng.',
        provenance: 'Madagascar · Charentes-Poitou',
        priceVndBase: 680000,
        pairingWine: 'Champagne Billecart-Salmon Demi-Sec',
        pairingGlassBase: 560000,
      },
      {
        id: 'des-3',
        title: 'Soufflé Rượu Cam Grand Marnier Nướng Phồng Tức Thì (Chờ 18 Phút)',
        frenchSubtitle: 'Grand Soufflé Chaud au Grand Marnier Cuvée du Centenaire',
        description: 'Nở cao nhẹ tựa mây, dùng kèm kem lạnh vỏ cam đỏ Sicilia làm tươi tại chỗ.',
        provenance: 'Cognac · Sicilia',
        priceVndBase: 720000,
        pairingWine: 'Tokaji Aszú 6 Puttonyos Royal Tokaji',
        pairingGlassBase: 610000,
      },
    ],
  },
  {
    id: 'cave',
    roman: 'V',
    label: 'Hầm Rượu Grand Cru',
    frenchLabel: 'La Cave du Chef Sommelier',
    editorialNote: 'Phục vụ qua hệ thống bảo quản khí Argon Coravin giúp thưởng thức các niên vụ huyền thoại theo ly.',
    items: [
      {
        id: 'vin-1',
        title: 'Krug Grande Cuvée 171ème Édition — Brut Champagne',
        frenchSubtitle: 'Assemblage de 131 Vins de 12 Années Différentes · Reims',
        description: 'Bọt sủi mịn như tơ, nốt hương bánh nướng bơ, hạnh nhân rang và cam quýt chín.',
        provenance: 'Champagne, France (Ly 125ml)',
        priceVndBase: 1450000,
        isChefHighlight: true,
      },
      {
        id: 'vin-2',
        title: 'Domaine Leflaive Puligny-Montrachet 1er Cru « Clavoillon » 2019',
        frenchSubtitle: '100% Chardonnay Biodynamique · Côte de Beaune',
        description: 'Đỉnh cao vang trắng Bourgogne với hương hoa trắng, đá lửa và hậu vị kéo dài bất tận.',
        provenance: 'Bourgogne, France (Ly 125ml)',
        priceVndBase: 1680000,
      },
      {
        id: 'vin-3',
        title: 'Château Margaux — Premier Grand Cru Classé 2015',
        frenchSubtitle: 'Cabernet Sauvignon & Merlot · Appellation Margaux Contrôlée',
        description: 'Niên vụ huyền thoại mang vẻ đẹp quyền quý của hoa tím, tuyết tùng và trái đen chín mọng.',
        provenance: 'Bordeaux, France (Ly Coravin 100ml)',
        priceVndBase: 2950000,
        isChefHighlight: true,
      },
      {
        id: 'vin-4',
        title: 'Opus One Napa Valley Proprietary Red Vintage 2018',
        frenchSubtitle: 'Alliance Baron Philippe de Rothschild & Robert Mondavi',
        description: 'Sự giao thoa hoàn mỹ giữa kỹ nghệ Bordeaux và nắng ấm thung lũng Oakville.',
        provenance: 'Napa Valley, USA (Ly Coravin 100ml)',
        priceVndBase: 2150000,
      },
    ],
  },
] as const;

export const LUXURY_GALLERY_SLIDES: readonly LuxuryGallerySlide[] = [
  {
    id: 'gal-main-salon',
    roman: 'I',
    title: 'La Salle aux Chandelles — Khán Phòng Ánh Nến',
    subtitle: 'Main Dining Room · Tầng 38',
    caption:
      'Khoảng cách tối thiểu 2,8 mét giữa mỗi bàn tiệc cùng hệ thống tiêu âm gỗ óc chó đảm bảo sự riêng tư tuyệt đối cho từng cuộc trò chuyện.',
    architecturalNote: 'Ánh sáng 2200K · Khăn trải bàn lanh Bỉ · Pha lê Baccarat',
    image: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c',
  },
  {
    id: 'gal-chef-counter',
    roman: 'II',
    title: 'La Table du Chef — Quầy Đá Cẩm Thạch Đen 6 Ghế',
    subtitle: "Chef's Culinary Theatre",
    caption:
      'Trải nghiệm trực diện từng thao tác gắp nhíp chuẩn xác và trò chuyện cùng Bếp trưởng Laurent Vance bên gian bếp mở tĩnh lặng.',
    architecturalNote: '6 Ghế Da Thủ Công · Tầm nhìn trực diện khu Plating',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0',
  },
  {
    id: 'gal-wine-vault',
    roman: 'III',
    title: 'Le Caveau Grand Cru — Hầm Rượu Đá Vôi Riêng Tư',
    subtitle: 'Private Sommelier Vault · 8–10 Khách',
    caption:
      'Phòng tiệc riêng bao quanh bởi 1.280 chai vang cổ điển từ Bordeaux, Bourgogne và Champagne, phục vụ bởi Trưởng Sommelier riêng.',
    architecturalNote: 'Kiểm soát 13°C & Độ ẩm 70% · Bàn gỗ Sồi nguyên khối',
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3',
  },
  {
    id: 'gal-plating-art',
    roman: 'IV',
    title: 'Nghệ Thuật Bài Trí Trên Gốm Sứ Limoges',
    subtitle: 'Haute Plating Precision',
    caption:
      'Mỗi chiếc đĩa được đặt chế tác độc bản tại vùng Limoges (Pháp) để tôn vinh trọn vẹn sắc độ tự nhiên của từng nguyên liệu quý.',
    architecturalNote: 'Sứ xương Limoges · Dao nĩa bạc Christofle Paris',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947',
  },
  {
    id: 'gal-sommelier-ritual',
    roman: 'V',
    title: 'Nghi Thức Thở Rượu & Decanting Pha Lê',
    subtitle: 'Grand Cru Service Ritual',
    caption:
      'Rượu vang niên vụ sâu được lắng cặn và đánh thức hương thơm dưới ánh nến cổ điển trước khi rót vào ly Riedel Sommeliers thổi tay.',
    architecturalNote: 'Ly pha lê thổi thủ công · Phục vụ Coravin Argon',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b',
  },
  {
    id: 'gal-patisserie-finale',
    roman: 'VI',
    title: 'Bản Giao Hưởng Ngọt Ngào Cuối Đêm',
    subtitle: 'Chariot de Mignardises & Chocolats',
    caption:
      'Xe đẩy bánh Petit-Fours, Macaron nấm Truffle và kẹo dẻo hoa hồng khép lại đêm ẩm thực trong dư vị êm đềm.',
    architecturalNote: 'Sô-cô-la đơn vùng · Trà thảo mộc hái tay',
    image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de',
  },
] as const;

export const EDITORIAL_TESTIMONIALS: readonly EditorialPressQuote[] = [
  {
    id: 'quote-guide',
    publication: 'LE GUIDE GASTRONOMIQUE INTERNATIONAL',
    distinction: '★★★ · Ba Ngôi Sao Danh Giá 2026',
    quote:
      'Một bản giao hưởng không tì vết giữa kỹ thuật cổ điển Pháp và sự tĩnh tại phương Đông. Món sò điệp Hokkaido và bò Wagyu hun gỗ sồi của Chef Laurent xứng đáng với một chuyến bay riêng tới thành phố này.',
    author: 'Hội Đồng Thẩm Định Ẩm Thực',
    role: 'Ấn phẩm Mùa Đông 2026',
  },
  {
    id: 'quote-decanter',
    publication: 'DECANTER & CELLAR REVIEW',
    distinction: 'Grand Award — Best Wine List in Asia',
    quote:
      'Hiếm có hầm rượu nào trong khu vực sở hữu chiều sâu niên vụ Bourgogne và Bordeaux đáng kinh ngạc như L’Éclipse Nocturne, cùng phong thái dẫn dắt đầy chất thơ của đội ngũ Sommelier.',
    author: 'Henri de Montclair',
    role: 'Master Sommelier & Nhà phê bình Rượu vang',
  },
  {
    id: 'quote-patron',
    publication: 'PRIVATE PATRON CIRCLE',
    distinction: 'Đêm Kỷ Niệm Tại Le Caveau Grand Cru',
    quote:
      'Từ khoảnh khắc rèm nhung mở ra tới khi quả cầu vàng 24K tan chảy cuối bữa tiệc, mọi chi tiết đều tinh tế một cách tự nhiên, không hề gượng ép. Không gian lý tưởng nhất cho những dịp trọng đại.',
    author: 'Doanh nhân Minh Quân & Phu nhân',
    role: 'Thành viên Private Cellar Club',
  },
] as const;

/* ============================================================================
   REGISTER TENANT-ISOLATED DOMAIN CATALOG FOR SITE 01 ('fine-dining')
   Powers live seating salon availability, reservation creation, and menu hooks.
   ============================================================================ */
const fineDiningCategories: MenuCategory[] = FINE_DINING_MENU_CHAPTERS.map((ch) => ({
  id: ch.id,
  templateId: 'fine-dining',
  label: ch.label,
  nativeLabel: ch.frenchLabel,
}));

const fineDiningDishes: MenuDish[] = FINE_DINING_MENU_CHAPTERS.flatMap((ch) =>
  ch.items.map((item) => ({
    id: item.id,
    templateId: 'fine-dining',
    slug: item.id,
    name: item.title,
    subtitle: item.frenchSubtitle,
    category: ch.id,
    price: item.priceVndBase,
    availability: 'available',
    isSignature: Boolean(item.isChefHighlight),
    prepMinutes: 22,
    ingredients: [item.provenance],
    allergens: [],
    shortDesc: item.description,
    images: ['https://images.unsplash.com/photo-1544025162-d76694265947'],
    optionGroups: [],
  }))
);

const fineDiningSeatingZones: SeatingZone[] = [
  {
    id: 'salle-chandelles',
    templateId: 'fine-dining',
    name: 'La Salle aux Chandelles (Khán Phòng Ánh Nến)',
    capacityLabel: '2 – 4 thực khách',
    minGuests: 1,
    maxGuests: 4,
    tablesPerSlot: 5,
    description: 'Bàn tiệc ánh nến biệt lập với tầm nhìn toàn cảnh thành phố về đêm từ tầng 38.',
    image: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c',
  },
  {
    id: 'table-du-chef',
    templateId: 'fine-dining',
    name: "La Table du Chef (Quầy Bếp Trưởng 6 Ghế)",
    capacityLabel: '1 – 6 thực khách',
    minGuests: 1,
    maxGuests: 6,
    tablesPerSlot: 2,
    description: 'Quầy đá cẩm thạch đen đối diện trực tiếp khu chế tác của Chef Laurent Vance.',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0',
  },
  {
    id: 'caveau-grand-cru',
    templateId: 'fine-dining',
    name: 'Le Caveau Grand Cru (Phòng Vang Đá Vôi Riêng Tư)',
    capacityLabel: '4 – 10 thực khách',
    minGuests: 4,
    maxGuests: 10,
    tablesPerSlot: 1,
    description: 'Salon khép kín giữa hầm vang 1.280 chai với Sommelier & Quản gia phục vụ riêng.',
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3',
  },
];

const fineDiningReviews: ReviewRecord[] = EDITORIAL_TESTIMONIALS.map((item, idx) => ({
  id: item.id,
  templateId: 'fine-dining',
  authorName: item.author,
  occasionOrRole: `${item.publication} — ${item.role}`,
  rating: 5,
  comment: item.quote,
  createdAt: `0${idx + 1}/12/2026`,
}));

registerSiteCatalog('fine-dining', {
  categories: fineDiningCategories,
  dishes: fineDiningDishes,
  seatingZones: fineDiningSeatingZones,
  vouchers: [],
  seedReviews: fineDiningReviews,
});
