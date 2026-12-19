/**
 * Verified public content only.
 *
 * Source: the public Facebook profile
 * https://www.facebook.com/people/Oussama-Blidi/61597407325403/
 * Last checked: 19 December 2026.
 *
 * The profile, post and comments below were read from the public page.
 * There are no invented programmes, statements, photos or testimonials here.
 * Only the single post that is publicly visible without logging in is included.
 */

const PROFILE_ID = "61597407325403";

export const site = {
  facebook: `https://www.facebook.com/profile.php?id=${PROFILE_ID}`,
  facebookHandle: "Oussama Blidi",
  followers: "523",
  postsSource:
    "https://www.facebook.com/permalink.php?story_fbid=pfbid02QjpxFJb8Dax9FwztByBfagfq1EqxNPFmwGtkdvdCd5i6LGpypoaZv78hcxYWdXFil&id=61597407325403",
};

export const posts = [
  {
    id: "congrats-hamza-chouihi",
    slug: "felicitations-hamza-chouihi",
    category: "congratulations",
    date: "2026-12-14",
    source: site.postsSource,
    title: {
      ar: "تهنئة السيد حمزة شويحي بمناسبة انتخابه رئيسًا للمجلس الشعبي الولائي",
      fr: "Félicitations à M. Hamza Chouihi, élu président de l’Assemblée populaire de wilaya",
    },
    excerpt: {
      ar: "أتقدم إليكم بأخلص التهاني وأصدق التبريكات بمناسبة انتخابكم رئيساً للمجلس الشعبي الولائي، ونيلكم ثقة زميلاتكم وزملائكم المنتخَبين في هذه العهدة التأسيسية الهامة.",
      fr: "Je vous adresse mes plus sincères félicitations à l’occasion de votre élection à la présidence de l’Assemblée populaire de wilaya et de la confiance que vous ont accordée vos collègues élus en ce premier mandat important.",
    },
    salutation: {
      ar: "إلى السيد المحترم، #حمزة_شويحي  رئيس المجلس الشعبي الولائي لولاية قصر البخاري،",
      fr: "À Monsieur Hamza Chouihi, président de l’Assemblée populaire de wilaya de Ksar El Boukhari,",
    },
    body: {
      ar: [
        "أتقدم إليكم بأخلص التهاني وأصدق التبريكات بمناسبة انتخابكم رئيساً للمجلس الشعبي الولائي، ونيلكم ثقة زميلاتكم وزملائكم المنتخَبين في هذه العهدة التأسيسية الهامة.",
        "وإذ نبارك لكم هذه المسؤولية النبيلة، نؤكد لكم تمام جاهزيتنا للعمل الجماعي المخلص والتنسيق المؤسساتي الفاعل، وضعاً لمصلحة مواطني بلدياتنا الـ 21 فوق كل اعتبار، وسعياً لتحقيق تنمية متوازنة ترتقي بتطلعات ولايتنا الفتية.",
        "متمنياً لكم دوام التوفيق والنجاح في قيادة أشغال المجلس وسداد الخطى.",
      ],
      fr: [
        "Je vous adresse mes plus sincères félicitations et mes vœux les plus chaleureux à l’occasion de votre élection à la présidence de l’Assemblée populaire de wilaya et de la confiance que vous ont accordée vos collègues élus en ce premier mandat important.",
        "Tout en vous félicitant pour cette noble responsabilité, nous vous assurons de notre entière disponibilité pour un travail collectif sincère et une coordination institutionnelle efficace, plaçant l’intérêt des citoyens de nos 21 communes au-dessus de toute autre considération, et œuvrant pour un développement équilibré à la hauteur des aspirations de notre jeune wilaya.",
        "En vous souhaitant plein succès et une bonne conduite des travaux de l’Assemblée.",
      ],
    },
    pullQuote: {
      ar: "وضعاً لمصلحة مواطني بلدياتنا الـ 21 فوق كل اعتبار",
      fr: "Placer l’intérêt des citoyens de nos 21 communes au-dessus de toute autre considération.",
    },
    signature: {
      ar: "عضو المجلس الشعبي الولائي: السيد #بليدي_أسامة",
      fr: "Membre de l’Assemblée populaire de wilaya : M. Blidi Oussama",
    },
  },
];

/**
 * Real comments published under the post above. Arabic text is reproduced
 * as written by each commenter; French versions are faithful translations.
 */
export const comments = [
  {
    id: "c1",
    name: "Abdou Boundouk",
    date: "2026-12-15",
    text: {
      ar: "اسامة انسان طيب ويستاهل اكثر",
      fr: "Oussama est une personne au grand cœur, il mérite encore plus.",
    },
  },
  {
    id: "c2",
    name: "Houssem Ziane",
    date: "2026-12-14",
    text: {
      ar: "نسأل الله العلي القدير أن يوفقكما في تأدية مهامكما و تدارك كل ما ضاع",
      fr: "Que Dieu le Tout-Puissant vous accorde, à tous les deux, d’accomplir vos missions et de rattraper tout ce qui a été perdu.",
    },
  },
  {
    id: "c3",
    name: "Hicham Chinwi",
    date: "2026-12-14",
    text: {
      ar: "كل التوفيق إن شاء الله",
      fr: "Tout le succès, si Dieu le veut.",
    },
  },
  {
    id: "c4",
    name: "Mustapha Chetouane",
    date: "2026-12-14",
    text: {
      ar: "كل التوفيق اخي اسامة",
      fr: "Bon courage, mon frère Oussama.",
    },
  },
];
