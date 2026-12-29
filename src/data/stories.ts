export interface StoryChoiceOption {
  label: string;
  to: number; // paragraph index to jump to
}

export interface StoryChoice {
  prompt: string;
  options: StoryChoiceOption[];
}

export interface StoryParagraph {
  t: string; // English
  t_vi?: string; // Vietnamese
  branch?: 'a' | 'b';
}

export interface Story {
  id: string;
  title: {
  en: string;
  vi: string;
};

author: {
  en: string;
  vi: string;
};
  category: string;
  moods: string[];
  minutes: number;
  cover_hue: number;
  content: StoryParagraph[];
  audio_url: string;
  choices: StoryChoice[] | null;
  is_premium: boolean;
  likes: number;
  plays: number;
  admin_status: 'published' | 'pending' | 'flagged';
}

export const stories: Story[] = [
  {
    id: 'the-lighthouse-keeper',
    title: {
  en: "The Lighthouse Keeper's Last Letter",
  vi: "Bức Thư Cuối Cùng Của Người Gác Hải Đăng"
},
   author: {
  en: "Mara Ellison",
  vi: "Mara Ellison",
},
    category: 'Mystery',
    moods: ['relaxed', 'sad'],
    minutes: 9,
    cover_hue: 210,
    content: [
  {
    t: 'The wind arrived first, the way it always did, sliding over the water like a hand smoothing a bedsheet.',
    t_vi: 'Cơn gió đến trước, như nó vẫn luôn vậy, lướt trên mặt nước như một bàn tay vuốt phẳng tấm ga trải giường.'
  },
  {
    t: 'Elara stood at the top of the lighthouse with the last letter unopened in her pocket, and she watched the horizon behave itself.',
    t_vi: 'Elara đứng trên đỉnh ngọn hải đăng, lá thư cuối cùng vẫn còn nguyên trong túi áo và lặng nhìn đường chân trời bình yên trải rộng trước mắt.'
  },
  {
    t: 'Forty years her father had kept this light.',
    t_vi: 'Cha cô đã canh giữ ngọn hải đăng này suốt bốn mươi năm.'
  },
  {
    t: 'Forty years of oil and brass and glass, of climbing the same spiral stairs until his footsteps wore a soft groove in the stone.',
    t_vi: 'Bốn mươi năm với dầu đèn, đồng thau và những ô kính, bốn mươi năm bước lên cùng một cầu thang xoắn đến mức dấu chân ông mòn thành một rãnh nhỏ trên nền đá.'
  },
  {
    t: 'She had come to sell the lighthouse.',
    t_vi: 'Cô trở về để bán ngọn hải đăng.'
  },
  {
    t: 'That was the plan.',
    t_vi: 'Đó vốn là kế hoạch.'
  },
  {
    t: 'She had even brought the paperwork, folded neat and businesslike, right next to the letter she could not bring herself to read.',
    t_vi: 'Cô còn mang theo đầy đủ giấy tờ, được gấp gọn gàng như cho một cuộc giao dịch, đặt ngay cạnh lá thư mà cô mãi vẫn chưa đủ can đảm để mở.'
  },
  {
    t: "The keeper's log lay open on the desk below.",
    t_vi: 'Cuốn nhật ký của người gác hải đăng vẫn mở trên chiếc bàn phía dưới.'
  },
  {
    t: 'The final entry was three words long: Keep it burning.',
    t_vi: 'Dòng cuối cùng chỉ có ba chữ: Hãy giữ ngọn đèn luôn sáng.'
  },
  {
    t: 'Below that, in fresher ink, a second line had been added sometime after his handwriting had begun to fail: For Elara, when she is ready.',
    t_vi: 'Ngay bên dưới, bằng nét mực mới hơn, có thêm một dòng được viết khi nét chữ của ông đã bắt đầu run: Dành cho Elara, khi con sẵn sàng.'
  },
  {
    t: 'She was not ready.',
    t_vi: 'Nhưng cô vẫn chưa sẵn sàng.'
  },
  {
    t: 'She climbed down the stairs anyway, one hand on the cold rail, counting the steps the way he had taught her when she was small enough to ride them on his shoulders.',
    t_vi: 'Dẫu vậy, Elara vẫn bước xuống cầu thang, một tay đặt lên lan can lạnh buốt, vừa đi vừa đếm từng bậc như cách cha từng dạy khi cô còn đủ nhỏ để ngồi trên vai ông.'
  },
  {
    t: 'One hundred and eight.',
    t_vi: 'Một trăm lẻ tám bậc.'
  },
  {
    t: 'He had counted them out loud every single time, and she had believed, briefly and completely, that the number would never change.',
    t_vi: 'Lần nào ông cũng đếm thành tiếng, và đã có lúc cô tin, một cách trọn vẹn như chỉ trẻ con mới có thể tin, rằng con số ấy sẽ chẳng bao giờ thay đổi.'
  },
  {
    t: 'The letter, when she finally opened it at the little kitchen table, was not about the lighthouse at all.',
    t_vi: 'Khi cuối cùng cũng mở lá thư trên chiếc bàn nhỏ trong căn bếp, cô nhận ra nó chẳng hề nói về ngọn hải đăng.'
  },
  {
    t: 'It was about a summer afternoon, a dropped ice cream cone, and the exact shade of blue the sky had been.',
    t_vi: 'Nó kể về một buổi chiều mùa hè, một cây kem vô tình rơi xuống đất và sắc xanh chính xác của bầu trời ngày hôm ấy.'
  },
  {
    t: 'You cried, he wrote, and I told you the sea would bring you another one.',
    t_vi: '“Con đã khóc,” ông viết, “và cha bảo rằng biển sẽ mang đến cho con một cây kem khác.”'
  },
  {
    t: 'I have thought about that promise every day since.',
    t_vi: '“Kể từ ngày đó, ngày nào cha cũng nghĩ về lời hứa ấy.”'
  },
  {
    t: 'I do not know where the sea keeps its spare ice creams.',
    t_vi: '“Cha không biết biển cất những cây kem dự phòng ở đâu.”'
  },
  {
    t: 'But I know it keeps its promises, and I know it gave me you.',
    t_vi: '“Nhưng cha biết biển luôn giữ lời hứa, và cha biết chính biển đã mang con đến với cha.”'
  },
  {
    t: 'Elara laughed, and then she cried, and then she did the thing she had sailed all this way to avoid:',
    t_vi: 'Elara bật cười, rồi cô bật khóc, và cuối cùng cô làm chính điều mà mình đã vượt cả một hành trình dài trên biển để trốn tránh.'
  },
  {
    t: 'She walked the gallery, hour after hour, as the sun went down and the great lamp threw its long arm across the water.',
    t_vi: 'Cô bước dọc ban công của ngọn hải đăng hết giờ này đến giờ khác, trong khi mặt trời dần lặn xuống và ngọn đèn khổng lồ quét những vệt sáng dài lên mặt biển.'
  },
  {
    t: 'The paperwork is still in her pocket, weeks later.',
    t_vi: 'Nhiều tuần sau, tập giấy tờ vẫn còn nằm trong túi áo cô.'
  },
  {
    t: 'It has been rained on and slept on and folded the wrong way.',
    t_vi: 'Chúng đã thấm mưa, bị cô gối đầu khi ngủ và bị gấp sai nếp không biết bao nhiêu lần.'
  },
  {
    t: 'Some mornings she thinks she will mail it.',
    t_vi: 'Có vài buổi sáng cô nghĩ mình sẽ gửi chúng đi.'
  },
  {
    t: 'Most mornings she fills the oil, winds the clock, and writes three words in the log in a handwriting that looks, more and more, like his.',
    t_vi: 'Nhưng hầu hết các buổi sáng, cô lại châm thêm dầu, lên dây chiếc đồng hồ và viết ba chữ vào cuốn nhật ký bằng nét chữ ngày càng giống hệt cha mình.'
  },
  {
    t: 'Keep it burning.',
    t_vi: 'Hãy giữ ngọn đèn luôn sáng.',
    branch: 'a'
  },
  {
    t: 'Keep it burning — the words sit differently now.',
    t_vi: 'Giờ đây, ba chữ "Hãy giữ ngọn đèn luôn sáng" đã mang một ý nghĩa khác.',
    branch: 'b'
  },
  {
    t: 'They are not an instruction.',
    t_vi: 'Chúng không còn là một lời dặn dò nữa.'
  },
  {
    t: 'They are an inheritance.',
    t_vi: 'Mà là một di sản được trao lại.'
  },
],
    audio_url: 'https://archive.org/download/amb_ambercollection/Oxygen_ICS_dyspepsia.mp3',
    choices: null,
    is_premium: false,
    likes: 3421,
    plays: 18204,
    admin_status: 'published',
  },
  {
    id: 'midnight-at-the-hospital',
    title: {
      en: "Midnight at the Children's Ward",
      vi: "Nửa đêm tại Khoa Nhi"
    },
    author: {
      en: "Dr. Noor Haddad",
      vi: "Bs. Noor Haddad"
    },
    category: 'Slice of Life',
    moods: ['sad', 'sleepy'],
    minutes: 12,
    cover_hue: 260,
    content: [
  {
    t: 'The hospital at midnight is a different country.',
    t_vi: 'Bệnh viện lúc nửa đêm giống như một thế giới hoàn toàn khác.'
  },
  {
    t: 'The lights are lowered to a blue so soft it feels apologetic, and the corridors, so loud with small feet by day, fill up instead with the hum of machines keeping their patient promises.',
    t_vi: 'Ánh đèn được hạ xuống thành một màu xanh dịu đến mức như đang khẽ xin lỗi, còn những hành lang vốn rộn ràng tiếng chân trẻ nhỏ ban ngày giờ chỉ còn tiếng máy móc đều đặn thực hiện những lời hứa âm thầm của mình.'
  },
  {
    t: 'Sister Amal made her rounds with her shoes off, because the children had told her once that grown-ups in socks look less like grown-ups and more like people.',
    t_vi: 'Y tá Amal đi kiểm tra các phòng bệnh mà không mang giày, vì lũ trẻ từng nói với cô rằng người lớn đi tất trông bớt giống người lớn hơn và giống những con người bình thường hơn.'
  },
  {
    t: 'It was, she had decided, the most important medical discovery of her career.',
    t_vi: 'Cô quyết định rằng đó là phát hiện y học quan trọng nhất trong cả sự nghiệp của mình.'
  },
  {
    t: 'In room four, Yusuf was awake, of course.',
    t_vi: 'Ở phòng số bốn, Yusuf vẫn còn thức, như mọi khi.'
  },
  {
    t: 'Yusuf was always awake, spinning stories about the nocturnal lives of hospital equipment.',
    t_vi: 'Cậu bé luôn thức để kể những câu chuyện về cuộc sống bí mật của các thiết bị trong bệnh viện mỗi khi màn đêm buông xuống.'
  },
  {
    t: 'The IV stand, he informed her, dreamed of being a maypole.',
    t_vi: 'Theo Yusuf, chiếc giá treo truyền dịch luôn mơ ước được trở thành một cây cột múa maypole.'
  },
  {
    t: 'The heart monitor played songs for the machines in other rooms, so they would not be lonely.',
    t_vi: 'Còn chiếc máy theo dõi nhịp tim thì hát cho những cỗ máy ở các phòng khác nghe để chúng không cảm thấy cô đơn.'
  },
  {
    t: 'And what do you dream of?',
    t_vi: 'Thế còn con, con mơ về điều gì?'
  },
  {
    t: 'she asked him, checking the numbers she already knew by heart.',
    t_vi: 'Amal hỏi cậu, mắt vẫn nhìn những chỉ số mà cô đã thuộc lòng.'
  },
  {
    t: 'Trampolines, he said instantly.',
    t_vi: 'Những chiếc bạt nhún, cậu đáp ngay không cần suy nghĩ.'
  },
  {
    t: "And my brother's laugh.",
    t_vi: 'Và cả tiếng cười của anh trai con.'
  },
  {
    t: 'He has a laugh like a door hinge that needs oil, and I miss it in here where everything is quiet.',
    t_vi: 'Tiếng cười của anh ấy nghe như bản lề cánh cửa lâu ngày cần tra dầu, và con nhớ nó lắm, nhất là ở nơi mà mọi thứ đều yên tĩnh như thế này.'
  },
  {
    t: "She wrote a note in his chart that the day staff would find baffling: Patient requires brother's laughter, stat.",
    t_vi: 'Cô ghi vào hồ sơ bệnh án một dòng mà ca trực ban ngày chắc chắn sẽ thấy khó hiểu: Bệnh nhân cần tiếng cười của anh trai ngay lập tức.'
  },
  {
    t: "The next evening, a young man arrived with his brother's smuggled-in dinner and a laugh like a rusty gate, and room four rang with it until the nurses came to complain, and did not mean it.",
    t_vi: 'Tối hôm sau, một chàng trai trẻ xuất hiện cùng bữa tối lén mang vào cho em mình và tiếng cười vang như cánh cổng sắt cũ kỹ. Phòng số bốn rộn rã tiếng cười cho đến khi các y tá bước vào nhắc nhở, dù chẳng ai thật lòng muốn ngăn lại.'
  },
  {
    t: 'Medicine, Amal wrote in her own notebook that night, is mostly the science of showing up.',
    t_vi: 'Tối hôm đó, Amal viết trong cuốn sổ tay của mình: Y học, phần lớn, là khoa học của việc luôn có mặt khi ai đó cần.'
  },
  {
    t: 'But the healing part — the healing part is made of borrowed laughs and adults in socks and maypole dreams.',
    t_vi: 'Nhưng phần chữa lành thật sự được tạo nên từ những tiếng cười được sẻ chia, những người lớn đi tất và những giấc mơ về cây cột maypole.'
  },
  {
    t: 'You will not find it in any textbook.',
    t_vi: 'Bạn sẽ không tìm thấy điều đó trong bất kỳ cuốn giáo trình nào.'
  },
  {
    t: 'You find it at midnight, on the wards, if you go quietly enough.',
    t_vi: 'Bạn chỉ có thể tìm thấy nó vào lúc nửa đêm, trong các khu điều trị, nếu bước đi đủ khẽ.'
  },
  {
    t: "She hung his drawing of the maypole IV stand by the nurses' station.",
    t_vi: 'Cô treo bức vẽ chiếc giá truyền dịch hóa thành cây maypole của Yusuf bên cạnh quầy y tá.',
    branch: 'a'
  },
  {
    t: 'It is still there.',
    t_vi: 'Đến giờ nó vẫn còn ở đó.'
  },
  {
    t: 'Some of the new staff ask about it, and the old ones only smile and say: that is how we do medicine here.',
    t_vi: 'Một vài nhân viên mới hỏi về bức tranh ấy, còn những người cũ chỉ mỉm cười và đáp: đó là cách chúng tôi làm y học ở nơi này.'
  },
  {
    t: 'Years later, a medical student asked her why she always removed her shoes for the night rounds.',
    t_vi: 'Nhiều năm sau, một sinh viên y khoa hỏi cô vì sao mỗi lần đi kiểm tra ca đêm cô đều tháo giày.',
    branch: 'b'
  },
  {
    t: 'She told him: because children trust people, not uniforms.',
    t_vi: 'Cô trả lời: vì trẻ em đặt niềm tin vào con người, chứ không phải đồng phục.'
  },
  {
    t: 'He wrote it on the inside of his clipboard, and someday a child in his ward will sleep a little easier for it.',
    t_vi: 'Cậu sinh viên ghi câu nói ấy vào mặt trong chiếc bảng ghi chép của mình. Và rồi một ngày nào đó, sẽ có một đứa trẻ trong khu điều trị của cậu ngủ ngon hơn chỉ vì điều ấy.'
  },
],
    audio_url: 'https://archive.org/download/lapril2019/lapril2019_01_riis_es.mp3',
    choices: [
      {
        prompt: 'The night nurse decides to…',
        options: [
          { label: 'Take off her shoes for every round', to: 1 },
          { label: "Write the note about brother's laughter", to: 5 },
        ],
      },
    ],
    is_premium: false,
    likes: 5210,
    plays: 22990,
    admin_status: 'published',
  },
  {
    id: 'the-tea-garden',
    title: {
  en: "The Tea Garden at the End of the Lane",
  vi: "Khu Vườn Trà Cuối Con Hẻm",
},
    author: {
      en: "Vu Thien Dieu Linh",
      vi: "Vũ Thiện Diệu Linh"
    },
    category: 'Romance',
    moods: ['romantic', 'relaxed'],
    minutes: 8,
    cover_hue: 25,
    content: [
  {
    t: 'The tea garden at the end of the lane opened when it felt like it, which is to say it opened when the owner, a round and sun-browned woman named Perpetua, finished her second cup of the morning.',
    t_vi: 'Quán trà nhỏ ở cuối con hẻm chỉ mở cửa khi nó muốn, hay đúng hơn là khi bà chủ Perpetua, một người phụ nữ đầy đặn với làn da rám nắng, uống xong tách trà thứ hai trong buổi sáng.'
  },
  {
    t: 'Theo had been walking past for eleven months, working up the courage to go in.',
    t_vi: 'Suốt mười một tháng, Theo chỉ đi ngang qua quán, cố gom đủ can đảm để bước vào.'
  },
  {
    t: 'He had a whole speech prepared about oolong.',
    t_vi: 'Anh còn chuẩn bị sẵn cả một bài nói về trà ô long.'
  },
  {
    t: 'He never got to use it, because the first time he crossed the threshold, Perpetua looked at him and said, You look like a man who has been drinking the wrong tea his whole life. Sit down.',
    t_vi: 'Nhưng anh chẳng bao giờ có cơ hội dùng đến nó, vì ngay lần đầu bước qua ngưỡng cửa, Perpetua nhìn anh rồi nói: "Trông cậu giống một người đã uống nhầm loại trà suốt cả cuộc đời. Ngồi xuống đi."'
  },
  {
    t: 'He sat.',
    t_vi: 'Anh ngồi xuống.'
  },
  {
    t: 'She brought him something floral and golden, and the taste of it rearranged something in his chest, and that was that.',
    t_vi: 'Bà mang đến cho anh một tách trà thơm hương hoa với màu vàng óng, và hương vị ấy dường như sắp xếp lại điều gì đó trong lồng ngực anh. Từ đó, mọi chuyện đã thay đổi.'
  },
  {
    t: 'He came back the next day.',
    t_vi: 'Ngày hôm sau, anh quay lại.'
  },
  {
    t: 'And the day after.',
    t_vi: 'Rồi cả ngày sau nữa.'
  },
  {
    t: "Within a month he knew the garden's rhythms better than his own:",
    t_vi: 'Chỉ trong vòng một tháng, anh đã quen với nhịp điệu của khu vườn hơn cả nhịp sống của chính mình.'
  },
  {
    t: 'The sparrows that scolded at four.',
    t_vi: 'Những chú sẻ luôn ríu rít như đang cằn nhằn vào đúng bốn giờ chiều.'
  },
  {
    t: 'The way the wind chime sang only in a north wind.',
    t_vi: 'Chiếc chuông gió chỉ ngân vang khi gió bấc thổi tới.'
  },
  {
    t: "The exact minute Perpetua's niece Lena took over the till and the whole place turned, somehow, golden in a different way.",
    t_vi: 'Và cả khoảnh khắc chính xác cháu gái của Perpetua, Lena, đứng vào quầy thu ngân, khiến cả quán bỗng như được nhuộm bởi một sắc vàng khác hẳn.'
  },
  {
    t: 'Lena, for her part, noticed that the quiet man at table three always sat up straighter when she worked the afternoon shift.',
    t_vi: 'Về phần mình, Lena cũng nhận ra rằng người đàn ông trầm lặng ở bàn số ba lúc nào cũng ngồi thẳng lưng hơn mỗi khi cô trực ca chiều.'
  },
  {
    t: 'She began, without admitting it to herself, to save him the good cups.',
    t_vi: 'Không chịu thừa nhận với chính mình, cô bắt đầu để dành cho anh những chiếc tách đẹp nhất.'
  },
  {
    t: 'The ones without the hairline cracks.',
    t_vi: 'Những chiếc không hề có vết nứt nhỏ nào.'
  },
  {
    t: 'The ones that rang true when she tapped them.',
    t_vi: 'Những chiếc ngân lên âm thanh trong trẻo mỗi khi cô khẽ gõ vào thành tách.'
  },
  {
    t: 'It took a typhoon, eventually.',
    t_vi: 'Cuối cùng, phải nhờ đến một cơn bão lớn.'
  },
  {
    t: 'The storm that flooded the lane and sent the sparrows into the rafters and put the wind chime in a mood for a week.',
    t_vi: 'Cơn bão làm ngập cả con hẻm, khiến lũ chim sẻ phải bay lên xà nhà trú ẩn và chiếc chuông gió ngân lên những âm điệu khác thường suốt cả tuần.'
  },
  {
    t: 'Theo arrived with sandbags and no speech at all.',
    t_vi: 'Theo mang theo những bao cát đến, và lần này chẳng chuẩn bị bài phát biểu nào cả.'
  },
  {
    t: 'Lena arrived with towels.',
    t_vi: 'Lena thì ôm theo một chồng khăn lau.'
  },
  {
    t: 'They spent six hours side by side in the doorway watching the rain do its terrible beautiful work.',
    t_vi: 'Họ đứng cạnh nhau suốt sáu giờ nơi khung cửa, lặng nhìn cơn mưa vừa dữ dội vừa đẹp đẽ làm công việc của nó.'
  },
  {
    t: 'Somewhere in that six hours their hands found each other the way hands do, as if by accident, as if the rain had arranged it.',
    t_vi: 'Và trong khoảng thời gian ấy, đôi tay họ tìm thấy nhau theo cách mà những đôi tay vẫn thường làm, như thể chỉ là vô tình, như thể chính cơn mưa đã sắp đặt tất cả.'
  },
  {
    t: 'The tea garden is still there.',
    t_vi: 'Quán trà ấy vẫn còn ở đó.'
  },
  {
    t: 'There is a new table by the window — table three is taken these days by a couple who argue happily about oolong.',
    t_vi: 'Giờ đây có thêm một chiếc bàn mới cạnh cửa sổ, còn bàn số ba thì thường được một đôi tình nhân chiếm chỗ để vui vẻ tranh luận về trà ô long.'
  },
  {
    t: 'The wind chime sings in the north wind.',
    t_vi: 'Chiếc chuông gió vẫn ngân vang mỗi khi gió bấc ghé qua.'
  },
  {
    t: "And on quiet afternoons, if you listen, you can hear Perpetua telling anyone who'll listen:",
    t_vi: 'Vào những buổi chiều yên ả, nếu lắng nghe, bạn sẽ nghe thấy Perpetua nói với bất kỳ ai chịu nghe mình.'
  },
  {
    t: 'I knew before they did.',
    t_vi: '"Tôi biết trước cả hai đứa nó."'
  },
  {
    t: 'I always know.',
    t_vi: '"Tôi lúc nào cũng biết."'
  },
  {
    t: "It's the tea.",
    t_vi: '"Là nhờ trà cả đấy."'
  },
],
    audio_url: 'https://archive.org/download/lapril2019/lapril2019_02_riis_es.mp3',
    choices: null,
    is_premium: false,
    likes: 2870,
    plays: 15430,
    admin_status: 'published',
  },
  {
    id: 'north-star-navigation',
title: {
  en: "North Star Navigation",
  vi: "Định Hướng Theo Sao Bắc Cực",
},    author: {
  en: "Commander Rex Adeyemi",
  vi: "Chỉ huy Rex Adeyemi"
},
    category: 'Adventure',
    moods: ['motivated'],
    minutes: 11,
    cover_hue: 215,
    content: [
  {
    t: 'The first thing they teach you about getting lost is that it never happens all at once.',
    t_vi: 'Điều đầu tiên người ta dạy bạn về việc lạc đường là nó không bao giờ xảy ra chỉ trong một khoảnh khắc.'
  },
  {
    t: 'You do not wake up one morning irrevocably adrift.',
    t_vi: 'Bạn sẽ không thức dậy vào một buổi sáng và bỗng nhận ra mình đã hoàn toàn mất phương hướng.'
  },
  {
    t: 'You get lost the way a manuscript gets rewritten: one small edit at a time, each one defensible, none of them the one you would have chosen from the start.',
    t_vi: 'Bạn lạc lối giống như một bản thảo được chỉnh sửa: từng thay đổi nhỏ một, mỗi thay đổi đều có lý do của nó, nhưng chẳng thay đổi nào là điều bạn sẽ chọn ngay từ đầu.'
  },
  {
    t: 'Commander Adeyemi knew this because she had been lost twice:',
    t_vi: 'Chỉ huy Adeyemi hiểu điều đó vì bà đã từng lạc lối hai lần.'
  },
  {
    t: 'Once in the Kalmat Narrows with a dead radio.',
    t_vi: 'Một lần giữa eo biển Kalmat khi chiếc radio ngừng hoạt động.'
  },
  {
    t: 'And once for six years in a career that looked, from the outside, exactly like success.',
    t_vi: 'Và một lần khác kéo dài suốt sáu năm trong một sự nghiệp mà từ bên ngoài nhìn vào, ai cũng nghĩ là thành công.'
  },
  {
    t: 'The Kalmat Narrows first.',
    t_vi: 'Trước tiên là câu chuyện ở eo biển Kalmat.'
  },
  {
    t: 'Their vessel had drifted forty minutes off the safe channel when the fog closed like a book.',
    t_vi: 'Con tàu của họ đã trôi lệch khỏi luồng an toàn bốn mươi phút thì màn sương khép lại như một cuốn sách.'
  },
  {
    t: 'No radar.',
    t_vi: 'Không có radar.'
  },
  {
    t: 'No radio.',
    t_vi: 'Không có radio.'
  },
  {
    t: 'Just a compass, a whispering crew, and the oldest rule of navigation: when you cannot see where you are going, know exactly where you are.',
    t_vi: 'Chỉ còn một chiếc la bàn, một thủy thủ đoàn thì thầm với nhau và quy tắc lâu đời nhất của nghề hàng hải: khi bạn không thể nhìn thấy nơi mình sẽ đến, hãy biết thật rõ mình đang ở đâu.'
  },
  {
    t: 'She had her navigator recite the ship position aloud.',
    t_vi: 'Bà yêu cầu người hoa tiêu đọc to vị trí của con tàu.'
  },
  {
    t: 'Not to inform her.',
    t_vi: 'Không phải để báo cho bà biết.'
  },
  {
    t: 'To inform him.',
    t_vi: 'Mà là để chính anh ấy nghe thấy.'
  },
  {
    t: 'Because the moment you say a thing out loud, you either own it or you have to change it, and both of those are better than fog.',
    t_vi: 'Bởi ngay khi bạn nói điều gì đó thành lời, hoặc bạn chấp nhận nó, hoặc bạn buộc phải thay đổi nó. Và cả hai lựa chọn ấy đều tốt hơn việc mù mịt trong sương.'
  },
  {
    t: 'The career was harder.',
    t_vi: 'Lần lạc lối trong sự nghiệp còn khó khăn hơn.'
  },
  {
    t: 'Careers drown quietly.',
    t_vi: 'Một sự nghiệp chìm xuống thường rất lặng lẽ.'
  },
  {
    t: 'There were promotions instead of distress flares, and a salary that rose in perfect counterpoint to a feeling of being steadily becalmed.',
    t_vi: 'Có những lần thăng chức thay cho tín hiệu cầu cứu, và mức lương tăng đều đặn song hành với cảm giác cuộc đời đang dần mắc kẹt trong vùng biển lặng.'
  },
  {
    t: 'No fog.',
    t_vi: 'Không có sương mù.'
  },
  {
    t: 'Worse: clear skies, no wind.',
    t_vi: 'Còn tệ hơn thế: bầu trời quang đãng nhưng không một cơn gió.'
  },
  {
    t: 'She fixed it the way she had fixed the Narrows.',
    t_vi: 'Bà giải quyết nó giống hệt cách mình từng vượt qua eo biển Kalmat.'
  },
  {
    t: 'She said her position out loud — standing in her own kitchen, to a sink of dishes:',
    t_vi: 'Bà nói to vị trí của mình, đứng trong căn bếp của chính mình, trước bồn rửa đầy bát đĩa.'
  },
  {
    t: 'I am forty years old and I am building someone else ship.',
    t_vi: 'Tôi bốn mươi tuổi và đang xây dựng con tàu cho cuộc đời của một người khác.'
  },
  {
    t: 'The crew of one whispered.',
    t_vi: 'Thủy thủ đoàn chỉ có một người khẽ thì thầm.'
  },
  {
    t: 'And then, because she knew where she was, she could plot a course to somewhere else.',
    t_vi: 'Và rồi, bởi vì biết chính xác mình đang ở đâu, bà có thể vạch ra hải trình để đến một nơi khác.'
  },
  {
    t: 'The trick they never teach you in navigation school is that a heading is not a place.',
    t_vi: 'Điều mà trường dạy hàng hải không bao giờ nói với bạn là hướng đi không phải là đích đến.'
  },
  {
    t: 'A heading is a decision you keep making, every hour, in fog and out of it.',
    t_vi: 'Hướng đi là một quyết định mà bạn phải tiếp tục đưa ra, hết giờ này sang giờ khác, dù đang ở trong sương mù hay đã bước ra khỏi nó.'
  },
  {
    t: 'You do not need to see the North Star to steer by it.',
    t_vi: 'Bạn không cần nhìn thấy Sao Bắc Cực để định hướng theo nó.'
  },
  {
    t: 'You need only refuse, one degree at a time, to be somewhere else.',
    t_vi: 'Bạn chỉ cần từ chối lệch khỏi con đường của mình, từng độ một.'
  },
],
    audio_url: 'https://archive.org/download/lapril2019/lapril2019_03_riis_es.mp3',
    choices: null,
    is_premium: false,
    likes: 4102,
    plays: 19877,
    admin_status: 'published',
  },
  {
    id: 'the-bakery-on-winter-street',
    title: {
  en: "The Bakery on Winter Street",
  vi: "Tiệm Bánh Trên Phố Winter",
},
    author: {
      en: "Pham Tran Yen Nhi",
      vi: "Phạm Trần Yến Nhi"
    },
    category: 'Feel-Good',
    moods: ['happy', 'relaxed'],
    minutes: 7,
    cover_hue: 30,
    content: [
  {
    t: 'The bakery on Winter Street opened at five in the morning, which meant the ovens woke at three, which meant Marguerite woke at two-forty-five, and had done, every day, for thirty-one years.',
    t_vi: 'Tiệm bánh trên phố Winter mở cửa lúc năm giờ sáng, đồng nghĩa với việc lò nướng được nhóm từ ba giờ, và Marguerite thức dậy lúc hai giờ bốn mươi lăm. Bà đã sống như thế, mỗi ngày, suốt ba mươi mốt năm.'
  },
  {
    t: 'People said she must be tired.',
    t_vi: 'Ai cũng bảo hẳn bà phải mệt lắm.'
  },
  {
    t: 'People did not understand that the hour between three and four belonged to her alone:',
    t_vi: 'Nhưng họ không hiểu rằng khoảng thời gian từ ba đến bốn giờ sáng là khoảng thời gian chỉ thuộc về riêng bà.'
  },
  {
    t: 'The dough breathing under cloth.',
    t_vi: 'Những mẻ bột âm thầm nở dưới tấm khăn phủ.'
  },
  {
    t: 'The streetlights dim and orange.',
    t_vi: 'Ánh đèn đường mờ ảo với sắc cam dịu nhẹ.'
  },
  {
    t: 'The whole city holding its breath before the day began.',
    t_vi: 'Cả thành phố như đang nín thở trước khi một ngày mới bắt đầu.'
  },
  {
    t: 'She called it her kingdom hour.',
    t_vi: 'Bà gọi đó là "giờ của vương quốc riêng mình".'
  },
  {
    t: 'The bread sold itself.',
    t_vi: 'Bánh mì thì tự nó đã đủ ngon để bán.'
  },
  {
    t: 'It was the customers she worked at.',
    t_vi: 'Điều bà thật sự chăm chút chính là những vị khách.'
  },
  {
    t: 'Mr. Okafor from the barbershop, black coffee, no sugar, and a story each visit, doled out in installments like a serial novel.',
    t_vi: 'Ông Okafor từ tiệm cắt tóc, luôn gọi cà phê đen không đường và mỗi lần ghé lại kể thêm một đoạn trong câu chuyện của mình, cứ như một cuốn tiểu thuyết dài kỳ.'
  },
  {
    t: 'The twins from number nine, who believed croissants grew on trays and were devastated each time they learned otherwise.',
    t_vi: 'Cặp song sinh ở nhà số chín luôn tin rằng bánh croissant tự mọc trên khay nướng, và lần nào biết sự thật cũng thất vọng vô cùng.'
  },
  {
    t: 'The young man who came in every Friday, bought one almond twist, and could never meet anyone eye.',
    t_vi: 'Chàng trai trẻ luôn ghé tiệm vào mỗi thứ Sáu, mua một chiếc bánh xoắn hạnh nhân và chẳng bao giờ dám nhìn thẳng vào mắt bất kỳ ai.'
  },
  {
    t: 'On the last Friday of November, Marguerite did what she had been working up to for a month.',
    t_vi: 'Vào ngày thứ Sáu cuối cùng của tháng Mười Một, Marguerite làm điều mà bà đã âm thầm chuẩn bị suốt cả tháng.'
  },
  {
    t: 'She put two almond twists in a bag instead of one.',
    t_vi: 'Bà bỏ vào túi hai chiếc bánh xoắn hạnh nhân thay vì chỉ một.'
  },
  {
    t: 'She slid it across the counter, and said, The second one is for whoever you have been practicing your hello on.',
    t_vi: 'Bà đẩy chiếc túi qua quầy rồi mỉm cười nói: "Chiếc thứ hai là dành cho người mà cậu đã luyện tập câu chào bấy lâu nay."'
  },
  {
    t: 'Tell them mine too.',
    t_vi: '"Hãy gửi lời chào của tôi đến họ nữa nhé."'
  },
  {
    t: 'The young man turned the color of the strawberry glaze.',
    t_vi: 'Khuôn mặt chàng trai đỏ bừng như lớp phủ dâu trên bánh ngọt.'
  },
  {
    t: 'But he took the bag.',
    t_vi: 'Nhưng cậu vẫn nhận lấy chiếc túi.'
  },
  {
    t: 'And the following Friday he came back with a young woman on his arm, both of them laughing at nothing.',
    t_vi: 'Đến thứ Sáu tuần sau, cậu quay lại cùng một cô gái khoác tay mình. Cả hai cứ mỉm cười và bật cười vì những điều chẳng đâu vào đâu.'
  },
  {
    t: 'Marguerite had to turn to her ovens because thirty-one years of kingdom hours had taught her exactly one thing:',
    t_vi: 'Marguerite vội quay sang nhìn những chiếc lò nướng, bởi ba mươi mốt năm sống trong "giờ của vương quốc riêng" đã dạy bà một điều.'
  },
  {
    t: 'Dough rises better warm, and so does everybody.',
    t_vi: 'Bột bánh nở đẹp hơn khi được ủ trong hơi ấm, và con người cũng vậy.'
  },
],
    audio_url: 'https://archive.org/download/lapril2019/lapril2019_04_riis_es.mp3',
    choices: null,
    is_premium: false,
    likes: 3900,
    plays: 17300,
    admin_status: 'published',
  },
  {
    id: 'signal-lost',
   title: {
  en: "Signal Lost",
  vi: "Tín Hiệu Thất Lạc",
},
    author: {
  en: "Ava Chen",
  vi: "Ava Chen"
},
    category: 'Sci-Fi',
    moods: ['motivated', 'stressed'],
    minutes: 14,
    cover_hue: 230,
   content: [
  {
    t: 'The distress signal arrived on a Tuesday, which was the first strange thing about it.',
    t_vi: 'Tín hiệu cầu cứu đến vào một ngày thứ Ba, và đó là điều kỳ lạ đầu tiên về nó.'
  },
  {
    t: 'Deep space does not keep a calendar.',
    t_vi: 'Khoảng không sâu thẳm của vũ trụ không có khái niệm về lịch.'
  },
  {
    t: 'The second strange thing was that it was addressed to her by name.',
    t_vi: 'Điều kỳ lạ thứ hai là tín hiệu ấy được gửi đích danh đến cô.'
  },
  {
    t: 'Vessel Bright Morning, this is Cargo Hauler Perpetua, requesting immediate —',
    t_vi: 'Tàu Bright Morning, đây là tàu vận tải Perpetua, yêu cầu hỗ trợ khẩn cấp —'
  },
  {
    t: 'And then her own voice, older by twenty years, saying: Ilyin. Ilyin, wake up.',
    t_vi: 'Và rồi giọng nói của chính cô, già hơn hai mươi tuổi, vang lên: "Ilyin. Ilyin, tỉnh dậy đi."'
  },
  {
    t: 'There is a rule about distress signals, and the rule is you answer them.',
    t_vi: 'Có một quy tắc về tín hiệu cầu cứu, đó là bạn phải trả lời chúng.'
  },
  {
    t: 'There is also a rule about signals from a hauler that went missing before you were born, and that rule lives in a category of rules that mostly exists so it can be broken carefully.',
    t_vi: 'Nhưng cũng có một quy tắc về những tín hiệu phát ra từ một con tàu vận tải đã mất tích trước khi bạn ra đời, và đó là loại quy tắc tồn tại chủ yếu để người ta có thể cẩn thận phá vỡ nó.'
  },
  {
    t: 'She answered it.',
    t_vi: 'Cô đã trả lời tín hiệu ấy.'
  },
  {
    t: 'The Perpetua hung in the drift field like a museum piece, hull intact, running lights dead.',
    t_vi: 'Con tàu Perpetua trôi lơ lửng giữa vùng nhiễu loạn như một hiện vật trong bảo tàng, thân tàu nguyên vẹn nhưng toàn bộ đèn hoạt động đã tắt.'
  },
  {
    t: 'Her palm left a fog print on the airlock glass.',
    t_vi: 'Lòng bàn tay cô để lại một dấu mờ trên lớp kính cửa khoang khí.'
  },
  {
    t: 'Inside: tables set for a meal.',
    t_vi: 'Bên trong: những chiếc bàn vẫn được chuẩn bị cho một bữa ăn.'
  },
  {
    t: 'A card game mid-hand.',
    t_vi: 'Một ván bài đang chơi dở.'
  },
  {
    t: 'And on the bridge, in the captain chair, a recording rig pointed at the empty seat where her grandmother had sat.',
    t_vi: 'Và trên khoang điều khiển, trong chiếc ghế thuyền trưởng, một thiết bị ghi hình đang hướng về chiếc ghế trống nơi bà của cô từng ngồi.'
  },
  {
    t: 'The message played for the fourth time.',
    t_vi: 'Đoạn tin nhắn được phát lại lần thứ tư.'
  },
  {
    t: 'If you are hearing this, you found the wreck, which means the drift field let you through, which means you are family, because it never lets anyone else through.',
    t_vi: 'Nếu con đang nghe đoạn ghi âm này, nghĩa là con đã tìm thấy xác tàu, điều đó có nghĩa vùng nhiễu loạn đã cho con đi qua, và cũng có nghĩa con là người nhà, bởi vì nó chưa từng cho bất kỳ ai khác vượt qua.'
  },
  {
    t: 'Ilyin, I know you became a rescue pilot.',
    t_vi: 'Ilyin, bà biết con đã trở thành một phi công cứu hộ.'
  },
  {
    t: 'I know because I bet on you the day you were born.',
    t_vi: 'Bà biết điều đó vì ngay ngày con chào đời, bà đã đặt cược vào con.'
  },
  {
    t: 'The static paused, full of snow.',
    t_vi: 'Âm thanh nhiễu dừng lại, phủ đầy những tiếng lạo xạo như tuyết trắng.'
  },
  {
    t: 'The field is the ship graveyard, but it is also the only shortcut to the colony worlds.',
    t_vi: 'Vùng này là nghĩa địa của những con tàu, nhưng nó cũng là lối tắt duy nhất dẫn đến các thế giới thuộc địa.'
  },
  {
    t: 'We mapped it.',
    t_vi: 'Chúng ta đã lập bản đồ nơi này.'
  },
  {
    t: 'The map is in the ship bones — the hull plates.',
    t_vi: 'Bản đồ nằm trong những "bộ xương" của con tàu — những tấm vỏ thân tàu.'
  },
  {
    t: 'Take the map.',
    t_vi: 'Hãy lấy bản đồ.'
  },
  {
    t: 'Take the whole ship if it suits.',
    t_vi: 'Nếu muốn, hãy mang cả con tàu đi.'
  },
  {
    t: 'But Ilyin — call your mother.',
    t_vi: 'Nhưng Ilyin — hãy gọi cho mẹ con.'
  },
  {
    t: 'Ilyin laughed, and the sound bounced around the dead bridge and made it, for one second, not dead at all.',
    t_vi: 'Ilyin bật cười, tiếng cười vang vọng khắp khoang điều khiển im lìm và khiến nơi ấy, trong một giây ngắn ngủi, không còn giống một nơi đã chết nữa.'
  },
  {
    t: 'She drafted the message to her mother in her head on the whole flight home.',
    t_vi: 'Suốt chuyến bay trở về, cô viết đi viết lại trong đầu lời nhắn gửi cho mẹ.'
  },
  {
    t: 'And it began, as the best distress calls do, with the truth:',
    t_vi: 'Và nó bắt đầu, giống như những tín hiệu cầu cứu ý nghĩa nhất, bằng sự thật:'
  },
  {
    t: 'Mom. You will never believe what the drift field just let through.',
    t_vi: '"Mẹ ơi. Mẹ sẽ không bao giờ tin được thứ mà vùng nhiễu loạn vừa cho phép đi qua đâu."'
  },
],
    audio_url: 'https://archive.org/download/lapril2019/lapril2019_05_riis_es.mp3',
    choices: null,
    is_premium: true,
    likes: 4780,
    plays: 21004,
    admin_status: 'published',
  },
  {
    id: 'the-monkey-king-and-the-moon',
title: {
  en: "The Monkey King and the Moon",
  vi: "Tôn Ngộ Không Và Mặt Trăng",
},    author: {
      en: "Old Tales, retold by Wen Li",
      vi: "Câu chuyện cổ, kể lại bởi Wen Li"
    },
    category: 'Folklore',
    moods: ['sleepy', 'happy'],
    minutes: 6,
    cover_hue: 45,
   content: [
  {
    t: 'Long ago, the Monkey King looked into the still water of the pond and saw the moon drowning in it.',
    t_vi: 'Ngày xưa, Tề Thiên Đại Thánh nhìn xuống mặt nước tĩnh lặng của ao hồ và thấy mặt trăng như đang chìm trong đó.'
  },
  {
    t: 'Friends! he cried to the monkeys of the forest.',
    t_vi: '"Các bạn ơi!" — Ngài gọi lớn với những chú khỉ trong rừng.'
  },
  {
    t: 'The moon has fallen in! We must rescue her at once, or the night will be dark forever and the owls will never find their way home!',
    t_vi: '"Mặt trăng rơi xuống rồi! Chúng ta phải cứu nàng ấy ngay, nếu không màn đêm sẽ mãi mãi tối đen và những con cú sẽ chẳng bao giờ tìm được đường về nhà!"'
  },
  {
    t: "The monkeys gathered at the water's edge and beheld the pale, drowning moon.",
    t_vi: 'Những chú khỉ tập trung bên bờ nước và nhìn thấy mặt trăng nhợt nhạt đang chìm xuống.'
  },
  {
    t: 'There was no time to lose.',
    t_vi: 'Không còn thời gian để chần chừ.'
  },
  {
    t: 'They formed a chain — tail to tail, paw to paw — the strongest one hanging from the willow branch, the Monkey King hanging from the strongest one, and down, down he swung, reaching toward the water to scoop the moon up and out of danger.',
    t_vi: 'Chúng nối thành một sợi dây — đuôi nối đuôi, tay nối tay — chú khỉ khỏe nhất bám vào cành liễu, Tề Thiên Đại Thánh bám vào chú khỉ khỏe nhất, rồi cứ thế đung đưa xuống thấp, vươn tay về phía mặt nước để vớt mặt trăng lên và đưa nàng khỏi nguy hiểm.'
  },
  {
    t: 'The moment his fingers broke the water, the moon shattered.',
    t_vi: 'Ngay khi những ngón tay của ngài chạm vào mặt nước, mặt trăng vỡ tan.'
  },
  {
    t: 'He snatched at the pieces; they fled between his fingers.',
    t_vi: 'Ngài cố chụp lấy những mảnh vỡ, nhưng chúng lại trôi tuột qua kẽ tay.'
  },
  {
    t: 'He tried again. Splash. Again.',
    t_vi: 'Ngài thử lại lần nữa. Tõm. Rồi lại một lần nữa.'
  },
  {
    t: 'The forest rang with splashing and screeching and the owls, far from being lost, were hooting with what owls consider laughter.',
    t_vi: 'Cả khu rừng vang lên tiếng nước bắn tung tóe và tiếng la hét, còn những con cú, chẳng hề bị lạc đường, lại đang kêu lên thứ âm thanh mà loài cú xem là tiếng cười.'
  },
  {
    t: 'At last, exhausted, dripping, the Monkey King hauled himself back up the willow and lay on his back to recover —',
    t_vi: 'Cuối cùng, kiệt sức và ướt sũng, Tề Thiên Đại Thánh tự kéo mình trở lại cành liễu rồi nằm ngửa ra nghỉ ngơi.'
  },
  {
    t: 'And there in the branches, whole and unbothered and exactly where she had always been, hung the moon.',
    t_vi: 'Và ở đó trên những cành cây, nguyên vẹn, chẳng hề bận tâm, đúng nơi nàng vẫn luôn ở, mặt trăng đang treo lơ lửng.'
  },
  {
    t: 'The monkeys were quiet for a long moment.',
    t_vi: 'Những chú khỉ im lặng thật lâu.'
  },
  {
    t: 'She was never in the pond, said the smallest one at last.',
    t_vi: 'Cuối cùng, chú khỉ nhỏ nhất lên tiếng: "Nàng ấy chưa bao giờ ở trong ao cả."'
  },
  {
    t: 'She was in the pond, said the Monkey King, wringing out his tail with great dignity.',
    t_vi: 'Tề Thiên Đại Thánh vừa đầy vẻ trang nghiêm vắt nước khỏi chiếc đuôi vừa nói: "Nàng ấy ở trong ao."'
  },
  {
    t: 'She was also in the sky.',
    t_vi: '"Nàng ấy cũng ở trên bầu trời."'
  },
  {
    t: 'The moon does not stop being the moon just because the water shows you something else.',
    t_vi: '"Mặt trăng không ngừng là mặt trăng chỉ vì mặt nước cho con thấy một hình ảnh khác."'
  },
  {
    t: 'Now — who else is hungry?',
    t_vi: '"Nào — còn ai đói nữa không?"'
  },
  {
    t: 'And they say that to this day, when the pond ripples, the moon does not worry.',
    t_vi: 'Người ta kể rằng cho đến tận ngày nay, mỗi khi mặt ao gợn sóng, mặt trăng cũng không còn lo lắng.'
  },
  {
    t: 'She has been fished for before.',
    t_vi: 'Nàng đã từng được cố gắng vớt lên trước đây rồi.'
  },
  {
    t: 'She knows the difference between drowning and reflecting.',
    t_vi: 'Nàng hiểu sự khác biệt giữa việc chìm xuống và việc chỉ đang phản chiếu.'
  },
  {
    t: 'Some tellings of the tale end differently:',
    t_vi: 'Một số phiên bản khác của câu chuyện lại có một kết thúc khác.'
  },
  {
    t: 'The smallest monkey looks longest at the moon on the water, and grows up to be the first monkey who studied the stars, which is its own kind of fishing.',
    t_vi: 'Chú khỉ nhỏ nhất là kẻ nhìn mặt trăng trên mặt nước lâu nhất, rồi lớn lên trở thành chú khỉ đầu tiên nghiên cứu các vì sao — bởi đó cũng là một kiểu câu cá của riêng nó.'
  },
],
    audio_url: 'https://archive.org/download/aoad_0812_librivox/aoad_0812_barrow.mp3',
    choices: [
      {
        prompt: 'Tonight, the smallest monkey…',
        options: [
          { label: 'Looks up at the real moon', to: 6 },
          { label: 'Watches the ripples and wonders', to: 8 },
        ],
      },
    ],
    is_premium: false,
    likes: 6120,
    plays: 30120,
    admin_status: 'published',
  },
  {
    id: 'the-unmade-bed-diaries',
title: {
  en: "The Unmade Bed Diaries",
  vi: "Nhật Ký Chiếc Giường Chưa Gấp",
},    author: {
      en: "Le Thuy Duong",
      vi: "Lê Thuỳ Dương"
    },
    category: 'Humor',
    moods: ['happy', 'relaxed'],
    minutes: 5,
    cover_hue: 340,
    content: [
  {
    t: 'This morning I made my bed for the first time in forty days, and I want to be clear: this is not a victory.',
    t_vi: 'Sáng nay, lần đầu tiên sau bốn mươi ngày, tôi đã dọn giường, và tôi muốn nói rõ: đây không phải là một chiến thắng.'
  },
  {
    t: 'This is a hostage situation, and the hostage is my dignity, and the kidnapper is my mother, who visits at noon.',
    t_vi: 'Đây là một vụ bắt cóc, và con tin chính là lòng tự trọng của tôi, còn kẻ bắt cóc là mẹ tôi — người sẽ ghé thăm vào buổi trưa.'
  },
  {
    t: 'Day one of the forty was innocent.',
    t_vi: 'Ngày đầu tiên trong chuỗi bốn mươi ngày ấy hoàn toàn vô tội.'
  },
  {
    t: 'It was a Tuesday, I was late, and I reasoned — correctly, I still maintain — that the bed and I would meet again that evening, so why mediate the introductions?',
    t_vi: 'Đó là một ngày thứ Ba, tôi dậy muộn, và tôi đã tự thuyết phục mình — đến giờ tôi vẫn cho rằng mình đúng — rằng chiếc giường rồi sẽ gặp lại tôi vào tối hôm đó, vậy thì cần gì phải làm quen lại một cách chính thức?'
  },
  {
    t: 'By day nine, the bed and I had reached an understanding.',
    t_vi: 'Đến ngày thứ chín, chiếc giường và tôi đã đạt được một sự thấu hiểu nào đó.'
  },
  {
    t: 'By day nineteen, we had a covenant.',
    t_vi: 'Đến ngày thứ mười chín, chúng tôi đã có một giao ước.'
  },
  {
    t: 'By day thirty, archaeologists from my own conscience began excavating the strata:',
    t_vi: 'Đến ngày thứ ba mươi, những nhà khảo cổ đến từ chính lương tâm của tôi bắt đầu khai quật các tầng lớp dấu tích.'
  },
  {
    t: 'A paperback from chapter three, a charging cable of ambiguous allegiance, a single sock that I refuse to discuss.',
    t_vi: 'Một cuốn sách bìa mềm đang đọc dở ở chương ba, một sợi dây sạc không rõ thuộc về phe nào, và một chiếc tất duy nhất mà tôi từ chối bàn đến.'
  },
  {
    t: 'But here is what no productivity guru will tell you: an unmade bed is a perfect record of a life.',
    t_vi: 'Nhưng đây là điều mà chẳng chuyên gia năng suất nào nói với bạn: một chiếc giường chưa được dọn lại là bản ghi hoàn hảo của một cuộc đời.'
  },
  {
    t: 'Look at the fossil record and you can read my month.',
    t_vi: 'Nhìn vào những dấu tích ấy, bạn có thể đọc được cả tháng vừa qua của tôi.'
  },
  {
    t: 'The tight weeks and the loose ones.',
    t_vi: 'Những tuần căng thẳng và những tuần thong thả.'
  },
  {
    t: 'The night I fell asleep reading on top of the covers, book open on my chest like a paper heart.',
    t_vi: 'Đêm tôi ngủ quên khi đang đọc sách trên lớp chăn, cuốn sách mở ra trên ngực như một trái tim bằng giấy.'
  },
  {
    t: 'The morning I got good news and lay there grinning at the ceiling for an hour, ruining the sheets and the moment in equal measure.',
    t_vi: 'Buổi sáng tôi nhận được tin vui và nằm đó, cười nhìn trần nhà suốt một giờ, làm nhăn nhúm cả ga giường lẫn khoảnh khắc hạnh phúc ấy theo một cách ngang nhau.'
  },
  {
    t: 'So yes, the bed is made now.',
    t_vi: 'Vậy nên đúng, giờ chiếc giường đã được dọn gọn gàng.'
  },
  {
    t: 'It looks like a hotel.',
    t_vi: 'Nó trông giống như một căn phòng khách sạn.'
  },
  {
    t: 'It looks like nobody lives here.',
    t_vi: 'Nó trông như thể chẳng có ai sống ở đây cả.'
  },
  {
    t: 'And tonight, I promise you, I will get home late and tired and I will pull the corner of that duvet back with ceremony, like a man lifting the needle off a record he intends to dance to.',
    t_vi: 'Nhưng tối nay, tôi hứa với bạn, tôi sẽ trở về nhà khi đã muộn và mệt mỏi, rồi sẽ trang trọng kéo góc chiếc chăn ấy lên, giống như một người nhấc kim khỏi đĩa nhạc mà mình chuẩn bị nhảy theo.'
  },
  {
    t: 'Some things are for tidiness.',
    t_vi: 'Có những thứ tồn tại để giữ sự gọn gàng.'
  },
  {
    t: 'Beds, at least one morning a month, are for living in.',
    t_vi: 'Nhưng những chiếc giường, ít nhất một buổi sáng mỗi tháng, là để thật sự sống cùng chúng.'
  },
],
    audio_url: 'https://archive.org/download/lapril2019/lapril2019_06_riis_es.mp3',
    choices: null,
    is_premium: false,
    likes: 2960,
    plays: 14220,
    admin_status: 'published',
  },
  {
    id: 'grandmothers-radio',
   title: {
  en: "Grandmother's Radio",
  vi: "Chiếc Radio Của Bà",
},
    author: {
  en: "Amara Osei",
  vi: "Amara Osei"
},
    category: 'Family',
    moods: ['sad', 'relaxed'],
    minutes: 10,
    cover_hue: 15,
   content: [
  {
    t: 'The radio was not broken.',
    t_vi: 'Chiếc radio không hề bị hỏng.'
  },
  {
    t: 'This was the family official position, delivered with such unanimity that no one, including the radio, dared contradict it.',
    t_vi: 'Đó là quan điểm chính thức của cả gia đình, được tuyên bố với sự đồng lòng tuyệt đối đến mức không ai, kể cả chính chiếc radio, dám phản đối.'
  },
  {
    t: 'It hissed a little between stations, but as Grandma said, old voices need clearing their throats.',
    t_vi: 'Nó chỉ hơi rè một chút khi chuyển giữa các đài, nhưng như bà vẫn nói, những giọng nói già nua cần phải hắng giọng trước khi cất lời.'
  },
  {
    t: 'It sat on the kitchen windowsill above the geraniums, mahogany and brass, older than three of her four children.',
    t_vi: 'Nó nằm trên bệ cửa sổ nhà bếp phía trên những chậu hoa phong lữ, với lớp gỗ gụ và đồng thau, còn lâu đời hơn ba trong số bốn người con của bà.'
  },
  {
    t: 'On Sunday afternoons it played the opera program, and Grandma would conduct with a wooden spoon.',
    t_vi: 'Vào những buổi chiều Chủ nhật, nó phát chương trình opera, còn bà sẽ dùng một chiếc thìa gỗ để làm động tác chỉ huy.'
  },
  {
    t: 'And woe betide any grandchild who spoke during the aria, because — she explained — the singer could hear us through the radio, and it is rude to talk when a person is pouring their heart out.',
    t_vi: 'Và đứa cháu nào dám nói chuyện trong lúc ca sĩ đang hát aria thì sẽ gặp rắc rối, bởi vì — bà giải thích — người ca sĩ có thể nghe thấy chúng ta qua chiếc radio, và thật bất lịch sự khi nói chuyện lúc ai đó đang trút hết tâm hồn mình vào bài hát.'
  },
  {
    t: 'When she died, the relatives divided the silverware and argued about the house.',
    t_vi: 'Khi bà mất, những người thân chia nhau bộ đồ bạc và tranh luận về căn nhà.'
  },
  {
    t: 'Nobody wanted the radio.',
    t_vi: 'Không ai muốn chiếc radio ấy.'
  },
  {
    t: 'It was mine by default, which is to say by love, which is to say I carried it home on the bus like a sleeping cat and set it on my own kitchen windowsill above my own dying geraniums.',
    t_vi: 'Vì thế nó trở thành của tôi một cách tự nhiên — hay nói đúng hơn là vì tình yêu. Tôi mang nó về nhà trên xe buýt như đang bế một chú mèo đang ngủ, rồi đặt nó lên bệ cửa sổ nhà bếp của mình, phía trên những chậu phong lữ đang héo úa.'
  },
  {
    t: 'It took me a year to plug it in.',
    t_vi: 'Tôi mất một năm mới đủ can đảm cắm điện cho nó.'
  },
  {
    t: 'And when I did, on a Sunday, at the exact hour of the opera program, it cleared its throat — that familiar hiss, like someone breathing on glasses before a toast —',
    t_vi: 'Và khi tôi làm điều đó, vào một ngày Chủ nhật, đúng giờ chương trình opera phát sóng, nó khẽ hắng giọng — tiếng rè quen thuộc ấy giống như ai đó đang hà hơi lên ly trước khi nâng cốc chúc mừng.'
  },
  {
    t: 'And out came a soprano, mid-note, as if she had merely paused for breath for sixteen months and knew, the way performers know, that the room was full again.',
    t_vi: 'Rồi giọng nữ cao vang lên giữa một nốt nhạc, như thể cô ấy chỉ vừa tạm dừng để lấy hơi suốt mười sáu tháng và biết rằng, giống như mọi nghệ sĩ vẫn biết, căn phòng này đã lại đầy người lắng nghe.'
  },
  {
    t: 'I do not believe the dead visit us through electronics.',
    t_vi: 'Tôi không tin rằng người đã mất có thể ghé thăm chúng ta thông qua những thiết bị điện tử.'
  },
  {
    t: 'But I believe what I believe, which is that some objects are soaked through with the hours we spent around them, and if you sit quietly at the right hour, the hours come back.',
    t_vi: 'Nhưng tôi tin vào điều tôi tin: có những đồ vật thấm đẫm những khoảng thời gian ta từng ở bên chúng, và nếu bạn ngồi yên vào đúng thời khắc ấy, những giờ phút đó sẽ quay trở lại.'
  },
  {
    t: 'I conduct with a wooden spoon.',
    t_vi: 'Tôi vẫn chỉ huy bằng chiếc thìa gỗ.'
  },
  {
    t: 'I do not allow talking during the aria.',
    t_vi: 'Tôi không cho phép ai nói chuyện trong lúc aria vang lên.'
  },
  {
    t: 'Some inheritances are not silver.',
    t_vi: 'Có những thứ được thừa kế không phải là bạc.'
  },
  {
    t: 'The static never fully leaves, but we have come to an arrangement about it: it is the sea, we agreed, the old signals traveling home over the water.',
    t_vi: 'Tiếng rè chưa bao giờ biến mất hoàn toàn, nhưng chúng tôi đã thống nhất với nhau về nó: đó là biển cả, là những tín hiệu cũ đang vượt qua mặt nước để trở về nhà.'
    ,
    branch: 'b'
  },
  {
    t: 'My daughter falls asleep to it now, Sunday afternoons, and dreams, she says, of singing.',
    t_vi: 'Giờ đây, con gái tôi ngủ quên trong âm thanh ấy vào những chiều Chủ nhật, và con bé nói rằng mình mơ thấy đang ca hát.'
  },
],
    audio_url: 'https://archive.org/download/lapril2019/lapril2019_07_riis_es.mp3',
    choices: [
      {
        prompt: 'The narrator decides…',
        options: [
          { label: 'To keep the spoon tradition alive', to: 4 },
          { label: 'To tell her daughter about the hissing sea', to: 5 },
        ],
      },
    ],
    is_premium: false,
    likes: 5330,
    plays: 24110,
    admin_status: 'published',
  },
  {
    id: 'cold-water-swimmer',
    title: {
  en: "The Cold Water Swimmer",
  vi: "Người Bơi Trong Làn Nước Lạnh",
},
    author: {
  en: "Frida Lund",
  vi: "Frida Lund"
},
    category: 'Adventure',
    moods: ['motivated', 'stressed'],
    minutes: 8,
    cover_hue: 195,
    content: [
  {
    t: 'The rule of the cold water is simple: it will not get warmer, and neither will you. You do not wait to feel ready. You get in.',
    t_vi: 'Quy tắc của làn nước lạnh rất đơn giản: nó sẽ không ấm lên, và bạn cũng sẽ không tự nhiên trở nên sẵn sàng hơn. Bạn không chờ đến khi cảm thấy đủ can đảm. Bạn bước xuống.'
  },
  {
    t: 'Sigrid had swum in the winter sea every morning for nine years, and people asked her constantly why, in the tone of voice usually reserved for asking why anyone would lick a battery.',
    t_vi: 'Sigrid đã bơi trong biển mùa đông mỗi buổi sáng suốt chín năm, và mọi người liên tục hỏi tại sao cô lại làm vậy, với giọng điệu giống như khi người ta thắc mắc vì sao có ai đó lại đi liếm một cục pin.'
  },
  {
    t: 'She never answered well in words.',
    t_vi: 'Cô chưa bao giờ có thể giải thích điều đó thật hay bằng lời.'
  },
  {
    t: 'Her body answered better: steady heart, level mind, sleep like a stone dropped in deep water.',
    t_vi: 'Nhưng cơ thể cô lại trả lời rõ hơn: trái tim ổn định, tâm trí bình thản, giấc ngủ sâu như một hòn đá rơi xuống đáy nước.'
  },
  {
    t: 'What she told the beginners, when she took them, was this:',
    t_vi: 'Điều cô nói với những người mới bắt đầu khi dẫn họ đi là:'
  },
  {
    t: 'Your body will tell you a story in the first thirty seconds.',
    t_vi: 'Trong ba mươi giây đầu tiên, cơ thể bạn sẽ kể cho bạn nghe một câu chuyện.'
  },
  {
    t: 'The story is called I am dying.',
    t_vi: 'Câu chuyện ấy có tên là: "Tôi sắp chết mất."'
  },
  {
    t: 'The story is a lie.',
    t_vi: 'Nhưng câu chuyện đó là một lời nói dối.'
  },
  {
    t: 'Breathe out slow, let the water take your breath like a thief taking only what is in your pockets, and wait.',
    t_vi: 'Hãy thở ra thật chậm, để nước lấy đi hơi thở của bạn giống như một tên trộm chỉ lấy những gì có trong túi bạn, rồi chờ đợi.'
  },
  {
    t: 'The story ends.',
    t_vi: 'Câu chuyện ấy sẽ kết thúc.'
  },
  {
    t: 'It always ends.',
    t_vi: 'Nó luôn kết thúc.'
  },
  {
    t: 'And what is left after the story is just you, and the sea, and a cold so clean it feels like being rinsed.',
    t_vi: 'Và sau khi câu chuyện ấy kết thúc, thứ còn lại chỉ là bạn, biển cả, và cái lạnh trong trẻo đến mức khiến bạn cảm thấy như vừa được gột rửa.'
  },
  {
    t: 'The morning after her divorce was final, the water was two degrees and honest.',
    t_vi: 'Buổi sáng sau khi cuộc ly hôn của cô chính thức kết thúc, nước biển chỉ có hai độ và vô cùng thành thật.'
  },
  {
    t: 'She stood on the sand in her swimsuit and wool hat, and the sea did not care about her settlement, her solicitors, her signatures.',
    t_vi: 'Cô đứng trên bãi cát trong bộ đồ bơi và chiếc mũ len, còn biển chẳng quan tâm đến thỏa thuận ly hôn, luật sư hay những chữ ký của cô.'
  },
  {
    t: 'The sea only asked its one question, the same question every morning: are you getting in?',
    t_vi: 'Biển chỉ hỏi cô một câu duy nhất, câu hỏi vẫn luôn được đặt ra mỗi sáng: "Bạn có bước xuống không?"'
  },
  {
    t: 'She got in.',
    t_vi: 'Cô bước xuống.'
  },
  {
    t: 'The cold closed over her like a door.',
    t_vi: 'Cái lạnh khép lại quanh cô như một cánh cửa.'
  },
  {
    t: 'And inside it there was nothing to do but be exactly, entirely, where she was — no forward, no backward, just the burn and the breathe and the body doing what nine years had taught it, which was to stay.',
    t_vi: 'Và bên trong làn nước ấy, cô chẳng còn điều gì phải làm ngoài việc hoàn toàn ở đúng nơi mình đang đứng — không tiến về phía trước, không quay lại phía sau, chỉ có cảm giác lạnh buốt, từng nhịp thở và cơ thể đang làm điều mà chín năm đã dạy nó: ở lại.'
  },
  {
    t: 'She swam out past the breakers and floated on her back and looked at the grey sky and laughed, out loud, alone, because the water was freezing and the sky was dull and everything was, for no good reason, absolutely, stubbornly all right.',
    t_vi: 'Cô bơi qua khỏi những con sóng vỗ bờ, nằm ngửa nổi trên mặt nước, nhìn lên bầu trời xám và bật cười thành tiếng, một mình. Bởi vì nước thì lạnh buốt, bầu trời thì u ám, nhưng chẳng vì một lý do cụ thể nào, mọi thứ vẫn hoàn toàn, bướng bỉnh mà ổn cả.'
  },
],
    audio_url: 'https://archive.org/download/lapril2019/lapril2019_08_riis_es.mp3',
    choices: null,
    is_premium: false,
    likes: 3610,
    plays: 16980,
    admin_status: 'published',
  },
  {
    id: 'the-cartographer-of-small-things',
    title: {
      en: "The Cartographer of Small Things",
      vi: "Người Bản đồ Của Những Điều Nhỏ bé"
    },
    author: {
      en: "Devon Marsh",
      vi: "Devon Marsh"
    },
    category: 'Literary',
    moods: ['relaxed'],
    minutes: 13,
    cover_hue: 165,
    content: [
  {
    t: 'My father mapped things no one had thought to map.',
    t_vi: 'Cha tôi lập bản đồ cho những thứ mà chưa ai từng nghĩ đến việc ghi lại.'
  },
  {
    t: 'The seven benches of Harbor Park, ranked by view.',
    t_vi: 'Bảy chiếc ghế ở công viên Harbor, được xếp hạng theo tầm nhìn đẹp nhất.'
  },
  {
    t: 'The puddle on Coronation Street that dried last, shaped — he swore — like Portugal.',
    t_vi: 'Vũng nước trên phố Coronation khô cuối cùng, có hình dáng — ông quả quyết như vậy — giống như đất nước Bồ Đào Nha.'
  },
  {
    t: 'The exact spot where the church bell sound bounced off the bakery wall and back, so that if you stood there at noon you heard yourself rung like a bell.',
    t_vi: 'Vị trí chính xác nơi âm thanh chuông nhà thờ bật lại từ bức tường tiệm bánh rồi vọng về, để nếu bạn đứng ở đó vào buổi trưa, bạn sẽ nghe chính mình như được ngân vang thành tiếng chuông.'
  },
  {
    t: 'He was a surveyor by trade, and the council maps of roads and sewers paid for our bread.',
    t_vi: 'Nghề nghiệp của ông là kỹ sư trắc địa, và những bản đồ đường sá, cống rãnh cho hội đồng thành phố đã giúp gia đình tôi có tiền mua bánh mì.'
  },
  {
    t: 'But his real atlas lived in a green ledger, alphabetical, cross-referenced, absurd.',
    t_vi: 'Nhưng cuốn tập bản đồ thật sự của ông lại nằm trong một quyển sổ màu xanh, được sắp xếp theo bảng chữ cái, liên kết chéo, và kỳ lạ đến mức chẳng giống ai.'
  },
  {
    t: 'Yawning spots, best.',
    t_vi: 'Những nơi thích hợp nhất để ngáp dài.'
  },
  {
    t: 'Echoes.',
    t_vi: 'Những âm thanh vọng lại.'
  },
  {
    t: 'Light, patchy, where the chestnut tree fails in June.',
    t_vi: 'Những khoảng ánh sáng loang lổ, nơi cây dẻ không thể che nắng vào tháng Sáu.'
  },
  {
    t: 'After he died, I did not open the ledger for a long time.',
    t_vi: 'Sau khi ông qua đời, tôi đã không mở cuốn sổ ấy trong một thời gian rất dài.'
  },
  {
    t: 'Grief makes maps of everything, and all its maps show the same place.',
    t_vi: 'Nỗi đau tạo ra bản đồ cho mọi thứ, nhưng tất cả những bản đồ ấy đều chỉ về cùng một nơi.'
  },
  {
    t: 'But one gray afternoon I took it down, and opened it at B, and read:',
    t_vi: 'Nhưng vào một buổi chiều xám xịt, tôi lấy nó xuống, mở đến chữ B và đọc:'
  },
  {
    t: 'Bench, harbor, third. Facing the ferry.',
    t_vi: 'Ghế, bến cảng, chiếc thứ ba. Hướng mặt về phía phà.'
  },
  {
    t: 'Repaired 4 May (wobble, left leg).',
    t_vi: 'Đã sửa ngày 4 tháng 5 (bị lung lay, chân trái).'
  },
  {
    t: 'Best heard conversation in town — the woman at the flower stall telling the same joke every market day, and the whole queue pretending it is new.',
    t_vi: 'Nơi nghe được cuộc trò chuyện hay nhất thị trấn — người phụ nữ ở quầy hoa kể cùng một câu chuyện cười vào mỗi ngày họp chợ, và cả hàng người đều giả vờ như lần đầu được nghe.'
  },
  {
    t: 'I went, of course.',
    t_vi: 'Tất nhiên, tôi đã đến đó.'
  },
  {
    t: 'I sat on the third bench.',
    t_vi: 'Tôi ngồi trên chiếc ghế thứ ba.'
  },
  {
    t: 'The ferry came and went.',
    t_vi: 'Chiếc phà đến rồi lại rời đi.'
  },
  {
    t: 'The flower stall woman told the joke, and the queue laughed like it was new,',
    t_vi: 'Người phụ nữ ở quầy hoa kể câu chuyện cười ấy, và cả hàng người bật cười như thể đó là lần đầu họ nghe thấy.'
  },
  {
    t: 'And I understood that I was sitting inside my father map, inside his attention,',
    t_vi: 'Và tôi hiểu rằng mình đang ngồi bên trong tấm bản đồ của cha, bên trong sự chú ý mà ông dành cho thế giới.'
  },
  {
    t: 'And that attention — not roads, not sewers — had been his real profession all along.',
    t_vi: 'Và sự chú ý ấy — chứ không phải đường sá hay cống rãnh — mới chính là nghề nghiệp thật sự của ông suốt cuộc đời.'
  },
  {
    t: 'I keep the ledger going now.',
    t_vi: 'Giờ đây tôi tiếp tục viết tiếp cuốn sổ ấy.'
  },
  {
    t: 'New entries in my hand, next to his.',
    t_vi: 'Những dòng mới bằng nét chữ của tôi, nằm bên cạnh nét chữ của ông.'
  },
  {
    t: 'Puddle, Coronation St — smaller this year.',
    t_vi: 'Vũng nước, phố Coronation — nhỏ hơn năm nay.'
  },
  {
    t: 'Bench, third — wobble gone; miss it.',
    t_vi: 'Ghế thứ ba — không còn lung lay nữa; tôi lại nhớ cảm giác ấy.'
  },
  {
    t: 'The light where the chestnut tree fails in June — fails again, reliably.',
    t_vi: 'Khoảng ánh sáng nơi cây dẻ không che được nắng vào tháng Sáu — năm nay vẫn vậy, một cách quen thuộc.'
  },
  {
    t: 'Somewhere in the overlap of our two handwritings there is a country neither of us ever surveyed alone, and I get to live in it.',
    t_vi: 'Ở đâu đó trong phần giao nhau giữa hai nét chữ của chúng tôi tồn tại một vùng đất mà không ai trong chúng tôi từng có thể tự mình khảo sát, và tôi được sống trong vùng đất ấy.'
  },
  {
    t: 'Last summer a stranger sat down beside me on the third bench, pointed at the bakery wall, and asked if I had ever noticed the echo at noon.',
    t_vi: 'Mùa hè năm ngoái, một người xa lạ ngồi xuống bên cạnh tôi trên chiếc ghế thứ ba, chỉ vào bức tường tiệm bánh và hỏi liệu tôi đã từng nhận ra tiếng vọng lúc giữa trưa chưa.'
  },
  {
    t: 'There is a whole map of this town like that, I said, and his eyes went wide, and there are now three of us keeping it.',
    t_vi: 'Tôi nói: "Có cả một tấm bản đồ của thị trấn này như thế." Mắt anh ấy mở lớn đầy kinh ngạc, và giờ đây đã có ba người chúng tôi cùng gìn giữ nó.'
  },
],
    audio_url: 'https://archive.org/download/lapril2019/lapril2019_09_riis_es.mp3',
    choices: [
      {
        prompt: 'The narrator…',
        options: [
          { label: 'Continues the ledger alone', to: 3 },
          { label: 'Shares the ledger with a stranger', to: 4 },
        ],
      },
    ],
    is_premium: false,
    likes: 4460,
    plays: 18990,
    admin_status: 'published',
  },
  {
    id: 'seven-minutes-in-the-sauna',
    title: {
      en: "Seven Minutes in the Sauna",
      vi: "Bảy Phút Trong Phòng Xông Hơi"
    },
    author: {
      en: "Heikki Salo",
      vi: "Heikki Salo"
    },
    category: 'Feel-Good',
    moods: ['relaxed', 'sleepy'],
    minutes: 6,
    cover_hue: 28,
   content: [
  {
    t: 'In Finland, disputes are settled in the sauna.',
    t_vi: 'Ở Phần Lan, những bất đồng được giải quyết trong phòng xông hơi sauna.'
  },
  {
    t: 'Not arguments — disputes.',
    t_vi: 'Không phải những cuộc cãi vã — mà là những mâu thuẫn cần được hóa giải.'
  },
  {
    t: 'The difference matters.',
    t_vi: 'Sự khác biệt ấy rất quan trọng.'
  },
  {
    t: 'An argument wants a winner.',
    t_vi: 'Một cuộc tranh cãi thường muốn có người thắng.'
  },
  {
    t: 'A dispute just wants to be finished, and heat finishes things that talking cannot.',
    t_vi: 'Còn một mối bất hòa chỉ muốn được khép lại, và sức nóng có thể giải quyết những điều mà lời nói không thể.'
  },
  {
    t: 'Take Väinö and Eero, who had not spoken since the boat incident of 1987.',
    t_vi: 'Hãy nhìn Väinö và Eero, hai người đã không nói chuyện với nhau kể từ sự cố chiếc thuyền năm 1987.'
  },
  {
    t: 'Thirty years of silence, conducted over the same pier, the same lake, the same fishing spots, with the icy precision of two men who had memorized exactly where not to look.',
    t_vi: 'Ba mươi năm im lặng diễn ra trên cùng một bến tàu, cùng một hồ nước, cùng những địa điểm câu cá quen thuộc, với sự lạnh lùng chính xác của hai người đàn ông đã ghi nhớ rõ mình không nên nhìn về phía nào.'
  },
  {
    t: 'It was Eero nephew who engineered it.',
    t_vi: 'Chính cháu trai của Eero đã sắp xếp mọi chuyện.'
  },
  {
    t: 'Booked the lakeside sauna, told them both six o clock, separate doors, told them nothing else.',
    t_vi: 'Cậu đặt phòng sauna bên hồ, nói với cả hai rằng sáu giờ tối hãy đến, mỗi người một cửa riêng, và không nói thêm bất cứ điều gì.'
  },
  {
    t: 'At six-oh-five they found themselves on the same bench, towels around them, in a room too small for the silences to hide in.',
    t_vi: 'Đến sáu giờ năm phút, họ phát hiện mình đang ngồi trên cùng một băng ghế, quấn khăn quanh người, trong một căn phòng quá nhỏ để những sự im lặng có thể tiếp tục ẩn náu.'
  },
  {
    t: 'The stove hissed.',
    t_vi: 'Chiếc lò khẽ xì hơi.'
  },
  {
    t: 'Steam rose.',
    t_vi: 'Hơi nước bốc lên.'
  },
  {
    t: 'Seven minutes passed, which is the sauna own unit of time, longer than a clock minute and shorter than a grudge.',
    t_vi: 'Bảy phút trôi qua — đó là đơn vị thời gian riêng của sauna, dài hơn một phút trên đồng hồ nhưng ngắn hơn một mối hận.'
  },
  {
    t: 'The boat leaked, Eero said at last.',
    t_vi: 'Cuối cùng, Eero lên tiếng: "Chiếc thuyền bị rò nước."'
  },
  {
    t: 'From the first summer.',
    t_vi: '"Ngay từ mùa hè đầu tiên."'
  },
  {
    t: 'I knew. I knew and I let you buy half of it anyway.',
    t_vi: '"Tôi biết. Tôi biết chuyện đó nhưng vẫn để cậu mua một nửa nó."'
  },
  {
    t: 'Väinö looked at the coals for a while.',
    t_vi: 'Väinö nhìn vào những viên than nóng một lúc lâu.'
  },
  {
    t: 'We were nineteen, he said.',
    t_vi: '"Khi đó chúng ta mới mười chín tuổi," ông nói.'
  },
  {
    t: 'The boat was a ruin.',
    t_vi: '"Chiếc thuyền ấy đúng là một đống đổ nát."'
  },
  {
    t: 'The fish were lies.',
    t_vi: '"Những con cá chúng ta kể cũng chỉ là lời nói dối."'
  },
  {
    t: 'Best summer I ever had.',
    t_vi: '"Nhưng đó là mùa hè tuyệt nhất mà tôi từng có."'
  },
  {
    t: 'He threw water on the rocks, and the steam went up between them like something being released.',
    t_vi: 'Ông đổ nước lên những viên đá nóng, và hơi nước bốc lên giữa họ như một điều gì đó cuối cùng cũng được giải thoát.'
  },
  {
    t: 'Your turn to throw.',
    t_vi: '"Đến lượt cậu đổ nước rồi."'
  },
  {
    t: 'They stayed in the sauna two hours.',
    t_vi: 'Họ ở trong phòng sauna suốt hai giờ.'
  },
  {
    t: 'The boat incident of 1987 is now referenced only as a navigation warning:',
    t_vi: 'Giờ đây, sự cố chiếc thuyền năm 1987 chỉ còn được nhắc đến như một lời cảnh báo khi định hướng:'
  },
  {
    t: 'Any disagreement, they say, can be survived with enough steam, one honest sentence, and a nephew willing to meddle.',
    t_vi: '"Bất kỳ bất đồng nào cũng có thể vượt qua nếu có đủ hơi nóng, một câu nói thật lòng, và một người cháu sẵn sàng xen vào chuyện của người khác."'
  },
],
    audio_url: 'https://archive.org/download/lapril2019/lapril2019_10_riis_es.mp3',
    choices: null,
    is_premium: false,
    likes: 3180,
    plays: 13560,
    admin_status: 'published',
  },
  {
  id: 'the-night-market-blooms',
  title: {
  en: "The Night Market Blooms",
  vi: "Khu Chợ Đêm Nở Hoa",
},
  author: {
    en: "Khong Thi Thu Huyen",
    vi: "Khổng Thị Thu Huyền"
  },
  category: 'Fantasy',
  moods: ['happy', 'romantic'],
  minutes: 9,
  cover_hue: 300,
  content: [
    {
      t: 'The night market opens only when the moon is bright enough to read by, and only in the street that was not there yesterday.',
      t_vi: 'Khu chợ đêm chỉ mở cửa khi ánh trăng đủ sáng để đọc sách, và chỉ xuất hiện trên con phố mà ngày hôm qua còn chưa tồn tại.'
    },
    {
      t: 'You will know it by the lanterns: they are not hanging from anything. They simply stand in the air, at whatever height suits them, and they lean in when you talk, like good listeners.',
      t_vi: 'Bạn sẽ nhận ra nơi ấy nhờ những chiếc đèn lồng: chúng không treo trên bất cứ thứ gì. Chúng lơ lửng trong không trung ở độ cao tùy thích và hơi nghiêng về phía bạn mỗi khi bạn cất lời, như những người biết lắng nghe.'
    },
    {
      t: 'The first stall sells bottled sounds. Real ones — the specific squeak of a school bus door in 1994, your dog nails on the kitchen floor, one uncategorized comfort that the vendor swears is the sound of a place you have not been yet. Keep it sealed until you need it.',
      t_vi: 'Gian hàng đầu tiên bán những âm thanh được đóng trong chai. Là âm thanh thật — tiếng cửa xe buýt trường học kẽo kẹt năm 1994, tiếng móng chú chó của bạn gõ trên nền bếp, hay một cảm giác bình yên không thể gọi tên mà người bán khẳng định là âm thanh của một nơi bạn chưa từng đặt chân tới. Hãy giữ kín chiếc chai cho đến khi bạn thật sự cần nó.'
    },
    {
      t: 'Two stalls down, a woman repairs goodbyes. Bring her the one that went wrong — the last phone call, the airport hug, the thing you actually meant when you said something smaller — and she will unpick the stitching and re-sew it, and for a fee she will even deliver it, though the delivery methods are her own and cannot be tracked.',
      t_vi: 'Cách đó hai gian hàng có một người phụ nữ chuyên sửa chữa những lời tạm biệt. Hãy mang đến cho bà lời chia tay còn dang dở — cuộc gọi cuối cùng, cái ôm ở sân bay hay điều bạn thật sự muốn nói nhưng lại chỉ nói được một phần. Bà sẽ tháo từng đường chỉ rồi khâu lại cẩn thận. Nếu trả thêm phí, bà còn có thể gửi lời chia tay ấy đến đúng người, theo cách mà chẳng ai có thể lần theo được.'
    },
    {
      t: 'In the middle of the market there is a carousel with no horses. Instead it holds the hours you wish had lasted longer. One ride, once a visit. Choose slowly. The trick — ask anyone — is not to pick the biggest hour. It is to pick the one small enough to fit again inside a Tuesday.',
      t_vi: 'Giữa khu chợ là một vòng quay ngựa gỗ không có ngựa. Thay vào đó, nó lưu giữ những khoảnh khắc mà bạn ước giá như kéo dài thêm một chút. Mỗi lần đến chợ chỉ được ngồi một lượt. Hãy chọn thật chậm. Bí quyết — ai ở đây cũng sẽ nói vậy — không phải là chọn khoảnh khắc lớn lao nhất, mà là chọn một khoảnh khắc đủ nhỏ để một ngày bình thường cũng có thể chứa đựng nó.'
    },
    {
      t: 'And if a boy with a paper umbrella offers to show you the street that leads out of the market — the one with wet asphalt and sodium lights and your own front door at the end of it — go with him. That is the whole secret of the night market: it is not hiding from you. It is just making sure you will be glad to go home.',
      t_vi: 'Và nếu một cậu bé cầm chiếc ô giấy ngỏ ý dẫn bạn ra con đường rời khỏi khu chợ — con đường với mặt nhựa còn ướt, ánh đèn vàng và cánh cửa nhà bạn ở cuối lối — hãy đi cùng cậu ấy. Đó chính là bí mật của khu chợ đêm: nó chưa từng trốn tránh bạn. Nó chỉ muốn chắc chắn rằng khi trở về, bạn sẽ thật sự vui vì được về nhà.'
    }
  ],
  audio_url: 'https://archive.org/download/lapril2019/lapril2019_11_riis_es.mp3',
  choices: null,
  is_premium: false,
  likes: 5890,
  plays: 27330,
  admin_status: 'published',
},
  {
    id: 'training-the-storm',
    title: {
      en: "Training the Storm",
      vi: "Huấn Luyện Cơn Bão"
    },
    author: {
      en: "Captain Bea Ruiz",
      vi: "Chỉ huy Bea Ruiz"
    },
    category: 'Adventure',
    moods: ['motivated'],
    minutes: 10,
    cover_hue: 205,
    content: [
  {
    t: 'You cannot train the storm. Everyone on the island knows this.',
    t_vi: 'Bạn không thể huấn luyện cơn bão. Ai trên hòn đảo này cũng biết điều đó.'
  },
  {
    t: 'You train for the storm, which is a different animal entirely, and the difference is the whole of survival.',
    t_vi: 'Bạn chỉ có thể rèn luyện để đối phó với cơn bão, và đó là một chuyện hoàn toàn khác. Sự khác biệt ấy chính là toàn bộ bí quyết để sinh tồn.'
  },
  {
    t: 'Mila trained hers the way her mother had trained hers: every March, the same drill.',
    t_vi: 'Mila chuẩn bị cho cơn bão của mình giống cách mẹ cô từng làm: mỗi tháng Ba, luôn là cùng một bài diễn tập.'
  },
  {
    t: 'Water for nine days.',
    t_vi: 'Nước đủ dùng trong chín ngày.'
  },
  {
    t: 'Batteries by the door, taped to a cross so they could tell at a glance if any went missing.',
    t_vi: 'Pin được đặt cạnh cửa, dán thành hình chữ thập để chỉ cần nhìn qua là có thể biết liệu có viên nào bị thiếu hay không.'
  },
  {
    t: 'The shutters drilled twice a year, not because the screws moved, but because hands forget slower than they rust.',
    t_vi: 'Cửa chớp được tập tháo lắp hai lần mỗi năm, không phải vì những con ốc bị lỏng, mà vì đôi tay quên chậm hơn tốc độ chúng bị rỉ sét.'
  },
  {
    t: 'The girl from the mainland, the one who filmed everything, asked her once why they practiced when the last bad storm was six years gone.',
    t_vi: 'Cô gái từ đất liền, người luôn quay lại mọi thứ, từng hỏi Mila tại sao họ vẫn luyện tập khi cơn bão dữ dội gần nhất đã xảy ra cách đây sáu năm.'
  },
  {
    t: 'Mila handed her the shutter crank and said,',
    t_vi: 'Mila đưa cho cô gái chiếc tay quay cửa chớp và nói:'
  },
  {
    t: 'The storm does not remember the last one.',
    t_vi: '"Cơn bão không nhớ lần trước nó đã xảy ra thế nào."'
  },
  {
    t: 'That is its advantage.',
    t_vi: '"Đó là lợi thế của nó."'
  },
  {
    t: 'The drill is how we remember it for the sea.',
    t_vi: '"Bài diễn tập là cách chúng ta ghi nhớ thay cho biển cả."'
  },
  {
    t: 'When the storm finally came — and it came in April, out of season, out of spite — the island did not need a meeting.',
    t_vi: 'Khi cơn bão cuối cùng cũng đến — và nó đến vào tháng Tư, trái mùa, như thể cố tình thách thức — hòn đảo không cần một cuộc họp nào cả.'
  },
  {
    t: 'Hands remembered.',
    t_vi: 'Đôi tay đã nhớ phải làm gì.'
  },
  {
    t: 'Shutters swung.',
    t_vi: 'Những cánh cửa chớp được đóng lại.'
  },
  {
    t: 'Water stood in ordered rows where water usually wins by chaos.',
    t_vi: 'Những thùng nước được xếp thành hàng ngay ngắn ở nơi mà nước thường chiến thắng bằng sự hỗn loạn.'
  },
  {
    t: 'The girl filmed the whole thing, but what she filmed, though she did not know it, was not a storm:',
    t_vi: 'Cô gái quay lại toàn bộ sự việc, nhưng điều cô ghi lại, dù chính cô không nhận ra, không phải là một cơn bão:'
  },
  {
    t: 'It was thirty years of ordinary Tuesdays, stacked up like sandbags, holding.',
    t_vi: 'Mà là ba mươi năm của những ngày thứ Ba bình thường, được xếp chồng lên nhau như những bao cát, âm thầm chống đỡ.'
  },
  {
    t: 'Afterward, the radio asked Mila how the island had stayed so calm.',
    t_vi: 'Sau đó, đài phát thanh hỏi Mila làm thế nào mà hòn đảo có thể giữ được sự bình tĩnh đến vậy.'
  },
  {
    t: 'We were not calm, she said.',
    t_vi: '"Chúng tôi không hề bình tĩnh," cô nói.'
  },
  {
    t: 'We were busy.',
    t_vi: '"Chúng tôi chỉ đang bận làm việc."'
  },
  {
    t: 'There is a difference, and the difference is training.',
    t_vi: '"Đó là hai điều khác nhau, và sự khác biệt ấy chính là việc luyện tập."'
  },
  {
    t: 'Then she went home, put the kettle on, and slept the sleep of a woman whose hands had known exactly what to do, and had done it.',
    t_vi: 'Sau đó cô trở về nhà, đặt ấm nước lên bếp, và ngủ một giấc ngủ bình yên của một người phụ nữ mà đôi tay đã biết chính xác phải làm gì, và đã thực hiện điều đó.'
  },
],
    audio_url: 'https://archive.org/download/lapril2019/lapril2019_12_riis_es.mp3',
    choices: null,
    is_premium: true,
    likes: 3720,
    plays: 14880,
    admin_status: 'published',
  },
  {
    id: 'letters-to-a-signal',
title: {
  en: "Letters to a Signal",
  vi: "Những Lá Thư Gửi Theo Tín Hiệu",
},
    author: {
      en: "Dang Thu Trang",
      vi: "Đặng Thư Trang"
    },
    category: 'Sci-Fi',
    moods: ['romantic'],
    minutes: 11,
    cover_hue: 240,
    content: [
  {
    t: 'The observatory kept its letters in the basement, addressed to stars that no longer existed.',
    t_vi: 'Đài quan sát cất giữ những lá thư trong tầng hầm, gửi đến những vì sao vốn đã không còn tồn tại.'
  },
  {
    t: 'Not Undeliverable — the postal service had long ago given up on off-world addresses.',
    t_vi: 'Không phải là "không thể gửi được" — dịch vụ bưu chính đã từ lâu từ bỏ những địa chỉ ngoài Trái Đất.'
  },
  {
    t: 'These were letters people chose to send anyway, at forty light-years of delay, to someone who was, by now, a memory in the sky.',
    t_vi: 'Đây là những lá thư mà con người vẫn lựa chọn gửi đi, dù phải mất bốn mươi năm ánh sáng để đến nơi, gửi tới một người mà giờ đây có lẽ chỉ còn là ký ức giữa bầu trời.'
  },
  {
    t: 'Signe job was to log them.',
    t_vi: 'Công việc của Signe là ghi chép lại chúng.'
  },
  {
    t: 'Sender, target, date, weight of paper.',
    t_vi: 'Người gửi, người nhận, ngày gửi, trọng lượng của tờ giấy.'
  },
  {
    t: 'She did not read them.',
    t_vi: 'Cô không đọc chúng.'
  },
  {
    t: 'That was the rule, and she kept it for two years, until the letter arrived addressed to a star that had never had a name — just coordinates, and a handwritten note in the margin: She will know where she lives.',
    t_vi: 'Đó là quy tắc, và cô đã giữ nguyên nó suốt hai năm, cho đến khi một lá thư được gửi đến một vì sao chưa từng có tên — chỉ có tọa độ, cùng một dòng chữ viết tay ở bên lề: "Cô ấy sẽ biết nơi mình thuộc về."'
  },
  {
    t: 'The rule cracked.',
    t_vi: 'Quy tắc ấy đã bị phá vỡ.'
  },
  {
    t: 'She read the first line, meaning only to check the address.',
    t_vi: 'Cô đọc dòng đầu tiên, ban đầu chỉ với ý định kiểm tra địa chỉ.'
  },
  {
    t: 'Dear Asha, I know you left forty years ago, which means by now you have arrived, which means somewhere on that new world it is a morning, and I hope it is a good one.',
    t_vi: '"Asha thân mến, tôi biết em đã rời đi bốn mươi năm trước, nghĩa là giờ đây có lẽ em đã đến nơi, nghĩa là ở đâu đó trên thế giới mới ấy đang là một buổi sáng, và tôi hy vọng đó là một buổi sáng thật đẹp."'
  },
  {
    t: 'I am not writing to bring you back.',
    t_vi: '"Tôi viết lá thư này không phải để đưa em quay trở lại."'
  },
  {
    t: 'I am writing so the sky between us has one warm thing in it.',
    t_vi: '"Tôi viết để khoảng trời giữa chúng ta có thêm một điều ấm áp."'
  },
  {
    t: 'Signe filed the letter under coordinates instead of names, which was against procedure,',
    t_vi: 'Signe lưu lá thư theo tọa độ thay vì tên người, điều này trái với quy trình,'
  },
  {
    t: 'And then started a second ledger, which was entirely against procedure, of letters that deserved a longer trip than the archive.',
    t_vi: 'và sau đó cô bắt đầu một cuốn sổ thứ hai — hoàn toàn trái với quy định — để ghi lại những lá thư xứng đáng có một hành trình dài hơn là chỉ nằm trong kho lưu trữ.'
  },
  {
    t: 'They say the observatory basement holds forty thousand undelivered goodbyes.',
    t_vi: 'Người ta nói tầng hầm của đài quan sát chứa bốn mươi nghìn lời tạm biệt chưa bao giờ được gửi đến nơi cần đến.'
  },
  {
    t: 'Signe knows better.',
    t_vi: 'Nhưng Signe biết rõ hơn thế.'
  },
  {
    t: 'There is not one goodbye in the building.',
    t_vi: 'Không có một lời tạm biệt nào trong tòa nhà này cả.'
  },
  {
    t: 'She has read enough of them now to be sure: every letter down there is a hello, delayed.',
    t_vi: 'Giờ đây cô đã đọc đủ nhiều để chắc chắn rằng: mỗi lá thư ở dưới đó đều là một lời chào, chỉ là bị trì hoãn mà thôi.'
  },
  {
    t: 'Every one.',
    t_vi: 'Tất cả chúng đều như vậy.'
  },
  {
    t: 'And the sky between us, she has decided, is warmer than it looks.',
    t_vi: 'Và Signe tin rằng, khoảng trời giữa chúng ta ấm áp hơn vẻ ngoài của nó rất nhiều.'
  },
],
    audio_url: 'https://archive.org/download/lapril2019/lapril2019_13_riis_es.mp3',
    choices: null,
    is_premium: false,
    likes: 4290,
    plays: 19770,
    admin_status: 'published',
  },
];
