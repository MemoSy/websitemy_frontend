export interface ClientTestimonial {
  id: string;
  projectId: string;
  name: string;
  projectName: string;
  image: string;
  imagePosition?: string;
  imageSize?: string;
  badgeText?: string;
  comment: string;
  rating: number;
}

export const clientTestimonials: ClientTestimonial[] = [
  {
    id: "1",
    projectId: "alaa-almasri",
    name: "آلاء المصري",
    projectName: "منصة التمكين المهني",
    image: "/images/co/lll.webp",
    imagePosition: "center 10%",
    imageSize: "78% auto",
    badgeText: "تجربة ممتازة",
    comment: "تجربتي في تصميم وبرمجة موقعي كانت ممتازة؛ إذ تميز التصميم بالبساطة العالية المناسبة لسلوك الزوار، ومنحتني البرمجة تحكماً كاملاً عبر لوحة قيادة سهلة وغير معقدة. كما أظهر الفريق مرونة كبيرة في تلبية الطلبات والتعديلات، لنصل إلى نتيجة نهائية تتمثل في موقع مميز حقاً يتجاوز مجرد كونه موقعاً تقليدياً.",
    rating: 5,
  },
  {
    id: "2",
    projectId: "comprevende",
    name: "براء بيطار",
    projectName: "Comprevende",
    image: "/images/co/bb.webp",
    imagePosition: "center 22%",
    badgeText: "تجربة ممتازة",
    comment: " تجربة ممتازة في تطوير منصة comprevende الخاصة بنا. الموقع سريع وسهل الاستخدام ، واستجاب الفريق لكل متطلباتنا التقنية بمرونة واحترافية عالية ",
    rating: 4.8,
  },
  {
    id: "3",
    projectId: "emar-home",
    name: "محمد قنطار",
    projectName: "إعمار للتصميم الداخلي",
    image: "/images/co/mm.jpg",
    badgeText: "عمل متقن",
    comment: "كمكتب تصميم داخلي، كان يهمنا جداً أن يعكس موقعنا الجمالية، والنتيجة كانت موقعاً أنيقاً يستعرض مشاريعنا بأفضل صورة مع لوحة تحكم سهلة وواضحة.",
    rating: 4.7,
  },
  {
    id: "4",
    projectId: "arabia-swim",
    name: "الكابتن عمران",
    projectName: "أكاديمية أرابيا للسباحة",
    image: "/images/co/ss.webp",
    badgeText: "شكراً محمود",
    comment: "الموقع الجديد ساهم بشكل كبير في تسهيل تواصل المتدربين معنا. واجهة عرض البرامج الرياضية والتسجيل فيها واضحة، وعكس الروح الرياضية للأكاديمية.",
    rating: 5,
  },
  {
    id: "5",
    projectId: "pro-camz",
    name: "احمد الفارس",
    projectName: "Pro Camz",
    image: "/images/co/kk.webp",
    badgeText: "عمل رائع",
    comment: "أداء المتجر الإلكتروني أصبح أكثر سلاسة بعد التصميم الجديد. سرعة تصفح المنتجات وتصنيف المعدات الاحترافية ساعدت عملائنا على إتمام الشراء بخطوات بسيطة.",
    rating: 4.5,
  },
  {
    id: "6",
    projectId: "gold-cup",
    name: "NIYAZI",
    projectName: "جولد كاب - كاسة ذهبية",
    image: "/images/co/nn.jpg",
    badgeText: "إبداع مميز",
    comment: "Web sitesi tasarımı markamıza harika bir görsel kimlik kazandırıyor.  Gerçekten mükemmel bir çalışma ",

    rating: 4.3,
  },
];
