/* Reactive Application State & AI Advisory Engine */
(function () {
  const STORAGE_KEY = 'fixwala_platform_state_v1';

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function createInitialState() {
    const pt = clone(window.SEED_DATA.priceTable);
    const presetDb = clone(window.SEED_DATA.scanPresets[0]);
    const dbRow = pt.find((r) => r.id === 'pt-db-mcb');

    const initialAiResult = {
      id: 'AI-9012',
      presetId: presetDb.id,
      category: presetDb.category,
      image: presetDb.image,
      isBlurry: false,
      priceTableId: dbRow.id,
      faults: presetDb.faults,
      severity: 'high',
      safety_warning: presetDb.safetyWarningEn,
      safety_warning_ur: presetDb.safetyWarningUr,
      likely_cause: presetDb.likelyCauseEn,
      likely_cause_ur: presetDb.likelyCauseUr,
      cost_min_pkr: dbRow.minPkr,
      cost_max_pkr: dbRow.maxPkr,
      est_hours: dbRow.estHours,
      needs_professional: true,
      confidence: presetDb.confidence,
      createdAt: '2026-12-18 19:40',
      descriptionEn: presetDb.descriptionEn,
      descriptionUr: presetDb.descriptionUr,
    };

    return {
      lang: 'en',
      theme: 'light',
      screen: 'landing',
      user: {
        loggedIn: false,
        role: 'customer',
        name: 'Ayesha Siddiqui',
        phone: '300 4512987',
        whatsapp: true,
      },
      selectedProviderId: 'prov-tariq',
      providerAvailable: true,
      adminTab: 'jobs',
      offerSort: 'recommended',
      activeJobId: 'JOB-2094',
      selectedChatOfferId: 'OFF-1',
      openFaqIndex: 0,
      selectedPinId: 1,
      showJson: false,
      aiScanning: false,
      postDraft: {
        category: 'electrical',
        area: 'gulberg',
        urgency: 'today',
        budget: '',
        description: presetDb.descriptionEn,
        contextChips: ['mcb', 'db-board', 'geyser', 'load-shedding'],
        presetId: 'preset-db-high',
        uploadedImage: null,
        isBlurryUpload: false,
      },
      priceTable: pt,
      providers: clone(window.SEED_DATA.providers),
      disputes: clone(window.SEED_DATA.disputes),
      activeAiResult: initialAiResult,
      aiChat: [
        {
          role: 'assistant',
          en: 'I have reviewed your DB board photo as an advisor only. Because of the scorch mark on the MCB terminal, please switch off the main supply before touching anything. Ask me anything in English or Urdu.',
          ur: 'میں نے صرف مشیر کی حیثیت سے آپ کے ڈی بی بورڈ کی تصویر دیکھی ہے۔ بریکر پر جلنے کے نشان کی وجہ سے پہلے مین سپلائی بند کر دیں۔ آپ اردو یا انگریزی میں سوال پوچھ سکتے ہیں۔',
        },
      ],
      aiLogs: [
        {
          ...clone(initialAiResult),
          jobTitle: 'DB Board MCB scorching & tripping',
          area: 'gulberg',
          flagged: false,
          reviewStatus: 'pending',
          note: '',
        },
        {
          id: 'AI-8988',
          presetId: 'preset-wood-med',
          category: 'woodwork',
          jobTitle: 'Sheesham wardrobe drooping door',
          area: 'model-town',
          severity: 'medium',
          safety_warning: '',
          likely_cause: 'Heavy solid sheesham door sagging on loosened concealed hinge screws.',
          cost_min_pkr: 1600,
          cost_max_pkr: 3800,
          est_hours: 2.0,
          needs_professional: false,
          confidence: 0.84,
          faults: clone(window.SEED_DATA.scanPresets[1].faults),
          createdAt: '2026-12-17 15:18',
          flagged: false,
          reviewStatus: 'reviewed',
          note: 'Accurate Lahore carpenter estimate confirmed after completion.',
        },
        {
          id: 'AI-8941',
          presetId: 'preset-blurry-low',
          category: 'electrical',
          jobTitle: 'Unclear UPS wiring snapshot',
          area: 'dha',
          severity: 'medium',
          safety_warning: 'Ask user to switch off warm/smelling breakers and retake clear photo.',
          likely_cause: 'Low visual clarity prevented reliable diagnosis.',
          cost_min_pkr: 1500,
          cost_max_pkr: 3500,
          est_hours: 1.5,
          needs_professional: true,
          confidence: 0.34,
          faults: [],
          createdAt: '2026-12-16 11:04',
          flagged: true,
          reviewStatus: 'flagged',
          note: 'Auto-checked: AI rightly declined to guess due to blur.',
        },
      ],
      jobs: [
        {
          id: 'JOB-2094',
          titleEn: 'DB Board Scorched MCB & Geyser Tripping',
          titleUr: 'ڈی بی بورڈ کا جلا ہوا بریکر اور گیزر ٹرپنگ',
          category: 'electrical',
          area: 'gulberg',
          urgency: 'today',
          customerName: 'Ayesha Siddiqui',
          status: 'active',
          stage: 'on_the_way',
          aiMin: dbRow.minPkr,
          aiMax: dbRow.maxPkr,
          agreedPrice: 3400,
          assignedProviderId: 'prov-tariq',
          image: 'assets/images/scan-db-board.jpg',
          createdAt: '2026-12-18 19:42',
          paymentMethod: 'jazzcash',
          paid: false,
          rating: 5,
          reviewText: '',
        },
        {
          id: 'JOB-2091',
          titleEn: 'Sheesham Wardrobe Hinge & Polish Touch-up',
          titleUr: 'شیشم الماری کے قبضے اور پالش کا کام',
          category: 'woodwork',
          area: 'model-town',
          urgency: 'normal',
          customerName: 'Bilal Qureshi',
          status: 'open',
          stage: 'requested',
          aiMin: 1600,
          aiMax: 3800,
          agreedPrice: null,
          assignedProviderId: null,
          image: 'assets/images/portfolio-sheesham.jpg',
          createdAt: '2026-12-18 16:15',
          paymentMethod: 'cash',
          paid: false,
          rating: 5,
          reviewText: '',
        },
        {
          id: 'JOB-2085',
          titleEn: 'UPS Changeover Relay Inspection',
          titleUr: 'یو پی ایس چینج اوور ریلی کی جانچ',
          category: 'electrical',
          area: 'dha',
          urgency: 'emergency',
          customerName: 'Sadia Khan',
          status: 'completed',
          stage: 'paid',
          aiMin: 1800,
          aiMax: 4200,
          agreedPrice: 2900,
          assignedProviderId: 'prov-salman',
          image: 'assets/images/scan-db-board.jpg',
          createdAt: '2026-12-16 14:10',
          paymentMethod: 'easypaisa',
          paid: true,
          rating: 5,
          reviewText: 'Prompt service before load-shedding!',
        },
      ],
      offers: [
        {
          id: 'OFF-1',
          jobId: 'JOB-2094',
          providerId: 'prov-tariq',
          pricePkr: 3600,
          etaMinutes: 40,
          etaEn: '35–45 min',
          etaUr: '۳۵–۴۵ منٹ',
          noteEn: 'I carry branded 20A/32A MCB breakers and insulated ferrules. Happy to check earthing too.',
          noteUr: 'میرے پاس برانڈڈ ایم سی بی بریکر اور محفوظ ٹرمینل موجود ہیں۔ ارتھنگ بھی چیک کر دوں گا۔',
          status: 'negotiating',
        },
        {
          id: 'OFF-2',
          jobId: 'JOB-2094',
          providerId: 'prov-salman',
          pricePkr: 2950,
          etaMinutes: 55,
          etaEn: '55 min',
          etaUr: '۵۵ منٹ',
          noteEn: 'Labor included for MCB swap and neutral tightening; hardware bill shared transparently if needed.',
          noteUr: 'بریکر تبدیلی اور نیوٹرل ٹائٹ کرنے کی مزدوری شامل ہے، سامان کا بل الگ اور شفاف ہوگا۔',
          status: 'open',
        },
        {
          id: 'OFF-3',
          jobId: 'JOB-2094',
          providerId: 'prov-imran',
          pricePkr: 5100,
          etaMinutes: 65,
          etaEn: '1 hr 5 min',
          etaUr: '۱ گھنٹہ ۵ منٹ',
          noteEn: 'Includes full DB board wooden frame re-boxing + electrician partner visit.',
          noteUr: 'مکمل ڈی بی بورڈ لکڑی کے فریم اور ساتھی الیکٹریشن وزٹ سمیت۔',
          status: 'open',
        },
      ],
      chats: {
        'OFF-1': [
          {
            id: 'm1',
            sender: 'provider',
            type: 'text',
            textEn: 'Assalam-o-Alaikum! I saw your DB board photo. Please keep the main geyser breaker turned off until I arrive.',
            textUr: 'السلام علیکم! میں نے آپ کے ڈی بی بورڈ کی تصویر دیکھ لی ہے۔ میرے پہنچنے تک گیزر کا بریکر بند رکھیں۔',
            time: '19:45',
          },
          {
            id: 'm2',
            sender: 'provider',
            type: 'offer',
            amount: 3600,
            status: 'countered',
            labelEn: 'Initial offer (inspection + MCB swap)',
            labelUr: 'ابتدائی پیشکش (معائنہ اور بریکر تبدیلی)',
            time: '19:45',
          },
          {
            id: 'm3',
            sender: 'customer',
            type: 'offer',
            amount: 3200,
            status: 'countered',
            labelEn: 'Customer counter-offer',
            labelUr: 'صارف کی کاؤنٹر آفر',
            time: '19:48',
          },
          {
            id: 'm4',
            sender: 'provider',
            type: 'offer',
            amount: 3400,
            status: 'pending',
            labelEn: 'Final counter-offer (includes terminal ferrules)',
            labelUr: 'حتمی کاؤنٹر آفر (محفوظ ٹرمینلز سمیت)',
            time: '19:50',
          },
        ],
        'OFF-2': [
          {
            id: 'm21',
            sender: 'provider',
            type: 'offer',
            amount: 2950,
            status: 'pending',
            labelEn: 'Initial labor offer',
            labelUr: 'ابتدائی مزدوری پیشکش',
            time: '19:47',
          },
        ],
        'OFF-3': [
          {
            id: 'm31',
            sender: 'provider',
            type: 'offer',
            amount: 5100,
            status: 'pending',
            labelEn: 'Full frame + partner electrician offer',
            labelUr: 'مکمل فریم اور الیکٹریشن وزٹ پیشکش',
            time: '19:51',
          },
        ],
      },
      paymentDraft: {
        method: 'jazzcash',
        rating: 5,
        reviewText: '',
        submitted: false,
      },
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.priceTable && parsed.providers) {
          return { ...createInitialState(), ...parsed };
        }
      }
    } catch (e) {
      // ignore storage failure
    }
    return createInitialState();
  }

  const Store = {
    state: loadState(),
    listeners: [],

    save() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
      } catch (e) {
        // ignore quota error
      }
    },

    subscribe(fn) {
      this.listeners.push(fn);
    },

    notify() {
      this.save();
      this.listeners.forEach((fn) => fn(this.state));
    },

    t(key) {
      return window.I18N[this.state.lang][key] ?? window.I18N.en[key] ?? key;
    },

    bi(obj, enKey, urKey) {
      return this.state.lang === 'ur' ? (obj[urKey] || obj[enKey]) : obj[enKey];
    },

    formatPkr(amount) {
      const n = Number(amount || 0);
      return `Rs. ${n.toLocaleString('en-PK')}`;
    },

    getArea(id) {
      return window.SEED_DATA.areas.find((a) => a.id === id) || window.SEED_DATA.areas[0];
    },

    getAreaLabel(id) {
      const a = this.getArea(id);
      return this.state.lang === 'ur' ? a.ur : a.en;
    },

    getProvider(id) {
      return this.state.providers.find((p) => p.id === id) || this.state.providers[0];
    },

    getActiveJob() {
      return this.state.jobs.find((j) => j.id === this.state.activeJobId) || this.state.jobs[0];
    },

    setLang(lang) {
      this.state.lang = lang;
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ur' ? 'rtl' : 'ltr';
      this.notify();
    },

    setTheme(theme) {
      this.state.theme = theme;
      document.documentElement.setAttribute('data-theme', theme);
      this.notify();
    },

    navigate(screen, opts = {}) {
      if (opts.providerId) this.state.selectedProviderId = opts.providerId;
      if (opts.chatOfferId) this.state.selectedChatOfferId = opts.chatOfferId;
      if (opts.area) this.state.postDraft.area = opts.area;
      if (opts.category) {
        this.state.postDraft.category = opts.category;
        this.state.postDraft.presetId = opts.category === 'woodwork' ? 'preset-wood-med' : 'preset-db-high';
        this.state.postDraft.description =
          opts.category === 'woodwork'
            ? window.SEED_DATA.scanPresets[1].descriptionEn
            : window.SEED_DATA.scanPresets[0].descriptionEn;
      }
      this.state.screen = screen;
      if (window.location.hash !== `#${screen}`) {
        window.history.replaceState(null, '', `#${screen}`);
      }
      this.notify();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },

    /* Match Lahore Price Table row dynamically so Admin edits immediately affect AI estimates */
    matchPriceRow(category, text) {
      const lower = (text || '').toLowerCase();
      const sameCat = this.state.priceTable.filter((r) => r.category === category);
      for (const row of sameCat) {
        if (row.keywords.some((kw) => lower.includes(kw.toLowerCase()))) {
          return row;
        }
      }
      return sameCat[0] || this.state.priceTable[0];
    },

    /* Compute Fair-Price Meter position (0–100%) and status */
    evaluateFairPrice(amount, min, max) {
      const span = Math.max(max - min, 500);
      const lowEdge = Math.max(min - span * 0.45, 500);
      const highEdge = max + span * 0.45;
      const pct = Math.max(4, Math.min(96, ((amount - lowEdge) / (highEdge - lowEdge)) * 100));
      let status = 'fair';
      if (amount < min) status = 'below';
      else if (amount > max) status = 'above';
      return { pct, status };
    },

    /* Format exact required structured JSON output */
    buildStructuredJson(ai) {
      return {
        faults: (ai.faults || []).map((f) => ({
          id: f.id,
          label: f.titleEn,
          detail: f.detailEn,
          severity: f.severity,
        })),
        severity: ai.severity,
        safety_warning: ai.safety_warning || null,
        likely_cause: ai.likely_cause,
        cost_min_pkr: Number(ai.cost_min_pkr),
        cost_max_pkr: Number(ai.cost_max_pkr),
        est_hours: Number(ai.est_hours),
        needs_professional: Boolean(ai.needs_professional),
        confidence: Number(Number(ai.confidence).toFixed(2)),
      };
    },

    /* Run AI Advisory Scan & automatically log result for Admin Review */
    runAiAdvisory(options = {}) {
      const draft = this.state.postDraft;
      const preset =
        window.SEED_DATA.scanPresets.find((p) => p.id === (options.presetId || draft.presetId)) ||
        window.SEED_DATA.scanPresets[0];

      const desc = (options.description ?? draft.description) || preset.descriptionEn;
      const cat = options.category || preset.category || draft.category;
      const priceRow = this.matchPriceRow(cat, desc);
      const isBlurry = Boolean(options.isBlurry ?? (preset.isBlurry || draft.isBlurryUpload));
      const now = new Date();
      const stamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

      const result = {
        id: `AI-${Math.floor(9020 + Math.random() * 900)}`,
        presetId: preset.id,
        category: cat,
        image: draft.uploadedImage || preset.image,
        isBlurry,
        priceTableId: priceRow.id,
        faults: isBlurry ? [] : clone(preset.faults),
        severity: isBlurry ? 'medium' : preset.severity,
        safety_warning: isBlurry
          ? 'Until inspected safely, switch off any breaker that smells burnt or feels warm.'
          : preset.safetyWarningEn,
        safety_warning_ur: isBlurry
          ? 'اگر بو یا گرمی محسوس ہو تو احتیاطاً بریکر بند رکھیں۔'
          : preset.safetyWarningUr,
        likely_cause: isBlurry
          ? 'Photo clarity is insufficient to inspect fault details safely. Requesting a sharper photo instead of guessing.'
          : preset.likelyCauseEn,
        likely_cause_ur: isBlurry
          ? 'تصویر صاف نہ ہونے کی وجہ سے محفوظ اندازہ ممکن نہیں۔ براہِ کرم صاف تصویر اپلوڈ کریں۔'
          : preset.likelyCauseUr,
        cost_min_pkr: priceRow.minPkr,
        cost_max_pkr: priceRow.maxPkr,
        est_hours: priceRow.estHours,
        needs_professional: isBlurry ? true : preset.needsProfessional,
        confidence: isBlurry ? 0.34 : preset.confidence,
        createdAt: stamp,
        descriptionEn: desc,
        descriptionUr: preset.descriptionUr,
      };

      this.state.activeAiResult = result;
      this.state.selectedPinId = result.faults[0]?.id || null;

      // Auto-log every AI output to Admin AI Review queue
      this.state.aiLogs.unshift({
        ...clone(result),
        jobTitle: desc.slice(0, 52),
        area: draft.area,
        flagged: isBlurry,
        reviewStatus: isBlurry ? 'flagged' : 'pending',
        note: isBlurry ? 'Low confidence — asked user for clearer photo.' : '',
      });

      this.state.aiChat = [
        {
          role: 'assistant',
          en: isBlurry
            ? 'This photo looks blurry or low-light. I will not guess — please upload a sharper daylight photo or tell me what material or electrical part is affected.'
            : result.severity === 'high'
            ? `Safety first: ${result.safety_warning} My Lahore estimate range is ${this.formatPkr(result.cost_min_pkr)} – ${this.formatPkr(result.cost_max_pkr)} (estimate only). Ask me anything else.`
            : `Based on our Lahore price table, this looks like a ${result.severity}-severity issue estimated at ${this.formatPkr(result.cost_min_pkr)} – ${this.formatPkr(result.cost_max_pkr)}. Final price is agreed directly with your carpenter or electrician.`,
          ur: isBlurry
            ? 'یہ تصویر دھندلی یا کم روشنی والی ہے۔ غلط اندازہ لگانے کے بجائے براہِ کرم صاف تصویر اپلوڈ کریں۔'
            : result.severity === 'high'
            ? `پہلے حفاظت: ${result.safety_warning_ur} لاہور پرائس ٹیبل کے مطابق اندازہ ${this.formatPkr(result.cost_min_pkr)} – ${this.formatPkr(result.cost_max_pkr)} ہے۔`
            : `لاہور پرائس ٹیبل کے مطابق اندازاً خرچہ ${this.formatPkr(result.cost_min_pkr)} – ${this.formatPkr(result.cost_max_pkr)} ہے۔ حتمی قیمت آپ اور کاریگر طے کریں گے۔`,
        },
      ];

      this.notify();
      return result;
    },

    toast(message, kind = 'info') {
      const root = document.getElementById('toast-root');
      if (!root) return;
      const el = document.createElement('div');
      el.className = `toast ${kind}`;
      const iconName = kind === 'success' ? 'checkCircle' : kind === 'danger' ? 'alertTriangle' : 'sparkles';
      el.innerHTML = `${window.ic(iconName)}<span>${message}</span>`;
      root.appendChild(el);
      setTimeout(() => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(8px)';
        el.style.transition = 'all 220ms ease';
        setTimeout(() => el.remove(), 240);
      }, 3200);
    },

    resetDemo() {
      localStorage.removeItem(STORAGE_KEY);
      this.state = createInitialState();
      document.documentElement.lang = this.state.lang;
      document.documentElement.dir = 'ltr';
      document.documentElement.setAttribute('data-theme', 'light');
      this.notify();
      this.toast('Demo data reset to fresh Lahore defaults.', 'success');
    },
  };

  window.Store = Store;
})();
