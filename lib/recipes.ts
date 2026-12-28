import { Recipe } from "./types";

export const recipes: Recipe[] = [
  {
    id: "1", slug: "mansaf", title: "المنسف الأردني", originalTitle: "Mansaf",
    country: "الأردن", countryCode: "JO", region: "الكرك والبادية الأردنية",
    category: "أطباق رئيسية", description: "طبق أردني تقليدي من اللحم والجميد والأرز ويقدم على خبز الشراك.",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=1200",
    prepMinutes: 30, cookMinutes: 150, servings: 6, difficulty: "متوسط",
    ingredients: [
      { name: "لحم غنم", amount: "1.5 كغم", substitutes: ["لحم عجل (يتغير الطعم ووقت الطهي)"] },
      { name: "جميد سائل", amount: "1 لتر", substitutes: ["جميد كرات منقوع ومخلوط بالماء", "لبن جميد جاهز؛ النكهة تختلف"] },
      { name: "أرز", amount: "3 أكواب", substitutes: ["أرز بسمتي أو أرز متوسط الحبة"] },
      { name: "خبز شراك", amount: "حسب الحاجة", substitutes: ["خبز مرقوق رقيق"] },
      { name: "لوز أو صنوبر", amount: "نصف كوب", substitutes: ["فستق حلبي أو حذف المكسرات"] }
    ],
    steps: [
      { title: "سلق اللحم", description: "ضع اللحم في قدر مع الماء واتركه حتى يغلي، أزل الرغوة ثم أضف المنكهات واتركه حتى ينضج." },
      { title: "تحضير الجميد", description: "سخّن الجميد على نار هادئة مع التحريك المستمر. أضف قليلاً من مرق اللحم تدريجياً حتى يصل للقوام المناسب." },
      { title: "طبخ الأرز", description: "اغسل الأرز واطبخه بالطريقة المعتادة حتى ينضج وتنفصل حباته." },
      { title: "التقديم", description: "ضع خبز الشراك ثم الأرز واللحم واسكب الجميد وزيّن بالمكسرات المحمصة." }
    ],
    tips: ["حرّك الجميد باستمرار حتى لا يلتصق.", "قدّم الجميد ساخناً.", "تختلف طريقة المنسف من منطقة لأخرى."]
    ,tags: ["أردني", "لحم", "جميد", "أرز"]
  },
  {
    id: "2", slug: "pizza-margherita", title: "بيتزا مارغريتا", originalTitle: "Pizza Margherita",
    country: "إيطاليا", countryCode: "IT", region: "نابولي", category: "مخبوزات",
    description: "بيتزا نابولية كلاسيكية بالطماطم والموزاريلا والريحان.",
    image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=1200",
    prepMinutes: 25, cookMinutes: 12, servings: 2, difficulty: "متوسط",
    ingredients: [
      { name: "دقيق", amount: "300 غرام", substitutes: ["دقيق خبز؛ قد يحتاج ماءً أكثر"] },
      { name: "ماء فاتر", amount: "190 مل", substitutes: ["لا يوصى باستبداله"] },
      { name: "خميرة", amount: "3 غرام", substitutes: ["خميرة فورية بكمية مناسبة"] },
      { name: "صلصة طماطم", amount: "نصف كوب", substitutes: ["طماطم مهروسة ومصفاة"] },
      { name: "جبنة موزاريلا", amount: "150 غرام", substitutes: ["جبنة بيتزا قليلة الرطوبة؛ النتيجة تختلف"] },
      { name: "ريحان", amount: "أوراق قليلة", substitutes: ["أوريغانو بكمية صغيرة"] }
    ],
    steps: [
      { title: "تحضير العجين", description: "اخلط الدقيق والماء والخميرة والملح واعجن حتى تحصل على عجينة ناعمة. اتركها تختمر." },
      { title: "تشكيل البيتزا", description: "افرد العجين برفق واترك الحافة أكثر سماكة." },
      { title: "إضافة المكونات", description: "وزع صلصة الطماطم والموزاريلا وأوراق الريحان." },
      { title: "الخبز", description: "اخبز في فرن شديد الحرارة حتى تتحمر الحواف وتذوب الجبنة." }
    ],
    tips: ["لا تكثر من الصلصة حتى لا تصبح العجينة رطبة.", "سخّن صينية الخبز مسبقاً."]
    ,tags: ["إيطالي", "بيتزا", "جبنة", "نباتي"]
  },
  {
    id: "3", slug: "chicken-biryani", title: "برياني الدجاج", originalTitle: "Chicken Biryani",
    country: "الهند", countryCode: "IN", region: "حيدر آباد", category: "أطباق رئيسية",
    description: "أرز عطري متبل مع الدجاج والبهارات والزعفران.",
    image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=1200",
    prepMinutes: 30, cookMinutes: 55, servings: 5, difficulty: "متوسط",
    ingredients: [
      { name: "دجاج", amount: "1 كغم", substitutes: ["أفخاذ دجاج أو دجاج منزوع العظم"] },
      { name: "أرز بسمتي", amount: "3 أكواب", substitutes: ["أرز طويل الحبة؛ قد يختلف وقت النقع والطهي"] },
      { name: "لبن زبادي", amount: "كوب", substitutes: ["لبن يوناني مخفف بقليل من الماء"] },
      { name: "بصل", amount: "2 حبة", substitutes: ["بصل مجفف بكمية أقل"] },
      { name: "بهارات برياني", amount: "ملعقتان", substitutes: ["خلطة غارام ماسالا مع كمون وهيل وقرفة"] }
    ],
    steps: [
      { title: "تتبيل الدجاج", description: "اخلط الدجاج مع اللبن والبهارات والملح واتركه 30 دقيقة على الأقل في الثلاجة." },
      { title: "تحمير البصل", description: "حمّر البصل حتى يصبح ذهبياً ثم احتفظ بجزء منه للتزيين." },
      { title: "طهي الدجاج", description: "أضف الدجاج إلى القدر واطهه حتى يقترب من النضج." },
      { title: "إضافة الأرز", description: "أضف الأرز المنقوع والمصفى والماء المناسب، ثم غطّ القدر حتى ينضج الأرز والدجاج تماماً." }
    ],
    tips: ["لا تفرط في تقليب الأرز.", "تأكد من نضج الدجاج بالكامل."]
    ,tags: ["هندي", "دجاج", "أرز", "بهارات"]
  },
  {
    id: "4", slug: "sushi-roll", title: "لفائف السوشي", originalTitle: "Sushi Rolls",
    country: "اليابان", countryCode: "JP", region: "مناطق متعددة", category: "أطباق رئيسية",
    description: "أرز متبل بالخل يلف مع الخضار أو السمك ومكونات متنوعة.",
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=1200",
    prepMinutes: 35, cookMinutes: 20, servings: 3, difficulty: "متقدم",
    ingredients: [
      { name: "أرز سوشي", amount: "2 كوب", substitutes: ["أرز قصير الحبة لزج؛ لا تستخدم الأرز طويل الحبة"] },
      { name: "خل أرز", amount: "4 ملاعق كبيرة", substitutes: ["خل أبيض مخفف مع قليل من السكر والملح"] },
      { name: "أوراق نوري", amount: "4 أوراق", substitutes: ["ورق الصويا؛ يختلف الطعم"] },
      { name: "خيار", amount: "حبة", substitutes: ["أفوكادو أو جزر"] },
      { name: "سمك مناسب للسوشي", amount: "حسب الرغبة", substitutes: ["جمبري مطهو أو خضار"] }
    ],
    steps: [
      { title: "طبخ الأرز", description: "اغسل الأرز واطبخه حسب تعليمات نوعه ثم اتركه يهدأ." },
      { title: "تتبيل الأرز", description: "اخلط خل الأرز مع السكر والملح وقلّبه مع الأرز برفق." },
      { title: "لف السوشي", description: "افرد الأرز على ورقة النوري وأضف الحشوة ثم لفها بإحكام." },
      { title: "التقطيع", description: "قطّع اللفافة بسكين حاد ورطب النصل بين القطعات." }
    ],
    tips: ["استخدم سمكاً مخصصاً للأكل النيئ من مصدر موثوق أو اختر حشوة مطهوة.", "لا تضغط على الأرز بقوة."]
    ,tags: ["ياباني", "أرز", "سمك"]
  },
  {
    id: "5", slug: "tacos", title: "تاكو اللحم", originalTitle: "Beef Tacos",
    country: "المكسيك", countryCode: "MX", region: "مناطق متعددة", category: "أطباق رئيسية",
    description: "خبز تورتيلا صغير محشو باللحم المتبل والخضار والصلصات.",
    image: "https://images.unsplash.com/photo-1551506605-5e2f2f5b2c7b?w=1200",
    prepMinutes: 15, cookMinutes: 20, servings: 4, difficulty: "سهل",
    ingredients: [
      { name: "لحم مفروم", amount: "500 غرام", substitutes: ["دجاج مفروم أو فاصولياء مطهوة"] },
      { name: "خبز تورتيلا", amount: "8 قطع", substitutes: ["خبز عربي صغير رقيق؛ النتيجة ليست تقليدية"] },
      { name: "طماطم", amount: "حبتان", substitutes: ["صلصة سالسا جاهزة"] },
      { name: "خس", amount: "كوب", substitutes: ["ملفوف مقطع"] },
      { name: "كمون وبابريكا", amount: "حسب الرغبة", substitutes: ["خلطة توابل تاكو جاهزة"] }
    ],
    steps: [
      { title: "طهي اللحم", description: "حمّر اللحم في مقلاة ثم أضف التوابل واطهه حتى ينضج." },
      { title: "تجهيز الحشوة", description: "قطّع الطماطم والخس وجهز الصلصة." },
      { title: "تسخين الخبز", description: "سخّن التورتيلا سريعاً في مقلاة جافة." },
      { title: "التقديم", description: "ضع اللحم والخضار والصلصة داخل التورتيلا وقدّم مباشرة." }
    ],
    tips: ["لا تملأ التورتيلا أكثر من اللازم.", "أضف الليمون والكزبرة حسب الذوق."]
    ,tags: ["مكسيكي", "لحم", "سريع"]
  },
  {
    id: "6", slug: "moroccan-tagine", title: "طاجن الدجاج المغربي", originalTitle: "Chicken Tagine",
    country: "المغرب", countryCode: "MA", region: "مناطق متعددة", category: "أطباق رئيسية",
    description: "دجاج مطهو ببطء مع البصل والليمون المصير والزيتون والتوابل.",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1200",
    prepMinutes: 20, cookMinutes: 65, servings: 4, difficulty: "متوسط",
    ingredients: [
      { name: "دجاج", amount: "1 كغم", substitutes: ["أفخاذ الدجاج"] },
      { name: "بصل", amount: "2 حبة", substitutes: ["كراث؛ النكهة تختلف"] },
      { name: "زيتون", amount: "نصف كوب", substitutes: ["يمكن حذفه"] },
      { name: "ليمون مصير", amount: "حبة", substitutes: ["قشر ليمون مع قليل من عصيره؛ ليس مطابقاً"] },
      { name: "زنجبيل وكركم", amount: "ملعقة صغيرة من كل منهما", substitutes: ["خلطة توابل مغربية مناسبة"] }
    ],
    steps: [
      { title: "تتبيل الدجاج", description: "تبّل الدجاج بالزنجبيل والكركم والملح والفلفل." },
      { title: "طهي البصل", description: "اطهِ البصل في الزيت حتى يلين ثم أضف الدجاج." },
      { title: "الطهي البطيء", description: "أضف كمية قليلة من الماء وغطّ القدر حتى ينضج الدجاج." },
      { title: "إضافة الليمون والزيتون", description: "أضف الليمون المصير والزيتون واترك النكهات تمتزج عدة دقائق." }
    ],
    tips: ["الطهي الهادئ يساعد على تركيز النكهة.", "اضبط الملح بعد إضافة الزيتون."]
    ,tags: ["مغربي", "دجاج", "طاجن"]
  }
];

export const countries = [
  { name: "الأردن", code: "JO", continent: "آسيا" },
  { name: "إيطاليا", code: "IT", continent: "أوروبا" },
  { name: "الهند", code: "IN", continent: "آسيا" },
  { name: "اليابان", code: "JP", continent: "آسيا" },
  { name: "المكسيك", code: "MX", continent: "أمريكا الشمالية" },
  { name: "المغرب", code: "MA", continent: "أفريقيا" },
  { name: "فرنسا", code: "FR", continent: "أوروبا" },
  { name: "تركيا", code: "TR", continent: "آسيا وأوروبا" },
  { name: "الصين", code: "CN", continent: "آسيا" },
  { name: "البرازيل", code: "BR", continent: "أمريكا الجنوبية" },
  { name: "مصر", code: "EG", continent: "أفريقيا" },
  { name: "الولايات المتحدة", code: "US", continent: "أمريكا الشمالية" },
  { name: "إسبانيا", code: "ES", continent: "أوروبا" },
  { name: "اليونان", code: "GR", continent: "أوروبا" },
  { name: "تايلاند", code: "TH", continent: "آسيا" }
];