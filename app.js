/* FixWala App Controller, Header/Footer/Mobile Chrome, Voice Input & Event Delegation */
(function () {
  const S = window.Store;
  const ic = window.ic;

  const ALL_SCREENS = [
    'landing', 'auth', 'post-job', 'ai-scan', 'offers', 'chat',
    'tracking', 'provider-dashboard', 'provider-profile', 'payment', 'admin',
  ];

  function renderHeader() {
    const st = S.state;
    const t = (k) => S.t(k);

    document.getElementById('site-header').innerHTML = `
      <div class="container header-inner">
        <a href="#landing" class="brand-mark" data-nav="landing">
          <div class="brand-logo-box">${ic('brandLogo')}</div>
          <div>
            <div class="brand-wordmark">Fix<span>Wala</span></div>
            <span class="brand-sub">${t('brandSub')}</span>
          </div>
        </a>

        <nav class="header-nav" aria-label="Main navigation">
          <button class="nav-link ${st.screen === 'landing' ? 'active' : ''}" data-nav="landing">${t('navHome')}</button>
          <button class="nav-link ${st.screen === 'post-job' ? 'active' : ''}" data-nav="post-job">${t('navPost')}</button>
          <button class="nav-link ${st.screen === 'ai-scan' ? 'active' : ''}" data-nav="ai-scan">${t('navAI')}</button>
          <button class="nav-link ${st.screen === 'offers' ? 'active' : ''}" data-nav="offers">${t('navOffers')}</button>
          <button class="nav-link ${st.screen === 'chat' ? 'active' : ''}" data-nav="chat">${t('navChat')}</button>
          <button class="nav-link ${st.screen === 'provider-dashboard' ? 'active' : ''}" data-nav="provider-dashboard">${t('navProvider')}</button>
          <button class="nav-link ${st.screen === 'admin' ? 'active' : ''}" data-nav="admin">${t('navAdmin')}</button>
        </nav>

        <div class="header-actions">
          <div class="lang-toggle" role="group" aria-label="Language switch">
            <button class="lang-btn ${st.lang === 'en' ? 'active' : ''}" data-action="set-lang" data-lang="en">EN</button>
            <button class="lang-btn ${st.lang === 'ur' ? 'active' : ''}" data-action="set-lang" data-lang="ur">اردو</button>
          </div>
          <button class="icon-btn" data-action="toggle-theme" title="Toggle light/dark mode" aria-label="Toggle theme">
            ${ic(st.theme === 'dark' ? 'sun' : 'moon')}
          </button>
          <button class="btn btn-primary btn-sm" data-nav="auth">
            ${st.user.loggedIn ? st.user.name.split(' ')[0] : t('navAuth')}
          </button>
        </div>
      </div>
    `;

    // Sleek floating 21st.dev command pill for jumping across all 11 screens without header clutter
    let fab = document.getElementById('cmd-screen-fab');
    if (!fab) {
      fab = document.createElement('button');
      fab.id = 'cmd-screen-fab';
      fab.className = 'cmd-fab';
      fab.setAttribute('data-action', 'open-screen-palette');
      document.body.appendChild(fab);
    }
    const idx = ALL_SCREENS.indexOf(st.screen) + 1;
    fab.innerHTML = `<span>${st.lang === 'ur' ? 'اسکرینز' : 'Screens'}</span><span class="cmd-kbd">${idx}/11 · ⌘K</span>`;
  }

  function renderFooter() {
    const t = (k) => S.t(k);
    const screenNames = t('screenNames');
    document.getElementById('site-footer').innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div>
            <div class="brand-mark mb-3">
              <div class="brand-logo-box" style="background:var(--gold);color:#0F2A43">${ic('brandLogo')}</div>
              <div>
                <div class="brand-wordmark" style="color:#FAF8F4">Fix<span>Wala</span></div>
                <span class="brand-sub" style="color:rgba(250,248,244,0.6)">${t('brandSub')}</span>
              </div>
            </div>
            <p style="font-size:0.88rem;line-height:1.65;color:rgba(250,248,244,0.74)">${t('footerBlurb')}</p>
            <div class="mt-3" style="font-size:0.78rem;color:rgba(250,248,244,0.58)">${t('footerNote')}</div>
          </div>
          <div>
            <h4>Customer Flows</h4>
            <ul class="footer-links">
              <li><button data-nav="post-job">${screenNames['post-job']}</button></li>
              <li><button data-nav="ai-scan">${screenNames['ai-scan']}</button></li>
              <li><button data-nav="offers">${screenNames.offers}</button></li>
              <li><button data-nav="chat">${screenNames.chat}</button></li>
              <li><button data-nav="tracking">${screenNames.tracking}</button></li>
            </ul>
          </div>
          <div>
            <h4>Providers & Ops</h4>
            <ul class="footer-links">
              <li><button data-nav="auth">${screenNames.auth}</button></li>
              <li><button data-nav="provider-dashboard">${screenNames['provider-dashboard']}</button></li>
              <li><button data-nav="provider-profile">${screenNames['provider-profile']}</button></li>
              <li><button data-nav="payment">${screenNames.payment}</button></li>
              <li><button data-nav="admin">${screenNames.admin}</button></li>
            </ul>
          </div>
          <div>
            <h4>Lahore Support</h4>
            <ul class="footer-links">
              <li><span>Gulberg III, Lahore, Pakistan</span></li>
              <li class="mono-ltr"><span>+92 42 3578 9012</span></li>
              <li><span>support@fixwala.pk</span></li>
              <li><span>Cash · JazzCash · Easypaisa · IBFT</span></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© 2026 FixWala Technologies (Lahore). All rights reserved.</span>
          <span>English / اردو RTL · Light &amp; Dark Ready</span>
        </div>
      </div>
    `;
  }

  function renderMobileNav() {
    const st = S.state;
    const t = (k) => S.t(k);
    const items = [
      { id: 'landing', icon: 'home', label: t('navHome') },
      { id: 'post-job', icon: 'plusCircle', label: t('navPost') },
      { id: 'ai-scan', icon: 'sparkles', label: 'AI' },
      { id: 'offers', icon: 'users', label: t('navOffers') },
      { id: 'provider-dashboard', icon: 'briefcase', label: t('navProvider') },
    ];
    document.getElementById('mobile-nav').innerHTML = items.map((it) => `
      <button class="mobile-nav-btn ${st.screen === it.id ? 'active' : ''}" data-nav="${it.id}">
        ${ic(it.icon)}
        <span>${it.label}</span>
      </button>
    `).join('');
  }

  function openModal(html) {
    const root = document.getElementById('modal-root');
    root.innerHTML = `<div class="modal-dialog">${html}</div>`;
    root.classList.add('open');
    root.setAttribute('aria-hidden', 'false');
  }

  function closeModal() {
    const root = document.getElementById('modal-root');
    root.classList.remove('open');
    root.setAttribute('aria-hidden', 'true');
    root.innerHTML = '';
  }

  function renderScreen() {
    const st = S.state;
    const root = document.getElementById('screen-root');
    const renderer = window.ScreensPart1[st.screen] || window.ScreensPart2[st.screen] || window.ScreensPart1.landing;
    root.innerHTML = `<div class="screen-enter">${renderer()}</div>`;
    // keep header height offset smooth because screen-bar sits inside header
    if (st.screen === 'chat') {
      const box = document.getElementById('chat-messages-scroll');
      if (box) box.scrollTop = box.scrollHeight;
    }
  }

  function renderAll() {
    document.documentElement.lang = S.state.lang;
    document.documentElement.dir = S.state.lang === 'ur' ? 'rtl' : 'ltr';
    document.documentElement.setAttribute('data-theme', S.state.theme);
    renderHeader();
    renderScreen();
    renderFooter();
    renderMobileNav();
  }

  /* AI follow-up reply helper (advisory only, strictly safe, bilingual!) */
  function generateAiReply(userText) {
    const q = (userText || '').toLowerCase();
    const ai = S.state.activeAiResult;
    const ur = S.state.lang === 'ur';
    const isDangerQuery = ['diy', 'myself', 'touch', 'open', 'fix myself', 'wire', 'خود', 'کھول', 'ہاتھ', 'ٹھیک کروں'].some((k) => q.includes(k));
    const isPriceQuery = ['price', 'cost', 'fix', 'guarantee', 'cheap', 'final', 'قیمت', 'ریٹ', 'پکی', 'کتنے'].some((k) => q.includes(k));

    if (ai.category === 'electrical' && isDangerQuery) {
      return {
        en: 'For your safety, please do not open the DB board or touch wiring yourself. Switch off the main supply and let a CNIC-verified Lahore electrician inspect it with insulated tools.',
        ur: 'آپ کی حفاظت کے لیے براہِ کرم ڈی بی بورڈ خود نہ کھولیں اور تاروں کو ہاتھ نہ لگائیں۔ مین سپلائی بند رکھیں اور تصدیق شدہ الیکٹریشن سے معائنہ کروائیں۔',
      };
    }
    if (isPriceQuery) {
      return {
        en: `I can only share an advisory range from FixWala’s Lahore price table: ${S.formatPkr(ai.cost_min_pkr)} – ${S.formatPkr(ai.cost_max_pkr)}. I never set a fixed price — you and your chosen provider negotiate the final fare inside Chat.`,
        ur: `میں صرف لاہور پرائس ٹیبل کے مطابق اندازاً رینج بتا سکتا ہوں: ${S.formatPkr(ai.cost_min_pkr)} – ${S.formatPkr(ai.cost_max_pkr)}۔ میں حتمی قیمت مقرر نہیں کرتا — حتمی ریٹ آپ اور کاریگر خود چیٹ میں طے کریں گے۔`,
      };
    }
    return {
      en: `Good question! Based on this ${ai.severity}-severity report, you can share the photo directly with verified providers in ${S.getAreaLabel(S.state.postDraft.area)} so they bring matching parts (like breakers or sheesham hinges) on the first visit. Estimate only — final diagnosis is by the professional.`,
      ur: `بہت اچھا سوال! آپ یہ تصویر براہِ راست ${S.getAreaLabel(S.state.postDraft.area)} کے تصدیق شدہ کاریگروں کو بھیج سکتے ہیں تاکہ وہ پہلی وزٹ پر درست سامان ساتھ لائیں۔ یہ صرف اندازہ ہے، حتمی تشخیص کاریگر کرے گا۔`,
    };
  }

  /* Voice input (Web Speech API with graceful Lahore Urdu/English fallback) */
  let activeRecognition = null;
  function toggleVoice(targetId) {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (S.state.isRecording && activeRecognition) {
      activeRecognition.stop();
      S.state.isRecording = false;
      renderScreen();
      return;
    }

    if (SpeechRec) {
      const rec = new SpeechRec();
      activeRecognition = rec;
      rec.lang = S.state.lang === 'ur' ? 'ur-PK' : 'en-PK';
      rec.interimResults = false;
      S.state.isRecording = true;
      renderScreen();
      rec.onresult = (ev) => {
        const transcript = ev.results[0][0].transcript;
        const el = document.getElementById(targetId);
        if (el) el.value = (el.value ? `${el.value} ` : '') + transcript;
        if (targetId === 'job-desc') S.state.postDraft.description = el.value;
        S.toast(`Voice captured: "${transcript}"`, 'success');
      };
      rec.onend = () => {
        S.state.isRecording = false;
        renderScreen();
      };
      rec.onerror = () => {
        S.state.isRecording = false;
        simulateVoiceSample(targetId);
      };
      rec.start();
    } else {
      simulateVoiceSample(targetId);
    }
  }

  function simulateVoiceSample(targetId) {
    const sample = S.state.lang === 'ur'
      ? 'گیزر آن کرتے ہی ڈی بی بورڈ کا بریکر ٹرپ کر جاتا ہے اور ہلکی بو آ رہی ہے'
      : 'Geyser MCB breaker trips inside our DB board every time power returns after load-shedding.';
    const el = document.getElementById(targetId);
    if (el) {
      el.value = sample;
      if (targetId === 'job-desc') S.state.postDraft.description = sample;
    }
    S.toast(S.state.lang === 'ur' ? 'اردو وائس نوٹ درج کر لیا گیا' : 'Voice note captured (demo transcript).', 'success');
    renderScreen();
  }

  /* File Upload preview handler */
  document.addEventListener('change', (ev) => {
    const target = ev.target;
    if (target.id === 'job-photo-input' || target.id === 'scan-upload-input') {
      const file = target.files && target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        S.state.postDraft.uploadedImage = reader.result;
        S.state.postDraft.isBlurryUpload = false;
        if (target.id === 'scan-upload-input') {
          S.state.activeAiResult.image = reader.result;
          S.state.activeAiResult.isBlurry = false;
          S.state.activeAiResult.confidence = 0.86;
          S.state.aiScanning = true;
          renderScreen();
          setTimeout(() => {
            S.state.aiScanning = false;
            S.runAiAdvisory({ description: S.state.postDraft.description, isBlurry: false });
            S.toast('Photo scanned & logged to Admin AI Review queue.', 'success');
          }, 950);
        } else {
          S.notify();
          S.toast('Photo attached cleanly.', 'success');
        }
      };
      reader.readAsDataURL(file);
    }
    if (target.id === 'job-area') S.state.postDraft.area = target.value;
    if (target.id === 'job-urgency') S.state.postDraft.urgency = target.value;
  });

  document.addEventListener('input', (ev) => {
    const t = ev.target;
    if (t.id === 'job-desc') S.state.postDraft.description = t.value;
    if (t.id === 'job-budget') S.state.postDraft.budget = t.value;
    if (t.id === 'review-text') S.state.paymentDraft.reviewText = t.value;
    if (t.id === 'auth-name') S.state.user.name = t.value;
    if (t.id === 'auth-phone') S.state.user.phone = t.value;
  });

  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter' && ev.target.id === 'ai-followup-input') {
      document.querySelector('[data-action="send-ai-chat"]')?.click();
    }
    if (ev.key === 'Enter' && ev.target.id === 'chat-msg-input') {
      document.querySelector('[data-action="chat-send-text"]')?.click();
    }
    if (ev.key === 'Escape') closeModal();
    if ((ev.metaKey || ev.ctrlKey) && ev.key.toLowerCase() === 'k') {
      ev.preventDefault();
      openScreenPalette();
    }
  });

  function openScreenPalette() {
    const names = S.t('screenNames');
    const st = S.state;
    openModal(`
      <div class="flex items-center justify-between mb-3">
        <div>
          <h3 style="font-size:1.35rem">${st.lang === 'ur' ? 'تمام ۱۱ اسکرینز' : 'All 11 Screens'}</h3>
          <p class="text-soft" style="font-size:0.8rem">${st.lang === 'ur' ? 'کسی بھی اسکرین پر فوراً جائیں' : 'Jump anywhere across customer, provider, and admin flows.'}</p>
        </div>
        <button class="icon-btn" data-action="close-modal">${ic('x')}</button>
      </div>
      <div class="cmd-grid">
        ${ALL_SCREENS.map((id) => `
          <button class="cmd-item ${st.screen === id ? 'active' : ''}" data-nav="${id}">
            <span>${names[id]}</span>
            <span class="text-gold" style="font-size:0.8rem">${st.screen === id ? '●' : '→'}</span>
          </button>
        `).join('')}
      </div>
    `);
  }

  /* Global Click Delegation */
  document.addEventListener('click', (ev) => {
    if (ev.target.id === 'modal-root') {
      closeModal();
      return;
    }

    const navBtn = ev.target.closest('[data-nav]');
    if (navBtn) {
      ev.preventDefault();
      closeModal();
      S.navigate(navBtn.getAttribute('data-nav'));
      return;
    }

    const actBtn = ev.target.closest('[data-action]');
    if (!actBtn) return;
    const action = actBtn.getAttribute('data-action');
    const st = S.state;

    switch (action) {
      case 'open-screen-palette':
        openScreenPalette();
        break;
      case 'set-lang':
        S.setLang(actBtn.getAttribute('data-lang'));
        break;
      case 'toggle-theme':
        S.setTheme(st.theme === 'dark' ? 'light' : 'dark');
        break;
      case 'join-provider':
        st.user.role = 'provider';
        st.authStep = 'phone';
        S.navigate('auth');
        break;
      case 'start-trade':
        S.navigate('post-job', { category: actBtn.getAttribute('data-trade') });
        break;
      case 'pick-area-nav':
        S.navigate('post-job', { area: actBtn.getAttribute('data-area') });
        break;
      case 'view-provider':
        S.navigate('provider-profile', { providerId: actBtn.getAttribute('data-id') });
        break;
      case 'toggle-faq': {
        const idx = Number(actBtn.getAttribute('data-idx'));
        st.openFaqIndex = st.openFaqIndex === idx ? -1 : idx;
        renderScreen();
        break;
      }

      // Auth
      case 'set-auth-role':
        st.user.role = actBtn.getAttribute('data-role');
        S.notify();
        break;
      case 'send-otp': {
        const wa = document.getElementById('auth-wa');
        if (wa) st.user.whatsapp = wa.checked;
        st.authStep = 'otp';
        S.toast('Demo OTP sent: 482910', 'success');
        S.notify();
        break;
      }
      case 'reset-auth-step':
        st.authStep = 'phone';
        S.notify();
        break;
      case 'verify-otp':
        st.user.loggedIn = true;
        st.authStep = 'phone';
        S.toast(`Welcome to FixWala, ${st.user.name}!`, 'success');
        S.navigate(st.user.role === 'provider' ? 'provider-dashboard' : 'post-job');
        break;

      // Post a job
      case 'draft-category': {
        const cat = actBtn.getAttribute('data-category');
        st.postDraft.category = cat;
        st.postDraft.uploadedImage = null;
        st.postDraft.isBlurryUpload = false;
        st.postDraft.presetId = cat === 'woodwork' ? 'preset-wood-med' : 'preset-db-high';
        st.postDraft.contextChips = cat === 'woodwork' ? ['sheesham', 'hinge'] : ['mcb', 'db-board', 'geyser'];
        st.postDraft.description = cat === 'woodwork'
          ? window.SEED_DATA.scanPresets[1].descriptionEn
          : window.SEED_DATA.scanPresets[0].descriptionEn;
        S.notify();
        break;
      }
      case 'toggle-draft-chip': {
        const chip = actBtn.getAttribute('data-chip');
        const arr = st.postDraft.contextChips;
        st.postDraft.contextChips = arr.includes(chip) ? arr.filter((x) => x !== chip) : [...arr, chip];
        S.notify();
        break;
      }
      case 'pick-preset': {
        const pid = actBtn.getAttribute('data-preset');
        const preset = window.SEED_DATA.scanPresets.find((p) => p.id === pid);
        if (preset) {
          st.postDraft.presetId = pid;
          st.postDraft.category = preset.category;
          st.postDraft.uploadedImage = null;
          st.postDraft.isBlurryUpload = preset.isBlurry;
          st.postDraft.description = S.state.lang === 'ur' ? preset.descriptionUr : preset.descriptionEn;
        }
        S.notify();
        break;
      }
      case 'toggle-voice':
        toggleVoice(actBtn.getAttribute('data-target'));
        break;
      case 'submit-post-to-ai': {
        const descEl = document.getElementById('job-desc');
        if (descEl) st.postDraft.description = descEl.value;
        st.aiScanning = true;
        S.navigate('ai-scan');
        setTimeout(() => {
          st.aiScanning = false;
          S.runAiAdvisory({ presetId: st.postDraft.presetId, description: st.postDraft.description });
          S.toast('AI advisory report ready & logged to Admin.', 'success');
        }, 900);
        break;
      }
      case 'skip-ai-to-offers':
        S.toast('Request shared with verified Lahore providers.', 'success');
        S.navigate('offers');
        break;

      // AI Scan
      case 'run-preset-scan': {
        const pid = actBtn.getAttribute('data-preset');
        const preset = window.SEED_DATA.scanPresets.find((p) => p.id === pid);
        if (preset) {
          st.postDraft.presetId = pid;
          st.postDraft.uploadedImage = null;
          st.postDraft.isBlurryUpload = preset.isBlurry;
          st.aiScanning = true;
          renderScreen();
          setTimeout(() => {
            st.aiScanning = false;
            S.runAiAdvisory({ presetId: pid, category: preset.category, description: preset.descriptionEn, isBlurry: preset.isBlurry });
          }, 700);
        }
        break;
      }
      case 'select-pin':
        st.selectedPinId = Number(actBtn.getAttribute('data-pin'));
        renderScreen();
        break;
      case 'toggle-json':
        st.showJson = !st.showJson;
        S.notify();
        break;
      case 'focus-ai-chat':
        document.getElementById('ai-chat-panel')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(() => document.getElementById('ai-followup-input')?.focus(), 300);
        break;
      case 'send-ai-chat': {
        const inp = document.getElementById('ai-followup-input');
        const txt = (inp?.value || '').trim();
        if (!txt) return;
        st.aiChat.push({ role: 'user', en: txt, ur: txt });
        const reply = generateAiReply(txt);
        st.aiChat.push({ role: 'assistant', ...reply });
        if (inp) inp.value = '';
        S.notify();
        break;
      }
      case 'send-ai-to-providers': {
        const ai = st.activeAiResult;
        const newJobId = `JOB-${Math.floor(2100 + Math.random() * 80)}`;
        st.jobs.unshift({
          id: newJobId,
          titleEn: ai.descriptionEn.slice(0, 48) || 'Lahore repair request',
          titleUr: ai.descriptionUr?.slice(0, 48) || 'لاہور مرمت کی درخواست',
          category: ai.category,
          area: st.postDraft.area,
          urgency: st.postDraft.urgency,
          customerName: st.user.name,
          status: 'open',
          stage: 'requested',
          aiMin: ai.cost_min_pkr,
          aiMax: ai.cost_max_pkr,
          agreedPrice: null,
          assignedProviderId: 'prov-tariq',
          image: ai.image,
          createdAt: ai.createdAt,
          paymentMethod: 'cash',
          paid: false,
        });
        st.activeJobId = newJobId;
        // Clone sample offers onto this job so screen 5 feels immediately alive
        st.offers = st.offers.map((o) => ({ ...o, jobId: newJobId }));
        S.toast(`Sent ${newJobId} to verified Lahore providers!`, 'success');
        S.navigate('offers');
        break;
      }

      // Offers & Chat
      case 'sort-offers':
        st.offerSort = actBtn.getAttribute('data-sort');
        S.notify();
        break;
      case 'open-chat':
        S.navigate('chat', { chatOfferId: actBtn.getAttribute('data-offer') });
        break;
      case 'accept-offer': {
        const off = st.offers.find((o) => o.id === actBtn.getAttribute('data-offer'));
        const job = S.getActiveJob();
        if (off && job) {
          job.agreedPrice = off.pricePkr;
          job.assignedProviderId = off.providerId;
          job.status = 'active';
          job.stage = 'accepted';
          S.toast(`Offer accepted at ${S.formatPkr(off.pricePkr)}!`, 'success');
          S.navigate('tracking');
        }
        break;
      }
      case 'open-counter-modal': {
        const off = st.offers.find((o) => o.id === actBtn.getAttribute('data-offer'));
        const job = S.getActiveJob();
        const suggested = Math.max(500, Math.round(((job.aiMin + job.aiMax) / 2) / 100) * 100);
        openModal(`
          <div class="flex items-center justify-between mb-3">
            <h3 style="font-size:1.45rem">${S.t('btnCounter')}</h3>
            <button class="icon-btn" data-action="close-modal">${ic('x')}</button>
          </div>
          <p class="text-muted mb-3" style="font-size:0.9rem">
            ${S.t('pinnedRange')}: <strong class="mono-ltr">${S.formatPkr(job.aiMin)} – ${S.formatPkr(job.aiMax)}</strong> (${S.state.lang === 'ur' ? 'صرف اندازہ' : 'estimate only'}).
          </p>
          <div class="field mb-3">
            <label for="modal-counter-amt">Your counter-offer (PKR)</label>
            <input id="modal-counter-amt" class="input mono-ltr" type="number" step="100" value="${suggested}" />
          </div>
          <div class="field mb-4">
            <label for="modal-counter-note">Short note (optional)</label>
            <input id="modal-counter-note" class="input" type="text" placeholder="e.g. Can we finalize if done today?" />
          </div>
          <div class="flex gap-2">
            <button class="btn btn-primary" style="flex:1" data-action="submit-modal-counter" data-offer="${off.id}">${S.t('sendCounter')}</button>
            <button class="btn btn-outline" data-action="close-modal">Cancel</button>
          </div>
        `);
        break;
      }
      case 'close-modal':
        closeModal();
        break;
      case 'submit-modal-counter': {
        const oid = actBtn.getAttribute('data-offer');
        const amt = Number(document.getElementById('modal-counter-amt')?.value || 0);
        const note = document.getElementById('modal-counter-note')?.value || 'Customer counter-offer';
        if (amt >= 100) {
          st.chats[oid] = st.chats[oid] || [];
          st.chats[oid].push({
            id: `m-${Date.now()}`,
            sender: 'customer',
            type: 'offer',
            amount: amt,
            status: 'pending',
            labelEn: note,
            labelUr: note,
            time: new Date().toTimeString().slice(0, 5),
          });
          closeModal();
          S.toast(`Counter-offer of ${S.formatPkr(amt)} sent!`, 'success');
          S.navigate('chat', { chatOfferId: oid });
        }
        break;
      }
      case 'chat-send-counter': {
        const oid = actBtn.getAttribute('data-offer');
        const amt = Number(document.getElementById('quick-counter-input')?.value || 0);
        if (amt >= 100) {
          st.chats[oid] = st.chats[oid] || [];
          st.chats[oid].push({
            id: `m-${Date.now()}`,
            sender: 'customer',
            type: 'offer',
            amount: amt,
            status: 'pending',
            labelEn: 'Customer counter-offer',
            labelUr: 'صارف کی کاؤنٹر آفر',
            time: new Date().toTimeString().slice(0, 5),
          });
          S.notify();
          S.toast(`Counter-offer ${S.formatPkr(amt)} posted.`, 'success');
        }
        break;
      }
      case 'chat-send-text': {
        const oid = actBtn.getAttribute('data-offer');
        const inp = document.getElementById('chat-msg-input');
        const txt = (inp?.value || '').trim();
        if (!txt) return;
        st.chats[oid] = st.chats[oid] || [];
        st.chats[oid].push({
          id: `m-${Date.now()}`,
          sender: 'customer',
          type: 'text',
          textEn: txt,
          textUr: txt,
          time: new Date().toTimeString().slice(0, 5),
        });
        inp.value = '';
        S.notify();
        break;
      }
      case 'chat-accept-msg': {
        const oid = actBtn.getAttribute('data-offer');
        const mid = actBtn.getAttribute('data-msg');
        const amt = Number(actBtn.getAttribute('data-amount'));
        const msg = (st.chats[oid] || []).find((m) => m.id === mid);
        if (msg) msg.status = 'accepted';
        const off = st.offers.find((o) => o.id === oid);
        const job = S.getActiveJob();
        if (job && off) {
          job.agreedPrice = amt;
          job.assignedProviderId = off.providerId;
          job.status = 'active';
          job.stage = 'accepted';
        }
        S.notify();
        S.toast(`Agreed fare locked at ${S.formatPkr(amt)}! Moving to tracking.`, 'success');
        setTimeout(() => S.navigate('tracking'), 650);
        break;
      }
      case 'chat-decline-msg': {
        const oid = actBtn.getAttribute('data-offer');
        const mid = actBtn.getAttribute('data-msg');
        const msg = (st.chats[oid] || []).find((m) => m.id === mid);
        if (msg) msg.status = 'declined';
        S.notify();
        S.toast('Offer declined. Feel free to send a counter-offer.', 'info');
        break;
      }

      // Tracking
      case 'advance-stage': {
        const order = ['requested', 'accepted', 'on_the_way', 'in_progress', 'completed', 'paid'];
        const job = S.getActiveJob();
        const nextIdx = Math.min(order.length - 1, order.indexOf(job.stage) + 1);
        job.stage = order[nextIdx];
        if (job.stage === 'paid') job.status = 'completed';
        S.notify();
        S.toast(`Status updated to: ${job.stage.replace('_', ' ')}`, 'success');
        break;
      }
      case 'mock-call':
        S.toast(`Opening call to ${actBtn.getAttribute('data-phone')} (Lahore)`, 'info');
        break;
      case 'mock-whatsapp':
        S.toast(`Opening WhatsApp chat for ${actBtn.getAttribute('data-phone')}`, 'success');
        break;

      // Provider Dashboard
      case 'toggle-prov-avail':
        st.providerAvailable = !st.providerAvailable;
        S.notify();
        S.toast(st.providerAvailable ? 'You are now online for Lahore requests.' : 'Paused new job alerts.', 'info');
        break;
      case 'provider-send-offer': {
        const jid = actBtn.getAttribute('data-job');
        const amt = Number(document.getElementById(`prov-offer-amt-${jid}`)?.value || 2500);
        const eta = document.getElementById(`prov-offer-eta-${jid}`)?.value || '45 min';
        st.offers.unshift({
          id: `OFF-${Date.now().toString().slice(-4)}`,
          jobId: jid,
          providerId: 'prov-tariq',
          pricePkr: amt,
          etaMinutes: 45,
          etaEn: eta,
          etaUr: eta,
          noteEn: 'Sent from Provider Dashboard — ready to inspect and agree final scope transparently.',
          noteUr: 'کاریگر ڈیش بورڈ سے بھیجی گئی پیشکش — شفاف معائنہ اور ریٹ۔',
          status: 'open',
        });
        st.activeJobId = jid;
        S.notify();
        S.toast(`Offer ${S.formatPkr(amt)} sent! Appearing in customer Offers screen.`, 'success');
        break;
      }

      // Payment
      case 'set-pay-method':
        st.paymentDraft.method = actBtn.getAttribute('data-method');
        S.notify();
        break;
      case 'set-rating':
        st.paymentDraft.rating = Number(actBtn.getAttribute('data-rating'));
        S.notify();
        break;
      case 'submit-payment-review': {
        const job = S.getActiveJob();
        job.paid = true;
        job.stage = 'paid';
        job.status = 'completed';
        job.paymentMethod = st.paymentDraft.method;
        job.rating = st.paymentDraft.rating;
        job.reviewText = st.paymentDraft.reviewText;
        st.paymentDraft.submitted = true;
        S.notify();
        S.toast(S.t('paidSuccess'), 'success');
        break;
      }

      // Admin
      case 'admin-tab':
        st.adminTab = actBtn.getAttribute('data-tab');
        S.notify();
        break;
      case 'admin-verify': {
        const p = st.providers.find((x) => x.id === actBtn.getAttribute('data-id'));
        if (p) {
          p.verified = actBtn.getAttribute('data-status');
          S.notify();
          S.toast(`${p.nameEn} marked as ${p.verified}.`, 'success');
        }
        break;
      }
      case 'admin-flag-ai': {
        const log = st.aiLogs.find((x) => x.id === actBtn.getAttribute('data-id'));
        if (log) {
          log.flagged = !log.flagged;
          log.reviewStatus = log.flagged ? 'flagged' : 'reviewed';
          S.notify();
          S.toast(log.flagged ? 'Flagged unsafe/unclear AI advice for audit.' : 'AI log marked reviewed.', log.flagged ? 'danger' : 'success');
        }
        break;
      }
      case 'inspect-ai-json': {
        const log = st.aiLogs.find((x) => x.id === actBtn.getAttribute('data-id'));
        if (log) {
          const json = S.buildStructuredJson(log);
          openModal(`
            <div class="flex items-center justify-between mb-3">
              <h3 style="font-size:1.3rem">AI Log ${log.id} · JSON</h3>
              <button class="icon-btn" data-action="close-modal">${ic('x')}</button>
            </div>
            <pre class="json-viewer">${JSON.stringify(json, null, 2)}</pre>
          `);
        }
        break;
      }
      case 'save-price-row': {
        const id = actBtn.getAttribute('data-id');
        const row = st.priceTable.find((r) => r.id === id);
        if (row) {
          const min = Number(document.getElementById(`pt-min-${id}`)?.value || row.minPkr);
          const max = Number(document.getElementById(`pt-max-${id}`)?.value || row.maxPkr);
          if (max < min) {
            S.toast('Max PKR must be greater than or equal to Min PKR.', 'danger');
            return;
          }
          row.minPkr = min;
          row.maxPkr = max;
          row.updatedAt = new Date().toISOString().slice(0, 10);
          S.notify();
          S.toast(`Lahore price table updated (${S.formatPkr(min)} – ${S.formatPkr(max)}).`, 'success');
        }
        break;
      }
      case 'resolve-dispute': {
        const dsp = st.disputes.find((d) => d.id === actBtn.getAttribute('data-id'));
        if (dsp) {
          dsp.status = 'resolved';
          S.notify();
          S.toast(`Dispute ${dsp.id} marked resolved.`, 'success');
        }
        break;
      }
      case 'reset-demo':
        S.resetDemo();
        break;
    }
  });

  // Wire hash routing + reactive render
  const initialHash = window.location.hash.replace('#', '');
  if (ALL_SCREENS.includes(initialHash)) {
    S.state.screen = initialHash;
  }

  S.subscribe(renderAll);
  renderAll();
})();
