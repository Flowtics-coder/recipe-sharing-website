require('dotenv').config();
const mongoose = require('mongoose');
const Recipe = require('./models/Recipe');
const User = require('./models/User');
const Comment = require('./models/Comment');
const Collection = require('./models/Collection');

const realRecipes = [
  {
    title: 'Phở bò tái chín Hà Nội',
    description:
      'Nước dùng trong ngọt thanh ninh từ xương ống bò, dậy mùi quế hồi thảo quả, ăn kèm thịt bò tái mềm và hành chẻ.',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Pho-Beef-Noodle-Soup-2008.jpg?width=800',
    cookingTime: 90,
    category: 'Món chính',
    ingredients: [
      '1kg xương ống bò',
      '500g thịt bò (thăn làm tái, nạm làm chín)',
      '500g bánh phở tươi',
      '1 củ hành tây, 1 nhánh gừng tươi',
      '1 thanh quế, 3 cánh hoa hồi, 2 quả thảo quả',
      'Hành lá, rau mùi, chanh, ớt, nước mắm, muối, đường phèn',
    ],
    steps: [
      'Rửa sạch xương ống bò với muối và gừng, chần qua nước sôi 5 phút rồi rửa lại cho hết mùi hôi.',
      'Nướng hành tây và gừng cho cháy xém vỏ, cạo sạch. Rang thơm quế, hồi, thảo quả rồi cho vào túi lọc.',
      'Cho xương, thịt nạm và túi gia vị vào nồi hầm lửa nhỏ khoảng 60 phút, thường xuyên vớt bọt. Thịt nạm chín thì vớt ra ngâm nước lạnh cho khỏi thâm.',
      'Nêm nước dùng với muối, đường phèn và chút nước mắm ngon cho vừa vị.',
      'Thái mỏng thịt bò tái và thịt chín. Chần bánh phở qua nước sôi, xếp thịt và hành lá lên trên rồi chan nước dùng sôi già.',
    ],
  },
  {
    title: 'Bún chả quạt Hà Nội',
    description:
      'Thịt ba chỉ và chả viên nướng thơm lừng mùi hành tỏi mật ong, ăn cùng nước mắm chua ngọt dưa góp đu đủ cà rốt.',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Bun-cha-hanoi.jpg?width=800',
    cookingTime: 45,
    category: 'Món chính',
    ingredients: [
      '400g thịt ba chỉ thái miếng vừa ăn',
      '300g thịt nạc vai xay làm chả viên',
      '500g bún tươi, rau sống ăn kèm',
      '1/2 quả đu đủ xanh, 1 củ cà rốt',
      'Hành tím băm, tỏi băm, nước mắm, đường, dầu hào, nước hàng, giấm gạo',
    ],
    steps: [
      'Ướp riêng thịt ba chỉ và thịt xay với nước mắm, dầu hào, hành tỏi băm, tiêu, đường và nước hàng trong 30 phút.',
      'Nặn thịt xay thành từng viên dẹt vừa ăn. Xếp cả hai loại thịt lên vỉ nướng than hoa hoặc nồi chiên không dầu ở 190 độ C khoảng 15–20 phút, lật đều 2 mặt cho xém cạnh.',
      'Đu đủ và cà rốt gọt vỏ, tỉa lát mỏng, bóp muối rồi rửa sạch, trộn cùng giấm đường và tỏi ớt làm dưa góp.',
      'Pha nước chấm theo tỉ lệ 1 nước mắm : 1 đường : 1 giấm : 4 nước ấm, khuấy tan rồi thêm tỏi ớt băm.',
      'Cho chả nướng và dưa góp vào bát nước chấm ấm, dọn kèm bún tươi và rau sống.',
    ],
  },
  {
    title: 'Cơm tấm sườn bì chả',
    description:
      'Sườn cốt lết ướp sữa đặc và sả thơm mềm không bị khô, ăn kèm mỡ hành béo ngậy và nước mắm kẹo đậm đà.',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Com-Tam-2008.jpg?width=800',
    cookingTime: 50,
    category: 'Món chính',
    ingredients: [
      '4 miếng sườn cốt lết',
      '2 bát gạo tấm',
      '3 nhánh sả băm, 1 thìa sữa đặc, 2 thìa mật ong',
      'Nước tương, dầu hào, nước mắm, tỏi băm',
      'Hành lá thái nhỏ, dầu ăn, dưa leo, cà chua',
    ],
    steps: [
      'Rửa sạch sườn, dùng sống dao dần nhẹ cho mềm và khứa vài đường ở viền mỡ để khi nướng không bị cong.',
      'Trộn sốt ướp gồm sả băm, tỏi băm, nước tương, dầu hào, mật ong, sữa đặc và chút dầu ăn. Ướp sườn ít nhất 1 giờ.',
      'Vo sạch gạo tấm và nấu chín tơi hạt.',
      'Nướng sườn ở 180 độ C trong 18–20 phút, phết thêm nước sốt giữa chừng để sườn bóng đẹp và mềm ẩm.',
      'Đun nóng dầu ăn rồi đổ vào bát hành lá có xíu muối làm mỡ hành. Xếp cơm, sườn, dưa leo, cà chua ra đĩa và rưới mỡ hành.',
    ],
  },
  {
    title: 'Canh chua cá lóc Nam Bộ',
    description:
      'Vị chua dịu của me chín hòa quyện cùng vị ngọt tươi của cá lóc, dọc mùng giòn và hương thơm rau ngổ đặc trưng.',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Canhchua2.jpg?width=800',
    cookingTime: 35,
    category: 'Món chính',
    ingredients: [
      '600g cá lóc cắt khúc',
      '1/4 quả dứa (thơm), 2 quả cà chua, 5 quả đậu bắp',
      '100g giá đỗ, 2 nhánh dọc mùng (bạc hà)',
      '50g me chín vắt lấy nước cốt',
      'Rau ngổ (ngò om), ngò gai, ớt, tỏi phi, nước mắm, đường',
    ],
    steps: [
      'Làm sạch cá lóc bằng muối và chanh cho hết nhớt, ướp nhẹ với chút nước mắm và tiêu.',
      'Tước vỏ dọc mùng, thái vát rồi bóp muối rửa sạch. Cắt miếng cà chua, dứa và đậu bắp.',
      'Phi thơm tỏi, cho nửa phần cà chua và dứa vào xào sơ rồi đổ 1,2 lít nước vào đun sôi cùng nước cốt me.',
      'Nước sôi thì thả cá lóc vào nấu chín khoảng 10 phút, vớt bọt và nêm nước mắm, đường, muối cho hài hòa vị chua ngọt.',
      'Cho đậu bắp, dọc mùng, phần cà chua còn lại và giá đỗ vào nấu thêm 2 phút rồi tắt bếp, rắc rau ngổ, ngò gai và tỏi phi.',
    ],
  },
  {
    title: 'Trứng chiên nước mắm tỏi ớt',
    description:
      'Món mặn đưa cơm hoàn thành trong 10 phút với viền trứng giòn rụm thấm đẫm sốt mắm tỏi ớt kẹo thơm.',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Pan-fried_egg.jpg?width=800',
    cookingTime: 10,
    category: 'Món phụ',
    ingredients: [
      '4 quả trứng gà',
      '2 thìa canh nước mắm ngon',
      '1 thìa canh đường, 2 thìa canh nước lọc',
      'Tỏi băm, ớt băm, hành lá thái nhỏ, tiêu xay',
    ],
    steps: [
      'Pha sẵn nước sốt gồm nước mắm, đường, nước lọc và tỏi ớt băm, khuấy tan.',
      'Đun nóng dầu ăn, chiên trứng ốp la hoặc đánh tan chiên vàng giòn hai mặt rồi để lửa nhỏ.',
      'Rưới đều phần nước sốt vào chảo trứng, rim khoảng 2 phút cho sốt sánh kẹo bám đều quanh trứng.',
      'Rắc hành lá và tiêu xay lên trên, tắt bếp và ăn nóng cùng cơm trắng.',
    ],
  },
  {
    title: 'Đậu phụ sốt cà chua chay',
    description:
      'Đậu phụ chiên vàng giòn bên ngoài, mềm béo bên trong, rim thấm sốt cà chua đậm đà chuẩn cơm nhà.',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Dau_sot_ca,_tofu_stuffed_with_pork,_in_tomato_sauce.jpg?width=800',
    cookingTime: 20,
    category: 'Món chay',
    ingredients: [
      '3 bìa đậu phụ trắng',
      '3 quả cà chua chín đỏ',
      '1 nhánh hành boa-rô thái nhỏ',
      '2 thìa nước tương, 1 thìa hạt nêm chay, 1/2 thìa đường',
      'Rau mùi, tiêu xay',
    ],
    steps: [
      'Cắt đậu phụ thành miếng vuông vừa ăn, chiên vàng đều các mặt rồi vớt ra giấy thấm dầu.',
      'Phi thơm hành boa-rô, cho cà chua thái hạt lựu vào xào nhừ cùng nửa bát con nước lọc.',
      'Nêm nước tương, hạt nêm chay và đường vào sốt cà chua cho vừa miệng.',
      'Thả đậu phụ chiên vào đảo nhẹ tay, rim lửa nhỏ 5 phút cho thấm đều rồi rắc rau mùi và tiêu.',
    ],
  },
  {
    title: 'Bánh flan caramen mịn màng',
    description:
      'Bánh flan béo ngậy vị trứng sữa, không bị rỗ mặt, kết hợp lớp caramen đắng nhẹ thơm lừng.',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Italian_Creme_Caramel.JPG?width=800',
    cookingTime: 40,
    category: 'Tráng miệng',
    ingredients: [
      '4 quả trứng gà',
      '400ml sữa tươi không đường',
      '100g sữa đặc có đường',
      '80g đường trắng (làm caramen), nửa quả chanh',
      '1 ống vani',
    ],
    steps: [
      'Đun 80g đường với 2 thìa nước đến khi chuyển màu cánh gián, vắt vài giọt chanh rồi tráng đều xuống đáy các khuôn bánh.',
      'Đun ấm sữa tươi và sữa đặc (khoảng 60 độ C, không đun sôi).',
      'Đánh nhẹ trứng gà theo một chiều cho tan đều (không đánh nổi bọt), đổ từ từ hỗn hợp sữa ấm và vani vào khuấy nhẹ rồi lọc qua rây 2 lần.',
      'Rót hỗn hợp vào khuôn, đậy nắp hoặc bọc giấy bạc. Hấp cách thủy lửa thật nhỏ khoảng 25–30 phút đến khi xiên tăm thấy khô ráo.',
      'Để nguội hoàn toàn rồi cho vào ngăn mát tủ lạnh ít nhất 3 tiếng trước khi thưởng thức.',
    ],
  },
  {
    title: 'Trà đào cam sả mát lạnh',
    description:
      'Thức uống giải nhiệt kết hợp vị trà thanh dịu, hương sả thơm nồng và vị chua ngọt tươi mát từ cam đào.',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Peach_iced_tea.jpg?width=800',
    cookingTime: 15,
    category: 'Đồ uống',
    ingredients: [
      '2 gói trà túi lọc hương đào',
      '3 nhánh sả tươi đập dập cắt khúc',
      '1 quả cam vàng tươi',
      '4 miếng đào ngâm và 40ml nước đường đào ngâm',
      'Đá viên',
    ],
    steps: [
      'Đun sôi 350ml nước cùng sả đập dập khoảng 5 phút để tinh dầu sả tiết ra, sau đó tắt bếp.',
      'Thả 2 gói trà đào vào ủ trong nước sả nóng 5 phút rồi vớt bỏ bã trà và sả.',
      'Vắt lấy nước cốt nửa quả cam, nửa quả còn lại thái lát mỏng để trang trí.',
      'Pha nước trà sả đã nguội với nước đào ngâm và nước cam tươi, khuấy đều rồi rót ra ly đầy đá cùng miếng đào và lát cam.',
    ],
  },
];

async function runSeed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const author = (await User.findOne({ role: 'admin' })) || (await User.findOne());
    if (!author) {
      console.log('Chưa có tài khoản nào trong collection users. Hãy đăng ký ít nhất 1 user trước!');
      process.exit(1);
    }

    if (process.argv.includes('--reset')) {
      await Recipe.deleteMany({});
      await Comment.deleteMany({});
      await Collection.updateMany({}, { $set: { recipes: [] } });
      console.log('Đã dọn sạch toàn bộ công thức test cũ.');
    }

    const docs = realRecipes.map((item) => ({
      ...item,
      author: author._id,
    }));

    await Recipe.insertMany(docs);
    console.log(`Đã thêm thành công ${docs.length} công thức có ảnh cho tác giả: ${author.name}`);
    process.exit(0);
  } catch (err) {
    console.error('Lỗi seedRecipes:', err.message);
    process.exit(1);
  }
}

runSeed();