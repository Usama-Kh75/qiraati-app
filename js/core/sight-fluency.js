/* ==========================================================================
 * منصة قراءتي التفاعلية الذكية - مختبر القراءة السريعة والطلاقة البصرية
 * (Sight Words & Reading Fluency Lab — Tachistoscope, RAN 60s Sprint, Pacer, Pyramids & Mastery)
 * متوافق 100% مع كتاب قراءتي الجديد للصف الأول الابتدائي أوفلاين
 * إعداد وتطوير: المهندس أسامة خليل هاشم
 * ========================================================================== */

(function (window, document) {
    'use strict';

    const STORAGE_KEY_STATS = 'qiraati-smart-sight-fluency-stats';
    const STORAGE_KEY_SETTINGS = 'qiraati-smart-sight-fluency-settings';

    const TABS = ['flash', 'sprint', 'pacer', 'pyramid', 'mastery'];

    // ==========================================================================
    // 1. بنك الكلمات البصرية المنهجي (66 كلمة معتمدة عبر الوحدات 1 - 6)
    // ==========================================================================
    const SIGHT_WORDS_BANK = [
        // الوحدة الأولى: أسرتي (14 كلمة)
        { id: 'baba', word: 'بَابَا', plain: 'بابا', emoji: '👨', unit: 'unit1', unitLabel: 'الوحدة 1: أسرتي', tier: 1, family: 'mad_alif', syllables: ['بَا', 'بَا'], audioKey: 'letter_d_read_baba', confusables: ['مَامَا', 'بَابُ', 'دَادَا'] },
        { id: 'babu', word: 'بَابُ', plain: 'باب', emoji: '🚪', unit: 'unit1', unitLabel: 'الوحدة 1: أسرتي', tier: 1, family: 'mad_alif', syllables: ['بَا', 'بُ'], audioKey: 'word_babu', confusables: ['بَابَا', 'بَانَ', 'دَار'] },
        { id: 'mama', word: 'مَامَا', plain: 'ماما', emoji: '👩', unit: 'unit1', unitLabel: 'الوحدة 1: أسرتي', tier: 1, family: 'mad_alif', syllables: ['مَا', 'مَا'], audioKey: 'word_mama', confusables: ['بَابَا', 'نَامَ', 'دَادَا'] },
        { id: 'dada', word: 'دَادَا', plain: 'دادا', emoji: '👶', unit: 'unit1', unitLabel: 'الوحدة 1: أسرتي', tier: 1, family: 'mad_alif', syllables: ['دَا', 'دَا'], audioKey: 'word_dada', confusables: ['دَار', 'بَابَا', 'مَامَا'] },
        { id: 'dar', word: 'دَار', plain: 'دار', emoji: '🏡', unit: 'unit1', unitLabel: 'الوحدة 1: أسرتي', tier: 1, family: 'mad_alif', syllables: ['دَا', 'رْ'], audioKey: 'word_dar', confusables: ['دُور', 'دَادَا', 'دَارِي'] },
        { id: 'door', word: 'دُور', plain: 'دور', emoji: '🏘️', unit: 'unit1', unitLabel: 'الوحدة 1: أسرتي', tier: 1, family: 'mad_waw', syllables: ['دُو', 'رْ'], audioKey: 'word_door', confusables: ['دَار', 'دُود', 'دَوْر'] },
        { id: 'dood', word: 'دُود', plain: 'دود', emoji: '🐛', unit: 'unit1', unitLabel: 'الوحدة 1: أسرتي', tier: 1, family: 'mad_waw', syllables: ['دُو', 'دْ'], audioKey: 'word_dood', confusables: ['دُور', 'دَار', 'بُوق'] },
        { id: 'dawr', word: 'دَوْر', plain: 'دور', emoji: '🔄', unit: 'unit1', unitLabel: 'الوحدة 1: أسرتي', tier: 2, family: 'sukun', syllables: ['دَوْ', 'رْ'], audioKey: 'word_dawr', confusables: ['دُور', 'دَار', 'وَرْدٌ'] },
        { id: 'dari', word: 'دَارِي', plain: 'داري', emoji: '🏠', unit: 'unit1', unitLabel: 'الوحدة 1: أسرتي', tier: 2, family: 'mad_yaa', syllables: ['دَا', 'رِي'], audioKey: 'word_dari', confusables: ['دَار', 'فَادِي', 'بَابُ'] },
        { id: 'fadi', word: 'فَادِي', plain: 'فادي', emoji: '🧒', unit: 'unit1', unitLabel: 'الوحدة 1: أسرتي', tier: 1, family: 'mad_alif', syllables: ['فَا', 'دِي'], audioKey: 'letter_f_read_fadi', confusables: ['دَارِي', 'مُفِيد', 'فَمُ'] },
        { id: 'mufeed', word: 'مُفِيد', plain: 'مفيد', emoji: '🌟', unit: 'unit1', unitLabel: 'الوحدة 1: أسرتي', tier: 2, family: 'mad_yaa', syllables: ['مُـ', 'فِيـ', 'دْ'], audioKey: 'letter_f_read_mufeed', confusables: ['فَادِي', 'نَبِيل', 'نَدِيم'] },
        { id: 'fam', word: 'فَمُ', plain: 'فم', emoji: '👄', unit: 'unit1', unitLabel: 'الوحدة 1: أسرتي', tier: 1, family: 'short', syllables: ['فَـ', 'مُ'], audioKey: 'letter_f_read_fam', confusables: ['فِي', 'بَابُ', 'دَار'] },
        { id: 'naam', word: 'نَامَ', plain: 'نام', emoji: '😴', unit: 'unit1', unitLabel: 'الوحدة 1: أسرتي', tier: 1, family: 'mad_alif', syllables: ['نَا', 'مَ'], audioKey: 'word_naam', confusables: ['مَامَا', 'رِيم', 'نُور'] },
        { id: 'reem', word: 'رِيم', plain: 'ريم', emoji: '🦌', unit: 'unit1', unitLabel: 'الوحدة 1: أسرتي', tier: 1, family: 'mad_yaa', syllables: ['رِيـ', 'مْ'], audioKey: 'word_reem', confusables: ['رِيف', 'نُور', 'نَامَ'] },

        // الوحدة الثانية: مدرستي (11 كلمة)
        { id: 'noor', word: 'نُور', plain: 'نور', emoji: '💡', unit: 'unit2', unitLabel: 'الوحدة 2: مدرستي', tier: 1, family: 'mad_waw', syllables: ['نُو', 'رْ'], audioKey: 'word_noor', confusables: ['دُور', 'نَامَ', 'بُوق'] },
        { id: 'deena', word: 'دِينَا', plain: 'دينا', emoji: '👧', unit: 'unit2', unitLabel: 'الوحدة 2: مدرستي', tier: 2, family: 'mad_yaa', syllables: ['دِي', 'نَا'], audioKey: 'word_deena', confusables: ['دَارِي', 'فَادِي', 'بَنَات'] },
        { id: 'firas', word: 'فِرَاس', plain: 'فراس', emoji: '👦', unit: 'unit2', unitLabel: 'الوحدة 2: مدرستي', tier: 2, family: 'mad_alif', syllables: ['فِـ', 'رَا', 'سْ'], audioKey: 'word_firas', confusables: ['فَادِي', 'مَنَاف', 'سَارَة'] },
        { id: 'banat', word: 'بَنَات', plain: 'بنات', emoji: '👭', unit: 'unit2', unitLabel: 'الوحدة 2: مدرستي', tier: 2, family: 'mad_alif', syllables: ['بَـ', 'نَا', 'تْ'], audioKey: 'word_banat', confusables: ['بَابُ', 'دِينَا', 'نَبِيل'] },
        { id: 'sarah', word: 'سَارَة', plain: 'سارة', emoji: '👩‍🎨', unit: 'unit2', unitLabel: 'الوحدة 2: مدرستي', tier: 2, family: 'marboota', syllables: ['سَا', 'رَ', 'ة'], audioKey: 'word_sarah', confusables: ['فِرَاس', 'مَكْتَبَة', 'دَار'] },
        { id: 'ward', word: 'وَرْدٌ', plain: 'ورد', emoji: '🌹', unit: 'unit2', unitLabel: 'الوحدة 2: مدرستي', tier: 2, family: 'tanween', syllables: ['وَرْ', 'دٌ'], audioKey: 'word_ward', confusables: ['دَوْر', 'دَار', 'وَزّ'] },
        { id: 'qalam', word: 'قَلَم', plain: 'قلم', emoji: '✏️', unit: 'unit2', unitLabel: 'الوحدة 2: مدرستي', tier: 1, family: 'short', syllables: ['قَـ', 'لَـ', 'مْ'], audioKey: 'word_qalam', confusables: ['عَلَم', 'كِتَاب', 'بَقَر'] },
        { id: 'maktaba', word: 'مَكْتَبَة', plain: 'مكتبة', emoji: '🏫', unit: 'unit2', unitLabel: 'الوحدة 2: مدرستي', tier: 3, family: 'marboota', syllables: ['مَكْـ', 'تَـ', 'بَـ', 'ة'], audioKey: 'word_maktaba', confusables: ['كِتَاب', 'سَارَة', 'خَيْمَة'] },
        { id: 'kitab', word: 'كِتَاب', plain: 'كتاب', emoji: '📖', unit: 'unit2', unitLabel: 'الوحدة 2: مدرستي', tier: 2, family: 'mad_alif', syllables: ['كِـ', 'تَا', 'بْ'], audioKey: 'word_kitab', confusables: ['مَكْتَبَة', 'بِلَاد', 'قَلَم'] },
        { id: 'mazin', word: 'مَازِن', plain: 'مازن', emoji: '🧒', unit: 'unit2', unitLabel: 'الوحدة 2: مدرستي', tier: 2, family: 'mad_alif', syllables: ['مَا', 'زِ', 'نْ'], audioKey: 'word_mazin', confusables: ['مَنَاف', 'نَدِيم', 'مِيزَان'] },
        { id: 'qitar', word: 'قِطَار', plain: 'قطار', emoji: '🚂', unit: 'unit2', unitLabel: 'الوحدة 2: مدرستي', tier: 2, family: 'mad_alif', syllables: ['قِـ', 'طَا', 'رْ'], audioKey: 'word_qitar', confusables: ['طَارِق', 'طَيَّار', 'مَطَر'] },

        // الوحدة الثالثة: ألعابي وحيواناتي (14 كلمة)
        { id: 'batt', word: 'بَطّ', plain: 'بط', emoji: '🦆', unit: 'unit3', unitLabel: 'الوحدة 3: ألعابي', tier: 1, family: 'shadda', syllables: ['بَطْ', 'طْ'], audioKey: 'word_batt', confusables: ['وَزّ', 'بَقَر', 'طُيُور'] },
        { id: 'tuyoor', word: 'طُيُور', plain: 'طيور', emoji: '🐦', unit: 'unit3', unitLabel: 'الوحدة 3: ألعابي', tier: 2, family: 'mad_waw', syllables: ['طُـ', 'يُو', 'رْ'], audioKey: 'word_tuyoor', confusables: ['طَارِق', 'بَطّ', 'دُور'] },
        { id: 'matar', word: 'مَطَر', plain: 'مطر', emoji: '🌧️', unit: 'unit3', unitLabel: 'الوحدة 3: ألعابي', tier: 1, family: 'short', syllables: ['مَـ', 'طَـ', 'رْ'], audioKey: 'word_matar', confusables: ['قِطَار', 'طَيَّار', 'بَقَر'] },
        { id: 'tariq', word: 'طَارِق', plain: 'طارق', emoji: '👦', unit: 'unit3', unitLabel: 'الوحدة 3: ألعابي', tier: 2, family: 'mad_alif', syllables: ['طَا', 'رِ', 'قْ'], audioKey: 'word_tariq', confusables: ['طَيَّار', 'قِطَار', 'طُيُور'] },
        { id: 'reef', word: 'رِيف', plain: 'ريف', emoji: '🌾', unit: 'unit3', unitLabel: 'الوحدة 3: ألعابي', tier: 1, family: 'mad_yaa', syllables: ['رِيـ', 'فْ'], audioKey: 'word_reef', confusables: ['رِيم', 'مَنَاف', 'فِيل'] },
        { id: 'manaf', word: 'مَنَاف', plain: 'مناف', emoji: '🏡', unit: 'unit3', unitLabel: 'الوحدة 3: ألعابي', tier: 2, family: 'mad_alif', syllables: ['مَـ', 'نَا', 'فْ'], audioKey: 'word_manaf', confusables: ['مَازِن', 'رِيف', 'فِرَاس'] },
        { id: 'baqar', word: 'بَقَر', plain: 'بقر', emoji: '🐄', unit: 'unit3', unitLabel: 'الوحدة 3: ألعابي', tier: 1, family: 'short', syllables: ['بَـ', 'قَـ', 'رْ'], audioKey: 'word_baqar', confusables: ['بَطّ', 'قَلَم', 'وَزّ'] },
        { id: 'wazz', word: 'وَزّ', plain: 'وز', emoji: '🦢', unit: 'unit3', unitLabel: 'الوحدة 3: ألعابي', tier: 1, family: 'shadda', syllables: ['وَزْ', 'زْ'], audioKey: 'word_wazz', confusables: ['بَطّ', 'وَزَّان', 'وَرْدٌ'] },
        { id: 'booq', word: 'بُوق', plain: 'بوق', emoji: '🎺', unit: 'unit3', unitLabel: 'الوحدة 3: ألعابي', tier: 1, family: 'mad_waw', syllables: ['بُو', 'قْ'], audioKey: 'word_booq', confusables: ['دُود', 'نُور', 'نَدِيم'] },
        { id: 'nadeem', word: 'نَدِيم', plain: 'نديم', emoji: '🎺', unit: 'unit3', unitLabel: 'الوحدة 3: ألعابي', tier: 2, family: 'mad_yaa', syllables: ['نَـ', 'دِيـ', 'مْ'], audioKey: 'word_nadeem', confusables: ['نَبِيل', 'نَمِير', 'بُوق'] },
        { id: 'nabeel', word: 'نَبِيل', plain: 'نبيل', emoji: '🥛', unit: 'unit3', unitLabel: 'الوحدة 3: ألعابي', tier: 2, family: 'mad_yaa', syllables: ['نَـ', 'بِيـ', 'لْ'], audioKey: 'word_nabeel', confusables: ['نَدِيم', 'سَبِيل', 'بَنَات'] },
        { id: 'alam', word: 'عَلَم', plain: 'علم', emoji: '🇮🇶', unit: 'unit3', unitLabel: 'الوحدة 3: ألعابي', tier: 1, family: 'short', syllables: ['عَـ', 'لَـ', 'مْ'], audioKey: 'word_alam', confusables: ['قَلَم', 'بِلَاد', 'جَمَل'] },
        { id: 'bilad', word: 'بِلَاد', plain: 'بلاد', emoji: '🌍', unit: 'unit3', unitLabel: 'الوحدة 3: ألعابي', tier: 2, family: 'mad_alif', syllables: ['بِـ', 'لَا', 'دْ'], audioKey: 'word_bilad', confusables: ['عَلَم', 'كِتَاب', 'صَلَاح'] },
        { id: 'tayyar', word: 'طَيَّار', plain: 'طيار', emoji: '👨‍✈️', unit: 'unit3', unitLabel: 'الوحدة 3: ألعابي', tier: 3, family: 'shadda', syllables: ['طَيْـ', 'يَا', 'رْ'], audioKey: 'word_tayyar', confusables: ['طَيَّارَة', 'طَارِق', 'قِطَار'] },

        // الوحدة الرابعة: صحتي وبيئتي (11 كلمة)
        { id: 'salah', word: 'صَلَاح', plain: 'صلاح', emoji: '🧑‍🌾', unit: 'unit4', unitLabel: 'الوحدة 4: صحتي وبيئتي', tier: 2, family: 'mad_alif', syllables: ['صَـ', 'لَا', 'حْ'], audioKey: 'word_salah', confusables: ['فَلَّاح', 'حَقْل', 'بِلَاد'] },
        { id: 'fallah', word: 'فَلَّاح', plain: 'فلاح', emoji: '🌾', unit: 'unit4', unitLabel: 'الوحدة 4: صحتي وبيئتي', tier: 3, family: 'shadda', syllables: ['فَلْـ', 'لَا', 'حْ'], audioKey: 'word_fallah', confusables: ['صَلَاح', 'حَقْل', 'مَنَاف'] },
        { id: 'haql', word: 'حَقْل', plain: 'حقل', emoji: '🌱', unit: 'unit4', unitLabel: 'الوحدة 4: صحتي وبيئتي', tier: 2, family: 'sukun', syllables: ['حَقْـ', 'لْ'], audioKey: 'word_haql', confusables: ['حَوْض', 'نَخْل', 'صَلَاح'] },
        { id: 'shurti', word: 'شُرْطِيّ', plain: 'شرطي', emoji: '👮', unit: 'unit4', unitLabel: 'الوحدة 4: صحتي وبيئتي', tier: 3, family: 'shadda', syllables: ['شُرْ', 'طِيْـ', 'يْ'], audioKey: 'word_shurti', confusables: ['مُرُور', 'قِطَار', 'طَارِق'] },
        { id: 'muroor', word: 'مُرُور', plain: 'مرور', emoji: '🚦', unit: 'unit4', unitLabel: 'الوحدة 4: صحتي وبيئتي', tier: 2, family: 'mad_waw', syllables: ['مُـ', 'رُو', 'رْ'], audioKey: 'word_muroor', confusables: ['شُرْطِيّ', 'نُور', 'طُيُور'] },
        { id: 'mizan', word: 'مِيزَان', plain: 'ميزان', emoji: '⚖️', unit: 'unit4', unitLabel: 'الوحدة 4: صحتي وبيئتي', tier: 2, family: 'mad_yaa', syllables: ['مِيـ', 'زَا', 'نْ'], audioKey: 'word_mizan', confusables: ['وَزَّان', 'مَازِن', 'زَوْرَق'] },
        { id: 'qaddouri', word: 'قَدُّورِي', plain: 'قدوري', emoji: '⚖️', unit: 'unit4', unitLabel: 'الوحدة 4: صحتي وبيئتي', tier: 3, family: 'shadda', syllables: ['قَدْ', 'دُو', 'رِي'], audioKey: 'word_qaddouri', confusables: ['وَزَّان', 'مِيزَان', 'نَدِيم'] },
        { id: 'wazzan', word: 'وَزَّان', plain: 'وزان', emoji: '⚖️', unit: 'unit4', unitLabel: 'الوحدة 4: صحتي وبيئتي', tier: 3, family: 'shadda', syllables: ['وَزْ', 'زَا', 'نْ'], audioKey: 'word_wazzan', confusables: ['مِيزَان', 'قَدُّورِي', 'وَزّ'] },
        { id: 'zoraq', word: 'زَوْرَق', plain: 'زورق', emoji: '⛵', unit: 'unit4', unitLabel: 'الوحدة 4: صحتي وبيئتي', tier: 2, family: 'sukun', syllables: ['زَوْ', 'رَ', 'قْ'], audioKey: 'word_zoraq', confusables: ['غَزَال', 'مِيزَان', 'دَوْر'] },
        { id: 'jamal', word: 'جَمَل', plain: 'جمل', emoji: '🐪', unit: 'unit4', unitLabel: 'الوحدة 4: صحتي وبيئتي', tier: 1, family: 'short', syllables: ['جَـ', 'مَـ', 'لْ'], audioKey: 'word_jamal', confusables: ['عَلَم', 'قَلَم', 'جَدِّي'] },
        { id: 'tayyarah', word: 'طَيَّارَة', plain: 'طيارة', emoji: '✈️', unit: 'unit4', unitLabel: 'الوحدة 4: صحتي وبيئتي', tier: 3, family: 'marboota', syllables: ['طَيْـ', 'يَا', 'رَ', 'ة'], audioKey: 'word_tayyarah', confusables: ['طَيَّار', 'مَكْتَبَة', 'سَارَة'] },

        // الوحدة الخامسة: هواياتي (6 كلمات)
        { id: 'hawdh', word: 'حَوْض', plain: 'حوض', emoji: '🏊', unit: 'unit5', unitLabel: 'الوحدة 5: هواياتي', tier: 2, family: 'sukun', syllables: ['حَوْ', 'ضْ'], audioKey: 'word_hawdh', confusables: ['حَقْل', 'خَيْمَة', 'فَلَّاح'] },
        { id: 'khayma', word: 'خَيْمَة', plain: 'خيمة', emoji: '⛺', unit: 'unit5', unitLabel: 'الوحدة 5: هواياتي', tier: 2, family: 'marboota', syllables: ['خَيْـ', 'مَـ', 'ة'], audioKey: 'word_khayma', confusables: ['نَخْل', 'مَكْتَبَة', 'خَلِيل'] },
        { id: 'nakhl', word: 'نَخْل', plain: 'نخل', emoji: '🌴', unit: 'unit5', unitLabel: 'الوحدة 5: هواياتي', tier: 2, family: 'sukun', syllables: ['نَخْـ', 'لْ'], audioKey: 'word_nakhl', confusables: ['حَقْل', 'خَيْمَة', 'خَلِيل'] },
        { id: 'athath', word: 'أَثَاث', plain: 'أثاث', emoji: '🛋️', unit: 'unit5', unitLabel: 'الوحدة 5: هواياتي', tier: 3, family: 'mad_alif', syllables: ['أَ', 'ثَا', 'ثْ'], audioKey: 'word_athath', confusables: ['أُسْتَاذ', 'بَنَات', 'كِتَاب'] },
        { id: 'jaddi', word: 'جَدِّي', plain: 'جدي', emoji: '👴', unit: 'unit5', unitLabel: 'الوحدة 5: هواياتي', tier: 3, family: 'shadda', syllables: ['جَدْ', 'دِي'], audioKey: 'word_jaddi', confusables: ['جَمَل', 'دَارِي', 'فَادِي'] },
        { id: 'khaleelin', word: 'خَلِيل', plain: 'خليل', emoji: '🐑', unit: 'unit5', unitLabel: 'الوحدة 5: هواياتي', tier: 2, family: 'mad_yaa', syllables: ['خَـ', 'لِيـ', 'لْ'], audioKey: 'word_khaleelin', confusables: ['خَيْمَة', 'نَبِيل', 'هِلَال'] },

        // الوحدة السادسة: العالم من حولي (10 كلمات)
        { id: 'ghazal', word: 'غَزَال', plain: 'غزال', emoji: '🦌', unit: 'unit6', unitLabel: 'الوحدة 6: العالم من حولي', tier: 2, family: 'mad_alif', syllables: ['غَـ', 'زَا', 'لْ'], audioKey: 'word_ghazal', confusables: ['غُرَاب', 'زَوْرَق', 'هِلَال'] },
        { id: 'ghurab', word: 'غُرَاب', plain: 'غراب', emoji: '🐦‍⬛', unit: 'unit6', unitLabel: 'الوحدة 6: العالم من حولي', tier: 2, family: 'mad_alif', syllables: ['غُـ', 'رَا', 'بْ'], audioKey: 'word_ghurab', confusables: ['غَزَال', 'هِلَال', 'كِتَاب'] },
        { id: 'hilal', word: 'هِلَال', plain: 'هلال', emoji: '🌙', unit: 'unit6', unitLabel: 'الوحدة 6: العالم من حولي', tier: 2, family: 'mad_alif', syllables: ['هِـ', 'لَا', 'لْ'], audioKey: 'word_hilal', confusables: ['بِلَاد', 'غَزَال', 'خَلِيل'] },
        { id: 'ustadh', word: 'أُسْتَاذ', plain: 'أستاذ', emoji: '👨‍🏫', unit: 'unit6', unitLabel: 'الوحدة 6: العالم من حولي', tier: 3, family: 'mad_alif', syllables: ['أُسْـ', 'تَا', 'ذْ'], audioKey: 'word_ustadh', confusables: ['أَثَاث', 'ذُبَاب', 'نَظِيف'] },
        { id: 'dhubab', word: 'ذُبَاب', plain: 'ذباب', emoji: '🪰', unit: 'unit6', unitLabel: 'الوحدة 6: العالم من حولي', tier: 2, family: 'mad_alif', syllables: ['ذُ', 'بَا', 'بْ'], audioKey: 'word_dhubab', confusables: ['كِتَاب', 'غُرَاب', 'نَظِيف'] },
        { id: 'natheef', word: 'نَظِيف', plain: 'نظيف', emoji: '✨', unit: 'unit6', unitLabel: 'الوحدة 6: العالم من حولي', tier: 3, family: 'mad_yaa', syllables: ['نَـ', 'ظِيـ', 'فْ'], audioKey: 'word_natheef', confusables: ['مَحْفُوظ', 'رِيف', 'مُفِيد'] },
        { id: 'mahfooth', word: 'مَحْفُوظ', plain: 'محفوظ', emoji: '🧒', unit: 'unit6', unitLabel: 'الوحدة 6: العالم من حولي', tier: 3, family: 'mad_waw', syllables: ['مَحْـ', 'فُو', 'ظْ'], audioKey: 'word_mahfooth', confusables: ['مُنْتَظَر', 'نَظِيف', 'مُفِيد'] },
        { id: 'muntadhar', word: 'مُنْتَظَر', plain: 'منتظر', emoji: '👦', unit: 'unit6', unitLabel: 'الوحدة 6: العالم من حولي', tier: 3, family: 'sukun', syllables: ['مُنْـ', 'تَـ', 'ظَـ', 'رْ'], audioKey: 'word_muntadhar', confusables: ['مَحْفُوظ', 'نَظِيف', 'مَطَر'] },
        { id: 'ashams', word: 'الشَّمْسُ', plain: 'الشمس', emoji: '☀️', unit: 'unit6', unitLabel: 'الوحدة 6: العالم من حولي', tier: 3, family: 'lam', syllables: ['اشْـ', 'شَمْـ', 'سُ'], audioKey: 'lam_word_ashams', confusables: ['الْقَمَرُ', 'نَظِيف', 'الشَّجَر'] },
        { id: 'alqamar', word: 'الْقَمَرُ', plain: 'القمر', emoji: '🌙', unit: 'unit6', unitLabel: 'الوحدة 6: العالم من حولي', tier: 3, family: 'lam', syllables: ['الْـ', 'قَـ', 'مَـ', 'رُ'], audioKey: 'lam_word_alqamar', confusables: ['الشَّمْسُ', 'هِلَال', 'قَلَم'] }
    ];

    const WORD_BY_PLAIN = {};
    const WORD_BY_ID = {};
    SIGHT_WORDS_BANK.forEach((item) => {
        WORD_BY_ID[item.id] = item;
        WORD_BY_PLAIN[normalizePlain(item.plain)] = item;
    });

    // ==========================================================================
    // 2. نصوص الطلاقة المنهجية المتدرجة (10 نصوص من كتاب قراءتي)
    // ==========================================================================
    const FLUENCY_PASSAGES = [
        {
            id: 'p_dada',
            title: 'بَابَا وَمَامَا وَدَادَا',
            unit: 'unit1',
            unitLabel: 'الوحدة 1',
            level: 'مبتدئ',
            targetWpm: 20,
            audioKey: 'letter_d_read_all',
            words: ['بَابَا', 'بَابَا', 'دَادَا', 'دَادَا', 'دَارُ', 'دَادَا', 'بَابُ', 'دَارِ', 'بَابَا', 'مَامَا', 'مَامَا']
        },
        {
            id: 'p_fadi',
            title: 'فَادِي وَمُفِيد',
            unit: 'unit1',
            unitLabel: 'الوحدة 1',
            level: 'مبتدئ',
            targetWpm: 22,
            audioKey: 'letter_f_read_all',
            words: ['فَادِي', 'مُفِيدُ', 'فَمُ', 'فَادِي', 'دَارُ', 'فَادِي', 'قَرِيبَةٌ', 'مُفِيدُ', 'يَقْرَأُ', 'فِي', 'الدَّارِ']
        },
        {
            id: 'p_rabab',
            title: 'دَادَا رَبَاب وَنَمِير',
            unit: 'unit2',
            unitLabel: 'الوحدة 2',
            level: 'منطلق',
            targetWpm: 24,
            audioKey: 'story_dada_rabab',
            words: ['دَادَا', 'رَبَابُ', 'نَمِيرٌ', 'قَارِئٌ', 'نَامَ', 'بَدْرِي', 'دَارُ', 'نَمِيرٍ', 'قَرِيبَةٌ']
        },
        {
            id: 'p_qaddouri',
            title: 'مِيزَانُ قَدُّورِي',
            unit: 'unit4',
            unitLabel: 'الوحدة 4',
            level: 'متوسط',
            targetWpm: 26,
            audioKey: 'story_mizan_qaddouri',
            words: ['مِيزَانُ', 'قَدُّورِي', 'قَدُّورِي', 'وَزَّانٌ', 'وَزَنَ', 'زَبِيبَ', 'مَازِنٍ', 'نَادِرٌ', 'بَزَّازٌ']
        },
        {
            id: 'p_reef',
            title: 'رِيفُ مَنَاف',
            unit: 'unit3',
            unitLabel: 'الوحدة 3',
            level: 'منطلق',
            targetWpm: 26,
            audioKey: 'story_reef_manaf',
            words: ['رِيفُ', 'مَنَافٍ', 'فَارُوقٌ', 'يَقُولُ', 'نَزُورُ', 'رِيفَ', 'مَنَافٍ', 'فِي', 'رِيفِ', 'مَنَافٍ', 'بَقَرٌ', 'وَوَزٌّ']
        },
        {
            id: 'p_booq',
            title: 'بُوقُ نَدِيم',
            unit: 'unit3',
            unitLabel: 'الوحدة 3',
            level: 'منطلق',
            targetWpm: 28,
            audioKey: 'letter_q_booq_read_full',
            words: ['بُوقُ', 'نَدِيمٍ', 'بُوقُ', 'نَدِيمٍ', 'قَدِيمٌ', 'نَدِيمٌ', 'يَقُودُ', 'بَقَرَ', 'بَدْرَانَ', 'بَقَرُ', 'بَدْرَانَ', 'قَرِيبٌ']
        },
        {
            id: 'p_school',
            title: 'تِلْمِيذٌ نَشِيطٌ',
            unit: 'unit2',
            unitLabel: 'الوحدة 2',
            level: 'متوسط',
            targetWpm: 30,
            audioKey: 'story_school_pupil',
            words: ['أَنَا', 'تِلْمِيذٌ', 'نَشِيطٌ', 'أَقْرَأُ', 'دُرُوسِي', 'كُلَّ', 'يَوْمٍ', 'وَأَحْفَظُ', 'كِتَابِي']
        },
        {
            id: 'p_waqqas',
            title: 'طَيَّارَةُ وَقَّاصٍ',
            unit: 'unit4',
            unitLabel: 'الوحدة 4',
            level: 'متقدم',
            targetWpm: 32,
            audioKey: 'letter_sad_read_waqqas_full',
            words: ['عَادَ', 'وَقَّاصٌ', 'مِنَ', 'الْمَدْرَسَةِ', 'طَلَبَ', 'الْمِقَصَّ', 'مِنْ', 'أُمِّهِ', 'قَصَّ', 'بِهِ', 'الْوَرَقَ', 'وَصَنَعَ', 'مِنْهُ', 'طَيَّارَةً']
        },
        {
            id: 'p_jaddi',
            title: 'زُرْنَا بَيْتَ جَدِّي',
            unit: 'unit5',
            unitLabel: 'الوحدة 5',
            level: 'متقدم',
            targetWpm: 34,
            audioKey: 'shaddah_read_jaddi_full',
            words: ['زُرْنَا', 'بَيْتَ', 'جَدِّي', 'مَعَ', 'جَدَّتِي', 'قِطَّةٌ', 'وَدُبٌّ', 'أَحْضَرَتْ', 'لَنَا', 'جَدَّتِي', 'تُفَّاحًا', 'وَبِطِّيخًا']
        },
        {
            id: 'p_lam',
            title: 'الشَّمْسُ وَالْقَمَرُ',
            unit: 'unit6',
            unitLabel: 'الوحدة 6',
            level: 'متقدم',
            targetWpm: 35,
            audioKey: 'lam_read_full',
            words: ['تَطْلُعُ', 'الشَّمْسُ', 'فِي', 'الصَّبَاحِ', 'وَيَظْهَرُ', 'الْقَمَرُ', 'فِي', 'اللَّيْلِ', 'وَالنُّجُومُ', 'تُلَمِّعُ', 'فِي', 'السَّمَاءِ']
        }
    ];

    // ==========================================================================
    // 3. أهرام الجمل المتدرجة (8 أهرامات بناء متصاعد للجملة)
    // ==========================================================================
    const FLUENCY_PYRAMIDS = [
        {
            id: 'pyr1',
            title: 'دَارُ بَابَا وَمَامَا',
            unitLabel: 'الوحدة 1',
            rows: [
                ['دَارُ'],
                ['دَارُ', 'بَابَا'],
                ['دَارُ', 'بَابَا', 'قَرِيبَةٌ'],
                ['دَارُ', 'بَابَا', 'وَمَامَا', 'جَمِيلَةٌ']
            ]
        },
        {
            id: 'pyr2',
            title: 'نُورُ وَفِرَاسُ فِي الْمَدْرَسَةِ',
            unitLabel: 'الوحدة 2',
            rows: [
                ['فِرَاسُ'],
                ['فِرَاسُ', 'وَنُورُ'],
                ['فِرَاسُ', 'وَنُورُ', 'فِي', 'مَكْتَبَة'],
                ['فِرَاسُ', 'وَنُورُ', 'يَقْرَآنِ', 'كِتَاب']
            ]
        },
        {
            id: 'pyr3',
            title: 'رِيفُ مَنَافٍ وَالْبَقَرُ',
            unitLabel: 'الوحدة 3',
            rows: [
                ['رِيفُ'],
                ['رِيفُ', 'مَنَاف'],
                ['فِي', 'رِيفِ', 'مَنَاف', 'بَقَر'],
                ['فِي', 'رِيفِ', 'مَنَاف', 'بَقَر', 'وَوَزّ']
            ]
        },
        {
            id: 'pyr4',
            title: 'بُوقُ نَدِيمٍ الْقَدِيمُ',
            unitLabel: 'الوحدة 3',
            rows: [
                ['بُوقُ'],
                ['بُوقُ', 'نَدِيم'],
                ['بُوقُ', 'نَدِيم', 'قَدِيمٌ'],
                ['نَدِيم', 'يَقُودُ', 'بَقَر', 'قَرِيبًا']
            ]
        },
        {
            id: 'pyr5',
            title: 'مِيزَانُ قَدُّورِي الْوَزَّانُ',
            unitLabel: 'الوحدة 4',
            rows: [
                ['مِيزَانُ'],
                ['مِيزَانُ', 'قَدُّورِي'],
                ['قَدُّورِي', 'وَزَّانٌ', 'نَشِيطٌ'],
                ['قَدُّورِي', 'وَزَنَ', 'زَبِيبَ', 'مَازِن']
            ]
        },
        {
            id: 'pyr6',
            title: 'صَلَاحٌ فَلَّاحٌ فِي الْحَقْلِ',
            unitLabel: 'الوحدة 4',
            rows: [
                ['صَلَاحُ'],
                ['صَلَاحُ', 'فَلَّاحُ'],
                ['صَلَاحُ', 'يَزْرَعُ', 'حَقْل'],
                ['صَلَاحُ', 'فَلَّاحُ', 'يَسْقِي', 'نَخْل', 'الْحَقْلِ']
            ]
        },
        {
            id: 'pyr7',
            title: 'بَيْتُ جَدِّي وَالْخَيْمَةُ',
            unitLabel: 'الوحدة 5',
            rows: [
                ['جَدِّي'],
                ['بَيْتُ', 'جَدِّي'],
                ['زُرْنَا', 'بَيْتَ', 'جَدِّي'],
                ['زُرْنَا', 'بَيْتَ', 'جَدِّي', 'وَجَلَسْنَا', 'فِي', 'خَيْمَة']
            ]
        },
        {
            id: 'pyr8',
            title: 'الشَّمْسُ وَالْقَمَرُ وَالْغَزَالُ',
            unitLabel: 'الوحدة 6',
            rows: [
                ['الشَّمْسُ'],
                ['تَطْلُعُ', 'الشَّمْسُ'],
                ['تَطْلُعُ', 'الشَّمْسُ', 'فَوْقَ', 'غَزَال'],
                ['تَطْلُعُ', 'الشَّمْسُ', 'وَيَظْهَرُ', 'الْقَمَرُ', 'وَالْهِلَالُ']
            ]
        }
    ];

    const BADGES_DEF = [
        { id: 'hawk_eye', icon: '⚡', title: 'عَيْنُ الصَّقْرِ', desc: 'التعرف الخاطف على 5 كلمات متتالية بدقة', check: (st) => (st.bestStreak || 0) >= 5 },
        { id: 'rocket_reader', icon: '🚀', title: 'صَارُوخُ الْقِرَاءَةِ', desc: 'تحقيق 25 كلمة/دقيقة فأعلى في السباق أو القياس', check: (st) => (st.bestWpm || 0) >= 25 },
        { id: 'collector_20', icon: '🌟', title: 'حَافِظُ ٢٠ كَلِمَةً', desc: 'إتقان 20 كلمة بصرية في جدار الطلاقة', check: (st) => countMastered(st) >= 20 },
        { id: 'fluency_prince', icon: '🏆', title: 'أَمِيرُ الطَّلَاقَةِ البَصَرِيَّةِ', desc: 'إتمام 5 جلسات وتحقيق 35+ كلمة/دقيقة', check: (st) => (st.sessionsCompleted || 0) >= 5 && (st.bestWpm || 0) >= 35 }
    ];

    // ==========================================================================
    // 4. أدوات مساعدة: التهريب، التطبيع، الصوت، Web Audio SFX، التخزين
    // ==========================================================================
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

    function normalizePlain(str) {
        return String(str || '')
            .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
            .replace(/[أإآ]/g, 'ا')
            .replace(/[^\u0621-\u064A]/g, '')
            .trim();
    }

    function shuffleArr(arr) {
        const out = (arr || []).slice();
        for (let i = out.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            const tmp = out[i];
            out[i] = out[j];
            out[j] = tmp;
        }
        return out;
    }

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

    function playSfx(kind) {
        const ctx = getSfxCtx();
        if (!ctx) return;
        const now = ctx.currentTime;
        const vol = 0.08 * getVolScale();
        try {
            if (kind === 'flash') {
                const osc = ctx.createOscillator();
                const g = ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(660, now);
                osc.frequency.exponentialRampToValueAtTime(880, now + 0.05);
                g.gain.setValueAtTime(vol * 0.65, now);
                g.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
                osc.connect(g); g.connect(ctx.destination);
                osc.start(now); osc.stop(now + 0.07);
            } else if (kind === 'ok') {
                [523.25, 659.25, 783.99].forEach((f, i) => {
                    const osc = ctx.createOscillator();
                    const g = ctx.createGain();
                    const t0 = now + i * 0.055;
                    osc.type = 'triangle';
                    osc.frequency.setValueAtTime(f, t0);
                    g.gain.setValueAtTime(vol, t0);
                    g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.22);
                    osc.connect(g); g.connect(ctx.destination);
                    osc.start(t0); osc.stop(t0 + 0.24);
                });
            } else if (kind === 'err') {
                const osc = ctx.createOscillator();
                const g = ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(220, now);
                osc.frequency.linearRampToValueAtTime(160, now + 0.16);
                g.gain.setValueAtTime(vol * 0.75, now);
                g.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
                osc.connect(g); g.connect(ctx.destination);
                osc.start(now); osc.stop(now + 0.19);
            } else if (kind === 'tick') {
                const osc = ctx.createOscillator();
                const g = ctx.createGain();
                osc.type = 'square';
                osc.frequency.setValueAtTime(920, now);
                g.gain.setValueAtTime(vol * 0.35, now);
                g.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
                osc.connect(g); g.connect(ctx.destination);
                osc.start(now); osc.stop(now + 0.045);
            } else if (kind === 'fanfare') {
                [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
                    const osc = ctx.createOscillator();
                    const g = ctx.createGain();
                    const t0 = now + i * 0.08;
                    osc.type = 'sine';
                    osc.frequency.setValueAtTime(f, t0);
                    g.gain.setValueAtTime(vol, t0);
                    g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.3);
                    osc.connect(g); g.connect(ctx.destination);
                    osc.start(t0); osc.stop(t0 + 0.32);
                });
            }
        } catch (e) {}
    }

    function speakWordItem(item) {
        if (!item) return;
        if (item.audioKey && typeof window.playAudio === 'function') {
            window.playAudio(item.audioKey);
            return;
        }
        speakAnyWord(item.word || item.plain);
    }

    function speakAnyWord(rawWord) {
        const cleanKey = normalizePlain(rawWord);
        const match = WORD_BY_PLAIN[cleanKey];
        if (match && match.audioKey && typeof window.playAudio === 'function') {
            window.playAudio(match.audioKey);
            return;
        }
        if (window.FaseehVoice && typeof window.FaseehVoice.speak === 'function') {
            window.FaseehVoice.speak(rawWord, { rate: 0.9 });
            return;
        }
        try {
            if ('speechSynthesis' in window) {
                window.speechSynthesis.cancel();
                const u = new SpeechSynthesisUtterance(String(rawWord));
                u.lang = 'ar-SA';
                u.rate = 0.88;
                window.speechSynthesis.speak(u);
            }
        } catch (e) {}
    }

    function getActiveProfileInfo() {
        try {
            if (window.StudentProfiles && typeof window.StudentProfiles.getActiveProfile === 'function') {
                const p = window.StudentProfiles.getActiveProfile();
                if (p && p.id) {
                    return { id: String(p.id), name: p.name || 'التلميذ', section: p.section || 'أ' };
                }
            }
        } catch (e) {}
        return { id: 'default', name: 'التلميذ البطل', section: 'أ' };
    }

    function defaultProfileStats() {
        return {
            wordBoxes: {}, // id -> { box: 1|2|3, hits: n, misses: n, bestMs: n }
            wpmHistory: [], // { date, wpm, wcpm, acc, mode, label }
            bestWpm: 0,
            bestStreak: 0,
            sessionsCompleted: 0,
            responseTimes: [],
            starsEarned: 0
        };
    }

    function loadAllStats() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY_STATS);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (parsed && typeof parsed === 'object') return parsed;
            }
        } catch (e) {}
        return {};
    }

    function getStats() {
        const prof = getActiveProfileInfo();
        const all = loadAllStats();
        const st = all[prof.id] || defaultProfileStats();
        if (!st.wordBoxes) st.wordBoxes = {};
        if (!Array.isArray(st.wpmHistory)) st.wpmHistory = [];
        if (!Array.isArray(st.responseTimes)) st.responseTimes = [];
        return st;
    }

    function saveStats(st) {
        try {
            const prof = getActiveProfileInfo();
            const all = loadAllStats();
            all[prof.id] = st;
            localStorage.setItem(STORAGE_KEY_STATS, JSON.stringify(all));
        } catch (e) {}
        updateHeaderStatsPill();
    }

    function countMastered(st) {
        const boxes = (st && st.wordBoxes) || {};
        return Object.keys(boxes).filter((id) => boxes[id] && boxes[id].box >= 3).length;
    }

    function getWordBox(st, wordId) {
        const rec = st && st.wordBoxes && st.wordBoxes[wordId];
        return rec ? (rec.box || 1) : 1;
    }

    function recordWordResult(wordId, isCorrect, ms) {
        const st = getStats();
        const prev = st.wordBoxes[wordId] || { box: 1, hits: 0, misses: 0, bestMs: 0 };
        if (isCorrect) {
            prev.hits = (prev.hits || 0) + 1;
            prev.box = Math.min(3, (prev.box || 1) + 1);
            if (ms && (!prev.bestMs || ms < prev.bestMs)) {
                prev.bestMs = Math.round(ms);
            }
            if (ms && ms > 0 && ms < 15000) {
                st.responseTimes.push(Math.round(ms));
                if (st.responseTimes.length > 50) st.responseTimes.shift();
            }
        } else {
            prev.misses = (prev.misses || 0) + 1;
            prev.box = 1;
        }
        st.wordBoxes[wordId] = prev;
        saveStats(st);
        return st;
    }

    function recordWpmSession(wpm, wcpm, acc, mode, label) {
        const st = getStats();
        const cleanWcpm = Math.max(0, Math.round(wcpm || 0));
        const cleanWpm = Math.max(0, Math.round(wpm || cleanWcpm));
        st.sessionsCompleted = (st.sessionsCompleted || 0) + 1;
        if (cleanWcpm > (st.bestWpm || 0)) {
            st.bestWpm = cleanWcpm;
        }
        st.wpmHistory.push({
            date: new Date().toLocaleDateString('ar-IQ'),
            wpm: cleanWpm,
            wcpm: cleanWcpm,
            acc: Math.round(acc || 0),
            mode: mode || 'sprint',
            label: label || ''
        });
        if (st.wpmHistory.length > 20) st.wpmHistory.shift();
        saveStats(st);
        return st;
    }

    function awardStars(count) {
        const n = Math.max(1, Math.round(count || 1));
        const st = getStats();
        st.starsEarned = (st.starsEarned || 0) + n;
        saveStats(st);
        try {
            if (typeof window.awardGamificationStars === 'function') {
                window.awardGamificationStars(n, 'sight_fluency');
            }
        } catch (e) {}
    }

    function loadSettings() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY_SETTINGS);
            if (raw) return JSON.parse(raw);
        } catch (e) {}
        return { unit: 'all', tier: 'all', speedMs: 1200, diacritics: true, srsOnly: false };
    }

    function saveSettings(cfg) {
        try {
            localStorage.setItem(STORAGE_KEY_SETTINGS, JSON.stringify(cfg));
        } catch (e) {}
    }

    function updateHeaderStatsPill() {
        const pill = document.getElementById('sfHeaderBadgeStats');
        if (!pill) return;
        const st = getStats();
        const mastered = countMastered(st);
        pill.innerHTML = `<span>⭐ متقن: <b>${mastered}/${SIGHT_WORDS_BANK.length}</b></span><span>•</span><span>🚀 أعلى سرعة: <b>${st.bestWpm || 0}</b> ك/د</span>`;
    }

    // ==========================================================================
    // 5. الحالة الداخلية وإدارة المؤقتات
    // ==========================================================================
    const runtime = {
        activeTab: 'flash',
        timers: [],
        intervals: [],
        flash: {
            running: false,
            phase: 'idle', // idle | showing | choosing | done
            queue: [],
            idx: 0,
            correct: 0,
            streak: 0,
            times: [],
            shownAt: 0,
            currentWord: null,
            options: [],
            feedback: null
        },
        sprint: {
            mode: 'student', // student | teacher
            durationSec: 60,
            unit: 'all',
            running: false,
            finished: false,
            remaining: 60,
            hits: 0,
            misses: 0,
            target: null,
            grid: [],
            teacherIdx: 0,
            teacherDeck: [],
            locked: false,
            lastWcpm: 0
        },
        pacer: {
            passageIdx: 0,
            wpm: 25,
            windowSize: 1,
            playing: false,
            cursor: -1,
            measuring: false,
            measureStart: 0,
            flaggedIndices: new Set(),
            lastResult: null
        },
        pyramid: {
            idx: 0,
            revealedRows: 1,
            colorSyllables: true,
            autoPlaying: false,
            completedCurrent: false
        },
        mastery: {
            unitFilter: 'all'
        }
    };

    function addTimeout(fn, ms) {
        const id = setTimeout(fn, ms);
        runtime.timers.push(id);
        return id;
    }

    function addInterval(fn, ms) {
        const id = setInterval(fn, ms);
        runtime.intervals.push(id);
        return id;
    }

    function stopAllTimersAndAudio() {
        runtime.timers.forEach((id) => clearTimeout(id));
        runtime.timers = [];
        runtime.intervals.forEach((id) => clearInterval(id));
        runtime.intervals = [];
        runtime.flash.running = false;
        runtime.sprint.running = false;
        runtime.pacer.playing = false;
        runtime.pyramid.autoPlaying = false;
        if (typeof window.stopCurrentAudio === 'function') {
            try { window.stopCurrentAudio(); } catch (e) {}
        }
    }

    function getPane(tabId) {
        return document.getElementById(`paneFluency_${tabId}`);
    }

    function getFilteredWords(unit, tier, srsOnly) {
        const st = getStats();
        let list = SIGHT_WORDS_BANK.filter((item) => {
            if (unit && unit !== 'all' && item.unit !== unit) return false;
            if (tier && tier !== 'all' && String(item.tier) !== String(tier)) return false;
            if (srsOnly && getWordBox(st, item.id) >= 3) return false;
            return true;
        });
        if (list.length === 0 && srsOnly) {
            list = SIGHT_WORDS_BANK.filter((item) => (!unit || unit === 'all' || item.unit === unit));
        }
        return list;
    }

    function displayWordForm(item, withDiacritics) {
        return withDiacritics ? item.word : item.plain;
    }

    function fluencyGradeLabel(wcpm) {
        if (wcpm >= 35) return { icon: '🏆', label: 'نجم الطلاقة البصرية (ممتاز جداً)', color: '#15803d', cls: 'sf-grade-excellent' };
        if (wcpm >= 25) return { icon: '🚀', label: 'قارئ طليق ومنطلق', color: '#0369a1', cls: 'sf-grade-fast' };
        if (wcpm >= 15) return { icon: '⭐', label: 'منطلق واثق الخطى', color: '#b45309', cls: 'sf-grade-growing' };
        return { icon: '🌱', label: 'مبتدئ يتطور بثبات', color: '#64748b', cls: 'sf-grade-starter' };
    }

    // ==========================================================================
    // 6. التبويب 1: استوديو الوميض البصري (Tachistoscope Flash Studio)
    // ==========================================================================
    function buildFlashOptions(target) {
        const used = new Set([target.id]);
        const opts = [target];
        (target.confusables || []).forEach((cw) => {
            if (opts.length >= 4) return;
            const found = SIGHT_WORDS_BANK.find((w) => w.word === cw || normalizePlain(w.plain) === normalizePlain(cw));
            if (found && !used.has(found.id)) {
                used.add(found.id);
                opts.push(found);
            }
        });
        const pool = shuffleArr(SIGHT_WORDS_BANK);
        for (let i = 0; i < pool.length && opts.length < 4; i++) {
            if (!used.has(pool[i].id)) {
                used.add(pool[i].id);
                opts.push(pool[i]);
            }
        }
        return shuffleArr(opts);
    }

    function startFlashRound() {
        stopAllTimersAndAudio();
        const cfg = loadSettings();
        const pool = getFilteredWords(cfg.unit, cfg.tier, cfg.srsOnly);
        if (!pool.length) return;
        const deck = [];
        const shuffled = shuffleArr(pool);
        while (deck.length < Math.min(10, Math.max(pool.length, 6))) {
            deck.push(shuffled[deck.length % shuffled.length]);
        }
        runtime.flash = {
            running: true,
            phase: 'showing',
            queue: deck.slice(0, 10),
            idx: 0,
            correct: 0,
            streak: 0,
            times: [],
            shownAt: 0,
            currentWord: null,
            options: [],
            feedback: null
        };
        showCurrentFlashWord();
    }

    function showCurrentFlashWord() {
        runtime.timers.forEach((id) => clearTimeout(id));
        runtime.timers = [];
        const fl = runtime.flash;
        if (fl.idx >= fl.queue.length) {
            finishFlashRound();
            return;
        }
        const cfg = loadSettings();
        fl.phase = 'showing';
        fl.currentWord = fl.queue[fl.idx];
        fl.options = buildFlashOptions(fl.currentWord);
        fl.feedback = null;
        renderFlashTab();
        playSfx('flash');

        const pane = getPane('flash');
        const fill = pane ? pane.querySelector('[data-sf="flashTimerFill"]') : null;
        if (fill) {
            fill.style.transition = 'none';
            fill.style.width = '100%';
            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    fill.style.transition = `width ${cfg.speedMs}ms linear`;
                    fill.style.width = '0%';
                });
            });
        }

        addTimeout(() => {
            if (!runtime.flash.running || runtime.activeTab !== 'flash') return;
            runtime.flash.phase = 'choosing';
            runtime.flash.shownAt = performance.now();
            renderFlashTab();
        }, cfg.speedMs);
    }

    function handleFlashChoice(chosenId) {
        const fl = runtime.flash;
        if (!fl.running || fl.phase !== 'choosing' || !fl.currentWord) return;
        const elapsed = Math.max(120, Math.round(performance.now() - fl.shownAt));
        const isCorrect = chosenId === fl.currentWord.id;
        fl.phase = 'answered';

        const st = recordWordResult(fl.currentWord.id, isCorrect, isCorrect ? elapsed : 0);
        if (isCorrect) {
            fl.correct += 1;
            fl.streak += 1;
            fl.times.push(elapsed);
            if (fl.streak > (st.bestStreak || 0)) {
                st.bestStreak = fl.streak;
                saveStats(st);
            }
            playSfx('ok');
        } else {
            fl.streak = 0;
            playSfx('err');
        }

        speakWordItem(fl.currentWord);
        fl.feedback = { isCorrect, chosenId, elapsed };
        renderFlashTab();

        addTimeout(() => {
            if (!runtime.flash.running || runtime.activeTab !== 'flash') return;
            fl.idx += 1;
            showCurrentFlashWord();
        }, isCorrect ? 1200 : 1650);
    }

    function finishFlashRound() {
        const fl = runtime.flash;
        fl.running = false;
        fl.phase = 'done';
        const st = getStats();
        st.sessionsCompleted = (st.sessionsCompleted || 0) + 1;
        saveStats(st);
        const stars = fl.correct >= 8 ? 3 : (fl.correct >= 5 ? 2 : 1);
        awardStars(stars);
        playSfx('fanfare');
        renderFlashTab();
    }

    function renderFlashTab() {
        const pane = getPane('flash');
        if (!pane) return;
        const cfg = loadSettings();
        const fl = runtime.flash;
        const st = getStats();
        const avgMs = fl.times.length ? Math.round(fl.times.reduce((a, b) => a + b, 0) / fl.times.length) : 0;

        const controlsHtml = `
            <div class="sf-controls-card">
                <div class="sf-control-group">
                    <span class="sf-control-label">📚 الوحدة:</span>
                    <select class="sf-select" data-sf="flashUnitSelect">
                        <option value="all" ${cfg.unit === 'all' ? 'selected' : ''}>جميع الوحدات (66 كلمة)</option>
                        <option value="unit1" ${cfg.unit === 'unit1' ? 'selected' : ''}>الوحدة 1: أسرتي</option>
                        <option value="unit2" ${cfg.unit === 'unit2' ? 'selected' : ''}>الوحدة 2: مدرستي</option>
                        <option value="unit3" ${cfg.unit === 'unit3' ? 'selected' : ''}>الوحدة 3: ألعابي</option>
                        <option value="unit4" ${cfg.unit === 'unit4' ? 'selected' : ''}>الوحدة 4: صحتي</option>
                        <option value="unit5" ${cfg.unit === 'unit5' ? 'selected' : ''}>الوحدة 5: هواياتي</option>
                        <option value="unit6" ${cfg.unit === 'unit6' ? 'selected' : ''}>الوحدة 6: العالم من حولي</option>
                    </select>
                    <select class="sf-select" data-sf="flashTierSelect">
                        <option value="all" ${cfg.tier === 'all' ? 'selected' : ''}>كل المستويات</option>
                        <option value="1" ${String(cfg.tier) === '1' ? 'selected' : ''}>المستوى 1 (أساسي)</option>
                        <option value="2" ${String(cfg.tier) === '2' ? 'selected' : ''}>المستوى 2 (متوسط)</option>
                        <option value="3" ${String(cfg.tier) === '3' ? 'selected' : ''}>المستوى 3 (متقدم)</option>
                    </select>
                </div>
                <div class="sf-control-group">
                    <span class="sf-control-label">⚡ سرعة الوميض:</span>
                    <div class="sf-pill-group">
                        ${[
                            { ms: 600, lbl: 'خاطف 0.6ث' },
                            { ms: 1200, lbl: 'سريع 1.2ث' },
                            { ms: 2000, lbl: 'متوسط 2ث' },
                            { ms: 3500, lbl: 'هادئ 3.5ث' }
                        ].map((sp) => `
                            <button type="button" class="sf-pill-btn ${Number(cfg.speedMs) === sp.ms ? 'active' : ''}" data-sf="flashSpeedBtn" data-ms="${sp.ms}">${sp.lbl}</button>
                        `).join('')}
                    </div>
                </div>
                <div class="sf-control-group">
                    <button type="button" class="sf-pill-btn ${cfg.diacritics ? 'active' : ''}" data-sf="flashDiacriticsBtn">${cfg.diacritics ? '🔤 بالتشكيل' : '🔤 بدون تشكيل'}</button>
                    <button type="button" class="sf-pill-btn ${cfg.srsOnly ? 'active' : ''}" data-sf="flashSrsBtn">${cfg.srsOnly ? '🔁 للمراجعة فقط' : '🌟 كل الكلمات'}</button>
                </div>
            </div>
        `;

        let stageHtml = '';
        if (fl.phase === 'idle') {
            const avail = getFilteredWords(cfg.unit, cfg.tier, cfg.srsOnly).length;
            stageHtml = `
                <div class="sf-flash-stage">
                    <div style="font-size: 3rem;">⚡👀</div>
                    <div style="font-size: 1.25rem; font-weight: 900;">تدريب الوميض البصري الخاطف</div>
                    <div style="font-size: 0.92rem; opacity: 0.85; max-width: 540px; line-height: 1.7;">
                        تظهر الكلمة للحظات ثم تختفي، ليختار التلميذ الكلمة الصحيحة من الذاكرة البصرية الفورية دون تهجئة بطيئة!
                        <br>الكلمات الجاهزة حالياً: <b>${avail} كلمة</b>
                    </div>
                    ${avail === 0 ? `
                        <div class="sf-feedback-banner err">لا توجد كلمات مطابقة لهذا المستوى في هذه الوحدة.</div>
                        <button type="button" class="sf-btn-secondary" data-sf="flashResetTierBtn">🔄 عرض كل مستويات هذه الوحدة</button>
                    ` : ''}
                    <button type="button" class="sf-btn-primary" data-sf="startFlashBtn" ${avail === 0 ? 'disabled' : ''}>🚀 ابدأ جولة الوميض (10 كلمات)</button>
                </div>
            `;
        } else if (fl.phase === 'showing' && fl.currentWord) {
            const boxNum = getWordBox(st, fl.currentWord.id);
            stageHtml = `
                <div class="sf-session-hud">
                    <span class="sf-hud-item">📍 الكلمة: <b>${fl.idx + 1} / ${fl.queue.length}</b></span>
                    <span class="sf-hud-item">🔥 السلسلة: <b>${fl.streak}</b></span>
                    <span class="sf-hud-item">📦 صندوق الإتقان: <b>${boxNum} / 3</b></span>
                </div>
                <div class="sf-flash-stage">
                    <div class="sf-flash-timer-track"><div class="sf-flash-timer-fill" data-sf="flashTimerFill"></div></div>
                    <div class="sf-flash-word-box">
                        <div class="sf-flash-emoji">${fl.currentWord.emoji}</div>
                        <div class="sf-flash-word">${escHtml(displayWordForm(fl.currentWord, cfg.diacritics))}</div>
                    </div>
                    <div style="font-size: 0.88rem; font-weight: 800; opacity: 0.78;">ركّز بعينيك على شكل الكلمة كاملة...</div>
                </div>
            `;
        } else if ((fl.phase === 'choosing' || fl.phase === 'answered') && fl.currentWord) {
            const fb = fl.feedback;
            stageHtml = `
                <div class="sf-session-hud">
                    <span class="sf-hud-item">📍 الكلمة: <b>${fl.idx + 1} / ${fl.queue.length}</b></span>
                    <span class="sf-hud-item">✅ الصحيحة: <b>${fl.correct}</b></span>
                    <span class="sf-hud-item">🔥 السلسلة: <b>${fl.streak}</b></span>
                    <span class="sf-hud-item">⏱️ المعدل: <b>${avgMs ? avgMs + ' م.ث' : '—'}</b></span>
                </div>
                <div class="sf-flash-stage">
                    <div class="sf-flash-mask">${fl.currentWord.emoji} ما الكلمة التي ومضت للتو؟</div>
                    <div style="display:flex; gap:8px; flex-wrap:wrap; justify-content:center;">
                        <button type="button" class="sf-btn-secondary" data-sf="reFlashBtn">🔁 أعد الوميض</button>
                        <button type="button" class="sf-btn-secondary" data-sf="speakFlashTargetBtn">🔊 استمع للمساعدة</button>
                    </div>
                    <div class="sf-options-grid">
                        ${fl.options.map((opt) => {
                            let cls = 'sf-option-card';
                            if (fb) {
                                if (opt.id === fl.currentWord.id) cls += ' is-correct';
                                else if (opt.id === fb.chosenId && !fb.isCorrect) cls += ' is-wrong';
                            }
                            return `<button type="button" class="${cls}" data-sf="flashOptBtn" data-id="${escHtml(opt.id)}" ${fb ? 'disabled' : ''}>${escHtml(displayWordForm(opt, cfg.diacritics))}</button>`;
                        }).join('')}
                    </div>
                    ${fb ? `
                        <div class="sf-feedback-banner ${fb.isCorrect ? 'ok' : 'err'}">
                            ${fb.isCorrect ? `🌟 أحسنت! التقطت الكلمة خلال ${fb.elapsed} مللي ثانية!` : `💡 الكلمة الصحيحة هي: (${escHtml(fl.currentWord.word)})`}
                        </div>
                    ` : ''}
                </div>
            `;
        } else if (fl.phase === 'done') {
            const acc = Math.round((fl.correct / Math.max(1, fl.queue.length)) * 100);
            const stars = fl.correct >= 8 ? 3 : (fl.correct >= 5 ? 2 : 1);
            stageHtml = `
                <div class="sf-flash-stage">
                    <div style="font-size: 3.2rem;">🎉⭐</div>
                    <div style="font-size: 1.35rem; font-weight: 900;">أنهيت جولة الوميض البصري بنجاح!</div>
                    <div class="sf-kpi-grid" style="width:100%; max-width:580px; margin:8px 0;">
                        <div class="sf-kpi-box"><div class="sf-kpi-val">${fl.correct}/${fl.queue.length}</div><div class="sf-kpi-lbl">الإجابات الصحيحة</div></div>
                        <div class="sf-kpi-box"><div class="sf-kpi-val">${acc}%</div><div class="sf-kpi-lbl">دقة الالتقاط</div></div>
                        <div class="sf-kpi-box"><div class="sf-kpi-val">${avgMs || 0}</div><div class="sf-kpi-lbl">متوسط الاستجابة (م.ث)</div></div>
                        <div class="sf-kpi-box"><div class="sf-kpi-val">+${stars} ⭐</div><div class="sf-kpi-lbl">النجوم المكتسبة</div></div>
                    </div>
                    <div style="display:flex; gap:10px; flex-wrap:wrap; justify-content:center;">
                        <button type="button" class="sf-btn-primary" data-sf="startFlashBtn">🔄 جولة جديدة</button>
                        <button type="button" class="sf-btn-secondary" data-sf="goMasteryBtn">🏆 عرض جدار الإتقان</button>
                    </div>
                </div>
            `;
        }

        pane.innerHTML = controlsHtml + stageHtml;

        const uSel = pane.querySelector('[data-sf="flashUnitSelect"]');
        if (uSel) uSel.onchange = () => { cfg.unit = uSel.value; saveSettings(cfg); if (!fl.running) renderFlashTab(); };
        const tSel = pane.querySelector('[data-sf="flashTierSelect"]');
        if (tSel) tSel.onchange = () => { cfg.tier = tSel.value; saveSettings(cfg); if (!fl.running) renderFlashTab(); };

        pane.querySelectorAll('[data-sf="flashSpeedBtn"]').forEach((btn) => {
            btn.onclick = () => {
                cfg.speedMs = Number(btn.getAttribute('data-ms')) || 1200;
                saveSettings(cfg);
                if (!fl.running) renderFlashTab();
            };
        });

        const dBtn = pane.querySelector('[data-sf="flashDiacriticsBtn"]');
        if (dBtn) dBtn.onclick = () => {
            cfg.diacritics = !cfg.diacritics;
            saveSettings(cfg);
            if (fl.running && fl.phase === 'showing') showCurrentFlashWord();
            else renderFlashTab();
        };

        const sBtn = pane.querySelector('[data-sf="flashSrsBtn"]');
        if (sBtn) sBtn.onclick = () => { cfg.srsOnly = !cfg.srsOnly; saveSettings(cfg); if (!fl.running) renderFlashTab(); };

        const resetTierBtn = pane.querySelector('[data-sf="flashResetTierBtn"]');
        if (resetTierBtn) resetTierBtn.onclick = () => {
            cfg.tier = 'all';
            saveSettings(cfg);
            renderFlashTab();
        };

        const startBtn = pane.querySelector('[data-sf="startFlashBtn"]');
        if (startBtn) startBtn.onclick = startFlashRound;

        const reBtn = pane.querySelector('[data-sf="reFlashBtn"]');
        if (reBtn) reBtn.onclick = () => {
            if (!fl.running || !fl.currentWord) return;
            showCurrentFlashWord();
        };

        const spBtn = pane.querySelector('[data-sf="speakFlashTargetBtn"]');
        if (spBtn) spBtn.onclick = () => speakWordItem(fl.currentWord);

        pane.querySelectorAll('[data-sf="flashOptBtn"]').forEach((btn) => {
            btn.onclick = () => handleFlashChoice(btn.getAttribute('data-id'));
        });

        const mBtn = pane.querySelector('[data-sf="goMasteryBtn"]');
        if (mBtn) mBtn.onclick = () => switchTab('mastery');
    }

    // ==========================================================================
    // 7. التبويب 2: سباق الدقيقة (RAN 60s Sprint)
    // ==========================================================================
    function buildSprintRound() {
        const sp = runtime.sprint;
        const pool = getFilteredWords(sp.unit, 'all', false);
        const picked = shuffleArr(pool).slice(0, Math.min(6, pool.length));
        sp.grid = picked;
        sp.target = picked[Math.floor(Math.random() * picked.length)];
        sp.locked = false;
        if (sp.mode === 'student' && sp.target) {
            speakWordItem(sp.target);
        }
    }

    function startSprintSession() {
        stopAllTimersAndAudio();
        const sp = runtime.sprint;
        sp.running = true;
        sp.finished = false;
        sp.lastWcpm = 0;
        sp.remaining = sp.durationSec;
        sp.hits = 0;
        sp.misses = 0;
        sp.teacherIdx = 0;
        sp.teacherDeck = shuffleArr(getFilteredWords(sp.unit, 'all', false));
        if (sp.mode === 'student') {
            buildSprintRound();
        } else {
            sp.target = sp.teacherDeck[0] || SIGHT_WORDS_BANK[0];
        }
        renderSprintTab();

        addInterval(() => {
            if (!runtime.sprint.running || runtime.activeTab !== 'sprint') return;
            runtime.sprint.remaining -= 1;
            if (runtime.sprint.remaining <= 5 && runtime.sprint.remaining > 0) {
                playSfx('tick');
            }
            if (runtime.sprint.remaining <= 0) {
                finishSprintSession();
            } else {
                const pane = getPane('sprint');
                const timerEl = pane ? pane.querySelector('[data-sf="sprintTimerVal"]') : null;
                if (timerEl) timerEl.textContent = `${runtime.sprint.remaining}ث`;
            }
        }, 1000);
    }

    function handleSprintStudentPick(wordId, btnEl) {
        const sp = runtime.sprint;
        if (!sp.running || sp.locked || !sp.target) return;
        if (wordId === sp.target.id) {
            sp.locked = true;
            sp.hits += 1;
            recordWordResult(sp.target.id, true, 900);
            playSfx('ok');
            if (btnEl) btnEl.classList.add('is-correct');
            addTimeout(() => {
                if (!runtime.sprint.running || runtime.activeTab !== 'sprint') return;
                buildSprintRound();
                renderSprintTab();
            }, 340);
        } else {
            sp.misses += 1;
            recordWordResult(sp.target.id, false, 0);
            playSfx('err');
            if (btnEl) {
                btnEl.classList.add('is-wrong');
                addTimeout(() => btnEl.classList.remove('is-wrong'), 350);
            }
            const pane = getPane('sprint');
            const missEl = pane ? pane.querySelector('[data-sf="sprintMissVal"]') : null;
            if (missEl) missEl.textContent = String(sp.misses);
        }
    }

    function handleSprintTeacherMark(ok) {
        const sp = runtime.sprint;
        if (!sp.running || !sp.target) return;
        if (ok) {
            sp.hits += 1;
            recordWordResult(sp.target.id, true, 1000);
            playSfx('ok');
        } else {
            sp.misses += 1;
            recordWordResult(sp.target.id, false, 0);
            playSfx('err');
        }
        sp.teacherIdx = (sp.teacherIdx + 1) % sp.teacherDeck.length;
        if (sp.teacherIdx === 0) sp.teacherDeck = shuffleArr(sp.teacherDeck);
        sp.target = sp.teacherDeck[sp.teacherIdx];
        renderSprintTab();
    }

    function finishSprintSession() {
        const sp = runtime.sprint;
        const usedSec = Math.max(1, sp.durationSec - Math.max(0, sp.remaining));
        stopAllTimersAndAudio();
        sp.running = false;
        sp.finished = true;
        const wcpm = Math.round((sp.hits / usedSec) * 60);
        sp.lastWcpm = wcpm;
        const total = sp.hits + sp.misses;
        const acc = total ? Math.round((sp.hits / total) * 100) : 0;
        recordWpmSession(wcpm, wcpm, acc, 'sprint', sp.mode === 'teacher' ? 'قراءة جهرية' : 'سباق بصري');
        awardStars(wcpm >= 25 ? 3 : (sp.hits >= 6 ? 2 : 1));
        playSfx('fanfare');
        renderSprintTab();
    }

    function renderSprintTab() {
        const pane = getPane('sprint');
        if (!pane) return;
        const sp = runtime.sprint;
        const st = getStats();
        const total = sp.hits + sp.misses;
        const acc = total ? Math.round((sp.hits / total) * 100) : 100;
        const liveWcpm = sp.running
            ? Math.round((sp.hits / Math.max(1, sp.durationSec - sp.remaining)) * 60)
            : (sp.finished ? (sp.lastWcpm || 0) : Math.round((sp.hits / Math.max(1, sp.durationSec)) * 60));

        const controlsHtml = `
            <div class="sf-controls-card">
                <div class="sf-control-group">
                    <span class="sf-control-label">🎯 النمط:</span>
                    <div class="sf-pill-group">
                        <button type="button" class="sf-pill-btn ${sp.mode === 'student' ? 'active' : ''}" data-sf="sprintModeStudent">👦 التلميذ (اسمع واضغط)</button>
                        <button type="button" class="sf-pill-btn ${sp.mode === 'teacher' ? 'active' : ''}" data-sf="sprintModeTeacher">🧑‍🏫 المعلم (قراءة جهرية WCPM)</button>
                    </div>
                </div>
                <div class="sf-control-group">
                    <span class="sf-control-label">⏱️ المدة:</span>
                    <div class="sf-pill-group">
                        <button type="button" class="sf-pill-btn ${sp.durationSec === 30 ? 'active' : ''}" data-sf="sprintDurBtn" data-sec="30">30 ثانية</button>
                        <button type="button" class="sf-pill-btn ${sp.durationSec === 60 ? 'active' : ''}" data-sf="sprintDurBtn" data-sec="60">60 ثانية</button>
                    </div>
                    <select class="sf-select" data-sf="sprintUnitSelect">
                        <option value="all" ${sp.unit === 'all' ? 'selected' : ''}>كل الوحدات</option>
                        <option value="unit1" ${sp.unit === 'unit1' ? 'selected' : ''}>الوحدة 1</option>
                        <option value="unit2" ${sp.unit === 'unit2' ? 'selected' : ''}>الوحدة 2</option>
                        <option value="unit3" ${sp.unit === 'unit3' ? 'selected' : ''}>الوحدة 3</option>
                        <option value="unit4" ${sp.unit === 'unit4' ? 'selected' : ''}>الوحدة 4</option>
                        <option value="unit5" ${sp.unit === 'unit5' ? 'selected' : ''}>الوحدة 5</option>
                        <option value="unit6" ${sp.unit === 'unit6' ? 'selected' : ''}>الوحدة 6</option>
                    </select>
                </div>
            </div>
        `;

        const hudHtml = `
            <div class="sf-sprint-hud">
                <div class="sf-sprint-stat"><div class="sf-sprint-stat-val" data-sf="sprintTimerVal">${sp.running ? sp.remaining : sp.durationSec}ث</div><div class="sf-sprint-stat-lbl">الوقت المتبقي</div></div>
                <div class="sf-sprint-stat"><div class="sf-sprint-stat-val">${sp.hits}</div><div class="sf-sprint-stat-lbl">كلمات صحيحة</div></div>
                <div class="sf-sprint-stat"><div class="sf-sprint-stat-val" data-sf="sprintMissVal">${sp.misses}</div><div class="sf-sprint-stat-lbl">محاولات خاطئة</div></div>
                <div class="sf-sprint-stat"><div class="sf-sprint-stat-val">${st.bestWpm || 0}</div><div class="sf-sprint-stat-lbl">أعلى رقم قياسي (ك/د)</div></div>
            </div>
        `;

        let bodyHtml = '';
        if (!sp.running && !sp.finished) {
            bodyHtml = `
                <div class="sf-flash-stage">
                    <div style="font-size: 3rem;">⏱️🚀</div>
                    <div style="font-size: 1.25rem; font-weight: 900;">سباق التسمية السريعة والطلاقة (${sp.durationSec} ثانية)</div>
                    <div style="font-size: 0.92rem; opacity: 0.85; max-width: 560px; line-height: 1.7;">
                        ${sp.mode === 'student'
                            ? 'ينطق فصيح الكلمة فتلتقطها بأقصى سرعة من بين 6 بطاقات متجددة لبناء الطلاقة البصرية الفورية!'
                            : 'يعرض السباق كلمة تلو الأخرى بخط عملاق ليقرأها التلميذ جهراً، ويحسب المعلم سرعة القراءة الصحيحة في الدقيقة (WCPM).'}
                    </div>
                    <button type="button" class="sf-btn-primary" data-sf="sprintStartBtn">🏁 ابدأ السباق الآن</button>
                </div>
            `;
        } else if (sp.running) {
            if (sp.mode === 'student') {
                bodyHtml = `
                    <div class="sf-flash-stage">
                        <div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap; justify-content:center;">
                            <span style="font-size: 1.05rem; font-weight: 900;">🔊 اضغط على الكلمة التي سمعتها بسرعة!</span>
                            <button type="button" class="sf-btn-secondary" data-sf="sprintRepeatAudio">🔊 أعد النطق</button>
                            <button type="button" class="sf-btn-secondary" data-sf="sprintEndEarly">⏹️ إنهاء</button>
                        </div>
                        <div class="sf-ran-grid">
                            ${sp.grid.map((g) => `
                                <button type="button" class="sf-ran-tile" data-sf="sprintGridBtn" data-id="${escHtml(g.id)}">
                                    <span style="font-size: 1.4rem;">${g.emoji}</span>
                                    <span>${escHtml(g.word)}</span>
                                </button>
                            `).join('')}
                        </div>
                    </div>
                `;
            } else {
                const w = sp.target || SIGHT_WORDS_BANK[0];
                bodyHtml = `
                    <div class="sf-flash-stage">
                        <div class="sf-teacher-word-giant">${escHtml(w.word)}</div>
                        <div style="display:flex; gap:12px; flex-wrap:wrap; justify-content:center; margin-top: 8px;">
                            <button type="button" class="sf-btn-success" data-sf="sprintTeacherOk">✅ قرأها بطلاقة</button>
                            <button type="button" class="sf-btn-warn" data-sf="sprintTeacherRetry">🔁 يحتاج ترديد</button>
                            <button type="button" class="sf-btn-secondary" data-sf="sprintRepeatAudio">🔊 انطقها للتلميذ</button>
                            <button type="button" class="sf-btn-secondary" data-sf="sprintEndEarly">⏹️ إنهاء</button>
                        </div>
                    </div>
                `;
            }
        } else {
            const grade = fluencyGradeLabel(liveWcpm);
            bodyHtml = `
                <div class="sf-flash-stage">
                    <div style="font-size: 3rem;">${grade.icon}</div>
                    <div style="font-size: 1.35rem; font-weight: 900;">نتيجة سباق الطلاقة</div>
                    <div class="sf-grade-label ${grade.cls || ''}">${grade.label}</div>
                    <div class="sf-kpi-grid" style="width:100%; max-width:580px; margin:8px 0;">
                        <div class="sf-kpi-box"><div class="sf-kpi-val">${liveWcpm}</div><div class="sf-kpi-lbl">كلمة صحيحة/دقيقة (WCPM)</div></div>
                        <div class="sf-kpi-box"><div class="sf-kpi-val">${sp.hits}</div><div class="sf-kpi-lbl">الكلمات الملتقطة</div></div>
                        <div class="sf-kpi-box"><div class="sf-kpi-val">${acc}%</div><div class="sf-kpi-lbl">دقة القراءة</div></div>
                        <div class="sf-kpi-box"><div class="sf-kpi-val">${st.bestWpm || liveWcpm}</div><div class="sf-kpi-lbl">أعلى رقم شخصي</div></div>
                    </div>
                    <button type="button" class="sf-btn-primary" data-sf="sprintStartBtn">🔄 سباق جديد</button>
                </div>
            `;
        }

        pane.innerHTML = controlsHtml + hudHtml + bodyHtml;

        const mStu = pane.querySelector('[data-sf="sprintModeStudent"]');
        if (mStu) mStu.onclick = () => { stopAllTimersAndAudio(); sp.mode = 'student'; sp.finished = false; renderSprintTab(); };
        const mTea = pane.querySelector('[data-sf="sprintModeTeacher"]');
        if (mTea) mTea.onclick = () => { stopAllTimersAndAudio(); sp.mode = 'teacher'; sp.finished = false; renderSprintTab(); };

        pane.querySelectorAll('[data-sf="sprintDurBtn"]').forEach((b) => {
            b.onclick = () => {
                if (sp.running) return;
                sp.durationSec = Number(b.getAttribute('data-sec')) || 60;
                sp.remaining = sp.durationSec;
                renderSprintTab();
            };
        });

        const uSel = pane.querySelector('[data-sf="sprintUnitSelect"]');
        if (uSel) uSel.onchange = () => { sp.unit = uSel.value; };

        const startBtn = pane.querySelector('[data-sf="sprintStartBtn"]');
        if (startBtn) startBtn.onclick = startSprintSession;

        const repBtn = pane.querySelector('[data-sf="sprintRepeatAudio"]');
        if (repBtn) repBtn.onclick = () => speakWordItem(sp.target);

        const endBtn = pane.querySelector('[data-sf="sprintEndEarly"]');
        if (endBtn) endBtn.onclick = finishSprintSession;

        pane.querySelectorAll('[data-sf="sprintGridBtn"]').forEach((btn) => {
            btn.onclick = () => handleSprintStudentPick(btn.getAttribute('data-id'), btn);
        });

        const tOk = pane.querySelector('[data-sf="sprintTeacherOk"]');
        if (tOk) tOk.onclick = () => handleSprintTeacherMark(true);
        const tRe = pane.querySelector('[data-sf="sprintTeacherRetry"]');
        if (tRe) tRe.onclick = () => handleSprintTeacherMark(false);
    }

    // ==========================================================================
    // 8. التبويب 3: مقياس الطلاقة والمسار الضوئي (Guided Pacer & Oral WPM)
    // ==========================================================================
    function togglePacerPlay() {
        const pc = runtime.pacer;
        if (pc.playing) {
            pc.playing = false;
            runtime.intervals.forEach((id) => clearInterval(id));
            runtime.intervals = [];
            renderPacerTab();
            return;
        }
        const passage = FLUENCY_PASSAGES[pc.passageIdx] || FLUENCY_PASSAGES[0];
        pc.playing = true;
        if (pc.cursor < 0 || pc.cursor >= passage.words.length - 1) {
            pc.cursor = 0;
        }
        renderPacerTab();
        const stepMs = Math.max(450, Math.round((60000 / Math.max(12, pc.wpm)) * pc.windowSize));
        addInterval(() => {
            if (!runtime.pacer.playing || runtime.activeTab !== 'pacer') return;
            runtime.pacer.cursor += runtime.pacer.windowSize;
            if (runtime.pacer.cursor >= passage.words.length) {
                runtime.pacer.playing = false;
                runtime.pacer.cursor = -1;
                runtime.intervals.forEach((id) => clearInterval(id));
                runtime.intervals = [];
                playSfx('ok');
            }
            renderPacerTab();
        }, stepMs);
    }

    function toggleOralMeasure() {
        const pc = runtime.pacer;
        const passage = FLUENCY_PASSAGES[pc.passageIdx] || FLUENCY_PASSAGES[0];
        if (!pc.measuring) {
            pc.playing = false;
            runtime.intervals.forEach((id) => clearInterval(id));
            runtime.intervals = [];
            pc.cursor = -1;
            pc.measuring = true;
            pc.measureStart = performance.now();
            pc.flaggedIndices = new Set();
            pc.lastResult = null;
            renderPacerTab();
            return;
        }
        const elapsedSec = Math.max(1, (performance.now() - pc.measureStart) / 1000);
        const totalWords = passage.words.length;
        const errCount = pc.flaggedIndices.size;
        const correctWords = Math.max(0, totalWords - errCount);
        const wpm = Math.round((totalWords / elapsedSec) * 60);
        const wcpm = Math.round((correctWords / elapsedSec) * 60);
        const acc = Math.round((correctWords / Math.max(1, totalWords)) * 100);
        const flaggedWords = Array.from(pc.flaggedIndices).map((idx) => passage.words[idx]).filter(Boolean);

        pc.measuring = false;
        pc.lastResult = {
            elapsedSec: elapsedSec.toFixed(1),
            totalWords,
            correctWords,
            errCount,
            wpm,
            wcpm,
            acc,
            flaggedWords
        };
        recordWpmSession(wpm, wcpm, acc, 'pacer', passage.title);
        awardStars(acc >= 85 ? 3 : 2);
        playSfx('fanfare');
        renderPacerTab();
    }

    function renderPacerTab() {
        const pane = getPane('pacer');
        if (!pane) return;
        const pc = runtime.pacer;
        const passage = FLUENCY_PASSAGES[pc.passageIdx] || FLUENCY_PASSAGES[0];
        const res = pc.lastResult;

        pane.innerHTML = `
            <div class="sf-controls-card">
                <div class="sf-control-group">
                    <span class="sf-control-label">📖 النص المنهجي:</span>
                    <select class="sf-select" data-sf="pacerPassageSelect">
                        ${FLUENCY_PASSAGES.map((p, i) => `
                            <option value="${i}" ${i === pc.passageIdx ? 'selected' : ''}>${escHtml(p.unitLabel)}: ${escHtml(p.title)} (${escHtml(p.level)})</option>
                        `).join('')}
                    </select>
                </div>
                <div class="sf-control-group">
                    <span class="sf-control-label">🎚️ سرعة المؤشر: <b>${pc.wpm} ك/د</b></span>
                    <input type="range" min="15" max="55" step="5" value="${pc.wpm}" data-sf="pacerWpmRange" style="cursor:pointer;">
                    <div class="sf-pill-group">
                        <button type="button" class="sf-pill-btn ${pc.windowSize === 1 ? 'active' : ''}" data-sf="pacerWinBtn" data-win="1">كلمة</button>
                        <button type="button" class="sf-pill-btn ${pc.windowSize === 2 ? 'active' : ''}" data-sf="pacerWinBtn" data-win="2">كلمتان</button>
                    </div>
                </div>
            </div>

            <div class="sf-session-hud">
                <span class="sf-hud-item">🎯 الهدف التربوي: <b>${passage.targetWpm} كلمة/دقيقة</b></span>
                <span class="sf-hud-item">📝 عدد الكلمات: <b>${passage.words.length}</b></span>
                <span class="sf-hud-item">${pc.measuring ? '🔴 وضع قياس المعلم: اضغط على الكلمة المتعثر فيها لتعليمها' : '💡 اضغط على أي كلمة لسماع نطقها'}</span>
            </div>

            <div class="sf-passage-box">
                ${passage.words.map((wText, idx) => {
                    const isPaced = pc.playing && idx >= pc.cursor && idx < pc.cursor + pc.windowSize;
                    const isDim = pc.playing && !isPaced;
                    const isFlagged = pc.flaggedIndices.has(idx);
                    const cls = [
                        'sf-passage-word',
                        isPaced ? 'sf-paced-active' : '',
                        isDim ? 'sf-paced-dim' : '',
                        isFlagged ? 'sf-flagged-error' : ''
                    ].filter(Boolean).join(' ');
                    return `<span class="${cls}" data-sf="pacerWord" data-idx="${idx}">${escHtml(wText)}</span>`;
                }).join('')}
            </div>

            <div style="display:flex; gap:10px; flex-wrap:wrap; justify-content:center;">
                <button type="button" class="sf-btn-primary" data-sf="pacerPlayBtn">
                    ${pc.playing ? '⏸️ إيقاف المسار الضوئي' : '▶️ تشغيل المسار الضوئي'}
                </button>
                <button type="button" class="sf-btn-secondary" data-sf="pacerModelAudioBtn">🔊 استمع للنموذج الفصيح</button>
                <button type="button" class="${pc.measuring ? 'sf-btn-success' : 'sf-btn-warn'}" data-sf="pacerMeasureBtn">
                    ${pc.measuring ? '🏁 أنهى القراءة (احسب الطلاقة)' : '⏱️ ابدأ قياس طلاقة التلميذ'}
                </button>
            </div>

            ${res ? `
                <div class="sf-meter-result-card">
                    <div style="font-weight: 900; font-size: 1.05rem; margin-bottom: 10px;">
                        ${fluencyGradeLabel(res.wcpm).icon} نتيجة قياس القراءة الجهرية — ${escHtml(fluencyGradeLabel(res.wcpm).label)}
                    </div>
                    <div class="sf-kpi-grid" style="margin-bottom: ${res.flaggedWords.length ? '10px' : '0'};">
                        <div class="sf-kpi-box"><div class="sf-kpi-val">${res.wcpm}</div><div class="sf-kpi-lbl">كلمة صحيحة/دقيقة (WCPM)</div></div>
                        <div class="sf-kpi-box"><div class="sf-kpi-val">${res.wpm}</div><div class="sf-kpi-lbl">إجمالي السرعة (WPM)</div></div>
                        <div class="sf-kpi-box"><div class="sf-kpi-val">${res.acc}%</div><div class="sf-kpi-lbl">نسبة الدقة</div></div>
                        <div class="sf-kpi-box"><div class="sf-kpi-val">${res.elapsedSec}ث</div><div class="sf-kpi-lbl">زمن القراءة</div></div>
                    </div>
                    ${res.flaggedWords.length ? `
                        <div style="font-size: 0.88rem; font-weight: 800; display:flex; flex-wrap:wrap; gap:8px; align-items:center;">
                            <span>📌 كلمات للتدريب والمراجعة:</span>
                            ${res.flaggedWords.map((fw) => `<button type="button" class="sf-pill-btn" data-sf="speakFlaggedWord" data-word="${escHtml(fw)}">🔊 ${escHtml(fw)}</button>`).join('')}
                        </div>
                    ` : `<div style="font-size:0.9rem; font-weight:800;">✨ قراءة خالية من الأخطاء! أداء رائع!</div>`}
                </div>
            ` : ''}
        `;

        const pSel = pane.querySelector('[data-sf="pacerPassageSelect"]');
        if (pSel) pSel.onchange = () => {
            stopAllTimersAndAudio();
            pc.passageIdx = Number(pSel.value) || 0;
            pc.cursor = -1;
            pc.measuring = false;
            pc.flaggedIndices = new Set();
            pc.lastResult = null;
            renderPacerTab();
        };

        const range = pane.querySelector('[data-sf="pacerWpmRange"]');
        if (range) range.oninput = () => {
            pc.wpm = Number(range.value) || 25;
            if (pc.playing) {
                togglePacerPlay();
                togglePacerPlay();
            } else {
                renderPacerTab();
            }
        };

        pane.querySelectorAll('[data-sf="pacerWinBtn"]').forEach((b) => {
            b.onclick = () => {
                pc.windowSize = Number(b.getAttribute('data-win')) || 1;
                if (pc.playing) {
                    togglePacerPlay();
                    togglePacerPlay();
                } else {
                    renderPacerTab();
                }
            };
        });

        pane.querySelectorAll('[data-sf="pacerWord"]').forEach((el) => {
            el.onclick = () => {
                const idx = Number(el.getAttribute('data-idx'));
                if (pc.measuring) {
                    if (pc.flaggedIndices.has(idx)) pc.flaggedIndices.delete(idx);
                    else pc.flaggedIndices.add(idx);
                    renderPacerTab();
                } else {
                    speakAnyWord(passage.words[idx]);
                }
            };
        });

        const playBtn = pane.querySelector('[data-sf="pacerPlayBtn"]');
        if (playBtn) playBtn.onclick = togglePacerPlay;

        const modBtn = pane.querySelector('[data-sf="pacerModelAudioBtn"]');
        if (modBtn) modBtn.onclick = () => {
            if (passage.audioKey && typeof window.playAudio === 'function') {
                window.playAudio(passage.audioKey);
            }
        };

        const measBtn = pane.querySelector('[data-sf="pacerMeasureBtn"]');
        if (measBtn) measBtn.onclick = toggleOralMeasure;

        pane.querySelectorAll('[data-sf="speakFlaggedWord"]').forEach((b) => {
            b.onclick = () => speakAnyWord(b.getAttribute('data-word'));
        });
    }

    // ==========================================================================
    // 9. التبويب 4: هرم الجمل المتدرج (Fluency Phrase Pyramid)
    // ==========================================================================
    function renderWordWithOptionalSyllables(wordText, colorOn) {
        if (!colorOn) return escHtml(wordText);
        const found = WORD_BY_PLAIN[normalizePlain(wordText)];
        if (found && Array.isArray(found.syllables) && found.syllables.length > 1) {
            return found.syllables.map((sy, idx) => `<span class="sf-syl-${idx % 4}">${escHtml(sy)}</span>`).join('');
        }
        return escHtml(wordText);
    }

    function togglePyramidAuto() {
        const py = runtime.pyramid;
        const item = FLUENCY_PYRAMIDS[py.idx] || FLUENCY_PYRAMIDS[0];
        if (py.autoPlaying) {
            py.autoPlaying = false;
            runtime.intervals.forEach((id) => clearInterval(id));
            runtime.intervals = [];
            renderPyramidTab();
            return;
        }
        py.autoPlaying = true;
        py.revealedRows = 1;
        renderPyramidTab();
        addInterval(() => {
            if (!runtime.pyramid.autoPlaying || runtime.activeTab !== 'pyramid') return;
            if (runtime.pyramid.revealedRows < item.rows.length) {
                runtime.pyramid.revealedRows += 1;
                playSfx('flash');
                renderPyramidTab();
            } else {
                runtime.pyramid.autoPlaying = false;
                runtime.intervals.forEach((id) => clearInterval(id));
                runtime.intervals = [];
                renderPyramidTab();
            }
        }, 1600);
    }

    function renderPyramidTab() {
        const pane = getPane('pyramid');
        if (!pane) return;
        const py = runtime.pyramid;
        const item = FLUENCY_PYRAMIDS[py.idx] || FLUENCY_PYRAMIDS[0];

        pane.innerHTML = `
            <div class="sf-controls-card">
                <div class="sf-control-group">
                    <span class="sf-control-label">🔺 اختر الهرم القرائي:</span>
                    <select class="sf-select" data-sf="pyrSelect">
                        ${FLUENCY_PYRAMIDS.map((p, i) => `
                            <option value="${i}" ${i === py.idx ? 'selected' : ''}>${escHtml(p.unitLabel)} — ${escHtml(p.title)}</option>
                        `).join('')}
                    </select>
                </div>
                <div class="sf-control-group">
                    <button type="button" class="sf-pill-btn ${py.colorSyllables ? 'active' : ''}" data-sf="pyrSyllablesBtn">🎨 تلوين المقاطع</button>
                    <button type="button" class="sf-pill-btn ${py.autoPlaying ? 'active' : ''}" data-sf="pyrAutoBtn">${py.autoPlaying ? '⏸️ إيقاف التدرج' : '▶️ تدرج تلقائي'}</button>
                </div>
            </div>

            <div class="sf-pyramid-stage">
                <div style="font-size: 0.9rem; font-weight: 800; opacity: 0.8;">اقرأ سطراً بعد سطر لتوسيع مدى البصر وبناء الجملة بطلاقة (اضغط على أي كلمة لسماعها)</div>
                ${item.rows.map((rowWords, rIdx) => {
                    const visible = rIdx < py.revealedRows;
                    const isLatest = rIdx === py.revealedRows - 1;
                    const cls = `sf-pyramid-row ${visible ? (isLatest ? 'sf-row-active' : '') : 'sf-row-hidden'}`;
                    return `
                        <div class="${cls}">
                            ${rowWords.map((w) => `<button type="button" class="sf-pyramid-word" data-sf="pyrWordBtn" data-word="${escHtml(w)}">${renderWordWithOptionalSyllables(w, py.colorSyllables)}</button>`).join('')}
                        </div>
                    `;
                }).join('')}

                <div style="display:flex; gap:10px; flex-wrap:wrap; justify-content:center; margin-top: 8px;">
                    ${py.revealedRows < item.rows.length
                        ? `<button type="button" class="sf-btn-primary" data-sf="pyrNextRowBtn">⬇️ اكشف السطر التالي (${py.revealedRows}/${item.rows.length})</button>`
                        : `<button type="button" class="sf-btn-success" data-sf="pyrCompleteBtn" ${py.completedCurrent ? 'disabled' : ''}>${py.completedCurrent ? '🌟 تم تسجيل الإتقان (+2 ⭐)' : '✅ أتقنت قراءة الهرم (+2 ⭐)'}</button>`}
                    <button type="button" class="sf-btn-secondary" data-sf="pyrResetBtn">🔄 إعادة من القمة</button>
                </div>
            </div>
        `;

        const sel = pane.querySelector('[data-sf="pyrSelect"]');
        if (sel) sel.onchange = () => {
            stopAllTimersAndAudio();
            py.idx = Number(sel.value) || 0;
            py.revealedRows = 1;
            py.completedCurrent = false;
            renderPyramidTab();
        };

        const sylBtn = pane.querySelector('[data-sf="pyrSyllablesBtn"]');
        if (sylBtn) sylBtn.onclick = () => { py.colorSyllables = !py.colorSyllables; renderPyramidTab(); };

        const autoBtn = pane.querySelector('[data-sf="pyrAutoBtn"]');
        if (autoBtn) autoBtn.onclick = togglePyramidAuto;

        const nextBtn = pane.querySelector('[data-sf="pyrNextRowBtn"]');
        if (nextBtn) nextBtn.onclick = () => {
            if (py.revealedRows < item.rows.length) py.revealedRows += 1;
            playSfx('flash');
            renderPyramidTab();
        };

        const compBtn = pane.querySelector('[data-sf="pyrCompleteBtn"]');
        if (compBtn) compBtn.onclick = () => {
            if (py.completedCurrent) return;
            py.completedCurrent = true;
            const st = getStats();
            st.sessionsCompleted = (st.sessionsCompleted || 0) + 1;
            saveStats(st);
            awardStars(2);
            playSfx('fanfare');
            if (typeof window.mascotSpeak === 'function') {
                window.mascotSpeak(`ممتاز! قرأت هرم «${item.title}» بطلاقة وبصر ثاقب!`, 'faseeh_encourage_super');
            }
            renderPyramidTab();
        };

        const resetBtn = pane.querySelector('[data-sf="pyrResetBtn"]');
        if (resetBtn) resetBtn.onclick = () => {
            stopAllTimersAndAudio();
            py.revealedRows = 1;
            py.completedCurrent = false;
            renderPyramidTab();
        };

        pane.querySelectorAll('[data-sf="pyrWordBtn"]').forEach((b) => {
            b.onclick = () => speakAnyWord(b.getAttribute('data-word'));
        });
    }

    // ==========================================================================
    // 10. التبويب 5: جدار الإتقان والأوسمة وتقارير A4 للطباعة
    // ==========================================================================
    function buildWpmChartSvg(history) {
        const items = (history || []).slice(-10);
        if (!items.length) {
            return `<div style="text-align:center; padding:18px; opacity:0.75; font-weight:700;">لا توجد جلسات مسجلة بعد — ابدأ سباق الدقيقة أو مقياس الطلاقة ليظهر تطور سرعتك هنا 📈</div>`;
        }
        const maxVal = Math.max(40, ...items.map((x) => x.wcpm || x.wpm || 0));
        const w = 640;
        const h = 150;
        const barW = Math.min(44, Math.floor((w - 60) / items.length) - 10);
        const bars = items.map((item, idx) => {
            const val = item.wcpm || item.wpm || 0;
            const barH = Math.max(10, Math.round((val / maxVal) * 95));
            const x = 35 + idx * ((w - 50) / items.length);
            const y = 115 - barH;
            return `
                <g>
                    <rect x="${x.toFixed(1)}" y="${y}" width="${barW}" height="${barH}" rx="6" fill="#f59e0b" />
                    <text x="${(x + barW / 2).toFixed(1)}" y="${y - 5}" text-anchor="middle" font-size="11" font-weight="800" fill="currentColor">${val}</text>
                    <text x="${(x + barW / 2).toFixed(1)}" y="135" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor">#${idx + 1}</text>
                </g>
            `;
        }).join('');
        return `<svg viewBox="0 0 ${w} ${h}" style="width:100%; height:150px; display:block;" role="img" aria-label="تطور سرعة القراءة">${bars}</svg>`;
    }

    function openPrintWindow(title, bodyHtml) {
        const win = window.open('', '_blank', 'width=920,height=700');
        if (!win) {
            alert('يرجى السماح بفتح النوافذ المنبثقة لطباعة التقرير A4.');
            return;
        }
        win.document.write(`<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<title>${escHtml(title)}</title>
<style>
  @page { size: A4; margin: 14mm; }
  body { font-family: 'Tajawal', 'Segoe UI', Tahoma, Arial, sans-serif; color: #0f172a; margin: 0; padding: 12px; direction: rtl; }
  .a4-header { display: flex; justify-content: space-between; align-items: center; border-bottom: 3px solid #ea580c; padding-bottom: 10px; margin-bottom: 14px; }
  .a4-kpis { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-bottom: 14px; }
  .a4-kpi { border: 1.5px solid #cbd5e1; border-radius: 10px; padding: 8px; text-align: center; }
  .a4-kpi strong { display: block; font-size: 1.35rem; color: #c2410c; }
  .a4-words-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-top: 8px; }
  .a4-card { border: 2px dashed #475569; border-radius: 12px; padding: 14px 8px; text-align: center; page-break-inside: avoid; }
  .a4-card-word { font-size: 1.7rem; font-weight: 900; margin-top: 4px; }
  .a4-chip { display: inline-block; border: 1px solid #cbd5e1; border-radius: 8px; padding: 4px 10px; margin: 3px; font-weight: 800; }
  .a4-footer { margin-top: 18px; border-top: 1.5px solid #cbd5e1; padding-top: 8px; display: flex; justify-content: space-between; font-size: 0.82rem; color: #475569; }
</style>
</head>
<body>
${bodyHtml}
<script>window.onload = function () { setTimeout(function () { window.print(); }, 250); };<\/script>
</body>
</html>`);
        win.document.close();
    }

    function printFluencyReportA4() {
        const prof = getActiveProfileInfo();
        const st = getStats();
        const masteredWords = SIGHT_WORDS_BANK.filter((w) => getWordBox(st, w.id) >= 3);
        const reviewWords = SIGHT_WORDS_BANK.filter((w) => {
            const rec = st.wordBoxes && st.wordBoxes[w.id];
            return rec && rec.box < 3;
        });
        const avgMs = st.responseTimes && st.responseTimes.length
            ? Math.round(st.responseTimes.reduce((a, b) => a + b, 0) / st.responseTimes.length)
            : 0;
        const grade = fluencyGradeLabel(st.bestWpm || 0);

        openPrintWindow(`تقرير الطلاقة البصرية - ${prof.name}`, `
            <div class="a4-header">
                <div>
                    <div style="font-size:1.35rem; font-weight:900;">📖 تقرير القراءة السريعة والطلاقة البصرية</div>
                    <div style="font-size:0.9rem; color:#475569;">منصة قراءتي التفاعلية الذكية — الصف الأول الابتدائي</div>
                </div>
                <div style="text-align:left; font-size:0.88rem;">
                    <div><b>التلميذ:</b> ${escHtml(prof.name)} (الشعبة ${escHtml(prof.section)})</div>
                    <div><b>التاريخ:</b> ${new Date().toLocaleDateString('ar-IQ')}</div>
                </div>
            </div>
            <div class="a4-kpis">
                <div class="a4-kpi"><strong>${masteredWords.length} / ${SIGHT_WORDS_BANK.length}</strong><span>الكلمات المتقنة بصرياً</span></div>
                <div class="a4-kpi"><strong>${st.bestWpm || 0} ك/د</strong><span>أعلى سرعة (WCPM)</span></div>
                <div class="a4-kpi"><strong>${avgMs || 0} م.ث</strong><span>متوسط سرعة الالتقاط</span></div>
                <div class="a4-kpi"><strong>${st.sessionsCompleted || 0}</strong><span>عدد الجلسات</span></div>
            </div>
            <p style="font-weight:800; font-size:1rem;">التصنيف الحالي: ${grade.icon} ${escHtml(grade.label)}</p>
            <h3>🌟 الكلمات المتقنة بصرياً (${masteredWords.length}):</h3>
            <div>${masteredWords.length ? masteredWords.map((w) => `<span class="a4-chip">${escHtml(w.word)}</span>`).join('') : '<span>لم تُتقن كلمات بعد.</span>'}</div>
            <h3 style="margin-top:14px;">🔁 كلمات تحتاج للمراجعة والتكرار (${reviewWords.length}):</h3>
            <div>${reviewWords.length ? reviewWords.map((w) => `<span class="a4-chip">${escHtml(w.word)}</span>`).join('') : '<span>لا توجد كلمات متعثرة حالياً.</span>'}</div>
            <div class="a4-footer">
                <span>إعداد وتطوير: المهندس أسامة خليل هاشم</span>
                <span>توقيع المعلم / ولي الأمر: __________________</span>
            </div>
        `);
    }

    function printSightFlashcardsA4() {
        const unit = runtime.mastery.unitFilter || 'all';
        const list = getFilteredWords(unit, 'all', false);
        openPrintWindow('بطاقات الكلمات البصرية للقص A4', `
            <div class="a4-header">
                <div>
                    <div style="font-size:1.3rem; font-weight:900;">✂️ بطاقات الكلمات البصرية الجاهزة للقص والتدريب</div>
                    <div style="font-size:0.88rem; color:#475569;">قصّ البطاقات على الخط المتقطع واستخدمها للمراجعة المنزلية والصفية</div>
                </div>
                <div style="font-size:0.88rem;"><b>عدد البطاقات:</b> ${list.length}</div>
            </div>
            <div class="a4-words-grid">
                ${list.map((item) => `
                    <div class="a4-card">
                        <div style="font-size:1.45rem;">${item.emoji}</div>
                        <div class="a4-card-word">${escHtml(item.word)}</div>
                        <div style="font-size:0.72rem; color:#64748b; margin-top:4px;">${escHtml(item.unitLabel)}</div>
                    </div>
                `).join('')}
            </div>
            <div class="a4-footer">
                <span>منصة قراءتي التفاعلية الذكية • إعداد المهندس أسامة خليل هاشم</span>
                <span>الأول الابتدائي</span>
            </div>
        `);
    }

    function renderMasteryTab() {
        const pane = getPane('mastery');
        if (!pane) return;
        const st = getStats();
        const mastered = countMastered(st);
        const avgMs = st.responseTimes && st.responseTimes.length
            ? Math.round(st.responseTimes.reduce((a, b) => a + b, 0) / st.responseTimes.length)
            : 0;
        const filter = runtime.mastery.unitFilter || 'all';
        const words = getFilteredWords(filter, 'all', false);

        pane.innerHTML = `
            <div class="sf-kpi-grid">
                <div class="sf-kpi-box"><div class="sf-kpi-val">${mastered} / ${SIGHT_WORDS_BANK.length}</div><div class="sf-kpi-lbl">كلمات متقنة بصرياً</div></div>
                <div class="sf-kpi-box"><div class="sf-kpi-val">${st.bestWpm || 0}</div><div class="sf-kpi-lbl">أعلى سرعة (WCPM)</div></div>
                <div class="sf-kpi-box"><div class="sf-kpi-val">${avgMs || 0} م.ث</div><div class="sf-kpi-lbl">متوسط زمن الاستجابة</div></div>
                <div class="sf-kpi-box"><div class="sf-kpi-val">${st.sessionsCompleted || 0}</div><div class="sf-kpi-lbl">الجلسات المكتملة</div></div>
            </div>

            <div class="sf-badges-grid">
                ${BADGES_DEF.map((b) => {
                    const unlocked = b.check(st);
                    return `
                        <div class="sf-badge-card ${unlocked ? 'unlocked' : ''}">
                            <span style="font-size: 1.85rem;">${b.icon}</span>
                            <div>
                                <div style="font-weight: 900; font-size: 0.9rem;">${escHtml(b.title)} ${unlocked ? '✅' : '🔒'}</div>
                                <div style="font-size: 0.76rem; opacity: 0.85;">${escHtml(b.desc)}</div>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>

            <div class="sf-chart-box">
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:8px;">
                    <strong style="font-size: 0.95rem;">📈 تطور سرعة القراءة الجهرية (كلمة صحيحة/دقيقة WCPM)</strong>
                    <div style="display:flex; gap:8px; flex-wrap:wrap;">
                        <button type="button" class="sf-btn-secondary" data-sf="printReportA4Btn">📄 طباعة تقرير الطلاقة A4</button>
                        <button type="button" class="sf-btn-secondary" data-sf="printCardsA4Btn">✂️ طباعة بطاقات للقص A4</button>
                    </div>
                </div>
                ${buildWpmChartSvg(st.wpmHistory)}
            </div>

            <div class="sf-controls-card">
                <div class="sf-control-group">
                    <strong style="font-size: 0.95rem;">🧱 جدار الكلمات البصرية (${words.length} كلمة — اضغط على أي كلمة لسماعها):</strong>
                </div>
                <div class="sf-control-group">
                    <select class="sf-select" data-sf="masteryUnitSelect">
                        <option value="all" ${filter === 'all' ? 'selected' : ''}>جميع الوحدات</option>
                        <option value="unit1" ${filter === 'unit1' ? 'selected' : ''}>الوحدة 1</option>
                        <option value="unit2" ${filter === 'unit2' ? 'selected' : ''}>الوحدة 2</option>
                        <option value="unit3" ${filter === 'unit3' ? 'selected' : ''}>الوحدة 3</option>
                        <option value="unit4" ${filter === 'unit4' ? 'selected' : ''}>الوحدة 4</option>
                        <option value="unit5" ${filter === 'unit5' ? 'selected' : ''}>الوحدة 5</option>
                        <option value="unit6" ${filter === 'unit6' ? 'selected' : ''}>الوحدة 6</option>
                    </select>
                </div>
            </div>

            <div class="sf-wall-grid">
                ${words.map((wItem) => {
                    const box = getWordBox(st, wItem.id);
                    const boxLbl = box >= 3 ? '⭐ متقنة' : (box === 2 ? '⏳ يتدرب' : '🆕 جديدة');
                    return `
                        <button type="button" class="sf-wall-word box-${box}" data-sf="wallWordBtn" data-id="${escHtml(wItem.id)}">
                            <span style="font-size: 1.2rem;">${wItem.emoji}</span>
                            <span class="sf-wall-word-text">${escHtml(wItem.word)}</span>
                            <span class="sf-wall-word-meta">${boxLbl}</span>
                        </button>
                    `;
                }).join('')}
            </div>
        `;

        const uSel = pane.querySelector('[data-sf="masteryUnitSelect"]');
        if (uSel) uSel.onchange = () => { runtime.mastery.unitFilter = uSel.value; renderMasteryTab(); };

        const repBtn = pane.querySelector('[data-sf="printReportA4Btn"]');
        if (repBtn) repBtn.onclick = printFluencyReportA4;

        const cardBtn = pane.querySelector('[data-sf="printCardsA4Btn"]');
        if (cardBtn) cardBtn.onclick = printSightFlashcardsA4;

        pane.querySelectorAll('[data-sf="wallWordBtn"]').forEach((b) => {
            b.onclick = () => {
                const wObj = WORD_BY_ID[b.getAttribute('data-id')];
                speakWordItem(wObj);
            };
        });
    }

    // ==========================================================================
    // 11. التحكم بالنافذة والتبويبات والواجهة العامة
    // ==========================================================================
    function switchTab(tabId) {
        const target = TABS.includes(tabId) ? tabId : 'flash';
        stopAllTimersAndAudio();
        runtime.pyramid.completedCurrent = false;
        runtime.activeTab = target;

        TABS.forEach((id) => {
            const tBtn = document.getElementById(`tabFluency_${id}`);
            const pEl = document.getElementById(`paneFluency_${id}`);
            if (tBtn) tBtn.classList.toggle('active', id === target);
            if (pEl) pEl.classList.toggle('active', id === target);
        });

        updateHeaderStatsPill();
        if (target === 'flash') renderFlashTab();
        else if (target === 'sprint') renderSprintTab();
        else if (target === 'pacer') renderPacerTab();
        else if (target === 'pyramid') renderPyramidTab();
        else if (target === 'mastery') renderMasteryTab();
    }

    function openModal(initialTab) {
        const modal = document.getElementById('sightFluencyModal');
        if (!modal) return;
        modal.style.display = 'flex';
        switchTab(initialTab || 'flash');
    }

    function closeModal() {
        stopAllTimersAndAudio();
        const modal = document.getElementById('sightFluencyModal');
        if (modal) modal.style.display = 'none';
    }

    function quickLaunch(tabId) {
        openModal(tabId || 'flash');
    }

    window.SightFluencyLab = {
        openModal,
        closeModal,
        switchTab,
        quickLaunch,
        getBankCount: () => SIGHT_WORDS_BANK.length,
        getPassagesCount: () => FLUENCY_PASSAGES.length
    };
})(window, document);
