/* ==========================================================================
 * منصة قراءتي التفاعلية الذكية - مختبر تشريح الكلمات التفاعلي (Reading Anatomy Engine)
 * الصف الأول الابتدائي • سحب الحروف الناقصة، الحركات، قطار المقاطع، الفرز، SVG التفاعلي
 * إعداد وتطوير: المهندس أسامة خليل هاشم
 * ========================================================================== */

(function (window, document) {
    'use strict';

    const STORAGE_KEY_STATS = 'qiraati-smart-reading-anatomy-stats';

    // ==========================================================================
    // 1. خريطة الفونيمات النقية الـ 28 وأسماء الحروف والمفاتيح المتحققة على القرص
    // ==========================================================================
    const PHONEME_MAP = {
        'ا': { name: 'الألف', key: 'phoneme_pure_alif', kicker: true },
        'أ': { name: 'الهمزة على الألف', key: 'phoneme_pure_alif', kicker: true },
        'إ': { name: 'الهمزة المكسورة', key: 'phoneme_pure_alif', kicker: true },
        'آ': { name: 'ألف المد', key: 'phoneme_pure_alif', kicker: true },
        'ى': { name: 'الألف المقصورة', key: 'phoneme_pure_alif', kicker: true },
        'ء': { name: 'الهمزة', key: 'phoneme_pure_alif', kicker: true },
        'ؤ': { name: 'الهمزة على الواو', key: 'phoneme_pure_waw', kicker: true },
        'ئ': { name: 'الهمزة على الياء', key: 'phoneme_pure_yaa', kicker: false },
        'ب': { name: 'الباء', key: 'phoneme_pure_baa', kicker: false },
        'ت': { name: 'التاء', key: 'phoneme_pure_taa', kicker: false },
        'ة': { name: 'التاء المربوطة', key: 'letter_marboota_sound', kicker: true },
        'ث': { name: 'الثاء', key: 'phoneme_pure_thaa', kicker: false },
        'ج': { name: 'الجيم', key: 'phoneme_pure_jeem', kicker: false },
        'ح': { name: 'الحاء', key: 'phoneme_pure_haa', kicker: false },
        'خ': { name: 'الخاء', key: 'phoneme_pure_khaa', kicker: false },
        'د': { name: 'الدال', key: 'phoneme_pure_dal', kicker: true },
        'ذ': { name: 'الذال', key: 'phoneme_pure_dhal', kicker: true },
        'ر': { name: 'الراء', key: 'phoneme_pure_raa', kicker: true },
        'ز': { name: 'الزاي', key: 'phoneme_pure_zay', kicker: true },
        'س': { name: 'السين', key: 'phoneme_pure_seen', kicker: false },
        'ش': { name: 'الشين', key: 'phoneme_pure_sheen', kicker: false },
        'ص': { name: 'الصاد', key: 'phoneme_pure_sad', kicker: false },
        'ض': { name: 'الضاد', key: 'phoneme_pure_dhad', kicker: false },
        'ط': { name: 'الطاء', key: 'phoneme_pure_ta', kicker: false },
        'ظ': { name: 'الظاء', key: 'phoneme_pure_dha', kicker: false },
        'ع': { name: 'العين', key: 'phoneme_pure_ayn', kicker: false },
        'غ': { name: 'الغين', key: 'phoneme_pure_ghayn', kicker: false },
        'ف': { name: 'الفاء', key: 'phoneme_pure_faa', kicker: false },
        'ق': { name: 'القاف', key: 'phoneme_pure_qaf', kicker: false },
        'ك': { name: 'الكاف', key: 'phoneme_pure_kaf', kicker: false },
        'ل': { name: 'اللام', key: 'phoneme_pure_lam', kicker: false },
        'م': { name: 'الميم', key: 'phoneme_pure_meem', kicker: false },
        'ن': { name: 'النون', key: 'phoneme_pure_noon', kicker: false },
        'ه': { name: 'الهاء', key: 'phoneme_pure_ha', kicker: false },
        'و': { name: 'الواو', key: 'phoneme_pure_waw', kicker: true },
        'ي': { name: 'الياء', key: 'phoneme_pure_yaa', kicker: false }
    };

    const HARAKA_CATALOG = {
        'فتحة': { sym: 'ـَ', name: 'فتحة', desc: 'نفتح الفم قليلاً عند النطق' },
        'ضمة': { sym: 'ـُ', name: 'ضمة', desc: 'نضم الشفتين قليلاً عند النطق' },
        'كسرة': { sym: 'ـِ', name: 'كسرة', desc: 'نخفض الفك قليلاً بابتسامة خفيفة' },
        'سكون': { sym: 'ـْ', name: 'سكون', desc: 'حرف ساكن هادئ يتبع ما قبله' },
        'شدة': { sym: 'ـّ', name: 'شدة', desc: 'حرف مشدد مضعّف يُنطق بقوة' },
        'تنوين ضم': { sym: 'ـٌ', name: 'تنوين ضم', desc: 'ضمتان في آخر الاسم بصوت (ـنْ)' },
        'تنوين كسر': { sym: 'ـٍ', name: 'تنوين كسر', desc: 'كسرتان تحت آخر الاسم بصوت (ـنْ)' },
        'تنوين فتح': { sym: 'ـً', name: 'تنوين فتح', desc: 'فتحتان في آخر الاسم بصوت (ـنْ)' },
        'مد': { sym: 'مد', name: 'حرف مد', desc: 'يمد صوت الحرف الذي قبله طويلاً' },
        'لام شمسية': { sym: '—', name: 'لام شمسية', desc: 'لام شمسية تُكتب ولا تُلفظ ويأتي بعدها حرف مشدد' }
    };

    const NON_CONNECTORS = new Set(['ا', 'أ', 'إ', 'آ', 'ى', 'د', 'ذ', 'ر', 'ز', 'و', 'ؤ', 'ة', 'ء']);

    // ==========================================================================
    // 2. أدوات مساعدة آمنة (الصوت، النطق، SFX، التهريب)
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

    function escAttr(str) {
        return escHtml(str).replace(/`/g, '&#96;');
    }

    function shuffleCopy(arr) {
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
                osc.frequency.setValueAtTime(520, now);
                osc.frequency.exponentialRampToValueAtTime(780, now + 0.06);
                g.gain.setValueAtTime(vol, now);
                g.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
                osc.connect(g); g.connect(ctx.destination);
                osc.start(now); osc.stop(now + 0.07);
            } else if (type === 'snap') {
                const osc = ctx.createOscillator();
                const g = ctx.createGain();
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(440, now);
                osc.frequency.exponentialRampToValueAtTime(880, now + 0.09);
                g.gain.setValueAtTime(vol * 1.1, now);
                g.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
                osc.connect(g); g.connect(ctx.destination);
                osc.start(now); osc.stop(now + 0.11);
            } else if (type === 'success') {
                [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
                    const osc = ctx.createOscillator();
                    const g = ctx.createGain();
                    const t0 = now + idx * 0.075;
                    osc.type = 'sine';
                    osc.frequency.setValueAtTime(f, t0);
                    g.gain.setValueAtTime(vol, t0);
                    g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.28);
                    osc.connect(g); g.connect(ctx.destination);
                    osc.start(t0); osc.stop(t0 + 0.3);
                });
            } else if (type === 'wrong') {
                const osc = ctx.createOscillator();
                const g = ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(240, now);
                osc.frequency.linearRampToValueAtTime(165, now + 0.18);
                g.gain.setValueAtTime(vol * 0.7, now);
                g.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
                osc.connect(g); g.connect(ctx.destination);
                osc.start(now); osc.stop(now + 0.2);
            } else if (type === 'train') {
                [587.33, 739.99].forEach((f) => {
                    const osc = ctx.createOscillator();
                    const g = ctx.createGain();
                    osc.type = 'triangle';
                    osc.frequency.setValueAtTime(f, now);
                    osc.frequency.linearRampToValueAtTime(f * 1.06, now + 0.18);
                    g.gain.setValueAtTime(vol * 0.7, now);
                    g.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
                    osc.connect(g); g.connect(ctx.destination);
                    osc.start(now); osc.stop(now + 0.36);
                });
            }
        } catch (e) {}
    }

    function speakTextOrKey(text, audioKey) {
        if (audioKey && typeof window.playAudio === 'function') {
            window.playAudio(audioKey);
            return;
        }
        if (text && window.FaseehVoice && typeof window.FaseehVoice.speak === 'function') {
            window.FaseehVoice.speak(text, { rate: 0.88 });
            return;
        }
        try {
            if (text && 'speechSynthesis' in window) {
                window.speechSynthesis.cancel();
                const u = new SpeechSynthesisUtterance(String(text));
                u.lang = 'ar-SA';
                u.rate = 0.85;
                window.speechSynthesis.speak(u);
            }
        } catch (e) {}
    }

    function speakPhoneme(baseChar) {
        const info = PHONEME_MAP[baseChar];
        if (info && info.key && typeof window.playAudio === 'function') {
            window.playAudio(info.key);
        } else {
            speakTextOrKey(baseChar, null);
        }
    }

    // ==========================================================================
    // 3. مُنشئ الكلمات التلقائي وبنك الحروف السياقية والمشتتات
    // ==========================================================================
    function contextualForm(baseChar, idx, letters) {
        if (baseChar === 'ا' && idx > 0 && letters[idx - 1] && letters[idx - 1][3]) return 'ـا';
        if (baseChar === 'ى' && idx > 0 && letters[idx - 1] && letters[idx - 1][3]) return 'ـى';
        if (baseChar === 'ة') return (idx > 0 && letters[idx - 1] && letters[idx - 1][3]) ? 'ـة' : 'ة';
        const prevConnects = idx > 0 && letters[idx - 1] && letters[idx - 1][3];
        const nextExists = idx < letters.length - 1;
        const canConnectLeft = !NON_CONNECTORS.has(baseChar);
        if (!prevConnects && nextExists && canConnectLeft) return baseChar + 'ـ';
        if (prevConnects && nextExists && canConnectLeft) return 'ـ' + baseChar + 'ـ';
        if (prevConnects && (!nextExists || !canConnectLeft)) return 'ـ' + baseChar;
        return baseChar;
    }

    function buildDistractors(baseChar, posGlyph, idx, totalLen, customDistractors) {
        if (Array.isArray(customDistractors) && customDistractors.length >= 2) {
            return customDistractors;
        }
        const CONFUSE = {
            'ب': ['ت', 'ن', 'ث'], 'ت': ['ب', 'ث', 'ن'], 'ث': ['ت', 'ب', 'س'],
            'ن': ['ب', 'ت', 'ي'], 'م': ['ن', 'ع', 'ه'], 'د': ['ذ', 'ر', 'و'],
            'ذ': ['د', 'ز', 'ر'], 'ر': ['ز', 'د', 'و'], 'ز': ['ر', 'ذ', 'و'],
            'ف': ['ق', 'م', 'ب'], 'ق': ['ف', 'ك', 'غ'], 'س': ['ش', 'ص', 'ث'],
            'ش': ['س', 'ض', 'ص'], 'ص': ['ض', 'س', 'ط'], 'ض': ['ص', 'ط', 'د'],
            'ط': ['ظ', 'ت', 'ض'], 'ظ': ['ط', 'ذ', 'ز'], 'ع': ['غ', 'ح', 'م'],
            'غ': ['ع', 'خ', 'ق'], 'ح': ['ج', 'خ', 'ه'], 'ج': ['ح', 'خ', 'ع'],
            'خ': ['ح', 'ج', 'غ'], 'ك': ['ق', 'ل', 'د'], 'ل': ['ا', 'ك', 'ن'],
            'ه': ['ة', 'ح', 'م'], 'ة': ['ت', 'ه', 'ا'], 'و': ['ر', 'ز', 'د'],
            'ي': ['ب', 'ت', 'ن'], 'ا': ['ل', 'د', 'و'], 'أ': ['ع', 'ا', 'ل'],
            'إ': ['ا', 'أ', 'ل'], 'ى': ['ي', 'ا', 'و']
        };
        const pool = CONFUSE[baseChar] || ['ب', 'م', 'د'];
        const hasLeft = posGlyph.endsWith('ـ');
        const hasRight = posGlyph.startsWith('ـ');
        return pool.slice(0, 3).map(ch => {
            const canLeft = !NON_CONNECTORS.has(ch);
            if (hasRight && hasLeft && canLeft) return 'ـ' + ch + 'ـ';
            if (hasRight && (!hasLeft || !canLeft)) return 'ـ' + ch;
            if (!hasRight && hasLeft && canLeft) return ch + 'ـ';
            return ch;
        });
    }

    /**
     * w(word, emoji, audioKey, specs, syllables, opts)
     * spec = [glyph, base, posLabel, connectsLeft, harakaName, role]
     */
    function w(word, emoji, audioKey, specs, syllables, opts) {
        const o = opts || {};
        const letters = specs.map((sp, idx) => {
            const glyph = sp[0];
            const base = sp[1];
            const pos = sp[2];
            const connectsLeft = Boolean(sp[3]);
            const harakaName = sp[4] || 'فتحة';
            const role = sp[5] || 'normal';
            const hMeta = HARAKA_CATALOG[harakaName] || HARAKA_CATALOG['فتحة'];
            return {
                idx,
                glyph,
                base,
                pos,
                connectsLeft,
                harakaName,
                harakaSymbol: hMeta.sym,
                role
            };
        });

        let primaryIdx = typeof o.missingIdx === 'number'
            ? o.missingIdx
            : letters.findIndex(l => l.role === 'target');
        if (primaryIdx < 0) primaryIdx = 0;

        let secondaryIdx = typeof o.missingIdx2 === 'number'
            ? o.missingIdx2
            : (letters.length > 2 ? letters.length - 1 : (primaryIdx === 0 ? 1 : 0));
        if (secondaryIdx === primaryIdx) {
            secondaryIdx = primaryIdx === 0 ? Math.min(1, letters.length - 1) : 0;
        }

        const primaryLetter = letters[primaryIdx];
        const secondaryLetter = letters[secondaryIdx];

        const distractors1 = buildDistractors(primaryLetter.base, primaryLetter.glyph, primaryIdx, letters.length, o.distractors);
        const distractors2 = buildDistractors(secondaryLetter.base, secondaryLetter.glyph, secondaryIdx, letters.length);

        let harakaIdx = typeof o.harakaIdx === 'number'
            ? o.harakaIdx
            : letters.findIndex(l => l.harakaName !== 'مد' && l.role !== 'mad');
        if (harakaIdx < 0) harakaIdx = 0;

        return {
            word,
            emoji,
            audioKey: audioKey || null,
            letters,
            syllables: syllables && syllables.length ? syllables : letters.map(l => l.glyph),
            missing: {
                indices1: [primaryIdx],
                indices2: letters.length >= 2 && primaryIdx !== secondaryIdx ? [primaryIdx, secondaryIdx] : [primaryIdx],
                distractors1,
                distractors2
            },
            harakaTarget: {
                letterIdx: harakaIdx,
                glyphPlain: letters[harakaIdx].base,
                expected: letters[harakaIdx].harakaName
            }
        };
    }

    // ==========================================================================
    // 4. بنك تشريح القراءة الشامل للدروس الـ 46 (منهج قراءتي للصف الأول الابتدائي)
    // ==========================================================================
    const W_BANK = {
        baba: w('بَابَا', '👨', 'letter_d_read_baba', [
            ['بَـ', 'ب', 'أول الكلمة', true, 'فتحة', 'target'],
            ['ـا', 'ا', 'وسط (مد)', false, 'مد', 'mad'],
            ['بَـ', 'ب', 'وسط الكلمة', true, 'فتحة', 'target'],
            ['ـا', 'ا', 'آخر (مد)', false, 'مد', 'mad']
        ], ['بَا', 'بَا'], { missingIdx: 0, missingIdx2: 2 }),

        bab: w('بَابُ', '🚪', 'word_babu', [
            ['بَـ', 'ب', 'أول الكلمة', true, 'فتحة', 'target'],
            ['ـا', 'ا', 'وسط (مد)', false, 'مد', 'mad'],
            ['بُ', 'ب', 'آخر منفصل', false, 'ضمة', 'target']
        ], ['بَا', 'بُ'], { missingIdx: 2, missingIdx2: 0 }),

        booq: w('بُوقُ', '🎺', 'word_booq', [
            ['بُـ', 'ب', 'أول الكلمة', true, 'ضمة', 'target'],
            ['ـو', 'و', 'وسط (مد)', false, 'مد', 'mad'],
            ['قُ', 'ق', 'آخر منفصل', false, 'ضمة', 'normal']
        ], ['بُو', 'قُ'], { missingIdx: 0, missingIdx2: 2 }),

        mama: w('مَامَا', '👩', 'word_mama', [
            ['مَـ', 'م', 'أول الكلمة', true, 'فتحة', 'target'],
            ['ـا', 'ا', 'وسط (مد)', false, 'مد', 'mad'],
            ['مَـ', 'م', 'وسط الكلمة', true, 'فتحة', 'target'],
            ['ـا', 'ا', 'آخر (مد)', false, 'مد', 'mad']
        ], ['مَا', 'مَا'], { missingIdx: 0, missingIdx2: 2 }),

        naam: w('نَامَ', '😴', 'word_naam', [
            ['نَـ', 'ن', 'أول الكلمة', true, 'فتحة', 'normal'],
            ['ـا', 'ا', 'وسط (مد)', false, 'مد', 'mad'],
            ['مَ', 'م', 'آخر منفصل', false, 'فتحة', 'target']
        ], ['نَا', 'مَ'], { missingIdx: 2, missingIdx2: 0 }),

        mazin: w('مَازِنُ', '👦', 'word_mazin', [
            ['مَـ', 'م', 'أول الكلمة', true, 'فتحة', 'target'],
            ['ـا', 'ا', 'وسط (مد)', false, 'مد', 'mad'],
            ['زِ', 'ز', 'وسط الكلمة', false, 'كسرة', 'normal'],
            ['نُ', 'ن', 'آخر منفصل', false, 'ضمة', 'normal']
        ], ['مَا', 'زِ', 'نُ'], { missingIdx: 0, missingIdx2: 2 }),

        dada: w('دَادَا', '👶', 'word_dada', [
            ['دَ', 'د', 'أول الكلمة', false, 'فتحة', 'target'],
            ['ا', 'ا', 'وسط (مد)', false, 'مد', 'mad'],
            ['دَ', 'د', 'وسط الكلمة', false, 'فتحة', 'target'],
            ['ا', 'ا', 'آخر (مد)', false, 'مد', 'mad']
        ], ['دَا', 'دَا'], { missingIdx: 0, missingIdx2: 2 }),

        dar: w('دَارُ', '🏡', 'word_dar', [
            ['دَ', 'د', 'أول الكلمة', false, 'فتحة', 'target'],
            ['ا', 'ا', 'وسط (مد)', false, 'مد', 'mad'],
            ['رُ', 'ر', 'آخر منفصل', false, 'ضمة', 'normal']
        ], ['دَا', 'رُ'], { missingIdx: 0, missingIdx2: 2 }),

        door: w('دُورُ', '🏘️', 'word_door', [
            ['دُ', 'د', 'أول الكلمة', false, 'ضمة', 'target'],
            ['و', 'و', 'وسط (مد)', false, 'مد', 'mad'],
            ['رُ', 'ر', 'آخر منفصل', false, 'ضمة', 'normal']
        ], ['دُو', 'رُ'], { missingIdx: 0, missingIdx2: 1 }),

        dood: w('دُودُ', '🐛', 'word_dood', [
            ['دُ', 'د', 'أول الكلمة', false, 'ضمة', 'target'],
            ['و', 'و', 'وسط (مد)', false, 'مد', 'mad'],
            ['دُ', 'د', 'آخر منفصل', false, 'ضمة', 'target']
        ], ['دُو', 'دُ'], { missingIdx: 2, missingIdx2: 0 }),

        fadi: w('فَادِي', '🧒', 'letter_f_read_fadi', [
            ['فَـ', 'ف', 'أول الكلمة', true, 'فتحة', 'target'],
            ['ـا', 'ا', 'وسط (مد)', false, 'مد', 'mad'],
            ['دِ', 'د', 'وسط الكلمة', false, 'كسرة', 'normal'],
            ['ي', 'ي', 'آخر (مد)', false, 'مد', 'mad']
        ], ['فَا', 'دِي'], { missingIdx: 0, missingIdx2: 2 }),

        mufeed: w('مُفِيدُ', '🌟', 'letter_f_read_mufeed', [
            ['مُـ', 'م', 'أول الكلمة', true, 'ضمة', 'normal'],
            ['ـفِـ', 'ف', 'وسط الكلمة', true, 'كسرة', 'target'],
            ['ـيـ', 'ي', 'وسط (مد)', true, 'مد', 'mad'],
            ['ـدُ', 'د', 'آخر متصل', false, 'ضمة', 'normal']
        ], ['مُ', 'فِي', 'دُ'], { missingIdx: 1, missingIdx2: 0 }),

        fam: w('فَمُ', '👄', 'letter_f_read_fam', [
            ['فَـ', 'ف', 'أول الكلمة', true, 'فتحة', 'target'],
            ['ـمُ', 'م', 'آخر متصل', false, 'ضمة', 'normal']
        ], ['فَ', 'مُ'], { missingIdx: 0, missingIdx2: 1 }),

        reef: w('رِيفُ', '🌾', 'word_reef', [
            ['رِ', 'ر', 'أول الكلمة', false, 'كسرة', 'target'],
            ['يـ', 'ي', 'وسط (مد)', true, 'مد', 'mad'],
            ['ـفُ', 'ف', 'آخر متصل', false, 'ضمة', 'normal']
        ], ['رِي', 'فُ'], { missingIdx: 0, missingIdx2: 2 }),

        reem: w('رِيمُ', '🦌', 'word_reem', [
            ['رِ', 'ر', 'أول الكلمة', false, 'كسرة', 'target'],
            ['يـ', 'ي', 'وسط (مد)', true, 'مد', 'mad'],
            ['ـمُ', 'م', 'آخر متصل', false, 'ضمة', 'normal']
        ], ['رِي', 'مُ'], { missingIdx: 0, missingIdx2: 2 }),

        firas: w('فِرَاسُ', '👦', 'word_firas', [
            ['فِـ', 'ف', 'أول الكلمة', true, 'كسرة', 'normal'],
            ['ـرَ', 'ر', 'وسط الكلمة', false, 'فتحة', 'normal'],
            ['ا', 'ا', 'وسط (مد)', false, 'مد', 'mad'],
            ['سُ', 'س', 'آخر منفصل', false, 'ضمة', 'target']
        ], ['فِ', 'رَا', 'سُ'], { missingIdx: 3, missingIdx2: 0 }),

        mismar: w('مِسْمَارُ', '🔩', null, [
            ['مِـ', 'م', 'أول الكلمة', true, 'كسرة', 'normal'],
            ['ـسْـ', 'س', 'وسط (ساكن)', true, 'سكون', 'target'],
            ['ـمَـ', 'م', 'وسط الكلمة', true, 'فتحة', 'normal'],
            ['ـا', 'ا', 'وسط (مد)', false, 'مد', 'mad'],
            ['رُ', 'ر', 'آخر منفصل', false, 'ضمة', 'normal']
        ], ['مِسْ', 'مَا', 'رُ'], { missingIdx: 1, missingIdx2: 4 }),

        noor: w('نُورُ', '💡', 'word_noor', [
            ['نُـ', 'ن', 'أول الكلمة', true, 'ضمة', 'target'],
            ['ـو', 'و', 'وسط (مد)', false, 'مد', 'mad'],
            ['رُ', 'ر', 'آخر منفصل', false, 'ضمة', 'normal']
        ], ['نُو', 'رُ'], { missingIdx: 0, missingIdx2: 2 }),

        ban: w('بَانُ', '👧', 'word_ban', [
            ['بَـ', 'ب', 'أول الكلمة', true, 'فتحة', 'normal'],
            ['ـا', 'ا', 'وسط (مد)', false, 'مد', 'mad'],
            ['نُ', 'ن', 'آخر منفصل', false, 'ضمة', 'target']
        ], ['بَا', 'نُ'], { missingIdx: 2, missingIdx2: 0 }),

        deena: w('دِينَا', '👧', 'word_deena', [
            ['دِ', 'د', 'أول الكلمة', false, 'كسرة', 'normal'],
            ['يـ', 'ي', 'وسط (مد)', true, 'مد', 'mad'],
            ['ـنَـ', 'ن', 'وسط الكلمة', true, 'فتحة', 'target'],
            ['ـا', 'ا', 'آخر (مد)', false, 'مد', 'mad']
        ], ['دِي', 'نَا'], { missingIdx: 2, missingIdx2: 0 }),

        banat: w('بَنَاتُ', '👭', 'word_banat', [
            ['بَـ', 'ب', 'أول الكلمة', true, 'فتحة', 'normal'],
            ['ـنَـ', 'ن', 'وسط الكلمة', true, 'فتحة', 'normal'],
            ['ـا', 'ا', 'وسط (مد)', false, 'مد', 'mad'],
            ['تُ', 'ت', 'آخر منفصل', false, 'ضمة', 'target']
        ], ['بَ', 'نَا', 'تُ'], { missingIdx: 3, missingIdx2: 1 }),

        kitab: w('كِتَابُ', '📖', 'word_kitab', [
            ['كِـ', 'ك', 'أول الكلمة', true, 'كسرة', 'normal'],
            ['ـتَـ', 'ت', 'وسط الكلمة', true, 'فتحة', 'target'],
            ['ـا', 'ا', 'وسط (مد)', false, 'مد', 'mad'],
            ['بُ', 'ب', 'آخر منفصل', false, 'ضمة', 'normal']
        ], ['كِ', 'تَا', 'بُ'], { missingIdx: 1, missingIdx2: 0 }),

        sarah: w('سَارَةُ', '👩‍🎨', 'word_sarah', [
            ['سَـ', 'س', 'أول الكلمة', true, 'فتحة', 'normal'],
            ['ـا', 'ا', 'وسط (مد)', false, 'مد', 'mad'],
            ['رَ', 'ر', 'وسط الكلمة', false, 'فتحة', 'normal'],
            ['ةُ', 'ة', 'آخر منفصل', false, 'ضمة', 'target']
        ], ['سَا', 'رَ', 'ةُ'], { missingIdx: 3, missingIdx2: 0 }),

        maktaba: w('مَكْتَبَةُ', '🏫', 'word_maktaba', [
            ['مَـ', 'م', 'أول الكلمة', true, 'فتحة', 'normal'],
            ['ـكْـ', 'ك', 'وسط (ساكن)', true, 'سكون', 'normal'],
            ['ـتَـ', 'ت', 'وسط الكلمة', true, 'فتحة', 'normal'],
            ['ـبَـ', 'ب', 'وسط الكلمة', true, 'فتحة', 'normal'],
            ['ـةُ', 'ة', 'آخر متصل', false, 'ضمة', 'target']
        ], ['مَكْ', 'تَ', 'بَ', 'ةُ'], { missingIdx: 4, missingIdx2: 2 }),

        ward: w('وَرْدٌ', '🌹', 'word_ward', [
            ['وَ', 'و', 'أول الكلمة', false, 'فتحة', 'normal'],
            ['رْ', 'ر', 'وسط (ساكن)', false, 'سكون', 'normal'],
            ['دٌ', 'د', 'آخر (تنوين)', false, 'تنوين ضم', 'target']
        ], ['وَرْ', 'دٌ'], { missingIdx: 2, missingIdx2: 0, harakaIdx: 2 }),

        qalam: w('قَلَمٌ', '✏️', 'word_qalam', [
            ['قَـ', 'ق', 'أول الكلمة', true, 'فتحة', 'normal'],
            ['ـلَـ', 'ل', 'وسط الكلمة', true, 'فتحة', 'normal'],
            ['ـمٌ', 'م', 'آخر (تنوين)', false, 'تنوين ضم', 'target']
        ], ['قَ', 'لَ', 'مٌ'], { missingIdx: 2, missingIdx2: 0, harakaIdx: 2 }),

        batt: w('بَطٌّ', '🦆', 'word_batt', [
            ['بَـ', 'ب', 'أول الكلمة', true, 'فتحة', 'normal'],
            ['ـطٌّ', 'ط', 'آخر مشدد', false, 'شدة', 'target']
        ], ['بَطْ', 'طٌ'], { missingIdx: 1, missingIdx2: 0, harakaIdx: 1 }),

        matar: w('مَطَرُ', '🌧️', 'word_matar', [
            ['مَـ', 'م', 'أول الكلمة', true, 'فتحة', 'normal'],
            ['ـطَـ', 'ط', 'وسط الكلمة', true, 'فتحة', 'target'],
            ['ـرُ', 'ر', 'آخر منفصل', false, 'ضمة', 'normal']
        ], ['مَ', 'طَ', 'رُ'], { missingIdx: 1, missingIdx2: 0 }),

        tuyoor: w('طُيُورُ', '🐦', 'word_tuyoor', [
            ['طُـ', 'ط', 'أول الكلمة', true, 'ضمة', 'target'],
            ['ـيُـ', 'ي', 'وسط الكلمة', true, 'ضمة', 'normal'],
            ['ـو', 'و', 'وسط (مد)', false, 'مد', 'mad'],
            ['رُ', 'ر', 'آخر منفصل', false, 'ضمة', 'normal']
        ], ['طُ', 'يُو', 'رُ'], { missingIdx: 0, missingIdx2: 3 }),

        manaf: w('مَنَافُ', '🏡', 'word_manaf', [
            ['مَـ', 'م', 'أول الكلمة', true, 'فتحة', 'normal'],
            ['ـنَـ', 'ن', 'وسط الكلمة', true, 'فتحة', 'normal'],
            ['ـا', 'ا', 'وسط (مد)', false, 'مد', 'mad'],
            ['فُ', 'ف', 'آخر منفصل', false, 'ضمة', 'target']
        ], ['مَ', 'نَا', 'فُ'], { missingIdx: 3, missingIdx2: 1 }),

        baqar: w('بَقَرُ', '🐄', 'word_baqar', [
            ['بَـ', 'ب', 'أول الكلمة', true, 'فتحة', 'normal'],
            ['ـقَـ', 'ق', 'وسط الكلمة', true, 'فتحة', 'target'],
            ['ـرُ', 'ر', 'آخر منفصل', false, 'ضمة', 'normal']
        ], ['بَ', 'قَ', 'رُ'], { missingIdx: 1, missingIdx2: 0 }),

        nadeem: w('نَدِيمُ', '🎺', 'word_nadeem', [
            ['نَـ', 'ن', 'أول الكلمة', true, 'فتحة', 'normal'],
            ['ـدِ', 'د', 'وسط الكلمة', false, 'كسرة', 'normal'],
            ['يـ', 'ي', 'وسط (مد)', true, 'مد', 'mad'],
            ['ـمُ', 'م', 'آخر متصل', false, 'ضمة', 'target']
        ], ['نَ', 'دِي', 'مُ'], { missingIdx: 0, missingIdx2: 3 }),

        nabeel: w('نَبِيلُ', '🥛', 'word_nabeel', [
            ['نَـ', 'ن', 'أول الكلمة', true, 'فتحة', 'normal'],
            ['ـبِـ', 'ب', 'وسط الكلمة', true, 'كسرة', 'normal'],
            ['ـيـ', 'ي', 'وسط (مد)', true, 'مد', 'mad'],
            ['ـلُ', 'ل', 'آخر متصل', false, 'ضمة', 'target']
        ], ['نَ', 'بِي', 'لُ'], { missingIdx: 3, missingIdx2: 0 }),

        alam: w('عَلَمُ', '🇮🇶', 'word_alam', [
            ['عَـ', 'ع', 'أول الكلمة', true, 'فتحة', 'target'],
            ['ـلَـ', 'ل', 'وسط الكلمة', true, 'فتحة', 'normal'],
            ['ـمُ', 'م', 'آخر متصل', false, 'ضمة', 'normal']
        ], ['عَ', 'لَ', 'مُ'], { missingIdx: 0, missingIdx2: 1 }),

        salah: w('صَلَاحُ', '🧑‍🌾', 'word_salah', [
            ['صَـ', 'ص', 'أول الكلمة', true, 'فتحة', 'target'],
            ['ـلَـ', 'ل', 'وسط الكلمة', true, 'فتحة', 'normal'],
            ['ـا', 'ا', 'وسط (مد)', false, 'مد', 'mad'],
            ['حُ', 'ح', 'آخر منفصل', false, 'ضمة', 'target']
        ], ['صَ', 'لَا', 'حُ'], { missingIdx: 3, missingIdx2: 0 }),

        fallah: w('فَلَّاحُ', '🌾', 'word_fallah', [
            ['فَـ', 'ف', 'أول الكلمة', true, 'فتحة', 'normal'],
            ['ـلَّـ', 'ل', 'وسط مشدد', true, 'شدة', 'special'],
            ['ـا', 'ا', 'وسط (مد)', false, 'مد', 'mad'],
            ['حُ', 'ح', 'آخر منفصل', false, 'ضمة', 'target']
        ], ['فَلْ', 'لَا', 'حُ'], { missingIdx: 3, missingIdx2: 0, harakaIdx: 1 }),

        haql: w('حَقْلُ', '🌱', 'word_haql', [
            ['حَـ', 'ح', 'أول الكلمة', true, 'فتحة', 'target'],
            ['ـقْـ', 'ق', 'وسط (ساكن)', true, 'سكون', 'normal'],
            ['ـلُ', 'ل', 'آخر متصل', false, 'ضمة', 'normal']
        ], ['حَقْ', 'لُ'], { missingIdx: 0, missingIdx2: 1 }),

        shurti: w('شُرْطِيُّ', '👮', 'word_shurti', [
            ['شُـ', 'ش', 'أول الكلمة', true, 'ضمة', 'target'],
            ['ـرْ', 'ر', 'وسط (ساكن)', false, 'سكون', 'normal'],
            ['طِـ', 'ط', 'وسط الكلمة', true, 'كسرة', 'normal'],
            ['ـيُّ', 'ي', 'آخر مشدد', false, 'شدة', 'special']
        ], ['شُرْ', 'طِيْ', 'يُ'], { missingIdx: 0, missingIdx2: 2 }),

        muroor: w('مُرُورُ', '🚦', 'word_muroor', [
            ['مُـ', 'م', 'أول الكلمة', true, 'ضمة', 'normal'],
            ['ـرُ', 'ر', 'وسط الكلمة', false, 'ضمة', 'normal'],
            ['و', 'و', 'وسط (مد)', false, 'مد', 'mad'],
            ['رُ', 'ر', 'آخر منفصل', false, 'ضمة', 'target']
        ], ['مُ', 'رُو', 'رُ'], { missingIdx: 0, missingIdx2: 3 }),

        mizan: w('مِيزَانُ', '⚖️', 'word_mizan', [
            ['مِـ', 'م', 'أول الكلمة', true, 'كسرة', 'normal'],
            ['ـيـ', 'ي', 'وسط (مد)', true, 'مد', 'mad'],
            ['ـزَ', 'ز', 'وسط الكلمة', false, 'فتحة', 'target'],
            ['ا', 'ا', 'وسط (مد)', false, 'مد', 'mad'],
            ['نُ', 'ن', 'آخر منفصل', false, 'ضمة', 'normal']
        ], ['مِي', 'زَا', 'نُ'], { missingIdx: 2, missingIdx2: 4 }),

        wazz: w('وَزُّ', '🦢', 'word_wazz', [
            ['وَ', 'و', 'أول الكلمة', false, 'فتحة', 'normal'],
            ['زُّ', 'ز', 'آخر مشدد', false, 'شدة', 'target']
        ], ['وَزْ', 'زُ'], { missingIdx: 1, missingIdx2: 0, harakaIdx: 1 }),

        zoraq: w('زَوْرَقُ', '⛵', 'word_zoraq', [
            ['زَ', 'ز', 'أول الكلمة', false, 'فتحة', 'target'],
            ['وْ', 'و', 'وسط (ساكن)', false, 'سكون', 'normal'],
            ['رَ', 'ر', 'وسط الكلمة', false, 'فتحة', 'normal'],
            ['قُ', 'ق', 'آخر منفصل', false, 'ضمة', 'normal']
        ], ['زَوْ', 'رَ', 'قُ'], { missingIdx: 0, missingIdx2: 3 }),

        jamal: w('جَمَلُ', '🐪', 'word_jamal', [
            ['جَـ', 'ج', 'أول الكلمة', true, 'فتحة', 'target'],
            ['ـمَـ', 'م', 'وسط الكلمة', true, 'فتحة', 'normal'],
            ['ـلُ', 'ل', 'آخر متصل', false, 'ضمة', 'normal']
        ], ['جَ', 'مَ', 'لُ'], { missingIdx: 0, missingIdx2: 2 }),

        jaddi: w('جَدِّي', '👴', 'word_jaddi', [
            ['جَـ', 'ج', 'أول الكلمة', true, 'فتحة', 'target'],
            ['ـدِّ', 'د', 'وسط مشدد', false, 'شدة', 'special'],
            ['ي', 'ي', 'آخر (مد)', false, 'مد', 'mad']
        ], ['جَدْ', 'دِي'], { missingIdx: 0, missingIdx2: 1, harakaIdx: 1 }),

        tayyarah: w('طَيَّارَةُ', '✈️', 'word_tayyarah', [
            ['طَـ', 'ط', 'أول الكلمة', true, 'فتحة', 'normal'],
            ['ـيَّـ', 'ي', 'وسط مشدد', true, 'شدة', 'special'],
            ['ـا', 'ا', 'وسط (مد)', false, 'مد', 'mad'],
            ['رَ', 'ر', 'وسط الكلمة', false, 'فتحة', 'normal'],
            ['ةُ', 'ة', 'آخر منفصل', false, 'ضمة', 'target']
        ], ['طَيْ', 'يَا', 'رَ', 'ةُ'], { missingIdx: 0, missingIdx2: 4, harakaIdx: 1 }),

        bilad: w('بِلَادُ', '🌍', 'word_bilad', [
            ['بِـ', 'ب', 'أول الكلمة', true, 'كسرة', 'normal'],
            ['ـلَـ', 'ل', 'وسط الكلمة', true, 'فتحة', 'normal'],
            ['ـا', 'ا', 'وسط (مد)', false, 'مد', 'mad'],
            ['دُ', 'د', 'آخر منفصل', false, 'ضمة', 'normal']
        ], ['بِ', 'لَا', 'دُ'], { missingIdx: 1, missingIdx2: 0 }),

        hawdh: w('حَوْضُ', '🏊', 'word_hawdh', [
            ['حَـ', 'ح', 'أول الكلمة', true, 'فتحة', 'normal'],
            ['ـوْ', 'و', 'وسط (ساكن)', false, 'سكون', 'normal'],
            ['ضُ', 'ض', 'آخر منفصل', false, 'ضمة', 'target']
        ], ['حَوْ', 'ضُ'], { missingIdx: 2, missingIdx2: 0 }),

        khayma: w('خَيْمَةُ', '⛺', 'word_khayma', [
            ['خَـ', 'خ', 'أول الكلمة', true, 'فتحة', 'target'],
            ['ـيْـ', 'ي', 'وسط (ساكن)', true, 'سكون', 'normal'],
            ['ـمَـ', 'م', 'وسط الكلمة', true, 'فتحة', 'normal'],
            ['ـةُ', 'ة', 'آخر متصل', false, 'ضمة', 'special']
        ], ['خَيْ', 'مَ', 'ةُ'], { missingIdx: 0, missingIdx2: 3 }),

        nakhl: w('نَخْلُ', '🌴', 'word_nakhl', [
            ['نَـ', 'ن', 'أول الكلمة', true, 'فتحة', 'normal'],
            ['ـخْـ', 'خ', 'وسط (ساكن)', true, 'سكون', 'target'],
            ['ـلُ', 'ل', 'آخر متصل', false, 'ضمة', 'normal']
        ], ['نَخْ', 'لُ'], { missingIdx: 1, missingIdx2: 0 }),

        athath: w('أَثَاثُ', '🛋️', 'word_athath', [
            ['أَ', 'أ', 'أول (همزة)', false, 'فتحة', 'normal'],
            ['ثَـ', 'ث', 'وسط الكلمة', true, 'فتحة', 'target'],
            ['ـا', 'ا', 'وسط (مد)', false, 'مد', 'mad'],
            ['ثُ', 'ث', 'آخر منفصل', false, 'ضمة', 'target']
        ], ['أَ', 'ثَا', 'ثُ'], { missingIdx: 1, missingIdx2: 3 }),

        dari: w('دَارِي', '🏡', 'word_dari', [
            ['دَ', 'د', 'أول الكلمة', false, 'فتحة', 'normal'],
            ['ا', 'ا', 'وسط (مد)', false, 'مد', 'mad'],
            ['رِ', 'ر', 'وسط الكلمة', false, 'كسرة', 'normal'],
            ['ي', 'ي', 'آخر (مد)', false, 'مد', 'mad']
        ], ['دَا', 'رِي'], { missingIdx: 0, missingIdx2: 2 }),

        ghazal: w('غَزَالُ', '🦌', 'word_ghazal', [
            ['غَـ', 'غ', 'أول الكلمة', true, 'فتحة', 'target'],
            ['ـزَ', 'ز', 'وسط الكلمة', false, 'فتحة', 'normal'],
            ['ا', 'ا', 'وسط (مد)', false, 'مد', 'mad'],
            ['لُ', 'ل', 'آخر منفصل', false, 'ضمة', 'normal']
        ], ['غَ', 'زَا', 'لُ'], { missingIdx: 0, missingIdx2: 3 }),

        ghurab: w('غُرَابُ', '🐦‍⬛', 'word_ghurab', [
            ['غُـ', 'غ', 'أول الكلمة', true, 'ضمة', 'target'],
            ['ـرَ', 'ر', 'وسط الكلمة', false, 'فتحة', 'normal'],
            ['ا', 'ا', 'وسط (مد)', false, 'مد', 'mad'],
            ['بُ', 'ب', 'آخر منفصل', false, 'ضمة', 'normal']
        ], ['غُ', 'رَا', 'بُ'], { missingIdx: 0, missingIdx2: 3 }),

        hilal: w('هِلَالُ', '🌙', 'word_hilal', [
            ['هِـ', 'ه', 'أول الكلمة', true, 'كسرة', 'target'],
            ['ـلَـ', 'ل', 'وسط الكلمة', true, 'فتحة', 'normal'],
            ['ـا', 'ا', 'وسط (مد)', false, 'مد', 'mad'],
            ['لُ', 'ل', 'آخر منفصل', false, 'ضمة', 'normal']
        ], ['هِ', 'لَا', 'لُ'], { missingIdx: 0, missingIdx2: 3 }),

        ustadh: w('أُسْتَاذُ', '👨‍🏫', 'word_ustadh', [
            ['أُ', 'أ', 'أول (همزة)', false, 'ضمة', 'normal'],
            ['سْـ', 'س', 'وسط (ساكن)', true, 'سكون', 'normal'],
            ['ـتَـ', 'ت', 'وسط الكلمة', true, 'فتحة', 'normal'],
            ['ـا', 'ا', 'وسط (مد)', false, 'مد', 'mad'],
            ['ذُ', 'ذ', 'آخر منفصل', false, 'ضمة', 'target']
        ], ['أُسْ', 'تَا', 'ذُ'], { missingIdx: 4, missingIdx2: 0 }),

        dhubab: w('ذُبَابُ', '🪰', 'word_dhubab', [
            ['ذُ', 'ذ', 'أول الكلمة', false, 'ضمة', 'target'],
            ['بَـ', 'ب', 'وسط الكلمة', true, 'فتحة', 'normal'],
            ['ـا', 'ا', 'وسط (مد)', false, 'مد', 'mad'],
            ['بُ', 'ب', 'آخر منفصل', false, 'ضمة', 'normal']
        ], ['ذُ', 'بَا', 'بُ'], { missingIdx: 0, missingIdx2: 3 }),

        natheef: w('نَظِيفُ', '✨', 'word_natheef', [
            ['نَـ', 'ن', 'أول الكلمة', true, 'فتحة', 'normal'],
            ['ـظِـ', 'ظ', 'وسط الكلمة', true, 'كسرة', 'target'],
            ['ـيـ', 'ي', 'وسط (مد)', true, 'مد', 'mad'],
            ['ـفُ', 'ف', 'آخر متصل', false, 'ضمة', 'normal']
        ], ['نَ', 'ظِي', 'فُ'], { missingIdx: 1, missingIdx2: 0 }),

        mahfooth: w('مَحْفُوظُ', '🧒', 'word_mahfooth', [
            ['مَـ', 'م', 'أول الكلمة', true, 'فتحة', 'normal'],
            ['ـحْـ', 'ح', 'وسط (ساكن)', true, 'سكون', 'normal'],
            ['ـفُـ', 'ف', 'وسط الكلمة', true, 'ضمة', 'normal'],
            ['ـو', 'و', 'وسط (مد)', false, 'مد', 'mad'],
            ['ظُ', 'ظ', 'آخر منفصل', false, 'ضمة', 'target']
        ], ['مَحْ', 'فُو', 'ظُ'], { missingIdx: 4, missingIdx2: 0 }),

        qitar: w('قِطَارُ', '🚂', 'word_qitar', [
            ['قِـ', 'ق', 'أول الكلمة', true, 'كسرة', 'normal'],
            ['ـطَـ', 'ط', 'وسط الكلمة', true, 'فتحة', 'target'],
            ['ـا', 'ا', 'وسط (مد)', false, 'مد', 'mad'],
            ['رُ', 'ر', 'آخر منفصل', false, 'ضمة', 'normal']
        ], ['قِ', 'طَا', 'رُ'], { missingIdx: 1, missingIdx2: 0 }),

        shams: w('الشَّمْسُ', '☀️', 'lam_word_ashams', [
            ['ا', 'ا', 'أول (همزة وصل)', false, 'مد', 'normal'],
            ['لـ', 'ل', 'لام شمسية', true, 'لام شمسية', 'special'],
            ['ـشَّـ', 'ش', 'حرف مشدد', true, 'شدة', 'target'],
            ['ـمْـ', 'م', 'وسط (ساكن)', true, 'سكون', 'normal'],
            ['ـسُ', 'س', 'آخر متصل', false, 'ضمة', 'normal']
        ], ['اَلشَّمْ', 'سُ'], { missingIdx: 2, missingIdx2: 1, harakaIdx: 2 }),

        qamar: w('الْقَمَرُ', '🌙', 'lam_word_alqamar', [
            ['ا', 'ا', 'أول (همزة وصل)', false, 'مد', 'normal'],
            ['لْـ', 'ل', 'لام قمرية', true, 'سكون', 'target'],
            ['ـقَـ', 'ق', 'وسط الكلمة', true, 'فتحة', 'normal'],
            ['ـمَـ', 'م', 'وسط الكلمة', true, 'فتحة', 'normal'],
            ['ـرُ', 'ر', 'آخر متصل', false, 'ضمة', 'normal']
        ], ['اَلْـ', 'قَ', 'مَ', 'رُ'], { missingIdx: 1, missingIdx2: 2, harakaIdx: 1 }),

        tariq: w('طَارِقُ', '👦', 'word_tariq', [
            ['طَـ', 'ط', 'أول الكلمة', true, 'فتحة', 'target'],
            ['ـا', 'ا', 'وسط (مد)', false, 'مد', 'mad'],
            ['رِ', 'ر', 'وسط الكلمة', false, 'كسرة', 'normal'],
            ['قُ', 'ق', 'آخر منفصل', false, 'ضمة', 'normal']
        ], ['طَا', 'رِ', 'قُ'], { missingIdx: 0, missingIdx2: 3 }),

        tayyar: w('طَيَّارُ', '👨‍✈️', 'word_tayyar', [
            ['طَـ', 'ط', 'أول الكلمة', true, 'فتحة', 'normal'],
            ['ـيَّـ', 'ي', 'وسط مشدد', true, 'شدة', 'special'],
            ['ـا', 'ا', 'وسط (مد)', false, 'مد', 'mad'],
            ['رُ', 'ر', 'آخر منفصل', false, 'ضمة', 'normal']
        ], ['طَيْ', 'يَا', 'رُ'], { missingIdx: 1, missingIdx2: 0, harakaIdx: 1 }),

        nameer: w('نَمِيرُ', '🧒', 'word_nameer', [
            ['نَـ', 'ن', 'أول الكلمة', true, 'فتحة', 'normal'],
            ['ـمِـ', 'م', 'وسط الكلمة', true, 'كسرة', 'normal'],
            ['ـيـ', 'ي', 'وسط (مد)', true, 'مد', 'mad'],
            ['ـرُ', 'ر', 'آخر متصل', false, 'ضمة', 'normal']
        ], ['نَ', 'مِي', 'رُ'], { missingIdx: 0, missingIdx2: 3 }),

        qaddouri: w('قَدُّورِي', '⚖️', 'word_qaddouri', [
            ['قَـ', 'ق', 'أول الكلمة', true, 'فتحة', 'normal'],
            ['ـدُّ', 'د', 'وسط مشدد', false, 'شدة', 'special'],
            ['و', 'و', 'وسط (مد)', false, 'مد', 'mad'],
            ['رِ', 'ر', 'وسط الكلمة', false, 'كسرة', 'normal'],
            ['ي', 'ي', 'آخر (مد)', false, 'مد', 'mad']
        ], ['قَدْ', 'دُو', 'رِي'], { missingIdx: 1, missingIdx2: 0, harakaIdx: 1 }),

        wazzan: w('وَزَّانُ', '⚖️', 'word_wazzan', [
            ['وَ', 'و', 'أول الكلمة', false, 'فتحة', 'normal'],
            ['زَّ', 'ز', 'وسط مشدد', false, 'شدة', 'target'],
            ['ا', 'ا', 'وسط (مد)', false, 'مد', 'mad'],
            ['نُ', 'ن', 'آخر منفصل', false, 'ضمة', 'normal']
        ], ['وَزْ', 'زَا', 'نُ'], { missingIdx: 1, missingIdx2: 3, harakaIdx: 1 }),

        salma: w('سَلْمَى', '👧', 'word_salma', [
            ['سَـ', 'س', 'أول الكلمة', true, 'فتحة', 'normal'],
            ['ـلْـ', 'ل', 'وسط (ساكن)', true, 'سكون', 'normal'],
            ['ـمَـ', 'م', 'وسط الكلمة', true, 'فتحة', 'normal'],
            ['ـى', 'ى', 'آخر (مد)', false, 'مد', 'mad']
        ], ['سَلْ', 'مَى'], { missingIdx: 3, missingIdx2: 0 }),

        muntadhar: w('مُنْتَظَرُ', '👦', 'word_muntadhar', [
            ['مُـ', 'م', 'أول الكلمة', true, 'ضمة', 'normal'],
            ['ـنْـ', 'ن', 'وسط (ساكن)', true, 'سكون', 'normal'],
            ['ـتَـ', 'ت', 'وسط الكلمة', true, 'فتحة', 'normal'],
            ['ـظَـ', 'ظ', 'وسط الكلمة', true, 'فتحة', 'target'],
            ['ـرُ', 'ر', 'آخر منفصل', false, 'ضمة', 'normal']
        ], ['مُنْ', 'تَ', 'ظَ', 'رُ'], { missingIdx: 3, missingIdx2: 0 }),

        himar: w('حِمَارُ', '🐴', 'word_himar', [
            ['حِـ', 'ح', 'أول الكلمة', true, 'كسرة', 'target'],
            ['ـمَـ', 'م', 'وسط الكلمة', true, 'فتحة', 'normal'],
            ['ـا', 'ا', 'وسط (مد)', false, 'مد', 'mad'],
            ['رُ', 'ر', 'آخر منفصل', false, 'ضمة', 'normal']
        ], ['حِ', 'مَا', 'رُ'], { missingIdx: 0, missingIdx2: 3 }),

        sabeel: w('سَبِيلُ', '💧', 'word_sabeel', [
            ['سَـ', 'س', 'أول الكلمة', true, 'فتحة', 'normal'],
            ['ـبِـ', 'ب', 'وسط الكلمة', true, 'كسرة', 'normal'],
            ['ـيـ', 'ي', 'وسط (مد)', true, 'مد', 'mad'],
            ['ـلُ', 'ل', 'آخر متصل', false, 'ضمة', 'normal']
        ], ['سَ', 'بِي', 'لُ'], { missingIdx: 1, missingIdx2: 3 }),

        samak: w('سَمَكُ', '🐟', null, [
            ['سَـ', 'س', 'أول الكلمة', true, 'فتحة', 'target'],
            ['ـمَـ', 'م', 'وسط الكلمة', true, 'فتحة', 'normal'],
            ['ـكُ', 'ك', 'آخر متصل', false, 'ضمة', 'normal']
        ], ['سَ', 'مَ', 'كُ'], { missingIdx: 0, missingIdx2: 2 }),

        nahr: w('نَهْرُ', '🌊', null, [
            ['نَـ', 'ن', 'أول الكلمة', true, 'فتحة', 'normal'],
            ['ـهْـ', 'ه', 'وسط (ساكن)', true, 'سكون', 'target'],
            ['ـرُ', 'ر', 'آخر متصل', false, 'ضمة', 'normal']
        ], ['نَهْ', 'رُ'], { missingIdx: 1, missingIdx2: 0 }),

        shams_short: w('شَمْسُ', '☀️', null, [
            ['شَـ', 'ش', 'أول الكلمة', true, 'فتحة', 'target'],
            ['ـمْـ', 'م', 'وسط (ساكن)', true, 'سكون', 'normal'],
            ['ـسُ', 'س', 'آخر متصل', false, 'ضمة', 'normal']
        ], ['شَمْ', 'سُ'], { missingIdx: 0, missingIdx2: 2 }),

        amal: w('أَمَلُ', '🌸', null, [
            ['أَ', 'أ', 'أول (همزة)', false, 'فتحة', 'target'],
            ['مَـ', 'م', 'وسط الكلمة', true, 'فتحة', 'normal'],
            ['ـلُ', 'ل', 'آخر متصل', false, 'ضمة', 'normal']
        ], ['أَ', 'مَ', 'لُ'], { missingIdx: 0, missingIdx2: 2 }),

        bayt: w('بَيْتُ', '🏠', null, [
            ['بَـ', 'ب', 'أول الكلمة', true, 'فتحة', 'normal'],
            ['ـيْـ', 'ي', 'وسط (ساكن)', true, 'سكون', 'normal'],
            ['ـتُ', 'ت', 'آخر متصل', false, 'ضمة', 'normal']
        ], ['بَيْ', 'تُ'], { missingIdx: 0, missingIdx2: 2 }),

        usra: w('أُسْرَةُ', '👨‍👩‍👧', null, [
            ['أُ', 'أ', 'أول (همزة)', false, 'ضمة', 'target'],
            ['سْـ', 'س', 'وسط (ساكن)', true, 'سكون', 'normal'],
            ['ـرَ', 'ر', 'وسط الكلمة', false, 'فتحة', 'normal'],
            ['ةُ', 'ة', 'آخر منفصل', false, 'ضمة', 'special']
        ], ['أُسْ', 'رَ', 'ةُ'], { missingIdx: 0, missingIdx2: 3 })
    };

    const DEFAULT_SORT_DECK = {
        title: 'اسحب كل بطاقة إلى السلة المناسبة',
        baskets: [
            { label: 'حرف متحرك (بَـ / دُ)', icon: '🎵' },
            { label: 'مد طويل (بَا / دُو)', icon: '🚀' }
        ],
        items: [
            { label: 'بَـ', basketIdx: 0 },
            { label: 'بَا', basketIdx: 1 },
            { label: 'دُ', basketIdx: 0 },
            { label: 'دُو', basketIdx: 1 }
        ]
    };

    function makeSort(title, b0, b1, items) {
        return { title, baskets: [b0, b1], items };
    }

    const LESSON_ANATOMY_BANK = {
        // --- التهيئة والاستعداد ---
        'tab-lesson1': {
            title: 'تشريح كلمات نشيد البطة والماء',
            subtitle: 'اسحب الحرف الناقص وركّب مقاطع كلمات النهر والبطة والسمكة',
            unitLabel: 'التهيئة والاستعداد',
            focusChar: 'ب',
            words: [W_BANK.batt, W_BANK.samak, W_BANK.nahr],
            sortDeck: makeSort('فرز كائنات النهر والأشياء', { label: 'في النهر', icon: '🦆' }, { label: 'في السماء', icon: '☀️' }, [
                { label: '🦆 بَطّ', basketIdx: 0 }, { label: '🐟 سَمَك', basketIdx: 0 },
                { label: '☀️ شَمْس', basketIdx: 1 }, { label: '🐦 طُيُور', basketIdx: 1 }
            ])
        },
        'tab-act4': {
            title: 'تشريح كلمات يومي في الصباح',
            subtitle: 'أكمل حروف الكلمات الصباحية واسحب الحركة فوق الحرف',
            unitLabel: 'التهيئة والاستعداد',
            focusChar: 'أ',
            words: [W_BANK.naam, W_BANK.maktaba, W_BANK.bayt],
            sortDeck: makeSort('الصباح والمدرسة', { label: 'في البيت', icon: '🏠' }, { label: 'في المدرسة', icon: '🏫' }, [
                { label: '🛏️ نَامَ', basketIdx: 0 }, { label: '🏠 بَيْت', basketIdx: 0 },
                { label: '🏫 مَكْتَبَة', basketIdx: 1 }, { label: '✏️ قَلَم', basketIdx: 1 }
            ])
        },
        'tab-act5_diff': {
            title: 'التمييز البصري وتشريح الكلمات المتشابهة',
            subtitle: 'تعرّف الفروق بين الحروف المتقاربة بسحب الحرف المناسب إلى الفراغ',
            unitLabel: 'التهيئة والاستعداد',
            focusChar: 'ق',
            words: [W_BANK.qalam, W_BANK.kitab, W_BANK.batt],
            sortDeck: makeSort('تصنيف الأدوات والطيور', { label: 'أدوات الدراسة', icon: '✏️' }, { label: 'طيور وحيوانات', icon: '🦆' }, [
                { label: '✏️ قَلَم', basketIdx: 0 }, { label: '📖 كِتَاب', basketIdx: 0 },
                { label: '🦆 بَطّ', basketIdx: 1 }, { label: '🦢 وَزّ', basketIdx: 1 }
            ])
        },
        'tab-act6': {
            title: 'الأقصر والأطول في الأصوات والكلمات',
            subtitle: 'قارن بين الكلمة القصيرة والطويلة واسحب الحرف الناقص',
            unitLabel: 'التهيئة والاستعداد',
            focusChar: 'ا',
            words: [W_BANK.fam, W_BANK.qalam, W_BANK.qitar],
            sortDeck: makeSort('كلمة قصيرة أم طويلة؟', { label: 'كلمة قصيرة', icon: '🔹' }, { label: 'كلمة طويلة', icon: '📏' }, [
                { label: '👄 فَم', basketIdx: 0 }, { label: '🦆 بَطّ', basketIdx: 0 },
                { label: '🚂 قِطَار', basketIdx: 1 }, { label: '🏫 مَكْتَبَة', basketIdx: 1 }
            ])
        },
        'tab-act7': {
            title: 'المفاهيم المكانية وتشريح الكلمات',
            subtitle: 'أميز فوق وتحت وأمام وخلف مع تركيب كلمات البيت والكتاب',
            unitLabel: 'التهيئة والاستعداد',
            focusChar: 'ف',
            words: [W_BANK.kitab, W_BANK.qalam, W_BANK.bayt],
            sortDeck: makeSort('فرز المواقع المكانية', { label: 'فَوْقَ الطاولة', icon: '⬆️' }, { label: 'تَحْتَ الطاولة', icon: '⬇️' }, [
                { label: '📖 كِتَاب فَوْقَ', basketIdx: 0 }, { label: '✏️ قَلَم فَوْقَ', basketIdx: 0 },
                { label: '⚽ كُرَة تَحْتَ', basketIdx: 1 }, { label: '🎒 حَقِيبَة تَحْتَ', basketIdx: 1 }
            ])
        },
        'tab-act8': {
            title: 'الاتجاهات يمين ويسار وتشريح الحروف',
            subtitle: 'تعلّم اتجاه القراءة العربية من اليمين إلى اليسار بسحب المقاطع',
            unitLabel: 'التهيئة والاستعداد',
            focusChar: 'ر',
            words: [W_BANK.dar, W_BANK.bab, W_BANK.ward],
            sortDeck: makeSort('اتجاه الحرف في الكلمة', { label: 'أول الكلمة (يمين)', icon: '➡️' }, { label: 'آخر الكلمة (يسار)', icon: '⬅️' }, [
                { label: 'دَ (دَار)', basketIdx: 0 }, { label: 'بَـ (بَاب)', basketIdx: 0 },
                { label: 'رُ (دَار)', basketIdx: 1 }, { label: 'ـبُ (بَاب)', basketIdx: 1 }
            ])
        },

        // --- حروف المد ---
        'tab-act5': {
            title: 'تشريح صوت المد بالألف (ا ، ى)',
            subtitle: 'اسحب حرف المد بالألف إلى مكانه في الكلمات وافرز المد عن القصير',
            unitLabel: 'حروف المد الأساسية',
            focusChar: 'ا',
            words: [W_BANK.baba, W_BANK.dar, W_BANK.salma],
            sortDeck: makeSort('مد بالألف (ا) أم ألف مقصورة (ى)؟', { label: 'مد بالألف (ـا / ا)', icon: '🅰️' }, { label: 'ألف مقصورة (ـى)', icon: '🌙' }, [
                { label: 'بَابَا', basketIdx: 0 }, { label: 'دَارُ', basketIdx: 0 },
                { label: 'سَلْمَى', basketIdx: 1 }, { label: 'مُوسَى', basketIdx: 1 }
            ])
        },
        'tab-vowel_w': {
            title: 'تشريح صوت المد بالواو (و)',
            subtitle: 'اسحب مد الواو المضموم (ـو) إلى فراغات الكلمات وركّب مقاطعها',
            unitLabel: 'حروف المد الأساسية',
            focusChar: 'و',
            words: [W_BANK.noor, W_BANK.door, W_BANK.booq],
            sortDeck: makeSort('حركة قصيرة (ضمة) أم مد بالواو؟', { label: 'ضمة قصيرة (ـُ)', icon: '🔸' }, { label: 'مد بالواو (ـو)', icon: '💨' }, [
                { label: 'دُ', basketIdx: 0 }, { label: 'بُـ', basketIdx: 0 },
                { label: 'دُو', basketIdx: 1 }, { label: 'نُو', basketIdx: 1 }
            ])
        },
        'tab-vowel_y': {
            title: 'تشريح صوت المد بالياء (يـ ، ي)',
            subtitle: 'اسحب حرف المد بالياء إلى الفراغ وميّز الكسرة عن مد الياء',
            unitLabel: 'حروف المد الأساسية',
            focusChar: 'ي',
            words: [W_BANK.reem, W_BANK.fadi, W_BANK.dari],
            sortDeck: makeSort('كسرة قصيرة أم مد بالياء؟', { label: 'كسرة قصيرة (ـِ)', icon: '🔹' }, { label: 'مد بالياء (ي)', icon: '🎵' }, [
                { label: 'رِ', basketIdx: 0 }, { label: 'دِ', basketIdx: 0 },
                { label: 'رِي', basketIdx: 1 }, { label: 'دِي', basketIdx: 1 }
            ])
        },

        // --- الوحدة الأولى: أسرتي ---
        'tab-unit1_family_story': {
            title: 'تشريح كلمات أسرتي الحبيبة',
            subtitle: 'ركّب كلمات الأسرة (مَامَا، بَابَا، دَادَا، أُسْرَة) بالسحب والإفلات',
            unitLabel: 'الوحدة الأولى: أسرتي',
            focusChar: 'ب',
            words: [W_BANK.baba, W_BANK.mama, W_BANK.dada, W_BANK.usra],
            sortDeck: makeSort('أفراد الأسرة والبيت', { label: 'أفراد الأسرة', icon: '👨‍👩‍👧' }, { label: 'مكان الأسرة', icon: '🏡' }, [
                { label: '👨 بَابَا', basketIdx: 0 }, { label: '👩 مَامَا', basketIdx: 0 },
                { label: '🏡 دَار', basketIdx: 1 }, { label: '🚪 بَاب', basketIdx: 1 }
            ])
        },
        'tab-letter_b': {
            title: 'تشريح حرف الباء (بـ ، ب) وكلمة بَابَا',
            subtitle: 'اسحب شكل الباء الصحيح إلى الفراغ، وألبسه حركته، وركّب قطار المقاطع',
            unitLabel: 'الوحدة الأولى: أسرتي',
            focusChar: 'ب',
            words: [W_BANK.baba, W_BANK.bab, W_BANK.booq],
            sortDeck: makeSort('فرز أشكال ومواقع حرف الباء', { label: 'بَـ أول الكلمة', icon: '➡️' }, { label: 'ب آخر الكلمة', icon: '⬅️' }, [
                { label: 'بَـ (بَابَا)', basketIdx: 0 }, { label: 'بُـ (بُوق)', basketIdx: 0 },
                { label: 'بُ (بَابُ)', basketIdx: 1 }, { label: 'ـبْ (حَلِيبْ)', basketIdx: 1 }
            ])
        },
        'tab-letter_m': {
            title: 'تشريح حرف الميم (مـ ، م) وكلمة مَامَا',
            subtitle: 'اسحب حرف الميم بأشكاله السياقية إلى الفراغات وركّب كلمة مَامَا',
            unitLabel: 'الوحدة الأولى: أسرتي',
            focusChar: 'م',
            words: [W_BANK.mama, W_BANK.naam, W_BANK.mazin],
            sortDeck: makeSort('أين يقع حرف الميم؟', { label: 'مـ بأول الكلمة', icon: '➡️' }, { label: 'ـم بآخر الكلمة', icon: '⬅️' }, [
                { label: 'مَـ (مَامَا)', basketIdx: 0 }, { label: 'مَـ (مَازِن)', basketIdx: 0 },
                { label: 'مَ (نَامَ)', basketIdx: 1 }, { label: 'ـمُ (قَلَمُ)', basketIdx: 1 }
            ])
        },
        'tab-letters': {
            title: 'تشريح حرف الدال (د) وكلمات دَادَا ودَار',
            subtitle: 'تعلّم أن الدال حرف رافس لا يتصل بما بعده، وأكمل الكلمات بالسحب',
            unitLabel: 'الوحدة الأولى: أسرتي',
            focusChar: 'د',
            words: [W_BANK.dada, W_BANK.dar, W_BANK.dood],
            sortDeck: makeSort('هل يتصل الحرف بما بعده؟', { label: 'حرف رافس لا يتصل', icon: '⚡' }, { label: 'حرف يتصل بما بعده', icon: '🔗' }, [
                { label: 'د (دَار)', basketIdx: 0 }, { label: 'و (دُور)', basketIdx: 0 },
                { label: 'بـ (بَاب)', basketIdx: 1 }, { label: 'مـ (مَامَا)', basketIdx: 1 }
            ])
        },
        'tab-letter_f': {
            title: 'تشريح حرف الفاء (فـ ، ـفـ ، ف) وكلمة فَادِي',
            subtitle: 'اسحب الفاء الأولية والوسطية إلى الفراغات وركّب مقاطع فَادِي ومُفِيد',
            unitLabel: 'الوحدة الأولى: أسرتي',
            focusChar: 'ف',
            words: [W_BANK.fadi, W_BANK.mufeed, W_BANK.fam],
            sortDeck: makeSort('موضع حرف الفاء في الكلمة', { label: 'فـ أول الكلمة', icon: '➡️' }, { label: 'ـفـ / ف وسط وآخر', icon: '✨' }, [
                { label: 'فَـ (فَادِي)', basketIdx: 0 }, { label: 'فَـ (فَم)', basketIdx: 0 },
                { label: 'ـفِـ (مُفِيد)', basketIdx: 1 }, { label: 'فُ (رِيف)', basketIdx: 1 }
            ])
        },
        'tab-unit1_quran': {
            title: 'مراجعة تشريح كلمات الوحدة الأولى (أسرتي)',
            subtitle: 'اختبر إتقانك لحروف (ب، م، د، ف) بسحب الحروف والمقاطع',
            unitLabel: 'الوحدة الأولى: أسرتي',
            focusChar: 'م',
            words: [W_BANK.baba, W_BANK.mama, W_BANK.dada, W_BANK.fadi],
            sortDeck: makeSort('فرز كلمات الأسرة والمدود', { label: 'مد بالألف (ا)', icon: '🅰️' }, { label: 'مد بالواو أو الياء', icon: '🎵' }, [
                { label: 'بَابَا', basketIdx: 0 }, { label: 'مَامَا', basketIdx: 0 },
                { label: 'دُورُ', basketIdx: 1 }, { label: 'فَادِي', basketIdx: 1 }
            ])
        },

        // --- الوحدة الثانية: مدرستي ---
        'tab-unit2_intro': {
            title: 'تشريح كلمات مدخل الوحدة الثانية (مدرستي)',
            subtitle: 'أكمل كلمات المدرسة (دَار، قَلَم، كِتَاب، مَكْتَبَة) بالسحب والإفلات',
            unitLabel: 'الوحدة الثانية: مدرستي',
            focusChar: 'ك',
            words: [W_BANK.qalam, W_BANK.kitab, W_BANK.maktaba],
            sortDeck: makeSort('في المدرسة أم في البيت؟', { label: 'في المدرسة', icon: '🏫' }, { label: 'في البيت', icon: '🏡' }, [
                { label: '📖 كِتَاب', basketIdx: 0 }, { label: '✏️ قَلَم', basketIdx: 0 },
                { label: '🏡 دَار', basketIdx: 1 }, { label: '👶 دَادَا', basketIdx: 1 }
            ])
        },
        'tab-letter_r': {
            title: 'تشريح حرف الراء (ر) وكلمات دَار ورِيم',
            subtitle: 'اسحب حرف الراء إلى مكانه وتعرّف أنه حرف رافس كالدال',
            unitLabel: 'الوحدة الثانية: مدرستي',
            focusChar: 'ر',
            words: [W_BANK.dar, W_BANK.reem, W_BANK.reef],
            sortDeck: makeSort('نوع الصوت مع حرف الراء', { label: 'حركة قصيرة (رَ / رُ)', icon: '🔸' }, { label: 'مد طويل (رَا / رِي)', icon: '🚀' }, [
                { label: 'رَ (وَرَق)', basketIdx: 0 }, { label: 'رُ (دَارُ)', basketIdx: 0 },
                { label: 'رِي (رِيم)', basketIdx: 1 }, { label: 'رَا (فِرَاس)', basketIdx: 1 }
            ])
        },
        'tab-letter_s': {
            title: 'تشريح حرف السين (سـ ، ـسـ ، س) وكلمة فِرَاس',
            subtitle: 'اسحب حرف السين الساكن والمتحرك وركّب مقاطع فِرَاس ومِسْمَار',
            unitLabel: 'الوحدة الثانية: مدرستي',
            focusChar: 'س',
            words: [W_BANK.firas, W_BANK.mismar, W_BANK.samak],
            sortDeck: makeSort('شكل حرف السين وموضعه', { label: 'سـ متصل بما بعده', icon: '🔗' }, { label: 'س منفصل بالآخر', icon: '✨' }, [
                { label: 'سَـ (سَمَك)', basketIdx: 0 }, { label: 'ـسْـ (مِسْمَار)', basketIdx: 0 },
                { label: 'سُ (فِرَاسُ)', basketIdx: 1 }, { label: 'سْ (دَرْسْ)', basketIdx: 1 }
            ])
        },
        'tab-letter_n': {
            title: 'تشريح حرف النون (نـ ، ن) وكلمة نُور',
            subtitle: 'اسحب حرف النون إلى الفراغات وميّز بين الباء والنون بنقطتهما',
            unitLabel: 'الوحدة الثانية: مدرستي',
            focusChar: 'ن',
            words: [W_BANK.noor, W_BANK.ban, W_BANK.deena],
            sortDeck: makeSort('نقطة فوق أم نقطة تحت؟', { label: 'نون (ن) نقطة فوق', icon: '⬆️' }, { label: 'باء (ب) نقطة تحت', icon: '⬇️' }, [
                { label: 'نُـ (نُور)', basketIdx: 0 }, { label: 'ـنَـ (دِينَا)', basketIdx: 0 },
                { label: 'بَـ (بَان)', basketIdx: 1 }, { label: 'بُ (بَابُ)', basketIdx: 1 }
            ])
        },
        'tab-letter_t': {
            title: 'تشريح حرف التاء (تـ ، ت) وكلمة بَنَات',
            subtitle: 'اسحب التاء المفتوحة إلى فراغات بَنَات وكِتَاب وركّب المقاطع',
            unitLabel: 'الوحدة الثانية: مدرستي',
            focusChar: 'ت',
            words: [W_BANK.banat, W_BANK.kitab, W_BANK.bayt],
            sortDeck: makeSort('تاء أول ووسط الكلمة أم تاء بآخرها؟', { label: 'تـ / ـتـ', icon: '🔗' }, { label: 'ت / ـت آخر الكلمة', icon: '🏁' }, [
                { label: 'ـتَـ (كِتَاب)', basketIdx: 0 }, { label: 'تِـ (تِين)', basketIdx: 0 },
                { label: 'تُ (بَنَاتُ)', basketIdx: 1 }, { label: 'ـتُ (بَيْتُ)', basketIdx: 1 }
            ])
        },
        'tab-letter_marboota': {
            title: 'تشريح التاء المربوطة (ـة ، ة) وكلمة سَارَة',
            subtitle: 'ميّز التاء المربوطة المتصلة والمنفصلة عن التاء المفتوحة بالسحب',
            unitLabel: 'الوحدة الثانية: مدرستي',
            focusChar: 'ة',
            words: [W_BANK.sarah, W_BANK.maktaba, W_BANK.usra],
            sortDeck: makeSort('تاء مربوطة (ة/ـة) أم تاء مفتوحة (ت)؟', { label: 'تاء مربوطة (ة / ـة)', icon: '🎀' }, { label: 'تاء مفتوحة (ت / ـت)', icon: '📦' }, [
                { label: 'سَارَة', basketIdx: 0 }, { label: 'مَكْتَبَة', basketIdx: 0 },
                { label: 'بَنَات', basketIdx: 1 }, { label: 'بَيْت', basketIdx: 1 }
            ])
        },
        'tab-tanween_dham': {
            title: 'تشريح تنوين الضم (ـٌ) وكلمة وَرْدٌ',
            subtitle: 'اسحب تنوين الضم (ـٌ) وألبسه آخر الكلمة وفرّق بينه وبين الضمة',
            unitLabel: 'الوحدة الثانية: مدرستي',
            focusChar: 'د',
            words: [W_BANK.ward, W_BANK.qalam, W_BANK.batt],
            sortDeck: makeSort('ضمة واحدة (ـُ) أم تنوين ضم (ـٌ)؟', { label: 'ضمة واحدة (ـُ)', icon: '1️⃣' }, { label: 'تنوين ضم (ـٌ)', icon: '2️⃣' }, [
                { label: 'دَارُ', basketIdx: 0 }, { label: 'بَابُ', basketIdx: 0 },
                { label: 'وَرْدٌ', basketIdx: 1 }, { label: 'قَلَمٌ', basketIdx: 1 }
            ])
        },
        'tab-unit2_nasheed': {
            title: 'مراجعة تشريح كلمات الوحدة الثانية (مدرستي)',
            subtitle: 'تحدٍّ شامل لحروف (ر، س، ن، ت، ة، ـٌ) بسحب الحروف والمقاطع',
            unitLabel: 'الوحدة الثانية: مدرستي',
            focusChar: 'ة',
            words: [W_BANK.firas, W_BANK.noor, W_BANK.sarah, W_BANK.ward],
            sortDeck: makeSort('مختومة بتاء مربوطة أم بتنوين؟', { label: 'تنتهي بـ (ة / ـة)', icon: '🎀' }, { label: 'تنتهي بتنوين (ـٌ)', icon: '🔔' }, [
                { label: 'سَارَةُ', basketIdx: 0 }, { label: 'مَكْتَبَةُ', basketIdx: 0 },
                { label: 'وَرْدٌ', basketIdx: 1 }, { label: 'قَلَمٌ', basketIdx: 1 }
            ])
        },

        // --- الوحدة الثالثة: ألعابي وحيواناتي ---
        'tab-unit3_intro': {
            title: 'تشريح كلمات ألعابي وحيواناتي',
            subtitle: 'اسحب الحروف الناقصة لكلمات الألعاب والحيوانات الأليفة',
            unitLabel: 'الوحدة الثالثة: ألعابي وحيواناتي',
            focusChar: 'ط',
            words: [W_BANK.batt, W_BANK.qitar, W_BANK.tuyoor],
            sortDeck: makeSort('حيوانات أم ألعاب؟', { label: 'حيوانات وطيور', icon: '🦆' }, { label: 'ألعاب ومركبات', icon: '🚂' }, [
                { label: '🦆 بَطّ', basketIdx: 0 }, { label: '🐦 طُيُور', basketIdx: 0 },
                { label: '🚂 قِطَار', basketIdx: 1 }, { label: '⛵ زَوْرَق', basketIdx: 1 }
            ])
        },
        'tab-letter_ta': {
            title: 'تشريح حرف الطاء (طـ ، ط) وكلمة بَطّ',
            subtitle: 'اسحب حرف الطاء المفخم إلى الفراغات وميّزه عن التاء المرققة',
            unitLabel: 'الوحدة الثالثة: ألعابي وحيواناتي',
            focusChar: 'ط',
            words: [W_BANK.batt, W_BANK.matar, W_BANK.tuyoor],
            sortDeck: makeSort('طاء مفخمة (ط) أم تاء مرققة (ت)؟', { label: 'حرف الطاء (ط)', icon: '💪' }, { label: 'حرف التاء (ت)', icon: '🌸' }, [
                { label: 'مَطَر', basketIdx: 0 }, { label: 'طُيُور', basketIdx: 0 },
                { label: 'بَنَات', basketIdx: 1 }, { label: 'كِتَاب', basketIdx: 1 }
            ])
        },
        'tab-letter_f_reef': {
            title: 'تشريح حرف الفاء في قراءة (رِيف مَنَاف)',
            subtitle: 'اسحب حرف الفاء بأول وآخر الكلمة وركّب مقاطع رِيف ومَنَاف وبَقَر',
            unitLabel: 'الوحدة الثالثة: ألعابي وحيواناتي',
            focusChar: 'ف',
            words: [W_BANK.reef, W_BANK.manaf, W_BANK.baqar],
            sortDeck: makeSort('الفاء (نقطة واحدة) أم القاف (نقطتان)؟', { label: 'فاء (ف) نقطة 1', icon: '1️⃣' }, { label: 'قاف (ق) نقطتان 2', icon: '2️⃣' }, [
                { label: 'رِيف', basketIdx: 0 }, { label: 'مَنَاف', basketIdx: 0 },
                { label: 'بَقَر', basketIdx: 1 }, { label: 'قَلَم', basketIdx: 1 }
            ])
        },
        'tab-letter_q_booq': {
            title: 'تشريح حرف القاف (قـ ، ق) وكلمة بُوق نَدِيم',
            subtitle: 'اسحب القاف المفخمة إلى الفراغات وركّب مقاطع بُوق ونَدِيم وبَقَر',
            unitLabel: 'الوحدة الثالثة: ألعابي وحيواناتي',
            focusChar: 'ق',
            words: [W_BANK.booq, W_BANK.baqar, W_BANK.nadeem],
            sortDeck: makeSort('موضع القاف في الكلمة', { label: 'قـ / ـقـ متصلة', icon: '🔗' }, { label: 'ق منفصلة بالآخر', icon: '🎺' }, [
                { label: 'بَقَر', basketIdx: 0 }, { label: 'قَلَم', basketIdx: 0 },
                { label: 'بُوق', basketIdx: 1 }, { label: 'زَوْرَق', basketIdx: 1 }
            ])
        },
        'tab-letter_l_nabeel': {
            title: 'تشريح حرف اللام (لـ ، ل) وكلمة نَبِيل بَقَّال',
            subtitle: 'اسحب حرف اللام المرقق إلى الفراغ وركّب مقاطع نَبِيل وقَلَم',
            unitLabel: 'الوحدة الثالثة: ألعابي وحيواناتي',
            focusChar: 'ل',
            words: [W_BANK.nabeel, W_BANK.qalam, W_BANK.hilal],
            sortDeck: makeSort('أين يقع حرف اللام؟', { label: 'وسط الكلمة (ـلـ)', icon: '🔸' }, { label: 'آخر الكلمة (ـل / ل)', icon: '⬅️' }, [
                { label: 'قَلَم', basketIdx: 0 }, { label: 'هِلَال', basketIdx: 0 },
                { label: 'نَبِيل', basketIdx: 1 }, { label: 'غَزَال', basketIdx: 1 }
            ])
        },
        'tab-letter_ayn': {
            title: 'تشريح حرف العين (عـ ، ـعـ ، ع) وكلمة عَلَم',
            subtitle: 'اسحب حرف العين الحلقي بأشكاله إلى الفراغات وركّب مقاطع الكلمات',
            unitLabel: 'الوحدة الثالثة: ألعابي وحيواناتي',
            focusChar: 'ع',
            words: [W_BANK.alam, W_BANK.sabeel, W_BANK.baqar],
            sortDeck: makeSort('حرف العين (ع) أم حرف الغين (غ)؟', { label: 'عين (ع) بلا نقطة', icon: '👁️' }, { label: 'غين (غ) بنقطة', icon: '⭐' }, [
                { label: 'عَلَم', basketIdx: 0 }, { label: 'عَامِر', basketIdx: 0 },
                { label: 'غَزَال', basketIdx: 1 }, { label: 'غُرَاب', basketIdx: 1 }
            ])
        },

        // --- الوحدة الرابعة: صحتي وبيئتي ---
        'tab-unit4_intro': {
            title: 'تشريح كلمات صحتي وبيئتي',
            subtitle: 'تعلّم كلمات البيئة والنظافة والصحة بالسحب والتركيب',
            unitLabel: 'الوحدة الرابعة: صحتي وبيئتي',
            focusChar: 'ح',
            words: [W_BANK.salah, W_BANK.haql, W_BANK.natheef],
            sortDeck: makeSort('عناصر البيئة الصحية', { label: 'في الحقل والطبيعة', icon: '🌱' }, { label: 'النظافة والصحة', icon: '✨' }, [
                { label: '🌱 حَقْل', basketIdx: 0 }, { label: '🌾 فَلَّاح', basketIdx: 0 },
                { label: '✨ نَظِيف', basketIdx: 1 }, { label: '💧 سَبِيل', basketIdx: 1 }
            ])
        },
        'tab-letter_h': {
            title: 'تشريح حرف الحاء (حـ ، ـحـ ، ح) وصَلَاح فَلَّاح',
            subtitle: 'اسحب الحاء الحلقية الصافية إلى الفراغ وركّب مقاطع صَلَاح وفَلَّاح',
            unitLabel: 'الوحدة الرابعة: صحتي وبيئتي',
            focusChar: 'ح',
            words: [W_BANK.salah, W_BANK.fallah, W_BANK.haql],
            sortDeck: makeSort('الحاء (بلا نقطة) أم الجيم (نقطة بالبطن)؟', { label: 'حاء (ح)', icon: '🌿' }, { label: 'جيم (ج)', icon: '🐪' }, [
                { label: 'صَلَاح', basketIdx: 0 }, { label: 'حَقْل', basketIdx: 0 },
                { label: 'جَمَل', basketIdx: 1 }, { label: 'جَدِّي', basketIdx: 1 }
            ])
        },
        'tab-letter_sh': {
            title: 'تشريح حرف الشين (شـ ، ش) وشَامِل شُرْطِيُّ الْمُرُور',
            subtitle: 'اسحب الشين ثلاثية النقاط إلى الفراغات وركّب مقاطع شُرْطِي ومُرُور',
            unitLabel: 'الوحدة الرابعة: صحتي وبيئتي',
            focusChar: 'ش',
            words: [W_BANK.shurti, W_BANK.muroor, W_BANK.shams_short],
            sortDeck: makeSort('الشين (3 نقاط) أم السين (بلا نقاط)؟', { label: 'شين (ش) 3 نقاط', icon: '☀️' }, { label: 'سين (س) بلا نقاط', icon: '🐟' }, [
                { label: 'شُرْطِيّ', basketIdx: 0 }, { label: 'شَمْس', basketIdx: 0 },
                { label: 'سَمَك', basketIdx: 1 }, { label: 'فِرَاس', basketIdx: 1 }
            ])
        },
        'tab-letter_z': {
            title: 'تشريح حرف الزاي (ز ، ـز) ومِيزَان قَدُّورِي',
            subtitle: 'اسحب الزاي الصفيرية إلى الفراغ وتعلّم تضعيف الشدة في وَزَّان',
            unitLabel: 'الوحدة الرابعة: صحتي وبيئتي',
            focusChar: 'ز',
            words: [W_BANK.mizan, W_BANK.wazz, W_BANK.zoraq],
            sortDeck: makeSort('الزاي (نقطة فوق) أم الراء (بلا نقطة)؟', { label: 'زاي (ز)', icon: '🐝' }, { label: 'راء (ر)', icon: '🌹' }, [
                { label: 'مِيزَان', basketIdx: 0 }, { label: 'زَوْرَق', basketIdx: 0 },
                { label: 'مُرُور', basketIdx: 1 }, { label: 'وَرْدٌ', basketIdx: 1 }
            ])
        },
        'tab-letter_j': {
            title: 'تشريح حرف الجيم (جـ ، ـجـ ، ج) وكلمة جَمَل',
            subtitle: 'اسحب حرف الجيم إلى الفراغات وتدرّب على نطقه الصافي وتركيب مقاطعه',
            unitLabel: 'الوحدة الرابعة: صحتي وبيئتي',
            focusChar: 'ج',
            words: [W_BANK.jamal, W_BANK.jaddi, W_BANK.salah],
            sortDeck: makeSort('الجيم (نقطة بالداخل) أم الخاء (نقطة فوق)؟', { label: 'جيم (ج)', icon: '🐪' }, { label: 'خاء (خ)', icon: '⛺' }, [
                { label: 'جَمَل', basketIdx: 0 }, { label: 'جَدِّي', basketIdx: 0 },
                { label: 'خَيْمَة', basketIdx: 1 }, { label: 'نَخْل', basketIdx: 1 }
            ])
        },
        'tab-letter_sad': {
            title: 'تشريح حرف الصاد (صـ ، ص) وطَيَّارَةُ وَقَّاص',
            subtitle: 'اسحب الصاد المفخمة إلى الفراغات وميّزها عن السين المرققة',
            unitLabel: 'الوحدة الرابعة: صحتي وبيئتي',
            focusChar: 'ص',
            words: [W_BANK.salah, W_BANK.tayyarah, W_BANK.bilad],
            sortDeck: makeSort('صاد مفخمة (ص) أم سين مرققة (س)؟', { label: 'صاد مفخمة (ص)', icon: '✈️' }, { label: 'سين مرققة (س)', icon: '👧' }, [
                { label: 'صَلَاح', basketIdx: 0 }, { label: 'صَبَاح', basketIdx: 0 },
                { label: 'سَارَة', basketIdx: 1 }, { label: 'سَلْمَى', basketIdx: 1 }
            ])
        },

        // --- الوحدة الخامسة: هواياتي وألعابي ---
        'tab-letter_hamza': {
            title: 'تشريح الهمزة (أ ، إ ، ء) وأشكالها',
            subtitle: 'اسحب الهمزة إلى مكانها في الكلمة وألبسها الفتحة أو الضمة',
            unitLabel: 'الوحدة الخامسة: هواياتي وألعابي',
            focusChar: 'أ',
            words: [W_BANK.amal, W_BANK.athath, W_BANK.ustadh],
            sortDeck: makeSort('حركة الهمزة في أول الكلمة', { label: 'همزة مفتوحة (أَ)', icon: '😮' }, { label: 'همزة مضمومة (أُ)', icon: '😗' }, [
                { label: 'أَمَل', basketIdx: 0 }, { label: 'أَثَاث', basketIdx: 0 },
                { label: 'أُسْرَة', basketIdx: 1 }, { label: 'أُسْتَاذ', basketIdx: 1 }
            ])
        },
        'tab-letter_dhad': {
            title: 'تشريح حرف الضاد (ضـ ، ض) وكلمة حَوْض',
            subtitle: 'اسحب حرف الضاد المفخم المجهور إلى الفراغ وميّزه عن الدال',
            unitLabel: 'الوحدة الخامسة: هواياتي وألعابي',
            focusChar: 'ض',
            words: [W_BANK.hawdh, W_BANK.bilad, W_BANK.tariq],
            sortDeck: makeSort('الضاد المفخمة (ض) أم الدال المرققة (د)؟', { label: 'ضاد (ض)', icon: '🏊' }, { label: 'دال (د)', icon: '🏡' }, [
                { label: 'حَوْض', basketIdx: 0 }, { label: 'رِيَاضَة', basketIdx: 0 },
                { label: 'بِلَاد', basketIdx: 1 }, { label: 'دَار', basketIdx: 1 }
            ])
        },
        'tab-letter_kha': {
            title: 'تشريح حرف الخاء (خـ ، ـخـ ، خ) وخَيْمَة ونَخْل',
            subtitle: 'اسحب الخاء أول ووسط الكلمة إلى الفراغات وركّب المقاطع',
            unitLabel: 'الوحدة الخامسة: هواياتي وألعابي',
            focusChar: 'خ',
            words: [W_BANK.khayma, W_BANK.nakhl, W_BANK.haql],
            sortDeck: makeSort('الخاء (نقطة فوق) أم الحاء (بلا نقطة)؟', { label: 'خاء (خ)', icon: '⛺' }, { label: 'حاء (ح)', icon: '🌾' }, [
                { label: 'خَيْمَة', basketIdx: 0 }, { label: 'نَخْل', basketIdx: 0 },
                { label: 'حَقْل', basketIdx: 1 }, { label: 'فَلَّاح', basketIdx: 1 }
            ])
        },
        'tab-letter_tha': {
            title: 'تشريح حرف الثاء (ثـ ، ث) وكلمة أَثَاث',
            subtitle: 'اسحب الثاء اللثوية ذات النقاط الثلاث إلى الفراغ وأكمل الكلمة',
            unitLabel: 'الوحدة الخامسة: هواياتي وألعابي',
            focusChar: 'ث',
            words: [W_BANK.athath, W_BANK.khayma, W_BANK.banat],
            sortDeck: makeSort('ثاء (3 نقاط) أم تاء (نقطتان)؟', { label: 'ثاء (ث) 3 نقاط', icon: '3️⃣' }, { label: 'تاء (ت) نقطتان', icon: '2️⃣' }, [
                { label: 'أَثَاث', basketIdx: 0 }, { label: 'تُرَاث', basketIdx: 0 },
                { label: 'بَنَات', basketIdx: 1 }, { label: 'كِتَاب', basketIdx: 1 }
            ])
        },
        'tab-letter_kaf': {
            title: 'تشريح حرف الكاف (كـ ، ك) وكلمات كِتَاب ومَكْتَبَة',
            subtitle: 'اسحب الكاف المرققة إلى الفراغ وركّب مقاطع كِتَاب وسَمَك',
            unitLabel: 'الوحدة الخامسة: هواياتي وألعابي',
            focusChar: 'ك',
            words: [W_BANK.kitab, W_BANK.maktaba, W_BANK.samak],
            sortDeck: makeSort('كاف مرققة (ك) أم قاف مفخمة (ق)؟', { label: 'كاف (ك)', icon: '📖' }, { label: 'قاف (ق)', icon: '✏️' }, [
                { label: 'كِتَاب', basketIdx: 0 }, { label: 'سَمَك', basketIdx: 0 },
                { label: 'قَلَم', basketIdx: 1 }, { label: 'بُوق', basketIdx: 1 }
            ])
        },
        'tab-shaddah': {
            title: 'تشريح الشدة (ـّ) وتضعيف الحرف (جَدِّي، وَزَّان، طَيَّار)',
            subtitle: 'اسحب الشدة وألبسها فوق الحرف المشدد وفكّك تضعيف الكلمة',
            unitLabel: 'الوحدة الخامسة: هواياتي وألعابي',
            focusChar: 'د',
            words: [W_BANK.jaddi, W_BANK.tayyar, W_BANK.qaddouri, W_BANK.wazzan],
            sortDeck: makeSort('كلمة مشددة (ـّ) أم بدون شدة؟', { label: 'فيها شدة (ـّ)', icon: '💪' }, { label: 'بدون شدة', icon: '🍃' }, [
                { label: 'جَدِّي', basketIdx: 0 }, { label: 'طَيَّار', basketIdx: 0 },
                { label: 'قَلَم', basketIdx: 1 }, { label: 'نُور', basketIdx: 1 }
            ])
        },

        // --- الوحدة السادسة: العالم من حولي ---
        'tab-letter_ghayn': {
            title: 'تشريح حرف الغين (غـ ، ـغـ ، غ) وغَزَال وغُرَاب',
            subtitle: 'اسحب حرف الغين الحلقي المفخم إلى الفراغ وركّب المقاطع',
            unitLabel: 'الوحدة السادسة: العالم من حولي',
            focusChar: 'غ',
            words: [W_BANK.ghazal, W_BANK.ghurab, W_BANK.alam],
            sortDeck: makeSort('غين (نقطة فوق) أم عين (بلا نقطة)؟', { label: 'غين (غ)', icon: '🦌' }, { label: 'عين (ع)', icon: '🇮🇶' }, [
                { label: 'غَزَال', basketIdx: 0 }, { label: 'غُرَاب', basketIdx: 0 },
                { label: 'عَلَم', basketIdx: 1 }, { label: 'رَبِيع', basketIdx: 1 }
            ])
        },
        'tab-letter_ha': {
            title: 'تشريح حرف الهاء (هـ ، ـهـ ، ه) وهِلَال العِيد',
            subtitle: 'اسحب الهاء الخفيفة بأشكالها إلى الفراغ وميّزها عن التاء المربوطة',
            unitLabel: 'الوحدة السادسة: العالم من حولي',
            focusChar: 'ه',
            words: [W_BANK.hilal, W_BANK.nahr, W_BANK.sarah],
            sortDeck: makeSort('هاء (بلا نقطتين) أم تاء مربوطة (بنقطتين)؟', { label: 'هاء (هـ / ـه)', icon: '🌙' }, { label: 'تاء مربوطة (ة / ـة)', icon: '🎀' }, [
                { label: 'هِلَال', basketIdx: 0 }, { label: 'نَهْر', basketIdx: 0 },
                { label: 'سَارَة', basketIdx: 1 }, { label: 'خَيْمَة', basketIdx: 1 }
            ])
        },
        'tab-letter_dhal': {
            title: 'تشريح حرف الذال (ذ ، ـذ) وأُسْتَاذ وذُبَاب',
            subtitle: 'اسحب الذال اللثوية إلى الفراغ وتعلّم أنها حرف رافس كالدال',
            unitLabel: 'الوحدة السادسة: العالم من حولي',
            focusChar: 'ذ',
            words: [W_BANK.ustadh, W_BANK.dhubab, W_BANK.dar],
            sortDeck: makeSort('ذال (يخرج طرف اللسان) أم زاي (صفير)؟', { label: 'ذال (ذ)', icon: '👨‍🏫' }, { label: 'زاي (ز)', icon: '⚖️' }, [
                { label: 'أُسْتَاذ', basketIdx: 0 }, { label: 'ذُبَاب', basketIdx: 0 },
                { label: 'مِيزَان', basketIdx: 1 }, { label: 'غَزَال', basketIdx: 1 }
            ])
        },
        'tab-letter_dha': {
            title: 'تشريح حرف الظاء (ظـ ، ظ) ومُنْتَظَر ونَظِيف ومَحْفُوظ',
            subtitle: 'اسحب الظاء المفخمة إلى وسط وآخر الكلمة وركّب مقاطعها',
            unitLabel: 'الوحدة السادسة: العالم من حولي',
            focusChar: 'ظ',
            words: [W_BANK.natheef, W_BANK.mahfooth, W_BANK.muntadhar],
            sortDeck: makeSort('ظاء مفخمة (ظ) أم ذال مرققة (ذ)؟', { label: 'ظاء (ظ)', icon: '✨' }, { label: 'ذال (ذ)', icon: '🪰' }, [
                { label: 'نَظِيف', basketIdx: 0 }, { label: 'مَحْفُوظ', basketIdx: 0 },
                { label: 'أُسْتَاذ', basketIdx: 1 }, { label: 'ذُبَاب', basketIdx: 1 }
            ])
        },
        'tab-al_shamsiyyah_qamariyyah': {
            title: 'تشريح اللام الشمسية واللام القمرية (الشَّمْس / الْقَمَر)',
            subtitle: 'اسحب اللام الساكنة والحرف المشدد وافرز الكلمات الشمسية عن القمرية',
            unitLabel: 'الوحدة السادسة: العالم من حولي',
            focusChar: 'ل',
            words: [W_BANK.shams, W_BANK.qamar, W_BANK.nameer],
            sortDeck: makeSort('لام شمسية (تُكتب ولا تُنطق) أم قمرية (تُكتب وتُنطق)؟', { label: 'لام شمسية ☀️', icon: '☀️' }, { label: 'لام قمرية 🌙', icon: '🌙' }, [
                { label: 'الشَّمْسُ', basketIdx: 0 }, { label: 'السَّمَاءُ', basketIdx: 0 },
                { label: 'الْقَمَرُ', basketIdx: 1 }, { label: 'الْكِتَابُ', basketIdx: 1 }
            ])
        }
    };

    function getLessonDeck(lessonId) {
        if (lessonId && LESSON_ANATOMY_BANK[lessonId]) {
            return LESSON_ANATOMY_BANK[lessonId];
        }
        return LESSON_ANATOMY_BANK['tab-letter_b'];
    }

    // ==========================================================================
    // 5. إدارة الحالة والمؤثرات التفاعلية ومحرك السحب الموحد
    // ==========================================================================
    let _instanceSeq = 0;
    const _instances = new Map();
    let _activeDragCleanup = null;

    function loadStats() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY_STATS);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (parsed && typeof parsed === 'object') return parsed;
            }
        } catch (e) {}
        return { completedLessons: {}, totalSolved: 0 };
    }

    function saveStats(stats) {
        try {
            localStorage.setItem(STORAGE_KEY_STATS, JSON.stringify(stats));
        } catch (e) {}
    }

    function stopAutoStep(inst) {
        if (inst && inst.exploreTimer) {
            clearInterval(inst.exploreTimer);
            inst.exploreTimer = null;
        }
        if (inst) inst.isAutoExplore = false;
    }

    function cleanupDrag() {
        if (typeof _activeDragCleanup === 'function') {
            _activeDragCleanup();
            _activeDragCleanup = null;
        }
        document.querySelectorAll('.ra-drag-ghost').forEach(el => el.remove());
    }

    function getWord(inst) {
        const words = inst.deck.words || [];
        return words[inst.wordIdx % words.length] || W_BANK.baba;
    }

    function initMissingRound(inst) {
        const wordObj = getWord(inst);
        const indices = inst.diffLevel === 2 ? wordObj.missing.indices2 : wordObj.missing.indices1;
        const slots = {};
        indices.forEach(idx => { slots[idx] = null; });

        const needed = indices.map((idx, i) => ({
            id: `need_${idx}_${i}`,
            glyph: wordObj.letters[idx].glyph,
            base: wordObj.letters[idx].base,
            isCorrect: true
        }));

        const distPool = shuffleCopy(
            (wordObj.missing.distractors1 || []).concat(inst.diffLevel === 2 ? (wordObj.missing.distractors2 || []) : [])
        );
        const usedGlyphs = new Set(needed.map(n => n.glyph));
        const extras = [];
        for (let i = 0; i < distPool.length && extras.length < 3; i++) {
            const g = distPool[i];
            if (!usedGlyphs.has(g)) {
                usedGlyphs.add(g);
                extras.push({ id: `dist_${i}`, glyph: g, base: g.replace(/ـ/g, ''), isCorrect: false });
            }
        }

        inst.missingState = {
            indices,
            slots,
            tiles: shuffleCopy(needed.concat(extras)),
            usedTileIds: [],
            solved: false,
            feedback: null
        };
    }

    function initHarakaRound(inst) {
        const wordObj = getWord(inst);
        const ht = wordObj.harakaTarget;
        const expected = ht.expected;
        const pool = ['فتحة', 'ضمة', 'كسرة', 'سكون'];
        if (expected === 'شدة' || expected === 'تنوين ضم' || expected === 'تنوين كسر' || expected === 'تنوين فتح') {
            if (!pool.includes(expected)) pool.splice(3, 1, expected);
        }
        inst.harakaState = {
            placed: null,
            solved: false,
            feedback: null,
            options: shuffleCopy(pool).map((name, i) => ({
                id: `hk_${i}`,
                name,
                sym: (HARAKA_CATALOG[name] || HARAKA_CATALOG['فتحة']).sym
            }))
        };
    }

    function initTrainRound(inst) {
        const wordObj = getWord(inst);
        const syls = wordObj.syllables || [];
        inst.trainState = {
            placed: new Array(syls.length).fill(null),
            usedIds: [],
            solved: false,
            feedback: null,
            tiles: shuffleCopy(syls.map((s, idx) => ({ id: `syl_${idx}`, text: s, orderIdx: idx })))
        };
    }

    function initSortRound(inst) {
        const deck = inst.deck.sortDeck || DEFAULT_SORT_DECK;
        inst.sortState = {
            deck,
            buckets: [[], []],
            placedLabels: [],
            items: shuffleCopy(deck.items.map((it, idx) => ({
                id: `sort_${idx}`,
                label: it.label,
                basketIdx: it.basketIdx
            }))),
            solved: false,
            feedback: null
        };
    }

    function initQuizRound(inst) {
        const words = inst.deck.words || [W_BANK.baba];
        const sortDeck = inst.deck.sortDeck || DEFAULT_SORT_DECK;
        const questions = [];

        // سؤال 1 وسؤال 2: اسحب الحرف الناقص
        for (let i = 0; i < 2; i++) {
            const wObj = words[i % words.length];
            const idx = wObj.missing.indices1[0];
            const ansGlyph = wObj.letters[idx].glyph;
            const opts = shuffleCopy([ansGlyph].concat((wObj.missing.distractors1 || ['ت', 'ن']).slice(0, 2)));
            questions.push({
                type: 'missing',
                wordObj: wObj,
                targetIdx: idx,
                answer: ansGlyph,
                options: opts.map((g, k) => ({ id: `qm_${i}_${k}`, label: g })),
                prompt: `اسحب الحرف الناقص لإكمال كلمة (${wObj.word})`
            });
        }

        // سؤال 3: ألبس الحرف حركته
        const hw = words[Math.min(1, words.length - 1)];
        const hkExpected = hw.harakaTarget.expected;
        const hkOpts = shuffleCopy(Array.from(new Set([hkExpected, 'فتحة', 'ضمة', 'كسرة'])).slice(0, 3));
        questions.push({
            type: 'haraka',
            wordObj: hw,
            answer: hkExpected,
            options: hkOpts.map((n, k) => ({
                id: `qh_${k}`,
                label: n,
                sym: (HARAKA_CATALOG[n] || HARAKA_CATALOG['فتحة']).sym
            })),
            prompt: `اختر الحركة المناسبة للحرف (${hw.harakaTarget.glyphPlain}) في كلمة (${hw.word})`
        });

        // سؤال 4: تحديد حرف على الكلمة
        const sw = words[0];
        const targetL = sw.letters[sw.missing.indices1[0]];
        questions.push({
            type: 'spot',
            wordObj: sw,
            targetIdx: targetL.idx,
            prompt: `انقر على الحرف (${targetL.glyph}) داخل كلمة (${sw.word})!`
        });

        // سؤال 5: تصنيف في السلة
        const si = sortDeck.items[0] || { label: 'بَابَا', basketIdx: 0 };
        questions.push({
            type: 'sort',
            sortItem: si,
            baskets: sortDeck.baskets,
            prompt: `اسحب (${si.label}) إلى السلة الصحيحة!`
        });

        inst.quizState = {
            questions,
            idx: 0,
            starsEarned: 0,
            finished: false,
            feedback: null,
            rewardClaimed: false
        };
    }

    function resetWordStates(inst) {
        inst.selectedPartIdx = 0;
        initMissingRound(inst);
        initHarakaRound(inst);
        initTrainRound(inst);
        if (!inst.sortState) initSortRound(inst);
    }

    // ==========================================================================
    // 6. رسم لوحة SVG التفاعلية لوضع "استكشف الكلمة"
    // ==========================================================================
    function renderExploreSvg(inst, wordObj) {
        const letters = wordObj.letters || [];
        const n = letters.length;
        const svgW = 680;
        const svgH = 265;
        const blockW = Math.min(108, Math.floor((svgW - 60 - (n - 1) * 18) / Math.max(1, n)));
        const gap = Math.min(28, Math.max(12, Math.floor((svgW - 40 - n * blockW) / Math.max(1, n - 1))));
        const totalW = n * blockW + Math.max(0, n - 1) * gap;
        const startRightX = (svgW + totalW) / 2 - blockW; // RTL: idx 0 على اليمين

        const roleStyles = {
            target: { fill: '#fee2e2', stroke: '#ef4444', text: '#991b1b' },
            mad: { fill: '#fef3c7', stroke: '#f59e0b', text: '#b45309' },
            special: { fill: '#ede9fe', stroke: '#8b5cf6', text: '#5b21b6' },
            normal: { fill: '#eff6ff', stroke: '#3b82f6', text: '#1e3a8a' }
        };

        let connectorsSvg = '';
        let blocksSvg = '';

        letters.forEach((lt, idx) => {
            const x = startRightX - idx * (blockW + gap);
            const y = 74;
            const bh = 104;
            const st = roleStyles[lt.role] || roleStyles.normal;
            const isSel = inst.selectedPartIdx === idx;

            if (idx < n - 1) {
                const nextX = startRightX - (idx + 1) * (blockW + gap);
                const xRightEdge = x;
                const xLeftTarget = nextX + blockW;
                const midX = (xRightEdge + xLeftTarget) / 2;
                if (lt.connectsLeft) {
                    connectorsSvg += `
                        <path d="M ${xRightEdge} ${y + bh / 2} Q ${midX} ${y + bh / 2 - 26} ${xLeftTarget} ${y + bh / 2}"
                              fill="none" stroke="#10b981" stroke-width="4" stroke-linecap="round"/>
                        <circle cx="${midX}" cy="${y + bh / 2 - 13}" r="5" fill="#10b981"/>
                    `;
                } else {
                    connectorsSvg += `
                        <line x1="${xRightEdge - 2}" y1="${y + bh / 2}" x2="${xLeftTarget + 2}" y2="${y + bh / 2}"
                              stroke="#f59e0b" stroke-width="3" stroke-dasharray="5 5"/>
                        <text x="${midX}" y="${y + bh / 2 - 10}" text-anchor="middle" font-size="13" font-weight="800" fill="#d97706">⚡</text>
                    `;
                }
            }

            blocksSvg += `
                <g data-ra-part="${idx}" tabindex="0" role="button" aria-label="حرف ${escAttr(lt.glyph)}"
                   class="${isSel ? 'is-selected' : ''}">
                    <rect x="${x}" y="${y}" width="${blockW}" height="${bh}" rx="20"
                          fill="${st.fill}" stroke="${isSel ? '#f59e0b' : st.stroke}" stroke-width="${isSel ? 4.5 : 3}"/>
                    <rect x="${x + 10}" y="${y - 16}" width="${blockW - 20}" height="24" rx="12"
                          fill="#ffffff" stroke="${st.stroke}" stroke-width="2"/>
                    <text x="${x + blockW / 2}" y="${y + 1}" text-anchor="middle" font-family="Tajawal, sans-serif"
                          font-size="12" font-weight="800" fill="${st.text}">${escHtml(lt.harakaName)}</text>
                    <text x="${x + blockW / 2}" y="${y + 66}" text-anchor="middle" font-family="Tajawal, sans-serif"
                          font-size="44" font-weight="900" fill="${st.text}">${escHtml(lt.glyph)}</text>
                    <text class="ra-svg-pos" x="${x + blockW / 2}" y="${y + bh + 22}" text-anchor="middle" font-family="Tajawal, sans-serif"
                          font-size="12" font-weight="800" fill="#64748b">${escHtml(lt.pos)}</text>
                </g>
            `;
        });

        return `
            <svg viewBox="0 0 ${svgW} ${svgH}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="تشريح كلمة ${escAttr(wordObj.word)}">
                <rect class="ra-svg-bg" x="6" y="6" width="${svgW - 12}" height="${svgH - 12}" rx="22" fill="#fdfbf7" stroke="#e2e8f0" stroke-width="2"/>
                <text class="ra-svg-heading" x="${svgW / 2}" y="34" text-anchor="middle" font-family="Tajawal, sans-serif" font-size="15" font-weight="900" fill="#1e3a8a">
                    👆 انقر على أي حرف لسماع صوته ومعرفة موقعه وحركته (من اليمين لليسار ⬅️)
                </text>
                ${connectorsSvg}
                ${blocksSvg}
                <text class="ra-svg-legend" x="${svgW / 2}" y="246" text-anchor="middle" font-family="Tajawal, sans-serif" font-size="13" font-weight="800" fill="#475569">
                    🔗 قوس أخضر = حرف متصل بما بعده   •   ⚡ خط متقطع = حرف رافس لا يتصل بما بعده (ا د ذ ر ز و)
                </text>
            </svg>
        `;
    }

    // ==========================================================================
    // 7. بناء واجهات الأوضاع الأربعة
    // ==========================================================================
    function renderMissingStage(inst, wordObj) {
        const ms = inst.missingState;
        const letters = wordObj.letters;

        const wordFrameHtml = letters.map((lt, idx) => {
            const isMissingSlot = ms.indices.includes(idx);
            const connBadge = idx < letters.length - 1
                ? `<span class="ra-connector-badge" title="${lt.connectsLeft ? 'يتصل بالحرف التالي' : 'حرف رافس لا يتصل بما بعده'}">${lt.connectsLeft ? '🔗' : '⚡'}</span>`
                : '';

            if (isMissingSlot) {
                const filled = ms.slots[idx];
                const isSelectedTarget = inst.pickedTileId ? 'is-target-ready' : '';
                return `
                    <div class="ra-drop-slot ${filled ? 'is-filled' : ''} ${isSelectedTarget}"
                         data-ra-drop="missing:${idx}" tabindex="0" role="button"
                         aria-label="فراغ الحرف الناقص رقم ${idx + 1}">
                        <span>${filled ? escHtml(filled) : '؟'}</span>
                        <span class="ra-letter-sub">${filled ? escHtml(lt.pos) : 'أسقط هنا'}</span>
                    </div>
                    ${connBadge}
                `;
            }

            const roleCls = lt.role === 'mad' ? 'role-mad' : (lt.role === 'target' ? 'role-target' : '');
            return `
                <div class="ra-letter-box ${roleCls}">
                    <span>${escHtml(lt.glyph)}</span>
                    <span class="ra-letter-sub">${escHtml(lt.harakaName)}</span>
                </div>
                ${connBadge}
            `;
        }).join('');

        const tilesHtml = ms.tiles.map(t => {
            const isUsed = ms.usedTileIds.includes(t.id);
            const isPicked = inst.pickedTileId === t.id;
            return `
                <button type="button"
                        class="ra-drag-tile ${isUsed ? 'is-used' : ''} ${isPicked ? 'is-picked' : ''}"
                        data-ra-drag="missing:${escAttr(t.id)}"
                        data-tile-value="${escAttr(t.glyph)}"
                        data-tile-base="${escAttr(t.base)}"
                        ${isUsed ? 'disabled' : ''}>
                    <span>${escHtml(t.glyph)}</span>
                    <span class="ra-tile-caption">${escHtml((PHONEME_MAP[t.base] && PHONEME_MAP[t.base].name) || 'حرف')}</span>
                </button>
            `;
        }).join('');

        return `
            <div class="ra-prompt-bar" dir="rtl">
                <div class="ra-prompt-hero">
                    <div class="ra-word-emoji" aria-hidden="true">${wordObj.emoji}</div>
                    <div>
                        <div class="ra-prompt-title">🧲 اسحب الحرف الناقص إلى الفراغ لتكتمل الكلمة!</div>
                        <div class="ra-prompt-hint">يمكنك السحب بالإصبع أو الماوس، أو النقر على البطاقة ثم الفراغ.</div>
                    </div>
                </div>
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                    <button type="button" class="ra-btn-action primary" data-ra-act="speakWord">🔊 اسمع الكلمة</button>
                    <div class="ra-difficulty-switch" role="group" aria-label="مستوى الصعوبة">
                        <button type="button" class="ra-diff-btn ${inst.diffLevel === 1 ? 'active' : ''}" data-ra-act="setDiff" data-val="1">حرف ناقص ١</button>
                        <button type="button" class="ra-diff-btn ${inst.diffLevel === 2 ? 'active' : ''}" data-ra-act="setDiff" data-val="2">حرفان (تحدي الأبطال)</button>
                    </div>
                </div>
            </div>

            <div class="ra-word-frame">${wordFrameHtml}</div>

            <div class="ra-tray-wrap" dir="rtl">
                <div class="ra-tray-label">👇 اسحب الحرف المناسب وأفلته داخل المربع المنقّط:</div>
                <div class="ra-tile-tray">${tilesHtml}</div>
            </div>

            ${ms.feedback ? `
                <div class="ra-feedback-banner ${ms.feedback.ok ? 'is-ok' : 'is-err'}" role="status">
                    <span>${escHtml(ms.feedback.msg)}</span>
                </div>
            ` : ''}

            ${ms.solved ? `
                <div class="ra-merged-reveal" dir="rtl">
                    <div>
                        <div class="ra-merged-label">🎉 الكلمة المكتملة:</div>
                        <div class="ra-merged-word-big">${wordObj.emoji} ${escHtml(wordObj.word)}</div>
                    </div>
                    <div style="display:flex;gap:8px;flex-wrap:wrap;">
                        <button type="button" class="ra-btn-action success" data-ra-act="speakWord">🔊 اقرأ الكلمة</button>
                        <button type="button" class="ra-btn-action primary" data-ra-act="nextWord">الكلمة التالية ⬅️</button>
                    </div>
                </div>
            ` : ''}
        `;
    }

    function renderExploreStage(inst, wordObj) {
        const letters = wordObj.letters || [];
        const selIdx = Math.max(0, Math.min(letters.length - 1, inst.selectedPartIdx || 0));
        const part = letters[selIdx];
        const pMeta = PHONEME_MAP[part.base] || { name: part.base, kicker: false };
        const hMeta = HARAKA_CATALOG[part.harakaName] || HARAKA_CATALOG['فتحة'];

        return `
            <div class="ra-prompt-bar" dir="rtl">
                <div class="ra-prompt-hero">
                    <div class="ra-word-emoji">${wordObj.emoji}</div>
                    <div>
                        <div class="ra-prompt-title">🔍 استكشف تشريح كلمة (${escHtml(wordObj.word)})</div>
                        <div class="ra-prompt-hint">تتكوّن من ${letters.length} حروف • انقر أي حرف لسماع صوته ومعرفة دوره</div>
                    </div>
                </div>
                <div style="display:flex;gap:8px;flex-wrap:wrap;">
                    <button type="button" class="ra-btn-action primary" data-ra-act="speakWord">🔊 نطق الكلمة</button>
                    <button type="button" class="ra-btn-action ${inst.isAutoExplore ? 'success' : ''}" data-ra-act="toggleAutoExplore">
                        ${inst.isAutoExplore ? '⏸ إيقاف العرض' : '▶ شغّل تشريح الكلمة خطوة بخطوة'}
                    </button>
                </div>
            </div>

            <div class="ra-explore-grid" dir="rtl">
                <div class="ra-svg-wrap">${renderExploreSvg(inst, wordObj)}</div>
                <div class="ra-inspector-card">
                    <div>
                        <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;">
                            <div class="ra-part-glyph-box">${escHtml(part.glyph)}</div>
                            <div>
                                <div class="ra-part-name">حرف ${escHtml(pMeta.name)}</div>
                                <div class="ra-part-meta-badges">
                                    <span class="ra-meta-chip">📍 ${escHtml(part.pos)}</span>
                                    <span class="ra-meta-chip">🎵 ${escHtml(part.harakaName)} (${escHtml(part.harakaSymbol)})</span>
                                </div>
                            </div>
                        </div>
                        <p class="ra-part-desc">
                            ${escHtml(hMeta.desc)}.
                            ${pMeta.kicker ? 'وهو حرف رافس لا يتصل بالحرف الذي يأتي بعده!' : 'وهو حرف متصل يمد يده للحرف التالي في الكلمة.'}
                        </p>
                    </div>
                    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
                        <button type="button" class="ra-btn-action primary" data-ra-act="speakSelectedPart">🔊 اسمع صوت الحرف</button>
                        <button type="button" class="ra-btn-action" data-ra-act="nextWord">كلمة أخرى ⬅️</button>
                    </div>
                </div>
            </div>
        `;
    }

    function renderMovementsStage(inst, wordObj) {
        const subTabsHtml = `
            <div class="ra-subtabs" dir="rtl">
                <button type="button" class="ra-subtab-btn ${inst.moveSubTab === 'haraka' ? 'active' : ''}" data-ra-act="setMoveSub" data-val="haraka">🎵 ألبِس الحرف حركته</button>
                <button type="button" class="ra-subtab-btn ${inst.moveSubTab === 'train' ? 'active' : ''}" data-ra-act="setMoveSub" data-val="train">🚂 قطار المقاطع</button>
                <button type="button" class="ra-subtab-btn ${inst.moveSubTab === 'sort' ? 'active' : ''}" data-ra-act="setMoveSub" data-val="sort">🧺 الفرز بالسحب</button>
            </div>
        `;

        if (inst.moveSubTab === 'haraka') {
            const hs = inst.harakaState;
            const ht = wordObj.harakaTarget;
            const wordRowHtml = wordObj.letters.map((lt, idx) => {
                if (idx === ht.letterIdx) {
                    const label = hs.placed ? `${hs.placed} ✔️` : 'ألبِس الحركة هنا';
                    return `
                        <div class="ra-haraka-target ${hs.placed ? 'is-filled' : ''}" data-ra-drop="haraka:0" tabindex="0">
                            <span class="ra-haraka-target-glyph">${hs.placed ? escHtml(lt.glyph) : escHtml(lt.base)}</span>
                            <span class="ra-haraka-badge-slot">${escHtml(label)}</span>
                        </div>
                    `;
                }
                return `
                    <div class="ra-letter-box">
                        <span>${escHtml(lt.glyph)}</span>
                        <span class="ra-letter-sub">${escHtml(lt.harakaName)}</span>
                    </div>
                `;
            }).join('');

            const tilesHtml = hs.options.map(opt => `
                <button type="button"
                        class="ra-drag-tile ra-haraka-tile ${hs.solved ? 'is-used' : ''} ${inst.pickedTileId === opt.id ? 'is-picked' : ''}"
                        data-ra-drag="haraka:${escAttr(opt.id)}"
                        data-tile-value="${escAttr(opt.sym)}"
                        ${hs.solved ? 'disabled' : ''}>
                    <span>${escHtml(opt.sym)}</span>
                    <span class="ra-tile-caption">${escHtml(opt.name)}</span>
                </button>
            `).join('');

            return `
                ${subTabsHtml}
                <div class="ra-haraka-stage" dir="rtl">
                    <div style="display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;margin-bottom:6px;">
                        <span style="font-size:1.8rem;">${wordObj.emoji}</span>
                        <strong style="font-size:1.05rem;">اسمع كلمة (${escHtml(wordObj.word)}) وألبِس حرف (${escHtml(ht.glyphPlain)}) حركته الصحيحة!</strong>
                        <button type="button" class="ra-btn-action primary" data-ra-act="speakWord">🔊 اسمع</button>
                    </div>
                    <div class="ra-haraka-word-row">${wordRowHtml}</div>
                </div>
                <div class="ra-tray-wrap" dir="rtl">
                    <div class="ra-tray-label">🎵 اسحب الحركة المناسبة وضعها فوق الحرف المميّز:</div>
                    <div class="ra-tile-tray">${tilesHtml}</div>
                </div>
                ${hs.feedback ? `<div class="ra-feedback-banner ${hs.feedback.ok ? 'is-ok' : 'is-err'}">${escHtml(hs.feedback.msg)}</div>` : ''}
                ${hs.solved ? `
                    <div class="ra-merged-reveal">
                        <div class="ra-merged-word-big">🌟 أحسنت! ${escHtml(wordObj.word)}</div>
                        <button type="button" class="ra-btn-action primary" data-ra-act="nextWord">كلمة جديدة ⬅️</button>
                    </div>
                ` : ''}
            `;
        }

        if (inst.moveSubTab === 'train') {
            const ts = inst.trainState;
            const wagonsHtml = ts.placed.map((val, idx) => `
                <div class="ra-train-wagon ${val ? 'is-filled' : ''}" data-ra-drop="train:${idx}" tabindex="0">
                    <span>${val ? escHtml(val) : '؟'}</span>
                    <span class="ra-train-wagon-num">عربة ${idx + 1}</span>
                </div>
            `).join('');

            const tilesHtml = ts.tiles.map(t => {
                const used = ts.usedIds.includes(t.id);
                return `
                    <button type="button"
                            class="ra-drag-tile ${used ? 'is-used' : ''} ${inst.pickedTileId === t.id ? 'is-picked' : ''}"
                            data-ra-drag="train:${escAttr(t.id)}"
                            data-tile-value="${escAttr(t.text)}"
                            ${used ? 'disabled' : ''}>
                        <span>${escHtml(t.text)}</span>
                        <span class="ra-tile-caption">مقطع</span>
                    </button>
                `;
            }).join('');

            return `
                ${subTabsHtml}
                <div class="ra-prompt-bar" dir="rtl">
                    <div class="ra-prompt-hero">
                        <div class="ra-word-emoji">${wordObj.emoji}</div>
                        <div>
                            <div class="ra-prompt-title">🚂 قطار المقاطع: ركّب مقاطع كلمة (${escHtml(wordObj.word)}) بالترتيب!</div>
                            <div class="ra-prompt-hint">ابدأ من العربة رقم ١ على اليمين قرب القاطرة الحمراء</div>
                        </div>
                    </div>
                    <div style="display:flex;gap:8px;">
                        <button type="button" class="ra-btn-action primary" data-ra-act="speakWord">🔊 اسمع</button>
                        <button type="button" class="ra-btn-action" data-ra-act="resetTrain">🔄 إعادة</button>
                    </div>
                </div>

                <div class="ra-train-wrap">
                    <div class="ra-train-engine" aria-hidden="true">🚂</div>
                    ${wagonsHtml}
                </div>

                <div class="ra-tray-wrap" dir="rtl">
                    <div class="ra-tray-label">🧩 اسحب المقاطع المبعثرة إلى عربات القطار:</div>
                    <div class="ra-tile-tray">${tilesHtml}</div>
                </div>

                ${ts.feedback ? `<div class="ra-feedback-banner ${ts.feedback.ok ? 'is-ok' : 'is-err'}">${escHtml(ts.feedback.msg)}</div>` : ''}
                ${ts.solved ? `
                    <div class="ra-merged-reveal">
                        <div class="ra-merged-word-big">🚂 توت توت! اكتمل القطار: ${escHtml(wordObj.word)}</div>
                        <button type="button" class="ra-btn-action primary" data-ra-act="nextWord">كلمة جديدة ⬅️</button>
                    </div>
                ` : ''}
            `;
        }

        // الفرز بالسحب
        const ss = inst.sortState;
        const deck = ss.deck;
        const basketsHtml = deck.baskets.map((b, bIdx) => `
            <div class="ra-basket" data-basket="${bIdx}" data-ra-drop="sort:${bIdx}" tabindex="0">
                <div class="ra-basket-title">${b.icon} ${escHtml(b.label)}</div>
                <div class="ra-basket-items">
                    ${ss.buckets[bIdx].length > 0
                        ? ss.buckets[bIdx].map(lbl => `<span class="ra-sorted-chip">${escHtml(lbl)}</span>`).join('')
                        : `<span class="ra-basket-hint">أسقط البطاقات المناسبة هنا</span>`
                    }
                </div>
            </div>
        `).join('');

        const itemsHtml = ss.items.map(it => {
            const used = ss.placedLabels.includes(it.id);
            return `
                <button type="button"
                        class="ra-drag-tile ra-sort-item ${used ? 'is-used' : ''} ${inst.pickedTileId === it.id ? 'is-picked' : ''}"
                        data-ra-drag="sort:${escAttr(it.id)}"
                        data-tile-value="${escAttr(it.label)}"
                        ${used ? 'disabled' : ''}>
                    <span>${escHtml(it.label)}</span>
                </button>
            `;
        }).join('');

        return `
            ${subTabsHtml}
            <div class="ra-prompt-bar" dir="rtl">
                <div class="ra-prompt-hero">
                    <div class="ra-word-emoji">🧺</div>
                    <div>
                        <div class="ra-prompt-title">${escHtml(deck.title)}</div>
                        <div class="ra-prompt-hint">اسحب كل بطاقة وضعها في السلة الصحيحة، أو انقر البطاقة ثم السلة</div>
                    </div>
                </div>
                <button type="button" class="ra-btn-action" data-ra-act="resetSort">🔄 إعادة الفرز</button>
            </div>

            <div class="ra-sort-baskets" dir="rtl">${basketsHtml}</div>

            <div class="ra-tray-wrap" dir="rtl">
                <div class="ra-tile-tray">${itemsHtml}</div>
            </div>

            ${ss.feedback ? `<div class="ra-feedback-banner ${ss.feedback.ok ? 'is-ok' : 'is-err'}">${escHtml(ss.feedback.msg)}</div>` : ''}
            ${ss.solved ? `
                <div class="ra-merged-reveal">
                    <div class="ra-merged-word-big">🎉 فرز ذكي ممتاز! كل البطاقات في مكانها!</div>
                    <button type="button" class="ra-btn-action primary" data-ra-act="resetSort">🔄 جولة أخرى</button>
                </div>
            ` : ''}
        `;
    }

    function renderQuizStage(inst) {
        const qz = inst.quizState;
        const starsHtml = Array.from({ length: qz.questions.length }, (_, i) => `
            <span class="ra-star-pip ${i < qz.starsEarned ? 'earned' : ''}">${i < qz.starsEarned ? '⭐' : '☆'}</span>
        `).join('');

        if (qz.finished) {
            return `
                <div class="ra-celebration" dir="rtl">
                    <div class="ra-celebration-trophy">🏆</div>
                    <h3 class="ra-celebration-title">مبروك يا بطل القراءة!</h3>
                    <div class="ra-celebration-sub">
                        حصلتَ على <strong>${qz.starsEarned} / ${qz.questions.length}</strong> في تحدي النجوم (+٣ نجوم في رصيدك ⭐)
                    </div>
                    <div class="ra-quiz-stars" style="justify-content:center;margin-bottom:16px;">${starsHtml}</div>
                    <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
                        <button type="button" class="ra-btn-action primary" data-ra-act="restartQuiz">🔄 تحدٍّ جديد</button>
                        <button type="button" class="ra-btn-action" data-ra-act="setMode" data-val="missing">🧲 العودة للحرف الناقص</button>
                    </div>
                </div>
            `;
        }

        const q = qz.questions[qz.idx];
        let bodyHtml = '';

        if (q.type === 'missing') {
            const frame = q.wordObj.letters.map((lt, idx) => {
                if (idx === q.targetIdx) {
                    return `<div class="ra-drop-slot" data-ra-drop="quiz_missing:0"><span>؟</span><span class="ra-letter-sub">أسقط هنا</span></div>`;
                }
                return `<div class="ra-letter-box"><span>${escHtml(lt.glyph)}</span></div>`;
            }).join('');
            const tiles = q.options.map(op => `
                <button type="button" class="ra-drag-tile ${inst.pickedTileId === op.id ? 'is-picked' : ''}"
                        data-ra-drag="quiz:${escAttr(op.id)}" data-tile-value="${escAttr(op.label)}">
                    <span>${escHtml(op.label)}</span>
                </button>
            `).join('');
            bodyHtml = `
                <div class="ra-word-frame">${frame}</div>
                <div class="ra-tile-tray">${tiles}</div>
            `;
        } else if (q.type === 'haraka') {
            const ht = q.wordObj.harakaTarget;
            const frame = q.wordObj.letters.map((lt, idx) => {
                if (idx === ht.letterIdx) {
                    return `<div class="ra-haraka-target" data-ra-drop="quiz_haraka:0"><span class="ra-haraka-target-glyph">${escHtml(lt.base)}</span><span class="ra-haraka-badge-slot">ألبِس الحركة</span></div>`;
                }
                return `<div class="ra-letter-box"><span>${escHtml(lt.glyph)}</span></div>`;
            }).join('');
            const tiles = q.options.map(op => `
                <button type="button" class="ra-drag-tile ra-haraka-tile ${inst.pickedTileId === op.id ? 'is-picked' : ''}"
                        data-ra-drag="quiz:${escAttr(op.id)}" data-tile-value="${escAttr(op.label)}">
                    <span>${escHtml(op.sym)}</span>
                    <span class="ra-tile-caption">${escHtml(op.label)}</span>
                </button>
            `).join('');
            bodyHtml = `
                <div class="ra-haraka-word-row">${frame}</div>
                <div class="ra-tile-tray">${tiles}</div>
            `;
        } else if (q.type === 'spot') {
            const boxes = q.wordObj.letters.map((lt, idx) => `
                <button type="button" class="ra-drag-tile" data-ra-act="quizSpotPick" data-val="${idx}">
                    <span>${escHtml(lt.glyph)}</span>
                    <span class="ra-tile-caption">${escHtml(lt.pos)}</span>
                </button>
            `).join('');
            bodyHtml = `<div class="ra-tile-tray" style="margin:14px 0;">${boxes}</div>`;
        } else {
            const baskets = q.baskets.map((b, bIdx) => `
                <div class="ra-basket" data-basket="${bIdx}" data-ra-drop="quiz_sort:${bIdx}" tabindex="0" role="button">
                    <div class="ra-basket-title">${b.icon} ${escHtml(b.label)}</div>
                    <div class="ra-basket-hint">أسقط أو انقر هنا</div>
                </div>
            `).join('');
            bodyHtml = `
                <div class="ra-sort-baskets" dir="rtl">${baskets}</div>
                <div class="ra-tile-tray">
                    <button type="button" class="ra-drag-tile ra-sort-item ${inst.pickedTileId === 'qs_item' ? 'is-picked' : ''}"
                            data-ra-drag="quiz:qs_item" data-tile-value="${escAttr(q.sortItem.label)}">
                        <span>${escHtml(q.sortItem.label)}</span>
                    </button>
                </div>
            `;
        }

        return `
            <div class="ra-quiz-header" dir="rtl">
                <div class="ra-quiz-counter">السؤال ${qz.idx + 1} من ${qz.questions.length}</div>
                <div class="ra-quiz-stars">${starsHtml}</div>
            </div>
            <div class="ra-quiz-card" dir="rtl">
                <div class="ra-quiz-prompt">
                    🎯 ${escHtml(q.prompt)}
                </div>
                ${bodyHtml}
                ${qz.feedback ? `<div class="ra-feedback-banner ${qz.feedback.ok ? 'is-ok' : 'is-err'}" style="justify-content:center;margin-top:14px;">${escHtml(qz.feedback.msg)}</div>` : ''}
            </div>
        `;
    }

    // ==========================================================================
    // 8. التحديث والتصيير الرئيسي ومعالجة السحب والإفلات
    // ==========================================================================
    function renderInstance(inst) {
        if (!inst || !inst.container) return;
        cleanupDrag();
        const deck = inst.deck;
        const words = deck.words || [W_BANK.baba];
        const wordObj = getWord(inst);

        const wordPillsHtml = words.map((wd, idx) => `
            <button type="button"
                    class="ra-word-pill ${inst.wordIdx === idx ? 'active' : ''} ${inst.doneWords.has(idx) ? 'is-done' : ''}"
                    data-ra-act="selectWord" data-val="${idx}">
                <span>${wd.emoji}</span> <span>${escHtml(wd.word)}</span>
            </button>
        `).join('');

        let stageHtml = '';
        if (inst.mode === 'missing') stageHtml = renderMissingStage(inst, wordObj);
        else if (inst.mode === 'explore') stageHtml = renderExploreStage(inst, wordObj);
        else if (inst.mode === 'movements') stageHtml = renderMovementsStage(inst, wordObj);
        else stageHtml = renderQuizStage(inst);

        inst.container.innerHTML = `
            <div class="ra-card" data-ra-instance="${escAttr(inst.id)}" dir="rtl">
                <div class="ra-card-header">
                    <div class="ra-card-header-info">
                        <div class="ra-card-icon" aria-hidden="true">🧩</div>
                        <div>
                            <h3 class="ra-card-title">${escHtml(deck.title)}</h3>
                            <p class="ra-card-subtitle">${escHtml(deck.subtitle)}</p>
                        </div>
                    </div>
                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                        <span class="ra-topbar-badge">${escHtml(deck.unitLabel)}</span>
                        ${inst.showFullscreenBtn ? `<button type="button" class="ra-btn-action" data-ra-act="openModal">⛶ عرض موسّع</button>` : ''}
                    </div>
                </div>

                <div class="ra-word-pills" role="group" aria-label="كلمات التمرين">
                    <span class="ra-word-pills-label">اختر كلمة:</span>
                    ${wordPillsHtml}
                </div>

                <div class="ra-mode-tabs" role="tablist" aria-label="أوضاع تشريح القراءة">
                    <button type="button" role="tab" aria-selected="${inst.mode === 'missing'}"
                            class="ra-mode-btn ${inst.mode === 'missing' ? 'active' : ''}" data-ra-act="setMode" data-val="missing">
                        <span>🧲</span> <span>الحرف الناقص</span>
                    </button>
                    <button type="button" role="tab" aria-selected="${inst.mode === 'movements'}"
                            class="ra-mode-btn ${inst.mode === 'movements' ? 'active' : ''}" data-ra-act="setMode" data-val="movements">
                        <span>🎭</span> <span>حركات ومقاطع</span>
                    </button>
                    <button type="button" role="tab" aria-selected="${inst.mode === 'explore'}"
                            class="ra-mode-btn ${inst.mode === 'explore' ? 'active' : ''}" data-ra-act="setMode" data-val="explore">
                        <span>🔍</span> <span>استكشف الكلمة</span>
                    </button>
                    <button type="button" role="tab" aria-selected="${inst.mode === 'quiz'}"
                            class="ra-mode-btn ${inst.mode === 'quiz' ? 'active' : ''}" data-ra-act="setMode" data-val="quiz">
                        <span>🎯</span> <span>تحدي النجوم</span>
                    </button>
                </div>

                <div class="ra-stage">${stageHtml}</div>
            </div>
        `;

        bindInstanceEvents(inst);
    }

    function applyDrop(inst, dragKey, dropKey) {
        const [dragKind, dragId] = dragKey.split(':');
        const [dropKind, dropParam] = dropKey.split(':');
        const wordObj = getWord(inst);

        if (dragKind === 'missing' && dropKind === 'missing') {
            const ms = inst.missingState;
            const slotIdx = Number(dropParam);
            const tile = ms.tiles.find(t => t.id === dragId);
            if (!tile || ms.slots[slotIdx]) return;

            const expectedLetter = wordObj.letters[slotIdx];
            if (tile.glyph === expectedLetter.glyph || tile.base === expectedLetter.base) {
                ms.slots[slotIdx] = expectedLetter.glyph;
                ms.usedTileIds.push(tile.id);
                inst.pickedTileId = null;
                playSfx('snap');
                speakPhoneme(expectedLetter.base);

                const allFilled = ms.indices.every(i => Boolean(ms.slots[i]));
                if (allFilled) {
                    ms.solved = true;
                    ms.feedback = { ok: true, msg: `🌟 رائع يا بطل! أكملت كلمة «${wordObj.word}» بنجاح!` };
                    inst.doneWords.add(inst.wordIdx);
                    playSfx('success');
                    setTimeout(() => speakTextOrKey(wordObj.word, wordObj.audioKey), 350);
                } else {
                    ms.feedback = { ok: true, msg: `✔️ أحسنت! بقي حرف آخر لتكتمل الكلمة.` };
                }
            } else {
                playSfx('wrong');
                ms.feedback = { ok: false, msg: `💡 قريب يا بطل! اسمع صوت الكلمة وجرّب حرفاً آخر.` };
            }
            renderInstance(inst);
            if (!ms.solved && ms.feedback && !ms.feedback.ok) {
                const slotEl = inst.container.querySelector(`[data-ra-drop="${dropKey}"]`);
                if (slotEl) {
                    slotEl.classList.add('is-wrong');
                    setTimeout(() => slotEl.classList.remove('is-wrong'), 450);
                }
            }
            return;
        }

        if (dragKind === 'haraka' && dropKind === 'haraka') {
            const hs = inst.harakaState;
            const opt = hs.options.find(o => o.id === dragId);
            if (!opt || hs.solved) return;
            if (opt.name === wordObj.harakaTarget.expected) {
                hs.placed = opt.name;
                hs.solved = true;
                hs.feedback = { ok: true, msg: `🎉 ممتاز! ألبستَ الحرف حركته الصحيحة (${opt.name})!` };
                inst.pickedTileId = null;
                playSfx('success');
                setTimeout(() => speakTextOrKey(wordObj.word, wordObj.audioKey), 250);
            } else {
                playSfx('wrong');
                hs.feedback = { ok: false, msg: `💡 هذه حركة (${opt.name})، استمع للكلمة وجرّب الحركة المناسبة!` };
            }
            renderInstance(inst);
            return;
        }

        if (dragKind === 'train' && dropKind === 'train') {
            const ts = inst.trainState;
            const wagonIdx = Number(dropParam);
            const tile = ts.tiles.find(t => t.id === dragId);
            if (!tile || ts.placed[wagonIdx]) return;
            const expectedSyl = wordObj.syllables[wagonIdx];
            if (tile.text === expectedSyl) {
                ts.placed[wagonIdx] = tile.text;
                ts.usedIds.push(tile.id);
                inst.pickedTileId = null;
                playSfx('snap');
                if (ts.placed.every(Boolean)) {
                    ts.solved = true;
                    ts.feedback = { ok: true, msg: `🚂 أحسنت! اكتمل قطار كلمة «${wordObj.word}»!` };
                    playSfx('train');
                    setTimeout(() => speakTextOrKey(wordObj.word, wordObj.audioKey), 350);
                } else {
                    ts.feedback = { ok: true, msg: `✔️ مقطع صحيح في العربة ${wagonIdx + 1}! واصل!` };
                }
            } else {
                playSfx('wrong');
                ts.feedback = { ok: false, msg: `💡 هذا المقطع (${tile.text}) مكانه في عربة أخرى! ركّز في ترتيب الأصوات.` };
            }
            renderInstance(inst);
            return;
        }

        if (dragKind === 'sort' && dropKind === 'sort') {
            const ss = inst.sortState;
            const bIdx = Number(dropParam);
            const item = ss.items.find(it => it.id === dragId);
            if (!item || ss.placedLabels.includes(item.id)) return;
            if (item.basketIdx === bIdx) {
                ss.buckets[bIdx].push(item.label);
                ss.placedLabels.push(item.id);
                inst.pickedTileId = null;
                playSfx('snap');
                if (ss.placedLabels.length === ss.items.length) {
                    ss.solved = true;
                    ss.feedback = { ok: true, msg: '🌟 عبقري! فرزتَ كل البطاقات في السلال الصحيحة!' };
                    playSfx('success');
                } else {
                    ss.feedback = { ok: true, msg: `✔️ رائع! «${item.label}» في السلة الصحيحة.` };
                }
            } else {
                playSfx('wrong');
                ss.feedback = { ok: false, msg: `💡 جرّب وضع «${item.label}» في السلة الأخرى!` };
            }
            renderInstance(inst);
            return;
        }

        if (dragKind === 'quiz') {
            const qz = inst.quizState;
            const q = qz.questions[qz.idx];
            if (!q || qz.finished) return;
            let ok = false;

            if (q.type === 'missing' && dropKind === 'quiz_missing') {
                const opt = q.options.find(o => o.id === dragId);
                ok = Boolean(opt && opt.label === q.answer);
            } else if (q.type === 'haraka' && dropKind === 'quiz_haraka') {
                const opt = q.options.find(o => o.id === dragId);
                ok = Boolean(opt && opt.label === q.answer);
            } else if (q.type === 'sort' && dropKind === 'quiz_sort') {
                ok = Number(dropParam) === q.sortItem.basketIdx;
            } else {
                return;
            }

            handleQuizVerdict(inst, ok);
        }
    }

    function handleQuizVerdict(inst, ok) {
        const qz = inst.quizState;
        inst.pickedTileId = null;
        if (ok) {
            qz.starsEarned++;
            qz.feedback = { ok: true, msg: '⭐ إجابة بطلة! أحسنت!' };
            playSfx('success');
            if (qz.idx + 1 >= qz.questions.length) {
                qz.finished = true;
                if (!qz.rewardClaimed) {
                    qz.rewardClaimed = true;
                    const stats = loadStats();
                    stats.completedLessons[inst.lessonId] = Date.now();
                    stats.totalSolved = (stats.totalSolved || 0) + 1;
                    saveStats(stats);
                    if (typeof window.awardGamificationStars === 'function') {
                        window.awardGamificationStars(3, 'reading_anatomy');
                    }
                }
            } else {
                qz.idx++;
            }
        } else {
            playSfx('wrong');
            qz.feedback = { ok: false, msg: '💡 حاول مرة أخرى يا بطل، أنت تستطيع!' };
        }
        renderInstance(inst);
    }

    function findDropKeyAtPoint(root, x, y) {
        const drops = root.querySelectorAll('[data-ra-drop]');
        let bestKey = null;
        let bestEl = null;
        let bestDist = Infinity;
        const pad = 24;

        drops.forEach(el => {
            el.classList.remove('is-over');
            const rect = el.getBoundingClientRect();
            if (x >= rect.left - pad && x <= rect.right + pad && y >= rect.top - pad && y <= rect.bottom + pad) {
                const cx = (rect.left + rect.right) / 2;
                const cy = (rect.top + rect.bottom) / 2;
                const d = Math.hypot(x - cx, y - cy);
                if (d < bestDist) {
                    bestDist = d;
                    bestKey = el.getAttribute('data-ra-drop');
                    bestEl = el;
                }
            }
        });

        if (bestEl) bestEl.classList.add('is-over');
        return bestKey;
    }

    function bindInstanceEvents(inst) {
        const root = inst.container.querySelector(`[data-ra-instance="${inst.id}"]`);
        if (!root) return;

        // 1. نقر الأجزاء في وضع استكشف الكلمة SVG
        root.querySelectorAll('[data-ra-part]').forEach(el => {
            el.addEventListener('click', () => {
                stopAutoStep(inst);
                const idx = Number(el.getAttribute('data-ra-part'));
                inst.selectedPartIdx = idx;
                const lt = getWord(inst).letters[idx];
                if (lt) speakPhoneme(lt.base);
                renderInstance(inst);
            });
            el.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    el.click();
                }
            });
        });

        // 2. أزرار الإجراءات
        root.querySelectorAll('[data-ra-act]').forEach(btn => {
            btn.addEventListener('click', () => {
                const act = btn.getAttribute('data-ra-act');
                const val = btn.getAttribute('data-val');

                if (act === 'setMode') {
                    stopAutoStep(inst);
                    inst.mode = val || 'missing';
                    inst.pickedTileId = null;
                    if (inst.mode === 'quiz' && !inst.quizState) initQuizRound(inst);
                    renderInstance(inst);
                    return;
                }
                if (act === 'selectWord') {
                    stopAutoStep(inst);
                    inst.wordIdx = Number(val) || 0;
                    inst.pickedTileId = null;
                    resetWordStates(inst);
                    renderInstance(inst);
                    const wd = getWord(inst);
                    speakTextOrKey(wd.word, wd.audioKey);
                    return;
                }
                if (act === 'nextWord') {
                    stopAutoStep(inst);
                    const len = (inst.deck.words || []).length || 1;
                    inst.wordIdx = (inst.wordIdx + 1) % len;
                    inst.pickedTileId = null;
                    resetWordStates(inst);
                    renderInstance(inst);
                    const wd = getWord(inst);
                    speakTextOrKey(wd.word, wd.audioKey);
                    return;
                }
                if (act === 'setDiff') {
                    inst.diffLevel = Number(val) === 2 ? 2 : 1;
                    inst.pickedTileId = null;
                    initMissingRound(inst);
                    renderInstance(inst);
                    return;
                }
                if (act === 'setMoveSub') {
                    inst.moveSubTab = val || 'haraka';
                    inst.pickedTileId = null;
                    if (inst.moveSubTab === 'haraka' && !inst.harakaState) initHarakaRound(inst);
                    if (inst.moveSubTab === 'train' && !inst.trainState) initTrainRound(inst);
                    if (inst.moveSubTab === 'sort' && !inst.sortState) initSortRound(inst);
                    renderInstance(inst);
                    return;
                }
                if (act === 'speakWord') {
                    const wd = getWord(inst);
                    speakTextOrKey(wd.word, wd.audioKey);
                    return;
                }
                if (act === 'speakSelectedPart') {
                    const lt = getWord(inst).letters[inst.selectedPartIdx || 0];
                    if (lt) speakPhoneme(lt.base);
                    return;
                }
                if (act === 'toggleAutoExplore') {
                    if (inst.isAutoExplore) {
                        stopAutoStep(inst);
                        renderInstance(inst);
                    } else {
                        const letters = getWord(inst).letters || [];
                        if (!letters.length) return;
                        inst.isAutoExplore = true;
                        inst.selectedPartIdx = 0;
                        speakPhoneme(letters[0].base);
                        renderInstance(inst);
                        inst.exploreTimer = setInterval(() => {
                            if (!document.body.contains(inst.container)) {
                                stopAutoStep(inst);
                                return;
                            }
                            if (inst.selectedPartIdx + 1 < letters.length) {
                                inst.selectedPartIdx++;
                                speakPhoneme(letters[inst.selectedPartIdx].base);
                                renderInstance(inst);
                            } else {
                                stopAutoStep(inst);
                                const wd = getWord(inst);
                                speakTextOrKey(wd.word, wd.audioKey);
                                renderInstance(inst);
                            }
                        }, 1550);
                    }
                    return;
                }
                if (act === 'resetTrain') {
                    inst.pickedTileId = null;
                    initTrainRound(inst);
                    renderInstance(inst);
                    return;
                }
                if (act === 'resetSort') {
                    inst.pickedTileId = null;
                    initSortRound(inst);
                    renderInstance(inst);
                    return;
                }
                if (act === 'restartQuiz') {
                    inst.pickedTileId = null;
                    initQuizRound(inst);
                    renderInstance(inst);
                    return;
                }
                if (act === 'quizSpotPick') {
                    const q = inst.quizState && inst.quizState.questions[inst.quizState.idx];
                    if (q && q.type === 'spot') {
                        handleQuizVerdict(inst, Number(val) === q.targetIdx);
                    }
                    return;
                }
                if (act === 'openModal') {
                    openModal(inst.lessonId, inst.mode);
                }
            });
        });

        // 3. النقر المباشر ودعم لوحة المفاتيح على مناطق الإفلات عندما تكون بطاقة محددة
        root.querySelectorAll('[data-ra-drop]').forEach(dropEl => {
            dropEl.addEventListener('click', () => {
                let dKey = inst.pickedDragKey;
                const dropKey = dropEl.getAttribute('data-ra-drop');
                if (!dKey && dropKey && dropKey.startsWith('quiz_sort:')) {
                    dKey = 'quiz:qs_item';
                }
                if (!dKey) return;
                inst.pickedDragKey = null;
                applyDrop(inst, dKey, dropKey);
            });
            dropEl.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    dropEl.click();
                }
            });
        });

        // 4. محرك السحب والإفلات الموحّد Pointer Events + بديل النقر السريع ولوحة المفاتيح
        root.querySelectorAll('[data-ra-drag]').forEach(tile => {
            tile.addEventListener('keydown', (e) => {
                if (tile.disabled) return;
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    const dragKey = tile.getAttribute('data-ra-drag');
                    const [, tileId] = dragKey.split(':');
                    const tileBase = tile.getAttribute('data-tile-base');
                    playSfx('pick');
                    if (tileBase && PHONEME_MAP[tileBase]) speakPhoneme(tileBase);

                    const allDrops = Array.from(root.querySelectorAll('[data-ra-drop]'))
                        .filter(el => !el.classList.contains('is-filled'));
                    if (allDrops.length === 1) {
                        applyDrop(inst, dragKey, allDrops[0].getAttribute('data-ra-drop'));
                    } else {
                        inst.pickedTileId = (inst.pickedTileId === tileId) ? null : tileId;
                        inst.pickedDragKey = inst.pickedTileId ? dragKey : null;
                        renderInstance(inst);
                    }
                }
            });
            tile.addEventListener('pointerdown', (e) => {
                if (tile.disabled) return;
                if (e.button && e.button !== 0) return;
                e.preventDefault();
                cleanupDrag();

                const dragKey = tile.getAttribute('data-ra-drag');
                const [, tileId] = dragKey.split(':');
                const startX = e.clientX;
                const startY = e.clientY;
                const glyphText = tile.getAttribute('data-tile-value') || tile.textContent.trim();
                const tileBase = tile.getAttribute('data-tile-base');
                let moved = false;
                let ghost = null;

                const onMove = (ev) => {
                    const dx = ev.clientX - startX;
                    const dy = ev.clientY - startY;
                    if (!moved && Math.hypot(dx, dy) >= 8) {
                        moved = true;
                        tile.classList.add('is-dragging');
                        ghost = document.createElement('div');
                        ghost.className = 'ra-drag-ghost';
                        ghost.textContent = glyphText;
                        document.body.appendChild(ghost);
                        playSfx('pick');
                    }
                    if (moved && ghost) {
                        ghost.style.left = `${ev.clientX}px`;
                        ghost.style.top = `${ev.clientY}px`;
                        findDropKeyAtPoint(root, ev.clientX, ev.clientY);
                    }
                };

                const finishPointer = (ev, cancelled) => {
                    cleanupDrag();
                    tile.classList.remove('is-dragging');
                    root.querySelectorAll('[data-ra-drop].is-over').forEach(el => el.classList.remove('is-over'));

                    if (cancelled) return;

                    if (moved) {
                        const targetDropKey = findDropKeyAtPoint(root, ev.clientX, ev.clientY);
                        root.querySelectorAll('[data-ra-drop].is-over').forEach(el => el.classList.remove('is-over'));
                        if (targetDropKey) {
                            applyDrop(inst, dragKey, targetDropKey);
                        }
                    } else {
                        // نقر سريع دون سحب: تشغيل الصوت + وضع ذكي إذا كان هناك فراغ واحد فقط
                        playSfx('pick');
                        if (tileBase && PHONEME_MAP[tileBase]) speakPhoneme(tileBase);

                        const allDrops = Array.from(root.querySelectorAll('[data-ra-drop]'))
                            .filter(el => !el.classList.contains('is-filled'));

                        if (allDrops.length === 1) {
                            applyDrop(inst, dragKey, allDrops[0].getAttribute('data-ra-drop'));
                        } else {
                            inst.pickedTileId = (inst.pickedTileId === tileId) ? null : tileId;
                            inst.pickedDragKey = inst.pickedTileId ? dragKey : null;
                            renderInstance(inst);
                        }
                    }
                };

                const onUp = (ev) => finishPointer(ev, false);
                const onCancel = (ev) => finishPointer(ev, true);

                window.addEventListener('pointermove', onMove, { passive: true });
                window.addEventListener('pointerup', onUp);
                window.addEventListener('pointercancel', onCancel);

                _activeDragCleanup = () => {
                    window.removeEventListener('pointermove', onMove);
                    window.removeEventListener('pointerup', onUp);
                    window.removeEventListener('pointercancel', onCancel);
                    if (ghost && ghost.parentNode) ghost.remove();
                };
            });
        });
    }

    // ==========================================================================
    // 9. التثبيت داخل الدرس + النافذة الموسعة الشاملة (Modal)
    // ==========================================================================
    function mount(container, lessonId, options) {
        if (!container) return null;
        const opts = options || {};
        stopAllInContainer(container);

        const id = `ra_${++_instanceSeq}`;
        const inst = {
            id,
            container,
            lessonId: lessonId || 'tab-letter_b',
            deck: getLessonDeck(lessonId),
            mode: opts.initialMode || 'missing',
            moveSubTab: opts.moveSubTab || 'haraka',
            wordIdx: 0,
            diffLevel: 1,
            selectedPartIdx: 0,
            isAutoExplore: false,
            exploreTimer: null,
            pickedTileId: null,
            pickedDragKey: null,
            doneWords: new Set(),
            showFullscreenBtn: opts.showFullscreenBtn !== false,
            missingState: null,
            harakaState: null,
            trainState: null,
            sortState: null,
            quizState: null
        };

        resetWordStates(inst);
        initSortRound(inst);
        initQuizRound(inst);
        _instances.set(id, inst);
        renderInstance(inst);
        return inst;
    }

    function stopAllInContainer(container) {
        _instances.forEach((inst, id) => {
            if (!inst.container || !document.body.contains(inst.container) || inst.container === container) {
                stopAutoStep(inst);
                if (inst.container === container || !document.body.contains(inst.container)) {
                    _instances.delete(id);
                }
            }
        });
    }

    function renderLessonPanel(lessonId, options) {
        const host = document.getElementById('lessonReadingAnatomyHost');
        if (!host) return;
        const deck = getLessonDeck(lessonId);
        if (!deck) {
            host.innerHTML = '';
            host.classList.add('hidden');
            return;
        }
        host.classList.remove('hidden');

        // إبقاء المختبر في أسفل مسرح الدرس دائماً بعد واجهة الدرس المحمّلة كسولاً
        const stageCard = host.parentElement;
        if (stageCard && stageCard.classList.contains('stage-card') && stageCard.lastElementChild !== host) {
            stageCard.appendChild(host);
        }

        host.innerHTML = `
            <div class="reading-anatomy-shell">
                <div class="ra-topbar" dir="rtl">
                    <div class="ra-topbar-title-group">
                        <span style="font-size:1.3rem;" aria-hidden="true">🧩</span>
                        <strong class="ra-topbar-title">مختبر تشريح الكلمات التفاعلي للدرس</strong>
                        <span class="ra-topbar-badge">سحب وإفلات • حركات • مقاطع</span>
                    </div>
                    <div class="ra-topbar-actions">
                        <span class="ra-credit-tag">إعداد المهندس أسامة خليل هاشم</span>
                        <button type="button" class="ra-btn-action" id="raLessonCollapseBtn" aria-expanded="true">🔽 طي المختبر</button>
                    </div>
                </div>
                <div id="raLessonMountBody"></div>
            </div>
        `;

        const mountBody = host.querySelector('#raLessonMountBody');
        const collapseBtn = host.querySelector('#raLessonCollapseBtn');
        if (collapseBtn && mountBody) {
            collapseBtn.addEventListener('click', () => {
                const isHidden = mountBody.style.display === 'none';
                mountBody.style.display = isHidden ? 'block' : 'none';
                collapseBtn.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
                collapseBtn.innerHTML = isHidden ? '🔽 طي المختبر' : '🔼 فتح المختبر';
            });
        }

        mount(mountBody, lessonId, Object.assign({ showFullscreenBtn: true }, options || {}));
    }

    function getActiveLessonId() {
        try {
            if (Array.isArray(window.flatLessonsList) && typeof window.currentLessonIndex === 'number') {
                const cur = window.flatLessonsList[window.currentLessonIndex];
                if (cur && cur.id) return cur.id;
            }
        } catch (e) {}
        return 'tab-letter_b';
    }

    function openModal(lessonId, initialMode, moveSubTab) {
        const modal = document.getElementById('readingAnatomyModal');
        if (!modal) return;
        const targetLessonId = lessonId || getActiveLessonId();
        modal.style.display = 'flex';

        const unitPillsEl = document.getElementById('raModalUnitPills');
        const lessonSelectEl = document.getElementById('raModalLessonSelect');
        const mountBody = document.getElementById('raModalMountBody');

        const currData = Array.isArray(window.CURRICULUM_DATA) ? window.CURRICULUM_DATA : [];
        let activeUnitId = currData[0] ? currData[0].id : 'unit_prep';
        currData.forEach(u => {
            if (Array.isArray(u.lessons) && u.lessons.some(l => l.id === targetLessonId)) {
                activeUnitId = u.id;
            }
        });

        function populateLessonsSelect(unitId, selectedLid) {
            if (!lessonSelectEl) return;
            const unitObj = currData.find(u => u.id === unitId) || currData[0];
            const lessons = (unitObj && unitObj.lessons) ? unitObj.lessons : [];
            lessonSelectEl.innerHTML = lessons.map(l => `
                <option value="${escAttr(l.id)}" ${l.id === selectedLid ? 'selected' : ''}>${escHtml(l.title)}</option>
            `).join('');
        }

        if (unitPillsEl && currData.length) {
            unitPillsEl.innerHTML = currData.map(u => `
                <button type="button" class="ra-unit-pill ${u.id === activeUnitId ? 'active' : ''}" data-ra-unit="${escAttr(u.id)}">
                    ${u.icon || '📘'} ${escHtml(u.title)}
                </button>
            `).join('');

            unitPillsEl.querySelectorAll('[data-ra-unit]').forEach(btn => {
                btn.addEventListener('click', () => {
                    activeUnitId = btn.getAttribute('data-ra-unit');
                    unitPillsEl.querySelectorAll('[data-ra-unit]').forEach(b => b.classList.toggle('active', b === btn));
                    const uObj = currData.find(u => u.id === activeUnitId);
                    const firstLid = (uObj && uObj.lessons && uObj.lessons[0]) ? uObj.lessons[0].id : 'tab-letter_b';
                    populateLessonsSelect(activeUnitId, firstLid);
                    mount(mountBody, firstLid, { showFullscreenBtn: false, initialMode: initialMode || 'missing', moveSubTab });
                });
            });
        }

        populateLessonsSelect(activeUnitId, targetLessonId);
        if (lessonSelectEl) {
            lessonSelectEl.onchange = () => {
                mount(mountBody, lessonSelectEl.value, { showFullscreenBtn: false, initialMode: initialMode || 'missing', moveSubTab });
            };
        }

        mount(mountBody, targetLessonId, {
            showFullscreenBtn: false,
            initialMode: initialMode || 'missing',
            moveSubTab
        });
    }

    function closeModal() {
        cleanupDrag();
        const modal = document.getElementById('readingAnatomyModal');
        const mountBody = document.getElementById('raModalMountBody');
        if (mountBody) stopAllInContainer(mountBody);
        if (modal) modal.style.display = 'none';
    }

    function quickLaunch(mode, moveSubTab) {
        openModal(getActiveLessonId(), mode || 'missing', moveSubTab);
    }

    window.ReadingAnatomyEngine = {
        getLessonDeck,
        mount,
        renderLessonPanel,
        openModal,
        closeModal,
        quickLaunch,
        getAllLessonIds: () => Object.keys(LESSON_ANATOMY_BANK)
    };
})(window, document);
