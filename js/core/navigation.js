/* ==========================================================================
 * منصة قراءتي التفاعلية الذكية - التنقل وشريط المنهج والدروس (Navigation & Curriculum Sidebar)
 * إعداد وتطوير: المهندس أسامة خليل هاشم
 * ========================================================================== */

        /* ========================================================
           3. Right Sidebar Generator & Sequential Navigation
        ======================================================== */

        var flatLessonsList = [];
        window.flatLessonsList = flatLessonsList;

        var currentLessonIndex = 0;
        window.currentLessonIndex = currentLessonIndex;

        let _lessonLoadSeq = 0;

        function buildCurriculumSidebar() {
            const accordion = document.getElementById('unitsAccordion');
            if (!accordion) return;

            accordion.innerHTML = '';
            flatLessonsList = [];
            window.flatLessonsList = flatLessonsList;

            if (!window.CURRICULUM_DATA || !Array.isArray(window.CURRICULUM_DATA)) {
                console.warn('CURRICULUM_DATA not loaded yet or empty');
                return;
            }

            const lastLessonId = (window.StudentProgress && typeof window.StudentProgress.getLastLessonId === 'function')
                ? window.StudentProgress.getLastLessonId()
                : null;

            let initialIdx = 0;
            let initialUnitIdx = 0;

            window.CURRICULUM_DATA.forEach((unit, uIdx) => {
                const card = document.createElement('div');
                card.className = 'unit-card';
                card.dataset.unitId = unit.id;

                const titleBar = document.createElement('div');
                titleBar.className = 'unit-title-bar';
                titleBar.onclick = () => card.classList.toggle('open');
                titleBar.innerHTML = `
                    <div class="unit-info-left">
                        <span>${unit.icon}</span>
                        <span>${unit.title}</span>
                    </div>
                    <div class="unit-info-right">
                        <span class="unit-progress-pill" data-unit-progress="${unit.id}">0/${(unit.lessons || []).length}</span>
                        <span class="unit-pages-label">(ص ${unit.pages})</span>
                    </div>
                `;
                card.appendChild(titleBar);

                const lessonsList = document.createElement('div');
                lessonsList.className = 'unit-lessons-list';

                (unit.lessons || []).forEach(lesson => {
                    const pushedIndex = flatLessonsList.length;
                    flatLessonsList.push(lesson);

                    if (lastLessonId && lesson.id === lastLessonId && lesson.status === 'ready') {
                        initialIdx = pushedIndex;
                        initialUnitIdx = uIdx;
                    }

                    const item = document.createElement('div');
                    item.className = 'lesson-nav-item';
                    item.id = 'nav-' + lesson.id;
                    item.onclick = (e) => {
                        e.stopPropagation();
                        const idx = flatLessonsList.findIndex(l => l.id === lesson.id);
                        goToLessonByIndex(idx);
                    };

                    const badgeClass = lesson.status === 'ready' ? 'badge-ready' : 'badge-upcoming';
                    const badgeText = lesson.status === 'ready' ? 'جاهز ◀' : 'قيد التطوير 🚀';
                    item.innerHTML = `
                        <span class="lesson-nav-title">${lesson.title}</span>
                        <span class="lesson-badge ${badgeClass}">${badgeText}</span>
                    `;
                    lessonsList.appendChild(item);
                });

                card.appendChild(lessonsList);
                accordion.appendChild(card);
            });

            // فتح بطاقة الوحدة التي ينتمي إليها الدرس الابتدائي فقط
            const unitCards = accordion.querySelectorAll('.unit-card');
            if (unitCards[initialUnitIdx]) {
                unitCards[initialUnitIdx].classList.add('open');
            }

            if (window.StudentProgress && typeof window.StudentProgress.updateAllProgressUI === 'function') {
                window.StudentProgress.updateAllProgressUI();
            }

            goToLessonByIndex(initialIdx, { isInitialResume: initialIdx > 0 });
        }

        function _activateLessonGuidanceAndInitializers(lesson, isInitialResume) {
            const guidanceMap = {
                'tab-lesson1': ['الدرس الأول: نشيد البطة وتسمية الأشياء! استمع للنشيد واضغط على عناصر الصورة!', 'lesson1_intro'],
                'tab-act4': ['الدرس الثاني: نشاط ٤ - أتحدث عن الصور! كيف نبدأ يومنا بنشاط؟ اضغط على الصور!', 'act4_intro'],
                'tab-act5_diff': ['الدرس الثالث: نشاط ٥ - أميز المتشابه والمختلف! ضع دائرة حول الإجابة الصحيحة!', 'act5_diff_intro'],
                'tab-act6': ['الدرس الرابع: نشاط ٦ - أميز الأقصر والأطول! اضغط على الخيار الأطول!', 'quiz_prompt'],
                'tab-act7': ['الدرس الخامس: نشاط ٧ - أحدد الأماكن: فَوْقَ وتَحْتَ، أَمَامَ وخَلْفَ!', 'act7_intro'],
                'tab-act8': ['الدرس السادس: نشاط ٨ - أتعرف إلى الاتجاهات: يمين ويسار!', 'act8_intro'],
                'tab-act5': ['نشاط ٥: استمع لصوت المد (آاا) وصوت (ى) وضع الصوت في الفراغ!', 'act5_prompt'],
                'tab-vowel_w': ['درس صوت حرف المد (و)! استمع لصوت المد المضموم (وووو) وردد مع فصيح!', 'vowel_w_intro'],
                'tab-vowel_y': ['درس صوت حرف المد (يـ ، ي)! استمع لصوت المد المكسور (يييي) وردد مع فصيح!', 'vowel_y_intro'],
                'tab-unit1_family_story': ['الْوَحْدَةُ الْأُولَى: أُسْرَتِي! اِسْتَمِعْ لِقِصَّةِ الْأُسْرَةِ السَّعِيدَةِ وَعَبِّرْ عَنِ الصُّوَرِ!', 'unit1_welcome'],
                'tab-letter_m': ['حَرْفُ الْمِيم (مـ ، م)! اِسْتَمِعْ لِصَوْتِ الْحَرْفِ النَّقِيّ (مْ) وَأَصْوَاتِ الْمَدُودِ وَرَكِّبْ كَلِمَةَ (مَامَا)!', 'letter_m_intro'],
                'tab-letter_b': ['حَرْفُ الْبَاء (بـ ، ب)! اِسْتَمِعْ لِصَوْتِ الْحَرْفِ النَّقِيّ (بْ) وَأَصْوَاتِ الْمَدُودِ وَرَكِّبْ كَلِمَةَ (بَابَا)!', 'letter_b_intro'],
                'tab-letters': ['حَرْفُ الدَّال (د ، ـد)! اِسْتَمِعْ لِصَوْتِ الْحَرْفِ النَّقِيّ (دْ) وَأَصْوَاتِ الْمَدُودِ وَرَكِّبْ كَلِمَةَ (دَادَا) وَاقْرَأْ (بَابَا ، مَامَا ، دَادَا)!', 'letter_d_intro'],
                'tab-letter_f': ['حَرْفُ الْفَاء (فـ ، ـفـ ، ف)! اِسْتَمِعْ لِصَوْتِ الْحَرْفِ النَّقِيّ (فْ) وَأَصْوَاتِ الْمَدُودِ وَرَكِّبْ كَلِمَةَ (فَادِي) وَاقْرَأْ (فَادِي ، مُفِيد ، فَم)!', 'letter_f_intro'],
                'tab-unit1_quran': ['خَاتِمَةُ الْوَحْدَةِ الْأُولَى: أُسْرَتِي! اِسْتَمِعْ لِسُورَةِ الْفَاتِحَةِ الْمُبَارَكَةِ وَنَشِيدِ (مَامَا بَابَا) وَشَاهِدْ حَصَادَ الْوَحْدَةِ وَاسْتَلِمْ شَهَادَةَ التَّخَرُّجِ!', 'unit1_quran_welcome'],
                'tab-unit2_intro': ['الْوَحْدَةُ الثَّانِيَةُ: مَدْرَسَتِي! اِسْتَمِعْ لِقِصَّةِ مَدْرَسَتِي الْجَمِيلَةِ وَعَبِّرْ عَنِ الصُّوَرِ وَأَجِبْ عَنْ أَسْئِلَةِ فَصِيح!', 'unit2_welcome'],
                'tab-letter_r': ['الْوَحْدَةُ الثَّانِيَة: حَرْفُ الرَّاءِ (ر) وَتَرْكِيبُ كَلِمَةِ (دَار)! اِسْتَمِعْ لِصَوْتِ الْحَرْفِ النَّقِيّ (رْ) وَأَصْوَاتِ الْمَدُودِ وَحَلِّلْ وَرَكِّبْ كَلِمَةَ (دَار) وَاقْرَأْ (بَابَا رَامِي ، مَامَا رِيم ، دَادَا مَرَام ، دَار رَامِي)!', 'letter_r_intro'],
                'tab-letter_s': ['الْوَحْدَةُ الثَّانِيَة: حَرْفُ السِّين (سـ ، س) وَقِرَاءَةُ (فِرَاس)! اِسْتَمِعْ لِصَوْتِ السِّينِ النَّقِيّ (سْ) وَأَصْوَاتِ الْمَدُودِ وَحَلِّلْ وَرَكِّبْ كَلِمَاتِ (مِسْمَار ، فَارِس ، رَسَمَ) وَاقْرَأْ (بَابَا رَامِي رَسَمَ مُوسَى ، فَارِسُ رَسَمَ مَامَا)!', 'letter_s_intro'],
                'tab-letter_n': ['الْوَحْدَةُ الثَّانِيَة: حَرْفُ النُّون (نـ ، ن) وَقِرَاءَةُ (نُور)! اِسْتَمِعْ لِصَوْتِ النُّونِ النَّقِيّ (نْ) وَأَصْوَاتِ الْمَدُودِ وَحَلِّلْ وَرَكِّبْ كَلِمَاتِ (نُمُور ، نَار ، نَسْر) وَاقْرَأْ (فِي مَرْسَمِ سِنَان: رَسَمَ فَارِسُ دَادَا ، رَسَمَ سِنَانُ بَابَا) وَاحْتَفِ بِقِرَاءَةِ نُور!', 'letter_n_intro'],
                'tab-letter_t': ['الْوَحْدَةُ الثَّانِيَة: حَرْفُ التَّاءِ (تـ ، ت) وَقِرَاءَةُ (فِي بُسْتَانِ فَاتِن / بَنَات)! اِسْتَمِعْ لِصَوْتِ التَّاءِ النَّقِيّ (تْ) وَأَصْوَاتِ الْمَدُودِ وَحَلِّلْ وَرَكِّبْ كَلِمَاتِ (تُمُور ، تِين ، تَمْر) وَاقْرَأْ (فِي بُسْتَانِ فَاتِن: سَارَ بَابَا ، سَارَتْ مَامَا ، فِي بُسْتَانِ فَاتِن تِين) وَاحْتَفِ بِقِرَاءَةِ بَنَات!', 'letter_t_intro'],
                'tab-letter_marboota': ['الْوَحْدَةُ الثَّانِيَة: التَّاءُ الْمَرْبُوطَةُ (ـة ، ة) وَقِرَاءَةُ (فِي مَدْرَسَةِ سَارَة)! اِسْتَمِعْ لِصَوْتِ التَّاءِ الْمَرْبُوطَةِ اللَّطِيفَةِ عِنْدَ الْوَصْلِ وَعِنْدَ الْوَقْفِ، وَمَيِّزْ بَيْنَهَا وَبَيْنَ التَّاءِ الْمَفْتُوحَةِ، وَحَلِّلْ وَرَكِّبْ كَلِمَاتِ (سَارَة ، سَاوَة ، سَفِينَة)، وَاقْرَأْ نَصَّ (فِي مَدْرَسَةِ سَارَة: سَارَةُ تَرْسِمُ ، دِيمَةُ تَدْرُسُ ، سَرْوَةُ تَبْتَسِمُ)!', 'letter_marboota_intro'],
                'tab-tanween_dham': ['الْوَحْدَةُ الثَّانِيَة: تَنْوِينُ الضَّمِّ (ـٌ) وَتَطْبِيقَاتُهُ وَقِرَاءَةُ (وَرْدٌ)! اِسْتَمِعْ لِصَوْتِ تَنْوِينِ الضَّمِّ الرَّنَّانِ (ـٌ)، وَمَيِّزْ بَيْنَهُ وَبَيْنَ الضَّمَّة، وَحَلِّلْ وَرَكِّبْ الْمَقَاطِعَ، وَاقْرَأْ نَصَّ (سُوْرُ مَدْرَسَتِي مَتِينٌ) وَقِرَاءَةَ (وَرْدٌ)!', 'tanween_dham_intro'],
                'tab-unit2_nasheed': ['خَاتِمَةُ الْوَحْدَةِ الثَّانِيَةِ: نَشِيدُ (مَدْرَسَتِي) وَحَصَادُ الْمَهَارَاتِ وَإِكْلِيلُ التَّفَوُّق! اِسْتَمِعُوا لِلنَّشِيدِ، وَاقْرَؤُوا لَوْحَةَ الشَّرَف، وَاجْتَازُوا تَحَدِّي الْحَصَادِ لِتَتَوَّجُوا بِإِكْلِيلِ التَّفَوُّقِ الْمَلَكِيّ!', 'unit2_nasheed_intro'],
                'tab-unit3_intro': ['الْوَحْدَةُ الثَّالِثَةُ: أَلْعَابِي وَحَيَوَانَاتِي! مَدْخَلُ الْوَحْدَةِ وَالِاسْتِمَاعُ وَالْمُحَادَثَةُ (ص ٥٣)! اِسْتَمِعُوا لِقِصَّةِ أَلْعَابِي وَحَيَوَانَاتِي الأَلِيفَةِ، وَعَبِّرُوا عَنْ صُوَرِ الْمُحَادَثَةِ، وَاجْتَازُوا تَحَدِّي فَصِيح!', 'unit3_intro_welcome'],
                'tab-letter_ta': ['الْوَحْدَةُ الثَّالِثَةُ: حَرْفُ الطَّاءِ (طـ ، ط) وَقِرَاءَةُ (بَطّ) (ص ٥٣ - ٥٦)! اِسْتَمِعُوا لِصَوْتِ حَرْفِ الطَّاءِ الْمُفَخَّمِ، وَتَعَرَّفُوا عَلَى الْمَدِّ الْقَصِيرِ وَالطَّوِيلِ وَالْمَقَاطِعِ السَّاكِنَةِ، وَاقْرَؤُوا قِرَاءَةَ (بَطّ وَطُيُور) وَتَدَرَّبُوا عَلَى كِتَابَةِ الْحَرْفِ!', 'letter_ta_intro'],
                'tab-letter_f_reef': ['الْوَحْدَةُ الثَّالِثَةُ: حَرْفُ الْفَاءِ (فـ ، ف) وَقِرَاءَةُ (رِيفِ مَنَاف) (ص ٥٧ - ٦٠)! اِسْتَمِعُوا لِصَوْتِ حَرْفِ الْفَاءِ النَّقِيِّ، وَتَعَرَّفُوا عَلَى الْمَدِّ الْقَصِيرِ وَالطَّوِيلِ وَالْمَقَاطِعِ السَّاكِنَةِ، وَاقْرَؤُوا قِرَاءَةَ (رِيفُ مَنَاف) وَتَدَرَّبُوا عَلَى كِتَابَةِ الْحَرْفِ!', 'letter_f_reef_intro'],
                'tab-letter_q_booq': ['الْوَحْدَةُ الثَّالِثَةُ: حَرْفُ الْقَافِ (قـ ، ق) وَقِرَاءَةُ (بُوقِ نَدِيم) (ص ٦١ - ٦٤)! اِسْتَمِعُوا لِصَوْتِ حَرْفِ الْقَافِ الْمُفَخَّمِ النَّقِيّ، وَتَعَرَّفُوا عَلَى الْمَدِّ الْقَصِيرِ وَالطَّوِيلِ وَالْمَقَاطِعِ وَاقْرَأُوا مَعَ نَدِيم!', 'letter_q_booq_intro'],
                'tab-letter_l_nabeel': ['الْوَحْدَةُ الثَّالِثَةُ: حَرْفُ اللَّامِ (لـ ، ل) وَقِرَاءَةُ (نَبِيل بَقَّال) (ص ٦٥ - ٦٨)! اِسْتَمِعُوا لِصَوْتِ حَرْفِ اللَّامِ الْمُرَقَّقِ النَّقِيّ، وَتَعَرَّفُوا عَلَى الْمَدِّ الْقَصِيرِ وَالطَّوِيلِ وَالْمَقَاطِعِ وَزُورُوا دُكَّانَ نَبِيل!', 'letter_l_nabeel_intro'],
                'tab-letter_ayn': ['الْوَحْدَةُ الثَّالِثَةُ: حَرْفُ الْعَيْنِ (عـ ، ـعـ ، ـع ، ع) وَقِرَاءَةُ (سَالِم زَرَّاع) (ص ٦٩ - ٧٢)! اِسْتَمِعُوا لِصَوْتِ حَرْفِ الْعَيْنِ الْحَلْقِيِّ الأَصِيلِ، وَتَعَرَّفُوا عَلَى الْمُدُودِ وَالْمَقَاطِعِ السَّاكِنَةِ وَالتَّنْوِينِ وَزُورُوا بُسْتَانَ سَالِمٍ الْوَاسِع!', 'letter_ayn_salim_intro'],
                'tab-unit4_intro': ['مَرْحَباً بِكُمْ فِي الْوَحْدَةِ الرَّابِعَة: صِحَّتِي وَبِيئَتِي! اِسْتَمِعُوا لِقِصَّةِ الصِّحَّةِ وَالنَّظَافَةِ وَالْبِيئَةِ الْجَمِيلَة!', 'unit4_intro_welcome'],
                'tab-letter_h': ['الْوَحْدَةُ الرَّابِعَةُ: حَرْفُ الْحَاءِ (حـ ، ـحـ ، ـح ، ح) وَقِرَاءَةُ صَلَاح تِلْمِيذ وَصَلَاح فَلَّاح (ص ٧٢ - ٧٦)! اسْتَمِعُوا لِصَوْتِ الْحَاءِ الْحَلْقِيِّ الصَّافِي، وَتَعَلَّمُوا مَعَ صَلَاحٍ الْعِنَايَةَ بِالصِّحَّةِ وَالْبِيئَة!', 'letter_h_intro'],
                'tab-letter_sh': ['الْوَحْدَةُ الرَّابِعَةُ: حَرْفُ الشِّينِ (شـ ، ـشـ ، ـش ، ش) وَقِرَاءَةُ (شَامِل شُرْطِيُّ الْمُرُور) (ص ٧٥ - ٧٨)! اِسْتَمِعُوا لِصَوْتِ الشِّينِ التَّفَشِّي الصَّافِي، وَتَعَرَّفُوا عَلَى الْمُدُودِ وَالْمَقَاطِعِ وَشَامِلٍ شُرْطِيِّ الْمُرُورِ النَّشِيط!', 'letter_sh_intro'],
                'tab-letter_z': ['الْوَحْدَةُ الرَّابِعَةُ: حَرْفُ الزَّايِ (ز ، ـز) وَقِرَاءَةُ (مِيزَان قَدُّورِي / وَزّ) (ص ٧٨ - ٨٠)! اِسْتَمِعُوا لِصَوْتِ الزَّايِ الصَّفِيرِيِّ الرَّنَّانِ كَأَزِيزِ النَّحْلِ، وَتَعَرَّفُوا عَلَى مَزْرَعَةِ مَازِنٍ وَمِيزَانِ قَدُّورِي الْوَزَّان!', 'letter_z_intro'],
                'tab-letter_j': ['الْوَحْدَةُ الرَّابِعَةُ: حَرْفُ الْجِيمِ (جـ ، ـجـ ، ـج ، ج) وَقِرَاءَةُ (فَرَج نَسَّاج) (ص ٨١ - ٨٣)! اِسْتَمِعُوا لِصَوْتِ الْجِيمِ الشَّدِيدِ الْمَجْهُورِ الصَّافِي، وَتَعَرَّفُوا عَلَى الْمُدُودِ وَالْمَقَاطِعِ وَفَرَجٍ النَّسَّاجِ الْمَاهِرِ وَبِسَاطِهِ الْجَدِيدِ الْجَمِيل!', 'letter_j_intro'],
                'tab-letter_sad': ['الْوَحْدَةُ الرَّابِعَةُ: حَرْفُ الصَّادِ (صـ ، ـصـ ، ـص ، ص) وَتَنْوِينُ الْكَسْرِ وَقِرَاءَةُ (طَيَّارَةُ وَقَّاص) (ص ٨٤ - ٨٨)! اِسْتَمِعُوا لِصَوْتِ الصَّادِ الْمُفَخَّمِ الرَّنَّانِ، وَتَعَلَّمُوا تَنْوِينَ الْكَسْرِ، وَطَيِّرُوا مَعَ وَقَّاصٍ وَصَدِيقِهِ مَنْصُورٍ أَجْمَلَ طَيَّارَةٍ وَرَقِيَّة!', 'letter_sad_intro'],
                'tab-letter_hamza': ['الْوَحْدَةُ الْخَامِسَةُ: هِوَايَاتِي وَأَلْعَابِي! مَعَ دَرْسِ الْهَمْزَةِ (ء ، أ ، إ ، ؤ ، ئ) وَأَشْكَالِهَا (ص ٨٩ - ٩٢)! اِسْتَمِعُوا لِصَوْتِ الْهَمْزَةِ الْقَوِيِّ، وَتَعَرَّفُوا عَلَى أَشْكَالِهَا الْخَمْسَةِ وَالْمَقَاطِعِ السَّاكِنَةِ وَقِرَاءَةِ نُصُوصِ الْكِتَابِ وَالنُّصُوصِ التُّرَاثِيَّةِ الْخَالِدَة!', 'letter_hamza_intro'],
                'tab-letter_dhad': ['الْوَحْدَةُ الْخَامِسَةُ: هِوَايَاتِي وَأَلْعَابِي! مَعَ دَرْسِ حَرْفِ الضَّادِ (ضـ ، ض) وَتَطْبِيقَاتِهِ (ص ٩٣ - ٩٥)! اِسْتَمِعُوا لِصَوْتِ الضَّادِ الْمُفَخَّمِ، وَتَعَرَّفُوا عَلَى أَشْكَالِهِ الأَرْبَعَةِ وَالْمَقَاطِعِ السَّاكِنَةِ وَقِرَاءَةِ نُصُوصِ الْكِتَابِ وَالنَّصِّ التُّرَاثِيِّ الْخَالِدِ (حَوْضُ السِّبَاحَةِ)!', 'letter_dhad_intro'],
                'tab-letter_kha': ['الْوَحْدَةُ الْخَامِسَةُ: هِوَايَاتِي وَأَلْعَابِي! مَعَ دَرْسِ حَرْفِ الْخَاءِ (خـ ، خ) وَتَطْبِيقَاتِهِ (ص ٩٦ - ٩٨)! اِسْتَمِعُوا لِصَوْتِ الْخَاءِ الْمُفَخَّمِ الرَّخْوِ، وَتَعَرَّفُوا عَلَى أَشْكَالِهِ الأَرْبَعَةِ وَالْمَقَاطِعِ السَّاكِنَةِ وَقِرَاءَةِ نُصُوصِ الْكِتَابِ (خِتَامُ تَطْبَخُ فِي مَطْبَخِ خَالَتِي) وَالنَّصِّ التُّرَاثِيِّ (خَرُوفُ خَلِيلٍ)!', 'letter_kha_intro'],
                'tab-letter_tha': ['الْوَحْدَةُ الْخَامِسَةُ: هِوَايَاتِي وَأَلْعَابِي! مَعَ دَرْسِ حَرْفِ الثَّاءِ (ثـ ، ث) وَتَطْبِيقَاتِهِ (ص ٩٩ - ١٠١)! اِسْتَمِعُوا لِصَوْتِ الثَّاءِ اللِّثَوِيِّ الْهَامِسِ الرَّخْوِ، وَتَعَرَّفُوا عَلَى أَشْكَالِهِ الأَرْبَعَةِ وَالْمَقَاطِعِ السَّاكِنَةِ وَقِرَاءَةِ نَصِّ الْكِتَابِ (تُرَاثُ تَصْنَعُ لُعَبًا مِنْ وَرَقٍ) وَالنَّصِّ التُّرَاثِيِّ (مِحْرَاثُ حَارِثٍ)!', 'letter_tha_intro'],
                'tab-letter_kaf': ['الْوَحْدَةُ الْخَامِسَةُ: هِوَايَاتِي وَأَلْعَابِي! مَعَ دَرْسِ حَرْفِ الْكَافِ (كـ ، ك) وَتَطْبِيقَاتِهِ (ص ١٠٢ - ١٠٤)! اِسْتَمِعُوا لِصَوْتِ الْكَافِ الشَّدِيدِ الْمَهْمُوسِ الْمُرَقَّقِ، وَتَعَرَّفُوا عَلَى أَشْكَالِهِ الأَرْبَعَةِ وَالْمَقَاطِعِ السَّاكِنَةِ وَقِرَاءَةِ نَصِّ الْكِتَابِ (بَابَا يَقْرَأُ كِتَابًا) وَالنُّصُوصِ التُّرَاثِيَّةِ (مَالِكٌ سَمَّاكٌ / كِتَابٌ مَكْتُوبٌ)!', 'letter_kaf_intro'],
                'tab-shaddah': ['الْوَحْدَةُ الْخَامِسَةُ: هِوَايَاتِي وَأَلْعَابِي! مَعَ دَرْسِ الشَّدَّةِ (ـّ) وَتَطْبِيقَاتِهَا وَقِرَاءَةِ (زُرْنَا بَيْتَ جَدِّي) وَنَشِيدِ (هَيَّا نَلْعَبْ) (ص ١٠٥ - ١٠٨)! تَعَرَّفُوا عَلَى سِرِّ تِكْرَارِ الْحَرْفِ وَدَمْجِهِ، وَأَصْوَاتِ الشَّدَّةِ مَعَ الْحَرَكَاتِ، وَتَحْلِيلِ وَتَرْكِيبِ الْكَلِمَاتِ الْمُشَدَّدَةِ، وَاقْرَؤُوا وَأَنْشِدُوا مَعَنَا!', 'shaddah_intro'],
                'tab-letter_ghayn': ['الْوَحْدَةُ السَّادِسَةُ: الْعَالَمُ مِنْ حَوْلِي! مَعَ دَرْسِ حَرْفِ الْغَيْنِ (غـ ، ـغـ ، ـغ ، غ) وَتَطْبِيقَاتِهِ (ص ١١٠ - ١١٣)! اِسْتَمِعُوا لِصَوْتِ الْغَيْنِ الْحَلْقِيِّ الْمُفَخَّمِ، وَتَعَرَّفُوا عَلَى أَشْكَالِهِ الأَرْبَعَةِ وَالْمَقَاطِعِ وَالتَّرْكِيبِ وَقِرَاءَةِ نُصُوصِ الْكِتَابِ وَالنُّصُوصِ التُّرَاثِيَّةِ: غَزَالٌ وَغُرَابٌ ، وَأَصْبَاغُ هِشَامٍ ، وَالْغُرَابُ الْعَطْشَانُ!', 'letter_ghayn_intro'],
                'tab-letter_ha': ['الْوَحْدَةُ السَّادِسَةُ: الْعَالَمُ مِنْ حَوْلِي! مَعَ دَرْسِ حَرْفِ الْهَاءِ (هـ ، ـهـ ، ـه ، ه) وَتَطْبِيقَاتِهِ (ص ١١٤ - ١١٧)! اِسْتَمِعُوا لِصَوْتِ الْهَاءِ الْحَلْقِيِّ الْمَهْمُوسِ، وَتَعَرَّفُوا عَلَى أَشْكَالِهِ الأَرْبَعَةِ وَالْمَقَاطِعِ وَالتَّرْكِيبِ وَقِرَاءَةِ نَصِّ الْكِتَابِ وَالنُّصُوصِ التُّرَاثِيَّةِ: مِيَاهُ الْمَطَرِ ، وَهِلَالُ الْعِيدِ ، وَنَبِيهٌ يَعْمَلُ!', 'letter_ha_intro'],
                'tab-letter_dhal': ['الْوَحْدَةُ السَّادِسَةُ: الْعَالَمُ مِنْ حَوْلِي! مَعَ دَرْسِ حَرْفِ الذَّالِ (ذ) وَتَطْبِيقَاتِهِ (ص ١١٨ - ١٢١)! اِسْتَمِعُوا لِصَوْتِ الذَّالِ اللِّثَوِيِّ الْمَجْهُورِ، وَتَعَرَّفُوا عَلَى الْمُدُودِ وَالْمَقَاطِعِ وَالتَّرْكِيبِ وَقِرَاءَةِ نَصِّ الْكِتَابِ وَالنَّصِّ التُّرَاثِيِّ الْخَالِدِ: أُسْتَاذٌ وَتَلَامِيذٌ!', 'letter_dhal_intro'],
                'tab-letter_dha': ['الْوَحْدَةُ السَّادِسَةُ: الْعَالَمُ مِنْ حَوْلِي! مَعَ دَرْسِ حَرْفِ الظَّاءِ (ظ) وَتَطْبِيقَاتِهِ (ص ١٢٢ - ١٢٥)! اِسْتَمِعُوا لِصَوْتِ الظَّاءِ اللِّثَوِيِّ الْمُفَخَّمِ، وَتَعَرَّفُوا عَلَى الْمُدُودِ وَالْمَقَاطِعِ وَالتَّرْكِيبِ وَقِرَاءَةِ نَصِّ الْكِتَابِ: مُنْتَظَرٌ تَلْمِيذٌ نَشِيطٌ ، وَالنَّصِّ التُّرَاثِيِّ الْخَالِدِ: مَحْفُوظٌ وَظَافِرٌ!', 'letter_dha_intro'],
                'tab-al_shamsiyyah_qamariyyah': ['الْوَحْدَةُ السَّادِسَةُ: الْعَالَمُ مِنْ حَوْلِي! مَعَ الدَّرْسِ الْخَامِسِ وَالْخِتَامِيِّ لِكِتَابِ قِرَاءَتِي: اللَّامُ الشَّمْسِيَّةُ وَاللَّامُ الْقَمَرِيَّةُ وَتَطْبِيقَاتُهُمَا (ص ١٢٦ - ١٢٨)! نَتَعَرَّفُ عَلَى الْفَرْقِ بَيْنَ اللَّامِ الشَّمْسِيَّةِ الَّتِي تُكْتَبُ وَلَا تُنْطَقُ وَيَأْتِي بَعْدَهَا حَرْفٌ مُشَدَّدٌ، وَاللَّامِ الْقَمَرِيَّةِ الَّتِي تُكْتَبُ وَتُنْطَقُ وَتَكُونُ سَاكِنَةً، مَعَ قِرَاءَةِ نَصِّ (سَأَلَ الْمُعَلِّمُ) وَنَشِيدِ (إِلَى اللِّقَاءِ مَدْرَسَتِي) وَاحْتِفَالِ اكْتِمَالِ الْكِتَابِ مِئَةً بِالْمِئَة!', 'lam_intro']
            };

            if (isInitialResume) {
                mascotSpeak(`أَهْلاً بِعَوْدَتِكَ يَا بَطَل! وَاصَلْنَا التَّعَلُّمَ مِنْ حَيْثُ تَوَقَّفْتَ: <b>${lesson.title}</b> 🌟`, '');
            } else if (guidanceMap[lesson.id]) {
                const [txt, audioKey] = guidanceMap[lesson.id];
                mascotSpeak(txt, audioKey);
            }

            // تهيئة اللوحات والسبورات والمحطات الخاصة بالدرس بعد ضمان وجوده في DOM
            window._suppressStationInitialSpeak = true;
            try {
            if (lesson.id === 'tab-letter_m' && typeof initMCanvas === 'function') setTimeout(initMCanvas, 200);
            else if (lesson.id === 'tab-letter_b' && typeof initBCanvas === 'function') setTimeout(initBCanvas, 200);
            else if (lesson.id === 'tab-letters' && typeof initDCanvas === 'function') setTimeout(initDCanvas, 200);
            else if (lesson.id === 'tab-letter_f' && typeof initFCanvas === 'function') setTimeout(initFCanvas, 200);
            else if (lesson.id === 'tab-letter_r' && typeof initRCanvas === 'function') setTimeout(initRCanvas, 200);
            else if (lesson.id === 'tab-letter_s' && typeof initSCanvas === 'function') setTimeout(initSCanvas, 200);
            else if (lesson.id === 'tab-letter_n' && typeof initNCanvas === 'function') setTimeout(initNCanvas, 200);
            else if (lesson.id === 'tab-letter_t' && typeof initTCanvas === 'function') setTimeout(initTCanvas, 200);
            else if (lesson.id === 'tab-letter_marboota' && typeof initMarbootaCanvas === 'function') setTimeout(initMarbootaCanvas, 200);
            else if (lesson.id === 'tab-tanween_dham' && typeof initTanweenDhamCanvas === 'function') setTimeout(initTanweenDhamCanvas, 200);
            else if (lesson.id === 'tab-letter_ta' && typeof initTaCanvas === 'function') setTimeout(initTaCanvas, 200);
            else if (lesson.id === 'tab-letter_f_reef' && typeof initFReefCanvas === 'function') setTimeout(initFReefCanvas, 300);
            else if (lesson.id === 'tab-letter_q_booq' && typeof switchQBooqStation === 'function') switchQBooqStation(1);
            else if (lesson.id === 'tab-letter_l_nabeel' && typeof switchLNabeelStation === 'function') switchLNabeelStation(1);
            else if (lesson.id === 'tab-letter_ayn' && typeof switchAynSalimStation === 'function') switchAynSalimStation(1);
            else if (lesson.id === 'tab-unit4_intro' && typeof switchUnit4Station === 'function') switchUnit4Station(1);
            else if (lesson.id === 'tab-letter_h' && typeof switchLetterHStation === 'function') switchLetterHStation(1);
            else if (lesson.id === 'tab-letter_sh' && typeof switchLetterShStation === 'function') switchLetterShStation(1);
            else if (lesson.id === 'tab-letter_z' && typeof switchLetterZStation === 'function') switchLetterZStation(1);
            else if (lesson.id === 'tab-letter_j' && typeof switchLetterJStation === 'function') switchLetterJStation(1);
            else if (lesson.id === 'tab-letter_sad' && typeof switchLetterSadStation === 'function') switchLetterSadStation(1);
            else if (lesson.id === 'tab-letter_hamza' && typeof switchLetterHamzaStation === 'function') switchLetterHamzaStation(1);
            else if (lesson.id === 'tab-letter_dhad' && typeof switchLetterDhadStation === 'function') switchLetterDhadStation(1);
            else if (lesson.id === 'tab-letter_kha' && typeof switchLetterKhaStation === 'function') switchLetterKhaStation(1);
            else if (lesson.id === 'tab-letter_tha' && typeof switchLetterThaStation === 'function') switchLetterThaStation(1);
            else if (lesson.id === 'tab-letter_kaf' && typeof switchLetterKafStation === 'function') switchLetterKafStation(1);
            else if (lesson.id === 'tab-shaddah' && typeof switchShaddahStation === 'function') switchShaddahStation(1);
            else if (lesson.id === 'tab-letter_ghayn' && typeof switchLetterGhaynStation === 'function') switchLetterGhaynStation(1);
            else if (lesson.id === 'tab-letter_ha' && typeof switchLetterHaStation === 'function') switchLetterHaStation(1);
            else if (lesson.id === 'tab-letter_dhal' && typeof switchLetterDhalStation === 'function') switchLetterDhalStation(1);
            else if (lesson.id === 'tab-letter_dha' && typeof switchLetterDhaStation === 'function') switchLetterDhaStation(1);
            else if (lesson.id === 'tab-al_shamsiyyah_qamariyyah' && typeof switchLamStation === 'function') switchLamStation(1);
            } finally {
                window._suppressStationInitialSpeak = false;
            }
        }

        async function goToLessonByIndex(index, options) {
            const opts = options || {};
            const mainStageEl = document.querySelector('.main-stage');
            if (mainStageEl) mainStageEl.scrollTop = 0;
            window.scrollTo(0, 0);

            if (index < 0 || index >= flatLessonsList.length) return;

            const seq = ++_lessonLoadSeq;
            currentLessonIndex = index;
            window.currentLessonIndex = currentLessonIndex;

            const lesson = flatLessonsList[index];

            if (window.innerWidth <= 1024) {
                const sb = document.getElementById('curriculumSidebar');
                if (sb) sb.classList.remove('open');
                const bd = document.getElementById('sidebarBackdrop');
                if (bd) bd.classList.remove('show');
            }

            // تحديث مؤشر شريط الدرس وفتح الوحدة المناسبة في القائمة
            document.querySelectorAll('.lesson-nav-item').forEach(el => el.classList.remove('active'));
            const activeNav = document.getElementById('nav-' + lesson.id);
            if (activeNav) {
                activeNav.classList.add('active');
                const parentCard = activeNav.closest('.unit-card');
                if (parentCard) parentCard.classList.add('open');
            }

            // تحديث عنوان الدرس في شريط التنقل السفلي والعلوي
            const labelText = `${lesson.title} (ص ${lesson.page})`;
            const currentLabel = document.getElementById('currentLessonLabel');
            if (currentLabel) currentLabel.innerText = labelText;
            document.querySelectorAll('.current-lesson-label-top').forEach(el => el.innerText = labelText);

            if (lesson.status !== 'ready') {
                mascotSpeak(`درس <b>(${lesson.title})</b> قيد الإعداد والإضافة للتطبيق قريباً يا بطل! 🚀`, null);
                return;
            }

            // التأكد من تحميل واجهة الدرس كسولاً إذا لم تكن موجودة في DOM
            let targetView = document.getElementById('view-' + lesson.id);
            if (!targetView && window.LessonViewLoader && typeof window.LessonViewLoader.ensureLessonView === 'function') {
                document.querySelectorAll('.lesson-view').forEach(v => v.classList.remove('active'));
                try {
                    targetView = await window.LessonViewLoader.ensureLessonView(lesson.id);
                } catch (err) {
                    return;
                }
            }

            // منع تداخل النتيجة عند نقر التلميذ على درس آخر بسرعة أثناء التحميل
            if (seq !== _lessonLoadSeq) return;

            if (window.LessonViewLoader && typeof window.LessonViewLoader.hideLoading === 'function') {
                window.LessonViewLoader.hideLoading();
            }

            // إظهار واجهة الدرس المطلوبة
            document.querySelectorAll('.lesson-view').forEach(v => v.classList.remove('active'));
            targetView = document.getElementById('view-' + lesson.id);
            if (targetView) targetView.classList.add('active');

            // تسجيل زيارة الدرس وحفظه لاستئناف الجلسة القادمة
            if (window.StudentProgress && typeof window.StudentProgress.recordLessonVisit === 'function') {
                window.StudentProgress.recordLessonVisit(lesson.id);
            }

            // التحميل المسبق للدرس التالي والسابق بهدوء في الخلفية
            if (window.LessonViewLoader && typeof window.LessonViewLoader.prefetchAdjacent === 'function') {
                window.LessonViewLoader.prefetchAdjacent(flatLessonsList, index);
            }

            // تفعيل توجيه فصيح ومكونات الدرس
            _activateLessonGuidanceAndInitializers(lesson, Boolean(opts.isInitialResume));

            // تحميل مختبر تشريح الكلمات التفاعلي للدرس الحالي
            if (window.ReadingAnatomyEngine && typeof window.ReadingAnatomyEngine.renderLessonPanel === 'function') {
                window.ReadingAnatomyEngine.renderLessonPanel(lesson.id);
            }

            // استعادة المحطة المحفوظة سابقةً لنفس الدرس إن وُجدت
            if (targetView && window.StudentProgress && typeof window.StudentProgress.restoreSavedStation === 'function') {
                window.StudentProgress.restoreSavedStation(lesson.id, targetView);
            }
        }

        function goToLessonById(lessonId, options) {
            if (!lessonId || !Array.isArray(flatLessonsList)) return false;
            const cleanId = lessonId.startsWith('view-') ? lessonId.slice(5) : lessonId;
            const idx = flatLessonsList.findIndex(l => l.id === cleanId);
            if (idx >= 0) {
                goToLessonByIndex(idx, options);
                return true;
            }
            return false;
        }

        function stepLesson(direction) {
            if (!flatLessonsList || flatLessonsList.length === 0) return;
            let nextIdx = currentLessonIndex + direction;
            if (nextIdx >= flatLessonsList.length) {
                nextIdx = 0;
            } else if (nextIdx < 0) {
                nextIdx = flatLessonsList.length - 1;
            }
            let loopCount = 0;
            while (nextIdx >= 0 && nextIdx < flatLessonsList.length && loopCount < flatLessonsList.length) {
                if (flatLessonsList[nextIdx].status === 'ready') {
                    goToLessonByIndex(nextIdx);
                    return;
                }
                nextIdx += direction;
                if (nextIdx >= flatLessonsList.length) nextIdx = 0;
                if (nextIdx < 0) nextIdx = flatLessonsList.length - 1;
                loopCount++;
            }
        }

        window.buildCurriculumSidebar = buildCurriculumSidebar;
        window.goToLessonByIndex = goToLessonByIndex;
        window.goToLessonById = goToLessonById;
        window.switchTab = goToLessonById;
        window.stepLesson = stepLesson;
        window.Navigation = {
            switchLesson: goToLessonById,
            goToLessonByIndex: goToLessonByIndex,
            stepLesson: stepLesson
        };
