/* Screens 1–4: Landing, Sign Up/OTP, Post a Job (≤3 taps), AI Advisor Scan */
(function () {
  const S = window.Store;
  const ic = window.ic;

  function renderStars(count = 5) {
    return `<span class="stars" aria-label="${count} out of 5 stars">${Array.from({ length: Math.round(count) }).map(() => ic('star')).join('')}</span>`;
  }

  function escapeHtml(str) {
    return String(str || '').replace(/[&<>"']/g, (m) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    }[m]));
  }

  window.ScreensPart1 = {
    /* ======================================================================
       SCREEN 1: LANDING PAGE
       ====================================================================== */
    landing() {
      const st = S.state;
      const t = (k) => S.t(k);
      const ur = st.lang === 'ur';

      const trustRibbonItems = [
        t('trustCnic'),
        t('trustBg'),
        t('trustSupport'),
        ur ? 'روپے میں اندازاً قیمت' : 'Fair PKR Estimates',
        ur ? 'نقد · جاز کیش · ایزی پیسہ' : 'Cash · JazzCash · Easypaisa',
        ur ? 'انگلش اور اردو' : 'English & Urdu RTL',
      ];

      const stepsHtml = t('steps').map((item) => `
        <div class="step-cell">
          <div class="step-cell-index">STEP ${item.n}</div>
          <h3>${item.t}</h3>
          <p>${item.d}</p>
        </div>
      `).join('');

      const providersHtml = st.providers.map((p) => {
        const areaName = S.getAreaLabel(p.area);
        return `
          <article class="roster-card">
            <img class="roster-photo" src="${p.avatar}" alt="${escapeHtml(S.bi(p, 'nameEn', 'nameUr'))}" loading="lazy" />
            <div style="flex:1;display:flex;flex-direction:column;gap:0.25rem">
              <div class="flex items-center justify-between gap-2">
                <h4 style="font-size:1.02rem;color:var(--navy)">${escapeHtml(S.bi(p, 'nameEn', 'nameUr'))}</h4>
                <span class="mono-ltr" style="font-size:0.8rem;font-weight:600;color:var(--navy)">${p.rating} ★</span>
              </div>
              <p class="text-muted" style="font-size:0.82rem">${escapeHtml(S.bi(p, 'titleEn', 'titleUr'))}</p>
              <div class="text-soft" style="font-size:0.78rem;margin-top:0.25rem">
                ${p.verified === 'verified' ? t('cnicVerified') : (ur ? 'زیرِ تصدیق' : 'Pending review')} · ${areaName}
              </div>
            </div>
            <div class="flex items-center justify-between" style="font-size:0.78rem;padding-top:0.65rem;border-top:1px solid var(--border-subtle)">
              <span class="text-muted">${p.yearsExp}+ ${ur ? 'سال' : 'yrs'} · ${p.completedJobs} ${ur ? 'کام' : 'jobs'}</span>
              <button style="font-weight:600;color:var(--navy)" data-action="view-provider" data-id="${p.id}">
                ${t('viewProfile')} →
              </button>
            </div>
          </article>
        `;
      }).join('');

      const reviewsHtml = window.SEED_DATA.reviews.map((r) => `
        <article class="review-editorial-item">
          <div class="flex items-center justify-between gap-2">
            ${renderStars(r.rating)}
            <span class="text-soft" style="font-size:0.75rem;font-weight:600;text-transform:uppercase;letter-spacing:0.06em">${escapeHtml(S.bi(r, 'serviceEn', 'serviceUr'))}</span>
          </div>
          <blockquote>“${escapeHtml(S.bi(r, 'quoteEn', 'quoteUr'))}”</blockquote>
          <div style="margin-top:auto">
            <strong style="font-size:0.9rem;color:var(--navy)">${escapeHtml(S.bi(r, 'nameEn', 'nameUr'))}</strong>
            <div class="text-soft" style="font-size:0.8rem">${escapeHtml(S.bi(r, 'areaEn', 'areaUr'))}</div>
          </div>
        </article>
      `).join('');

      const areasRibbonHtml = [...window.SEED_DATA.areas, ...window.SEED_DATA.areas].map((a) => `
        <button class="ribbon-area-btn" data-action="pick-area-nav" data-area="${a.id}">
          <span>${ur ? a.ur : a.en}</span>
          <span class="ribbon-sep">◆</span>
        </button>
      `).join('');

      const areasIndexHtml = window.SEED_DATA.areas.map((a) => `
        <button class="area-index-btn" data-action="pick-area-nav" data-area="${a.id}">
          <span>${ur ? a.ur : a.en}</span>
          <span class="text-soft" style="font-size:0.75rem">${a.zone} →</span>
        </button>
      `).join('');

      const faqHtml = window.SEED_DATA.faqs.map((f, idx) => {
        const isOpen = st.openFaqIndex === idx;
        return `
          <div class="faq-item ${isOpen ? 'open' : ''}">
            <button class="faq-trigger" data-action="toggle-faq" data-idx="${idx}" aria-expanded="${isOpen}">
              <span>${escapeHtml(S.bi(f, 'qEn', 'qUr'))}</span>
              <span class="text-gold" style="transform:${isOpen ? 'rotate(180deg)' : 'none'};transition:transform 200ms ease">${ic('chevronDown')}</span>
            </button>
            <div class="faq-answer">${escapeHtml(S.bi(f, 'aEn', 'aUr'))}</div>
          </div>
        `;
      }).join('');

      return `
        <!-- Architectural Editorial Hero (21st.dev hairline grid, zero floating slop) -->
        <section class="hero">
          <div class="container">
            <div class="hero-grid">
              <div class="hero-copy-cell">
                <div>
                  <div class="hero-meta-line">
                    <span class="hero-meta-dot"></span>
                    <span>${ur ? 'لاہور · آغاز ۲۰۲۶ — الیکٹریشن اور کارپینٹر' : 'LAHORE · EST. 2026 — ELECTRICIANS & WOODWORKERS'}</span>
                  </div>
                  <h1>${t('heroTitle')}</h1>
                  <p class="hero-lead">${t('heroLead')}</p>
                  <div class="hero-ctas" style="margin-bottom:0">
                    <button class="btn btn-primary btn-lg" data-nav="post-job">
                      ${t('ctaPost')} ${ic('arrowRight')}
                    </button>
                    <button class="btn btn-outline btn-lg" data-action="join-provider">
                      ${t('ctaJoin')}
                    </button>
                  </div>
                </div>

                <div class="hero-specs-row">
                  <div class="hero-spec-item">
                    <span class="hero-spec-val mono-ltr">≤ 3 taps</span>
                    <span class="hero-spec-lbl">${ur ? 'کام پوسٹ کرنے کا وقت' : 'To post any repair'}</span>
                  </div>
                  <div class="hero-spec-item">
                    <span class="hero-spec-val mono-ltr">14 areas</span>
                    <span class="hero-spec-lbl">${ur ? 'لاہور کے اہم علاقے' : 'Across Lahore city'}</span>
                  </div>
                  <div class="hero-spec-item">
                    <span class="hero-spec-val mono-ltr">Rs. 0 fee</span>
                    <span class="hero-spec-lbl">${ur ? 'لاہور لانچ آفر' : 'Customer launch promo'}</span>
                  </div>
                </div>
              </div>

              <div class="hero-media-cell">
                <div class="hero-media-wrap">
                  <img src="assets/images/hero-lahore.jpg" alt="Elegant Lahore living room with polished sheesham wood and warm brass lighting" />
                </div>
                <div class="hero-caption-strip">
                  <div>
                    <strong style="color:var(--navy);font-size:0.86rem">${t('floatEstTitle')} · DB &amp; MCB</strong>
                    <div class="text-soft" style="font-size:0.76rem">${t('floatEstNote')}</div>
                  </div>
                  <div class="font-serif mono-ltr" style="font-size:1.18rem;color:var(--navy);white-space:nowrap">${t('floatEstRange')}</div>
                </div>
              </div>
            </div>
          </div>

          <!-- Editorial Infinite Ribbon -->
          <div class="ribbon-strip" aria-label="FixWala Lahore trust highlights">
            <div class="ribbon-track">
              ${[...trustRibbonItems, ...trustRibbonItems].map((txt) => `
                <span class="ribbon-item">
                  <span>${txt}</span>
                  <span class="ribbon-sep">◆</span>
                </span>
              `).join('')}
            </div>
          </div>
        </section>

        <!-- How it works: hairline-ruled editorial strip -->
        <section class="page-section" style="padding-bottom:2rem">
          <div class="container">
            <div class="section-head flex flex-wrap items-end justify-between gap-3" style="max-width:none">
              <div style="max-width:600px">
                <span class="eyebrow">${t('howEyebrow')}</span>
                <h2>${t('howTitle')}</h2>
              </div>
              <p style="max-width:400px;margin:0;color:var(--text-muted);font-size:0.95rem">${t('howSub')}</p>
            </div>
            <div class="steps-hairline-grid">${stepsHtml}</div>
          </div>
        </section>

        <!-- Asymmetric 21st.dev Bento Grid for Services -->
        <section class="page-section" style="padding-top:3rem">
          <div class="container">
            <div class="section-head">
              <span class="eyebrow">${t('servicesEyebrow')}</span>
              <h2>${t('servicesTitle')}</h2>
              <p>${t('servicesSub')}</p>
            </div>

            <div class="bento-services">
              <article class="bento-card">
                <span class="corner-ribbon gold">${t('svcLiveBadge')}</span>
                <div style="height:290px;overflow:hidden">
                  <img src="assets/images/scan-db-board.jpg" alt="Electrical DB board and MCB breakers in a Lahore home" loading="lazy" style="width:100%;height:100%;object-fit:cover" />
                </div>
                <div style="padding:1.6rem;display:flex;flex-direction:column;gap:0.75rem;flex:1">
                  <div class="flex items-center justify-between gap-2">
                    <h3 style="font-size:1.6rem">${t('svcElecTitle')}</h3>
                    <span class="mono-ltr text-muted" style="font-size:0.84rem;font-weight:600">Rs. 1,500 – 4,800</span>
                  </div>
                  <p class="text-muted">${t('svcElecDesc')}</p>
                  <div class="text-soft" style="font-size:0.8rem">
                    ${window.SEED_DATA.contextChips.electrical.map((c) => ur ? c.ur : c.en).join(' · ')}
                  </div>
                  <div style="margin-top:auto;padding-top:0.85rem">
                    <button class="btn btn-primary btn-sm" data-action="start-trade" data-trade="electrical">
                      ${t('svcStartBtn')} ${ic('arrowRight')}
                    </button>
                  </div>
                </div>
              </article>

              <article class="bento-card">
                <span class="corner-ribbon">${t('svcLiveBadge')}</span>
                <div style="height:290px;overflow:hidden">
                  <img src="assets/images/service-carpenter.jpg" alt="Master carpenter finishing sheesham wood in Lahore" loading="lazy" style="width:100%;height:100%;object-fit:cover" />
                </div>
                <div style="padding:1.6rem;display:flex;flex-direction:column;gap:0.75rem;flex:1">
                  <div class="flex items-center justify-between gap-2">
                    <h3 style="font-size:1.6rem">${t('svcWoodTitle')}</h3>
                    <span class="mono-ltr text-muted" style="font-size:0.84rem;font-weight:600">Rs. 1,600 – 5,200</span>
                  </div>
                  <p class="text-muted">${t('svcWoodDesc')}</p>
                  <div class="text-soft" style="font-size:0.8rem">
                    ${window.SEED_DATA.contextChips.woodwork.map((c) => ur ? c.ur : c.en).join(' · ')}
                  </div>
                  <div style="margin-top:auto;padding-top:0.85rem">
                    <button class="btn btn-outline btn-sm" data-action="start-trade" data-trade="woodwork">
                      ${t('svcStartBtn')} ${ic('arrowRight')}
                    </button>
                  </div>
                </div>
              </article>
            </div>

            <div class="bento-upcoming-list">
              ${[
                { n: t('svcPlumber'), d: ur ? 'نل، لیکج، واٹر ٹینک اور باتھ روم فٹنگز' : 'Leaks, mixers, overhead tanks, and bathroom fittings' },
                { n: t('svcPainter'), d: ur ? 'انٹیریئر ایملشن، ویدر شیٹ اور ووڈ پالش' : 'Interior emulsions, exterior weather shield, and wood finish' },
                { n: t('svcAC'), d: ur ? 'انورٹر اے سی سروس، گیس ری فل اور موسمی چیک اپ' : 'Inverter AC servicing, gas refills, and seasonal tune-ups' },
              ].map((u) => `
                <div class="bento-upcoming-row">
                  <strong style="color:var(--navy);font-size:0.98rem">${u.n}</strong>
                  <span class="text-muted" style="font-size:0.86rem">${u.d}</span>
                  <span class="text-gold" style="font-size:0.75rem;font-weight:600;text-transform:uppercase;letter-spacing:0.08em">${t('svcSoonBadge')}</span>
                </div>
              `).join('')}
            </div>
          </div>
        </section>

        <!-- Matte Architectural AI Advisory Section -->
        <section class="page-section-sm">
          <div class="container">
            <div class="ai-highlight-band">
              <div>
                <span class="eyebrow" style="color:var(--gold)">${t('aiHighlightEyebrow')}</span>
                <h2 style="font-size:clamp(1.85rem,3vw,2.55rem)">${t('aiHighlightTitle')}</h2>
                <div class="gold-divider"></div>
                <p style="font-size:0.98rem;line-height:1.7;margin-bottom:1.4rem">${t('aiHighlightDesc')}</p>
                <div style="border-top:1px solid rgba(255,255,255,0.14);margin-bottom:1.65rem">
                  ${[t('aiRule1'), t('aiRule2'), t('aiRule3')].map((rule, i) => `
                    <div style="display:flex;gap:0.9rem;padding:0.78rem 0;border-bottom:1px solid rgba(255,255,255,0.1);font-size:0.9rem;color:rgba(250,248,244,0.88)">
                      <span class="mono-ltr" style="color:var(--gold);font-size:0.76rem;font-weight:600">0${i + 1}</span>
                      <span>${rule}</span>
                    </div>
                  `).join('')}
                </div>
                <button class="btn btn-accent btn-lg" data-nav="ai-scan">
                  ${t('aiHighlightBtn')} ${ic('arrowRight')}
                </button>
              </div>

              <div class="ai-preview-card">
                <div class="flex items-center justify-between mb-2" style="font-size:0.75rem">
                  <span style="color:#F19996;font-weight:600;text-transform:uppercase;letter-spacing:0.08em">${ur ? 'شدید خطرہ' : 'HIGH SEVERITY'}</span>
                  <span class="mono-ltr" style="color:rgba(255,255,255,0.62)">conf: 0.89</span>
                </div>
                <div style="border-radius:8px;overflow:hidden;border:1px solid rgba(255,255,255,0.14);margin-bottom:0.85rem;position:relative">
                  <img src="assets/images/scan-db-board.jpg" alt="DB board diagnostic scan preview" style="width:100%;height:195px;object-fit:cover" />
                  <span style="position:absolute;top:38%;left:47%;width:22px;height:22px;border-radius:50%;background:var(--danger);border:2px solid #fff;display:grid;place-items:center;font-size:0.7rem;font-weight:700">1</span>
                  <span style="position:absolute;top:22%;left:62%;width:22px;height:22px;border-radius:50%;background:var(--danger);border:2px solid #fff;display:grid;place-items:center;font-size:0.7rem;font-weight:700">2</span>
                </div>
                <div style="border-inline-start:3px solid #E06C68;padding:0.55rem 0.8rem;background:rgba(180,62,59,0.18);font-size:0.82rem;color:#FFE4E3;margin-bottom:0.85rem">
                  <strong>${t('safetyHeading')}</strong>
                </div>
                <div class="flex items-center justify-between">
                  <div>
                    <div style="font-size:0.72rem;color:rgba(255,255,255,0.58)">${t('estCostLabel')}</div>
                    <div class="font-serif mono-ltr" style="font-size:1.3rem;color:#FFFFFF">${S.formatPkr(st.priceTable[0].minPkr)} – ${S.formatPkr(st.priceTable[0].maxPkr)}</div>
                  </div>
                  <span style="font-size:0.74rem;color:var(--gold);font-weight:600">${ur ? 'صرف اندازہ' : 'Estimate only'}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Featured Lahore Providers (Hairlined editorial roster) -->
        <section class="page-section">
          <div class="container">
            <div class="section-head flex flex-wrap items-end justify-between gap-3" style="max-width:none">
              <div style="max-width:600px">
                <span class="eyebrow">${t('providersEyebrow')}</span>
                <h2>${t('providersTitle')}</h2>
                <p>${t('providersSub')}</p>
              </div>
              <button class="btn btn-outline btn-sm" data-nav="offers">${ur ? 'تمام پیشکشیں دیکھیں' : 'Compare sample offers'} ${ic('arrowRight')}</button>
            </div>
            <div class="providers-roster">${providersHtml}</div>
          </div>
        </section>

        <!-- Editorial Reviews -->
        <section class="page-section" style="padding-top:1rem">
          <div class="container">
            <div class="section-head">
              <span class="eyebrow">${t('reviewsEyebrow')}</span>
              <h2>${t('reviewsTitle')}</h2>
            </div>
            <div class="reviews-editorial">${reviewsHtml}</div>
          </div>
        </section>

        <!-- Lahore Neighborhoods Infinite Ribbon + Typographic Index -->
        <section class="page-section" style="padding-top:2rem">
          <div class="container" style="margin-bottom:1.5rem">
            <div class="section-head" style="margin-bottom:1rem">
              <span class="eyebrow">${t('areasEyebrow')}</span>
              <h2>${t('areasTitle')}</h2>
              <p>${t('areasSub')}</p>
            </div>
          </div>
          <div class="ribbon-strip light" aria-label="Lahore areas marquee">
            <div class="ribbon-track" style="animation-duration:40s">
              ${areasRibbonHtml}
            </div>
          </div>
          <div class="container">
            <div class="areas-index">${areasIndexHtml}</div>
          </div>
        </section>

        <!-- FAQ -->
        <section class="page-section" style="border-top:1px solid var(--border-subtle)">
          <div class="container">
            <div class="section-head center">
              <span class="eyebrow">${t('faqEyebrow')}</span>
              <h2>${t('faqTitle')}</h2>
            </div>
            <div class="faq-list">${faqHtml}</div>
          </div>
        </section>
      `;
    },

    /* ======================================================================
       SCREEN 2: SIGN UP / LOGIN (Phone +92 + OTP)
       ====================================================================== */
    auth() {
      const st = S.state;
      const t = (k) => S.t(k);
      const ur = st.lang === 'ur';
      const step = st.authStep || 'phone';

      return `
        <div class="container">
          <div class="auth-layout">
            <div class="auth-side-panel">
              <div>
                <span class="eyebrow" style="color:var(--gold)">${ic('shield')} ${ur ? 'محفوظ لاہور نیٹ ورک' : 'Trusted Lahore Network'}</span>
                <h2 style="font-size:2.1rem;margin-bottom:0.85rem">${ur ? 'آپ کا کام، آپ کی قیمت' : 'Fair repairs, verified people.'}</h2>
                <div class="gold-divider"></div>
                <p style="font-size:0.98rem;line-height:1.7">
                  ${ur
                    ? 'کوئی پاس ورڈ یاد رکھنے کی ضرورت نہیں۔ اپنے پاکستانی موبائل نمبر پر ۶ ہندسوں کے او ٹی پی سے لاگ ان کریں اور واٹس ایپ پر فوری اپ ڈیٹس حاصل کریں۔'
                    : 'No passwords to forget. Sign in with your Pakistani mobile number using a quick 6-digit OTP and optional WhatsApp notifications.'}
                </p>
              </div>
              <div style="margin-top:2.2rem;border-radius:16px;overflow:hidden;border:1px solid rgba(201,151,43,0.3)">
                <img src="assets/images/provider-tariq.jpg" alt="Verified FixWala technician" style="width:100%;height:190px;object-fit:cover;object-position:center 22%" />
                <div style="padding:0.95rem 1.1rem;background:rgba(255,255,255,0.06)">
                  <div class="flex items-center justify-between">
                    <strong style="font-size:0.9rem">CNIC & Background Checked</strong>
                    <span class="badge badge-gold">Lahore</span>
                  </div>
                  <div style="font-size:0.78rem;color:rgba(255,255,255,0.7);margin-top:0.2rem">Gulberg · DHA · Model Town · Johar Town · Bahria</div>
                </div>
              </div>
            </div>

            <div class="card" style="padding:2.2rem;display:flex;flex-direction:column;gap:1.35rem;justify-content:center">
              <div>
                <h1 style="font-size:2rem">${t('authTitle')}</h1>
                <p class="text-muted mt-1">${t('authSub')}</p>
              </div>

              <div>
                <label style="display:block;font-size:0.86rem;font-weight:600;color:var(--navy);margin-bottom:0.55rem">${t('chooseRole')}</label>
                <div class="role-toggle-grid">
                  <button class="role-card ${st.user.role === 'customer' ? 'active' : ''}" data-action="set-auth-role" data-role="customer">
                    <span class="text-gold">${ic('home')}</span>
                    <strong>${t('roleCustomer')}</strong>
                    <span class="text-muted" style="font-size:0.8rem">${t('roleCustomerSub')}</span>
                  </button>
                  <button class="role-card ${st.user.role === 'provider' ? 'active' : ''}" data-action="set-auth-role" data-role="provider">
                    <span class="text-gold">${ic('briefcase')}</span>
                    <strong>${t('roleProvider')}</strong>
                    <span class="text-muted" style="font-size:0.8rem">${t('roleProviderSub')}</span>
                  </button>
                </div>
              </div>

              ${step === 'phone' ? `
                <div class="field">
                  <label for="auth-name">${ur ? 'پورا نام' : 'Full name'}</label>
                  <input id="auth-name" class="input" type="text" value="${escapeHtml(st.user.name)}" placeholder="${ur ? 'مثلاً عائشہ صدیقی' : 'e.g. Ayesha Siddiqui'}" />
                </div>
                <div class="field">
                  <label for="auth-phone">${t('phoneLabel')}</label>
                  <div class="input-phone-group">
                    <span class="input-prefix">PK +92</span>
                    <input id="auth-phone" class="input mono-ltr" type="tel" value="${escapeHtml(st.user.phone)}" placeholder="300 4512987" />
                  </div>
                </div>
                <label class="flex items-center gap-3" style="cursor:pointer;font-size:0.88rem">
                  <input type="checkbox" id="auth-wa" ${st.user.whatsapp ? 'checked' : ''} style="width:18px;height:18px;accent-color:var(--whatsapp)" />
                  <span class="flex items-center gap-1">${ic('message')} ${t('whatsappOptIn')}</span>
                </label>
                ${st.user.role === 'provider' ? `
                  <div class="disclaimer-box">
                    ${ic('shield')}
                    <span>${t('cnicNote')}</span>
                  </div>
                ` : ''}
                <button class="btn btn-primary btn-lg btn-block" data-action="send-otp">
                  ${t('sendOtp')} ${ic('arrowRight')}
                </button>
              ` : `
                <div class="card-muted">
                  <div class="flex items-center justify-between mb-2">
                    <strong style="color:var(--navy)">${t('otpTitle')}</strong>
                    <button class="btn-ghost btn-sm" style="color:var(--gold)" data-action="reset-auth-step">${t('changeNumber')}</button>
                  </div>
                  <p class="text-muted mb-3" style="font-size:0.84rem">
                    Sent to <span class="mono-ltr" style="font-weight:600">+92 ${escapeHtml(st.user.phone)}</span> · ${t('otpHint')}
                  </p>
                  <div class="otp-row">
                    ${['4', '8', '2', '9', '1', '0'].map((d, i) => `<input class="otp-input mono-ltr" maxlength="1" value="${d}" aria-label="OTP digit ${i + 1}" />`).join('')}
                  </div>
                </div>
                <button class="btn btn-primary btn-lg btn-block" data-action="verify-otp">
                  ${ic('checkCircle')} ${t('verifyContinue')}
                </button>
              `}
            </div>
          </div>
        </div>
      `;
    },

    /* ======================================================================
       SCREEN 3: POST A JOB (≤ 3 TAPS)
       ====================================================================== */
    'post-job'() {
      const st = S.state;
      const d = st.postDraft;
      const t = (k) => S.t(k);
      const ur = st.lang === 'ur';
      const chips = window.SEED_DATA.contextChips[d.category] || [];
      const activePreset = window.SEED_DATA.scanPresets.find((p) => p.id === d.presetId) || window.SEED_DATA.scanPresets[0];
      const previewImg = d.uploadedImage || activePreset.image;

      return `
        <div class="container-narrow">
          <div class="page-header">
            <span class="eyebrow">${ic('plusCircle')} ${ur ? 'تیز رفتار درخواست' : 'Quick 3-Tap Booking'}</span>
            <h1>${t('postTitle')}</h1>
            <p>${t('postSub')}</p>
          </div>

          <div class="tap-indicator">
            <span class="tap-step done"><span class="tap-step-dot">${ic('check')}</span> ${t('tap1')}</span>
            <span style="color:var(--border)">—</span>
            <span class="tap-step active"><span class="tap-step-dot">2</span> ${t('tap2')}</span>
            <span style="color:var(--border)">—</span>
            <span class="tap-step"><span class="tap-step-dot">3</span> ${t('tap3')}</span>
          </div>

          <div class="card flex-col gap-4" style="padding:1.85rem">
            <!-- Tap 1: Category -->
            <div>
              <label style="display:block;font-size:0.86rem;font-weight:600;color:var(--navy);margin-bottom:0.6rem">${t('tap1')}</label>
              <div class="category-pick-grid">
                <button class="category-pick-card ${d.category === 'electrical' ? 'active' : ''}" data-action="draft-category" data-category="electrical">
                  <div class="category-pick-icon">${ic('bolt')}</div>
                  <div>
                    <strong style="font-size:1.05rem;color:var(--navy)">${t('svcElecTitle')}</strong>
                    <div class="text-muted" style="font-size:0.8rem">${ur ? 'ایم سی بی، وائرنگ، پنکھا، گیزر، یو پی ایس' : 'MCB, wiring, fan, geyser, UPS'}</div>
                  </div>
                </button>
                <button class="category-pick-card ${d.category === 'woodwork' ? 'active' : ''}" data-action="draft-category" data-category="woodwork">
                  <div class="category-pick-icon">${ic('hammer')}</div>
                  <div>
                    <strong style="font-size:1.05rem;color:var(--navy)">${t('svcWoodTitle')}</strong>
                    <div class="text-muted" style="font-size:0.8rem">${ur ? 'شیشم، دیودار، کیکر، ایم ڈی ایف، قبضے' : 'Sheesham, deodar, MDF, hinges'}</div>
                  </div>
                </button>
              </div>
            </div>

            <!-- Context Chips -->
            <div>
              <label style="display:block;font-size:0.84rem;font-weight:600;color:var(--text-muted);margin-bottom:0.5rem">${t('contextChipsLabel')}</label>
              <div class="chip-group">
                ${chips.map((c) => {
                  const active = d.contextChips.includes(c.id);
                  return `<button class="chip ${active ? 'active' : ''}" data-action="toggle-draft-chip" data-chip="${c.id}">${ur ? c.ur : c.en}</button>`;
                }).join('')}
              </div>
            </div>

            <!-- Tap 2: Description + Voice + Photo -->
            <div class="field">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <label for="job-desc">${t('descLabel')}</label>
                <button type="button" class="voice-btn ${st.isRecording ? 'recording' : ''}" data-action="toggle-voice" data-target="job-desc">
                  ${ic('mic')} ${st.isRecording ? t('voiceListening') : t('voiceStart')}
                </button>
              </div>
              <textarea id="job-desc" class="textarea" placeholder="${t('descPlaceholder')}">${escapeHtml(d.description)}</textarea>
            </div>

            <div class="field">
              <label>${t('photoLabel')}</label>
              <div class="grid-2" style="align-items:stretch">
                <label class="dropzone flex-col items-center justify-center gap-2" for="job-photo-input">
                  <span style="color:var(--gold);font-size:1.65rem">${ic('upload')}</span>
                  <strong style="font-size:0.94rem;color:var(--navy)">${t('dropTitle')}</strong>
                  <span class="text-muted" style="font-size:0.8rem">${t('dropSub')}</span>
                  <input id="job-photo-input" type="file" accept="image/*,video/*" capture="environment" style="display:none" />
                </label>
                <div style="border-radius:16px;overflow:hidden;border:1px solid var(--border);position:relative;min-height:145px">
                  <img src="${previewImg}" alt="Selected fault preview" style="width:100%;height:100%;object-fit:cover;${d.isBlurryUpload ? 'filter:blur(6px)' : ''}" />
                  <span class="badge badge-navy" style="position:absolute;top:10px;inset-inline-start:10px;background:rgba(15,42,67,0.85);color:#fff;border:none">
                    ${ic('camera')} ${ur ? 'منتخب تصویر' : 'Selected preview'}
                  </span>
                </div>
              </div>
              <div class="mt-2">
                <span class="text-soft" style="font-size:0.8rem;display:block;margin-bottom:0.4rem">${t('samplePhotosLabel')}</span>
                <div class="chip-group">
                  ${window.SEED_DATA.scanPresets.map((p) => `
                    <button class="chip ${d.presetId === p.id && !d.uploadedImage ? 'active' : ''}" data-action="pick-preset" data-preset="${p.id}">
                      ${ic(p.isBlurry ? 'alertTriangle' : (p.category === 'electrical' ? 'bolt' : 'hammer'))}
                      ${ur ? p.labelUr : p.labelEn}
                    </button>
                  `).join('')}
                </div>
              </div>
            </div>

            <!-- Area, Urgency, Optional Budget -->
            <div class="grid-2">
              <div class="field">
                <label for="job-area">${t('areaLabel')}</label>
                <select id="job-area" class="select">
                  ${window.SEED_DATA.areas.map((a) => `
                    <option value="${a.id}" ${d.area === a.id ? 'selected' : ''}>${ur ? a.ur : a.en} — ${a.zone} Lahore</option>
                  `).join('')}
                </select>
              </div>
              <div class="field">
                <label for="job-urgency">${t('urgencyLabel')}</label>
                <select id="job-urgency" class="select">
                  <option value="normal" ${d.urgency === 'normal' ? 'selected' : ''}>${t('urgNormal')}</option>
                  <option value="today" ${d.urgency === 'today' ? 'selected' : ''}>${t('urgToday')}</option>
                  <option value="emergency" ${d.urgency === 'emergency' ? 'selected' : ''}>${t('urgEmergency')}</option>
                </select>
              </div>
            </div>

            <div class="field">
              <label for="job-budget">${t('budgetLabel')}</label>
              <input id="job-budget" class="input mono-ltr" type="number" step="100" value="${escapeHtml(d.budget)}" placeholder="e.g. 3000" />
            </div>

            <div class="disclaimer-box">
              ${ic('info')}
              <span>${t('aiDisclaimer')}</span>
            </div>

            <!-- Tap 3: Submit -->
            <div class="flex flex-wrap gap-3 pt-1">
              <button class="btn btn-primary btn-lg" style="flex:1;min-width:220px" data-action="submit-post-to-ai">
                ${ic('sparkles')} ${t('btnRunAi')}
              </button>
              <button class="btn btn-outline btn-lg" data-action="skip-ai-to-offers">
                ${t('btnSkipAi')}
              </button>
            </div>
          </div>
        </div>
      `;
    },

    /* ======================================================================
       SCREEN 4: AI ADVISOR SCAN
       ====================================================================== */
    'ai-scan'() {
      const st = S.state;
      const ai = st.activeAiResult;
      const t = (k) => S.t(k);
      const ur = st.lang === 'ur';
      const lowConf = ai.confidence < 0.55 || ai.isBlurry;
      const activeFault = ai.faults.find((f) => f.id === st.selectedPinId) || ai.faults[0];
      const structured = S.buildStructuredJson(ai);
      const confPct = Math.round(ai.confidence * 100);

      const severityBadgeClass =
        ai.severity === 'high' ? 'badge-danger' : ai.severity === 'medium' ? 'badge-warning' : 'badge-verified';
      const severityText = ur
        ? { high: 'شدید', medium: 'درمیانی', low: 'کم' }[ai.severity]
        : ai.severity.toUpperCase();

      return `
        <div class="container">
          <div class="page-header flex flex-wrap items-end justify-between gap-3">
            <div>
              <span class="eyebrow">${ic('sparkles')} ${ur ? 'اے آئی مشیر اور اندازہ' : 'AI Advisor & Estimator Only'}</span>
              <h1>${t('aiTitle')}</h1>
              <p>${t('aiSub')}</p>
            </div>
            <div class="chip-group">
              ${window.SEED_DATA.scanPresets.map((p) => `
                <button class="chip ${ai.presetId === p.id ? 'active' : ''}" data-action="run-preset-scan" data-preset="${p.id}">
                  ${ic(p.isBlurry ? 'alertTriangle' : (p.category === 'electrical' ? 'bolt' : 'hammer'))}
                  ${ur ? p.labelUr : p.labelEn}
                </button>
              `).join('')}
            </div>
          </div>

          <!-- High-severity electrical safety banner ALWAYS shown FIRST -->
          ${ai.severity === 'high' && ai.category === 'electrical' ? `
            <div class="safety-banner" role="alert">
              <span style="font-size:1.5rem;margin-top:2px">${ic('alertTriangle')}</span>
              <div>
                <strong>${t('safetyHeading')}</strong>
                <div style="font-size:0.9rem">${t('safetySub')}</div>
              </div>
            </div>
          ` : ''}

          <div class="scan-layout">
            <!-- Left: Annotated Photo Stage + Chat -->
            <div class="flex-col gap-4">
              <div class="card" style="padding:1.25rem">
                <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div class="flex items-center gap-2">
                    <span class="badge ${severityBadgeClass}">${t('severityLabel')}: ${severityText}</span>
                    <span class="badge badge-navy mono-ltr">ID: ${ai.id}</span>
                  </div>
                  <label class="btn btn-outline btn-sm" for="scan-upload-input" style="cursor:pointer">
                    ${ic('camera')} ${ur ? 'نئی تصویر' : 'Upload / camera'}
                    <input id="scan-upload-input" type="file" accept="image/*" capture="environment" style="display:none" />
                  </label>
                </div>

                <div class="annotated-stage ${lowConf ? 'blurry' : ''}">
                  <img src="${ai.image}" alt="Scanned repair item in Lahore home" />
                  ${st.aiScanning ? `<div class="scan-sweep-line"></div>` : ''}
                  ${!lowConf && !st.aiScanning ? ai.faults.map((f) => `
                    <button
                      class="pin-marker ${f.severity === 'high' ? 'severity-high' : ''} ${activeFault && activeFault.id === f.id ? 'active' : ''}"
                      style="left:${f.x}%;top:${f.y}%"
                      data-action="select-pin"
                      data-pin="${f.id}"
                      aria-label="${escapeHtml(S.bi(f, 'titleEn', 'titleUr'))}"
                    >${f.id}</button>
                  `).join('') : ''}
                  ${!lowConf && activeFault && !st.aiScanning ? `
                    <div class="pin-tooltip">
                      <strong style="color:#F5D280">#${activeFault.id} · ${escapeHtml(S.bi(activeFault, 'titleEn', 'titleUr'))}</strong>
                      <div style="opacity:0.9;margin-top:2px">${escapeHtml(S.bi(activeFault, 'detailEn', 'detailUr'))}</div>
                    </div>
                  ` : ''}
                  ${lowConf && !st.aiScanning ? `
                    <div class="pin-tooltip" style="background:rgba(180,105,14,0.92)">
                      <strong>${ic('camera')} ${t('lowConfTitle')}</strong>
                    </div>
                  ` : ''}
                </div>

                <!-- Confidence meter -->
                <div class="mt-3">
                  <div class="flex items-center justify-between" style="font-size:0.82rem;margin-bottom:0.35rem">
                    <span class="text-muted">${t('confidenceLabel')}</span>
                    <strong class="mono-ltr" style="color:${lowConf ? 'var(--warning)' : 'var(--success)'}">${confPct}% (${ai.confidence.toFixed(2)})</strong>
                  </div>
                  <div class="confidence-bar">
                    <div class="confidence-fill" style="width:${confPct}%;background:${lowConf ? 'var(--warning)' : 'var(--success)'}"></div>
                  </div>
                </div>
              </div>

              <!-- Bilingual Chat/Voice panel with AI Advisor -->
              <div class="card flex-col gap-3" id="ai-chat-panel">
                <div class="flex items-center justify-between">
                  <h4 class="flex items-center gap-2">${ic('message')} ${t('chatWithAiTitle')}</h4>
                  <button class="voice-btn ${st.isRecording ? 'recording' : ''}" data-action="toggle-voice" data-target="ai-followup-input">
                    ${ic('mic')} ${ur ? 'آواز' : 'Voice'}
                  </button>
                </div>
                <div class="ai-chat-box">
                  ${st.aiChat.map((m) => `
                    <div class="ai-msg ${m.role}">
                      ${escapeHtml(ur ? (m.ur || m.en) : m.en)}
                    </div>
                  `).join('')}
                </div>
                <div class="chat-input-row">
                  <input id="ai-followup-input" class="input" type="text" placeholder="${t('chatWithAiPlaceholder')}" />
                  <button class="btn btn-navy" data-action="send-ai-chat">${ic('send')}</button>
                </div>
              </div>
            </div>

            <!-- Right: Advisory Report Result Card -->
            <div class="flex-col gap-4">
              <div class="card flex-col gap-4">
                ${lowConf ? `
                  <div class="card-muted" style="border-color:var(--warning-border);background:var(--warning-bg)">
                    <h3 style="font-size:1.25rem;color:var(--warning);display:flex;align-items:center;gap:0.5rem">
                      ${ic('alertTriangle')} ${t('lowConfTitle')}
                    </h3>
                    <p class="mt-2" style="font-size:0.92rem;color:var(--text)">${t('lowConfBody')}</p>
                    <div class="flex flex-wrap gap-2 mt-3">
                      <label class="btn btn-primary btn-sm" for="scan-upload-input" style="cursor:pointer">
                        ${ic('camera')} ${t('retakePhoto')}
                      </label>
                      <button class="btn btn-outline btn-sm" data-action="run-preset-scan" data-preset="preset-db-high">
                        ${ur ? 'واضح نمونہ آزمائیں' : 'Use clear sample photo'}
                      </button>
                    </div>
                  </div>
                ` : `
                  <!-- Estimate Range Box (backed by Admin Lahore Price Table!) -->
                  <div class="estimate-box">
                    <div class="flex items-center justify-between gap-2 mb-1">
                      <span style="font-size:0.78rem;text-transform:uppercase;letter-spacing:0.08em;color:rgba(255,255,255,0.72)">${t('estCostLabel')}</span>
                      <span class="badge badge-gold">${ur ? 'صرف اندازہ' : 'Estimate only'}</span>
                    </div>
                    <div class="estimate-range-num mono-ltr">
                      ${S.formatPkr(ai.cost_min_pkr)} – ${S.formatPkr(ai.cost_max_pkr)}
                    </div>
                    <div class="flex flex-wrap items-center gap-4 mt-2" style="font-size:0.84rem;color:rgba(255,255,255,0.82)">
                      <span class="flex items-center gap-1">${ic('clock')} ${t('estHoursLabel')}: <strong class="mono-ltr">${ai.est_hours} hrs</strong></span>
                      <span class="flex items-center gap-1">${ic('mapPin')} ${S.getAreaLabel(st.postDraft.area)}, Lahore</span>
                    </div>
                  </div>

                  <!-- Detected Faults list -->
                  <div>
                    <h4 class="mb-2">${t('detectedFaults')}</h4>
                    <div class="flex-col gap-2">
                      ${ai.faults.map((f) => `
                        <button
                          class="card-muted flex items-start gap-3"
                          style="text-align:start;width:100%;border-color:${activeFault && activeFault.id === f.id ? 'var(--gold)' : 'var(--border)'};background:${activeFault && activeFault.id === f.id ? 'var(--gold-soft)' : 'var(--surface-alt)'}"
                          data-action="select-pin"
                          data-pin="${f.id}"
                        >
                          <span class="badge ${f.severity === 'high' ? 'badge-danger' : 'badge-gold'} mono-ltr">#${f.id}</span>
                          <div>
                            <strong style="font-size:0.92rem;color:var(--navy)">${escapeHtml(S.bi(f, 'titleEn', 'titleUr'))}</strong>
                            <div class="text-muted" style="font-size:0.82rem;margin-top:2px">${escapeHtml(S.bi(f, 'detailEn', 'detailUr'))}</div>
                          </div>
                        </button>
                      `).join('')}
                    </div>
                  </div>
                `}

                <!-- Likely cause & guidance -->
                <div class="grid-2">
                  <div class="card-muted">
                    <div class="text-soft" style="font-size:0.76rem;font-weight:600;text-transform:uppercase">${t('likelyCause')}</div>
                    <p class="mt-1" style="font-size:0.88rem">${escapeHtml(ur ? ai.likely_cause_ur : ai.likely_cause)}</p>
                  </div>
                  <div class="card-muted">
                    <div class="text-soft" style="font-size:0.76rem;font-weight:600;text-transform:uppercase">${t('guidanceLabel')}</div>
                    <div class="mt-2">
                      <span class="badge ${ai.needs_professional ? 'badge-danger' : 'badge-verified'}">
                        ${ic(ai.needs_professional ? 'shield' : 'checkCircle')}
                        ${ai.needs_professional ? t('proOnly') : t('diySafe')}
                      </span>
                    </div>
                  </div>
                </div>

                <!-- Mandatory disclaimer -->
                <div class="disclaimer-box">
                  ${ic('info')}
                  <span><strong>${t('aiDisclaimer')}</strong></span>
                </div>

                <!-- Action Buttons -->
                <div class="flex flex-wrap gap-2">
                  <button class="btn btn-primary" style="flex:1;min-width:170px" data-action="send-ai-to-providers">
                    ${ic('send')} ${t('btnSendProviders')}
                  </button>
                  <button class="btn btn-outline" data-action="focus-ai-chat">
                    ${ic('message')} ${t('btnAskMore')}
                  </button>
                  <button class="btn btn-outline" data-nav="post-job">
                    ${ic('edit')} ${t('btnEditDetails')}
                  </button>
                </div>

                <!-- Expandable Structured JSON -->
                <div style="border-top:1px solid var(--border);padding-top:1rem">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <button class="btn btn-ghost btn-sm" data-action="toggle-json">
                      ${ic('code')} ${t('btnViewJson')} ${ic('chevronDown')}
                    </button>
                    <span class="text-soft" style="font-size:0.76rem">${ic('checkCircle')} ${t('loggedAdminNote')}</span>
                  </div>
                  ${st.showJson ? `
                    <pre class="json-viewer mt-2">${escapeHtml(JSON.stringify(structured, null, 2))}</pre>
                  ` : ''}
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    },
  };
})();
