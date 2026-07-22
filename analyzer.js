/* ============================================
   Farmcy — Skin Analysis Engine
   ============================================ */

const AnalysisEngine = (() => {

  /* ─── Knowledge Base ─── */
  const SKIN_DB = {
    acne: {
      nameAr: 'حب الشباب والشوائب',
      nameEn: 'Acne & Blemishes',
      causes: [
        'زيادة إفراز الغدد الدهنية (الزهم) مما يؤدي لانسداد المسام',
        'تراكم خلايا الجلد الميتة داخل بصيلات الشعر',
        'نمو بكتيريا (C. acnes) في البيئة الدهنية المحتبسة',
        'التقلبات الهرمونية وخاصة أثناء البلوغ أو الدورة الشهرية',
        'استخدام منتجات تسد المسام (Comedogenic)'
      ],
      ingredients: [
        { nameAr: 'حمض الساليسيليك', nameEn: 'Salicylic Acid (BHA)', icon: '🧪', benefit: 'يخترق الدهون وينظف المسام من الداخل' },
        { nameAr: 'بنزويل بيروكسايد', nameEn: 'Benzoyl Peroxide', icon: '💊', benefit: 'مضاد بكتيري قوي يقتل بكتيريا حب الشباب' },
        { nameAr: 'نياسيناميد', nameEn: 'Niacinamide (B3)', icon: '✨', benefit: 'ينظم إنتاج الدهون ويقلل الالتهاب والاحمرار' },
        { nameAr: 'حمض الأزلايك', nameEn: 'Azelaic Acid', icon: '🌿', benefit: 'مضاد للبكتيريا ويفتح آثار الحبوب' }
      ],
      routineMorning: [
        { step: 'غسول لطيف', detail: 'غسول يحتوي على حمض الساليسيليك 0.5%-2%' },
        { step: 'تونر مهدئ', detail: 'تونر بالنياسيناميد أو الألوفيرا' },
        { step: 'سيروم نياسيناميد 10%', detail: 'لتنظيم الدهون وتقليل المسام' },
        { step: 'مرطب خفيف خالي من الزيوت', detail: 'جل مرطب Oil-Free غير كوميدوجينيك' },
        { step: 'واقي شمس SPF 50+', detail: 'واقي شمسي خفيف معدني أو كيميائي' }
      ],
      routineEvening: [
        { step: 'منظف مزدوج', detail: 'ميسيلار ووتر ثم غسول رغوي لطيف' },
        { step: 'علاج موضعي', detail: 'بنزويل بيروكسايد 2.5% على البثور فقط' },
        { step: 'سيروم حمض الأزلايك', detail: 'تركيز 10%-15% لمحاربة البكتيريا وتفتيح الآثار' },
        { step: 'مرطب ليلي', detail: 'مرطب خفيف يحتوي على السيراميد' }
      ],
      pharmacistNotes: [
        'يجب إجراء اختبار حساسية (Patch Test) قبل استخدام BHA أو بنزويل بيروكسايد',
        'لا يُنصح بالجمع بين بنزويل بيروكسايد والريتينول في نفس الوقت',
        'في حال عدم تحسن الحالة خلال 6-8 أسابيع، يُوصى بمراجعة طبيب جلدية',
        'تجنب العبث بالحبوب لتفادي التندب الدائم'
      ]
    },

    pigmentation: {
      nameAr: 'التصبغات وتوحيد اللون',
      nameEn: 'Pigmentation & Tone',
      causes: [
        'زيادة إنتاج الميلانين بسبب التعرض لأشعة الشمس دون حماية',
        'الالتهابات الجلدية السابقة (آثار حب الشباب أو الإصابات)',
        'التغيرات الهرمونية مثل الكلف أثناء الحمل',
        'بعض الأدوية التي تزيد حساسية الجلد للشمس',
        'الإجهاد التأكسدي والجذور الحرة'
      ],
      ingredients: [
        { nameAr: 'فيتامين سي', nameEn: 'Vitamin C (L-Ascorbic Acid)', icon: '🍊', benefit: 'مضاد أكسدة قوي يثبط إنتاج الميلانين' },
        { nameAr: 'ألفا أربوتين', nameEn: 'Alpha Arbutin', icon: '🌟', benefit: 'يمنع تكوّن التصبغات بأمان ولطف' },
        { nameAr: 'حمض الترانيكساميك', nameEn: 'Tranexamic Acid', icon: '💎', benefit: 'يعالج الكلف والتصبغات العميقة' },
        { nameAr: 'حمض الجليكوليك', nameEn: 'Glycolic Acid (AHA)', icon: '🧴', benefit: 'يقشر سطح البشرة ويسرع تجدد الخلايا' }
      ],
      routineMorning: [
        { step: 'غسول لطيف', detail: 'غسول بدرجة حموضة متوازنة (pH 5.5)' },
        { step: 'سيروم فيتامين C 15%-20%', detail: 'يُوضع على بشرة جافة قبل المرطب' },
        { step: 'سيروم ألفا أربوتين 2%', detail: 'يمكن مزجه مع فيتامين C لنتائج أفضل' },
        { step: 'مرطب مهدئ', detail: 'كريم خفيف بالنياسيناميد والسيراميد' },
        { step: 'واقي شمس SPF 50+ (ضروري جداً!)', detail: 'أهم خطوة — إعادة التطبيق كل ساعتين' }
      ],
      routineEvening: [
        { step: 'تنظيف مزدوج', detail: 'زيت منظف ثم غسول مائي' },
        { step: 'حمض الترانيكساميك', detail: 'سيروم بتركيز 3%-5% للبقع والكلف' },
        { step: 'تقشير (2-3 مرات/أسبوع)', detail: 'حمض الجليكوليك 5%-10% للتقشير اللطيف' },
        { step: 'مرطب ليلي غني', detail: 'كريم بالببتيدات وحمض الهيالورونيك' }
      ],
      pharmacistNotes: [
        'واقي الشمس هو أهم خطوة — بدونه تكون بقية الخطوات شبه عديمة الفائدة',
        'فيتامين C يتأكسد بسرعة — يجب حفظه في مكان بارد ومظلم',
        'إدخال AHA بالتدريج: ابدأ مرة/أسبوع ثم زد تدريجياً',
        'الحامل يجب أن تتجنب الهيدروكينون وبعض الأحماض — استشارة الطبيب ضرورية'
      ]
    },

    aging: {
      nameAr: 'التقدم بالعمر والملمس',
      nameEn: 'Aging & Texture',
      causes: [
        'تراجع إنتاج الكولاجين والإيلاستين الطبيعي مع العمر',
        'التعرض التراكمي للأشعة فوق البنفسجية (الشيخوخة الضوئية)',
        'فقدان حمض الهيالورونيك الطبيعي وترقق الجلد',
        'الإجهاد التأكسدي من الملوثات البيئية',
        'عوامل نمط الحياة: التدخين، قلة النوم، سوء التغذية'
      ],
      ingredients: [
        { nameAr: 'الريتينول', nameEn: 'Retinol / Retinoids', icon: '⭐', benefit: 'المعيار الذهبي — يحفز الكولاجين ويسرع تجدد الخلايا' },
        { nameAr: 'الببتيدات', nameEn: 'Peptides', icon: '🔬', benefit: 'تعزز إنتاج الكولاجين وتدعم بنية الجلد' },
        { nameAr: 'حمض الهيالورونيك', nameEn: 'Hyaluronic Acid', icon: '💧', benefit: 'يرطب بعمق ويملأ الخطوط الدقيقة' },
        { nameAr: 'فيتامين سي', nameEn: 'Vitamin C', icon: '🍊', benefit: 'يحمي من الجذور الحرة ويفتح البشرة' }
      ],
      routineMorning: [
        { step: 'غسول كريمي لطيف', detail: 'تجنب الغسول الرغوي القوي الذي يجفف البشرة' },
        { step: 'سيروم فيتامين C', detail: 'حماية مضادة للأكسدة طوال النهار' },
        { step: 'سيروم حمض الهيالورونيك', detail: 'يُوضع على بشرة رطبة لترطيب أعمق' },
        { step: 'كريم مرطب غني', detail: 'كريم بالسيراميد والببتيدات' },
        { step: 'واقي شمس SPF 50+', detail: 'الحماية من الشيخوخة الضوئية' }
      ],
      routineEvening: [
        { step: 'تنظيف مزدوج لطيف', detail: 'بلسم منظف ثم غسول كريمي' },
        { step: 'سيروم الببتيدات', detail: 'ببتيدات نحاسية أو ماتريكسيل' },
        { step: 'ريتينول (تدريجي!)', detail: 'ابدأ بـ 0.25% ثم زد لـ 0.5% بعد شهر' },
        { step: 'كريم ليلي مغذي', detail: 'كريم غني بالسيراميد وزبدة الشيا' }
      ],
      pharmacistNotes: [
        'الريتينول يُستخدم مساءً فقط ويسبب حساسية للشمس — واقي الشمس ضروري',
        'البدء بتركيز منخفض (0.25%) وزيادته تدريجياً لتقليل التهيج',
        'لا يُجمع الريتينول مع AHA/BHA في نفس الليلة (تناوب)',
        'النتائج تظهر بعد 8-12 أسبوع — الصبر مطلوب'
      ]
    },

    barrier: {
      nameAr: 'تضرر حاجز البشرة والحساسية',
      nameEn: 'Barrier & Sensitivity',
      causes: [
        'الإفراط في استخدام المقشرات والمنتجات القوية',
        'استخدام منتجات تحتوي على كحول أو عطور مهيجة',
        'تغيير منتجات العناية بشكل متكرر وعدم إعطاء البشرة وقتاً للتأقلم',
        'عوامل بيئية: هواء جاف، رياح، تلوث',
        'حالات جلدية مثل الإكزيما أو الوردية (Rosacea)'
      ],
      ingredients: [
        { nameAr: 'السيراميد', nameEn: 'Ceramides', icon: '🧱', benefit: 'تعيد بناء حاجز البشرة المتضرر' },
        { nameAr: 'السنتيلا (سيكا)', nameEn: 'Centella Asiatica (Cica)', icon: '🌱', benefit: 'تهدئ الالتهاب وتسرع شفاء الجلد' },
        { nameAr: 'البانثينول (B5)', nameEn: 'Panthenol (Vitamin B5)', icon: '💚', benefit: 'يرطب بعمق ويعزز التئام البشرة' },
        { nameAr: 'الألانتوين', nameEn: 'Allantoin', icon: '🕊️', benefit: 'يلطف ويهدئ البشرة المتهيجة' }
      ],
      routineMorning: [
        { step: 'غسول كريمي فائق اللطف', detail: 'خالي من SLS/SLES والعطور' },
        { step: 'تونر مهدئ', detail: 'ماء أرز أو تونر بالسنتيلا' },
        { step: 'سيروم مرطب', detail: 'هيالورونيك أسيد + بانثينول' },
        { step: 'كريم مرطب بالسيراميد', detail: 'كريم غني يعيد بناء الحاجز' },
        { step: 'واقي شمس معدني', detail: 'أكسيد الزنك/تيتانيوم — أقل تهييجاً' }
      ],
      routineEvening: [
        { step: 'تنظيف لطيف جداً', detail: 'ميسيلار ووتر أو بلسم منظف فقط' },
        { step: 'سيروم السنتيلا', detail: 'سيروم Cica مركز للتهدئة' },
        { step: 'كريم ليلي بالسيراميد والألانتوين', detail: 'طبقة سميكة كحاجز واقي' },
        { step: 'ترطيب إضافي (اختياري)', detail: 'Sleeping Mask أو فازلين طبي على المناطق الجافة' }
      ],
      pharmacistNotes: [
        'إيقاف جميع المقشرات والأحماض حتى يتعافى الحاجز (2-4 أسابيع)',
        'روتين بسيط جداً: غسول + مرطب + واقي شمس فقط في البداية',
        'تجنب المنتجات التي تحتوي على عطور أو كحول أو أصباغ',
        'إذا كان التهيج شديداً أو مصحوباً بطفح، يُنصح بمراجعة طبيب جلدية'
      ]
    },

    hydration: {
      nameAr: 'عدم توازن الرطوبة والدهون',
      nameEn: 'Hydration & Sebum Balance',
      causes: [
        'خلل في الحاجز الدهني يؤدي لفقدان الماء عبر الجلد (TEWL)',
        'عدم شرب كمية كافية من الماء',
        'استخدام غسول قوي يزيل الزيوت الطبيعية فتزداد الدهون تعويضياً',
        'عوامل مناخية: هواء جاف، تدفئة مركزية، تكييف هواء',
        'عدم التوازن الهرموني خاصة في البشرة المختلطة'
      ],
      ingredients: [
        { nameAr: 'حمض الهيالورونيك', nameEn: 'Hyaluronic Acid', icon: '💧', benefit: 'يجذب 1000 ضعف وزنه من الماء' },
        { nameAr: 'الجلسرين', nameEn: 'Glycerin', icon: '🫧', benefit: 'مرطب مرن يحافظ على رطوبة البشرة' },
        { nameAr: 'السكوالان', nameEn: 'Squalane', icon: '🫒', benefit: 'زيت خفيف يحاكي الزيوت الطبيعية للبشرة' },
        { nameAr: 'نياسيناميد', nameEn: 'Niacinamide', icon: '✨', benefit: 'يوازن الدهون ويقوي حاجز الرطوبة' }
      ],
      routineMorning: [
        { step: 'غسول متوازن', detail: 'جل لطيف للدهنية، كريمي للجافة' },
        { step: 'تونر مرطب', detail: 'طبقات من تونر الهيالورونيك على بشرة مبللة' },
        { step: 'سيروم نياسيناميد', detail: 'لموازنة إنتاج الدهون' },
        { step: 'مرطب حسب النوع', detail: 'جل خفيف للدهنية / كريم للجافة / لوشن للمختلطة' },
        { step: 'واقي شمس', detail: 'SPF 50+ — اختر القوام المناسب لبشرتك' }
      ],
      routineEvening: [
        { step: 'تنظيف مزدوج', detail: 'زيت + غسول مائي لإزالة كل الشوائب' },
        { step: 'سيروم هيالورونيك أسيد', detail: 'على بشرة رطبة ثم اقفل بالمرطب' },
        { step: 'زيت السكوالان', detail: '2-3 قطرات للبشرة الجافة / يُخلط مع المرطب' },
        { step: 'مرطب ليلي', detail: 'طبقة أخيرة لحبس كل الرطوبة' }
      ],
      pharmacistNotes: [
        'البشرة الدهنية تحتاج ترطيب أيضاً — الجفاف يزيد إنتاج الدهون',
        'الهيالورونيك أسيد يُوضع على بشرة مبللة ثم يُقفل بمرطب — وإلا يسحب الرطوبة',
        'شرب 8 أكواب ماء يومياً يدعم ترطيب البشرة من الداخل',
        'التقشير اللطيف مرة/أسبوع يساعد على امتصاص المرطبات بشكل أفضل'
      ]
    },

    undereye: {
      nameAr: 'مشاكل منطقة حول العين',
      nameEn: 'Under-Eye Concerns',
      causes: [
        'ترقق الجلد الطبيعي تحت العين وظهور الأوعية الدموية',
        'قلة النوم والإرهاق المزمن',
        'احتباس السوائل والتورم صباحاً',
        'عوامل وراثية تؤثر على لون المنطقة',
        'الحساسية والفرك المتكرر للعين',
        'التعرض للشاشات لفترات طويلة'
      ],
      ingredients: [
        { nameAr: 'الكافيين', nameEn: 'Caffeine', icon: '☕', benefit: 'ينشط الدورة الدموية ويقلل الانتفاخ' },
        { nameAr: 'الببتيدات', nameEn: 'Peptides', icon: '🔬', benefit: 'تحفز الكولاجين وتقوي بنية الجلد الرقيق' },
        { nameAr: 'فيتامين K', nameEn: 'Vitamin K', icon: '💚', benefit: 'يقوي الأوعية الدموية ويخفف الهالات' },
        { nameAr: 'ريتينول مخفف', nameEn: 'Retinol (Low %)', icon: '⭐', benefit: 'يزيد سمك الجلد تدريجياً ويقلل التجاعيد' }
      ],
      routineMorning: [
        { step: 'كريم عين بالكافيين', detail: 'يُربت بلطف بإصبع البنصر — لا تفرك!' },
        { step: 'سيروم ببتيدات للعين', detail: 'يوضع قبل الكريم لتعزيز المفعول' },
        { step: 'واقي شمس حول العين', detail: 'نظارة شمسية + واقي شمسي مخصص للعين' }
      ],
      routineEvening: [
        { step: 'إزالة المكياج بلطف', detail: 'مزيل مكياج زيتي ثم قطنة ناعمة' },
        { step: 'كريم عين بالريتينول المخفف', detail: 'تركيز 0.025%-0.05% فقط — تدريجياً' },
        { step: 'كريم عين مرطب غني', detail: 'بالسيراميد والببتيدات وفيتامين K' }
      ],
      pharmacistNotes: [
        'منطقة حول العين حساسة جداً — لا تستخدم منتجات وجه قوية عليها',
        'الربت بإصبع البنصر (الأضعف) لتجنب شد الجلد',
        'كمادات شاي بارد أو ملعقة مبردة تساعد في تقليل الانتفاخ',
        'النوم 7-8 ساعات ورفع الرأس قليلاً يقلل احتباس السوائل',
        'إذا كانت الهالات داكنة جداً ودائمة، قد تكون وراثية — استشارة الطبيب'
      ]
    }
  };

  /* ─── Skin Type Detection (Simulated) ─── */
  function detectSkinType(concerns) {
    if (concerns.includes('hydration') && concerns.includes('acne')) return 'مختلطة (دهنية-جافة)';
    if (concerns.includes('acne') || concerns.includes('hydration')) return 'دهنية إلى مختلطة';
    if (concerns.includes('barrier') || (concerns.includes('aging') && !concerns.includes('acne'))) return 'جافة إلى عادية';
    if (concerns.includes('barrier') && concerns.includes('hydration')) return 'جافة وحساسة';
    if (concerns.length === 1 && concerns[0] === 'undereye') return 'عادية';
    return 'مختلطة';
  }

  /* ─── Generate Full Analysis ─── */
  function analyze(concerns) {
    const skinType = detectSkinType(concerns);
    const timestamp = new Date().toLocaleDateString('ar-EG', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    // Collect data for all selected concerns
    const allCauses = [];
    const allIngredients = [];
    const morningSteps = [];
    const eveningSteps = [];
    const allNotes = [];
    const concernNames = [];

    concerns.forEach(concernId => {
      const data = SKIN_DB[concernId];
      if (!data) return;

      concernNames.push(data.nameAr);

      // Causes (avoid duplicates)
      data.causes.forEach(cause => {
        if (!allCauses.includes(cause)) allCauses.push(cause);
      });

      // Ingredients (avoid duplicates by nameEn)
      data.ingredients.forEach(ing => {
        if (!allIngredients.find(i => i.nameEn === ing.nameEn)) {
          allIngredients.push(ing);
        }
      });

      // Notes
      data.pharmacistNotes.forEach(note => {
        if (!allNotes.includes(note)) allNotes.push(note);
      });
    });

    // Build optimized routine (merge and prioritize)
    const routineResult = buildOptimizedRoutine(concerns);

    return {
      skinType,
      timestamp,
      concerns: concernNames,
      concernIds: concerns,
      causes: allCauses.slice(0, 6), // Top 6
      ingredients: allIngredients.slice(0, 6), // Top 6
      routineMorning: routineResult.morning,
      routineEvening: routineResult.evening,
      pharmacistNotes: allNotes.slice(0, 6) // Top 6
    };
  }

  /* ─── Build Optimized Routine ─── */
  function buildOptimizedRoutine(concerns) {
    // Priority order for morning
    const morningPriority = ['غسول', 'تونر', 'سيروم فيتامين', 'سيروم نياسيناميد', 'سيروم هيالورونيك', 'كريم عين', 'مرطب', 'واقي شمس'];
    const eveningPriority = ['تنظيف', 'منظف', 'تونر', 'سيروم', 'حمض', 'علاج', 'ريتينول', 'كريم عين', 'كريم ليلي', 'مرطب'];

    const allMorning = [];
    const allEvening = [];

    concerns.forEach(cId => {
      const data = SKIN_DB[cId];
      if (!data) return;
      data.routineMorning.forEach(step => {
        if (!allMorning.find(s => s.step === step.step)) {
          allMorning.push({ ...step });
        }
      });
      data.routineEvening.forEach(step => {
        if (!allEvening.find(s => s.step === step.step)) {
          allEvening.push({ ...step });
        }
      });
    });

    // Sort by priority keywords
    const sortByPriority = (steps, priorities) => {
      return steps.sort((a, b) => {
        const aIdx = priorities.findIndex(p => a.step.includes(p));
        const bIdx = priorities.findIndex(p => b.step.includes(p));
        return (aIdx === -1 ? 99 : aIdx) - (bIdx === -1 ? 99 : bIdx);
      });
    };

    return {
      morning: sortByPriority(allMorning, morningPriority).slice(0, 6),
      evening: sortByPriority(allEvening, eveningPriority).slice(0, 6)
    };
  }

  return { analyze, detectSkinType, SKIN_DB };
})();
