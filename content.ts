// ★ サイトの文章はすべてここ。日本語(ja)と英語(en)を同じ順番で書き換えてください。
// メールアドレスが決まったら下に入力（空のあいだは「準備中」と表示されます）
export const CONTACT_EMAIL: string = "";

const ja = {
  nav: ["わたしたちについて", "絵本", "ビジョン", "活動", "メンバー", "参加する"],
  hero: {
    title: "人権を、 ちょっとだけ みんなに 近づけよう。",
    sub: "世界人権宣言を、子どもにもわかる、楽しいかたちで。",
    lead: "UDHR for KIDSは、世界人権宣言の30条を絵本で伝える、学生主体のプロジェクトです。",
    b1: "プロジェクトを見る", b2: "わたしたちのビジョン",
    tag: "すべての子どもに、人権を。", coverAlt: "絵本『ぼくらのじんけん』の表紙",
  },
  about: {
    h: "わたしたちについて",
    p: [
      "UDHR for KIDSは、Saya Mori と Shiho Sakurai の2人が立ち上げた、学生主体のプロジェクトです。",
      "2人とも帰国子女。Sayaはアメリカで過ごした幼少期に、仲の良かった友人が肌の色を理由にいじめられるのを見ました。Shihoはアメリカの中学校で、アジア人だからと嫌な名前で呼ばれました。",
      "別々の経験、同じ問い。人権が守られていない現実を目の当たりにしてきた2人は、子どもたちが人権を知るきっかけをつくりたいと考えました。",
    ],
    whyH: "なぜ子どもの人権教育？",
    why: "人権は、生まれながらにすべての人が持つもの。だからこそ、早い時期に「自分にも、まわりのみんなにも権利がある」と知ることが大切だと考えています。",
  },
  project: {
    h: "わたしたちの絵本", book: "『ぼくらのじんけん』（日本語 × English）",
    cards: [
      { t: "世界人権宣言ってなに？", d: "1948年12月10日に国連総会で採択された、すべての人が生まれながらに持つ基本的人権・尊厳・平等を示した宣言。全30条。" },
      { t: "なぜ絵本に？", d: "条文は抽象的で難しく、子どもには届きにくい。「宣言されている」ことと「理解されている」ことは別だと気づきました。" },
      { t: "どうやって伝える？", d: "小学校高学年を主な対象に、高校生の視点から、イラストとストーリーで30条をわかりやすく描きます。" },
    ],
    ph: ["サンプルイラスト（準備中）", "サンプルページ（準備中）"],
    progH: "制作状況", prog: "いま：絵本を制作中。完成を目指しています。",
  },
  vision: {
    h: "絵本の、その先へ", lead: "絵本を作ることが、ゴールじゃない。",
    items: ["学校での人権教育", "教育委員会との連携", "子ども向けワークショップ", "教材づくり", "志を同じくする団体との協働", "若い世代が人権に関わる機会づくり"],
    quote: "一人一人の人権が尊重される世の中を実現したい。",
  },
  activities: {
    h: "活動",
    items: [
      { tag: "制作", t: "絵本の制作", d: "2人で会議を重ね、大学の教授の方々に監修をいただきながら制作中。" },
      { tag: "発信", t: "ピッチ登壇", d: "つくばスタートアップパークで3回登壇し、ビジョンを発信。" },
      { tag: "資金", t: "クラウドファンディング", d: "CAMPFIREで目標40万円に挑戦。全国から48.5万円（目標の約121%）のご支援をいただきました。" },
      { tag: "連携", t: "大人の方との連携", d: "先生や大人に相談し、つくば市長からの応援メッセージもいただきました。" },
      { tag: "掲載", t: "メディア掲載", d: "小学館「Steenz」の「気になる10代名鑑」で紹介されました。" },
    ],
  },
  members: {
    h: "メンバー", photo: "写真", role: "役割：（ここに入力）",
    people: [
      { n: "Saya Mori", d: "アメリカで過ごした幼少期、友人が肌の色でいじめられたことが原点。「同じ人間なのに、なぜ？」という問いから参加しました。" },
      { n: "Shiho Sakurai", d: "アメリカの中学校で、アジア人だからと嫌な名前で呼ばれた経験から。「なぜ違いで苦しまないといけないの？」という問いから参加しました。" },
    ],
  },
  join: {
    h: "いっしょに、つくろう", lead: "学校・先生・団体・個人の方、どなたでも歓迎です。",
    cards: [
      { t: "学校・先生・教育機関", d: "授業やワークショップでの活用について、お話ししませんか。" },
      { t: "団体・協力してくださる方", d: "教材づくりやイベントを、いっしょに。" },
      { t: "応援してくださる方", d: "活動を知って、まわりに広げてください。" },
    ],
    ch: "お問い合わせ", ph: "メールアドレスは準備中です。", go: "お問い合わせ先へ",
  },
  footer: "すべての子どもに、人権を。",
};

const en: typeof ja = {
  nav: ["About", "Book", "Vision", "Activities", "Members", "Join us"],
  hero: {
    title: "Making Human Rights a Little More Accessible to Everyone.",
    sub: "Making the Universal Declaration of Human Rights understandable, creative, and accessible for the next generation.",
    lead: "UDHR for KIDS is a student-led project that turns the 30 articles of the UDHR into a picture book.",
    b1: "Discover Our Project", b2: "Our Vision",
    tag: "Human Rights for Every Child.", coverAlt: "Cover of our picture book “Bokura no Jinken”",
  },
  about: {
    h: "About Us",
    p: [
      "UDHR for KIDS is a student-led project started by Saya Mori and Shiho Sakurai.",
      "We both grew up between cultures. As a child in the US, Saya saw a close friend bullied because of skin color. At her middle school in the US, Shiho was called hurtful names because she is Asian.",
      "Different experiences, the same question. Having seen human rights go unprotected, we wanted to give children a way to learn about them.",
    ],
    whyH: "Why children’s human rights education?",
    why: "Human rights belong to everyone from birth. That is why we believe it matters to learn early that you have rights, and so does everyone around you.",
  },
  project: {
    h: "Our Picture Book", book: "“Bokura no Jinken” (Japanese × English)",
    cards: [
      { t: "What is the UDHR?", d: "A declaration adopted by the UN General Assembly on December 10, 1948, setting out the basic rights, dignity and equality every person is born with. 30 articles." },
      { t: "Why a picture book?", d: "The articles are abstract and hard for children. A right being declared is not the same as it being understood." },
      { t: "How do we tell it?", d: "For upper elementary readers, we draw the 30 articles through illustrations and stories, from a high school student’s point of view." },
    ],
    ph: ["Sample illustration (coming soon)", "Sample page (coming soon)"],
    progH: "Progress", prog: "Now: the picture book is in production. We are aiming to finish it.",
  },
  vision: {
    h: "Beyond the Book", lead: "Making a book is not the goal.",
    items: ["Human rights education in schools", "Working with Boards of Education", "Workshops for children", "More educational materials", "Collaborating with like-minded organizations", "Opportunities for young people to engage"],
    quote: "We want a world where every person’s human rights are respected.",
  },
  activities: {
    h: "Activities",
    items: [
      { tag: "Making", t: "Picture book production", d: "We meet regularly and are making the book with supervision from university professors." },
      { tag: "Outreach", t: "Pitch events", d: "We presented our vision three times at Tsukuba Startup Park." },
      { tag: "Funding", t: "Crowdfunding", d: "On CAMPFIRE we aimed for ¥400,000 and received ¥485,000 (about 121%) in support from across Japan." },
      { tag: "Collaboration", t: "Working with adults", d: "We consulted teachers and adults, and received a message of support from the Mayor of Tsukuba." },
      { tag: "Press", t: "Media", d: "Featured in Shogakukan’s “Steenz” (10代名鑑 section)." },
    ],
  },
  members: {
    h: "Members", photo: "Photo", role: "Role: (to be added)",
    people: [
      { n: "Saya Mori", d: "As a child in the US she saw a friend bullied for skin color. The question “we’re all human, so why?” brought her here." },
      { n: "Shiho Sakurai", d: "At her US middle school she was called hurtful names for being Asian. The question “why should anyone suffer for being different?” brought her here." },
    ],
  },
  join: {
    h: "Let’s Make It Together", lead: "Schools, teachers, organizations and individuals are all welcome.",
    cards: [
      { t: "Schools, teachers & institutions", d: "Let’s talk about using the book in classes and workshops." },
      { t: "Organizations & collaborators", d: "Let’s make materials and events together." },
      { t: "Supporters", d: "Learn about our work and help spread the word." },
    ],
    ch: "Contact", ph: "Our email address is coming soon.", go: "Go to contact",
  },
  footer: "Human Rights for Every Child.",
};

export const content = { ja, en };
