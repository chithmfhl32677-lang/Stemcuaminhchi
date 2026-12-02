export type LandmarkId =
  | 'hoan-kiem'
  | 'van-mieu'
  | 'chua-mot-cot'
  | 'hoang-thanh'
  | 'ho-tay'
  | 'long-bien';

export type DishId =
  | 'pho-bo'
  | 'bun-cha'
  | 'cha-ca'
  | 'banh-cuon'
  | 'com-lang-vong'
  | 'ca-phe-trung';

export interface LandmarkItem {
  id: LandmarkId;
  filterKey: string;
  name: string;
  shortLabel: string;
  district: string;
  heritageRank: string;
  era: string;
  imageUrl?: string;
  illustrationKey?: 'hoang-thanh' | 'ho-tay' | 'long-bien';
  summary: string;
  highlights: string[];
  mustTryDishId: DishId;
  mustTryDishName: string;
  historyAndCulture: string[];
  architecture3DNote: string;
  travelTips: string[];
  openingHours: string;
  ticketInfo: string;
}

export interface DishItem {
  id: DishId;
  name: string;
  category: 'morning' | 'main' | 'snack';
  categoryLabel: string;
  originArea: string;
  priceRange: string;
  imageUrl?: string;
  illustrationKey?: 'cha-ca' | 'banh-cuon' | 'com-lang-vong' | 'ca-phe-trung';
  shortDesc: string;
  flavorProfile: string;
  localSpots: {
    name: string;
    address: string;
    note: string;
  }[];
  simpleRecipe: {
    ingredients: string[];
    steps: string[];
  };
  howToEnjoy: string;
  travelTip: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  topic: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const HERO_IMAGE_URL = '/src/assets/images/hero_hanoi_hoan_kiem_1796203203863.jpg';

export const LANDMARKS: LandmarkItem[] = [
  {
    id: 'hoan-kiem',
    filterKey: 'hoan-kiem',
    name: 'Hồ Hoàn Kiếm & Phố Cổ',
    shortLabel: 'Hồ Hoàn Kiếm',
    district: 'Quận Hoàn Kiếm',
    heritageRank: 'Di tích Quốc gia đặc biệt',
    era: 'Thế kỷ XV — Nay',
    imageUrl: '/src/assets/images/place_pho_co_hanoi_1796203205765.jpg',
    summary:
      'Trái tim văn hóa của Thủ đô với mặt hồ xanh ngọc gắn liền truyền thuyết trả gươm báu và 36 phố phường nghề thủ công sầm uất.',
    highlights: [
      'Tháp Rùa cổ kính giữa gò đất xanh trên mặt hồ',
      'Cầu Thê Húc sơn son đỏ cong như con tôm dẫn vào Đền Ngọc Sơn',
      '36 phố phường Hàng Đào, Hàng Bạc, Tạ Hiện mang kiến trúc nhà ống cổ',
    ],
    mustTryDishId: 'pho-bo',
    mustTryDishName: 'Phở Bò & Kem Tràng Tiền',
    historyAndCulture: [
      'Trước kia hồ có tên là Lục Thủy vì nước xanh quanh năm. Đến thế kỷ XV, gắn với truyền thuyết vua Lê Thái Tổ trả lại thanh gươm thần Thuận Thiên cho Rùa Vàng sau khi đánh thắng giặc Minh, hồ được đổi tên thành Hồ Hoàn Kiếm (Hồ Gươm).',
      'Liền kề phía Bắc hồ là khu Phố Cổ Hà Nội — nơi hội tụ các phường hội thủ công từ thời Lý - Trần. Tên mỗi con phố bắt đầu bằng chữ "Hàng" phản ánh đúng mặt hàng truyền thống như Hàng Bạc (kim hoàn), Hàng Mã, Hàng Gai (tơ lụa).',
    ],
    architecture3DNote:
      'Mô hình 3D tái hiện Tháp Rùa 3 tầng mái cong giao thoa kiến trúc Á - Âu trên gò đảo, kết nối cùng nhịp cầu Thê Húc đỏ thắm vươn ra mặt hồ.',
    travelTips: [
      'Nên dạo bộ từ 6:00 - 8:00 sáng để cảm nhận mặt hồ tĩnh lặng hoặc tối thứ Sáu - Chủ nhật khi Phố đi bộ mở cửa.',
      'Học sinh, sinh viên có thể đi tuyến xe buýt điện E02, 09, 14 dừng ngay sát Bờ Hồ rất tiện lợi.',
      'Mang theo giày đi bộ êm và chai nước cá nhân vì cung đường quanh hồ dài khoảng 1,75 km.',
    ],
    openingHours: 'Mở cửa tự do cả ngày (Đền Ngọc Sơn: 08:00 – 18:00)',
    ticketInfo: 'Tham quan hồ miễn phí · Vé Đền Ngọc Sơn: 30.000đ (Miễn phí HS dưới 15 tuổi)',
  },
  {
    id: 'van-mieu',
    filterKey: 'van-mieu',
    name: 'Văn Miếu - Quốc Tử Giám',
    shortLabel: 'Văn Miếu',
    district: 'Quận Đống Đa',
    heritageRank: 'Di sản Tư liệu Thế giới UNESCO',
    era: 'Năm 1070 — Triều Lý',
    imageUrl: '/src/assets/images/place_van_mieu_1796203205805.jpg',
    summary:
      'Trường đại học đầu tiên của Việt Nam, nơi lưu giữ 82 tấm bia Tiến sĩ khắc trên lưng rùa đá và biểu tượng Khuê Văn Các.',
    highlights: [
      'Khuê Văn Các — biểu tượng chính thức của Thủ đô Hà Nội',
      'Vườn bia Tiến sĩ với 82 bia đá ghi danh bậc hiền tài qua các triều đại',
      'Giếng Thiên Quang soi bóng hai tầng mái ngói rêu phong',
    ],
    mustTryDishId: 'bun-cha',
    mustTryDishName: 'Bún Chả Hà Thành',
    historyAndCulture: [
      'Văn Miếu được xây dựng năm 1070 dưới triều vua Lý Thánh Tông để thờ Khổng Tử và các bậc hiền triết. Đến năm 1076, vua Lý Nhân Tông cho lập Quốc Tử Giám bên cạnh, chính thức trở thành trường đại học đầu tiên của nước ta.',
      'Trong suốt hơn 700 năm hoạt động, nơi đây đào tạo hàng nghìn nhân tài cho đất nước. 82 bia Tiến sĩ tại đây đã được UNESCO công nhận là Di sản Tư liệu Thế giới thuộc chương trình Ký ức Thế giới.',
    ],
    architecture3DNote:
      'Mô hình 3D khắc họa Khuê Văn Các với 4 trụ gạch vuông vững chãi nâng đỡ gác gỗ sơn son thếp vàng và bốn cửa sổ tròn tỏa tia nắng tượng trưng cho sao Khuê.',
    travelTips: [
      'Trang phục lịch sự, kín đáo khi vào khu vực Đại Thành và Điện Khải Thánh.',
      'Học sinh nhớ mang theo thẻ học sinh/sinh viên để được giảm 50% giá vé vào cổng.',
      'Trước các kỳ thi lớn, học sinh thường đến xin chữ ông đồ ở Hồ Văn đối diện để cầu may mắn, đỗ đạt.',
    ],
    openingHours: '08:00 – 17:00 hàng ngày',
    ticketInfo: '70.000đ / người lớn · 35.000đ / học sinh, sinh viên có thẻ',
  },
  {
    id: 'chua-mot-cot',
    filterKey: 'chua-mot-cot',
    name: 'Chùa Một Cột (Diên Hựu Tự)',
    shortLabel: 'Chùa Một Cột',
    district: 'Quận Ba Đình',
    heritageRank: 'Kỷ lục Châu Á — Kiến trúc độc đáo',
    era: 'Năm 1049 — Triều Lý',
    imageUrl: '/src/assets/images/place_chua_mot_cot_1796203206533.jpg',
    summary:
      'Ngôi chùa có kiến trúc tựa đóa hoa sen nghìn cánh vươn lên từ mặt hồ Linh Chiểu trên một cột đá nguyên khối độc nhất.',
    highlights: [
      'Đài Liên Hoa đặt trên một cột đá đường kính 1,2m giữa hồ sen',
      'Hệ thống thanh gỗ "con sơn" đan cài tạo hình cánh hoa sen nâng đỡ mái chùa',
      'Không gian thanh tịnh liền kề cụm di tích Quảng trường Ba Đình',
    ],
    mustTryDishId: 'banh-cuon',
    mustTryDishName: 'Bánh Cuốn Thanh Trì',
    historyAndCulture: [
      'Chùa Một Cột (tên chữ là Diên Hựu Tự — nghĩa là "phúc lành dài lâu") được khởi công xây dựng vào năm 1049 dưới thời vua Lý Thái Tông.',
      'Theo sử sách, nhà vua nằm mơ thấy Phật Bà Quan Âm ngồi trên đài sen dắt tay mình lên tòa sen. Khi tỉnh giấc, vua cho dựng ngôi chùa mô phỏng một đóa sen vươn lên giữa ao vuông để cầu phúc cho muôn dân.',
    ],
    architecture3DNote:
      'Mô hình 3D cho phép xoay quanh trục cột đá trung tâm, quan sát rõ hệ giàn gỗ chống đỡ bên dưới sàn chùa và bốn góc mái đao cong vút.',
    travelTips: [
      'Nên kết hợp tham quan Lăng Chủ tịch Hồ Chí Minh, Bảo tàng Hồ Chí Minh và Chùa Một Cột trong cùng một buổi sáng.',
      'Mùa hè (tháng 5 – tháng 7), hoa sen dưới hồ Linh Chiểu nở rộ rất đẹp để chụp ảnh tư liệu.',
      'Giữ trật tự, đi nhẹ nói khẽ vì đây là không gian tâm linh tôn nghiêm.',
    ],
    openingHours: '07:00 – 18:00 hàng ngày',
    ticketInfo: 'Miễn phí đối với công dân Việt Nam & học sinh',
  },
  {
    id: 'hoang-thanh',
    filterKey: 'hoang-thanh',
    name: 'Hoàng Thành Thăng Long',
    shortLabel: 'Hoàng Thành',
    district: 'Quận Ba Đình',
    heritageRank: 'Di sản Văn hóa Thế giới UNESCO',
    era: 'Thế kỷ XI – XIX',
    illustrationKey: 'hoang-thanh',
    summary:
      'Quần thể di tích gắn liền với lịch sử kinh đô Thăng Long - Đông Kinh suốt 13 thế kỷ liên tục của các vương triều Việt Nam.',
    highlights: [
      'Đoan Môn — cổng chính dẫn vào Cấm thành với 5 vòm cửa cuốn bằng đá và gạch vồ',
      'Khu khảo cổ 18 Hoàng Diệu với nhiều tầng văn hóa chồng xếp qua các triều đại',
      'Cột cờ Hà Nội cao 33,4m và Điện Kính Thiên với bậc thềm rồng đá thế kỷ XV',
    ],
    mustTryDishId: 'cha-ca',
    mustTryDishName: 'Chả Cá Lã Vọng',
    historyAndCulture: [
      'Năm 1010, vua Lý Thái Tổ ban Chiếu dời đô từ Hoa Lư ra thành Đại La và đổi tên thành Thăng Long — mở ra kỷ nguyên phát triển rực rỡ của quốc gia Đại Việt.',
      'Hoàng Thành Thăng Long là trung tâm quyền lực chính trị liên tục qua các triều Lý, Trần, Lê sơ, Mạc, Lê Trung hưng và Nguyễn. Năm 2010, nhân dịp kỷ niệm 1000 năm Thăng Long - Hà Nội, khu trung tâm Hoàng Thành được UNESCO ghi danh là Di sản Thế giới.',
    ],
    architecture3DNote:
      'Mô hình 3D tái hiện cổng Đoan Môn uy nghi gồm tầng thành gạch cổ 5 cửa vòm và lầu vọng canh mái ngói lưu ly phía trên.',
    travelTips: [
      'Đừng bỏ qua phòng trưng bày cổ vật gốm sứ và đầu rồng đất nung thời Lý - Trần cực kỳ tinh xảo.',
      'Buổi tối cuối tuần thường có tour trải nghiệm "Giải mã Hoàng Thành Thăng Long" rất hấp dẫn cho học sinh.',
      'Đội mũ và mang nước vào mùa nắng vì khu di tích ngoài trời rất rộng lớn.',
    ],
    openingHours: '08:00 – 17:00 (Thứ Ba đến Chủ Nhật)',
    ticketInfo: '70.000đ / người lớn · 35.000đ / học sinh, sinh viên (Miễn phí dưới 15 tuổi)',
  },
  {
    id: 'ho-tay',
    filterKey: 'ho-tay',
    name: 'Hồ Tây & Chùa Trấn Quốc',
    shortLabel: 'Hồ Tây',
    district: 'Quận Tây Hồ',
    heritageRank: 'Ngôi chùa cổ nhất Thăng Long',
    era: 'Năm 541 — Tiền Lý',
    illustrationKey: 'ho-tay',
    summary:
      'Hồ nước tự nhiên lớn nhất Hà Nội với vẻ đẹp hoàng hôn lãng mạn và Chùa Trấn Quốc gần 1.500 năm tuổi soi bóng trên bán đảo.',
    highlights: [
      'Bảo tháp Lục độ đài sen 11 tầng màu gạch son cao 15m',
      'Cây Bồ Đề thiêng được chiết từ cây Bồ Đề nơi Đức Phật thành đạo tại Ấn Độ',
      'Đường Thanh Niên rợp bóng cây nằm giữa Hồ Tây và Hồ Trúc Bạch',
    ],
    mustTryDishId: 'ca-phe-trung',
    mustTryDishName: 'Cà Phê Trứng & Bánh Tôm Hồ Tây',
    historyAndCulture: [
      'Chùa Trấn Quốc được dựng từ năm 541 thời vua Lý Nam Đế với tên gọi ban đầu là Chùa Khai Quốc. Đây là trung tâm Phật giáo lớn của kinh thành Thăng Long qua các triều đại Lý và Trần.',
      'Hồ Tây rộng hơn 500 ha vốn là một khúc uốn cũ của sông Hồng. Con đường Cổ Ngư xưa (nay là đường Thanh Niên) là nơi lưu giữ nhiều dấu ấn thơ ca và ký ức thanh xuân của người Hà Nội.',
    ],
    architecture3DNote:
      'Mô hình 3D dựng lại Bảo tháp Lục độ đài sen nhiều tầng thu nhỏ dần lên đỉnh, đứng uy nghi trên bán đảo bao quanh bởi mặt nước Hồ Tây.',
    travelTips: [
      'Thời điểm đẹp nhất để ngắm Hồ Tây là khoảng 17:00 – 18:00 lúc hoàng hôn buông xuống mặt hồ.',
      'Có thể đạp xe quanh cung đường ven hồ hoặc ghé đường Thanh Niên thưởng thức bánh tôm giòn rụm.',
      'Khi vào lễ chùa Trấn Quốc, tránh mặc quần ngắn trên đầu gối hoặc áo sát nách.',
    ],
    openingHours: '07:30 – 18:00 (Mùng 1 & Rằm mở đến 20:00)',
    ticketInfo: 'Tham quan miễn phí',
  },
  {
    id: 'long-bien',
    filterKey: 'long-bien',
    name: 'Cầu Long Biên',
    shortLabel: 'Cầu Long Biên',
    district: 'Hoàn Kiếm – Long Biên',
    heritageRank: 'Chứng nhân lịch sử thế kỷ XX',
    era: 'Khánh thành năm 1902',
    illustrationKey: 'long-bien',
    summary:
      'Cây cầu thép đầu tiên bắc qua sông Hồng với dáng hình uốn lượn tựa con rồng sắt, ghi dấu bao thăng trầm lịch sử của Hà Nội.',
    highlights: [
      'Kết cấu giàn thép đinh tán hình mạng nhện dài gần 2.290m',
      'Tuyến đường sắt đơn ở giữa cùng hai làn xe thô sơ và lối đi bộ hóng gió sông Hồng',
      'Tầm nhìn bao quát bãi giữa sông Hồng xanh mướt nương ngô, vườn chuối',
    ],
    mustTryDishId: 'com-lang-vong',
    mustTryDishName: 'Cốm Làng Vòng & Trà Chanh',
    historyAndCulture: [
      'Cầu Long Biên được xây dựng từ năm 1898 đến năm 1902 bởi công ty Daydé & Pillé (Pháp). Khi hoàn thành, đây là một trong những cây cầu dài nhất châu Á thời bấy giờ.',
      'Trong hai cuộc kháng chiến, cầu là huyết mạch giao thông trọng yếu, chịu hàng trăm trận đánh bom nhưng vẫn hiên ngang đứng vững. Ngày nay, cầu trở thành biểu tượng ký ức đặc biệt của người dân Thủ đô.',
    ],
    architecture3DNote:
      'Mô hình 3D thể hiện nhịp cầu thép kiểu công-xôn đặc trưng nhấp nhô hình sóng tựa dáng rồng vắt qua những trụ đá vững chắc giữa dòng sông Hồng.',
    travelTips: [
      'Cầu Long Biên chỉ dành cho người đi bộ, xe đạp và xe máy (ô tô không được phép lên cầu).',
      'Đi bộ từ đầu cầu phía phố Trần Nhật Duật để ngắm bình minh hoặc tàu hỏa chạy qua lúc chiều tà.',
      'Lưu ý đi đúng phần đường dành cho người đi bộ, không đứng sát đường ray khi có chuông báo tàu.',
    ],
    openingHours: 'Mở cửa 24/24',
    ticketInfo: 'Miễn phí',
  },
];

export const DISHES: DishItem[] = [
  {
    id: 'pho-bo',
    name: 'Phở Bò Hà Nội',
    category: 'morning',
    categoryLabel: 'Bữa sáng tinh hoa',
    originArea: 'Phố Cổ — Hoàn Kiếm',
    priceRange: '45.000đ – 75.000đ / bát',
    imageUrl: '/src/assets/images/food_pho_bo_hanoi_1796203206899.jpg',
    shortDesc:
      'Nước dùng ninh xương bò trong vắt dậy hương thảo quả, hoa hồi, quế chi hòa quyện cùng bánh phở dẻo mềm và thịt bò tái chín thơm lừng.',
    flavorProfile:
      'Vị ngọt thanh tự nhiên từ xương ống ninh 10–12 tiếng, không béo ngậy, hương thơm dịu nhẹ của gừng nướng, hành khô, quế và hồi. Sợi phở trắng mịn, dai nhẹ, ăn kèm quẩy giòn và chút tương ớt chưng.',
    localSpots: [
      {
        name: 'Phở Bát Đàn (Phở Gia Truyền)',
        address: '49 Bát Đàn, Hoàn Kiếm',
        note: 'Nổi tiếng với nét văn hóa tự bưng bê xếp hàng từ sáng sớm.',
      },
      {
        name: 'Phở Thìn Bờ Hồ',
        address: '61 Đinh Tiên Hoàng, Hoàn Kiếm',
        note: 'Nước dùng trong thanh lịch, nằm ngay gần Hồ Gươm.',
      },
      {
        name: 'Phở Lý Quốc Sư',
        address: '10 Lý Quốc Sư, Hoàn Kiếm',
        note: 'Thịt bò thái bản to mềm ngọt, không gian sạch sẽ.',
      },
    ],
    simpleRecipe: {
      ingredients: [
        '1 kg xương ống bò, 400g thịt thăn bò hoặc nạm bò',
        '1 củ gừng, 2 củ hành tây, hoa hồi, thảo quả, thanh quế',
        '500g bánh phở tươi, hành lá, rau mùi, chanh, ớt',
      ],
      steps: [
        'Chần sơ xương bò qua nước sôi rồi rửa sạch để nước dùng được trong vắt.',
        'Nướng thơm gừng, hành tây cùng quế, hồi, thảo quả trên chảo khô cho dậy mùi.',
        'Hầm xương với lửa nhỏ trong 3–4 tiếng (nếu nấu nhanh tại nhà bằng nồi áp suất mất khoảng 45 phút), nêm muối và chút nước mắm ngon.',
        'Trụng bánh phở qua nước sôi, xếp thịt bò thái mỏng và hành lá lên trên rồi chan nước dùng thật sôi.',
      ],
    },
    howToEnjoy:
      'Người Hà Nội sành ăn thường nếm một thìa nước dùng nguyên bản trước, sau đó chỉ vắt nhẹ một lát chanh tươi và thêm 1–2 giọt dấm tỏi để giữ trọn hương vị thanh tao của nước hầm xương.',
    travelTip:
      'Nên ăn Phở vào buổi sáng sớm (6:30 – 8:30) khi nồi nước dùng đạt độ ngọt thanh chuẩn nhất và chưa quá đông khách.',
  },
  {
    id: 'bun-cha',
    name: 'Bún Chả Hà Nội',
    category: 'main',
    categoryLabel: 'Bữa trưa đặc trưng',
    originArea: 'Hàng Quạt — Hàng Mành',
    priceRange: '40.000đ – 65.000đ / suất',
    imageUrl: '/src/assets/images/food_bun_cha_hanoi_1796203206517.jpg',
    shortDesc:
      'Thịt ba chỉ và chả băm nướng than hoa xém cạnh thơm nức, thả trong bát nước chấm chua ngọt ấm nóng cùng đu đủ xanh giòn.',
    flavorProfile:
      'Sự cân bằng hoàn hảo giữa vị khói thơm lừng của thịt nướng than hoa, vị chua ngọt dịu của nước mắm pha dấm tỏi, giòn sần sật của su hào/đu đủ muối và sự thanh mát của rau sống kinh giới, tía tô.',
    localSpots: [
      {
        name: 'Bún Chả Hàng Quạt',
        address: 'Ngõ 74 Hàng Quạt, Hoàn Kiếm',
        note: 'Nằm trong con ngõ nhỏ cổ kính, chả nướng than hoa đậm đà.',
      },
      {
        name: 'Bún Chả Hương Liên',
        address: '24 Lê Văn Hưu, Hai Bà Trưng',
        note: 'Địa điểm nổi tiếng gắn với bữa tối lịch sử năm 2016.',
      },
      {
        name: 'Bún Chả Đắc Kim',
        address: '1 Hàng Mành, Hoàn Kiếm',
        note: 'Suất ăn đầy đặn, kèm nem cua bể giòn rụm.',
      },
    ],
    simpleRecipe: {
      ingredients: [
        '400g thịt ba chỉ + 300g thịt nạc vai xay',
        'Hành khô, tỏi băm, nước mắm, nước hàng (caramel), mật ong, hạt tiêu',
        'Bún tươi, đu đủ xanh thái lát mỏng, rau sống các loại',
      ],
      steps: [
        'Ướp thịt ba chỉ thái miếng và thịt xay (nặn viên dẹt) với hành tỏi băm, nước mắm, hạt tiêu và chút nước hàng trong 30 phút.',
        'Nướng thịt trên bếp than hoa (hoặc nồi chiên không dầu ở 190°C) đến khi xém vàng hai mặt.',
        'Pha nước chấm ấm theo tỉ lệ: 1 mắm : 1 đường : 1 dấm : 4 nước ấm, thả đu đủ xanh ngâm chua ngọt vào.',
        'Xếp bún lá và rau sống ra đĩa, cho chả nóng hổi vào bát nước chấm và thưởng thức ngay.',
      ],
    },
    howToEnjoy:
      'Gắp một đũa bún rối cùng rau kinh giới, tía tô nhúng ngập vào bát nước chấm ấm có miếng chả nướng và lát đu đủ giòn để cảm nhận đủ vị chua, cay, mặn, ngọt.',
    travelTip:
      'Bún chả là món ăn trưa kinh điển của người Hà Nội (từ 11:00 – 13:30). Nếu đi nhóm bạn học sinh, hãy gọi thêm 1–2 chiếc nem cua bể cắt đôi để chia sẻ.',
  },
  {
    id: 'cha-ca',
    name: 'Chả Cá Lã Vọng',
    category: 'main',
    categoryLabel: 'Mỹ vị Tràng An',
    originArea: 'Phố Chả Cá — Hoàn Kiếm',
    priceRange: '120.000đ – 180.000đ / suất',
    illustrationKey: 'cha-ca',
    shortDesc:
      'Cá lăng ướp nghệ riềng mẻ nướng vàng rồi đảo xèo xèo trên chảo mỡ cùng ngập tràn thì là, hành hoa và mắm tôm đánh sủi bọt.',
    flavorProfile:
      'Miếng cá lăng săn chắc ngọt thịt quyện hương nghệ vàng dịu, riềng thơm nồng, vị bùi béo của lạc rang và hương thơm đặc trưng không thể trộn lẫn của rau thì là xào chín tới.',
    localSpots: [
      {
        name: 'Chả Cá Lã Vọng gia truyền',
        address: '14 Phố Chả Cá, Hoàn Kiếm',
        note: 'Ngôi nhà cổ hơn 140 năm tuổi, nơi khai sinh tên phố Chả Cá.',
      },
      {
        name: 'Chả Cá Thăng Long',
        address: '6B Đường Thành, Hoàn Kiếm',
        note: 'Không gian rộng rãi, cá ít xương, phục vụ chu đáo.',
      },
    ],
    simpleRecipe: {
      ingredients: [
        '500g phi lê cá lăng (hoặc cá quả/cá basa chắc thịt)',
        'Nghệ tươi giã vắt nước, riềng xay, mẻ chua, mắm tôm',
        'Rất nhiều thì là, hành lá chẻ, lạc rang, bún tươi',
      ],
      steps: [
        'Cắt cá thành miếng vuông vừa ăn, ướp với nước cốt nghệ, riềng, mẻ và chút mắm tôm trong 1 tiếng.',
        'Áp chảo hoặc nướng sơ miếng cá cho săn lại và vàng đều các cạnh.',
        'Đun nóng chảo dầu nhỏ, cho cá vào đảo nhẹ cùng thật nhiều hành lá và rau thì là cắt khúc.',
        'Bày chảo nóng ra bàn, ăn kèm bún rối, lạc rang và bát mắm tôm vắt quất đánh bông.',
      ],
    },
    howToEnjoy:
      'Lấy một ít bún vào bát, gắp miếng cá vàng ươm nóng hổi cùng hành thì là vừa chín tới, rắc thêm lạc rang và rưới nửa thìa mắm tôm đánh sủi bọt với chút chanh ớt.',
    travelTip:
      'Nếu không ăn được mắm tôm, bạn có thể xin quán đổi sang nước mắm chua ngọt pha tỏi ớt vẫn rất ngon.',
  },
  {
    id: 'banh-cuon',
    name: 'Bánh Cuốn Thanh Trì',
    category: 'morning',
    categoryLabel: 'Món ngon thanh nhã',
    originArea: 'Làng Thanh Trì — Hoàng Mai',
    priceRange: '30.000đ – 50.000đ / đĩa',
    illustrationKey: 'banh-cuon',
    shortDesc:
      'Lá bánh tráng mỏng như tờ giấy lụa, mềm mượt thoảng mùi hành phi giòn vàng ăn kèm chả quế thơm nức và nước chấm tinh dầu cà cuống.',
    flavorProfile:
      'Nhẹ nhàng, thanh mát mà tinh tế: bánh gạo tẻ dẻo mịn không nhân (hoặc nhân thịt mộc nhĩ), hòa với mỡ hành phi thơm giòn và nước chấm ngọt dịu.',
    localSpots: [
      {
        name: 'Bánh Cuốn Bà Hoành',
        address: '66 Tô Hiến Thành, Hai Bà Trưng',
        note: 'Giữ chuẩn phong cách bánh cuốn Thanh Trì tráng mỏng truyền thống.',
      },
      {
        name: 'Bánh Cuốn Gia An',
        address: '25 Thái Phiên, Hai Bà Trưng',
        note: 'Bánh tráng bằng gạo nguyên chất, ăn kèm chả lụa và chả quế.',
      },
    ],
    simpleRecipe: {
      ingredients: [
        '200g bột gạo tẻ + 30g bột năng hòa với 550ml nước lọc',
        'Hành tím thái lát phi vàng giòn',
        'Chả quế hoặc chả lụa, rau mùi, nước mắm pha chua ngọt',
      ],
      steps: [
        'Pha bột nghỉ 30 phút rồi phết một lớp thật mỏng lên chảo chống dính đậy vung khoảng 20 giây cho bánh chín trong.',
        'Úp bánh ra mâm đã thoa chút dầu hành, rắc hành phi lên mặt bánh (hoặc cuốn cùng nhân thịt băm mộc nhĩ).',
        'Pha nước chấm loãng vị thanh nhẹ gồm nước mắm ngon, đường, dấm và vài lát ớt.',
        'Cắt chả quế thành miếng vừa ăn và thưởng thức khi bánh còn ấm mềm.',
      ],
    },
    howToEnjoy:
      'Gỡ từng lá bánh mỏng mềm, chấm ngập vào bát nước mắm ấm kèm một lát chả quế và chút rau mùi tươi để cảm nhận sự thanh thoát của ẩm thực Tràng An.',
    travelTip:
      'Bánh cuốn Thanh Trì nguội vẫn giữ được độ dẻo mịn, rất thích hợp cho bữa sáng nhẹ trước khi tham quan Văn Miếu hay Chùa Một Cột.',
  },
  {
    id: 'com-lang-vong',
    name: 'Cốm Làng Vòng',
    category: 'snack',
    categoryLabel: 'Thức quà mùa thu',
    originArea: 'Làng Vòng — Cầu Giấy',
    priceRange: '50.000đ – 80.000đ / gói 200g',
    illustrationKey: 'com-lang-vong',
    shortDesc:
      'Những hạt lúa nếp cái hoa vàng non được rang giã công phu, gói trong lá sen thơm ngát, giữ trọn hương đồng gió nội của mùa thu Hà Nội.',
    flavorProfile:
      'Hạt cốm dẻo quánh, mềm ngọt thanh sữa lúa non, thoang thoảng mùi thơm thanh khiết của lá sen tươi và rơm nếp mới.',
    localSpots: [
      {
        name: 'Cốm Làng Vòng Bà Cận',
        address: 'Ngõ 63 Xuân Thủy, Cầu Giấy',
        note: 'Nghề làm cốm gia truyền giữ màu xanh ngọc tự nhiên không phẩm màu.',
      },
      {
        name: 'Cốm Nguyên Ninh (Bánh Cốm)',
        address: '11 Hàng Than, Ba Đình',
        note: 'Địa chỉ làm bánh cốm nhân đậu xanh dừa trứ danh từ năm 1865.',
      },
    ],
    simpleRecipe: {
      ingredients: [
        '200g cốm tươi dẻo (hoặc cốm khô vẩy chút nước ấm)',
        '100g đậu xanh đãi vỏ hấp chín nghiền mịn',
        'Đường cát trắng, nước hoa bưởi, dừa nạo sợi (nếu làm xôi cốm)',
      ],
      steps: [
        'Để thưởng thức nguyên bản: chỉ cần mở gói lá sen, nhón từng nhúm nhỏ ăn trực tiếp.',
        'Nếu làm Xôi Cốm: trộn cốm tươi với chút dầu ăn và đường cho hạt tơi mềm.',
        'Đảo đậu xanh nghiền mịn với đường trên lửa nhỏ cho dẻo rồi trộn đều cùng cốm và dừa nạo.',
        'Hấp cách thủy nhẹ trong 2 phút và rưới thêm 1 thìa nước hoa bưởi thơm dịu.',
      ],
    },
    howToEnjoy:
      'Không ăn vội vàng bằng thìa! Hãy nhón từng chút cốm bằng đầu ngón tay, nhai chậm để cảm nhận vị ngọt sữa lúa non thấm dần, thưởng thức cùng chuối tiêu chín trứng cuốc hoặc chén trà sen.',
    travelTip:
      'Mùa cốm ngon nhất rơi vào thu (tháng 8 – tháng 10 âm lịch). Khi mua làm quà, chọn hạt cốm có màu xanh vàng nhạt tự nhiên thay vì xanh đậm gắt.',
  },
  {
    id: 'ca-phe-trung',
    name: 'Cà Phê Trứng Giảng',
    category: 'snack',
    categoryLabel: 'Đồ uống sáng tạo',
    originArea: 'Phố Nguyễn Hữu Huân — Hoàn Kiếm',
    priceRange: '35.000đ – 50.000đ / tách',
    illustrationKey: 'ca-phe-trung',
    shortDesc:
      'Lớp kem lòng đỏ trứng gà đánh bông mịn vàng óng như bánh flan phủ trên nền cà phê phin đậm đà, ra đời từ năm 1946.',
    flavorProfile:
      'Ngọt béo mịn màng không hề tanh của kem trứng kết hợp với vị đắng sâu lắng của cà phê Robusta pha phin, giữ ấm trong bát nước nóng nhỏ.',
    localSpots: [
      {
        name: 'Cà Phê Giảng (Quán gốc)',
        address: 'Ngõ 39 Nguyễn Hữu Huân, Hoàn Kiếm',
        note: 'Nơi cụ Nguyễn Văn Giảng sáng tạo nên món cà phê trứng trứ danh năm 1946.',
      },
      {
        name: 'Cà Phê Đinh',
        address: 'Tầng 2, số 13 Đinh Tiên Hoàng, Hoàn Kiếm',
        note: 'Ban công cổ nhìn thẳng ra Hồ Hoàn Kiếm thơ mộng.',
      },
    ],
    simpleRecipe: {
      ingredients: [
        '2 lòng đỏ trứng gà tươi',
        '2 thìa cà phê sữa đặc + 1 thìa đường hoặc mật ong',
        '40ml cà phê đen pha phin thật nóng',
      ],
      steps: [
        'Cho lòng đỏ trứng, sữa đặc và vài giọt mật ong vào bát sạch.',
        'Dùng máy đánh trứng đánh ở tốc độ cao trong 4–5 phút đến khi hỗn hợp chuyển màu vàng kem nhạt, bông mịn và không còn mùi tanh.',
        'Rót cà phê phin đang nóng hổi vào cốc nhỏ.',
        'Nhẹ nhàng múc lớp kem trứng bông xốp phủ lên trên, rắc thêm chút bột cacao và đặt cốc vào bát nước ấm.',
      ],
    },
    howToEnjoy:
      'Dùng thìa nhỏ nghiêng nhẹ để múc cả lớp kem trứng béo ngậy bên trên lẫn phần cà phê đắng bên dưới trong cùng một ngụm — không nên khuấy tan hoàn toàn ngay từ đầu.',
    travelTip:
      'Với các bạn học sinh không uống được cà phê đắng, Cà Phê Giảng còn có món "Ca cao trứng" hoặc "Matcha trứng" cực kỳ thơm ngon và dễ uống.',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    topic: 'Biểu tượng Thủ đô',
    question:
      'Công trình kiến trúc nào trong khu di tích Văn Miếu - Quốc Tử Giám được chọn làm biểu tượng chính thức của Thủ đô Hà Nội?',
    options: [
      'Tháp Rùa trên Hồ Hoàn Kiếm',
      'Khuê Văn Các',
      'Chùa Một Cột',
      'Cổng Đoan Môn',
    ],
    correctIndex: 1,
    explanation:
      'Khuê Văn Các (Gác vẻ đẹp của sao Khuê) được xây dựng năm 1805 dưới triều Nguyễn trong Văn Miếu - Quốc Tử Giám là biểu tượng chính thức của Hà Nội.',
  },
  {
    id: 2,
    topic: 'Lịch sử ngàn năm',
    question:
      'Vua Lý Thái Tổ đã ban "Chiếu dời đô" từ Hoa Lư về thành Đại La và đặt tên kinh đô mới là Thăng Long vào năm nào?',
    options: ['Năm 938', 'Năm 1010', 'Năm 1070', 'Năm 1428'],
    correctIndex: 1,
    explanation:
      'Mùa thu năm Canh Tuất 1010, vua Lý Thái Tổ dời đô về thành Đại La, thấy rồng vàng bay lên nên đặt tên là Thăng Long (Rồng bay lên).',
  },
  {
    id: 3,
    topic: 'Ẩm thực trứ danh',
    question:
      'Loại rau thơm nào được mệnh danh là "linh hồn" không thể thiếu trên chảo Chả Cá Lã Vọng khi đảo cùng cá lăng?',
    options: [
      'Rau húng quế và ngò gai',
      'Rau thì là và hành hoa',
      'Rau diếp cá và tía tô',
      'Rau muống chẻ và giá đỗ',
    ],
    correctIndex: 1,
    explanation:
      'Rau thì là và hành hoa thái khúc đảo ngập trong chảo mỡ nóng cùng cá lăng ướp nghệ riềng tạo nên mùi thơm đặc trưng của Chả Cá Lã Vọng.',
  },
  {
    id: 4,
    topic: 'Kiến trúc cổ',
    question:
      'Ngôi chùa nào ở Hà Nội có kiến trúc mô phỏng một đóa hoa sen vươn lên từ mặt hồ trên một cột đá duy nhất?',
    options: [
      'Chùa Trấn Quốc',
      'Chùa Quán Sứ',
      'Chùa Một Cột (Diên Hựu Tự)',
      'Đền Ngọc Sơn',
    ],
    correctIndex: 2,
    explanation:
      'Chùa Một Cột được xây dựng năm 1049 thời Lý Thái Tông với đài Liên Hoa vuông vắn đặt trên một trụ đá giữa hồ Linh Chiểu.',
  },
  {
    id: 5,
    topic: 'Thức quà Tràng An',
    question:
      'Món Cà phê trứng nổi tiếng của Hà Nội được cụ Nguyễn Văn Giảng sáng tạo ra vào năm nào?',
    options: ['Năm 1912', 'Năm 1946', 'Năm 1975', 'Năm 1990'],
    correctIndex: 1,
    explanation:
      'Năm 1946, khi làm việc tại khách sạn Sofitel Legend Metropole, cụ Nguyễn Văn Giảng đã dùng lòng đỏ trứng gà đánh bông thay thế sữa tươi đang khan hiếm để tạo ra món Cà phê trứng.',
  },
];
