/* ==========================================================================
 * منصة قراءتي التفاعلية الذكية - معجم قراءتي المصور والناطق أوفلاين وبطاقات الحائط الصفية A4
 * (Interactive Illustrated Phonics Dictionary & Classroom A4 Wall Cards Studio)
 * متوافق 100% مع كتاب قراءتي الجديد للصف الأول الابتدائي أوفلاين
 * إعداد وتطوير: المهندس أسامة خليل هاشم
 * ========================================================================== */

(function (window, document) {
    'use strict';

    const STORAGE_KEY_STATS = 'qiraati-smart-dictionary-stats';
    const STORAGE_KEY_PREFS = 'qiraati-smart-dictionary-prefs';
    const TABS = ['browse', 'alphabet', 'quiz', 'wallcards', 'favorites'];

    // ==========================================================================
    // 1. أطلس الحروف العربية الـ 28 + الظواهر القرائية الأساسية (31 مدخلاً)
    // ==========================================================================
    const LETTERS_CATALOG = [
        {
            id: 'alif', char: 'ا', name: 'الألف',
            forms: ['ا', 'أَ / ا', 'ـا', 'ـا'], isNonConnector: true, isSolar: false,
            unit: 'prep', unitLabel: 'التهيئة والهمزة', lessonId: 'tab-act5', color: '#0f766e',
            pureAudioKey: 'phoneme_pure_alif',
            vowels: [
                { label: 'أَ (فتحة)', glyph: 'أَ', audioKey: 'letter_hamza_short_a' },
                { label: 'أُ (ضمة)', glyph: 'أُ', audioKey: 'letter_hamza_short_u' },
                { label: 'إِ (كسرة)', glyph: 'إِ', audioKey: 'letter_hamza_short_i' },
                { label: 'آ (مد ألف)', glyph: 'آ', audioKey: 'letter_hamza_long_aa' },
                { label: 'أُو (مد واو)', glyph: 'أُو', audioKey: 'letter_hamza_long_oo' },
                { label: 'إِي (مد ياء)', glyph: 'إِي', audioKey: 'letter_hamza_long_ee' }
            ],
            anchorWord: 'أَسَد', anchorEmoji: '🦁', anchorAudioKey: 'letter_hamza_word_asad',
            anchorSyllables: ['أَ', 'سَـ', 'دْ'],
            makhrajTip: 'يخرج مد الألف صافياً من الجوف، وتخرج الهمزة واضحة من أقصى الحلق.',
            strokeHint: 'خط مستقيم عمودي من الأعلى إلى السطر؛ ولا يتصل بما بعده (حرف رافس).'
        },
        {
            id: 'baa', char: 'ب', name: 'الباء',
            forms: ['ب', 'بـ', 'ـبـ', 'ـب'], isNonConnector: false, isSolar: false,
            unit: 'unit1', unitLabel: 'الوحدة 1: أسرتي', lessonId: 'tab-letter_b', color: '#2563eb',
            pureAudioKey: 'phoneme_pure_baa',
            vowels: [
                { label: 'بَ (فتحة)', glyph: 'بَ', audioKey: 'letter_b_short_a' },
                { label: 'بُ (ضمة)', glyph: 'بُ', audioKey: 'letter_b_short_u' },
                { label: 'بِ (كسرة)', glyph: 'بِ', audioKey: 'letter_b_short_i' },
                { label: 'بَا (مد ألف)', glyph: 'بَا', audioKey: 'letter_b_long_a' },
                { label: 'بُو (مد واو)', glyph: 'بُو', audioKey: 'letter_b_long_u' },
                { label: 'بِي (مد ياء)', glyph: 'بِي', audioKey: 'letter_b_long_i' }
            ],
            anchorWord: 'بَابَا', anchorEmoji: '👨', anchorAudioKey: 'letter_d_read_baba',
            anchorSyllables: ['بَا', 'بَا'],
            makhrajTip: 'تلتقي الشفتان برفق ولطف ثم تنفتحان لصوت الباء النقي.',
            strokeHint: 'صحن عريض يجلس على السطر وتحته نقطة واحدة.'
        },
        {
            id: 'taa', char: 'ت', name: 'التاء',
            forms: ['ت', 'تـ', 'ـتـ', 'ـت'], isNonConnector: false, isSolar: true,
            unit: 'unit2', unitLabel: 'الوحدة 2: مدرستي', lessonId: 'tab-letter_t', color: '#0891b2',
            pureAudioKey: 'phoneme_pure_taa',
            vowels: [
                { label: 'تَ (فتحة)', glyph: 'تَ', audioKey: 'letter_t_short_a' },
                { label: 'تُ (ضمة)', glyph: 'تُ', audioKey: 'letter_t_short_u' },
                { label: 'تِ (كسرة)', glyph: 'تِ', audioKey: 'letter_t_short_i' },
                { label: 'تَا (مد ألف)', glyph: 'تَا', audioKey: 'letter_t_long_a' },
                { label: 'تُو (مد واو)', glyph: 'تُو', audioKey: 'letter_t_long_u' },
                { label: 'تِي (مد ياء)', glyph: 'تِي', audioKey: 'letter_t_long_i' }
            ],
            anchorWord: 'بَنَات', anchorEmoji: '👭', anchorAudioKey: 'word_banat',
            anchorSyllables: ['بَـ', 'نَا', 'تْ'],
            makhrajTip: 'طرف اللسان يلامس أصول الثنايا العليا مع نفس خفيف دون تفخيم.',
            strokeHint: 'صحن على السطر وفوقه نقطتان متجاورتان.'
        },
        {
            id: 'thaa', char: 'ث', name: 'الثاء',
            forms: ['ث', 'ثـ', 'ـثـ', 'ـث'], isNonConnector: false, isSolar: true,
            unit: 'unit5', unitLabel: 'الوحدة 5: هواياتي', lessonId: 'tab-letter_tha', color: '#7c3aed',
            pureAudioKey: 'phoneme_pure_thaa',
            vowels: [
                { label: 'ثَ (فتحة)', glyph: 'ثَ', audioKey: 'letter_tha_short_a' },
                { label: 'ثُ (ضمة)', glyph: 'ثُ', audioKey: 'letter_tha_short_u' },
                { label: 'ثِ (كسرة)', glyph: 'ثِ', audioKey: 'letter_tha_short_i' },
                { label: 'ثَا (مد ألف)', glyph: 'ثَا', audioKey: 'letter_tha_long_aa' },
                { label: 'ثُو (مد واو)', glyph: 'ثُو', audioKey: 'letter_tha_long_oo' },
                { label: 'ثِي (مد ياء)', glyph: 'ثِي', audioKey: 'letter_tha_long_ee' }
            ],
            anchorWord: 'أَثَاث', anchorEmoji: '🛋️', anchorAudioKey: 'word_athath',
            anchorSyllables: ['أَ', 'ثَا', 'ثْ'],
            makhrajTip: 'حرف لثوي: نُخرج طرف اللسان قليلاً بين الأسنان الأمامية برقة.',
            strokeHint: 'صحن على السطر وفوقه ثلاث نقاط مثلثة الشكل.'
        },
        {
            id: 'jeem', char: 'ج', name: 'الجيم',
            forms: ['ج', 'جـ', 'ـجـ', 'ـج'], isNonConnector: false, isSolar: false,
            unit: 'unit4', unitLabel: 'الوحدة 4: صحتي وبيئتي', lessonId: 'tab-letter_j', color: '#059669',
            pureAudioKey: 'phoneme_pure_jeem',
            vowels: [
                { label: 'جَ (فتحة)', glyph: 'جَ', audioKey: 'letter_j_short_a' },
                { label: 'جُ (ضمة)', glyph: 'جُ', audioKey: 'letter_j_short_u' },
                { label: 'جِ (كسرة)', glyph: 'جِ', audioKey: 'letter_j_short_i' },
                { label: 'جَا (مد ألف)', glyph: 'جَا', audioKey: 'letter_j_long_aa' },
                { label: 'جُو (مد واو)', glyph: 'جُو', audioKey: 'letter_j_long_oo' },
                { label: 'جِي (مد ياء)', glyph: 'جِي', audioKey: 'letter_j_long_ee' }
            ],
            anchorWord: 'جَمَل', anchorEmoji: '🐪', anchorAudioKey: 'word_jamal',
            anchorSyllables: ['جَـ', 'مَـ', 'لْ'],
            makhrajTip: 'يلامس وسط اللسان سقف الحنك الأعلى بقوة ووضوح.',
            strokeHint: 'حاجب فوق السطر ينحني ببطن مستدير تحت السطر وفي بطنه نقطة.'
        },
        {
            id: 'haa', char: 'ح', name: 'الحاء',
            forms: ['ح', 'حـ', 'ـحـ', 'ـح'], isNonConnector: false, isSolar: false,
            unit: 'unit4', unitLabel: 'الوحدة 4: صحتي وبيئتي', lessonId: 'tab-letter_h', color: '#0d9488',
            pureAudioKey: 'phoneme_pure_haa',
            vowels: [
                { label: 'حَ (فتحة)', glyph: 'حَ', audioKey: 'letter_h_short_a' },
                { label: 'حُ (ضمة)', glyph: 'حُ', audioKey: 'letter_h_short_u' },
                { label: 'حِ (كسرة)', glyph: 'حِ', audioKey: 'letter_h_short_i' },
                { label: 'حَا (مد ألف)', glyph: 'حَا', audioKey: 'letter_h_long_aa' },
                { label: 'حُو (مد واو)', glyph: 'حُو', audioKey: 'letter_h_long_oo' },
                { label: 'حِي (مد ياء)', glyph: 'حِي', audioKey: 'letter_h_long_ee' }
            ],
            anchorWord: 'حَقْل', anchorEmoji: '🌱', anchorAudioKey: 'word_haql',
            anchorSyllables: ['حَقْـ', 'لْ'],
            makhrajTip: 'يخرج من وسط الحلق بنَفَس صافٍ نقي مثل الدفء على المرآة.',
            strokeHint: 'مثل الجيم تماماً لكن بلا نقاط.'
        },
        {
            id: 'khaa', char: 'خ', name: 'الخاء',
            forms: ['خ', 'خـ', 'ـخـ', 'ـخ'], isNonConnector: false, isSolar: false,
            unit: 'unit5', unitLabel: 'الوحدة 5: هواياتي', lessonId: 'tab-letter_kha', color: '#b45309',
            pureAudioKey: 'phoneme_pure_khaa',
            vowels: [
                { label: 'خَ (فتحة)', glyph: 'خَ', audioKey: 'letter_kha_short_a' },
                { label: 'خُ (ضمة)', glyph: 'خُ', audioKey: 'letter_kha_short_u' },
                { label: 'خِ (كسرة)', glyph: 'خِ', audioKey: 'letter_kha_short_i' },
                { label: 'خَا (مد ألف)', glyph: 'خَا', audioKey: 'letter_kha_long_aa' },
                { label: 'خُو (مد واو)', glyph: 'خُو', audioKey: 'letter_kha_long_oo' },
                { label: 'خِي (مد ياء)', glyph: 'خِي', audioKey: 'letter_kha_long_ee' }
            ],
            anchorWord: 'خَيْمَة', anchorEmoji: '⛺', anchorAudioKey: 'word_khayma',
            anchorSyllables: ['خَيْـ', 'مَـ', 'ة'],
            makhrajTip: 'يخرج من أدنى الحلق مع تفخيم واضح واهتزاز لطيف.',
            strokeHint: 'مثل الحاء تماماً وفوق رأسه نقطة واحدة.'
        },
        {
            id: 'dal', char: 'د', name: 'الدال',
            forms: ['د', 'د', 'ـد', 'ـد'], isNonConnector: true, isSolar: true,
            unit: 'unit1', unitLabel: 'الوحدة 1: أسرتي', lessonId: 'tab-letters', color: '#ea580c',
            pureAudioKey: 'phoneme_pure_dal',
            vowels: [
                { label: 'دَ (فتحة)', glyph: 'دَ', audioKey: 'letter_d_short_a' },
                { label: 'دُ (ضمة)', glyph: 'دُ', audioKey: 'letter_d_short_u' },
                { label: 'دِ (كسرة)', glyph: 'دِ', audioKey: 'letter_d_short_i' },
                { label: 'دَا (مد ألف)', glyph: 'دَا', audioKey: 'letter_d_long_a' },
                { label: 'دُو (مد واو)', glyph: 'دُو', audioKey: 'letter_d_long_u' },
                { label: 'دِي (مد ياء)', glyph: 'دِي', audioKey: 'letter_d_long_i' }
            ],
            anchorWord: 'دَار', anchorEmoji: '🏡', anchorAudioKey: 'word_dar',
            anchorSyllables: ['دَا', 'رْ'],
            makhrajTip: 'طرف اللسان يلامس أصول الأسنان العليا برقة دون تفخيم.',
            strokeHint: 'قوس مائل يجلس على السطر؛ حرف رافس لا يتصل بما بعده.'
        },
        {
            id: 'dhal', char: 'ذ', name: 'الذال',
            forms: ['ذ', 'ذ', 'ـذ', 'ـذ'], isNonConnector: true, isSolar: true,
            unit: 'unit6', unitLabel: 'الوحدة 6: العالم من حولي', lessonId: 'tab-letter_dhal', color: '#7c2d12',
            pureAudioKey: 'phoneme_pure_dhal',
            vowels: [
                { label: 'ذَ (فتحة)', glyph: 'ذَ', audioKey: 'letter_dhal_short_a' },
                { label: 'ذُ (ضمة)', glyph: 'ذُ', audioKey: 'letter_dhal_short_u' },
                { label: 'ذِ (كسرة)', glyph: 'ذِ', audioKey: 'letter_dhal_short_i' },
                { label: 'ذَا (مد ألف)', glyph: 'ذَا', audioKey: 'letter_dhal_long_aa' },
                { label: 'ذُو (مد واو)', glyph: 'ذُو', audioKey: 'letter_dhal_long_oo' },
                { label: 'ذِي (مد ياء)', glyph: 'ذِي', audioKey: 'letter_dhal_long_ee' }
            ],
            anchorWord: 'ذُبَاب', anchorEmoji: '🪰', anchorAudioKey: 'word_dhubab',
            anchorSyllables: ['ذُ', 'بَا', 'بْ'],
            makhrajTip: 'حرف لثوي: نخرج طرف اللسان بلطف بين الأسنان الأمامية مع جهر الصوت.',
            strokeHint: 'مثل الدال وفوقه نقطة واحدة؛ حرف رافس لا يتصل بما بعده.'
        },
        {
            id: 'raa', char: 'ر', name: 'الراء',
            forms: ['ر', 'ر', 'ـر', 'ـر'], isNonConnector: true, isSolar: true,
            unit: 'unit2', unitLabel: 'الوحدة 2: مدرستي', lessonId: 'tab-letter_r', color: '#e11d48',
            pureAudioKey: 'phoneme_pure_raa',
            vowels: [
                { label: 'رَ (فتحة)', glyph: 'رَ', audioKey: 'letter_r_short_a' },
                { label: 'رُ (ضمة)', glyph: 'رُ', audioKey: 'letter_r_short_u' },
                { label: 'رِ (كسرة)', glyph: 'رِ', audioKey: 'letter_r_short_i' },
                { label: 'رَا (مد ألف)', glyph: 'رَا', audioKey: 'letter_r_long_a' },
                { label: 'رُو (مد واو)', glyph: 'رُو', audioKey: 'letter_r_long_u' },
                { label: 'رِي (مد ياء)', glyph: 'رِي', audioKey: 'letter_r_long_i' }
            ],
            anchorWord: 'رِيم', anchorEmoji: '🦌', anchorAudioKey: 'word_reem',
            anchorSyllables: ['رِيـ', 'مْ'],
            makhrajTip: 'ارتعاده لطيفة واحدة لطرف اللسان عند سقف الحنك.',
            strokeHint: 'ينزلق برشاقة تحت السطر مثل الهلال؛ حرف رافس لا يتصل بما بعده.'
        },
        {
            id: 'zay', char: 'ز', name: 'الزاي',
            forms: ['ز', 'ز', 'ـز', 'ـز'], isNonConnector: true, isSolar: true,
            unit: 'unit4', unitLabel: 'الوحدة 4: صحتي وبيئتي', lessonId: 'tab-letter_z', color: '#db2777',
            pureAudioKey: 'phoneme_pure_zay',
            vowels: [
                { label: 'زَ (فتحة)', glyph: 'زَ', audioKey: 'letter_z_short_a' },
                { label: 'زُ (ضمة)', glyph: 'زُ', audioKey: 'letter_z_short_u' },
                { label: 'زِ (كسرة)', glyph: 'زِ', audioKey: 'letter_z_short_i' },
                { label: 'زَا (مد ألف)', glyph: 'زَا', audioKey: 'letter_z_long_aa' },
                { label: 'زُو (مد واو)', glyph: 'زُو', audioKey: 'letter_z_long_oo' },
                { label: 'زِي (مد ياء)', glyph: 'زِي', audioKey: 'letter_z_long_ee' }
            ],
            anchorWord: 'زَوْرَق', anchorEmoji: '⛵', anchorAudioKey: 'word_zoraq',
            anchorSyllables: ['زَوْ', 'رَ', 'قْ'],
            makhrajTip: 'رنين واضح بين طرف اللسان والأسنان الأمامية كأزيز النحلة.',
            strokeHint: 'مثل الراء وفوقه نقطة واحدة؛ حرف رافس لا يتصل بما بعده.'
        },
        {
            id: 'seen', char: 'س', name: 'السين',
            forms: ['س', 'سـ', 'ـسـ', 'ـس'], isNonConnector: false, isSolar: true,
            unit: 'unit2', unitLabel: 'الوحدة 2: مدرستي', lessonId: 'tab-letter_s', color: '#0284c7',
            pureAudioKey: 'phoneme_pure_seen',
            vowels: [
                { label: 'سَ (فتحة)', glyph: 'سَ', audioKey: 'letter_s_short_a' },
                { label: 'سُ (ضمة)', glyph: 'سُ', audioKey: 'letter_s_short_u' },
                { label: 'سِ (كسرة)', glyph: 'سِ', audioKey: 'letter_s_short_i' },
                { label: 'سَا (مد ألف)', glyph: 'سَا', audioKey: 'letter_s_long_a' },
                { label: 'سُو (مد واو)', glyph: 'سُو', audioKey: 'letter_s_long_u' },
                { label: 'سِي (مد ياء)', glyph: 'سِي', audioKey: 'letter_s_long_i' }
            ],
            anchorWord: 'سَارَة', anchorEmoji: '👩‍🎨', anchorAudioKey: 'word_sarah',
            anchorSyllables: ['سَا', 'رَ', 'ة'],
            makhrajTip: 'صفير لطيف مرقق يخرج بين طرف اللسان والأسنان السفلى.',
            strokeHint: 'ثلاث أسنان صغيرة على السطر ثم كأس عميق ينزل تحت السطر.'
        },
        {
            id: 'sheen', char: 'ش', name: 'الشين',
            forms: ['ش', 'شـ', 'ـشـ', 'ـش'], isNonConnector: false, isSolar: true,
            unit: 'unit4', unitLabel: 'الوحدة 4: صحتي وبيئتي', lessonId: 'tab-letter_sh', color: '#d97706',
            pureAudioKey: 'phoneme_pure_sheen',
            vowels: [
                { label: 'شَ (فتحة)', glyph: 'شَ', audioKey: 'letter_sh_short_a' },
                { label: 'شُ (ضمة)', glyph: 'شُ', audioKey: 'letter_sh_short_u' },
                { label: 'شِ (كسرة)', glyph: 'شِ', audioKey: 'letter_sh_short_i' },
                { label: 'شَا (مد ألف)', glyph: 'شَا', audioKey: 'letter_sh_long_aa' },
                { label: 'شُو (مد واو)', glyph: 'شُو', audioKey: 'letter_sh_long_oo' },
                { label: 'شِي (مد ياء)', glyph: 'شِي', audioKey: 'letter_sh_long_ee' }
            ],
            anchorWord: 'شَمْس', anchorEmoji: '☀️', anchorAudioKey: 'letter_sh_word_shams',
            anchorSyllables: ['شَمْـ', 'سْ'],
            makhrajTip: 'يتفشى الهواء بلطف من وسط اللسان مع تقارب الأسنان.',
            strokeHint: 'مثل السين تماماً وفوقها ثلاث نقاط.'
        },
        {
            id: 'sad', char: 'ص', name: 'الصاد',
            forms: ['ص', 'صـ', 'ـصـ', 'ـص'], isNonConnector: false, isSolar: true,
            unit: 'unit4', unitLabel: 'الوحدة 4: صحتي وبيئتي', lessonId: 'tab-letter_sad', color: '#0369a1',
            pureAudioKey: 'phoneme_pure_sad',
            vowels: [
                { label: 'صَ (فتحة)', glyph: 'صَ', audioKey: 'letter_sad_short_a' },
                { label: 'صُ (ضمة)', glyph: 'صُ', audioKey: 'letter_sad_short_u' },
                { label: 'صِ (كسرة)', glyph: 'صِ', audioKey: 'letter_sad_short_i' },
                { label: 'صَا (مد ألف)', glyph: 'صَا', audioKey: 'letter_sad_long_aa' },
                { label: 'صُو (مد واو)', glyph: 'صُو', audioKey: 'letter_sad_long_oo' },
                { label: 'صِي (مد ياء)', glyph: 'صِي', audioKey: 'letter_sad_long_ee' }
            ],
            anchorWord: 'صَلَاح', anchorEmoji: '🧑‍🌾', anchorAudioKey: 'word_salah',
            anchorSyllables: ['صَـ', 'لَا', 'حْ'],
            makhrajTip: 'صفير قوي مفخم مع ارتفاع أقصى اللسان.',
            strokeHint: 'قبة بيضوية على السطر، تليها سنة صغيرة وكأس دائري.'
        },
        {
            id: 'dhad', char: 'ض', name: 'الضاد',
            forms: ['ض', 'ضـ', 'ـضـ', 'ـض'], isNonConnector: false, isSolar: true,
            unit: 'unit5', unitLabel: 'الوحدة 5: هواياتي', lessonId: 'tab-letter_dhad', color: '#15803d',
            pureAudioKey: 'phoneme_pure_dhad',
            vowels: [
                { label: 'ضَ (فتحة)', glyph: 'ضَ', audioKey: 'letter_dhad_short_a' },
                { label: 'ضُ (ضمة)', glyph: 'ضُ', audioKey: 'letter_dhad_short_u' },
                { label: 'ضِ (كسرة)', glyph: 'ضِ', audioKey: 'letter_dhad_short_i' },
                { label: 'ضَا (مد ألف)', glyph: 'ضَا', audioKey: 'letter_dhad_long_aa' },
                { label: 'ضُو (مد واو)', glyph: 'ضُو', audioKey: 'letter_dhad_long_oo' },
                { label: 'ضِي (مد ياء)', glyph: 'ضِي', audioKey: 'letter_dhad_long_ee' }
            ],
            anchorWord: 'حَوْض', anchorEmoji: '🏊', anchorAudioKey: 'word_hawdh',
            anchorSyllables: ['حَوْ', 'ضْ'],
            makhrajTip: 'يمتد حافة اللسان نحو الأضراس العليا بصوت فخم مميز للغة العربية.',
            strokeHint: 'مثل الصاد وفوقها نقطة واحدة.'
        },
        {
            id: 'ta', char: 'ط', name: 'الطاء',
            forms: ['ط', 'طـ', 'ـطـ', 'ـط'], isNonConnector: false, isSolar: true,
            unit: 'unit3', unitLabel: 'الوحدة 3: ألعابي', lessonId: 'tab-letter_ta', color: '#be123c',
            pureAudioKey: 'phoneme_pure_ta',
            vowels: [
                { label: 'طَ (فتحة)', glyph: 'طَ', audioKey: 'letter_ta_short_a' },
                { label: 'طُ (ضمة)', glyph: 'طُ', audioKey: 'letter_ta_short_u' },
                { label: 'طِ (كسرة)', glyph: 'طِ', audioKey: 'letter_ta_short_i' },
                { label: 'طَا (مد ألف)', glyph: 'طَا', audioKey: 'letter_ta_long_aa' },
                { label: 'طُو (مد واو)', glyph: 'طُو', audioKey: 'letter_ta_long_oo' },
                { label: 'طِي (مد ياء)', glyph: 'طِي', audioKey: 'letter_ta_long_ee' }
            ],
            anchorWord: 'طَارِق', anchorEmoji: '👦', anchorAudioKey: 'word_tariq',
            anchorSyllables: ['طَا', 'رِ', 'قْ'],
            makhrajTip: 'أقوى الحروف المفخمة: طرف اللسان عند أصول الثنايا مع استعلاء اللسان.',
            strokeHint: 'قبة بيضوية على السطر وفوقها عصا عمودية مستقيمة.'
        },
        {
            id: 'dha', char: 'ظ', name: 'الظاء',
            forms: ['ظ', 'ظـ', 'ـظـ', 'ـظ'], isNonConnector: false, isSolar: true,
            unit: 'unit6', unitLabel: 'الوحدة 6: العالم من حولي', lessonId: 'tab-letter_dha', color: '#4338ca',
            pureAudioKey: 'phoneme_pure_dha',
            vowels: [
                { label: 'ظَ (فتحة)', glyph: 'ظَ', audioKey: 'letter_dha_short_a' },
                { label: 'ظُ (ضمة)', glyph: 'ظُ', audioKey: 'letter_dha_short_u' },
                { label: 'ظِ (كسرة)', glyph: 'ظِ', audioKey: 'letter_dha_short_i' },
                { label: 'ظَا (مد ألف)', glyph: 'ظَا', audioKey: 'letter_dha_long_aa' },
                { label: 'ظُو (مد واو)', glyph: 'ظُو', audioKey: 'letter_dha_long_oo' },
                { label: 'ظِي (مد ياء)', glyph: 'ظِي', audioKey: 'letter_dha_long_ee' }
            ],
            anchorWord: 'نَظِيف', anchorEmoji: '✨', anchorAudioKey: 'word_natheef',
            anchorSyllables: ['نَـ', 'ظِيـ', 'فْ'],
            makhrajTip: 'حرف لثوي مفخم: طرف اللسان بين الأسنان الأمامية مع تفخيم الصوت.',
            strokeHint: 'مثل الطاء تماماً وفوقها نقطة.'
        },
        {
            id: 'ayn', char: 'ع', name: 'العين',
            forms: ['ع', 'عـ', 'ـعـ', 'ـع'], isNonConnector: false, isSolar: false,
            unit: 'unit3', unitLabel: 'الوحدة 3: ألعابي', lessonId: 'tab-letter_ayn', color: '#0f766e',
            pureAudioKey: 'phoneme_pure_ayn',
            vowels: [
                { label: 'عَ (فتحة)', glyph: 'عَ', audioKey: 'letter_ayn_salim_short_a' },
                { label: 'عُ (ضمة)', glyph: 'عُ', audioKey: 'letter_ayn_salim_short_u' },
                { label: 'عِ (كسرة)', glyph: 'عِ', audioKey: 'letter_ayn_salim_short_i' },
                { label: 'عَا (مد ألف)', glyph: 'عَا', audioKey: 'letter_ayn_salim_long_aa' },
                { label: 'عُو (مد واو)', glyph: 'عُو', audioKey: 'letter_ayn_salim_long_oo' },
                { label: 'عِي (مد ياء)', glyph: 'عِي', audioKey: 'letter_ayn_salim_long_ee' }
            ],
            anchorWord: 'عَلَم', anchorEmoji: '🇮🇶', anchorAudioKey: 'word_alam',
            anchorSyllables: ['عَـ', 'لَـ', 'مْ'],
            makhrajTip: 'يخرج بعمق ورنين صافٍ من وسط الحلق.',
            strokeHint: 'نصف دائرة صغيرة فوق السطر يتبعها بطن كبير تحت السطر عند الوقف.'
        },
        {
            id: 'ghayn', char: 'غ', name: 'الغين',
            forms: ['غ', 'غـ', 'ـغـ', 'ـغ'], isNonConnector: false, isSolar: false,
            unit: 'unit6', unitLabel: 'الوحدة 6: العالم من حولي', lessonId: 'tab-letter_ghayn', color: '#9333ea',
            pureAudioKey: 'phoneme_pure_ghayn',
            vowels: [
                { label: 'غَ (فتحة)', glyph: 'غَ', audioKey: 'letter_ghayn_short_a' },
                { label: 'غُ (ضمة)', glyph: 'غُ', audioKey: 'letter_ghayn_short_u' },
                { label: 'غِ (كسرة)', glyph: 'غِ', audioKey: 'letter_ghayn_short_i' },
                { label: 'غَا (مد ألف)', glyph: 'غَا', audioKey: 'letter_ghayn_long_aa' },
                { label: 'غُو (مد واو)', glyph: 'غُو', audioKey: 'letter_ghayn_long_oo' },
                { label: 'غِي (مد ياء)', glyph: 'غِي', audioKey: 'letter_ghayn_long_ee' }
            ],
            anchorWord: 'غَزَال', anchorEmoji: '🦌', anchorAudioKey: 'word_ghazal',
            anchorSyllables: ['غَـ', 'زَا', 'لْ'],
            makhrajTip: 'من أدنى الحلق بصوت مفخم مجهور.',
            strokeHint: 'مثل العين وفوقه نقطة واحدة.'
        },
        {
            id: 'faa', char: 'ف', name: 'الفاء',
            forms: ['ف', 'فـ', 'ـفـ', 'ـف'], isNonConnector: false, isSolar: false,
            unit: 'unit1', unitLabel: 'الوحدة 1: أسرتي', lessonId: 'tab-letter_f', color: '#0284c7',
            pureAudioKey: 'phoneme_pure_faa',
            vowels: [
                { label: 'فَ (فتحة)', glyph: 'فَ', audioKey: 'letter_f_short_a' },
                { label: 'فُ (ضمة)', glyph: 'فُ', audioKey: 'letter_f_short_u' },
                { label: 'فِ (كسرة)', glyph: 'فِ', audioKey: 'letter_f_short_i' },
                { label: 'فَا (مد ألف)', glyph: 'فَا', audioKey: 'letter_f_long_a' },
                { label: 'فُو (مد واو)', glyph: 'فُو', audioKey: 'letter_f_long_u' },
                { label: 'فِي (مد ياء)', glyph: 'فِي', audioKey: 'letter_f_long_i' }
            ],
            anchorWord: 'فَادِي', anchorEmoji: '🧒', anchorAudioKey: 'letter_f_read_fadi',
            anchorSyllables: ['فَا', 'دِي'],
            makhrajTip: 'أطراف الأسنان العليا تلامس باطن الشفة السفلى برقة مع هواء خفيف.',
            strokeHint: 'دائرة صغيرة بعنق فوق السطر، وصحن يمتد على السطر وفوقه نقطة.'
        },
        {
            id: 'qaf', char: 'ق', name: 'القاف',
            forms: ['ق', 'قـ', 'ـقـ', 'ـق'], isNonConnector: false, isSolar: false,
            unit: 'unit3', unitLabel: 'الوحدة 3: ألعابي', lessonId: 'tab-letter_q_booq', color: '#4f46e5',
            pureAudioKey: 'phoneme_pure_qaf',
            vowels: [
                { label: 'قَ (فتحة)', glyph: 'قَ', audioKey: 'letter_q_booq_short_a' },
                { label: 'قُ (ضمة)', glyph: 'قُ', audioKey: 'letter_q_booq_short_u' },
                { label: 'قِ (كسرة)', glyph: 'قِ', audioKey: 'letter_q_booq_short_i' },
                { label: 'قَا (مد ألف)', glyph: 'قَا', audioKey: 'letter_q_booq_long_aa' },
                { label: 'قُو (مد واو)', glyph: 'قُو', audioKey: 'letter_q_booq_long_oo' },
                { label: 'قِي (مد ياء)', glyph: 'قِي', audioKey: 'letter_q_booq_long_ee' }
            ],
            anchorWord: 'بُوق', anchorEmoji: '🎺', anchorAudioKey: 'word_booq',
            anchorSyllables: ['بُو', 'قْ'],
            makhrajTip: 'أقصى اللسان مع سقف الحنك اللحمي بصوت مفخم قوي.',
            strokeHint: 'رأس دائري فوق السطر وكأس عميق ينزل تحت السطر وفوقه نقطتان.'
        },
        {
            id: 'kaf', char: 'ك', name: 'الكاف',
            forms: ['ك', 'كـ', 'ـكـ', 'ـك'], isNonConnector: false, isSolar: false,
            unit: 'unit5', unitLabel: 'الوحدة 5: هواياتي', lessonId: 'tab-letter_kaf', color: '#0369a1',
            pureAudioKey: 'phoneme_pure_kaf',
            vowels: [
                { label: 'كَ (فتحة)', glyph: 'كَ', audioKey: 'letter_kaf_short_a' },
                { label: 'كُ (ضمة)', glyph: 'كُ', audioKey: 'letter_kaf_short_u' },
                { label: 'كِ (كسرة)', glyph: 'كِ', audioKey: 'letter_kaf_short_i' },
                { label: 'كَا (مد ألف)', glyph: 'كَا', audioKey: 'letter_kaf_long_aa' },
                { label: 'كُو (مد واو)', glyph: 'كُو', audioKey: 'letter_kaf_long_oo' },
                { label: 'كِي (مد ياء)', glyph: 'كِي', audioKey: 'letter_kaf_long_ee' }
            ],
            anchorWord: 'كِتَاب', anchorEmoji: '📖', anchorAudioKey: 'word_kitab',
            anchorSyllables: ['كِـ', 'تَا', 'بْ'],
            makhrajTip: 'من أقصى اللسان أمام مخرج القاف بقليل وبترقيق واضح.',
            strokeHint: 'خط عمودي يجلس على السطر وفي وسطه علامة كاف صغيرة (ءـ).'
        },
        {
            id: 'lam', char: 'ل', name: 'اللام',
            forms: ['ل', 'لـ', 'ـلـ', 'ـل'], isNonConnector: false, isSolar: true,
            unit: 'unit3', unitLabel: 'الوحدة 3: ألعابي', lessonId: 'tab-letter_l_nabeel', color: '#16a34a',
            pureAudioKey: 'phoneme_pure_lam',
            vowels: [
                { label: 'لَ (فتحة)', glyph: 'لَ', audioKey: 'letter_l_nabeel_short_a' },
                { label: 'لُ (ضمة)', glyph: 'لُ', audioKey: 'letter_l_nabeel_short_u' },
                { label: 'لِ (كسرة)', glyph: 'لِ', audioKey: 'letter_l_nabeel_short_i' },
                { label: 'لَا (مد ألف)', glyph: 'لَا', audioKey: 'letter_l_nabeel_long_aa' },
                { label: 'لُو (مد واو)', glyph: 'لُو', audioKey: 'letter_l_nabeel_long_oo' },
                { label: 'لِي (مد ياء)', glyph: 'لِي', audioKey: 'letter_l_nabeel_long_ee' }
            ],
            anchorWord: 'نَبِيل', anchorEmoji: '🥛', anchorAudioKey: 'word_nabeel',
            anchorSyllables: ['نَـ', 'بِيـ', 'لْ'],
            makhrajTip: 'أدنى حافة اللسان يلامس اللثة العليا بسلاسة ورقة.',
            strokeHint: 'خط عمودي طويل ينتهي بحوض منحني قليلاً تحت السطر.'
        },
        {
            id: 'meem', char: 'م', name: 'الميم',
            forms: ['م', 'مـ', 'ـمـ', 'ـم'], isNonConnector: false, isSolar: false,
            unit: 'unit1', unitLabel: 'الوحدة 1: أسرتي', lessonId: 'tab-letter_m', color: '#c026d3',
            pureAudioKey: 'phoneme_pure_meem',
            vowels: [
                { label: 'مَ (فتحة)', glyph: 'مَ', audioKey: 'letter_m_short_a' },
                { label: 'مُ (ضمة)', glyph: 'مُ', audioKey: 'letter_m_short_u' },
                { label: 'مِ (كسرة)', glyph: 'مِ', audioKey: 'letter_m_short_i' },
                { label: 'مَا (مد ألف)', glyph: 'مَا', audioKey: 'letter_m_long_a' },
                { label: 'مُو (مد واو)', glyph: 'مُو', audioKey: 'letter_m_long_u' },
                { label: 'مِي (مد ياء)', glyph: 'مِي', audioKey: 'letter_m_long_i' }
            ],
            anchorWord: 'مَامَا', anchorEmoji: '👩', anchorAudioKey: 'word_mama',
            anchorSyllables: ['مَا', 'مَا'],
            makhrajTip: 'انطباق الشفتين مع غنة لطيفة ناعمة من الخيشوم.',
            strokeHint: 'دائرة صغيرة ملساء على السطر وذيل ينزل عمودياً في آخر الكلمة.'
        },
        {
            id: 'noon', char: 'ن', name: 'النون',
            forms: ['ن', 'نـ', 'ـنـ', 'ـن'], isNonConnector: false, isSolar: true,
            unit: 'unit2', unitLabel: 'الوحدة 2: مدرستي', lessonId: 'tab-letter_n', color: '#ca8a04',
            pureAudioKey: 'phoneme_pure_noon',
            vowels: [
                { label: 'نَ (فتحة)', glyph: 'نَ', audioKey: 'letter_n_short_a' },
                { label: 'نُ (ضمة)', glyph: 'نُ', audioKey: 'letter_n_short_u' },
                { label: 'نِ (كسرة)', glyph: 'نِ', audioKey: 'letter_n_short_i' },
                { label: 'نَا (مد ألف)', glyph: 'نَا', audioKey: 'letter_n_long_a' },
                { label: 'نُو (مد واو)', glyph: 'نُو', audioKey: 'letter_n_long_u' },
                { label: 'نِي (مد ياء)', glyph: 'نِي', audioKey: 'letter_n_long_i' }
            ],
            anchorWord: 'نُور', anchorEmoji: '💡', anchorAudioKey: 'word_noor',
            anchorSyllables: ['نُو', 'رْ'],
            makhrajTip: 'طرف اللسان يلامس اللثة العليا مع غنة لطيفة.',
            strokeHint: 'كأس عميق ينزل قليلاً تحت السطر وفي وسطه نقطة واحدة.'
        },
        {
            id: 'ha', char: 'هـ', name: 'الهاء',
            forms: ['ه', 'هـ', 'ـهـ', 'ـه'], isNonConnector: false, isSolar: false,
            unit: 'unit6', unitLabel: 'الوحدة 6: العالم من حولي', lessonId: 'tab-letter_ha', color: '#059669',
            pureAudioKey: 'phoneme_pure_ha',
            vowels: [
                { label: 'هَ (فتحة)', glyph: 'هَ', audioKey: 'letter_ha_short_a' },
                { label: 'هُ (ضمة)', glyph: 'هُ', audioKey: 'letter_ha_short_u' },
                { label: 'هِ (كسرة)', glyph: 'هِ', audioKey: 'letter_ha_short_i' },
                { label: 'هَا (مد ألف)', glyph: 'هَا', audioKey: 'letter_ha_long_aa' },
                { label: 'هُو (مد واو)', glyph: 'هُو', audioKey: 'letter_ha_long_oo' },
                { label: 'هِي (مد ياء)', glyph: 'هِي', audioKey: 'letter_ha_long_ee' }
            ],
            anchorWord: 'هِلَال', anchorEmoji: '🌙', anchorAudioKey: 'word_hilal',
            anchorSyllables: ['هِـ', 'لَا', 'لْ'],
            makhrajTip: 'يخرج من أقصى الحلق بهواء خفيف ناعم بلا خشونة.',
            strokeHint: 'تتنوع أشكاله: هـ في الأول، ـهـ في الوسط، وـه أو ه في الآخر بلا نقاط.'
        },
        {
            id: 'waw', char: 'و', name: 'الواو',
            forms: ['و', 'و', 'ـو', 'ـو'], isNonConnector: true, isSolar: false,
            unit: 'prep', unitLabel: 'التهيئة والمدود', lessonId: 'tab-vowel_w', color: '#ea580c',
            pureAudioKey: 'phoneme_pure_waw',
            vowels: [
                { label: 'صوت المد (و)', glyph: 'وُو', audioKey: 'vowel_w_sound' },
                { label: 'وَ (وَرْدٌ)', glyph: 'وَرْدٌ', audioKey: 'word_ward' },
                { label: 'وُ (زَوْرَق)', glyph: 'زَوْرَق', audioKey: 'word_zoraq' },
                { label: 'دُو (دُور)', glyph: 'دُو', audioKey: 'letter_d_long_u' },
                { label: 'بُو (بُوق)', glyph: 'بُو', audioKey: 'letter_b_long_u' },
                { label: 'نُو (نُور)', glyph: 'نُو', audioKey: 'letter_n_long_u' }
            ],
            anchorWord: 'وَرْدٌ', anchorEmoji: '🌹', anchorAudioKey: 'word_ward',
            anchorSyllables: ['وَرْ', 'دٌ'],
            makhrajTip: 'انضمام الشفتين واستدارتهما للأمام مع فرجة صغيرة.',
            strokeHint: 'رأس دائري فوق السطر وذيل ينحني تحت السطر؛ حرف رافس لا يتصل بما بعده.'
        },
        {
            id: 'yaa', char: 'ي', name: 'الياء',
            forms: ['ي', 'يـ', 'ـيـ', 'ـي'], isNonConnector: false, isSolar: false,
            unit: 'prep', unitLabel: 'التهيئة والمدود', lessonId: 'tab-vowel_y', color: '#0284c7',
            pureAudioKey: 'phoneme_pure_yaa',
            vowels: [
                { label: 'صوت المد (ي)', glyph: 'يِي', audioKey: 'vowel_y_sound' },
                { label: 'رِي (رِيف)', glyph: 'رِي', audioKey: 'letter_r_long_i' },
                { label: 'دِي (فَادِي)', glyph: 'دِي', audioKey: 'letter_d_long_i' },
                { label: 'فِي (فِيل)', glyph: 'فِي', audioKey: 'letter_f_long_i' },
                { label: 'بِي (نَبِيل)', glyph: 'بِي', audioKey: 'letter_b_long_i' },
                { label: 'مِي (أَمِين)', glyph: 'مِي', audioKey: 'letter_m_long_i' }
            ],
            anchorWord: 'طُيُور', anchorEmoji: '🐦', anchorAudioKey: 'word_tuyoor',
            anchorSyllables: ['طُـ', 'يُو', 'رْ'],
            makhrajTip: 'ارتفاع وسط اللسان نحو الحنك الأعلى بسلاسة.',
            strokeHint: 'منحنى لطيف كالبطة في آخر الكلمة، وسنة بنقطتين تحتها في أول ووسط الكلمة.'
        },
        {
            id: 'marboota', char: 'ة', name: 'التاء المربوطة',
            forms: ['ة', '—', '—', 'ـة'], isNonConnector: true, isSolar: false,
            unit: 'unit2', unitLabel: 'الوحدة 2: مدرستي', lessonId: 'tab-letter_marboota', color: '#db2777',
            pureAudioKey: 'letter_marboota_sound',
            vowels: [
                { label: 'ـةَ (فتحة)', glyph: 'ـةَ', audioKey: 'letter_marboota_short_a' },
                { label: 'ـةُ (ضمة)', glyph: 'ـةُ', audioKey: 'letter_marboota_short_u' },
                { label: 'ـةِ (كسرة)', glyph: 'ـةِ', audioKey: 'letter_marboota_short_i' },
                { label: 'مَدْرَسَة', glyph: 'مَدْرَسَة', audioKey: 'letter_marboota_madrasah' },
                { label: 'حَقِيبَة', glyph: 'حَقِيبَة', audioKey: 'letter_marboota_haqeebah' },
                { label: 'دُمْيَة', glyph: 'دُمْيَة', audioKey: 'letter_marboota_dumyah' }
            ],
            anchorWord: 'سَارَة', anchorEmoji: '👩‍🎨', anchorAudioKey: 'word_sarah',
            anchorSyllables: ['سَا', 'رَ', 'ة'],
            makhrajTip: 'تُلفظ تاءً عند تحريكها أو وصلها، وتُلفظ هاءً ساكنة عند الوقف.',
            strokeHint: 'تأتي في آخر الاسم فقط بشكل دائرة أو رقبة متصلة وفوقها نقطتان.'
        },
        {
            id: 'tanween', char: 'ـٌ', name: 'التنوين',
            forms: ['ـٌ', 'ـً', 'ـٍ', 'ـٌ'], isNonConnector: false, isSolar: false,
            unit: 'unit2', unitLabel: 'الوحدة 2: مدرستي', lessonId: 'tab-tanween_dham', color: '#0d9488',
            pureAudioKey: 'tanween_dham_sound',
            vowels: [
                { label: 'تنوين الضم (ـٌ)', glyph: 'ـٌ', audioKey: 'tanween_dham_sound' },
                { label: 'وَرْدٌ', glyph: 'وَرْدٌ', audioKey: 'tanween_dham_word_wardun' },
                { label: 'تُوتٌ', glyph: 'تُوتٌ', audioKey: 'tanween_dham_word_tootun' },
                { label: 'جَمِيلٌ', glyph: 'جَمِيلٌ', audioKey: 'tanween_dham_word_jameelun' },
                { label: 'مَوْزٍ', glyph: 'مَوْزٍ', audioKey: 'tanween_kasr_word_mawz' },
                { label: 'بَنَاتٍ', glyph: 'بَنَاتٍ', audioKey: 'tanween_kasr_word_banaat' }
            ],
            anchorWord: 'وَرْدٌ', anchorEmoji: '🌹', anchorAudioKey: 'word_ward',
            anchorSyllables: ['وَرْ', 'دٌ'],
            makhrajTip: 'نون ساكنة تُلفظ في آخر الاسم ولا تُكتب نوناً، بل ضمتان أو كسرتان أو فتحتان.',
            strokeHint: 'يوضع التنوين فوق الحرف الأخير (ـٌ / ـً) أو تحته (ـٍ).'
        },
        {
            id: 'shaddah', char: 'ـّ', name: 'الشدة',
            forms: ['ـّ', 'ـَّ', 'ـُّ', 'ـِّ'], isNonConnector: false, isSolar: false,
            unit: 'unit5', unitLabel: 'الوحدة 5: هواياتي', lessonId: 'tab-shaddah', color: '#7c3aed',
            pureAudioKey: 'shaddah_sound',
            vowels: [
                { label: 'الشدة (ـّ)', glyph: 'ـّ', audioKey: 'shaddah_sound' },
                { label: 'شدة بالفتح', glyph: 'ـَّ', audioKey: 'shaddah_fatha' },
                { label: 'شدة بالضم', glyph: 'ـُّ', audioKey: 'shaddah_dhamma' },
                { label: 'شدة بالكسر', glyph: 'ـِّ', audioKey: 'shaddah_kasra' },
                { label: 'قِطَّة', glyph: 'قِطَّة', audioKey: 'shaddah_word_qittah' },
                { label: 'تُفَّاح', glyph: 'تُفَّاح', audioKey: 'shaddah_word_tuffaah' }
            ],
            anchorWord: 'جَدِّي', anchorEmoji: '👴', anchorAudioKey: 'word_jaddi',
            anchorSyllables: ['جَدْ', 'دِي'],
            makhrajTip: 'حرفان اندمجا معاً: الأول ساكن والثاني متحرك، فننطقه بقوة وضغطة لطيفة.',
            strokeHint: 'تُكتب كحرف (w) صغير فوق الحرف المشدد مع فتحة أو ضمة أو كسرة.'
        }
    ];

    const LETTER_BY_ID = {};
    const LETTER_BY_CHAR = {};
    LETTERS_CATALOG.forEach((lt) => {
        LETTER_BY_ID[lt.id] = lt;
        LETTER_BY_CHAR[lt.char] = lt;
        if (lt.char === 'هـ') LETTER_BY_CHAR['ه'] = lt;
    });

    // ==========================================================================
    // 2. بنك مفردات معجم قراءتي المصور والناطق (114 كلمة منهجية تغطي الـ 28 حرفاً)
    // ==========================================================================
    const DICTIONARY_WORDS = [
        // --- الألف والهمزة (ا) ---
        { id: 'w_asad', word: 'أَسَد', plain: 'أسد', letter: 'ا', unit: 'unit5', unitLabel: 'الوحدة 5: هواياتي', lessonId: 'tab-letter_hamza', category: 'animals', emoji: '🦁', syllables: ['أَ', 'سَـ', 'دْ'], skill: 'همزة مفتوحة', meaning: 'حيوان مفترس قوي يُلقّب بملك الغابة.', example: 'زَأَرَ الأَسَدُ فِي الغَابَةِ.', audioKey: 'letter_hamza_word_asad' },
        { id: 'w_arnab', word: 'أَرْنَب', plain: 'أرنب', letter: 'ا', unit: 'unit5', unitLabel: 'الوحدة 5: هواياتي', lessonId: 'tab-letter_hamza', category: 'animals', emoji: '🐇', syllables: ['أَرْ', 'نَـ', 'بْ'], skill: 'مقطع ساكن', meaning: 'حيوان أليف لطيف يقفز ويحب الجزر.', example: 'قَفَزَ الأَرْنَبُ فِي الحَدِيقَةِ.', audioKey: 'letter_hamza_word_arnab' },
        { id: 'w_ameen', word: 'أَمِين', plain: 'أمين', letter: 'ا', unit: 'unit5', unitLabel: 'الوحدة 5: هواياتي', lessonId: 'tab-letter_hamza', category: 'family', emoji: '👷', syllables: ['أَ', 'مِيـ', 'نْ'], skill: 'مد بالياء', meaning: 'اسم علم ومعناه الموثوق الصادق.', example: 'أَمِينٌ بَنَّاءٌ مَاهِرٌ.', audioKey: 'letter_hamza_word_ameen' },
        { id: 'w_faar', word: 'فَأْر', plain: 'فأر', letter: 'ا', unit: 'unit5', unitLabel: 'الوحدة 5: هواياتي', lessonId: 'tab-letter_hamza', category: 'animals', emoji: '🐭', syllables: ['فَأْ', 'رْ'], skill: 'همزة ساكنة', meaning: 'حيوان قارض صغير الحجم.', example: 'هَرَبَ الفَأْرُ الصَّغِيرُ.', audioKey: 'letter_hamza_word_faar' },

        // --- الباء (ب) ---
        { id: 'w_baba', word: 'بَابَا', plain: 'بابا', letter: 'ب', unit: 'unit1', unitLabel: 'الوحدة 1: أسرتي', lessonId: 'tab-letter_b', category: 'family', emoji: '👨', syllables: ['بَا', 'بَا'], skill: 'مد بالألف', meaning: 'الأب الحنون في الأسرة.', example: 'بَابَا بَابَا، دَارُ دَادَا.', audioKey: 'letter_d_read_baba' },
        { id: 'w_babu', word: 'بَابُ', plain: 'باب', letter: 'ب', unit: 'unit1', unitLabel: 'الوحدة 1: أسرتي', lessonId: 'tab-letter_b', category: 'home_objects', emoji: '🚪', syllables: ['بَا', 'بُ'], skill: 'مد بالألف', meaning: 'مدخل الغرفة أو المنزل.', example: 'بَابُ دَارِ دَادَا.', audioKey: 'word_babu' },
        { id: 'w_baqar', word: 'بَقَر', plain: 'بقر', letter: 'ب', unit: 'unit3', unitLabel: 'الوحدة 3: ألعابي', lessonId: 'tab-letter_f_reef', category: 'animals', emoji: '🐄', syllables: ['بَـ', 'قَـ', 'رْ'], skill: 'حركات قصيرة', meaning: 'حيوانات أليفة تعطينا الحليب.', example: 'فِي رِيفِ مَنَافٍ بَقَرٌ.', audioKey: 'word_baqar' },
        { id: 'w_batt', word: 'بَطّ', plain: 'بط', letter: 'ب', unit: 'unit3', unitLabel: 'الوحدة 3: ألعابي', lessonId: 'tab-letter_ta', category: 'animals', emoji: '🦆', syllables: ['بَطْ', 'طْ'], skill: 'شدة', meaning: 'طائر يسبح في النهر والبحيرة.', example: 'فِي دَارِنَا بَطٌّ وَطُيُورٌ.', audioKey: 'word_batt' },
        { id: 'w_banat', word: 'بَنَات', plain: 'بنات', letter: 'ب', unit: 'unit2', unitLabel: 'الوحدة 2: مدرستي', lessonId: 'tab-letter_t', category: 'family', emoji: '👭', syllables: ['بَـ', 'نَا', 'تْ'], skill: 'تاء مفتوحة', meaning: 'جمع بنت، أي الفتيات.', example: 'نَبِيلٌ وَبَنَاتٌ فِي الدَّارِ.', audioKey: 'word_banat' },

        // --- التاء (ت) ---
        { id: 'w_teen', word: 'تِين', plain: 'تين', letter: 'ت', unit: 'prep', unitLabel: 'التهيئة والمدود', lessonId: 'tab-vowel_y', category: 'food_plants', emoji: '🫒', syllables: ['تِيـ', 'نْ'], skill: 'مد بالياء', meaning: 'ثمرة صيفية حلوة ولذيذة.', example: 'فِي البُسْتَانِ تِينٌ وَعِنَبٌ.', audioKey: 'vowel_y_tin' },
        { id: 'w_toot', word: 'تُوتٌ', plain: 'توت', letter: 'ت', unit: 'unit2', unitLabel: 'الوحدة 2: مدرستي', lessonId: 'tab-tanween_dham', category: 'food_plants', emoji: '🫐', syllables: ['تُو', 'تٌ'], skill: 'تنوين الضم', meaning: 'فاكهة صغيرة حلوة تنمو على الأشجار.', example: 'هَذَا تُوتٌ لَذِيذٌ.', audioKey: 'tanween_dham_word_tootun' },
        { id: 'w_tuffah', word: 'تُفَّاح', plain: 'تفاح', letter: 'ت', unit: 'unit5', unitLabel: 'الوحدة 5: هواياتي', lessonId: 'tab-shaddah', category: 'food_plants', emoji: '🍎', syllables: ['تُفْـ', 'فَا', 'حْ'], skill: 'شدة ومد بالألف', meaning: 'فاكهة صحية حمراء أو خضراء.', example: 'أَحْضَرَتْ جَدَّتِي تُفَّاحاً.', audioKey: 'shaddah_word_tuffaah' },
        { id: 'w_timsah', word: 'تَمْر', plain: 'تمر', letter: 'ت', unit: 'unit2', unitLabel: 'الوحدة 2: مدرستي', lessonId: 'tab-letter_t', category: 'food_plants', emoji: '🌴', syllables: ['تَمْـ', 'رْ'], skill: 'مقطع ساكن', meaning: 'ثمر النخيل المغذي الشهير في العراق.', example: 'فِي بُسْتَانِنَا وَرْدٌ وَتَمْرٌ.', audioKey: 'letter_t_tamr' },

        // --- الثاء (ث) ---
        { id: 'w_athath', word: 'أَثَاث', plain: 'أثاث', letter: 'ث', unit: 'unit5', unitLabel: 'الوحدة 5: هواياتي', lessonId: 'tab-letter_tha', category: 'home_objects', emoji: '🛋️', syllables: ['أَ', 'ثَا', 'ثْ'], skill: 'مد بالألف', meaning: 'تجهيزات المنزل كالسرير والأريكة والطاولة.', example: 'صَنَعَ النَّجَّارُ أَثَاثاً جَمِيلاً.', audioKey: 'word_athath' },
        { id: 'w_thalab', word: 'ثَعْلَب', plain: 'ثعلب', letter: 'ث', unit: 'unit5', unitLabel: 'الوحدة 5: هواياتي', lessonId: 'tab-letter_tha', category: 'animals', emoji: '🦊', syllables: ['ثَعْـ', 'لَـ', 'بْ'], skill: 'مقطع ساكن', meaning: 'حيوان بري ذكي ذو ذيل كثيف.', example: 'رَأَى المزارِعُ ثَعْلَباً بِالقُرْبِ.', audioKey: 'letter_tha_word_thaalab' },
        { id: 'w_thalj', word: 'ثَلْج', plain: 'ثلج', letter: 'ث', unit: 'unit5', unitLabel: 'الوحدة 5: هواياتي', lessonId: 'tab-letter_tha', category: 'nature', emoji: '❄️', syllables: ['ثَلْـ', 'جْ'], skill: 'مقطع ساكن', meaning: 'ماء متجمد أبيض ينزل في الشتاء البارد.', example: 'يَتَسَاقَطُ الثَّلْجُ فَوْقَ الجِبَالِ.', audioKey: 'letter_tha_word_thalj' },
        { id: 'w_muthallath', word: 'مُثَلَّث', plain: 'مثلث', letter: 'ث', unit: 'unit5', unitLabel: 'الوحدة 5: هواياتي', lessonId: 'tab-letter_tha', category: 'school', emoji: '🔺', syllables: ['مُـ', 'ثَلْـ', 'لَثْ'], skill: 'شدة', meaning: 'شكل هندسي له ثلاثة أضلاع وثلاث زوايا.', example: 'رَسَمَ التِّلْمِيذُ مُثَلَّثاً.', audioKey: 'letter_tha_word_muthallath' },

        // --- الجيم (ج) ---
        { id: 'w_jamal', word: 'جَمَل', plain: 'جمل', letter: 'ج', unit: 'unit4', unitLabel: 'الوحدة 4: صحتي وبيئتي', lessonId: 'tab-letter_j', category: 'animals', emoji: '🐪', syllables: ['جَـ', 'مَـ', 'لْ'], skill: 'حركات قصيرة', meaning: 'سفينة الصحراء الصبور.', example: 'يَمْشِي الجَمَلُ فِي الصَّحْرَاءِ.', audioKey: 'word_jamal' },
        { id: 'w_jaddi', word: 'جَدِّي', plain: 'جدي', letter: 'ج', unit: 'unit5', unitLabel: 'الوحدة 5: هواياتي', lessonId: 'tab-shaddah', category: 'family', emoji: '👴', syllables: ['جَدْ', 'دِي'], skill: 'شدة مكسورة', meaning: 'أبو أبي أو أبو أمي الحنون.', example: 'زُرْنَا بَيْتَ جَدِّي.', audioKey: 'word_jaddi' },
        { id: 'w_jaras', word: 'جَرَس', plain: 'جرس', letter: 'ج', unit: 'unit4', unitLabel: 'الوحدة 4: صحتي وبيئتي', lessonId: 'tab-letter_j', category: 'school', emoji: '🔔', syllables: ['جَـ', 'رَ', 'سْ'], skill: 'حركات قصيرة', meaning: 'أداة تصدر رنيناً لتنبيه التلاميذ في المدرسة.', example: 'رَنَّ جَرَسُ المَدْرَسَةِ.', audioKey: 'letter_j_word_jaras' },
        { id: 'w_dajajah', word: 'دَجَاجَة', plain: 'دجاجة', letter: 'ج', unit: 'unit4', unitLabel: 'الوحدة 4: صحتي وبيئتي', lessonId: 'tab-letter_j', category: 'animals', emoji: '🐔', syllables: ['دَ', 'جَا', 'جَـ', 'ة'], skill: 'تاء مربوطة', meaning: 'طائر أليف يبيض ويعيش في الحظيرة.', example: 'تَلْتَقِطُ الدَّجَاجَةُ الحَبَّ.', audioKey: 'letter_j_word_dajaajah' },

        // --- الحاء (ح) ---
        { id: 'w_haql', word: 'حَقْل', plain: 'حقل', letter: 'ح', unit: 'unit4', unitLabel: 'الوحدة 4: صحتي وبيئتي', lessonId: 'tab-letter_h', category: 'nature', emoji: '🌱', syllables: ['حَقْـ', 'لْ'], skill: 'مقطع ساكن', meaning: 'أرض واسعة خضراء للزراعة.', example: 'صَلَاحٌ فَلَّاحٌ يَعْمَلُ فِي الحَقْلِ.', audioKey: 'word_haql' },
        { id: 'w_hisan', word: 'حِصَان', plain: 'حصان', letter: 'ح', unit: 'unit4', unitLabel: 'الوحدة 4: صحتي وبيئتي', lessonId: 'tab-letter_h', category: 'animals', emoji: '🐎', syllables: ['حِـ', 'صَا', 'نْ'], skill: 'مد بالألف', meaning: 'حيوان سريع أصيل يُركب.', example: 'يَرْكُضُ الحِصَانُ بِسُرْعَةٍ.', audioKey: 'letter_h_word_hisaan' },
        { id: 'w_hamamah', word: 'حَمَامَة', plain: 'حمامة', letter: 'ح', unit: 'unit4', unitLabel: 'الوحدة 4: صحتي وبيئتي', lessonId: 'tab-letter_h', category: 'animals', emoji: '🕊️', syllables: ['حَـ', 'مَا', 'مَـ', 'ة'], skill: 'تاء مربوطة', meaning: 'طائر وديع يرمز للسلام.', example: 'طَارَتِ الحَمَامَةُ البَيْضَاءُ.', audioKey: 'letter_h_word_hamaamah' },
        { id: 'w_hoot', word: 'حُوت', plain: 'حوت', letter: 'ح', unit: 'unit4', unitLabel: 'الوحدة 4: صحتي وبيئتي', lessonId: 'tab-letter_h', category: 'animals', emoji: '🐋', syllables: ['حُو', 'تْ'], skill: 'مد بالواو', meaning: 'أضخم كائن يعيش في البحار والمحيطات.', example: 'يَسْبَحُ الحُوتُ فِي البَحْرِ.', audioKey: 'letter_h_word_hoot' },

        // --- الخاء (خ) ---
        { id: 'w_khayma', word: 'خَيْمَة', plain: 'خيمة', letter: 'خ', unit: 'unit5', unitLabel: 'الوحدة 5: هواياتي', lessonId: 'tab-letter_kha', category: 'home_objects', emoji: '⛺', syllables: ['خَيْـ', 'مَـ', 'ة'], skill: 'مقطع ساكن وتاء مربوطة', meaning: 'مسكن من القماش يُنصب في الرحلات.', example: 'نَصَبْنَا خَيْمَةً فِي البَرِّيَّةِ.', audioKey: 'word_khayma' },
        { id: 'w_kharoof', word: 'خَرُوف', plain: 'خروف', letter: 'خ', unit: 'prep', unitLabel: 'التهيئة والمدود', lessonId: 'tab-vowel_w', category: 'animals', emoji: '🐑', syllables: ['خَـ', 'رُو', 'فْ'], skill: 'مد بالواو', meaning: 'حيوان أليف يغطيه الصوف.', example: 'رَأَى خَلِيلٌ خَرُوفاً أَبْيَضَ.', audioKey: 'vowel_w_kharuf' },
        { id: 'w_khiyar', word: 'خِيَار', plain: 'خيار', letter: 'خ', unit: 'unit5', unitLabel: 'الوحدة 5: هواياتي', lessonId: 'tab-letter_kha', category: 'food_plants', emoji: '🥒', syllables: ['خِـ', 'يَا', 'رْ'], skill: 'مد بالألف', meaning: 'نبات أخضر طازج نأكله في السلطة.', example: 'أَخَذْتُ خِيَاراً طَازَجاً.', audioKey: 'letter_kha_word_khiyaar' },
        { id: 'w_khatam', word: 'خَاتَم', plain: 'خاتم', letter: 'خ', unit: 'unit5', unitLabel: 'الوحدة 5: هواياتي', lessonId: 'tab-letter_kha', category: 'home_objects', emoji: '💍', syllables: ['خَا', 'تَـ', 'مْ'], skill: 'مد بالألف', meaning: 'حلقة زينة تُلبس في الإصبع.', example: 'هَذَا خَاتَمٌ جَمِيلٌ.', audioKey: 'letter_kha_word_khaatam' },

        // --- الدال (د) ---
        { id: 'w_dada', word: 'دَادَا', plain: 'دادا', letter: 'د', unit: 'unit1', unitLabel: 'الوحدة 1: أسرتي', lessonId: 'tab-letters', category: 'family', emoji: '👶', syllables: ['دَا', 'دَا'], skill: 'مد بالألف', meaning: 'الطفل الرضيع الصغير المحبوب.', example: 'دَادَا دَادَا، دَارُ دَادَا.', audioKey: 'word_dada' },
        { id: 'w_dar', word: 'دَار', plain: 'دار', letter: 'د', unit: 'unit1', unitLabel: 'الوحدة 1: أسرتي', lessonId: 'tab-letters', category: 'home_objects', emoji: '🏡', syllables: ['دَا', 'رْ'], skill: 'مد بالألف', meaning: 'البيت والمنزل الذي نسكن فيه.', example: 'دَارُ نُورٍ قَرِيبَةٌ.', audioKey: 'word_dar' },
        { id: 'w_door', word: 'دُور', plain: 'دور', letter: 'د', unit: 'unit2', unitLabel: 'الوحدة 2: مدرستي', lessonId: 'tab-letter_r', category: 'home_objects', emoji: '🏘️', syllables: ['دُو', 'رْ'], skill: 'مد بالواو', meaning: 'جمع دار، أي بيوت كثيرة.', example: 'فِي القَرْيَةِ دُورٌ جَمِيلَةٌ.', audioKey: 'word_door' },
        { id: 'w_deek', word: 'دِيك', plain: 'ديك', letter: 'د', unit: 'prep', unitLabel: 'التهيئة والمدود', lessonId: 'tab-vowel_y', category: 'animals', emoji: '🐓', syllables: ['دِيـ', 'كْ'], skill: 'مد بالياء', meaning: 'طائر يصيح في الصباح الباكر.', example: 'صَاحَ الدِّيكُ عِنْدَ الفَجْرِ.', audioKey: 'vowel_y_dik' },
        { id: 'w_dub', word: 'دُبّ', plain: 'دب', letter: 'د', unit: 'unit5', unitLabel: 'الوحدة 5: هواياتي', lessonId: 'tab-shaddah', category: 'animals', emoji: '🐻', syllables: ['دُبْ', 'بْ'], skill: 'شدة', meaning: 'حيوان ضخم يكسوه الفرو.', example: 'لَعِبَتْ لُعْبَةُ الدُّبِّ الصَّغِيرِ.', audioKey: 'shaddah_word_dubb' },

        // --- الذال (ذ) ---
        { id: 'w_dhubab', word: 'ذُبَاب', plain: 'ذباب', letter: 'ذ', unit: 'unit6', unitLabel: 'الوحدة 6: العالم من حولي', lessonId: 'tab-letter_dhal', category: 'animals', emoji: '🪰', syllables: ['ذُ', 'بَا', 'بْ'], skill: 'مد بالألف', meaning: 'حشرة صغيرة تطير وتنقل الجراثيم، فنحافظ على النظافة.', example: 'نُغَطِّي الطَّعَامَ مِنَ الذُّبَابِ.', audioKey: 'word_dhubab' },
        { id: 'w_dhib', word: 'ذِئْب', plain: 'ذئب', letter: 'ذ', unit: 'unit6', unitLabel: 'الوحدة 6: العالم من حولي', lessonId: 'tab-letter_dhal', category: 'animals', emoji: '🐺', syllables: ['ذِئْـ', 'بْ'], skill: 'همزة على الياء', meaning: 'حيوان بري مفترس يعيش في الجبال والبراري.', example: 'عَوَى الذِّئْبُ فِي البَرِّيَّةِ.', audioKey: 'letter_dhal_word_dhib' },
        { id: 'w_dhura', word: 'ذُرَة', plain: 'ذرة', letter: 'ذ', unit: 'unit6', unitLabel: 'الوحدة 6: العالم من حولي', lessonId: 'tab-letter_dhal', category: 'food_plants', emoji: '🌽', syllables: ['ذُ', 'رَ', 'ة'], skill: 'تاء مربوطة', meaning: 'نبات ذو حبوب صفراء شهية ومغذية.', example: 'أَكَلْنَا الذُّرَةَ المَشْوِيَّةَ.', audioKey: 'letter_dhal_word_dhura' },
        { id: 'w_dhayl', word: 'ذَيْل', plain: 'ذيل', letter: 'ذ', unit: 'unit6', unitLabel: 'الوحدة 6: العالم من حولي', lessonId: 'tab-letter_dhal', category: 'animals', emoji: '🦊', syllables: ['ذَيْـ', 'لْ'], skill: 'مقطع ساكن', meaning: 'الطرف الخلفي في جسم الحيوان أو الطائر.', example: 'لِلْخَرُوفِ ذَيْلٌ قَصِيرٌ.', audioKey: 'letter_dhal_word_dhayl' },

        // --- الراء (ر) ---
        { id: 'w_reem', word: 'رِيم', plain: 'ريم', letter: 'ر', unit: 'unit1', unitLabel: 'الوحدة 1: أسرتي', lessonId: 'tab-letter_r', category: 'animals', emoji: '🦌', syllables: ['رِيـ', 'مْ'], skill: 'مد بالياء', meaning: 'الغزال الأبيض الرشيق واسم فتاة.', example: 'رِيمُ تَرْسُمُ وَرْداً.', audioKey: 'word_reem' },
        { id: 'w_reef', word: 'رِيف', plain: 'ريف', letter: 'ر', unit: 'unit3', unitLabel: 'الوحدة 3: ألعابي', lessonId: 'tab-letter_f_reef', category: 'nature', emoji: '🌾', syllables: ['رِيـ', 'فْ'], skill: 'مد بالياء', meaning: 'الأرض الزراعية الهادئة خارج المدينة.', example: 'نَزُورُ رِيفَ مَنَافٍ.', audioKey: 'word_reef' },
        { id: 'w_reesh', word: 'رِيش', plain: 'ريش', letter: 'ر', unit: 'prep', unitLabel: 'التهيئة والمدود', lessonId: 'tab-vowel_y', category: 'animals', emoji: '🪶', syllables: ['رِيـ', 'شْ'], skill: 'مد بالياء', meaning: 'ما يغطي جسم الطيور ليساعدها على الطيران.', example: 'رِيشُ الطَّائِرِ مُلَوَّنٌ.', audioKey: 'vowel_y_rish' },
        { id: 'w_ruzz', word: 'رُزّ', plain: 'رز', letter: 'ر', unit: 'unit4', unitLabel: 'الوحدة 4: صحتي وبيئتي', lessonId: 'tab-letter_z', category: 'food_plants', emoji: '🍚', syllables: ['رُزْ', 'زْ'], skill: 'شدة', meaning: 'حبوب بيضاء تُطبخ وتُقدَّم في وجبة الغداء.', example: 'طَبَخَتْ أُمِّي الرُّزَّ.', audioKey: 'letter_z_word_ruzz' },

        // --- الزاي (ز) ---
        { id: 'w_zoraq', word: 'زَوْرَق', plain: 'زورق', letter: 'ز', unit: 'unit4', unitLabel: 'الوحدة 4: صحتي وبيئتي', lessonId: 'tab-letter_z', category: 'nature', emoji: '⛵', syllables: ['زَوْ', 'رَ', 'قْ'], skill: 'مقطع ساكن', meaning: 'قارب صغير يبحر في النهر.', example: 'زَوْرَقُ أَيْمَنَ يَسْبَحُ فِي النَّهْرِ.', audioKey: 'word_zoraq' },
        { id: 'w_zaytoon', word: 'زَيْتُون', plain: 'زيتون', letter: 'ز', unit: 'unit4', unitLabel: 'الوحدة 4: صحتي وبيئتي', lessonId: 'tab-letter_z', category: 'food_plants', emoji: '🫒', syllables: ['زَيْـ', 'تُو', 'نْ'], skill: 'مد بالواو', meaning: 'شجرة مباركة نستخرج من ثمرها الزيت.', example: 'فِي البُسْتَانِ زَيْتُونٌ وَعِنَبٌ.', audioKey: 'faseeh_word_zaytoon' },
        { id: 'w_zahrah', word: 'زَهْرَة', plain: 'زهرة', letter: 'ز', unit: 'unit4', unitLabel: 'الوحدة 4: صحتي وبيئتي', lessonId: 'tab-letter_z', category: 'food_plants', emoji: '🌸', syllables: ['زَهْـ', 'رَ', 'ة'], skill: 'تاء مربوطة', meaning: 'نبتة ذات بتلات عطرة وألوان زاهية.', example: 'سَقَيْتُ الزَّهْرَةَ بِالمَاءِ.', audioKey: 'letter_z_word_zahrah' },
        { id: 'w_zabeeb', word: 'زَبِيب', plain: 'زبيب', letter: 'ز', unit: 'unit4', unitLabel: 'الوحدة 4: صحتي وبيئتي', lessonId: 'tab-letter_z', category: 'food_plants', emoji: '🍇', syllables: ['زَ', 'بِيـ', 'بْ'], skill: 'مد بالياء', meaning: 'عنب مجفف حلو المذاق.', example: 'وَزَنَ قَدُّورِي زَبِيبَ مَازِنٍ.', audioKey: 'letter_z_word_zabeeb' },

        // --- السين (س) ---
        { id: 'w_sarah', word: 'سَارَة', plain: 'سارة', letter: 'س', unit: 'unit2', unitLabel: 'الوحدة 2: مدرستي', lessonId: 'tab-letter_marboota', category: 'family', emoji: '👩‍🎨', syllables: ['سَا', 'رَ', 'ة'], skill: 'تاء مربوطة', meaning: 'اسم علم لبنت مجتهدة.', example: 'فِي مَدْرَسَةِ سَارَةَ نَتَعَلَّمُ.', audioKey: 'word_sarah' },
        { id: 'w_salim', word: 'سَالِم', plain: 'سالم', letter: 'س', unit: 'unit3', unitLabel: 'الوحدة 3: ألعابي', lessonId: 'tab-letter_ayn', category: 'family', emoji: '🧑‍🌾', syllables: ['سَا', 'لِـ', 'مْ'], skill: 'مد بالألف', meaning: 'اسم علم لمزارع نشيط.', example: 'سَالِمٌ زَرَّاعٌ نَشِيطٌ.', audioKey: 'faseeh_word_salim' },
        { id: 'w_sayyarah', word: 'سَيَّارَة', plain: 'سيارة', letter: 'س', unit: 'unit5', unitLabel: 'الوحدة 5: هواياتي', lessonId: 'tab-shaddah', category: 'home_objects', emoji: '🚗', syllables: ['سَيْـ', 'يَا', 'رَ', 'ة'], skill: 'شدة وتاء مربوطة', meaning: 'مركبة تسير على أربع عجلات.', example: 'مَرَّتِ السَّيَّارَةُ فِي الشَّارِعِ.', audioKey: 'shaddah_word_sayyaarah' },
        { id: 'w_saboorah', word: 'سَبُّورَة', plain: 'سبورة', letter: 'س', unit: 'unit5', unitLabel: 'الوحدة 5: هواياتي', lessonId: 'tab-shaddah', category: 'school', emoji: '🧑‍🏫', syllables: ['سَبْـ', 'بُو', 'رَ', 'ة'], skill: 'شدة ومد بالواو', meaning: 'لوح صفي يكتب عليه المعلم والتلاميذ.', example: 'كَتَبَ المُعَلِّمُ عَلَى السَّبُّورَةِ.', audioKey: 'shaddah_word_sabboorah' },

        // --- الشين (ش) ---
        { id: 'w_shams', word: 'شَمْس', plain: 'شمس', letter: 'ش', unit: 'unit4', unitLabel: 'الوحدة 4: صحتي وبيئتي', lessonId: 'tab-letter_sh', category: 'nature', emoji: '☀️', syllables: ['شَمْـ', 'سْ'], skill: 'مقطع ساكن', meaning: 'نجم مضيء يمنح الأرض الضوء والدفء نهاراً.', example: 'تَطْلُعُ الشَّمْسُ فِي الصَّبَاحِ.', audioKey: 'letter_sh_word_shams' },
        { id: 'w_shurti', word: 'شُرْطِيّ', plain: 'شرطي', letter: 'ش', unit: 'unit4', unitLabel: 'الوحدة 4: صحتي وبيئتي', lessonId: 'tab-letter_sh', category: 'family', emoji: '👮', syllables: ['شُرْ', 'طِيْـ', 'يْ'], skill: 'مقطع ساكن وشدة', meaning: 'رجل الأمن الذي ينظم المرور ويحمي الناس.', example: 'شَامِلٌ شُرْطِيُّ المُرُورِ.', audioKey: 'word_shurti' },
        { id: 'w_ashjar', word: 'أَشْجَار', plain: 'أشجار', letter: 'ش', unit: 'unit4', unitLabel: 'الوحدة 4: صحتي وبيئتي', lessonId: 'tab-letter_sh', category: 'food_plants', emoji: '🌳', syllables: ['أَشْـ', 'جَا', 'رْ'], skill: 'مد بالألف', meaning: 'نباتات كبيرة ذات جذوع وأغصان وأوراق.', example: 'فِي الحَدِيقَةِ أَشْجَارٌ خَضْرَاءُ.', audioKey: 'letter_sh_word_ashjaar' },
        { id: 'w_mishmish', word: 'مِشْمِش', plain: 'مشمش', letter: 'ش', unit: 'unit4', unitLabel: 'الوحدة 4: صحتي وبيئتي', lessonId: 'tab-letter_sh', category: 'food_plants', emoji: '🍑', syllables: ['مِشْـ', 'مِـ', 'شْ'], skill: 'مقطع ساكن', meaning: 'فاكهة صيفية صفراء ذهبية لذيذة.', example: 'أَكَلَ شَامِلٌ ثَمَرَ المِشْمِشِ.', audioKey: 'letter_sh_word_mishmish' },

        // --- الصاد (ص) ---
        { id: 'w_salah', word: 'صَلَاح', plain: 'صلاح', letter: 'ص', unit: 'unit4', unitLabel: 'الوحدة 4: صحتي وبيئتي', lessonId: 'tab-letter_h', category: 'family', emoji: '🧑‍🌾', syllables: ['صَـ', 'لَا', 'حْ'], skill: 'مد بالألف', meaning: 'اسم علم معناه الاستقامة والخير.', example: 'صَلَاحٌ فَلَّاحٌ عِنْدَهُ حَقْلٌ.', audioKey: 'word_salah' },
        { id: 'w_saqr', word: 'صَقْر', plain: 'صقر', letter: 'ص', unit: 'unit4', unitLabel: 'الوحدة 4: صحتي وبيئتي', lessonId: 'tab-letter_sad', category: 'animals', emoji: '🦅', syllables: ['صَقْـ', 'رْ'], skill: 'مقطع ساكن', meaning: 'طائر جارح حاد البصر وسريع الطيران.', example: 'حَلَّقَ الصَّقْرُ عَالِياً فِي السَّمَاءِ.', audioKey: 'letter_sad_word_saqr' },
        { id: 'w_saboon', word: 'صَابُون', plain: 'صابون', letter: 'ص', unit: 'unit4', unitLabel: 'الوحدة 4: صحتي وبيئتي', lessonId: 'tab-letter_sad', category: 'home_objects', emoji: '🧼', syllables: ['صَا', 'بُو', 'نْ'], skill: 'مد بالألف والواو', meaning: 'مادة نغسل بها أيدينا للحفاظ على النظافة.', example: 'نَغْسِلُ أَيْدِيَنَا بِالمَاءِ وَالصَّابُونِ.', audioKey: 'letter_sad_word_saaboon' },
        { id: 'w_sarookh', word: 'صَارُوخ', plain: 'صاروخ', letter: 'ص', unit: 'unit4', unitLabel: 'الوحدة 4: صحتي وبيئتي', lessonId: 'tab-letter_sad', category: 'school', emoji: '🚀', syllables: ['صَا', 'رُو', 'خْ'], skill: 'مد بالألف والواو', meaning: 'مركبة سريعة تنطلق نحو الفضاء.', example: 'اِنْطَلَقَ الصَّارُوخُ إِلَى الفَضَاءِ.', audioKey: 'letter_sad_word_saarookh' },

        // --- الضاد (ض) ---
        { id: 'w_hawdh', word: 'حَوْض', plain: 'حوض', letter: 'ض', unit: 'unit5', unitLabel: 'الوحدة 5: هواياتي', lessonId: 'tab-letter_dhad', category: 'home_objects', emoji: '🏊', syllables: ['حَوْ', 'ضْ'], skill: 'مقطع ساكن', meaning: 'مكان ممتلئ بالماء للسباحة أو سقي الزرع.', example: 'حَوْضُ السِّبَاحَةِ نَظِيفٌ.', audioKey: 'word_hawdh' },
        { id: 'w_difda', word: 'ضِفْدَع', plain: 'ضفدع', letter: 'ض', unit: 'unit5', unitLabel: 'الوحدة 5: هواياتي', lessonId: 'tab-letter_dhad', category: 'animals', emoji: '🐸', syllables: ['ضِفْـ', 'دَ', 'عْ'], skill: 'مقطع ساكن', meaning: 'كائن برمائي يقفز قرب الماء.', example: 'قَفَزَ الضِّفْدَعُ إِلَى البِرْكَةِ.', audioKey: 'letter_dhad_word_difda' },
        { id: 'w_bayd', word: 'بَيْض', plain: 'بيض', letter: 'ض', unit: 'unit5', unitLabel: 'الوحدة 5: هواياتي', lessonId: 'tab-letter_dhad', category: 'food_plants', emoji: '🥚', syllables: ['بَيْـ', 'ضْ'], skill: 'مقطع ساكن', meaning: 'غذاء مفيد تبيضه الدجاجة.', example: 'أَكَلْتُ البَيْضَ فِي الفَطُورِ.', audioKey: 'letter_dhad_word_bayd' },
        { id: 'w_dabit', word: 'ضَابِط', plain: 'ضابط', letter: 'ض', unit: 'unit5', unitLabel: 'الوحدة 5: هواياتي', lessonId: 'tab-letter_dhad', category: 'family', emoji: '👮', syllables: ['ضَا', 'بِـ', 'طْ'], skill: 'مد بالألف', meaning: 'قائد منظم يحفظ النظام والأمان.', example: 'ضَابِطُ الشُّرْطَةِ شُجَاعٌ.', audioKey: 'letter_dhad_word_daabit' },

        // --- الطاء (ط) ---
        { id: 'w_tariq', word: 'طَارِق', plain: 'طارق', letter: 'ط', unit: 'unit3', unitLabel: 'الوحدة 3: ألعابي', lessonId: 'tab-letter_ta', category: 'family', emoji: '👦', syllables: ['طَا', 'رِ', 'قْ'], skill: 'مد بالألف', meaning: 'اسم علم لتلميذ نجيب.', example: 'طَارِقٌ يَلْعَبُ بِالبَطِّ.', audioKey: 'word_tariq' },
        { id: 'w_tuyoor', word: 'طُيُور', plain: 'طيور', letter: 'ط', unit: 'unit3', unitLabel: 'الوحدة 3: ألعابي', lessonId: 'tab-letter_ta', category: 'animals', emoji: '🐦', syllables: ['طُـ', 'يُو', 'رْ'], skill: 'مد بالواو', meaning: 'كائنات ذات أجنحة وريش تطير في السماء.', example: 'طُيُورُ طَارِقٍ تُغَرِّدُ.', audioKey: 'word_tuyoor' },
        { id: 'w_tayyarah', word: 'طَيَّارَة', plain: 'طيارة', letter: 'ط', unit: 'unit4', unitLabel: 'الوحدة 4: صحتي وبيئتي', lessonId: 'tab-letter_sad', category: 'school', emoji: '✈️', syllables: ['طَيْـ', 'يَا', 'رَ', 'ة'], skill: 'شدة وتاء مربوطة', meaning: 'لعبة ورقية أو مركبة تطير في الهواء.', example: 'صَنَعَ وَقَّاصٌ طَيَّارَةً مِنَ الوَرَقِ.', audioKey: 'word_tayyarah' },
        { id: 'w_qitar', word: 'قِطَار', plain: 'قطار', letter: 'ط', unit: 'unit2', unitLabel: 'الوحدة 2: مدرستي', lessonId: 'tab-letter_ta', category: 'home_objects', emoji: '🚂', syllables: ['قِـ', 'طَا', 'رْ'], skill: 'مد بالألف', meaning: 'وسيلة نقل طويلة تسير على سكة الحديد.', example: 'لَعِبَ لُطْفِي بِالقِطَارِ.', audioKey: 'word_qitar' },

        // --- الظاء (ظ) ---
        { id: 'w_natheef', word: 'نَظِيف', plain: 'نظيف', letter: 'ظ', unit: 'unit6', unitLabel: 'الوحدة 6: العالم من حولي', lessonId: 'tab-letter_dha', category: 'school', emoji: '✨', syllables: ['نَـ', 'ظِيـ', 'فْ'], skill: 'مد بالياء', meaning: 'خَالٍ مِنَ الأَوْسَاخِ وَمُرَتَّبٌ.', example: 'مُنْتَظَرٌ تِلْمِيذٌ نَظِيفٌ.', audioKey: 'word_natheef' },
        { id: 'w_mahfooth', word: 'مَحْفُوظ', plain: 'محفوظ', letter: 'ظ', unit: 'unit6', unitLabel: 'الوحدة 6: العالم من حولي', lessonId: 'tab-letter_dha', category: 'family', emoji: '🧒', syllables: ['مَحْـ', 'فُو', 'ظْ'], skill: 'مد بالواو', meaning: 'اسم علم ومعناه المصون المحمي.', example: 'مَحْفُوظٌ وَظَافِرٌ صَدِيقَانِ.', audioKey: 'word_mahfooth' },
        { id: 'w_nazzarah', word: 'نَظَّارَة', plain: 'نظارة', letter: 'ظ', unit: 'unit6', unitLabel: 'الوحدة 6: العالم من حولي', lessonId: 'tab-letter_dha', category: 'home_objects', emoji: '👓', syllables: ['نَظْـ', 'ظَا', 'رَ', 'ة'], skill: 'شدة وتاء مربوطة', meaning: 'عدستان توضعان أمام العينين لتوضيح الرؤية.', example: 'يَرْتَدِي جَدِّي نَظَّارَةً طِبِّيَّةً.', audioKey: 'letter_dha_word_nazzaarah' },
        { id: 'w_zarf', word: 'ظَرْف', plain: 'ظرف', letter: 'ظ', unit: 'unit6', unitLabel: 'الوحدة 6: العالم من حولي', lessonId: 'tab-letter_dha', category: 'school', emoji: '✉️', syllables: ['ظَرْ', 'فْ'], skill: 'مقطع ساكن', meaning: 'غلاف ورقي نضع بداخله الرسالة أو البطاقة.', example: 'وَضَعْتُ الرِّسَالَةَ فِي الظَّرْفِ.', audioKey: 'letter_dha_word_zarf' },

        // --- العين (ع) ---
        { id: 'w_alam', word: 'عَلَم', plain: 'علم', letter: 'ع', unit: 'unit3', unitLabel: 'الوحدة 3: ألعابي', lessonId: 'tab-letter_ayn', category: 'school', emoji: '🇮🇶', syllables: ['عَـ', 'لَـ', 'مْ'], skill: 'حركات قصيرة', meaning: 'راية الوطن التي نرفعها باعتزاز.', example: 'عَلَمُ بِلَادِي مَرْفُوعٌ.', audioKey: 'word_alam' },
        { id: 'w_inab', word: 'عِنَب', plain: 'عنب', letter: 'ع', unit: 'unit3', unitLabel: 'الوحدة 3: ألعابي', lessonId: 'tab-letter_ayn', category: 'food_plants', emoji: '🍇', syllables: ['عِـ', 'نَـ', 'بْ'], skill: 'حركات قصيرة', meaning: 'فاكهة لذيذة تنمو في عناقيد خضراء أو حمراء.', example: 'فِي بُسْتَانِ سَالِمٍ عِنَبٌ.', audioKey: 'letter_ayn_salim_word_inab' },
        { id: 'w_iraq', word: 'عِرَاق', plain: 'عراق', letter: 'ع', unit: 'unit3', unitLabel: 'الوحدة 3: ألعابي', lessonId: 'tab-letter_ayn', category: 'nature', emoji: '🗺️', syllables: ['عِـ', 'رَا', 'قْ'], skill: 'مد بالألف', meaning: 'وطننا الحبيب أرض النهرين دجلة والفرات.', example: 'نُحِبُّ العِرَاقَ بَلَدَنَا الغَالِي.', audioKey: 'letter_ayn_salim_word_iraq' },
        { id: 'w_luban', word: 'لُعْبَة', plain: 'لعبة', letter: 'ع', unit: 'unit3', unitLabel: 'الوحدة 3: ألعابي', lessonId: 'tab-letter_ayn', category: 'home_objects', emoji: '🧸', syllables: ['لُعْـ', 'بَـ', 'ة'], skill: 'مقطع ساكن', meaning: 'أداة يلعب بها الأطفال ويفرحون.', example: 'هَذِهِ لُعْبَةٌ جَمِيلَةٌ.', audioKey: 'letter_ayn_salim_word_lubah' },

        // --- الغين (غ) ---
        { id: 'w_ghazal', word: 'غَزَال', plain: 'غزال', letter: 'غ', unit: 'unit6', unitLabel: 'الوحدة 6: العالم من حولي', lessonId: 'tab-letter_ghayn', category: 'animals', emoji: '🦌', syllables: ['غَـ', 'زَا', 'لْ'], skill: 'مد بالألف', meaning: 'حيوان رشيق وسريع ذو قرون جميلة.', example: 'غَزَالٌ وَغُرَابٌ صَدِيقَانِ.', audioKey: 'word_ghazal' },
        { id: 'w_ghurab', word: 'غُرَاب', plain: 'غراب', letter: 'غ', unit: 'unit6', unitLabel: 'الوحدة 6: العالم من حولي', lessonId: 'tab-letter_ghayn', category: 'animals', emoji: '🐦‍⬛', syllables: ['غُـ', 'رَا', 'بْ'], skill: 'مد بالألف', meaning: 'طائر أسود ذكي شرب من الجرة بالحجارة.', example: 'شَرِبَ الغُرَابُ المَاءَ بِذَكَاءٍ.', audioKey: 'word_ghurab' },
        { id: 'w_ghaba', word: 'غَابَة', plain: 'غابة', letter: 'غ', unit: 'unit6', unitLabel: 'الوحدة 6: العالم من حولي', lessonId: 'tab-letter_ghayn', category: 'nature', emoji: '🌲', syllables: ['غَا', 'بَـ', 'ة'], skill: 'مد وتاء مربوطة', meaning: 'أرض كثيرة الأشجار تعيش فيها الطيور والحيوانات.', example: 'رَكَضَ الغَزَالُ فِي الغَابَةِ.', audioKey: 'letter_ghayn_word_ghaabah' },
        { id: 'w_asbagh', word: 'أَصْبَاغ', plain: 'أصباغ', letter: 'غ', unit: 'unit6', unitLabel: 'الوحدة 6: العالم من حولي', lessonId: 'tab-letter_ghayn', category: 'school', emoji: '🎨', syllables: ['أَصْـ', 'بَا', 'غْ'], skill: 'غين متطرفة', meaning: 'ألوان نرسم ونلوّن بها اللوحات.', example: 'أَصْبَاغُ هِشَامٍ جَمِيلَةٌ.', audioKey: 'letter_ghayn_word_asbaagh' },

        // --- الفاء (ف) ---
        { id: 'w_fadi', word: 'فَادِي', plain: 'فادي', letter: 'ف', unit: 'unit1', unitLabel: 'الوحدة 1: أسرتي', lessonId: 'tab-letter_f', category: 'family', emoji: '🧒', syllables: ['فَا', 'دِي'], skill: 'مد بالألف والياء', meaning: 'اسم علم لتلميذ مهذب.', example: 'فَادِي يَقْرَأُ فِي الدَّارِ.', audioKey: 'letter_f_read_fadi' },
        { id: 'w_feel', word: 'فِيل', plain: 'فيل', letter: 'ف', unit: 'prep', unitLabel: 'التهيئة والمدود', lessonId: 'tab-vowel_y', category: 'animals', emoji: '🐘', syllables: ['فِيـ', 'لْ'], skill: 'مد بالياء', meaning: 'حيوان ضخم له خرطوم طويل وأذنان كبيرتان.', example: 'شَاهَدْنَا الفِيلَ الكَبِيرَ.', audioKey: 'vowel_y_fil' },
        { id: 'w_farasha', word: 'فَرَاشَة', plain: 'فراشة', letter: 'ف', unit: 'unit3', unitLabel: 'الوحدة 3: ألعابي', lessonId: 'tab-letter_f_reef', category: 'animals', emoji: '🦋', syllables: ['فَـ', 'رَا', 'شَـ', 'ة'], skill: 'تاء مربوطة', meaning: 'حشرة جميلة ذات أجنحة ملونة تطير فوق الأزهار.', example: 'حَطَّتِ الفَرَاشَةُ عَلَى الوَرْدَةِ.', audioKey: 'letter_f_farasha' },
        { id: 'w_fanous', word: 'فَانُوس', plain: 'فانوس', letter: 'ف', unit: 'unit1', unitLabel: 'الوحدة 1: أسرتي', lessonId: 'tab-letter_f', category: 'home_objects', emoji: '🏮', syllables: ['فَا', 'نُو', 'سْ'], skill: 'مد بالألف والواو', meaning: 'مصباح مضيء ينير المكان.', example: 'أَضَاءَ الفَانُوسُ الغُرْفَةَ.', audioKey: 'letter_f_fanous' },

        // --- القاف (ق) ---
        { id: 'w_qalam', word: 'قَلَم', plain: 'قلم', letter: 'ق', unit: 'unit2', unitLabel: 'الوحدة 2: مدرستي', lessonId: 'tab-letter_q_booq', category: 'school', emoji: '✏️', syllables: ['قَـ', 'لَـ', 'مْ'], skill: 'حركات قصيرة', meaning: 'أداة نكتب ونرسم بها في الدفتر.', example: 'قَلَمُ التِّلْمِيذِ نَظِيفٌ.', audioKey: 'word_qalam' },
        { id: 'w_booq', word: 'بُوق', plain: 'بوق', letter: 'ق', unit: 'unit3', unitLabel: 'الوحدة 3: ألعابي', lessonId: 'tab-letter_q_booq', category: 'home_objects', emoji: '🎺', syllables: ['بُو', 'قْ'], skill: 'مد بالواو', meaning: 'آلة للنفخ تصدر صوتاً عالياً.', example: 'بُوقُ نَدِيمٍ قَدِيمٌ.', audioKey: 'word_booq' },
        { id: 'w_qamar', word: 'الْقَمَرُ', plain: 'القمر', letter: 'ق', unit: 'unit6', unitLabel: 'الوحدة 6: العالم من حولي', lessonId: 'tab-al_shamsiyyah_qamariyyah', category: 'nature', emoji: '🌙', syllables: ['الْـ', 'قَـ', 'مَـ', 'رُ'], skill: 'لام قمرية', meaning: 'جرم سماوي ينير السماء ليلاً.', example: 'يَظْهَرُ القَمَرُ فِي اللَّيْلِ.', audioKey: 'lam_word_alqamar' },
        { id: 'w_qittah', word: 'قِطَّة', plain: 'قطة', letter: 'ق', unit: 'unit5', unitLabel: 'الوحدة 5: هواياتي', lessonId: 'tab-shaddah', category: 'animals', emoji: '🐱', syllables: ['قِطْـ', 'طَـ', 'ة'], skill: 'شدة وتاء مربوطة', meaning: 'حيوان أليف صغير يموء ويحب اللعب.', example: 'فِي بَيْتِ جَدِّي قِطَّةٌ لَطِيفَةٌ.', audioKey: 'shaddah_word_qittah' },

        // --- الكاف (ك) ---
        { id: 'w_kitab', word: 'كِتَاب', plain: 'كتاب', letter: 'ك', unit: 'unit5', unitLabel: 'الوحدة 5: هواياتي', lessonId: 'tab-letter_kaf', category: 'school', emoji: '📖', syllables: ['كِـ', 'تَا', 'بْ'], skill: 'مد بالألف', meaning: 'صفحات مطبوعة ومجلدة نقرأ فيها العلم والقصص.', example: 'كِتَابُ قِرَاءَتِي مُفِيدٌ.', audioKey: 'word_kitab' },
        { id: 'w_kalb', word: 'كَلْب', plain: 'كلب', letter: 'ك', unit: 'unit5', unitLabel: 'الوحدة 5: هواياتي', lessonId: 'tab-letter_kaf', category: 'animals', emoji: '🐕', syllables: ['كَلْـ', 'بْ'], skill: 'مقطع ساكن', meaning: 'حيوان أليف وفيّ يحرس الدار والمزرعة.', example: 'حَرَسَ الكَلْبُ الحَقْلَ.', audioKey: 'letter_kaf_word_kalb' },
        { id: 'w_kurah', word: 'كُرَة', plain: 'كرة', letter: 'ك', unit: 'unit5', unitLabel: 'الوحدة 5: هواياتي', lessonId: 'tab-letter_kaf', category: 'school', emoji: '⚽', syllables: ['كُـ', 'رَ', 'ة'], skill: 'تاء مربوطة', meaning: 'جسم مستدير نلعب به الرياضة في الساحة.', example: 'لَعِبَ كَامِلٌ بِالكُرَةِ.', audioKey: 'letter_kaf_word_kurah' },
        { id: 'w_koob', word: 'كُوب', plain: 'كوب', letter: 'ك', unit: 'unit5', unitLabel: 'الوحدة 5: هواياتي', lessonId: 'tab-letter_kaf', category: 'home_objects', emoji: '🥤', syllables: ['كُو', 'بْ'], skill: 'مد بالواو', meaning: 'إناء نشرب فيه الماء والحليب.', example: 'شَرِبْتُ كُوبَ حَلِيبٍ.', audioKey: 'letter_kaf_word_koob' },

        // --- اللام (ل) ---
        { id: 'w_nabeel', word: 'نَبِيل', plain: 'نبيل', letter: 'ل', unit: 'unit3', unitLabel: 'الوحدة 3: ألعابي', lessonId: 'tab-letter_l_nabeel', category: 'family', emoji: '🥛', syllables: ['نَـ', 'بِيـ', 'لْ'], skill: 'مد بالياء', meaning: 'اسم علم لبقال أمين في الدرس.', example: 'نَبِيلٌ بَقَّالٌ يَبِيعُ اللَّبَنَ.', audioKey: 'word_nabeel' },
        { id: 'w_laban', word: 'لَبَن', plain: 'لبن', letter: 'ل', unit: 'unit3', unitLabel: 'الوحدة 3: ألعابي', lessonId: 'tab-letter_l_nabeel', category: 'food_plants', emoji: '🥛', syllables: ['لَـ', 'بَـ', 'نْ'], skill: 'حركات قصيرة', meaning: 'شراب أبيض مغذٍّ يقوّي العظام.', example: 'لَدَيْنَا لَبَنٌ وَلَدَيْنَا رُمَّانٌ.', audioKey: 'letter_l_nabeel_word_laban' },
        { id: 'w_laymun', word: 'لَيْمُون', plain: 'ليمون', letter: 'ل', unit: 'prep', unitLabel: 'التهيئة والمدود', lessonId: 'tab-vowel_w', category: 'food_plants', emoji: '🍋', syllables: ['لَيْـ', 'مُو', 'نْ'], skill: 'مد بالواو', meaning: 'ثمرة صفراء حامضة غنية بفيتامين سي.', example: 'عَصِيرُ اللَّيْمُونِ مُنْعِشٌ.', audioKey: 'letter_m_laymun' },
        { id: 'w_bilad', word: 'بِلَاد', plain: 'بلاد', letter: 'ل', unit: 'unit3', unitLabel: 'الوحدة 3: ألعابي', lessonId: 'tab-letter_ayn', category: 'nature', emoji: '🌍', syllables: ['بِـ', 'لَا', 'دْ'], skill: 'مد بالألف', meaning: 'الأرض والوطن الذي نعيش فيه.', example: 'عَلَمُ بِلَادِي جَمِيلٌ.', audioKey: 'word_bilad' },

        // --- الميم (م) ---
        { id: 'w_mama', word: 'مَامَا', plain: 'ماما', letter: 'م', unit: 'unit1', unitLabel: 'الوحدة 1: أسرتي', lessonId: 'tab-letter_m', category: 'family', emoji: '👩', syllables: ['مَا', 'مَا'], skill: 'مد بالألف', meaning: 'الأم الرؤوم التي ترعانا وتحبنا.', example: 'مَامَا مَامَا، دَادَا نَامَ.', audioKey: 'word_mama' },
        { id: 'w_maktaba', word: 'مَكْتَبَة', plain: 'مكتبة', letter: 'م', unit: 'unit2', unitLabel: 'الوحدة 2: مدرستي', lessonId: 'tab-letter_marboota', category: 'school', emoji: '🏫', syllables: ['مَكْـ', 'تَـ', 'بَـ', 'ة'], skill: 'مقطع ساكن وتاء مربوطة', meaning: 'مكان مرتب يحتوي على الكتب والمجلات للقراءة.', example: 'فِي مَدْرَسَتِنَا مَكْتَبَةٌ كَبِيرَةٌ.', audioKey: 'word_maktaba' },
        { id: 'w_mizan', word: 'مِيزَان', plain: 'ميزان', letter: 'م', unit: 'unit4', unitLabel: 'الوحدة 4: صحتي وبيئتي', lessonId: 'tab-letter_z', category: 'home_objects', emoji: '⚖️', syllables: ['مِيـ', 'زَا', 'نْ'], skill: 'مد بالياء والألف', meaning: 'آلة نزن بها الفواكه والحبوب بدقة.', example: 'مِيزَانُ قَدُّورِي دَقِيقٌ.', audioKey: 'word_mizan' },
        { id: 'w_mawz', word: 'مَوْز', plain: 'موز', letter: 'م', unit: 'unit1', unitLabel: 'الوحدة 1: أسرتي', lessonId: 'tab-letter_m', category: 'food_plants', emoji: '🍌', syllables: ['مَوْ', 'زْ'], skill: 'مقطع ساكن', meaning: 'فاكهة صفراء حلوة ولينة.', example: 'المَوْزُ فَاكِهَةٌ مُفِيدَةٌ.', audioKey: 'letter_m_mawz' },
        { id: 'w_matar', word: 'مَطَر', plain: 'مطر', letter: 'م', unit: 'unit3', unitLabel: 'الوحدة 3: ألعابي', lessonId: 'tab-letter_ta', category: 'nature', emoji: '🌧️', syllables: ['مَـ', 'طَـ', 'رْ'], skill: 'حركات قصيرة', meaning: 'قطرات الماء التي تنزل من السحاب لتسقي الزرع.', example: 'نَزَلَ المَطَرُ مِنَ السَّمَاءِ.', audioKey: 'word_matar' },

        // --- النون (ن) ---
        { id: 'w_noor', word: 'نُور', plain: 'نور', letter: 'ن', unit: 'unit2', unitLabel: 'الوحدة 2: مدرستي', lessonId: 'tab-letter_n', category: 'family', emoji: '💡', syllables: ['نُو', 'رْ'], skill: 'مد بالواو', meaning: 'الضياء الساطع واسم بنت في الدرس.', example: 'دَارُ نُورٍ قَرِيبَةٌ.', audioKey: 'word_noor' },
        { id: 'w_nakhl', word: 'نَخْل', plain: 'نخل', letter: 'ن', unit: 'unit5', unitLabel: 'الوحدة 5: هواياتي', lessonId: 'tab-letter_kha', category: 'food_plants', emoji: '🌴', syllables: ['نَخْـ', 'لْ'], skill: 'مقطع ساكن', meaning: 'شجر باسق يشتهر به العراق ويطرح التمر.', example: 'فِي بُسْتَانِنَا نَخْلٌ بَاسِقٌ.', audioKey: 'word_nakhl' },
        { id: 'w_nadeem', word: 'نَدِيم', plain: 'نديم', letter: 'ن', unit: 'unit3', unitLabel: 'الوحدة 3: ألعابي', lessonId: 'tab-letter_q_booq', category: 'family', emoji: '🎺', syllables: ['نَـ', 'دِيـ', 'مْ'], skill: 'مد بالياء', meaning: 'اسم علم لتلميذ يحمل بوقاً قديماً.', example: 'نَدِيمٌ يَقُودُ بَقَرَ بَدْرَانَ.', audioKey: 'word_nadeem' },
        { id: 'w_nujum', word: 'نُجُوم', plain: 'نجوم', letter: 'ن', unit: 'prep', unitLabel: 'التهيئة والمدود', lessonId: 'tab-vowel_w', category: 'nature', emoji: '✨', syllables: ['نُـ', 'جُو', 'مْ'], skill: 'مد بالواو', meaning: 'أجرام مضيئة تتلألأ في سماء الليل.', example: 'تَلْمَعُ النُّجُومُ فِي السَّمَاءِ.', audioKey: 'vowel_w_nujum' },

        // --- الهاء (هـ) ---
        { id: 'w_hilal', word: 'هِلَال', plain: 'هلال', letter: 'هـ', unit: 'unit6', unitLabel: 'الوحدة 6: العالم من حولي', lessonId: 'tab-letter_ha', category: 'nature', emoji: '🌙', syllables: ['هِـ', 'لَا', 'لْ'], skill: 'مد بالألف', meaning: 'القمر في أول الشهر عندما يكون مقوساً.', example: 'طَلَعَ هِلَالُ العِيدِ.', audioKey: 'word_hilal' },
        { id: 'w_hudhud', word: 'هُدْهُد', plain: 'هدهد', letter: 'هـ', unit: 'unit6', unitLabel: 'الوحدة 6: العالم من حولي', lessonId: 'tab-letter_ha', category: 'animals', emoji: '🐦', syllables: ['هُدْ', 'هُـ', 'دْ'], skill: 'مقطع ساكن', meaning: 'طائر جميل على رأسه تاج من الريش.', example: 'شَاهَدْنَا الهُدْهُدَ فَوْقَ الشَّجَرَةِ.', audioKey: 'letter_ha_word_hudhud' },
        { id: 'w_hadiyyah', word: 'هَدِيَّة', plain: 'هدية', letter: 'هـ', unit: 'unit6', unitLabel: 'الوحدة 6: العالم من حولي', lessonId: 'tab-letter_ha', category: 'home_objects', emoji: '🎁', syllables: ['هَـ', 'دِيْـ', 'يَـ', 'ة'], skill: 'شدة وتاء مربوطة', meaning: 'شيء جميل نقدمه لمن نحب لإسعاده.', example: 'قَدَّمَ هِشَامٌ هَدِيَّةً لِأُخْتِهِ.', audioKey: 'letter_ha_word_hadiyyah' },
        { id: 'w_haatif', word: 'هَاتِف', plain: 'هاتف', letter: 'هـ', unit: 'unit6', unitLabel: 'الوحدة 6: العالم من حولي', lessonId: 'tab-letter_ha', category: 'home_objects', emoji: '📱', syllables: ['هَا', 'تِـ', 'فْ'], skill: 'مد بالألف', meaning: 'جهاز للتواصل والاتصال بالأهل والأصدقاء.', example: 'رَنَّ الهَاتِفُ فِي المَسَاءِ.', audioKey: 'letter_ha_word_haatif' },

        // --- الواو (و) ---
        { id: 'w_ward', word: 'وَرْدٌ', plain: 'ورد', letter: 'و', unit: 'unit2', unitLabel: 'الوحدة 2: مدرستي', lessonId: 'tab-tanween_dham', category: 'food_plants', emoji: '🌹', syllables: ['وَرْ', 'دٌ'], skill: 'تنوين الضم', meaning: 'أزهار جميلة ذات رائحة طيبة.', example: 'وَرْدٌ لَطِيفٌ فِي الحَدِيقَةِ.', audioKey: 'word_ward' },
        { id: 'w_wazz', word: 'وَزّ', plain: 'وز', letter: 'و', unit: 'unit4', unitLabel: 'الوحدة 4: صحتي وبيئتي', lessonId: 'tab-letter_z', category: 'animals', emoji: '🦢', syllables: ['وَزْ', 'زْ'], skill: 'شدة', meaning: 'طائر مائي يشبه البطة بعنق أطول.', example: 'فِي رِيفِ مَنَافٍ وَزٌّ وَبَقَرٌ.', audioKey: 'word_wazz' },
        { id: 'w_waraq', word: 'وَرَق', plain: 'ورق', letter: 'و', unit: 'unit4', unitLabel: 'الوحدة 4: صحتي وبيئتي', lessonId: 'tab-letter_sad', category: 'school', emoji: '📄', syllables: ['وَ', 'رَ', 'قْ'], skill: 'حركات قصيرة', meaning: 'صفحات نكتب عليها أو نصنع منها الطيارات.', example: 'قَصَّ وَقَّاصٌ الوَرَقَ بِالمِقَصِّ.', audioKey: 'letter_sad_word_waraq' },
        { id: 'w_wazzan', word: 'وَزَّان', plain: 'وزان', letter: 'و', unit: 'unit4', unitLabel: 'الوحدة 4: صحتي وبيئتي', lessonId: 'tab-letter_z', category: 'family', emoji: '⚖️', syllables: ['وَزْ', 'زَا', 'نْ'], skill: 'شدة ومد بالألف', meaning: 'من يزن البضائع بالميزان بالعدل.', example: 'قَدُّورِي وَزَّانٌ أَمِينٌ.', audioKey: 'word_wazzan' },

        // --- الياء (ي) ---
        { id: 'w_yamam', word: 'يَوْم', plain: 'يوم', letter: 'ي', unit: 'prep', unitLabel: 'التهيئة والمدود', lessonId: 'tab-vowel_y', category: 'nature', emoji: '📅', syllables: ['يَوْ', 'مْ'], skill: 'مقطع ساكن', meaning: 'مدة من الزمن فيها صباح ومساء نتعلم ونلعب فيها.', example: 'أَقْرَأُ دُرُوسِي كُلَّ يَوْمٍ.', audioKey: 'letter_dha_word_yawm' },
        { id: 'w_yad', word: 'يَرْسُمُ', plain: 'يرسم', letter: 'ي', unit: 'unit2', unitLabel: 'الوحدة 2: مدرستي', lessonId: 'tab-letter_r', category: 'school', emoji: '🎨', syllables: ['يَرْ', 'سُـ', 'مُ'], skill: 'مقطع ساكن', meaning: 'يخطط ويلوّن صوراً جميلة بالقلم والألوان.', example: 'يَرْسُمُ فِرَاسٌ عَلَمَ العِرَاقِ.', audioKey: 'letter_dhal_word_yarsumu' },
        { id: 'w_yawm', word: 'تِلْمِيذ', plain: 'تلميذ', letter: 'ي', unit: 'unit2', unitLabel: 'الوحدة 2: مدرستي', lessonId: 'tab-letter_t', category: 'school', emoji: '🎒', syllables: ['تِلْـ', 'مِيـ', 'ذْ'], skill: 'مد بالياء', meaning: 'الطالب المجتهد الذي يتعلم في المدرسة.', example: 'مُنْتَظَرٌ تِلْمِيذٌ نَشِيطٌ.', audioKey: 'letter_dhal_word_tilmeedh' },
        { id: 'w_zaynab', word: 'زَيْنَب', plain: 'زينب', letter: 'ي', unit: 'unit6', unitLabel: 'الوحدة 6: العالم من حولي', lessonId: 'tab-al_shamsiyyah_qamariyyah', category: 'family', emoji: '👧', syllables: ['زَيْـ', 'نَـ', 'بْ'], skill: 'ياء ساكنة', meaning: 'اسم علم لتلميذة ذكية في الدرس.', example: 'قَالَتْ زَيْنَبُ: نَرَى الشَّمْسَ وَالقَمَرَ.', audioKey: 'lam_word_zaynab' },

        // --- كلمات إثرائية ومهمة في المنهج لتعزيز التغطية (112+ كلمة) ---
        { id: 'w_mufeed', word: 'مُفِيد', plain: 'مفيد', letter: 'م', unit: 'unit1', unitLabel: 'الوحدة 1: أسرتي', lessonId: 'tab-letter_f', category: 'family', emoji: '🌟', syllables: ['مُـ', 'فِيـ', 'دْ'], skill: 'مد بالياء', meaning: 'النافع أو اسم أخٍ في الدرس.', example: 'مُفِيدٌ يَقْرَأُ فِي الدَّارِ.', audioKey: 'letter_f_read_mufeed' },
        { id: 'w_fam', word: 'فَمُ', plain: 'فم', letter: 'ف', unit: 'unit1', unitLabel: 'الوحدة 1: أسرتي', lessonId: 'tab-letter_f', category: 'family', emoji: '👄', syllables: ['فَـ', 'مُ'], skill: 'حركات قصيرة', meaning: 'العضو الذي ننطق به الكلمات ونأكل به.', example: 'فَمُ فَادِي نَظِيفٌ.', audioKey: 'letter_f_read_fam' },
        { id: 'w_firas', word: 'فِرَاس', plain: 'فراس', letter: 'ف', unit: 'unit2', unitLabel: 'الوحدة 2: مدرستي', lessonId: 'tab-letter_s', category: 'family', emoji: '👦', syllables: ['فِـ', 'رَا', 'سْ'], skill: 'مد بالألف', meaning: 'اسم علم لتلميذ يحب القراءة والرسم.', example: 'فِرَاسٌ وَأَنِيسٌ وَمَيْسُونُ.', audioKey: 'word_firas' },
        { id: 'w_mazin', word: 'مَازِن', plain: 'مازن', letter: 'م', unit: 'unit2', unitLabel: 'الوحدة 2: مدرستي', lessonId: 'tab-letter_z', category: 'family', emoji: '🧒', syllables: ['مَا', 'زِ', 'نْ'], skill: 'مد بالألف', meaning: 'اسم علم لتلميذ نشيط.', example: 'دَقَّ مَازِنٌ بَابَنَا.', audioKey: 'word_mazin' },
        { id: 'w_manaf', word: 'مَنَاف', plain: 'مناف', letter: 'م', unit: 'unit3', unitLabel: 'الوحدة 3: ألعابي', lessonId: 'tab-letter_f_reef', category: 'family', emoji: '🏡', syllables: ['مَـ', 'نَا', 'فْ'], skill: 'مد بالألف', meaning: 'اسم علم لصاحب الريف الجميل.', example: 'نَزُورُ رِيفَ مَنَافٍ.', audioKey: 'word_manaf' },
        { id: 'w_fallah', word: 'فَلَّاح', plain: 'فلاح', letter: 'ف', unit: 'unit4', unitLabel: 'الوحدة 4: صحتي وبيئتي', lessonId: 'tab-letter_h', category: 'family', emoji: '🌾', syllables: ['فَلْـ', 'لَا', 'حْ'], skill: 'شدة ومد بالألف', meaning: 'المزارع الذي يزرع الأرض ويسقيها.', example: 'صَلَاحٌ فَلَّاحٌ مُجْتَهِدٌ.', audioKey: 'word_fallah' },
        { id: 'w_muroor', word: 'مُرُور', plain: 'مرور', letter: 'م', unit: 'unit4', unitLabel: 'الوحدة 4: صحتي وبيئتي', lessonId: 'tab-letter_sh', category: 'school', emoji: '🚦', syllables: ['مُـ', 'رُو', 'رْ'], skill: 'مد بالواو', meaning: 'حركة السيارات والمشاة المنظمة في الشارع.', example: 'شَامِلٌ شُرْطِيُّ المُرُورِ.', audioKey: 'word_muroor' },
        { id: 'w_qaddouri', word: 'قَدُّورِي', plain: 'قدوري', letter: 'ق', unit: 'unit4', unitLabel: 'الوحدة 4: صحتي وبيئتي', lessonId: 'tab-letter_z', category: 'family', emoji: '⚖️', syllables: ['قَدْ', 'دُو', 'رِي'], skill: 'شدة ومدود', meaning: 'اسم علم لبائع أمين صاحب الميزان.', example: 'مِيزَانُ قَدُّورِي عَادِلٌ.', audioKey: 'word_qaddouri' },
        { id: 'w_miqas', word: 'مِقَصّ', plain: 'مقص', letter: 'ق', unit: 'unit4', unitLabel: 'الوحدة 4: صحتي وبيئتي', lessonId: 'tab-letter_sad', category: 'school', emoji: '✂️', syllables: ['مِـ', 'قَصْ', 'صْ'], skill: 'شدة', meaning: 'أداة نقص بها الورق بعناية وحذر.', example: 'طَلَبَ وَقَّاصٌ المِقَصَّ.', audioKey: 'letter_sad_word_miqas' },
        { id: 'w_khaleel', word: 'خَلِيل', plain: 'خليل', letter: 'خ', unit: 'unit5', unitLabel: 'الوحدة 5: هواياتي', lessonId: 'tab-letter_kha', category: 'family', emoji: '🐑', syllables: ['خَـ', 'لِيـ', 'لْ'], skill: 'مد بالياء', meaning: 'اسم علم وصديق مخلص.', example: 'خَلِيلٌ يَرْعَى الخَرُوفَ.', audioKey: 'word_khaleelin' },
        { id: 'w_ustadh', word: 'أُسْتَاذ', plain: 'أستاذ', letter: 'ذ', unit: 'unit6', unitLabel: 'الوحدة 6: العالم من حولي', lessonId: 'tab-letter_dhal', category: 'school', emoji: '👨‍🏫', syllables: ['أُسْـ', 'تَا', 'ذْ'], skill: 'مد بالألف', meaning: 'المعلم الفاضل الذي يعلّمنا القراءة والكتابة.', example: 'أُسْتَاذٌ وَتَلَامِيذُ فِي الصَّفِّ.', audioKey: 'word_ustadh' },
        { id: 'w_ashams', word: 'الشَّمْسُ', plain: 'الشمس', letter: 'ش', unit: 'unit6', unitLabel: 'الوحدة 6: العالم من حولي', lessonId: 'tab-al_shamsiyyah_qamariyyah', category: 'nature', emoji: '☀️', syllables: ['اشْـ', 'شَمْـ', 'سُ'], skill: 'لام شمسية', meaning: 'مثال اللام الشمسية: تُكتب ولا تُلفظ ويُشدد ما بعدها.', example: 'الشَّمْسُ تُضِيءُ النَّهَارَ.', audioKey: 'lam_word_ashams' },
        { id: 'w_dood', word: 'دُود', plain: 'دود', letter: 'د', unit: 'unit1', unitLabel: 'الوحدة 1: أسرتي', lessonId: 'tab-letters', category: 'animals', emoji: '🐛', syllables: ['دُو', 'دْ'], skill: 'مد بالواو', meaning: 'كائنات صغيرة تزحف على التربة والأوراق.', example: 'دَارُ دَادَا، دُودٌ، دُورٌ.', audioKey: 'word_dood' },
        { id: 'w_buma', word: 'بُومَة', plain: 'بومة', letter: 'ب', unit: 'prep', unitLabel: 'التهيئة والمدود', lessonId: 'tab-vowel_w', category: 'animals', emoji: '🦉', syllables: ['بُو', 'مَـ', 'ة'], skill: 'مد بالواو', meaning: 'طائر ليلي كبير العينين يرى في الظلام.', example: 'وَقَفَتِ البُومَةُ فَوْقَ الغُصْنِ.', audioKey: 'vowel_w_buma' },
        { id: 'w_dumya', word: 'دُمْيَة', plain: 'دمية', letter: 'ة', unit: 'unit2', unitLabel: 'الوحدة 2: مدرستي', lessonId: 'tab-letter_marboota', category: 'home_objects', emoji: '🪆', syllables: ['دُمْـ', 'يَـ', 'ة'], skill: 'تاء مربوطة', meaning: 'لعبة صغيرة جميلة للأطفال.', example: 'لَعِبَتْ سَارَةُ بِالدُّمْيَةِ.', audioKey: 'letter_marboota_dumyah' },
        { id: 'w_haqeebah', word: 'حَقِيبَة', plain: 'حقيبة', letter: 'ة', unit: 'unit2', unitLabel: 'الوحدة 2: مدرستي', lessonId: 'tab-letter_marboota', category: 'school', emoji: '🎒', syllables: ['حَـ', 'قِيـ', 'بَـ', 'ة'], skill: 'تاء مربوطة', meaning: 'محفظة نضع فيها كتبنا وأقلامنا إلى المدرسة.', example: 'حَمَلَ التِّلْمِيذُ حَقِيبَتَهُ.', audioKey: 'letter_marboota_haqeebah' },
        { id: 'w_madrasah', word: 'مَدْرَسَة', plain: 'مدرسة', letter: 'ة', unit: 'unit2', unitLabel: 'الوحدة 2: مدرستي', lessonId: 'tab-letter_marboota', category: 'school', emoji: '🏫', syllables: ['مَدْ', 'رَ', 'سَـ', 'ة'], skill: 'تاء مربوطة', meaning: 'بيت العلم الذي نتعلم فيه مع معلمينا وأصدقائنا.', example: 'أُحِبُّ مَدْرَسَتِي كَثِيراً.', audioKey: 'letter_marboota_madrasah' },
        { id: 'w_muntadhar', word: 'مُنْتَظَر', plain: 'منتظر', letter: 'ظ', unit: 'unit6', unitLabel: 'الوحدة 6: العالم من حولي', lessonId: 'tab-letter_dha', category: 'family', emoji: '👦', syllables: ['مُنْـ', 'تَـ', 'ظَـ', 'رْ'], skill: 'مقطع ساكن', meaning: 'اسم علم لتلميذ نظيف ومجتهد.', example: 'مُنْتَظَرٌ تِلْمِيذٌ نَشِيطٌ.', audioKey: 'word_muntadhar' },
        { id: 'w_himar', word: 'حِمَار', plain: 'حمار', letter: 'ح', unit: 'unit4', unitLabel: 'الوحدة 4: صحتي وبيئتي', lessonId: 'tab-letter_h', category: 'animals', emoji: '🫏', syllables: ['حِـ', 'مَا', 'رْ'], skill: 'مد بالألف', meaning: 'حيوان أليف صبور يساعد الفلاح.', example: 'سَاعَدَ الحِمَارُ الفَلَّاحَ.', audioKey: 'word_himar' },
        { id: 'w_miftah', word: 'مِفْتَاح', plain: 'مفتاح', letter: 'ف', unit: 'unit1', unitLabel: 'الوحدة 1: أسرتي', lessonId: 'tab-letter_m', category: 'home_objects', emoji: '🔑', syllables: ['مِفْـ', 'تَا', 'حْ'], skill: 'مقطع ساكن ومد', meaning: 'أداة معدنية نفتح بها الباب.', example: 'فَتَحَ بَابَا البَابَ بِالمِفْتَاحِ.', audioKey: 'letter_m_miftah' },
        { id: 'w_mistarah', word: 'مِسْطَرَة', plain: 'مسطرة', letter: 'س', unit: 'unit2', unitLabel: 'الوحدة 2: مدرستي', lessonId: 'tab-letter_s', category: 'school', emoji: '📏', syllables: ['مِسْـ', 'طَـ', 'رَ', 'ة'], skill: 'تاء مربوطة', meaning: 'أداة مدرسية نرسم بها الخطوط المستقيمة.', example: 'سَطَّرْتُ الدَّفْتَرَ بِالمِسْطَرَةِ.', audioKey: 'letter_s_mistarah' },
        { id: 'w_najjar', word: 'نَجَّار', plain: 'نجار', letter: 'ج', unit: 'unit5', unitLabel: 'الوحدة 5: هواياتي', lessonId: 'tab-shaddah', category: 'family', emoji: '🪚', syllables: ['نَجْـ', 'جَا', 'رْ'], skill: 'شدة ومد بالألف', meaning: 'صانع الأثاث والأبواب من الخشب.', example: 'النَّجَّارُ يَصْنَعُ الأَبْوَابَ.', audioKey: 'shaddah_word_najjaar' },
        { id: 'w_bannaa', word: 'بَنَّاء', plain: 'بناء', letter: 'ا', unit: 'unit5', unitLabel: 'الوحدة 5: هواياتي', lessonId: 'tab-letter_hamza', category: 'family', emoji: '🧱', syllables: ['بَنْـ', 'نَا', 'ءْ'], skill: 'همزة متطرفة', meaning: 'المهني الذي يبني البيوت والمدارس.', example: 'أَمِينٌ بَنَّاءٌ يَبْنِي الدُّورَ.', audioKey: 'letter_hamza_word_bannaa' },
        { id: 'w_bitteekh', word: 'بِطِّيخ', plain: 'بطيخ', letter: 'ط', unit: 'unit5', unitLabel: 'الوحدة 5: هواياتي', lessonId: 'tab-shaddah', category: 'food_plants', emoji: '🍉', syllables: ['بِطْـ', 'طِيـ', 'خْ'], skill: 'شدة ومد بالياء', meaning: 'فاكهة صيفية كبيرة خضراء وحمراء من الداخل.', example: 'أَحْضَرَتْ جَدَّتِي بِطِّيخاً.', audioKey: 'shaddah_word_bitteekh' },
        { id: 'w_muallim', word: 'مُعَلِّم', plain: 'معلم', letter: 'ع', unit: 'unit5', unitLabel: 'الوحدة 5: هواياتي', lessonId: 'tab-shaddah', category: 'school', emoji: '👨‍🏫', syllables: ['مُـ', 'عَلْـ', 'لِـ', 'مْ'], skill: 'شدة مكسورة', meaning: 'المربي الذي يعلم التلاميذ في المدرسة.', example: 'سَأَلَ المُعَلِّمُ التَّلَامِيذَ.', audioKey: 'shaddah_word_muallim' },
        { id: 'w_jameel', word: 'جَمِيلٌ', plain: 'جميل', letter: 'ـٌ', unit: 'unit2', unitLabel: 'الوحدة 2: مدرستي', lessonId: 'tab-tanween_dham', category: 'nature', emoji: '🌈', syllables: ['جَـ', 'مِيـ', 'لٌ'], skill: 'تنوين الضم', meaning: 'بهيّ المنظر يسرّ العين.', example: 'بُسْتَانُ فَاتِنَةَ جَمِيلٌ.', audioKey: 'tanween_dham_word_jameelun' },
        { id: 'w_babbaghaa', word: 'بَبَّغَاء', plain: 'ببغاء', letter: 'غ', unit: 'unit6', unitLabel: 'الوحدة 6: العالم من حولي', lessonId: 'tab-letter_ghayn', category: 'animals', emoji: '🦜', syllables: ['بَبْـ', 'بَـ', 'غَا', 'ءْ'], skill: 'شدة وهمزة', meaning: 'طائر ملون ذكي يقلد الأصوات والكلمات.', example: 'فَصِيحٌ بَبَّغَاءٌ يَتَكَلَّمُ.', audioKey: 'letter_ghayn_word_babbaghaa' },
        { id: 'w_khashab', word: 'خَشَب', plain: 'خشب', letter: 'خ', unit: 'unit5', unitLabel: 'الوحدة 5: هواياتي', lessonId: 'tab-letter_kha', category: 'home_objects', emoji: '🪵', syllables: ['خَـ', 'شَـ', 'بْ'], skill: 'حركات قصيرة', meaning: 'مادة نأخذها من جذوع الأشجار لصناعة الأثاث.', example: 'نَصْنَعُ البَابَ مِنَ الخَشَبِ.', audioKey: 'letter_kha_word_khashab' },
        { id: 'w_dawr', word: 'دَوْر', plain: 'دور', letter: 'د', unit: 'unit1', unitLabel: 'الوحدة 1: أسرتي', lessonId: 'tab-letters', category: 'school', emoji: '🔄', syllables: ['دَوْ', 'رْ'], skill: 'مقطع ساكن', meaning: 'الترتيب والمناوبة في القراءة أو اللعب.', example: 'جَاءَ دَوْرِي فِي القِرَاءَةِ.', audioKey: 'word_dawr' },
        { id: 'w_dari', word: 'دَارِي', plain: 'داري', letter: 'د', unit: 'unit1', unitLabel: 'الوحدة 1: أسرتي', lessonId: 'tab-letters', category: 'home_objects', emoji: '🏠', syllables: ['دَا', 'رِي'], skill: 'مد بالألف والياء', meaning: 'بيتي ومنزلي الذي أعيش فيه مع أسرتي.', example: 'أُحِبُّ دَارِي وَأُسْرَتِي.', audioKey: 'word_dari' },
        { id: 'w_naam', word: 'نَامَ', plain: 'نام', letter: 'ن', unit: 'unit1', unitLabel: 'الوحدة 1: أسرتي', lessonId: 'tab-letter_n', category: 'family', emoji: '😴', syllables: ['نَا', 'مَ'], skill: 'مد بالألف', meaning: 'استلقى للراحة والنوم ليلاً.', example: 'نَامَ دَادَا فِي السَّرِيرِ.', audioKey: 'word_naam' },
        { id: 'w_deena', word: 'دِينَا', plain: 'دينا', letter: 'د', unit: 'unit2', unitLabel: 'الوحدة 2: مدرستي', lessonId: 'tab-letter_n', category: 'family', emoji: '👧', syllables: ['دِي', 'نَا'], skill: 'مد بالياء والألف', meaning: 'اسم علم لبنت مؤدبة.', example: 'قَرَأَتْ دِينَا دَرْسَهَا.', audioKey: 'word_deena' },
        { id: 'w_nameer', word: 'نَمِير', plain: 'نمير', letter: 'ن', unit: 'unit2', unitLabel: 'الوحدة 2: مدرستي', lessonId: 'tab-letter_n', category: 'family', emoji: '👦', syllables: ['نَـ', 'مِيـ', 'رْ'], skill: 'مد بالياء', meaning: 'اسم علم ومعناه الماء العذب الصافي.', example: 'نَمِيرٌ قَارِئٌ نَامَ بَدْرِي.', audioKey: 'word_nameer' },
        { id: 'w_tayyar', word: 'طَيَّار', plain: 'طيار', letter: 'ط', unit: 'unit3', unitLabel: 'الوحدة 3: ألعابي', lessonId: 'tab-letter_ta', category: 'family', emoji: '👨‍✈️', syllables: ['طَيْـ', 'يَا', 'رْ'], skill: 'شدة ومد بالألف', meaning: 'من يقود الطائرة في السماء.', example: 'الطَّيَّارُ يُحَلِّقُ فِي الفَضَاءِ.', audioKey: 'word_tayyar' },
        { id: 'w_hasoob', word: 'حَاسُوب', plain: 'حاسوب', letter: 'ح', unit: 'prep', unitLabel: 'التهيئة والمدود', lessonId: 'tab-vowel_w', category: 'school', emoji: '💻', syllables: ['حَا', 'سُو', 'بْ'], skill: 'مد بالألف والواو', meaning: 'جهاز ذكي ندرس به ونتعلم الحروف.', example: 'نَتَعَلَّمُ قِرَاءَتِي عَلَى الحَاسُوبِ.', audioKey: 'vowel_w_hasub' },
        { id: 'w_halib', word: 'حَلِيب', plain: 'حليب', letter: 'ح', unit: 'prep', unitLabel: 'التهيئة والمدود', lessonId: 'tab-vowel_y', category: 'food_plants', emoji: '🥛', syllables: ['حَـ', 'لِيـ', 'بْ'], skill: 'مد بالياء', meaning: 'شراب أبيض مغذٍّ نأخذه من البقر.', example: 'نَشْرَبُ الحَلِيبَ كُلَّ صَبَاحٍ.', audioKey: 'vowel_y_halib' },
        { id: 'w_saqr2', word: 'قَارِب', plain: 'قارب', letter: 'ق', unit: 'unit3', unitLabel: 'الوحدة 3: ألعابي', lessonId: 'tab-letter_q_booq', category: 'nature', emoji: '🛶', syllables: ['قَا', 'رِ', 'بْ'], skill: 'مد بالألف', meaning: 'سفينة صغيرة نعبر بها النهر.', example: 'سَارَ القَارِبُ فِي النَّهْرِ.', audioKey: 'letter_q_booq_word_qaarib' },
        { id: 'w_burtuqal', word: 'بُرْتُقَال', plain: 'برتقال', letter: 'ق', unit: 'unit3', unitLabel: 'الوحدة 3: ألعابي', lessonId: 'tab-letter_q_booq', category: 'food_plants', emoji: '🍊', syllables: ['بُرْ', 'تُـ', 'قَا', 'لْ'], skill: 'مد بالألف', meaning: 'فاكهة شتوية برتقالية اللون حلوة المذاق.', example: 'عَصِيرُ البُرْتُقَالِ لَذِيذٌ.', audioKey: 'letter_q_booq_word_burtuqaal' },
        { id: 'w_kalb2', word: 'كَمَنْجَة', plain: 'كمنجة', letter: 'ك', unit: 'unit5', unitLabel: 'الوحدة 5: هواياتي', lessonId: 'tab-letter_kaf', category: 'school', emoji: '🎻', syllables: ['كَـ', 'مَنْـ', 'جَـ', 'ة'], skill: 'تاء مربوطة', meaning: 'آلة موسيقية وترية تصدر ألحاناً هادئة.', example: 'عَزَفَ عَلَى الكَمَنْجَةِ.', audioKey: 'letter_kaf_word_kamanjah' },
        { id: 'w_safirah', word: 'صَافِرَة', plain: 'صافرة', letter: 'ص', unit: 'unit4', unitLabel: 'الوحدة 4: صحتي وبيئتي', lessonId: 'tab-letter_sad', category: 'school', emoji: '📣', syllables: ['صَا', 'فِـ', 'رَ', 'ة'], skill: 'مد وتاء مربوطة', meaning: 'أداة يُنفخ فيها لتنظيم اللعب أو المرور.', example: 'أَطْلَقَ الشُّرْطِيُّ الصَّافِرَةَ.', audioKey: 'letter_sad_word_safirah' },
        { id: 'w_sinnarah', word: 'صِنَّارَة', plain: 'صنارة', letter: 'ص', unit: 'unit4', unitLabel: 'الوحدة 4: صحتي وبيئتي', lessonId: 'tab-letter_sad', category: 'home_objects', emoji: '🎣', syllables: ['صِنْـ', 'نَا', 'رَ', 'ة'], skill: 'شدة وتاء مربوطة', meaning: 'أداة نصطاد بها السمك من النهر.', example: 'صَادَ الصَّيَّادُ سَمَكَةً بِالصِّنَّارَةِ.', audioKey: 'letter_sad_word_sinnarah' },
        { id: 'w_midrab', word: 'مِضْرَب', plain: 'مضرب', letter: 'ض', unit: 'unit5', unitLabel: 'الوحدة 5: هواياتي', lessonId: 'tab-letter_dhad', category: 'school', emoji: '🏓', syllables: ['مِضْـ', 'رَ', 'بْ'], skill: 'مقطع ساكن', meaning: 'أداة نضرب بها الكرة في لعبة التنس.', example: 'لَعِبْنَا التِّنِسَ بِالمِضْرَبِ.', audioKey: 'letter_dhad_word_midrab' },
        { id: 'w_khudaar', word: 'خُضَار', plain: 'خضار', letter: 'ض', unit: 'unit5', unitLabel: 'الوحدة 5: هواياتي', lessonId: 'tab-letter_dhad', category: 'food_plants', emoji: '🥦', syllables: ['خُـ', 'ضَا', 'رْ'], skill: 'مد بالألف', meaning: 'نباتات طازجة مفيدة تقوي أجسامنا.', example: 'نَأْكُلُ الخُضَارَ الطَّازَجَةَ.', audioKey: 'letter_dhad_word_khudaar' },
        { id: 'w_thimaar', word: 'ثِمَار', plain: 'ثمار', letter: 'ث', unit: 'unit5', unitLabel: 'الوحدة 5: هواياتي', lessonId: 'tab-letter_tha', category: 'food_plants', emoji: '🍓', syllables: ['ثِـ', 'مَا', 'رْ'], skill: 'مد بالألف', meaning: 'ما تحمله الأشجار من فواكه وخيرات.', example: 'قَطَفَ الفَلَّاحُ ثِمَارَ البُسْتَانِ.', audioKey: 'letter_tha_word_thimaar' },
        { id: 'w_ghidhaa', word: 'غِذَاء', plain: 'غذاء', letter: 'غ', unit: 'unit6', unitLabel: 'الوحدة 6: العالم من حولي', lessonId: 'tab-letter_ghayn', category: 'food_plants', emoji: '🥗', syllables: ['غِـ', 'ذَا', 'ءْ'], skill: 'مد وهمزة', meaning: 'الطعام الصحي المفيد لنمو الجسم.', example: 'الحَلِيبُ وَالفَاكِهَةُ غِذَاءٌ صِحِّيٌّ.', audioKey: 'letter_ghayn_word_ghidhaa' },
        { id: 'w_zill', word: 'ظِلّ', plain: 'ظل', letter: 'ظ', unit: 'unit6', unitLabel: 'الوحدة 6: العالم من حولي', lessonId: 'tab-letter_dha', category: 'nature', emoji: '🌴', syllables: ['ظِلْـ', 'لْ'], skill: 'شدة', meaning: 'الفيء الذي يحمينا من حرارة الشمس تحت الشجرة.', example: 'جَلَسْنَا فِي ظِلِّ الشَّجَرَةِ.', audioKey: 'letter_dha_word_zill' },
        { id: 'w_muharrij', word: 'مُهَرِّج', plain: 'مهرج', letter: 'هـ', unit: 'unit6', unitLabel: 'الوحدة 6: العالم من حولي', lessonId: 'tab-letter_ha', category: 'family', emoji: '🤡', syllables: ['مُـ', 'هَرْ', 'رِ', 'جْ'], skill: 'شدة مكسورة', meaning: 'شخصية مرحة تضحك الأطفال بالحركات اللطيفة.', example: 'أَسْعَدَ المُهَرِّجُ الأَطْفَالَ.', audioKey: 'letter_ha_word_muharrij' },
        { id: 'w_hirrah', word: 'هِرَّة', plain: 'هرة', letter: 'هـ', unit: 'unit6', unitLabel: 'الوحدة 6: العالم من حولي', lessonId: 'tab-letter_ha', category: 'animals', emoji: '🐱', syllables: ['هِرْ', 'رَ', 'ة'], skill: 'شدة وتاء مربوطة', meaning: 'اسم آخر للقطة الصغيرة الأليفة.', example: 'شَرِبَتِ الهِرَّةُ الحَلِيبَ.', audioKey: 'letter_ha_word_hirrah' },
        { id: 'w_bitreeq', word: 'بِطْرِيق', plain: 'بطريق', letter: 'ط', unit: 'unit3', unitLabel: 'الوحدة 3: ألعابي', lessonId: 'tab-letter_ta', category: 'animals', emoji: '🐧', syllables: ['بِطْـ', 'رِيـ', 'قْ'], skill: 'مقطع ساكن ومد', meaning: 'طائر يسبح في الماء ولا يطير.', example: 'يَعِيشُ البِطْرِيقُ فِي المَنَاطِقِ البَارِدَةِ.', audioKey: 'letter_ta_word_bitreeq' },
        { id: 'w_jazar', word: 'جَزَر', plain: 'جزر', letter: 'ج', unit: 'unit2', unitLabel: 'الوحدة 2: مدرستي', lessonId: 'tab-letter_r', category: 'food_plants', emoji: '🥕', syllables: ['جَـ', 'زَ', 'رْ'], skill: 'حركات قصيرة', meaning: 'خضار برتقالي مقرمش يقوي البصر.', example: 'يُحِبُّ الأَرْنَبُ الجَزَرَ.', audioKey: 'letter_r_jazar' },
        { id: 'w_jawrab', word: 'جَوْرَب', plain: 'جورب', letter: 'ج', unit: 'unit4', unitLabel: 'الوحدة 4: صحتي وبيئتي', lessonId: 'tab-letter_j', category: 'home_objects', emoji: '🧦', syllables: ['جَوْ', 'رَ', 'بْ'], skill: 'مقطع ساكن', meaning: 'لباس قطني نرتديه في القدمين.', example: 'اِرْتَدَى جَوْرَباً نَظِيفاً.', audioKey: 'letter_j_word_jawrab' },
        { id: 'w_habl', word: 'حَبْل', plain: 'حبل', letter: 'ح', unit: 'unit4', unitLabel: 'الوحدة 4: صحتي وبيئتي', lessonId: 'tab-letter_h', category: 'home_objects', emoji: '🪢', syllables: ['حَبْـ', 'لْ'], skill: 'مقطع ساكن', meaning: 'خيط سميك قوي نربط به الأشياء أو نلعب به.', example: 'قَفَزْنَا بِالحَبْلِ فِي السَّاحَةِ.', audioKey: 'letter_h_word_habl' },
        { id: 'w_nasr', word: 'نَسْر', plain: 'نسر', letter: 'ن', unit: 'unit2', unitLabel: 'الوحدة 2: مدرستي', lessonId: 'tab-letter_s', category: 'animals', emoji: '🦅', syllables: ['نَسْـ', 'رْ'], skill: 'مقطع ساكن', meaning: 'طائر كبير قوي الجناحين يحلّق عالياً.', example: 'حَلَّقَ النَّسْرُ فَوْقَ الجِبَالِ.', audioKey: 'letter_s_nasr' },
        { id: 'w_finjaan', word: 'فِنْجَان', plain: 'فنجان', letter: 'ن', unit: 'unit2', unitLabel: 'الوحدة 2: مدرستي', lessonId: 'tab-letter_n', category: 'home_objects', emoji: '☕', syllables: ['فِنْـ', 'جَا', 'نْ'], skill: 'مقطع ساكن ومد', meaning: 'كوب صغير نشرب به الشاي أو القهوة.', example: 'قَدَّمْنَا فِنْجَانَ الشَّايِ لِلضَّيْفِ.', audioKey: 'letter_n_finjaan' },
        { id: 'w_shiraa', word: 'شِرَاع', plain: 'شراع', letter: 'ش', unit: 'unit4', unitLabel: 'الوحدة 4: صحتي وبيئتي', lessonId: 'tab-letter_sh', category: 'nature', emoji: '⛵', syllables: ['شِـ', 'رَا', 'عْ'], skill: 'مد بالألف', meaning: 'قماش كبير في القارب يدفعه الهواء ليتحرك.', example: 'رَفَعَ المَلَّاحُ شِرَاعَ الزَّوْرَقِ.', audioKey: 'letter_sh_word_shiraa' }
    ];

    const WORD_BY_ID = {};
    DICTIONARY_WORDS.forEach((w) => {
        WORD_BY_ID[w.id] = w;
    });

    const CATEGORIES = [
        { id: 'all', label: 'الكل', icon: '📚' },
        { id: 'family', label: 'الأسرة والشخصيات', icon: '👨‍👩‍👧‍👦' },
        { id: 'animals', label: 'الحيوانات والطيور', icon: '🐾' },
        { id: 'nature', label: 'الطبيعة والكون', icon: '🌿' },
        { id: 'school', label: 'المدرسة والأدوات', icon: '🏫' },
        { id: 'home_objects', label: 'البيت والأشياء', icon: '🏡' },
        { id: 'food_plants', label: 'الغذاء والنباتات', icon: '🍎' }
    ];

    const CATEGORY_PALETTE = {
        family: { bg: '#eff6ff', border: '#93c5fd', accent: '#2563eb', badge: 'أ' },
        animals: { bg: '#fff7ed', border: '#fdba74', accent: '#ea580c', badge: 'ح' },
        nature: { bg: '#f0fdf4', border: '#86efac', accent: '#16a34a', badge: 'ط' },
        school: { bg: '#faf5ff', border: '#d8b4fe', accent: '#7c3aed', badge: 'م' },
        home_objects: { bg: '#f0fdfa', border: '#5eead4', accent: '#0f766e', badge: 'ب' },
        food_plants: { bg: '#fef2f2', border: '#fca5a5', accent: '#dc2626', badge: 'غ' }
    };

    const UNIT_LABELS = {
        prep: 'التهيئة والمدود',
        unit1: 'الوحدة 1: أسرتي',
        unit2: 'الوحدة 2: مدرستي',
        unit3: 'الوحدة 3: ألعابي',
        unit4: 'الوحدة 4: صحتي وبيئتي',
        unit5: 'الوحدة 5: هواياتي',
        unit6: 'الوحدة 6: العالم من حولي'
    };

    const BADGES_DEF = [
        { id: 'b_explorer', title: 'مستكشف الكلمات', icon: '🔎', desc: 'استماع وتصفح 10 كلمات في المعجم', check: (st) => (st.exploredIds || []).length >= 10 },
        { id: 'b_alphabet', title: 'رفيق الأبجدية', icon: '🔤', desc: 'تصفح 15 حرفاً في أطلس الحروف', check: (st) => (st.lettersVisited || []).length >= 15 },
        { id: 'b_quiz', title: 'صائد الصور الماهر', icon: '🎯', desc: 'الفوز بجولة كاملة في لعبة المعجم', check: (st) => (st.quizBestScore || 0) >= 6 },
        { id: 'b_teacher', title: 'مصمم بطاقات الصف', icon: '🖼️', desc: 'معاينة أو طباعة بطاقات الحائط A4', check: (st) => (st.wallPrintsCount || 0) >= 1 }
    ];

    // ==========================================================================
    // 3. الحالة الداخلية وإدارة التخزين المحلي
    // ==========================================================================
    const runtime = {
        isOpen: false,
        activeTab: 'browse',
        browse: {
            query: '',
            letterFilter: 'all',
            unitFilter: 'all',
            categoryFilter: 'all',
            sortMode: 'curriculum',
            selectedWordId: DICTIONARY_WORDS[0].id
        },
        alphabet: {
            selectedLetterId: LETTERS_CATALOG[1].id
        },
        quiz: {
            mode: 'audio_word',
            unitFilter: 'all',
            active: false,
            questions: [],
            currentIndex: 0,
            score: 0,
            streak: 0,
            answered: false,
            lastFeedback: ''
        },
        wallcards: {
            template: 'poster_letter',
            scope: 'single_letter',
            letterId: 'baa',
            unitFilter: 'unit1',
            colorMode: 'color',
            showSyllables: true,
            showTracingLine: true,
            showSolarBadge: true,
            schoolName: 'مدرسة قراءتي الابتدائية',
            teacherName: 'إعداد المهندس أسامة خليل هاشم',
            customWordIds: ['w_baba', 'w_mama', 'w_dada', 'w_dar', 'w_qalam', 'w_kitab']
        }
    };

    let _spellTimer = null;
    let _spellEndTimer = null;

    function escHtml(str) {
        if (typeof window.qiraatiEscapeHtml === 'function') {
            return window.qiraatiEscapeHtml(str);
        }
        return String(str === null || str === undefined ? '' : str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function normalizeArabic(str) {
        return String(str || '')
            .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
            .replace(/[أإآ]/g, 'ا')
            .replace(/ة/g, 'ه')
            .replace(/ى/g, 'ي')
            .trim()
            .toLowerCase();
    }

    function getStats() {
        const def = {
            exploredIds: [],
            lettersVisited: [],
            favorites: ['w_baba', 'w_mama', 'w_dar', 'w_qalam'],
            quizGamesPlayed: 0,
            quizBestScore: 0,
            wallPrintsCount: 0
        };
        try {
            const raw = localStorage.getItem(STORAGE_KEY_STATS);
            if (!raw) return def;
            const parsed = JSON.parse(raw);
            return {
                exploredIds: Array.isArray(parsed.exploredIds) ? parsed.exploredIds : def.exploredIds,
                lettersVisited: Array.isArray(parsed.lettersVisited) ? parsed.lettersVisited : def.lettersVisited,
                favorites: Array.isArray(parsed.favorites) ? parsed.favorites : def.favorites,
                quizGamesPlayed: Number(parsed.quizGamesPlayed) || 0,
                quizBestScore: Number(parsed.quizBestScore) || 0,
                wallPrintsCount: Number(parsed.wallPrintsCount) || 0
            };
        } catch (e) {
            return def;
        }
    }

    function saveStats(st) {
        try {
            localStorage.setItem(STORAGE_KEY_STATS, JSON.stringify(st));
        } catch (e) {}
    }

    function loadPrefs() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY_PREFS);
            if (!raw) return;
            const p = JSON.parse(raw);
            if (p.schoolName) runtime.wallcards.schoolName = String(p.schoolName);
            if (p.teacherName) runtime.wallcards.teacherName = String(p.teacherName);
            if (p.colorMode === 'ink_saver' || p.colorMode === 'color') runtime.wallcards.colorMode = p.colorMode;
        } catch (e) {}
    }

    function savePrefs() {
        try {
            localStorage.setItem(STORAGE_KEY_PREFS, JSON.stringify({
                schoolName: runtime.wallcards.schoolName,
                teacherName: runtime.wallcards.teacherName,
                colorMode: runtime.wallcards.colorMode
            }));
        } catch (e) {}
    }

    function recordWordExplored(wordId) {
        if (!wordId) return;
        const st = getStats();
        if (!st.exploredIds.includes(wordId)) {
            st.exploredIds.push(wordId);
            saveStats(st);
            updateHeaderStatsPill();
        }
    }

    function recordLetterVisited(letterId) {
        if (!letterId) return;
        const st = getStats();
        if (!st.lettersVisited.includes(letterId)) {
            st.lettersVisited.push(letterId);
            saveStats(st);
            updateHeaderStatsPill();
        }
    }

    function toggleFavorite(wordId) {
        const st = getStats();
        const idx = st.favorites.indexOf(wordId);
        if (idx >= 0) {
            st.favorites.splice(idx, 1);
        } else {
            st.favorites.push(wordId);
            playSfx('pick');
        }
        saveStats(st);
        updateHeaderStatsPill();
    }

    // ==========================================================================
    // 4. المحرك الصوتي والمؤثرات والرسوم المتجهة Inline SVG
    // ==========================================================================
    let _sfxCtx = null;
    function getSfxCtx() {
        try {
            if (!_sfxCtx) {
                const AC = window.AudioContext || window.webkitAudioContext;
                if (AC) _sfxCtx = new AC();
            }
            if (_sfxCtx && _sfxCtx.state === 'suspended') {
                _sfxCtx.resume();
            }
            return _sfxCtx;
        } catch (e) {
            return null;
        }
    }

    function getVolScale() {
        try {
            if (typeof window.getMasterVolume === 'function') {
                return Math.max(0.15, Math.min(1.5, Number(window.getMasterVolume()) / 100));
            }
        } catch (e) {}
        return 1.0;
    }

    function playSfx(type) {
        const ctx = getSfxCtx();
        if (!ctx) return;
        const now = ctx.currentTime;
        const vol = 0.08 * getVolScale();
        try {
            if (type === 'pick') {
                const osc = ctx.createOscillator();
                const g = ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(540, now);
                osc.frequency.exponentialRampToValueAtTime(820, now + 0.06);
                g.gain.setValueAtTime(vol, now);
                g.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
                osc.connect(g); g.connect(ctx.destination);
                osc.start(now); osc.stop(now + 0.08);
            } else if (type === 'success') {
                [523.25, 659.25, 783.99].forEach((f, idx) => {
                    const osc = ctx.createOscillator();
                    const g = ctx.createGain();
                    const t0 = now + idx * 0.065;
                    osc.type = 'sine';
                    osc.frequency.setValueAtTime(f, t0);
                    g.gain.setValueAtTime(vol, t0);
                    g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.24);
                    osc.connect(g); g.connect(ctx.destination);
                    osc.start(t0); osc.stop(t0 + 0.25);
                });
            } else if (type === 'wrong') {
                const osc = ctx.createOscillator();
                const g = ctx.createGain();
                osc.type = 'sawtooth';
                osc.frequency.setValueAtTime(240, now);
                osc.frequency.linearRampToValueAtTime(175, now + 0.16);
                g.gain.setValueAtTime(vol * 0.7, now);
                g.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
                osc.connect(g); g.connect(ctx.destination);
                osc.start(now); osc.stop(now + 0.18);
            } else if (type === 'fanfare') {
                [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
                    const osc = ctx.createOscillator();
                    const g = ctx.createGain();
                    const t0 = now + idx * 0.08;
                    osc.type = 'triangle';
                    osc.frequency.setValueAtTime(f, t0);
                    g.gain.setValueAtTime(vol * 1.1, t0);
                    g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.34);
                    osc.connect(g); g.connect(ctx.destination);
                    osc.start(t0); osc.stop(t0 + 0.36);
                });
            }
        } catch (e) {}
    }

    function stopAllAudioTimers() {
        if (_spellTimer) {
            clearInterval(_spellTimer);
            _spellTimer = null;
        }
        if (_spellEndTimer) {
            clearTimeout(_spellEndTimer);
            _spellEndTimer = null;
        }
        if (typeof window.stopAudio === 'function') {
            try { window.stopAudio(); } catch (e) {}
        }
    }

    function playSoundKey(key, fallbackText) {
        if (key && typeof window.playAudio === 'function') {
            try {
                window.playAudio(key);
                return;
            } catch (e) {}
        }
        if (fallbackText && window.FaseehVoice && typeof window.FaseehVoice.speak === 'function') {
            try {
                window.FaseehVoice.speak(fallbackText, { rate: 0.9 });
                return;
            } catch (e) {}
        }
        if (fallbackText && 'speechSynthesis' in window) {
            try {
                window.speechSynthesis.cancel();
                const u = new SpeechSynthesisUtterance(fallbackText);
                u.lang = 'ar-IQ';
                u.rate = 0.88;
                window.speechSynthesis.speak(u);
            } catch (e) {}
        }
    }

    function awardStars(count) {
        const n = Math.max(1, Math.min(5, Math.round(count || 1)));
        try {
            if (typeof window.awardGamificationStars === 'function') {
                window.awardGamificationStars(n, 'phonics_dictionary');
            }
        } catch (e) {}
    }

    function renderWordArtworkSvg(item, sizePx, inkSaver) {
        const sz = sizePx || 78;
        const pal = CATEGORY_PALETTE[item.category] || CATEGORY_PALETTE.school;
        const bg = inkSaver ? '#ffffff' : pal.bg;
        const stroke = inkSaver ? '#334155' : pal.border;
        const dot = inkSaver ? '#cbd5e1' : pal.accent;
        const emoji = item.emoji || '📖';
        const fontSize = Math.round(sz * 0.48);

        return `
            <svg viewBox="0 0 100 100" width="${sz}" height="${sz}" style="display:block; margin:0 auto;" aria-hidden="true">
                <rect x="4" y="4" width="92" height="92" rx="22" fill="${bg}" stroke="${stroke}" stroke-width="4" />
                <circle cx="20" cy="20" r="6" fill="${dot}" opacity="${inkSaver ? '0.2' : '0.18'}" />
                <circle cx="82" cy="80" r="8" fill="${dot}" opacity="${inkSaver ? '0.2' : '0.14'}" />
                <text x="50" y="63" text-anchor="middle" font-size="${fontSize}" font-family="'Segoe UI Emoji','Apple Color Emoji','Noto Color Emoji',sans-serif">${emoji}</text>
            </svg>
        `.trim();
    }

    // ==========================================================================
    // 5. أدوات المعجم المشتركة وتحديث الشريط العلوي والتنقل للدروس
    // ==========================================================================
    function getPane(tabId) {
        return document.getElementById(`paneDict_${tabId}`);
    }

    function updateHeaderStatsPill() {
        const pill = document.getElementById('pdHeaderBadgeStats');
        if (!pill) return;
        const st = getStats();
        pill.innerHTML = `📚 ${DICTIONARY_WORDS.length} كلمة • ⭐ ${(st.favorites || []).length} مفضلة • 🔎 ${(st.exploredIds || []).length} مستكشفة`;
    }

    function wordMatchesLetter(w, ch) {
        if (!w || !ch || ch === 'all') return true;
        if (ch === 'ـّ') return w.letter === 'ـّ' || String(w.word || '').includes('\u0651');
        if (ch === 'ـٌ') return w.letter === 'ـٌ' || /[\u064B\u064C\u064D]/.test(String(w.word || ''));
        if (ch === 'ة') return w.letter === 'ة' || String(w.word || '').includes('ة');
        return w.letter === ch;
    }

    function getFilteredWords() {
        const b = runtime.browse;
        const qNorm = normalizeArabic(b.query);
        let list = DICTIONARY_WORDS.filter((w) => {
            if (b.letterFilter !== 'all' && !wordMatchesLetter(w, b.letterFilter)) return false;
            if (b.unitFilter !== 'all' && w.unit !== b.unitFilter) return false;
            if (b.categoryFilter !== 'all' && w.category !== b.categoryFilter) return false;
            if (qNorm) {
                const hay = [
                    normalizeArabic(w.word),
                    normalizeArabic(w.plain),
                    normalizeArabic(w.meaning),
                    normalizeArabic(w.skill),
                    normalizeArabic(w.letter)
                ].join(' ');
                if (!hay.includes(qNorm)) return false;
            }
            return true;
        });

        if (b.sortMode === 'alpha') {
            list = list.slice().sort((a, c) => a.plain.localeCompare(c.plain, 'ar'));
        } else if (b.sortMode === 'favorites') {
            const favs = new Set(getStats().favorites);
            list = list.slice().sort((a, c) => (favs.has(c.id) ? 1 : 0) - (favs.has(a.id) ? 1 : 0));
        }
        return list;
    }

    function extractPureLetters(wordStr) {
        const clean = String(wordStr || '').replace(/[\u064B-\u065F\u0670\u0640]/g, '');
        return Array.from(clean).filter((ch) => /[\u0621-\u064A]/.test(ch));
    }

    function getLetterAudioKeyForChar(ch) {
        const map = {
            'ا': 'phoneme_pure_alif', 'أ': 'phoneme_pure_alif', 'إ': 'phoneme_pure_alif',
            'آ': 'phoneme_pure_alif', 'ى': 'phoneme_pure_alif', 'ء': 'phoneme_pure_alif',
            'ؤ': 'phoneme_pure_waw', 'ئ': 'phoneme_pure_yaa',
            'ب': 'phoneme_pure_baa', 'ت': 'phoneme_pure_taa', 'ث': 'phoneme_pure_thaa',
            'ج': 'phoneme_pure_jeem', 'ح': 'phoneme_pure_haa', 'خ': 'phoneme_pure_khaa',
            'د': 'phoneme_pure_dal', 'ذ': 'phoneme_pure_dhal', 'ر': 'phoneme_pure_raa',
            'ز': 'phoneme_pure_zay', 'س': 'phoneme_pure_seen', 'ش': 'phoneme_pure_sheen',
            'ص': 'phoneme_pure_sad', 'ض': 'phoneme_pure_dhad', 'ط': 'phoneme_pure_ta',
            'ظ': 'phoneme_pure_dha', 'ع': 'phoneme_pure_ayn', 'غ': 'phoneme_pure_ghayn',
            'ف': 'phoneme_pure_faa', 'ق': 'phoneme_pure_qaf', 'ك': 'phoneme_pure_kaf',
            'ل': 'phoneme_pure_lam', 'م': 'phoneme_pure_meem', 'ن': 'phoneme_pure_noon',
            'ه': 'phoneme_pure_ha', 'و': 'phoneme_pure_waw', 'ي': 'phoneme_pure_yaa',
            'ة': 'letter_marboota_sound'
        };
        return map[ch] || 'phoneme_pure_alif';
    }

    function navigateToLessonId(lessonId) {
        if (!lessonId) return;
        const list = window.flatLessonsList || [];
        const idx = list.findIndex((l) => l.id === lessonId);
        if (idx >= 0 && typeof window.goToLessonByIndex === 'function') {
            closeModal();
            window.goToLessonByIndex(idx);
        }
    }

    function spellWordStepByStep(wordItem) {
        if (!wordItem) return;
        stopAllAudioTimers();
        const chars = extractPureLetters(wordItem.word);
        if (!chars.length) return;
        const tiles = document.querySelectorAll('#pdSpellStrip .pd-spell-tile');
        let i = 0;

        const runStep = () => {
            tiles.forEach((t) => t.classList.remove('active-spell'));
            if (i >= chars.length) {
                clearInterval(_spellTimer);
                _spellTimer = null;
                _spellEndTimer = setTimeout(() => {
                    _spellEndTimer = null;
                    playSoundKey(wordItem.audioKey, wordItem.word);
                }, 250);
                return;
            }
            if (tiles[i]) tiles[i].classList.add('active-spell');
            playSoundKey(getLetterAudioKeyForChar(chars[i]), chars[i]);
            i++;
        };

        runStep();
        _spellTimer = setInterval(runStep, 820);
    }

    // ==========================================================================
    // 6. التبويب 1: المعجم المصور والناطق (Browse & Spotlight)
    // ==========================================================================
    function renderBrowseTab() {
        const pane = getPane('browse');
        if (!pane) return;

        const st = getStats();
        const favSet = new Set(st.favorites || []);
        const filtered = getFilteredWords();
        let selected = WORD_BY_ID[runtime.browse.selectedWordId];
        if (!selected || !filtered.some((w) => w.id === selected.id)) {
            selected = filtered[0] || DICTIONARY_WORDS[0];
            runtime.browse.selectedWordId = selected.id;
        }

        const alphaButtons = LETTERS_CATALOG.slice(0, 28).map((lt) => {
            const active = runtime.browse.letterFilter === lt.char ? 'active' : '';
            const dotCls = lt.isSolar ? 'solar-dot' : 'lunar-dot';
            return `<button type="button" class="pd-alpha-btn ${dotCls} ${active}" data-pd="alphaFilter" data-char="${escHtml(lt.char)}" title="حرف ${escHtml(lt.name)} (${lt.isSolar ? 'شمسي' : 'قمري'})">${escHtml(lt.char)}</button>`;
        }).join('');

        const catPills = CATEGORIES.map((c) => {
            const active = runtime.browse.categoryFilter === c.id ? 'active' : '';
            return `<button type="button" class="pd-pill-btn ${active}" data-pd="catFilter" data-cat="${c.id}"><span>${c.icon}</span><span>${escHtml(c.label)}</span></button>`;
        }).join('');

        const wordsCardsHtml = filtered.length ? filtered.map((w) => {
            const isSel = selected && w.id === selected.id ? 'active' : '';
            const isFav = favSet.has(w.id);
            return `
                <div class="pd-word-card ${isSel}" data-pd="selectWord" data-id="${w.id}" role="button" tabindex="0" aria-label="${escHtml(w.word)}">
                    <span class="pd-word-card-letter">${escHtml(w.letter)}</span>
                    <button type="button" class="pd-word-card-fav" data-pd="toggleFavCard" data-id="${w.id}" title="${isFav ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}">${isFav ? '⭐' : '☆'}</button>
                    ${renderWordArtworkSvg(w, 64, false)}
                    <div class="pd-word-card-title">${escHtml(w.word)}</div>
                    <div class="pd-word-card-meta">${escHtml(w.skill)}</div>
                </div>
            `;
        }).join('') : `
            <div class="pd-empty-msg" style="grid-column: 1 / -1; text-align:center; padding:30px 14px; font-weight:800;">
                🔍 لم يُعثر على كلمات مطابقة للبحث الحالي — جرّب مسح التصفية أو اختيار «كل الحروف».
            </div>
        `;

        const pureChars = extractPureLetters(selected.word);
        const relatedWords = DICTIONARY_WORDS.filter((w) => w.letter === selected.letter && w.id !== selected.id).slice(0, 4);
        const selIsFav = favSet.has(selected.id);
        const letterInfo = LETTER_BY_CHAR[selected.letter] || LETTERS_CATALOG[0];

        pane.innerHTML = `
            <div class="pd-controls-card">
                <div class="pd-search-row">
                    <div class="pd-search-wrap">
                        <span class="pd-search-icon">🔍</span>
                        <input type="text" class="pd-search-input" data-pd="searchInput" value="${escHtml(runtime.browse.query)}" placeholder="ابحث عن كلمة أو معنى أو حرف (مثال: دار، قلم، قمر)..." autocomplete="off">
                        ${runtime.browse.query ? '<button type="button" class="pd-search-clear" data-pd="clearSearch" title="مسح البحث">✕</button>' : ''}
                    </div>
                    <select class="pd-select" data-pd="unitSelect" aria-label="تصفية حسب الوحدة">
                        <option value="all" ${runtime.browse.unitFilter === 'all' ? 'selected' : ''}>جميع الوحدات (${DICTIONARY_WORDS.length})</option>
                        <option value="prep" ${runtime.browse.unitFilter === 'prep' ? 'selected' : ''}>التهيئة والمدود</option>
                        <option value="unit1" ${runtime.browse.unitFilter === 'unit1' ? 'selected' : ''}>الوحدة 1: أسرتي</option>
                        <option value="unit2" ${runtime.browse.unitFilter === 'unit2' ? 'selected' : ''}>الوحدة 2: مدرستي</option>
                        <option value="unit3" ${runtime.browse.unitFilter === 'unit3' ? 'selected' : ''}>الوحدة 3: ألعابي</option>
                        <option value="unit4" ${runtime.browse.unitFilter === 'unit4' ? 'selected' : ''}>الوحدة 4: صحتي وبيئتي</option>
                        <option value="unit5" ${runtime.browse.unitFilter === 'unit5' ? 'selected' : ''}>الوحدة 5: هواياتي</option>
                        <option value="unit6" ${runtime.browse.unitFilter === 'unit6' ? 'selected' : ''}>الوحدة 6: العالم من حولي</option>
                    </select>
                    <select class="pd-select" data-pd="sortSelect" aria-label="ترتيب الكلمات">
                        <option value="curriculum" ${runtime.browse.sortMode === 'curriculum' ? 'selected' : ''}>الترتيب المنهجي</option>
                        <option value="alpha" ${runtime.browse.sortMode === 'alpha' ? 'selected' : ''}>الترتيب الألفبائي</option>
                        <option value="favorites" ${runtime.browse.sortMode === 'favorites' ? 'selected' : ''}>المفضلة أولاً</option>
                    </select>
                </div>
                <div class="pd-filters-row">
                    <div class="pd-cat-pills">${catPills}</div>
                    <span class="pd-accent-text" style="font-size:0.82rem; font-weight:800;">النتائج: ${filtered.length} كلمة</span>
                </div>
            </div>

            <div class="pd-alpha-ribbon" aria-label="شريط الحروف الهجائية">
                <button type="button" class="pd-alpha-btn ${runtime.browse.letterFilter === 'all' ? 'active' : ''}" data-pd="alphaFilter" data-char="all" style="font-size:0.82rem;">الكل</button>
                ${alphaButtons}
                <button type="button" class="pd-alpha-btn ${runtime.browse.letterFilter === 'ة' ? 'active' : ''}" data-pd="alphaFilter" data-char="ة" title="التاء المربوطة">ة</button>
                <button type="button" class="pd-alpha-btn ${runtime.browse.letterFilter === 'ـٌ' ? 'active' : ''}" data-pd="alphaFilter" data-char="ـٌ" title="التنوين">ـٌ</button>
                <button type="button" class="pd-alpha-btn ${runtime.browse.letterFilter === 'ـّ' ? 'active' : ''}" data-pd="alphaFilter" data-char="ـّ" title="الشدة">ـّ</button>
            </div>

            <div class="pd-browse-layout">
                <div class="pd-words-grid" id="pdWordsGrid">${wordsCardsHtml}</div>

                <div class="pd-spotlight-card" id="pdSpotlightCard">
                    <div class="pd-spotlight-top">
                        <div class="pd-spotlight-art">${renderWordArtworkSvg(selected, 94, false)}</div>
                        <div style="flex:1;">
                            <div class="pd-spotlight-word">${escHtml(selected.word)}</div>
                            <div class="pd-spotlight-badges">
                                <span class="pd-badge-chip">${escHtml(selected.unitLabel)}</span>
                                <span class="pd-badge-chip sky">${escHtml(selected.skill)}</span>
                                <span class="pd-badge-chip amber">حرف ${escHtml(selected.letter)} (${letterInfo.isSolar ? '☀️ شمسي' : '🌙 قمري'})</span>
                            </div>
                        </div>
                    </div>

                    <div style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:8px;">
                        <button type="button" class="pd-btn-primary" data-pd="speakSelected">🔊 انطق الكلمة</button>
                        <button type="button" class="pd-btn-secondary" data-pd="spellSelected">🔡 تهجئة حرفاً بحرف</button>
                        <button type="button" class="pd-btn-secondary" data-pd="toggleFavSelected">${selIsFav ? '⭐ في المفضلة' : '☆ أضف للمفضلة'}</button>
                    </div>

                    <div class="pd-syllables-train" title="التقطيع الصوتي الفونيمي">
                        <span class="pd-accent-text" style="font-size:0.78rem; font-weight:900;">🚂 المقاطع:</span>
                        ${selected.syllables.map((s, idx) => `<span class="pd-syllable-car c${idx % 4}">${escHtml(s)}</span>`).join('')}
                    </div>

                    <div class="pd-spell-strip" id="pdSpellStrip" title="اضغط على أي حرف لسماع صوته النقي">
                        ${pureChars.map((ch) => `<button type="button" class="pd-spell-tile" data-pd="speakPureChar" data-char="${escHtml(ch)}">${escHtml(ch)}</button>`).join('')}
                    </div>

                    <div class="pd-info-box">
                        <div><b>💡 المعنى المبسّط:</b> ${escHtml(selected.meaning)}</div>
                        <div style="margin-top:5px;"><b>📖 جملة في المنهج:</b> ${escHtml(selected.example)}</div>
                    </div>

                    ${relatedWords.length ? `
                        <div style="margin-bottom:8px;">
                            <div class="pd-accent-text" style="font-size:0.8rem; font-weight:900; margin-bottom:5px;">🔗 كلمات أخرى بحرف (${escHtml(selected.letter)}):</div>
                            <div style="display:flex; flex-wrap:wrap; gap:6px;">
                                ${relatedWords.map((rw) => `<button type="button" class="pd-pill-btn" data-pd="selectWord" data-id="${rw.id}">${rw.emoji} ${escHtml(rw.word)}</button>`).join('')}
                            </div>
                        </div>
                    ` : ''}

                    <div class="pd-actions-bar">
                        <button type="button" class="pd-btn-secondary" data-pd="openLetterAtlas" data-letter-id="${escHtml(letterInfo.id)}">🔤 بطاقة حرف ${escHtml(letterInfo.name)}</button>
                        <button type="button" class="pd-btn-secondary" data-pd="printSingleWordA4" data-id="${selected.id}">🖨️ طباعة بطاقة A4</button>
                        <button type="button" class="pd-btn-secondary" data-pd="goLesson" data-lesson="${escHtml(selected.lessonId)}">📚 افتح درس الكتاب</button>
                    </div>
                </div>
            </div>
        `;

        const searchEl = pane.querySelector('[data-pd="searchInput"]');
        if (searchEl) {
            searchEl.oninput = (e) => {
                const pos = e.target.selectionStart || 0;
                runtime.browse.query = e.target.value;
                renderBrowseTab();
                const nextInput = getPane('browse')?.querySelector('[data-pd="searchInput"]');
                if (nextInput) {
                    nextInput.focus();
                    try { nextInput.setSelectionRange(pos, pos); } catch (err) {}
                }
            };
        }

        const clearBtn = pane.querySelector('[data-pd="clearSearch"]');
        if (clearBtn) clearBtn.onclick = () => { runtime.browse.query = ''; renderBrowseTab(); };

        const unitSel = pane.querySelector('[data-pd="unitSelect"]');
        if (unitSel) unitSel.onchange = () => { runtime.browse.unitFilter = unitSel.value; renderBrowseTab(); };

        const sortSel = pane.querySelector('[data-pd="sortSelect"]');
        if (sortSel) sortSel.onchange = () => { runtime.browse.sortMode = sortSel.value; renderBrowseTab(); };

        pane.querySelectorAll('[data-pd="catFilter"]').forEach((btn) => {
            btn.onclick = () => {
                runtime.browse.categoryFilter = btn.getAttribute('data-cat');
                renderBrowseTab();
            };
        });

        pane.querySelectorAll('[data-pd="alphaFilter"]').forEach((btn) => {
            btn.onclick = () => {
                const ch = btn.getAttribute('data-char');
                runtime.browse.letterFilter = ch;
                if (ch !== 'all' && LETTER_BY_CHAR[ch]) {
                    playSoundKey(LETTER_BY_CHAR[ch].pureAudioKey, ch);
                }
                renderBrowseTab();
            };
        });

        pane.querySelectorAll('[data-pd="selectWord"]').forEach((el) => {
            const pickWord = () => {
                const id = el.getAttribute('data-id');
                runtime.browse.selectedWordId = id;
                const wObj = WORD_BY_ID[id];
                if (wObj) {
                    recordWordExplored(wObj.id);
                    playSoundKey(wObj.audioKey, wObj.word);
                }
                renderBrowseTab();
            };
            el.onclick = pickWord;
            el.onkeydown = (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    pickWord();
                }
            };
        });

        pane.querySelectorAll('[data-pd="toggleFavCard"]').forEach((btn) => {
            btn.onclick = (e) => {
                e.stopPropagation();
                toggleFavorite(btn.getAttribute('data-id'));
                renderBrowseTab();
            };
        });

        const speakBtn = pane.querySelector('[data-pd="speakSelected"]');
        if (speakBtn) speakBtn.onclick = () => {
            recordWordExplored(selected.id);
            playSoundKey(selected.audioKey, selected.word);
        };

        const spellBtn = pane.querySelector('[data-pd="spellSelected"]');
        if (spellBtn) spellBtn.onclick = () => {
            recordWordExplored(selected.id);
            spellWordStepByStep(selected);
        };

        const favSelBtn = pane.querySelector('[data-pd="toggleFavSelected"]');
        if (favSelBtn) favSelBtn.onclick = () => {
            toggleFavorite(selected.id);
            renderBrowseTab();
        };

        pane.querySelectorAll('[data-pd="speakPureChar"]').forEach((btn) => {
            btn.onclick = () => {
                const ch = btn.getAttribute('data-char');
                playSoundKey(getLetterAudioKeyForChar(ch), ch);
            };
        });

        const atlasBtn = pane.querySelector('[data-pd="openLetterAtlas"]');
        if (atlasBtn) atlasBtn.onclick = () => {
            runtime.alphabet.selectedLetterId = atlasBtn.getAttribute('data-letter-id');
            switchTab('alphabet');
        };

        const printOneBtn = pane.querySelector('[data-pd="printSingleWordA4"]');
        if (printOneBtn) printOneBtn.onclick = () => {
            printWordCardListA4([selected], `بطاقة كلمة: ${selected.word}`);
        };

        const goLessonBtn = pane.querySelector('[data-pd="goLesson"]');
        if (goLessonBtn) goLessonBtn.onclick = () => navigateToLessonId(goLessonBtn.getAttribute('data-lesson'));
    }

    // ==========================================================================
    // 7. التبويب 2: أطلس الحروف العربية الـ 28 والظواهر
    // ==========================================================================
    function renderAlphabetTab() {
        const pane = getPane('alphabet');
        if (!pane) return;

        const lt = LETTER_BY_ID[runtime.alphabet.selectedLetterId] || LETTERS_CATALOG[1];
        recordLetterVisited(lt.id);
        const letterWords = DICTIONARY_WORDS.filter((w) => wordMatchesLetter(w, lt.char));

        pane.innerHTML = `
            <div class="pd-atlas-grid">
                ${LETTERS_CATALOG.map((item) => {
                    const active = item.id === lt.id ? 'active' : '';
                    return `
                        <button type="button" class="pd-atlas-tile ${active}" data-pd="pickLetter" data-id="${item.id}">
                            <div class="pd-atlas-tile-char">${escHtml(item.char)}</div>
                            <div class="pd-atlas-tile-name">${escHtml(item.name)}</div>
                        </button>
                    `;
                }).join('')}
            </div>

            <div class="pd-letter-showcase">
                <div class="pd-letter-hero">
                    <div style="display:flex; align-items:center; gap:14px;">
                        <div class="pd-letter-giant" style="background:${lt.color};">${escHtml(lt.char)}</div>
                        <div>
                            <div style="font-size:1.45rem; font-weight:900;">حرف ${escHtml(lt.name)}</div>
                            <div class="pd-spotlight-badges" style="margin-top:6px;">
                                <span class="pd-badge-chip">${escHtml(lt.unitLabel)}</span>
                                <span class="pd-badge-chip sky">${lt.isSolar ? '☀️ لام شمسية' : '🌙 لام قمرية'}</span>
                                <span class="pd-badge-chip amber">${lt.isNonConnector ? '⚡ حرف رافس (لا يتصل بما بعده)' : '🔗 حرف متصل بالجانبين'}</span>
                            </div>
                        </div>
                    </div>
                    <div style="display:flex; flex-wrap:wrap; gap:8px;">
                        <button type="button" class="pd-btn-primary" data-pd="playLetterPure">🔊 استمع لصوت الحرف النقي</button>
                        <button type="button" class="pd-btn-secondary" data-pd="printLetterPoster">🖼️ بوستر الحرف A4</button>
                        <button type="button" class="pd-btn-secondary" data-pd="openLetterLesson">📚 افتح الدرس</button>
                    </div>
                </div>

                <div style="font-weight:900; font-size:0.9rem; margin-bottom:8px;">✍️ أشكال الحرف ومواضعه في الكلمة:</div>
                <div class="pd-forms-grid">
                    <div class="pd-form-box"><div class="pd-form-glyph">${escHtml(lt.forms[0])}</div><div class="pd-form-lbl">منفصل</div></div>
                    <div class="pd-form-box"><div class="pd-form-glyph">${escHtml(lt.forms[1])}</div><div class="pd-form-lbl">أول الكلمة</div></div>
                    <div class="pd-form-box"><div class="pd-form-glyph">${escHtml(lt.forms[2])}</div><div class="pd-form-lbl">وسط الكلمة</div></div>
                    <div class="pd-form-box"><div class="pd-form-glyph">${escHtml(lt.forms[3])}</div><div class="pd-form-lbl">آخر الكلمة</div></div>
                </div>

                <div style="font-weight:900; font-size:0.9rem; margin-bottom:8px;">🎵 الحركات القصيرة والمدود الطويلة الناطقة:</div>
                <div class="pd-vowels-grid">
                    ${lt.vowels.map((v, idx) => `
                        <button type="button" class="pd-vowel-btn" data-pd="playLetterVowel" data-idx="${idx}">
                            <span class="pd-vowel-glyph">${escHtml(v.glyph)}</span>
                            <span class="pd-vowel-name">${escHtml(v.label)} 🔊</span>
                        </button>
                    `).join('')}
                </div>

                <div class="pd-info-box">
                    <div><b>🗣️ مخرج الحرف:</b> ${escHtml(lt.makhrajTip)}</div>
                    <div style="margin-top:4px;"><b>✏️ طريقة الكتابة:</b> ${escHtml(lt.strokeHint)}</div>
                </div>

                <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px; margin-bottom:8px;">
                    <strong style="font-size:0.92rem;">📖 كلمات حرف ${escHtml(lt.name)} في المعجم (${letterWords.length}):</strong>
                    <button type="button" class="pd-btn-secondary" data-pd="playAnchorWord">${lt.anchorEmoji} انطق الكلمة المفتاحية: ${escHtml(lt.anchorWord)}</button>
                </div>

                <div style="display:flex; flex-wrap:wrap; gap:8px;">
                    ${letterWords.map((w) => `
                        <button type="button" class="pd-pill-btn" data-pd="jumpToWord" data-id="${w.id}">
                            <span>${w.emoji}</span>
                            <span>${escHtml(w.word)}</span>
                        </button>
                    `).join('')}
                </div>
            </div>
        `;

        pane.querySelectorAll('[data-pd="pickLetter"]').forEach((b) => {
            b.onclick = () => {
                runtime.alphabet.selectedLetterId = b.getAttribute('data-id');
                const picked = LETTER_BY_ID[runtime.alphabet.selectedLetterId];
                if (picked) playSoundKey(picked.pureAudioKey, picked.char);
                renderAlphabetTab();
            };
        });

        const pureBtn = pane.querySelector('[data-pd="playLetterPure"]');
        if (pureBtn) pureBtn.onclick = () => playSoundKey(lt.pureAudioKey, lt.char);

        const posterBtn = pane.querySelector('[data-pd="printLetterPoster"]');
        if (posterBtn) posterBtn.onclick = () => {
            runtime.wallcards.template = 'poster_letter';
            runtime.wallcards.scope = 'single_letter';
            runtime.wallcards.letterId = lt.id;
            switchTab('wallcards');
        };

        const lessonBtn = pane.querySelector('[data-pd="openLetterLesson"]');
        if (lessonBtn) lessonBtn.onclick = () => navigateToLessonId(lt.lessonId);

        pane.querySelectorAll('[data-pd="playLetterVowel"]').forEach((b) => {
            b.onclick = () => {
                const v = lt.vowels[Number(b.getAttribute('data-idx'))];
                if (v) playSoundKey(v.audioKey, v.glyph);
            };
        });

        const anchorBtn = pane.querySelector('[data-pd="playAnchorWord"]');
        if (anchorBtn) anchorBtn.onclick = () => playSoundKey(lt.anchorAudioKey, lt.anchorWord);

        pane.querySelectorAll('[data-pd="jumpToWord"]').forEach((b) => {
            b.onclick = () => {
                const id = b.getAttribute('data-id');
                const wObj = WORD_BY_ID[id];
                runtime.browse.letterFilter = 'all';
                runtime.browse.unitFilter = 'all';
                runtime.browse.categoryFilter = 'all';
                runtime.browse.query = '';
                runtime.browse.selectedWordId = id;
                if (wObj) {
                    recordWordExplored(wObj.id);
                    playSoundKey(wObj.audioKey, wObj.word);
                }
                switchTab('browse');
            };
        });
    }

    // ==========================================================================
    // 8. التبويب 3: لعبة اسمع وابحث عن الصورة (Audio-Visual Phonics Quiz)
    // ==========================================================================
    function shuffleArray(arr) {
        const out = arr.slice();
        for (let i = out.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            const tmp = out[i]; out[i] = out[j]; out[j] = tmp;
        }
        return out;
    }

    function startQuizRound() {
        const q = runtime.quiz;
        let pool = q.unitFilter === 'all'
            ? DICTIONARY_WORDS.slice()
            : DICTIONARY_WORDS.filter((w) => w.unit === q.unitFilter);
        if (pool.length < 4) pool = DICTIONARY_WORDS.slice();

        const targets = shuffleArray(pool).slice(0, 8);
        q.questions = targets.map((target) => {
            const distractors = shuffleArray(
                DICTIONARY_WORDS.filter((w) => w.id !== target.id && (q.mode !== 'audio_letter' || w.letter !== target.letter))
            ).slice(0, 3);
            const options = shuffleArray([target, ...distractors]);
            return { target, options };
        });

        q.active = true;
        q.currentIndex = 0;
        q.score = 0;
        q.streak = 0;
        q.answered = false;
        q.lastFeedback = '';
        renderQuizTab();
        playCurrentQuizPrompt();
    }

    function playCurrentQuizPrompt() {
        const q = runtime.quiz;
        const item = q.questions[q.currentIndex];
        if (!item) return;
        if (q.mode === 'audio_letter') {
            const lt = LETTER_BY_CHAR[item.target.letter] || LETTERS_CATALOG[0];
            playSoundKey(lt.pureAudioKey, lt.char);
        } else {
            playSoundKey(item.target.audioKey, item.target.word);
        }
    }

    function renderQuizTab() {
        const pane = getPane('quiz');
        if (!pane) return;
        const q = runtime.quiz;

        const headerControls = `
            <div class="pd-controls-card">
                <div class="pd-search-row" style="justify-content:space-between;">
                    <div class="pd-cat-pills">
                        <button type="button" class="pd-pill-btn ${q.mode === 'audio_word' ? 'active' : ''}" data-pd="quizMode" data-mode="audio_word">🔊 اسمع الكلمة واختر الصورة</button>
                        <button type="button" class="pd-pill-btn ${q.mode === 'audio_letter' ? 'active' : ''}" data-pd="quizMode" data-mode="audio_letter">🔤 اسمع الحرف واختر الكلمة</button>
                        <button type="button" class="pd-pill-btn ${q.mode === 'meaning' ? 'active' : ''}" data-pd="quizMode" data-mode="meaning">💡 لغز المعنى المصور</button>
                    </div>
                    <div style="display:flex; gap:8px; align-items:center;">
                        <select class="pd-select" data-pd="quizUnitSelect">
                            <option value="all" ${q.unitFilter === 'all' ? 'selected' : ''}>كل الوحدات</option>
                            <option value="prep" ${q.unitFilter === 'prep' ? 'selected' : ''}>التهيئة والمدود</option>
                            <option value="unit1" ${q.unitFilter === 'unit1' ? 'selected' : ''}>الوحدة 1</option>
                            <option value="unit2" ${q.unitFilter === 'unit2' ? 'selected' : ''}>الوحدة 2</option>
                            <option value="unit3" ${q.unitFilter === 'unit3' ? 'selected' : ''}>الوحدة 3</option>
                            <option value="unit4" ${q.unitFilter === 'unit4' ? 'selected' : ''}>الوحدة 4</option>
                            <option value="unit5" ${q.unitFilter === 'unit5' ? 'selected' : ''}>الوحدة 5</option>
                            <option value="unit6" ${q.unitFilter === 'unit6' ? 'selected' : ''}>الوحدة 6</option>
                        </select>
                        <button type="button" class="pd-btn-primary" data-pd="startQuiz">🚀 ${q.active ? 'جولة جديدة' : 'ابدأ التحدي'}</button>
                    </div>
                </div>
            </div>
        `;

        let arenaHtml = '';
        if (!q.active) {
            arenaHtml = `
                <div class="pd-quiz-arena">
                    <div style="font-size:3rem;">🎯</div>
                    <h3 style="margin:6px 0; font-weight:900;">لعبة اسمع وابحث عن الصورة الفونيمية</h3>
                    <p style="margin:0 0 14px; opacity:0.85; font-weight:700;">استمع لنطق المعلمة أو لغز المعنى واختر البطاقة المصورة الصحيحة من بين 4 بطاقات لتربح النجوم!</p>
                    <button type="button" class="pd-btn-primary" data-pd="startQuizBtn">▶️ ابدأ جولة من 8 تحديات</button>
                </div>
            `;
        } else if (q.currentIndex >= q.questions.length) {
            const total = q.questions.length;
            const stars = q.score >= 7 ? 3 : (q.score >= 5 ? 2 : 1);
            arenaHtml = `
                <div class="pd-quiz-arena">
                    <div style="font-size:3.2rem;">🏆</div>
                    <h3 style="margin:6px 0; font-weight:900;">انتهت الجولة بنجاح!</h3>
                    <div class="pd-accent-text" style="font-size:1.35rem; font-weight:900; margin:8px 0;">النتيجة: ${q.score} من ${total} • كسبت +${stars} نجوم ⭐</div>
                    <button type="button" class="pd-btn-primary" data-pd="startQuizBtn">🔁 العب جولة جديدة</button>
                </div>
            `;
        } else {
            const cur = q.questions[q.currentIndex];
            const lt = LETTER_BY_CHAR[cur.target.letter] || LETTERS_CATALOG[0];
            let promptBody = '';
            if (q.mode === 'audio_word') {
                promptBody = `
                    <div style="font-weight:900; font-size:1.1rem; margin-bottom:8px;">🔊 استمع للكلمة جيداً ثم اختر صورتها الصحيحة:</div>
                    <button type="button" class="pd-btn-primary" data-pd="replayPrompt">🔊 أعد نطق الكلمة</button>
                `;
            } else if (q.mode === 'audio_letter') {
                promptBody = `
                    <div style="font-weight:900; font-size:1.1rem; margin-bottom:8px;">🔤 أي بطاقة تحتوي على الحرف الذي تسمعه (${escHtml(lt.name)})؟</div>
                    <button type="button" class="pd-btn-primary" data-pd="replayPrompt">🔊 اسمع صوت الحرف</button>
                `;
            } else {
                promptBody = `
                    <div class="pd-accent-text" style="font-weight:900; font-size:1.05rem; margin-bottom:6px;">💡 ما الكلمة التي تدل على هذا المعنى؟</div>
                    <div style="font-size:1.18rem; font-weight:900;">«${escHtml(cur.target.meaning)}»</div>
                `;
            }

            arenaHtml = `
                <div class="pd-quiz-arena">
                    <div style="display:flex; justify-content:space-between; align-items:center; font-weight:900; font-size:0.9rem;">
                        <span>السؤال ${q.currentIndex + 1} / ${q.questions.length}</span>
                        <span>⭐ النقاط: ${q.score} • 🔥 السلسلة: ${q.streak}</span>
                    </div>
                    <div class="pd-quiz-prompt-box">${promptBody}</div>
                    <div class="pd-quiz-options-grid">
                        ${cur.options.map((opt) => {
                            let cls = '';
                            if (q.answered) {
                                if (opt.id === cur.target.id) cls = 'correct';
                                else if (opt.id === q.pickedId) cls = 'wrong';
                            }
                            return `
                                <button type="button" class="pd-quiz-option ${cls}" data-pd="pickQuizOption" data-id="${opt.id}" ${q.answered ? 'disabled' : ''}>
                                    ${renderWordArtworkSvg(opt, 72, false)}
                                    <span class="pd-quiz-option-word">${escHtml(opt.word)}</span>
                                    <span style="font-size:0.78rem; opacity:0.75; font-weight:700;">${escHtml(opt.syllables.join(' • '))}</span>
                                </button>
                            `;
                        }).join('')}
                    </div>
                    ${q.answered ? `
                        <div style="margin-top:14px; font-weight:900; font-size:1rem;">${escHtml(q.lastFeedback)}</div>
                        <button type="button" class="pd-btn-primary" style="margin-top:10px;" data-pd="nextQuizQuestion">
                            ${q.currentIndex + 1 >= q.questions.length ? '🏁 عرض النتيجة' : '⬅️ السؤال التالي'}
                        </button>
                    ` : ''}
                </div>
            `;
        }

        pane.innerHTML = headerControls + arenaHtml;

        pane.querySelectorAll('[data-pd="quizMode"]').forEach((b) => {
            b.onclick = () => {
                q.mode = b.getAttribute('data-mode');
                if (q.active) startQuizRound();
                else renderQuizTab();
            };
        });

        const uSel = pane.querySelector('[data-pd="quizUnitSelect"]');
        if (uSel) uSel.onchange = () => {
            q.unitFilter = uSel.value;
            if (q.active) startQuizRound();
        };

        pane.querySelectorAll('[data-pd="startQuiz"], [data-pd="startQuizBtn"]').forEach((b) => {
            b.onclick = startQuizRound;
        });

        const repBtn = pane.querySelector('[data-pd="replayPrompt"]');
        if (repBtn) repBtn.onclick = playCurrentQuizPrompt;

        pane.querySelectorAll('[data-pd="pickQuizOption"]').forEach((b) => {
            b.onclick = () => {
                if (q.answered) return;
                const pickedId = b.getAttribute('data-id');
                const cur = q.questions[q.currentIndex];
                q.answered = true;
                q.pickedId = pickedId;
                if (pickedId === cur.target.id) {
                    q.score++;
                    q.streak++;
                    q.lastFeedback = `🎉 أحسنت! الإجابة الصحيحة هي «${cur.target.word}» — ${cur.target.meaning}`;
                    playSfx('success');
                    recordWordExplored(cur.target.id);
                } else {
                    q.streak = 0;
                    q.lastFeedback = `💡 الإجابة الصحيحة هي «${cur.target.word}» (${cur.target.syllables.join(' + ')})`;
                    playSfx('wrong');
                }
                if (q.currentIndex + 1 >= q.questions.length) {
                    const st = getStats();
                    st.quizGamesPlayed = (st.quizGamesPlayed || 0) + 1;
                    if (q.score > (st.quizBestScore || 0)) st.quizBestScore = q.score;
                    saveStats(st);
                    const stars = q.score >= 7 ? 3 : (q.score >= 5 ? 2 : 1);
                    awardStars(stars);
                    playSfx('fanfare');
                    if (typeof window.mascotSpeak === 'function') {
                        window.mascotSpeak(`رائع يا بطل! حصلت على ${q.score} من ${q.questions.length} في تحدي المعجم المصور!`, 'faseeh_encourage_super');
                    }
                }
                renderQuizTab();
            };
        });

        const nextBtn = pane.querySelector('[data-pd="nextQuizQuestion"]');
        if (nextBtn) nextBtn.onclick = () => {
            q.currentIndex++;
            q.answered = false;
            q.pickedId = null;
            renderQuizTab();
            if (q.currentIndex < q.questions.length) {
                playCurrentQuizPrompt();
            }
        };
    }

    // ==========================================================================
    // 9. التبويب 4: استوديو بطاقات الحائط الصفية A4 (المعاينة الحية والطباعة)
    // ==========================================================================
    function getWallItems() {
        const w = runtime.wallcards;
        if (w.template === 'poster_letter') {
            if (w.scope === 'all_letters') return LETTERS_CATALOG.slice(0, 28);
            if (w.scope === 'unit_letters') return LETTERS_CATALOG.filter((lt) => lt.unit === w.unitFilter);
            const single = LETTER_BY_ID[w.letterId] || LETTERS_CATALOG[1];
            return [single];
        }
        if (w.template === 'alphabet_chart') {
            return LETTERS_CATALOG.slice(0, 28);
        }
        if (w.scope === 'favorites') {
            const favs = new Set(getStats().favorites || []);
            const items = DICTIONARY_WORDS.filter((d) => favs.has(d.id));
            return items.length ? items : DICTIONARY_WORDS.slice(0, 6);
        }
        if (w.scope === 'unit_words') {
            const items = DICTIONARY_WORDS.filter((d) => d.unit === w.unitFilter);
            return items.length ? items : DICTIONARY_WORDS.slice(0, 6);
        }
        if (w.scope === 'single_letter_words') {
            const lt = LETTER_BY_ID[w.letterId] || LETTERS_CATALOG[1];
            const items = DICTIONARY_WORDS.filter((d) => wordMatchesLetter(d, lt.char));
            return items.length ? items : DICTIONARY_WORDS.slice(0, 4);
        }
        return DICTIONARY_WORDS.slice(0, 8);
    }

    function buildLetterPosterHtml(lt, opts, isPrint) {
        const ink = opts.colorMode === 'ink_saver';
        const accent = ink ? '#1e293b' : lt.color;
        const softBg = ink ? '#ffffff' : '#f8fafc';
        const letterWords = DICTIONARY_WORDS.filter((w) => wordMatchesLetter(w, lt.char)).slice(0, 3);
        const anchorItem = letterWords[0] || {
            word: lt.anchorWord, emoji: lt.anchorEmoji, syllables: lt.anchorSyllables,
            category: 'school', meaning: lt.makhrajTip, example: lt.anchorWord
        };

        return `
            <div class="a4-poster ${isPrint ? 'pd-print-page' : ''}" style="border:4px solid ${accent}; border-radius:18px; padding:${isPrint ? '12mm' : '14px'}; background:#ffffff; color:#0f172a;">
                <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:2px solid ${accent}; padding-bottom:8px; margin-bottom:12px;">
                    <div>
                        <div style="font-size:1.1rem; font-weight:900; color:${accent};">${escHtml(opts.schoolName || 'قراءتي التفاعلية الذكية')}</div>
                        <div style="font-size:0.82rem; color:#475569; font-weight:700;">بطاقة حائط صفية منهجية • ${escHtml(lt.unitLabel)}</div>
                    </div>
                    ${opts.showSolarBadge ? `
                        <div style="padding:4px 12px; border-radius:999px; border:2px solid ${accent}; font-weight:900; font-size:0.82rem; color:${accent};">
                            ${lt.isSolar ? '☀️ حرف شمسي' : '🌙 حرف قمري'} • ${lt.isNonConnector ? 'رافس' : 'متصل'}
                        </div>
                    ` : ''}
                </div>

                <div style="display:grid; grid-template-columns: 160px 1fr; gap:14px; align-items:center; margin-bottom:14px;">
                    <div style="border:3px solid ${accent}; border-radius:20px; background:${ink ? '#ffffff' : accent}; color:${ink ? '#0f172a' : '#ffffff'}; text-align:center; padding:18px 8px;">
                        <div style="font-size:4.6rem; font-weight:900; line-height:1;">${escHtml(lt.char)}</div>
                        <div style="font-size:1rem; font-weight:800; margin-top:4px;">حرف ${escHtml(lt.name)}</div>
                    </div>
                    <div style="border:2px solid #cbd5e1; border-radius:18px; padding:12px; background:${softBg}; display:flex; align-items:center; gap:14px;">
                        <div>${renderWordArtworkSvg(anchorItem, 96, ink)}</div>
                        <div>
                            <div style="font-size:2.4rem; font-weight:900; line-height:1.15;">${escHtml(anchorItem.word)}</div>
                            ${opts.showSyllables ? `
                                <div style="display:flex; flex-wrap:wrap; gap:6px; margin-top:6px;">
                                    ${(anchorItem.syllables || []).map((s) => `<span style="padding:3px 10px; border-radius:8px; border:1.5px solid ${accent}; font-weight:900; font-size:1.05rem;">${escHtml(s)}</span>`).join('')}
                                </div>
                            ` : ''}
                            <div style="font-size:0.85rem; color:#475569; font-weight:700; margin-top:6px;">${escHtml(anchorItem.example || '')}</div>
                        </div>
                    </div>
                </div>

                <div style="display:grid; grid-template-columns:repeat(4,1fr); gap:8px; margin-bottom:12px;">
                    ${['منفصل', 'أول الكلمة', 'وسط الكلمة', 'آخر الكلمة'].map((lbl, i) => `
                        <div style="border:1.5px solid #cbd5e1; border-radius:12px; padding:8px; text-align:center; background:${softBg};">
                            <div style="font-size:2rem; font-weight:900; color:${accent};">${escHtml(lt.forms[i])}</div>
                            <div style="font-size:0.75rem; font-weight:800; color:#475569;">${lbl}</div>
                        </div>
                    `).join('')}
                </div>

                <div style="display:grid; grid-template-columns:repeat(6,1fr); gap:6px; margin-bottom:12px;">
                    ${lt.vowels.map((v) => `
                        <div style="border:1.5px solid ${accent}; border-radius:10px; padding:7px 4px; text-align:center;">
                            <div style="font-size:1.45rem; font-weight:900;">${escHtml(v.glyph)}</div>
                            <div style="font-size:0.68rem; font-weight:800; color:#475569;">${escHtml(v.label.split(' ')[0])}</div>
                        </div>
                    `).join('')}
                </div>

                ${letterWords.length ? `
                    <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:8px; margin-bottom:12px;">
                        ${letterWords.map((lw) => `
                            <div style="border:1.5px dashed #94a3b8; border-radius:12px; padding:8px; text-align:center;">
                                <div style="font-size:1.5rem;">${lw.emoji}</div>
                                <div style="font-size:1.25rem; font-weight:900;">${escHtml(lw.word)}</div>
                            </div>
                        `).join('')}
                    </div>
                ` : ''}

                ${opts.showTracingLine ? `
                    <div style="border:1.5px solid #94a3b8; border-radius:12px; padding:10px 14px; margin-top:8px;">
                        <div style="font-size:0.76rem; font-weight:800; color:#475569; margin-bottom:6px;">✏️ سطر التدريب والنسخ:</div>
                        <div style="display:flex; justify-content:space-between; font-size:2rem; font-weight:900; color:#cbd5e1; border-bottom:2px dashed #64748b; padding-bottom:4px;">
                            <span>${escHtml(lt.char)}</span><span>${escHtml(lt.forms[1])}</span><span>${escHtml(lt.forms[2])}</span><span>${escHtml(lt.forms[3])}</span><span>${escHtml(lt.char)}</span>
                        </div>
                    </div>
                ` : ''}

                <div style="display:flex; justify-content:space-between; margin-top:12px; padding-top:8px; border-top:1.5px solid #cbd5e1; font-size:0.78rem; color:#475569; font-weight:700;">
                    <span>${escHtml(opts.teacherName || 'إعداد المهندس أسامة خليل هاشم')}</span>
                    <span>منصة قراءتي التفاعلية الذكية — الصف الأول الابتدائي</span>
                </div>
            </div>
        `;
    }

    function buildWordCardsSheetHtml(items, opts, perPage) {
        const ink = opts.colorMode === 'ink_saver';
        const is2Up = perPage === 2;
        const pages = [];
        for (let i = 0; i < items.length; i += perPage) {
            pages.push(items.slice(i, i + perPage));
        }
        if (!pages.length) return '';

        return pages.map((chunk) => `
            <div class="pd-print-page" style="margin-bottom:14px;">
                <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:2px solid #0f766e; padding-bottom:6px; margin-bottom:10px;">
                    <strong style="font-size:1rem;">🖼️ بطاقات جدار الكلمات الصفية — ${escHtml(opts.schoolName || 'الصف الأول الابتدائي')}</strong>
                    <span style="font-size:0.8rem; color:#475569;">${escHtml(opts.teacherName || 'إعداد المهندس أسامة خليل هاشم')}</span>
                </div>
                <div style="display:grid; grid-template-columns:${is2Up ? '1fr' : 'repeat(2, 1fr)'}; gap:${is2Up ? '14px' : '10px'};">
                    ${chunk.map((item) => {
                        const pal = CATEGORY_PALETTE[item.category] || CATEGORY_PALETTE.school;
                        const borderColor = ink ? '#334155' : pal.accent;
                        return `
                            <div style="border:2.5px dashed ${borderColor}; border-radius:16px; padding:${is2Up ? '18px' : '12px'}; background:#ffffff; display:flex; align-items:center; gap:14px; page-break-inside:avoid;">
                                <div>${renderWordArtworkSvg(item, is2Up ? 110 : 72, ink)}</div>
                                <div style="flex:1;">
                                    <div style="display:flex; justify-content:space-between; align-items:center;">
                                        <span style="font-size:${is2Up ? '2.6rem' : '1.75rem'}; font-weight:900; color:#0f172a;">${escHtml(item.word)}</span>
                                        <span style="font-size:0.75rem; font-weight:800; padding:2px 8px; border-radius:999px; border:1px solid ${borderColor};">${escHtml(item.unitLabel)}</span>
                                    </div>
                                    ${opts.showSyllables ? `
                                        <div style="display:flex; flex-wrap:wrap; gap:5px; margin:6px 0;">
                                            ${(item.syllables || []).map((s) => `<span style="padding:2px 9px; border-radius:7px; border:1.5px solid ${borderColor}; font-weight:900; font-size:${is2Up ? '1.1rem' : '0.88rem'};">${escHtml(s)}</span>`).join('')}
                                        </div>
                                    ` : ''}
                                    <div style="font-size:${is2Up ? '0.95rem' : '0.78rem'}; color:#334155; font-weight:700;">${escHtml(item.example)}</div>
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
        `).join('');
    }

    function buildAlphabetChartHtml(opts) {
        const ink = opts.colorMode === 'ink_saver';
        const letters = LETTERS_CATALOG.slice(0, 28);
        return `
            <div style="border:3px solid ${ink ? '#1e293b' : '#0f766e'}; border-radius:16px; padding:12px; background:#ffffff; color:#0f172a;">
                <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:2px solid #0f766e; padding-bottom:6px; margin-bottom:10px;">
                    <div>
                        <div style="font-size:1.25rem; font-weight:900;">🔤 لوحة الحروف العربية المصورة — الصف الأول الابتدائي</div>
                        <div style="font-size:0.8rem; color:#475569;">${escHtml(opts.schoolName || '')} • ☀️ حروف شمسية | 🌙 حروف قمرية</div>
                    </div>
                    <div style="font-size:0.78rem; font-weight:800;">${escHtml(opts.teacherName || 'إعداد المهندس أسامة خليل هاشم')}</div>
                </div>
                <div style="display:grid; grid-template-columns:repeat(4,1fr); gap:8px;">
                    ${letters.map((lt) => {
                        const br = ink ? '#475569' : lt.color;
                        return `
                            <div style="border:2px solid ${br}; border-radius:12px; padding:7px 6px; text-align:center; page-break-inside:avoid;">
                                <div style="display:flex; justify-content:space-between; align-items:center; padding:0 4px;">
                                    <span style="font-size:0.7rem;">${lt.isSolar ? '☀️' : '🌙'}</span>
                                    <span style="font-size:1.75rem; font-weight:900; color:${ink ? '#0f172a' : br};">${escHtml(lt.char)}</span>
                                    <span style="font-size:1.15rem;">${lt.anchorEmoji}</span>
                                </div>
                                <div style="font-size:0.95rem; font-weight:900;">${escHtml(lt.anchorWord)}</div>
                                <div style="font-size:0.68rem; color:#64748b; font-weight:700;">${escHtml(lt.name)}</div>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
        `;
    }

    function buildWallPreviewMarkup(isPrint) {
        const w = runtime.wallcards;
        const items = getWallItems();
        if (w.template === 'poster_letter') {
            const renderItems = isPrint ? items : items.slice(0, 1);
            return renderItems.map((lt) => buildLetterPosterHtml(lt, w, isPrint)).join('');
        }
        if (w.template === 'wall_words_2up') {
            return buildWordCardsSheetHtml(isPrint ? items : items.slice(0, 2), w, 2);
        }
        if (w.template === 'flashcards_6up') {
            return buildWordCardsSheetHtml(isPrint ? items : items.slice(0, 6), w, 6);
        }
        return buildAlphabetChartHtml(w);
    }

    function openA4PrintWindow(title, bodyHtml) {
        const win = window.open('', '_blank', 'width=980,height=740');
        if (!win) {
            alert('يرجى السماح بفتح النوافذ المنبثقة لطباعة بطاقات الحائط الصفية A4.');
            return;
        }
        win.document.write(`<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<title>${escHtml(title)}</title>
<style>
  @page { size: A4 portrait; margin: 10mm; }
  * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
  body { font-family: 'Tajawal', 'Segoe UI', Tahoma, Arial, sans-serif; margin: 0; padding: 8px; background: #ffffff; color: #0f172a; direction: rtl; }
  .pd-print-page { page-break-after: always; }
  .pd-print-page:last-child { page-break-after: auto; }
  @media print {
    body { padding: 0; }
    .no-print { display: none !important; }
  }
</style>
</head>
<body>
${bodyHtml}
<script>window.onload = function () { setTimeout(function () { window.print(); }, 250); };<\/script>
</body>
</html>`);
        win.document.close();

        const st = getStats();
        st.wallPrintsCount = (st.wallPrintsCount || 0) + 1;
        saveStats(st);
    }

    function printWordCardListA4(items, title) {
        const html = buildWordCardsSheetHtml(items, runtime.wallcards, 2);
        openA4PrintWindow(title || 'بطاقات جدار الكلمات A4', html);
    }

    function printWallCards() {
        const markup = buildWallPreviewMarkup(true);
        openA4PrintWindow('بطاقات الحائط الصفية A4 - منصة قراءتي الذكية', markup);
    }

    function renderWallcardsTab() {
        const pane = getPane('wallcards');
        if (!pane) return;
        const w = runtime.wallcards;
        const isLetterTpl = w.template === 'poster_letter';
        const isChartTpl = w.template === 'alphabet_chart';
        const inkCls = w.colorMode === 'ink_saver' ? 'ink-saver' : '';
        const isEmptyFavScope = !isLetterTpl && !isChartTpl && w.scope === 'favorites' && !(getStats().favorites || []).length;

        pane.innerHTML = `
            <div class="pd-wall-studio">
                <div class="pd-wall-config">
                    <div class="pd-accent-text" style="font-weight:900; font-size:1rem;">🖼️ إعدادات بطاقات الحائط الصفية A4</div>

                    <div class="pd-wall-field">
                        <label for="pdWallTemplate">نوع القالب الطباعي:</label>
                        <select id="pdWallTemplate" class="pd-select" data-pd="wallTemplate">
                            <option value="poster_letter" ${w.template === 'poster_letter' ? 'selected' : ''}>📄 بوستر الحرف الكامل (1 / صفحة A4)</option>
                            <option value="wall_words_2up" ${w.template === 'wall_words_2up' ? 'selected' : ''}>🪧 بطاقتان جداريتان كبيرتان (2 / صفحة A4)</option>
                            <option value="flashcards_6up" ${w.template === 'flashcards_6up' ? 'selected' : ''}>✂️ بطاقات فلاش كارد للقص (6 / صفحة A4)</option>
                            <option value="alphabet_chart" ${w.template === 'alphabet_chart' ? 'selected' : ''}>🔤 لوحة الأبجدية الكاملة 28 حرفاً (صفحة A4 واحدة)</option>
                        </select>
                    </div>

                    ${!isChartTpl ? `
                        <div class="pd-wall-field">
                            <label for="pdWallScope">نطاق المحتوى:</label>
                            <select id="pdWallScope" class="pd-select" data-pd="wallScope">
                                ${isLetterTpl ? `
                                    <option value="single_letter" ${w.scope === 'single_letter' ? 'selected' : ''}>حرف واحد محدد</option>
                                    <option value="unit_letters" ${w.scope === 'unit_letters' ? 'selected' : ''}>حروف وحدة كاملة</option>
                                    <option value="all_letters" ${w.scope === 'all_letters' ? 'selected' : ''}>جميع الحروف الـ 28 (28 صفحة A4)</option>
                                ` : `
                                    <option value="unit_words" ${w.scope === 'unit_words' ? 'selected' : ''}>كلمات وحدة دراسية</option>
                                    <option value="single_letter_words" ${w.scope === 'single_letter_words' ? 'selected' : ''}>كلمات حرف محدد</option>
                                    <option value="favorites" ${w.scope === 'favorites' ? 'selected' : ''}>الكلمات المفضلة ⭐</option>
                                `}
                            </select>
                        </div>
                    ` : ''}

                    ${((isLetterTpl && w.scope === 'single_letter') || (!isLetterTpl && !isChartTpl && w.scope === 'single_letter_words')) ? `
                        <div class="pd-wall-field">
                            <label for="pdWallLetter">اختر الحرف:</label>
                            <select id="pdWallLetter" class="pd-select" data-pd="wallLetter">
                                ${LETTERS_CATALOG.map((lt) => `<option value="${lt.id}" ${w.letterId === lt.id ? 'selected' : ''}>${escHtml(lt.char)} — ${escHtml(lt.name)}</option>`).join('')}
                            </select>
                        </div>
                    ` : ''}

                    ${((isLetterTpl && w.scope === 'unit_letters') || (!isLetterTpl && !isChartTpl && w.scope === 'unit_words')) ? `
                        <div class="pd-wall-field">
                            <label for="pdWallUnit">اختر الوحدة:</label>
                            <select id="pdWallUnit" class="pd-select" data-pd="wallUnit">
                                ${Object.keys(UNIT_LABELS).map((uk) => `<option value="${uk}" ${w.unitFilter === uk ? 'selected' : ''}>${escHtml(UNIT_LABELS[uk])}</option>`).join('')}
                            </select>
                        </div>
                    ` : ''}

                    <div class="pd-wall-field">
                        <label>نمط الحبر والألوان:</label>
                        <div class="pd-cat-pills">
                            <button type="button" class="pd-pill-btn ${w.colorMode === 'color' ? 'active' : ''}" data-pd="wallColorMode" data-mode="color">🎨 ألوان زاهية</button>
                            <button type="button" class="pd-pill-btn ${w.colorMode === 'ink_saver' ? 'active' : ''}" data-pd="wallColorMode" data-mode="ink_saver">🖨️ موفّر للحبر</button>
                        </div>
                    </div>

                    <label class="pd-check-row"><input type="checkbox" data-pd="chkSyllables" ${w.showSyllables ? 'checked' : ''}> إظهار التقطيع الصوتي للمقاطع</label>
                    <label class="pd-check-row"><input type="checkbox" data-pd="chkTracing" ${w.showTracingLine ? 'checked' : ''}> إظهار سطر النسخ والتتبع</label>
                    <label class="pd-check-row"><input type="checkbox" data-pd="chkSolar" ${w.showSolarBadge ? 'checked' : ''}> إظهار شارة الشمسية والقمرية</label>

                    <div class="pd-wall-field">
                        <label>اسم المدرسة / الصف (اختياري):</label>
                        <input type="text" class="pd-wall-input" data-pd="schoolInput" value="${escHtml(w.schoolName)}">
                    </div>

                    <div class="pd-wall-field">
                        <label>التوقيع في التذييل:</label>
                        <input type="text" class="pd-wall-input" data-pd="teacherInput" value="${escHtml(w.teacherName)}">
                    </div>

                    <button type="button" class="pd-btn-primary" data-pd="printWallBtn">🖨️ طباعة بطاقات الحائط A4</button>
                </div>

                <div class="pd-a4-preview-stage">
                    <div class="pd-a4-stage-header">
                        <span>👁️ معاينة حية لورقة A4 قبل الطباعة</span>
                        <span>عدد العناصر الجاهزة للطباعة: ${getWallItems().length}</span>
                    </div>
                    ${isEmptyFavScope ? '<div class="pd-wall-notice">ℹ️ حقيبة المفضلة فارغة حالياً؛ يتم عرض 6 كلمات نموذجية للمعاينة والطباعة.</div>' : ''}
                    <div class="pd-a4-sheet-preview ${inkCls}" data-pd="a4LivePreview">
                        ${buildWallPreviewMarkup(false)}
                    </div>
                </div>
            </div>
        `;

        const tplSel = pane.querySelector('[data-pd="wallTemplate"]');
        if (tplSel) tplSel.onchange = () => {
            w.template = tplSel.value;
            w.scope = w.template === 'poster_letter' ? 'single_letter' : 'unit_words';
            renderWallcardsTab();
        };

        const scSel = pane.querySelector('[data-pd="wallScope"]');
        if (scSel) scSel.onchange = () => { w.scope = scSel.value; renderWallcardsTab(); };

        const ltSel = pane.querySelector('[data-pd="wallLetter"]');
        if (ltSel) ltSel.onchange = () => { w.letterId = ltSel.value; renderWallcardsTab(); };

        const uSel = pane.querySelector('[data-pd="wallUnit"]');
        if (uSel) uSel.onchange = () => { w.unitFilter = uSel.value; renderWallcardsTab(); };

        pane.querySelectorAll('[data-pd="wallColorMode"]').forEach((b) => {
            b.onclick = () => {
                w.colorMode = b.getAttribute('data-mode');
                savePrefs();
                renderWallcardsTab();
            };
        });

        const chkS = pane.querySelector('[data-pd="chkSyllables"]');
        if (chkS) chkS.onchange = () => { w.showSyllables = chkS.checked; renderWallcardsTab(); };

        const chkT = pane.querySelector('[data-pd="chkTracing"]');
        if (chkT) chkT.onchange = () => { w.showTracingLine = chkT.checked; renderWallcardsTab(); };

        const chkSol = pane.querySelector('[data-pd="chkSolar"]');
        if (chkSol) chkSol.onchange = () => { w.showSolarBadge = chkSol.checked; renderWallcardsTab(); };

        const schIn = pane.querySelector('[data-pd="schoolInput"]');
        if (schIn) schIn.oninput = () => {
            w.schoolName = schIn.value;
            savePrefs();
            const prev = pane.querySelector('[data-pd="a4LivePreview"]');
            if (prev) prev.innerHTML = buildWallPreviewMarkup(false);
        };

        const tchIn = pane.querySelector('[data-pd="teacherInput"]');
        if (tchIn) tchIn.oninput = () => {
            w.teacherName = tchIn.value;
            savePrefs();
            const prev = pane.querySelector('[data-pd="a4LivePreview"]');
            if (prev) prev.innerHTML = buildWallPreviewMarkup(false);
        };

        const printBtn = pane.querySelector('[data-pd="printWallBtn"]');
        if (printBtn) printBtn.onclick = printWallCards;
    }

    // ==========================================================================
    // 10. التبويب 5: حقيبة المفضلة والإحصائيات والأوسمة
    // ==========================================================================
    function renderFavoritesTab() {
        const pane = getPane('favorites');
        if (!pane) return;

        const st = getStats();
        const favWords = DICTIONARY_WORDS.filter((w) => (st.favorites || []).includes(w.id));

        const unitBars = Object.keys(UNIT_LABELS).map((uk) => {
            const totalInUnit = DICTIONARY_WORDS.filter((w) => w.unit === uk).length;
            const exploredInUnit = DICTIONARY_WORDS.filter((w) => w.unit === uk && (st.exploredIds || []).includes(w.id)).length;
            const pct = totalInUnit ? Math.round((exploredInUnit / totalInUnit) * 100) : 0;
            return `
                <div>
                    <div style="display:flex; justify-content:space-between; font-size:0.8rem; font-weight:800;">
                        <span>${escHtml(UNIT_LABELS[uk])}</span>
                        <span>${exploredInUnit} / ${totalInUnit} (${pct}%)</span>
                    </div>
                    <div class="pd-unit-bar-track"><div class="pd-unit-bar-fill" style="width:${pct}%;"></div></div>
                </div>
            `;
        }).join('');

        pane.innerHTML = `
            <div class="pd-kpi-grid">
                <div class="pd-kpi-box"><div class="pd-kpi-val">${DICTIONARY_WORDS.length}</div><div class="pd-kpi-lbl">مفردات المعجم المصور</div></div>
                <div class="pd-kpi-box"><div class="pd-kpi-val">${(st.exploredIds || []).length}</div><div class="pd-kpi-lbl">كلمات استكشفتها</div></div>
                <div class="pd-kpi-box"><div class="pd-kpi-val">${(st.lettersVisited || []).length} / ${LETTERS_CATALOG.length}</div><div class="pd-kpi-lbl">بطاقات الحروف</div></div>
                <div class="pd-kpi-box"><div class="pd-kpi-val">${st.quizBestScore || 0} / 8</div><div class="pd-kpi-lbl">أعلى نتيجة بالتحدي</div></div>
            </div>

            <div class="pd-badges-grid">
                ${BADGES_DEF.map((b) => {
                    const unlocked = b.check(st);
                    return `
                        <div class="pd-badge-card ${unlocked ? 'unlocked' : ''}">
                            <span style="font-size:1.8rem;">${b.icon}</span>
                            <div>
                                <div style="font-weight:900; font-size:0.9rem;">${escHtml(b.title)} ${unlocked ? '✅' : '🔒'}</div>
                                <div style="font-size:0.75rem; opacity:0.82;">${escHtml(b.desc)}</div>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>

            <div class="pd-unit-bars">${unitBars}</div>

            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
                <strong style="font-size:0.95rem;">⭐ حقيبة كلماتي المفضلة (${favWords.length} كلمة):</strong>
                <div style="display:flex; gap:8px; flex-wrap:wrap;">
                    <button type="button" class="pd-btn-primary" data-pd="printFavsA4">🖨️ طباعة المفضلة A4</button>
                </div>
            </div>

            <div class="pd-words-grid" style="max-height:300px;">
                ${favWords.length ? favWords.map((w) => `
                    <div class="pd-word-card" data-pd="favWordOpen" data-id="${w.id}" role="button" tabindex="0" aria-label="${escHtml(w.word)}">
                        <button type="button" class="pd-word-card-fav" data-pd="removeFav" data-id="${w.id}" title="إزالة">⭐</button>
                        ${renderWordArtworkSvg(w, 60, false)}
                        <div class="pd-word-card-title">${escHtml(w.word)}</div>
                        <div class="pd-word-card-meta">${escHtml(w.syllables.join(' • '))}</div>
                    </div>
                `).join('') : '<div class="pd-empty-msg" style="grid-column:1/-1; text-align:center; padding:22px; font-weight:800;">لا توجد كلمات في المفضلة بعد — اضغط ☆ على أي كلمة لإضافتها.</div>'}
            </div>
        `;

        const printFavBtn = pane.querySelector('[data-pd="printFavsA4"]');
        if (printFavBtn) printFavBtn.onclick = () => {
            runtime.wallcards.template = 'flashcards_6up';
            runtime.wallcards.scope = 'favorites';
            switchTab('wallcards');
        };

        pane.querySelectorAll('[data-pd="favWordOpen"]').forEach((c) => {
            const openFav = () => {
                const id = c.getAttribute('data-id');
                runtime.browse.selectedWordId = id;
                const wObj = WORD_BY_ID[id];
                if (wObj) playSoundKey(wObj.audioKey, wObj.word);
                switchTab('browse');
            };
            c.onclick = openFav;
            c.onkeydown = (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openFav();
                }
            };
        });

        pane.querySelectorAll('[data-pd="removeFav"]').forEach((b) => {
            b.onclick = (e) => {
                e.stopPropagation();
                toggleFavorite(b.getAttribute('data-id'));
                renderFavoritesTab();
            };
        });
    }

    // ==========================================================================
    // 11. إدارة النافذة والتبويبات والواجهة العامة
    // ==========================================================================
    function switchTab(tabId) {
        const target = TABS.includes(tabId) ? tabId : 'browse';
        stopAllAudioTimers();
        runtime.activeTab = target;

        TABS.forEach((id) => {
            const btn = document.getElementById(`tabDict_${id}`);
            const pane = document.getElementById(`paneDict_${id}`);
            if (btn) {
                btn.classList.toggle('active', id === target);
                btn.setAttribute('aria-selected', id === target ? 'true' : 'false');
            }
            if (pane) pane.classList.toggle('active', id === target);
        });

        updateHeaderStatsPill();

        if (target === 'browse') renderBrowseTab();
        else if (target === 'alphabet') renderAlphabetTab();
        else if (target === 'quiz') renderQuizTab();
        else if (target === 'wallcards') renderWallcardsTab();
        else if (target === 'favorites') renderFavoritesTab();
    }

    function openModal(initialTab) {
        const modal = document.getElementById('phonicsDictionaryModal');
        if (!modal) return;
        loadPrefs();
        runtime.isOpen = true;
        modal.style.display = 'flex';
        switchTab(initialTab || 'browse');
    }

    function closeModal() {
        stopAllAudioTimers();
        runtime.isOpen = false;
        const modal = document.getElementById('phonicsDictionaryModal');
        if (modal) modal.style.display = 'none';
    }

    function quickLaunch(tabId) {
        openModal(tabId || 'browse');
    }

    function openWordById(wordId) {
        if (WORD_BY_ID[wordId]) {
            runtime.browse.letterFilter = 'all';
            runtime.browse.unitFilter = 'all';
            runtime.browse.categoryFilter = 'all';
            runtime.browse.query = '';
            runtime.browse.selectedWordId = wordId;
        }
        openModal('browse');
    }

    function openLetter(letterIdOrChar) {
        const lt = LETTER_BY_ID[letterIdOrChar] || LETTER_BY_CHAR[letterIdOrChar];
        if (lt) runtime.alphabet.selectedLetterId = lt.id;
        openModal('alphabet');
    }

    window.PhonicsDictionary = {
        openModal,
        closeModal,
        switchTab,
        quickLaunch,
        openWordById,
        openLetter,
        printWallCards,
        getStats,
        getWordCount: () => DICTIONARY_WORDS.length,
        getLetterCount: () => LETTERS_CATALOG.length
    };
})(window, document);
