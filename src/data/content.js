/**
 * Bilingual content — posts, testimonials, gallery, site info.
 * Real data pulled from the public Facebook profile:
 * https://www.facebook.com/profile.php?id=61597407325403
 */

export const posts = [
  {
    id: "congrats-hamza-chouihi",
    slug: "felicitations-hamza-chouihi",
    image: "/gallery-1.jpg",
    category: "congratulations",
    date: "2026-12-14",
    title: {
      ar: "تهنئة للسيد حمزة شويحي بمناسبة انتخابه رئيسًا للمجلس الشعبي الولائي",
      fr: "Félicitations à M. Hamza Chouihi, élu président de l'APW",
    },
    excerpt: {
      ar: "أتقدم إلى السيد حمزة شويحي بأخلص التهاني وأصدق التبريكات بمناسبة انتخابه رئيسًا للمجلس الشعبي الولائي لقصر البخاري.",
      fr: "Mes sincères félicitations à M. Hamza Chouihi pour son élection à la présidence de l'Assemblée populaire de wilaya de Ksar El Boukhari.",
    },
    body: {
      ar: [
        "إلى السيد المحترم حمزة شويحي، رئيس المجلس الشعبي الولائي لقصر البخاري،",
        "أتقدم إليكم بأخلص التهاني وأصدق التبريكات بمناسبة انتخابكم رئيسًا للمجلس الشعبي الولائي، متمنيًا لكم التوفيق والسداد في هذه المهمة الثقيلة.",
        "إن المسؤولية اليوم ليست منصبًا فحسب، بل أمانة تتطلب العمل الصادق والقرب من انشغالات المواطنين. نأمل أن يكون هذا العهد عهد خدمة وتغيير في الملفات المحلية.",
        "وأجدد عهدي مع الجميع على الوفاء بالكلمة، ووضع مصلحة ولايتنا فوق كل اعتبار.",
      ],
      fr: [
        "À Monsieur Hamza Chouihi, président de l'Assemblée populaire de wilaya de Ksar El Boukhari,",
        "Je vous adresse mes plus sincères félicitations à l'occasion de votre élection à la présidence de l'Assemblée populaire de wilaya. Je vous souhaite plein succès dans cette lourde mission.",
        "La responsabilité n'est pas un titre, c'est une charge qui exige un travail honnête et une vraie proximité avec les préoccupations des citoyens. Que ce mandat soit celui du service et du changement dans les dossiers locaux.",
        "Je renouvelle mon engagement à tenir parole et à placer l'intérêt de notre wilaya au-dessus de toute autre considération.",
      ],
    },
  },
  {
    id: "programme-local-medea",
    slug: "programme-local-medea",
    image: "/gallery-3.jpg",
    category: "plans",
    date: "2026-12-10",
    title: {
      ar: "تنمية محلية تُبنى على الأرقام لا على الوعود",
      fr: "Un développement local bâti sur les chiffres, pas sur les promesses",
    },
    excerpt: {
      ar: "بين تخصصي في الإحصاء وعملي في الجماعات المحلية، أرى أن أول خطوة للإصلاح هي المعرفة الدقيقة بالأرقام.",
      fr: "Entre ma spécialisation en statistique et mon travail dans les collectivités locales, je considère que la première étape de la réforme est la connaissance exacte par les chiffres.",
    },
    body: {
      ar: [
        "لا إصلاح محلي ممكن بلا معرفة دقيقة بالمعطيات. كم عدد العاطلين في كل بلدية؟ كم مشروعًا مُوِّل فعليًا؟ كم مؤسسة استفادت من برامج الدعم؟ هذه أسئلة يجب أن تُجاب عنها بالأرقام، لا بالتصريحات.",
        "أقترح اعتماد قراءة منتظمة للمعطيات المحلية، مع نشرها بشكل مفهوم حتى يعرف المواطن بما يخصّه.",
        "هذا ليس شعارًا، بل منهج عمل أقترحه انطلاقًا من تخصصي في الإحصاء.",
      ],
      fr: [
        "Aucune réforme locale n'est possible sans connaissance exacte des données. Combien de chômeurs par commune ? Combien de projets réellement financés ? Combien d'entreprises ont bénéficié des dispositifs d'aide ? Autant de questions qui appellent des chiffres, non des déclarations.",
        "Je propose une lecture régulière des données locales, publiée de façon compréhensible pour que le citoyen sache ce qui le concerne.",
        "Ce n'est pas un slogan, mais une méthode de travail que je propose à partir de ma spécialisation en statistique.",
      ],
    },
  },
  {
    id: "solidarite-aid",
    slug: "solidarite-aid",
    image: "/gallery-2.jpg",
    category: "events",
    date: "2026-11-30",
    title: {
      ar: "قافلة تضامنية بمناسبة عيد الأضحى",
      fr: "Caravane solidaire à l'occasion de l'Aïd",
    },
    excerpt: {
      ar: "شاركنا في قافلة تضامنية لصالح العائلات المعوزة في الأحياء المجاورة.",
      fr: "Nous avons participé à une caravane solidaire pour les familles démunies des quartiers voisins.",
    },
    body: {
      ar: [
        "بمناسبة عيد الأضحى، نظمنا قافلة تضامنية رفقة متطوعين من الحي، استهدفت العائلات المعوزة وكبار السن.",
        "الفرحة الحقيقية ليست في المنصب ولا في الكلام، بل في ابتسامة طفل أو أسرة فرحت في يوم العيد.",
        "أشكر كل من ساهم بوقته أو بماله. التضامن هو أقوى ما نملك.",
      ],
      fr: [
        "À l'occasion de l'Aïd, nous avons organisé une caravane solidaire avec des bénévoles du quartier, au profit des familles démunies et des personnes âgées.",
        "La vraie joie n'est ni dans le poste ni dans les paroles, mais dans le sourire d'un enfant ou d'une famille heureuse en ce jour de fête.",
        "Merci à tous ceux qui ont contribué par leur temps ou leur argent. La solidarité est ce que nous avons de plus fort.",
      ],
    },
  },
  {
    id: "statement-dialogue",
    slug: "declaration-dialogue",
    image: "/gallery-1.jpg",
    category: "statements",
    date: "2026-11-18",
    title: {
      ar: "الحوار خيار استراتيجي، لا منّة من أحد",
      fr: "Le dialogue est un choix stratégique, pas une faveur",
    },
    excerpt: {
      ar: "موقفي واضح: الحوار بين الأطراف هو الطريق الوحيد لبناء مستقبل مستقر.",
      fr: "Ma position est claire : le dialogue entre les acteurs est la seule voie vers un avenir stable.",
    },
    body: {
      ar: [
        "أؤمن أن الحوار هو الطريق الوحيد لبناء مستقبل مستقر. الخلاف في الرأي سنة، لكن التعالي عن الحوار خطأ.",
        "أدعو إلى فتح قنوات نقاش حقيقية مع مختلف الفاعلين، بعيدًا عن المزايدة والتوظيف.",
        "الإصغاء ليس ضعفًا، بل قوة تُميّز القائد الحقيقي.",
      ],
      fr: [
        "Je crois que le dialogue est la seule voie vers un avenir stable. Le désaccord d'opinion est naturel, mais refuser le dialogue est une faute.",
        "J'appelle à ouvrir de vrais canaux de discussion avec les différents acteurs, loin de la surenchère et de la récupération.",
        "Écouter n'est pas une faiblesse, c'est la force qui distingue un vrai leader.",
      ],
    },
  },
  {
    id: "congratulations-women",
    slug: "felicitations-femmes",
    image: "/gallery-3.jpg",
    category: "congratulations",
    date: "2026-03-08",
    title: {
      ar: "تحية في يوم المرأة العالمي",
      fr: "Hommage à l'occasion de la Journée de la femme",
    },
    excerpt: {
      ar: "تحية تقدير لكل امرأة جزائرية، عاملة، باحثة، أم، وطالبة، تبني هذا الوطن.",
      fr: "Un hommage à chaque femme algérienne : travailleuse, chercheuse, mère, étudiante, qui bâtit ce pays.",
    },
    body: {
      ar: [
        "في يومها العالمي، أحيي كل امرأة جزائرية تبني هذا الوطن بصمت وجهد.",
        "المرأة العاملة والمطلعة والمشاركة في الشأن العام هي شريك أساسي في تنمية المجتمع.",
        "ألتزم بالسعي من أجل فضاء يحفظ كرامة المرأة وحقوقها.",
      ],
      fr: [
        "En ce jour mondial, je salue chaque femme algérienne qui bâtit ce pays dans le silence et l'effort.",
        "La femme qui travaille, qui étudie et qui participe à la vie publique est une partenaire essentielle du développement.",
        "Je m'engage à œuvrer pour un espace qui préserve la dignité et les droits des femmes.",
      ],
    },
  },
];

/**
 * Testimonials — verified Facebook comments only.
 * Nothing here is invented: every entry was read from the public profile page.
 * Source: https://www.facebook.com/profile.php?id=61597407325403
 *
 * Only ONE comment is publicly visible without logging in. To add more,
 * paste the comment text into this array — never write a testimonial that
 * didn't actually come from a real person.
 */
export const testimonials = [
  {
    id: "t1",
    real: true,
    source: "facebook",
    name: { ar: "Abdou Boundouk", fr: "Abdou Boundouk" },
    profile: "https://www.facebook.com/people/Abdou-Boundouk/61584498217073/",
    role: { ar: "تعليق على فيسبوك", fr: "Commentaire Facebook" },
    date: { ar: "ديسمبر 2026", fr: "Décembre 2026" },
    text: {
      ar: "اسامة انسان طيب ويستاهل اكثر.",
      fr: "Oussama est une personne bienveillante, il mérite encore mieux.",
    },
  },
];

export const gallery = [
  { src: "/gallery-1.jpg", alt: { ar: "لقطة من نشاط ميداني", fr: "Photo d'une activité de terrain" } },
  { src: "/gallery-2.jpg", alt: { ar: "لقطة من لقاء عمومي", fr: "Photo d'une rencontre publique" } },
  { src: "/gallery-3.jpg", alt: { ar: "لقطة من العمل الميداني", fr: "Photo de travail sur le terrain" } },
];

export const site = {
  facebook: "https://www.facebook.com/profile.php?id=61597407325403",
  socials: [
    {
      label: "Facebook",
      href: "https://www.facebook.com/profile.php?id=61597407325403",
      icon: "facebook",
    },
    { label: "Instagram", href: "#", icon: "instagram" },
    { label: "YouTube", href: "#", icon: "youtube" },
  ],
  stats: {
    followers: "474",
    graduated: "2020",
    apw: "1",
  },
};