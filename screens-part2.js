/* Screens 5–11: Offers, Negotiation Chat, Tracking, Provider Dashboard, Profile, Payment, Admin */
(function () {
  const S = window.Store;
  const ic = window.ic;

  function escapeHtml(str) {
    return String(str || '').replace(/[&<>"']/g, (m) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    }[m]));
  }

  function renderStars(count = 5) {
    return `<span class="stars">${Array.from({ length: Math.round(count) }).map(() => ic('star')).join('')}</span>`;
  }

  window.ScreensPart2 = {
    /* ======================================================================
       SCREEN 5: OFFERS SCREEN
       ====================================================================== */
    offers() {
      const st = S.state;
      const t = (k) => S.t(k);
      const ur = st.lang === 'ur';
      const job = S.getActiveJob();

      let list = st.offers.filter((o) => o.jobId === job.id || st.offers.indexOf(o) < 6);
      list = [...list].sort((a, b) => {
        const pa = S.getProvider(a.providerId);
        const pb = S.getProvider(b.providerId);
        if (st.offerSort === 'lowest') return a.pricePkr - b.pricePkr;
        if (st.offerSort === 'fastest') return a.etaMinutes - b.etaMinutes;
        if (st.offerSort === 'rating') return pb.rating - pa.rating;
        // recommended: fair-range + rating balance
        return (Math.abs(a.pricePkr - (job.aiMin + job.aiMax) / 2) / 1000 - pa.rating) -
               (Math.abs(b.pricePkr - (job.aiMin + job.aiMax) / 2) / 1000 - pb.rating);
      });

      return `
        <div class="container">
          <div class="page-header flex flex-wrap items-end justify-between gap-3">
            <div>
              <span class="eyebrow">${ic('users')} ${S.getAreaLabel(job.area)}, Lahore · ${job.id}</span>
              <h1>${t('offersTitle')}</h1>
              <p>${t('offersSub')}</p>
            </div>
            <div class="card-muted" style="padding:0.85rem 1.15rem">
              <div class="text-soft" style="font-size:0.74rem;font-weight:600;text-transform:uppercase">${t('pinnedRange')}</div>
              <div class="font-serif mono-ltr" style="font-size:1.3rem;color:var(--navy)">${S.formatPkr(job.aiMin)} – ${S.formatPkr(job.aiMax)}</div>
              <div class="text-muted" style="font-size:0.74rem">${ur ? 'صرف اندازہ' : 'AI estimate only'}</div>
            </div>
          </div>

          <!-- Job summary strip + Sort chips -->
          <div class="card mb-4 flex flex-wrap items-center justify-between gap-3" style="padding:1rem 1.25rem">
            <div class="flex items-center gap-3">
              <img src="${job.image}" alt="" style="width:54px;height:54px;border-radius:12px;object-fit:cover;border:1px solid var(--border)" />
              <div>
                <strong style="color:var(--navy)">${escapeHtml(S.bi(job, 'titleEn', 'titleUr'))}</strong>
                <div class="text-muted" style="font-size:0.82rem">${list.length} ${ur ? 'تصدیق شدہ پیشکشیں' : 'verified offers'} · ${S.getAreaLabel(job.area)}</div>
              </div>
            </div>
            <div class="chip-group">
              ${[
                { id: 'recommended', label: t('sortRecommended') },
                { id: 'lowest', label: t('sortLowest') },
                { id: 'fastest', label: t('sortFastest') },
                { id: 'rating', label: t('sortRating') },
              ].map((s) => `
                <button class="chip ${st.offerSort === s.id ? 'active' : ''}" data-action="sort-offers" data-sort="${s.id}">${s.label}</button>
              `).join('')}
            </div>
          </div>

          <!-- Offer Cards -->
          <div class="offers-list">
            ${list.map((off, idx) => {
              const p = S.getProvider(off.providerId);
              const evalPrice = S.evaluateFairPrice(off.pricePkr, job.aiMin, job.aiMax);
              const badgeCls = evalPrice.status === 'fair' ? 'badge-verified' : evalPrice.status === 'below' ? 'badge-navy' : 'badge-warning';
              const badgeTxt = evalPrice.status === 'fair' ? t('fairRange') : evalPrice.status === 'below' ? t('belowRange') : t('aboveRange');
              return `
                <article class="card card-hover offer-card" style="position:relative;${idx === 0 && st.offerSort === 'recommended' ? 'border-color:var(--gold-border);' : ''}">
                  ${idx === 0 && st.offerSort === 'recommended' ? `<span class="corner-ribbon gold" style="position:static;align-self:flex-start;margin-bottom:-0.4rem;grid-column:1/-1;width:max-content">${ur ? 'بہترین میچ' : 'Best match'}</span>` : ''}
                  <div class="flex flex-col gap-3">
                    <div class="flex flex-wrap items-start gap-3">
                      <button data-action="view-provider" data-id="${p.id}" style="flex-shrink:0">
                        <img class="avatar" src="${p.avatar}" alt="${escapeHtml(S.bi(p, 'nameEn', 'nameUr'))}" />
                      </button>
                      <div style="flex:1;min-width:200px">
                        <div class="flex flex-wrap items-center gap-2">
                          <button class="font-serif" style="font-size:1.25rem;color:var(--navy)" data-action="view-provider" data-id="${p.id}">
                            ${escapeHtml(S.bi(p, 'nameEn', 'nameUr'))}
                          </button>
                          <span class="badge ${p.verified === 'verified' ? 'badge-verified' : 'badge-warning'}">
                            ${ic('shield')} ${p.verified === 'verified' ? t('cnicVerified') : (ur ? 'زیرِ جائزہ' : 'Pending')}
                          </span>
                        </div>
                        <div class="text-muted" style="font-size:0.86rem;margin-top:2px">${escapeHtml(S.bi(p, 'titleEn', 'titleUr'))}</div>
                        <div class="flex flex-wrap items-center gap-3 mt-2" style="font-size:0.84rem;color:var(--text-muted)">
                          <span class="flex items-center gap-1" style="color:var(--navy);font-weight:600">
                            <span style="color:var(--gold)">${ic('star')}</span> ${p.rating} (${p.reviewCount})
                          </span>
                          <span class="flex items-center gap-1">${ic('mapPin')} ${p.distanceKm} km ${t('away')} · ${S.getAreaLabel(p.area)}</span>
                          <span class="flex items-center gap-1">${ic('clock')} ${t('etaLabel')}: <strong>${ur ? off.etaUr : off.etaEn}</strong></span>
                        </div>
                      </div>
                    </div>
                    <p class="card-muted" style="font-size:0.88rem;padding:0.75rem 0.95rem">“${escapeHtml(S.bi(off, 'noteEn', 'noteUr'))}”</p>
                  </div>

                  <div class="offer-price-block">
                    <span class="badge ${badgeCls}">${badgeTxt}</span>
                    <div class="offer-price-num mono-ltr">${S.formatPkr(off.pricePkr)}</div>
                    <div class="text-soft" style="font-size:0.78rem">${ur ? 'کاریگر کی تجویز کردہ قیمت' : 'Provider’s own offer'}</div>
                    <div class="flex flex-wrap gap-2 mt-2">
                      <button class="btn btn-primary btn-sm" data-action="accept-offer" data-offer="${off.id}">
                        ${ic('check')} ${t('btnAccept')}
                      </button>
                      <button class="btn btn-navy btn-sm" data-action="open-counter-modal" data-offer="${off.id}">
                        ${t('btnCounter')}
                      </button>
                      <button class="btn btn-outline btn-sm" data-action="open-chat" data-offer="${off.id}">
                        ${ic('message')} ${t('btnChat')}
                      </button>
                    </div>
                  </div>
                </article>
              `;
            }).join('')}
          </div>
        </div>
      `;
    },

    /* ======================================================================
       SCREEN 6: NEGOTIATION CHAT WITH FAIR-PRICE METER
       ====================================================================== */
    chat() {
      const st = S.state;
      const t = (k) => S.t(k);
      const ur = st.lang === 'ur';
      const job = S.getActiveJob();
      const activeOffer = st.offers.find((o) => o.id === st.selectedChatOfferId) || st.offers[0];
      const provider = S.getProvider(activeOffer.providerId);
      const messages = st.chats[activeOffer.id] || [];

      const latestOfferMsg = [...messages].reverse().find((m) => m.type === 'offer');
      const currentFare = latestOfferMsg ? latestOfferMsg.amount : activeOffer.pricePkr;
      const meter = S.evaluateFairPrice(currentFare, job.aiMin, job.aiMax);
      const meterColor = meter.status === 'fair' ? 'var(--success)' : meter.status === 'below' ? '#2A7194' : 'var(--danger)';
      const meterLabel = meter.status === 'fair' ? t('fairRange') : meter.status === 'below' ? t('belowRange') : t('aboveRange');

      return `
        <div class="container">
          <div class="page-header flex flex-wrap items-center justify-between gap-3">
            <div>
              <span class="eyebrow">${ic('scale')} ${ur ? 'براہِ راست گفت و شنید' : 'Direct Customer–Provider Negotiation'}</span>
              <h1>${t('chatTitle')}</h1>
            </div>
            <button class="btn btn-outline btn-sm" data-nav="offers">${ur ? '← پیشکشوں پر واپس' : '← Back to offers'}</button>
          </div>

          <div class="chat-shell">
            <!-- Conversation list sidebar -->
            <aside class="card" style="padding:0.9rem">
              <div class="text-soft mb-2" style="font-size:0.76rem;font-weight:600;text-transform:uppercase;padding-inline:0.4rem">
                ${ur ? 'کاریگروں سے گفتگو' : 'Active threads'}
              </div>
              <div class="flex-col gap-2">
                ${st.offers.map((off) => {
                  const p = S.getProvider(off.providerId);
                  const active = off.id === activeOffer.id;
                  return `
                    <button
                      class="flex items-center gap-3"
                      style="width:100%;padding:0.72rem;border-radius:12px;text-align:start;background:${active ? 'var(--gold-soft)' : 'transparent'};border:1px solid ${active ? 'var(--gold-border)' : 'transparent'}"
                      data-action="open-chat"
                      data-offer="${off.id}"
                    >
                      <img class="avatar avatar-sm" src="${p.avatar}" alt="" />
                      <div style="min-width:0;flex:1">
                        <strong style="font-size:0.9rem;color:var(--navy);display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${escapeHtml(S.bi(p, 'nameEn', 'nameUr'))}</strong>
                        <span class="mono-ltr text-muted" style="font-size:0.8rem">${S.formatPkr(off.pricePkr)}</span>
                      </div>
                    </button>
                  `;
                }).join('')}
              </div>
            </aside>

            <!-- Chat Window -->
            <section class="card chat-window">
              <div class="chat-head">
                <div class="flex items-center gap-3">
                  <button data-action="view-provider" data-id="${provider.id}">
                    <img class="avatar avatar-sm" src="${provider.avatar}" alt="" />
                  </button>
                  <div>
                    <div class="flex items-center gap-2">
                      <strong style="color:var(--navy)">${escapeHtml(S.bi(provider, 'nameEn', 'nameUr'))}</strong>
                      <span class="badge badge-verified" style="font-size:0.7rem">${ic('shield')} CNIC</span>
                    </div>
                    <div class="text-muted" style="font-size:0.78rem">${S.getAreaLabel(provider.area)} · ${provider.phone}</div>
                  </div>
                </div>
                <div class="flex gap-2">
                  <button class="btn btn-whatsapp btn-sm" data-action="mock-whatsapp" data-phone="${provider.phone}">
                    ${ic('message')} ${t('whatsappHandoff')}
                  </button>
                  <button class="btn btn-outline btn-sm" data-nav="tracking">${ic('navigation')}</button>
                </div>
              </div>

              <!-- Pinned AI estimate + Live Fair-Price Meter -->
              <div class="chat-pinned-estimate">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div class="flex items-center gap-2" style="font-size:0.86rem">
                    <span class="text-gold">${ic('sparkles')}</span>
                    <strong style="color:var(--navy)">${t('pinnedRange')}:</strong>
                    <span class="mono-ltr" style="font-weight:700">${S.formatPkr(job.aiMin)} – ${S.formatPkr(job.aiMax)}</span>
                    <span class="text-soft" style="font-size:0.76rem">(${ur ? 'صرف اندازہ' : 'Estimate only'})</span>
                  </div>
                  <span class="badge" style="background:var(--surface);border:1px solid ${meterColor};color:${meterColor}">
                    ${t('fairMeterTitle')}: <strong class="mono-ltr">${S.formatPkr(currentFare)}</strong> · ${meterLabel}
                  </span>
                </div>
                <div class="fair-meter-track">
                  <div class="fair-meter-marker" style="${ur ? 'right' : 'left'}:${meter.pct}%"></div>
                </div>
                <div class="fair-meter-labels">
                  <span>${t('meterBelow')} (&lt; ${S.formatPkr(job.aiMin)})</span>
                  <span style="color:var(--success)">${t('meterFair')}</span>
                  <span>${t('meterAbove')} (&gt; ${S.formatPkr(job.aiMax)})</span>
                </div>
              </div>

              <!-- Message Feed -->
              <div class="chat-messages" id="chat-messages-scroll">
                ${messages.map((m) => {
                  if (m.type === 'text') {
                    return `
                      <div class="msg-row ${m.sender}">
                        <div class="msg-bubble">${escapeHtml(ur ? (m.textUr || m.textEn) : m.textEn)}</div>
                        <span class="text-soft mono-ltr" style="font-size:0.7rem;margin-top:3px">${m.time}</span>
                      </div>
                    `;
                  }
                  const statusBadge =
                    m.status === 'accepted' ? `<span class="badge badge-verified">${ic('checkCircle')} ${t('acceptedBubble')}</span>` :
                    m.status === 'declined' ? `<span class="badge badge-danger">${t('declinedBubble')}</span>` :
                    m.status === 'countered' ? `<span class="badge badge-navy">${t('counterBubble')}</span>` :
                    `<span class="badge badge-gold">${m.sender === 'customer' ? t('counterBubble') : t('offerBubble')}</span>`;

                  return `
                    <div class="msg-row ${m.sender}">
                      <div class="price-bubble ${m.status}">
                        <div class="flex items-center justify-between gap-2 mb-1">
                          ${statusBadge}
                          <span class="text-soft mono-ltr" style="font-size:0.72rem">${m.time}</span>
                        </div>
                        <div class="font-serif mono-ltr" style="font-size:1.65rem;color:var(--navy)">${S.formatPkr(m.amount)}</div>
                        <div class="text-muted" style="font-size:0.8rem">${escapeHtml(ur ? (m.labelUr || m.labelEn) : m.labelEn)}</div>
                        ${m.status === 'pending' && m.sender === 'provider' ? `
                          <div class="flex flex-wrap gap-2 mt-3">
                            <button class="btn btn-primary btn-sm" data-action="chat-accept-msg" data-offer="${activeOffer.id}" data-msg="${m.id}" data-amount="${m.amount}">
                              ${ic('check')} ${t('btnAccept')}
                            </button>
                            <button class="btn btn-navy btn-sm" data-action="open-counter-modal" data-offer="${activeOffer.id}">
                              ${t('btnCounter')}
                            </button>
                            <button class="btn btn-danger-outline btn-sm" data-action="chat-decline-msg" data-offer="${activeOffer.id}" data-msg="${m.id}">
                              ${t('btnDecline')}
                            </button>
                          </div>
                        ` : ''}
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>

              <!-- Composer -->
              <div class="chat-composer">
                <div class="flex flex-wrap items-center gap-2">
                  <input id="quick-counter-input" class="input mono-ltr" type="number" step="100" value="${Math.max(500, currentFare - 200)}" style="max-width:155px;min-height:40px" aria-label="Counter offer PKR" />
                  <button class="btn btn-outline btn-sm" data-action="chat-send-counter" data-offer="${activeOffer.id}">
                    ${ic('scale')} ${t('sendCounter')}
                  </button>
                </div>
                <div class="chat-input-row">
                  <input id="chat-msg-input" class="input" type="text" placeholder="${t('msgPlaceholder')}" />
                  <button class="btn btn-navy" data-action="chat-send-text" data-offer="${activeOffer.id}">
                    ${ic('send')}
                  </button>
                </div>
              </div>
            </section>
          </div>
        </div>
      `;
    },

    /* ======================================================================
       SCREEN 7: JOB TRACKING
       ====================================================================== */
    tracking() {
      const st = S.state;
      const t = (k) => S.t(k);
      const ur = st.lang === 'ur';
      const job = S.getActiveJob();
      const provider = S.getProvider(job.assignedProviderId || 'prov-tariq');
      const steps = t('timelineSteps');
      const curIdx = Math.max(0, steps.findIndex((s) => s.key === job.stage));
      const agreed = job.agreedPrice || 3400;

      return `
        <div class="container">
          <div class="page-header flex flex-wrap items-end justify-between gap-3">
            <div>
              <span class="eyebrow">${ic('navigation')} ${job.id} · ${S.getAreaLabel(job.area)}, Lahore</span>
              <h1>${t('trackTitle')}</h1>
              <p>${t('trackSub')}</p>
            </div>
            <div class="flex flex-wrap gap-2">
              ${curIdx < steps.length - 1 ? `
                <button class="btn btn-outline btn-sm" data-action="advance-stage">
                  ${ic('arrowRight')} ${t('advanceDemo')}
                </button>
              ` : ''}
              <button class="btn btn-primary btn-sm" data-nav="payment">
                ${ic('creditCard')} ${t('proceedPayment')}
              </button>
            </div>
          </div>

          <div class="tracking-grid">
            <div class="card" style="padding:1.8rem">
              <div class="flex items-center justify-between mb-4">
                <h3 style="font-size:1.35rem">${escapeHtml(S.bi(job, 'titleEn', 'titleUr'))}</h3>
                <span class="badge badge-gold">${steps[curIdx].label}</span>
              </div>
              <div class="timeline">
                ${steps.map((s, idx) => {
                  const cls = idx < curIdx ? 'completed' : idx === curIdx ? 'active' : '';
                  const times = ['19:42', '19:52', '20:04', '20:38', '21:50', '21:55'];
                  return `
                    <div class="timeline-step ${cls}">
                      <div class="timeline-dot">${idx <= curIdx ? ic('check') : idx + 1}</div>
                      <div style="padding-top:3px">
                        <div class="flex items-center justify-between gap-2">
                          <strong style="color:var(--navy);font-size:1rem">${s.label}</strong>
                          <span class="text-soft mono-ltr" style="font-size:0.78rem">${idx <= curIdx ? times[idx] : '—'}</span>
                        </div>
                        <p class="text-muted" style="font-size:0.86rem;margin-top:2px">${s.sub}</p>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>

            <div class="flex-col gap-4">
              <div class="card">
                <div class="flex items-center gap-3 mb-3">
                  <img class="avatar" src="${provider.avatar}" alt="${escapeHtml(S.bi(provider, 'nameEn', 'nameUr'))}" />
                  <div>
                    <div class="flex items-center gap-2">
                      <h4 style="font-size:1.08rem">${escapeHtml(S.bi(provider, 'nameEn', 'nameUr'))}</h4>
                      <span class="badge badge-verified">${ic('shield')} CNIC</span>
                    </div>
                    <div class="text-muted" style="font-size:0.84rem">${escapeHtml(S.bi(provider, 'titleEn', 'titleUr'))}</div>
                  </div>
                </div>
                <div class="grid-2">
                  <button class="btn btn-navy btn-sm" data-action="mock-call" data-phone="${provider.phone}">
                    ${ic('phone')} ${t('callProvider')}
                  </button>
                  <button class="btn btn-outline btn-sm" data-nav="chat">
                    ${ic('message')} ${t('btnChat')}
                  </button>
                </div>
                <button class="btn btn-whatsapp btn-sm btn-block mt-2" data-action="mock-whatsapp" data-phone="${provider.phone}">
                  ${ic('message')} WhatsApp (${provider.phone})
                </button>
              </div>

              <div class="estimate-box">
                <div class="flex items-center justify-between">
                  <span style="font-size:0.8rem;opacity:0.76">${t('agreedFareLabel')}</span>
                  <span class="badge badge-verified" style="background:rgba(69,184,131,0.22);color:#9CEAC4;border-color:rgba(69,184,131,0.4)">${t('fairRange')}</span>
                </div>
                <div class="estimate-range-num mono-ltr mt-1">${S.formatPkr(agreed)}</div>
                <div style="font-size:0.82rem;opacity:0.78;margin-top:0.5rem">
                  ${t('aiRefNote')}: <span class="mono-ltr">${S.formatPkr(job.aiMin)} – ${S.formatPkr(job.aiMax)}</span>
                </div>
              </div>

              <div class="card-muted flex items-center gap-3">
                <img src="${job.image}" alt="" style="width:68px;height:68px;border-radius:12px;object-fit:cover" />
                <div>
                  <div class="text-soft" style="font-size:0.76rem;font-weight:600;text-transform:uppercase">${ur ? 'خدمت کا پتہ' : 'Service Location'}</div>
                  <strong style="color:var(--navy)">${S.getAreaLabel(job.area)}, Lahore</strong>
                  <div class="text-muted" style="font-size:0.8rem">${ur ? 'طے شدہ رقم کام مکمل ہونے پر ادا کریں۔' : 'Pay only after inspecting the completed repair.'}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    },

    /* ======================================================================
       SCREEN 8: PROVIDER DASHBOARD
       ====================================================================== */
    'provider-dashboard'() {
      const st = S.state;
      const t = (k) => S.t(k);
      const ur = st.lang === 'ur';
      const prov = st.providers[0];
      const openJobs = st.jobs.filter((j) => j.status === 'open');
      const activeJobs = st.jobs.filter((j) => j.status === 'active');

      return `
        <div class="container">
          <div class="page-header flex flex-wrap items-center justify-between gap-3">
            <div class="flex items-center gap-3">
              <img class="avatar" src="${prov.avatar}" alt="" />
              <div>
                <div class="flex flex-wrap items-center gap-2">
                  <h1 style="font-size:1.95rem">${t('provDashTitle')}</h1>
                  <span class="badge badge-verified">${ic('shield')} ${t('cnicVerified')}</span>
                </div>
                <p style="margin-top:2px">${escapeHtml(S.bi(prov, 'nameEn', 'nameUr'))} · ${t('provDashSub')}</p>
              </div>
            </div>

            <div class="card flex items-center gap-3" style="padding:0.75rem 1.15rem">
              <span style="font-size:0.88rem;font-weight:600;color:${st.providerAvailable ? 'var(--success)' : 'var(--text-soft)'}">
                ${st.providerAvailable ? t('availableLabel') : t('offlineLabel')}
              </span>
              <button class="switch ${st.providerAvailable ? 'on' : ''}" data-action="toggle-prov-avail" role="switch" aria-checked="${st.providerAvailable}" aria-label="Toggle availability"></button>
            </div>
          </div>

          <div class="kpi-grid">
            <div class="card kpi-card">
              <div class="text-muted" style="font-size:0.82rem">${t('kpiEarnings')}</div>
              <div class="kpi-val mono-ltr">${S.formatPkr(prov.monthlyEarnings)}</div>
              <span class="badge badge-verified">+14% vs last month</span>
            </div>
            <div class="card kpi-card">
              <div class="text-muted" style="font-size:0.82rem">${t('kpiActive')}</div>
              <div class="kpi-val mono-ltr">${activeJobs.length}</div>
              <span class="text-soft" style="font-size:0.8rem">${openJobs.length} ${ur ? 'نئی درخواستیں' : 'open nearby'}</span>
            </div>
            <div class="card kpi-card">
              <div class="text-muted" style="font-size:0.82rem">${t('kpiRating')}</div>
              <div class="kpi-val mono-ltr">${prov.rating} ★</div>
              <span class="text-soft" style="font-size:0.8rem">${prov.reviewCount} reviews</span>
            </div>
            <div class="card kpi-card">
              <div class="text-muted" style="font-size:0.82rem">${t('kpiResponse')}</div>
              <div class="kpi-val mono-ltr">${prov.responseMin} min</div>
              <span class="badge badge-gold">${t('bgChecked')}</span>
            </div>
          </div>

          <div class="grid-split">
            <!-- New Requests -->
            <div class="flex-col gap-3">
              <h3 style="font-size:1.4rem">${t('newRequests')}</h3>
              ${openJobs.map((j) => `
                <article class="card flex-col gap-3">
                  <div class="flex items-start gap-3">
                    <img src="${j.image}" alt="" style="width:74px;height:74px;border-radius:12px;object-fit:cover;flex-shrink:0" />
                    <div style="flex:1">
                      <div class="flex flex-wrap items-center justify-between gap-2">
                        <strong style="color:var(--navy);font-size:1.02rem">${escapeHtml(S.bi(j, 'titleEn', 'titleUr'))}</strong>
                        <span class="badge badge-gold">${S.getAreaLabel(j.area)}</span>
                      </div>
                      <div class="text-muted mt-1" style="font-size:0.84rem">
                        ${ur ? 'صارف' : 'Customer'}: ${escapeHtml(j.customerName)} · ${ur ? 'اے آئی حوالہ' : 'AI ref'}:
                        <strong class="mono-ltr">${S.formatPkr(j.aiMin)} – ${S.formatPkr(j.aiMax)}</strong>
                      </div>
                    </div>
                  </div>
                  <div class="flex flex-wrap gap-2 items-center" style="border-top:1px solid var(--border-subtle);padding-top:0.85rem">
                    <input id="prov-offer-amt-${j.id}" class="input mono-ltr" type="number" step="100" value="${Math.round((j.aiMin + j.aiMax) / 2 / 100) * 100}" placeholder="${t('yourOfferPkr')}" style="max-width:155px;min-height:42px" />
                    <input id="prov-offer-eta-${j.id}" class="input" type="text" value="45 min" placeholder="${t('etaHours')}" style="max-width:135px;min-height:42px" />
                    <button class="btn btn-primary btn-sm" data-action="provider-send-offer" data-job="${j.id}">
                      ${ic('send')} ${t('sendOfferBtn')}
                    </button>
                  </div>
                </article>
              `).join('')}

              <h3 class="mt-3" style="font-size:1.4rem">${t('activeJobsTitle')}</h3>
              ${activeJobs.map((j) => `
                <article class="card flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <strong style="color:var(--navy)">${escapeHtml(S.bi(j, 'titleEn', 'titleUr'))}</strong>
                    <div class="text-muted" style="font-size:0.84rem">${S.getAreaLabel(j.area)} · ${t('agreedFareLabel')}: <strong class="mono-ltr">${S.formatPkr(j.agreedPrice)}</strong></div>
                  </div>
                  <div class="flex gap-2">
                    <button class="btn btn-outline btn-sm" data-nav="chat">${ic('message')} ${t('btnChat')}</button>
                    <button class="btn btn-navy btn-sm" data-nav="tracking">${ic('navigation')}</button>
                  </div>
                </article>
              `).join('')}
            </div>

            <!-- Portfolio & Verification -->
            <div class="flex-col gap-4">
              <div class="card">
                <div class="flex items-center justify-between mb-3">
                  <h4>${t('portfolioTitle')}</h4>
                  <button class="btn btn-ghost btn-sm" data-action="view-provider" data-id="${prov.id}">${t('viewProfile')} ${ic('arrowRight')}</button>
                </div>
                <div class="gallery-grid" style="grid-template-columns:repeat(2,1fr)">
                  ${prov.portfolio.slice(0, 2).map((img) => `<div class="gallery-tile"><img src="${img}" alt="Completed work photo" /></div>`).join('')}
                </div>
              </div>
              <div class="card-muted">
                <h4 class="flex items-center gap-2 mb-2">${ic('shield')} ${t('certsLabel')}</h4>
                <ul style="list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:0.5rem;font-size:0.86rem">
                  ${prov.certsEn.map((c, idx) => `<li class="flex items-center gap-2 text-success">${ic('checkCircle')} <span style="color:var(--text)">${ur ? (prov.certsUr[idx] || c) : c}</span></li>`).join('')}
                </ul>
                <div class="text-soft mono-ltr mt-3" style="font-size:0.78rem">CNIC: ${prov.cnicMasked}</div>
              </div>
            </div>
          </div>
        </div>
      `;
    },

    /* ======================================================================
       SCREEN 9: PROVIDER PROFILE
       ====================================================================== */
    'provider-profile'() {
      const st = S.state;
      const t = (k) => S.t(k);
      const ur = st.lang === 'ur';
      const p = S.getProvider(st.selectedProviderId);

      return `
        <div class="container">
          <div class="page-header flex flex-wrap items-center justify-between gap-3">
            <button class="btn btn-outline btn-sm" data-nav="offers">${ur ? '← واپس پیشکشیں' : '← Back to offers'}</button>
            <div class="chip-group">
              ${st.providers.map((other) => `
                <button class="chip ${other.id === p.id ? 'active' : ''}" data-action="view-provider" data-id="${other.id}">
                  ${escapeHtml(S.bi(other, 'nameEn', 'nameUr'))}
                </button>
              `).join('')}
            </div>
          </div>

          <div class="card mb-4" style="padding:2rem">
            <div class="flex flex-wrap items-center justify-between gap-4">
              <div class="flex flex-wrap items-center gap-4">
                <img class="avatar avatar-lg" src="${p.avatar}" alt="${escapeHtml(S.bi(p, 'nameEn', 'nameUr'))}" />
                <div>
                  <div class="flex flex-wrap items-center gap-2 mb-1">
                    <h1 style="font-size:2.1rem">${escapeHtml(S.bi(p, 'nameEn', 'nameUr'))}</h1>
                    <span class="badge ${p.verified === 'verified' ? 'badge-verified' : 'badge-warning'}">
                      ${ic('shield')} ${p.verified === 'verified' ? t('cnicVerified') : (ur ? 'زیرِ تصدیق' : 'Pending')}
                    </span>
                    <span class="badge badge-gold">${t('bgChecked')}</span>
                  </div>
                  <p class="text-muted" style="font-size:1rem">${escapeHtml(S.bi(p, 'titleEn', 'titleUr'))}</p>
                  <div class="flex flex-wrap items-center gap-4 mt-2" style="font-size:0.9rem">
                    <span class="flex items-center gap-1"><strong>${p.rating}</strong> ${renderStars(p.rating)} (${p.reviewCount})</span>
                    <span class="text-muted">${ic('award')} <strong>${p.yearsExp}+ yrs</strong> ${t('experience')}</span>
                    <span class="text-muted">${ic('checkCircle')} <strong>${p.completedJobs}</strong> ${t('completedJobs')}</span>
                  </div>
                </div>
              </div>
              <div class="flex flex-col gap-2">
                <button class="btn btn-primary btn-lg" data-nav="post-job">${ic('send')} ${t('hireBtn')}</button>
                <button class="btn btn-whatsapp btn-sm" data-action="mock-whatsapp" data-phone="${p.phone}">
                  ${ic('message')} WhatsApp · ${p.phone}
                </button>
              </div>
            </div>
            <p class="mt-4" style="max-width:780px;color:var(--text-muted);font-size:0.98rem">${escapeHtml(S.bi(p, 'bioEn', 'bioUr'))}</p>
          </div>

          <div class="grid-split">
            <div class="flex-col gap-4">
              <div class="card">
                <h3 class="mb-3">${t('workPhotos')}</h3>
                <div class="gallery-grid">
                  ${p.portfolio.map((img) => `<div class="gallery-tile"><img src="${img}" alt="Portfolio photo" /></div>`).join('')}
                </div>
              </div>

              <div class="card">
                <h3 class="mb-3">${t('custReviews')}</h3>
                <div class="flex-col gap-3">
                  ${p.reviews.map((r) => `
                    <div class="card-muted">
                      <div class="flex items-center justify-between mb-1">
                        <strong style="color:var(--navy)">${escapeHtml(S.bi(r, 'authorEn', 'authorUr'))}</strong>
                        ${renderStars(r.rating)}
                      </div>
                      <p class="text-muted" style="font-size:0.92rem">${escapeHtml(S.bi(r, 'textEn', 'textUr'))}</p>
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>

            <div class="flex-col gap-4">
              <div class="card">
                <h4 class="mb-2">${t('skillsLabel')}</h4>
                <div class="chip-group">
                  ${(ur ? p.skillsUr : p.skillsEn).map((sk) => `<span class="badge badge-navy">${sk}</span>`).join('')}
                </div>
              </div>
              <div class="card">
                <h4 class="mb-2">${t('areasServed')}</h4>
                <div class="chip-group">
                  ${p.areasServed.map((aid) => `<span class="badge badge-gold">${ic('mapPin')} ${S.getAreaLabel(aid)}</span>`).join('')}
                </div>
              </div>
              <div class="card">
                <h4 class="mb-2">${t('certsLabel')}</h4>
                <ul style="list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:0.6rem;font-size:0.88rem">
                  ${(ur ? p.certsUr : p.certsEn).map((c) => `<li class="flex items-center gap-2"><span class="text-success">${ic('checkCircle')}</span> ${c}</li>`).join('')}
                </ul>
              </div>
            </div>
          </div>
        </div>
      `;
    },

    /* ======================================================================
       SCREEN 10: PAYMENT & REVIEW
       ====================================================================== */
    payment() {
      const st = S.state;
      const t = (k) => S.t(k);
      const ur = st.lang === 'ur';
      const job = S.getActiveJob();
      const provider = S.getProvider(job.assignedProviderId || 'prov-tariq');
      const agreed = job.agreedPrice || 3400;
      const pd = st.paymentDraft;

      return `
        <div class="container-narrow">
          <div class="page-header">
            <span class="eyebrow">${ic('creditCard')} ${job.id} · ${escapeHtml(S.bi(provider, 'nameEn', 'nameUr'))}</span>
            <h1>${t('payTitle')}</h1>
            <p>${t('paySub')}</p>
          </div>

          ${pd.submitted ? `
            <div class="card mb-4" style="border-color:var(--success);background:var(--success-bg);text-align:center;padding:2.2rem">
              <div style="font-size:2.6rem;color:var(--success);margin-bottom:0.5rem">${ic('checkCircle')}</div>
              <h2 style="font-size:1.7rem">${t('paidSuccess')}</h2>
              <p class="text-muted mt-2">${S.formatPkr(agreed)} · ${t('payMethods').find((m) => m.id === pd.method)?.label}</p>
              <div class="flex flex-wrap justify-center gap-3 mt-4">
                <button class="btn btn-whatsapp btn-sm" data-action="mock-whatsapp" data-phone="${provider.phone}">
                  ${ic('message')} ${t('sendWaReceipt')}
                </button>
                <button class="btn btn-outline btn-sm" data-nav="landing">${t('navHome')}</button>
              </div>
            </div>
          ` : ''}

          <div class="grid-split">
            <div class="flex-col gap-4">
              <div class="card">
                <h3 style="font-size:1.35rem;margin-bottom:0.95rem">${t('payMethodTitle')}</h3>
                <div class="payment-grid">
                  ${t('payMethods').map((m) => `
                    <button class="pay-method-card ${pd.method === m.id ? 'active' : ''}" data-action="set-pay-method" data-method="${m.id}">
                      <span class="text-gold" style="font-size:1.25rem">${ic(m.id === 'cash' ? 'wallet' : 'creditCard')}</span>
                      <div>
                        <strong style="display:block;font-size:0.92rem;color:var(--navy)">${m.label}</strong>
                        <span class="text-muted" style="font-size:0.76rem">${m.desc}</span>
                      </div>
                    </button>
                  `).join('')}
                </div>
                ${pd.method === 'jazzcash' || pd.method === 'easypaisa' ? `
                  <div class="card-muted mt-3 mono-ltr" style="font-size:0.84rem">
                    <strong>${pd.method === 'jazzcash' ? 'JazzCash' : 'Easypaisa'} Wallet:</strong> 0300-4128890 (FixWala Escrow / Tariq Mahmood)
                  </div>
                ` : pd.method === 'bank' ? `
                  <div class="card-muted mt-3 mono-ltr" style="font-size:0.84rem">
                    <strong>IBAN:</strong> PK42 MEZN 0002 1801 0492 8810 · Meezan Bank Lahore
                  </div>
                ` : ''}
              </div>

              <div class="card">
                <h3 style="font-size:1.35rem;margin-bottom:0.65rem">${t('rateTitle')}</h3>
                <div class="star-picker mb-3">
                  ${[1, 2, 3, 4, 5].map((n) => `
                    <button class="star-pick-btn ${n <= pd.rating ? 'active' : ''}" data-action="set-rating" data-rating="${n}" aria-label="${n} star">★</button>
                  `).join('')}
                </div>
                <textarea id="review-text" class="textarea" placeholder="${t('reviewPlaceholder')}">${escapeHtml(pd.reviewText)}</textarea>
                <button class="btn btn-primary btn-lg btn-block mt-3" data-action="submit-payment-review">
                  ${ic('checkCircle')} ${t('submitPayReview')}
                </button>
              </div>
            </div>

            <!-- Receipt -->
            <div class="card" style="padding:1.65rem">
              <div class="flex items-center justify-between mb-2">
                <h4 style="color:var(--navy)">${t('receiptTitle')}</h4>
                <span class="badge badge-gold mono-ltr">${job.id}</span>
              </div>
              <div class="gold-divider"></div>
              <div class="flex-col gap-3" style="font-size:0.9rem">
                <div class="flex justify-between gap-2">
                  <span class="text-muted">${t('laborAgreed')}</span>
                  <strong class="mono-ltr">${S.formatPkr(agreed)}</strong>
                </div>
                <div class="flex justify-between gap-2">
                  <span class="text-muted">${t('platformFee')}</span>
                  <strong class="text-success mono-ltr">Rs. 0</strong>
                </div>
                <div class="flex justify-between gap-2" style="padding-top:0.85rem;border-top:1px dashed var(--border)">
                  <strong style="color:var(--navy);font-size:1.05rem">${t('totalDue')}</strong>
                  <strong class="font-serif mono-ltr" style="color:var(--navy);font-size:1.5rem">${S.formatPkr(agreed)}</strong>
                </div>
                <div class="card-muted" style="font-size:0.8rem">
                  ${t('aiRefNote')}: <span class="mono-ltr">${S.formatPkr(job.aiMin)} – ${S.formatPkr(job.aiMax)}</span>
                </div>
                <button class="btn btn-whatsapp btn-sm btn-block" data-action="mock-whatsapp" data-phone="${provider.phone}">
                  ${ic('message')} ${t('sendWaReceipt')}
                </button>
              </div>
            </div>
          </div>
        </div>
      `;
    },

    /* ======================================================================
       SCREEN 11: ADMIN PANEL (Verify, Jobs, AI Log, Lahore Price Table, Disputes)
       ====================================================================== */
    admin() {
      const st = S.state;
      const t = (k) => S.t(k);
      const ur = st.lang === 'ur';
      const tab = st.adminTab || 'jobs';
      const pendingProv = st.providers.filter((p) => p.verified === 'pending').length;
      const flaggedAi = st.aiLogs.filter((l) => l.flagged).length;
      const openDisputes = st.disputes.filter((d) => d.status === 'open').length;

      return `
        <div class="container">
          <div class="page-header flex flex-wrap items-end justify-between gap-3">
            <div>
              <span class="eyebrow">${ic('shield')} Lahore Operations</span>
              <h1>${t('adminTitle')}</h1>
              <p>${t('adminSub')}</p>
            </div>
            <button class="btn btn-outline btn-sm" data-action="reset-demo">${ur ? 'ڈیمو ڈیٹا ری سیٹ' : 'Reset demo data'}</button>
          </div>

          <div class="kpi-grid">
            <div class="card kpi-card">
              <div class="text-muted" style="font-size:0.82rem">${ur ? 'کل لاہور کام' : 'Total Lahore jobs'}</div>
              <div class="kpi-val mono-ltr">${st.jobs.length}</div>
            </div>
            <div class="card kpi-card">
              <div class="text-muted" style="font-size:0.82rem">${ur ? 'زیرِ تصدیق کاریگر' : 'Pending verification'}</div>
              <div class="kpi-val mono-ltr" style="color:var(--warning)">${pendingProv}</div>
            </div>
            <div class="card kpi-card">
              <div class="text-muted" style="font-size:0.82rem">${ur ? 'نشان زد اے آئی رپورٹس' : 'Flagged AI logs'}</div>
              <div class="kpi-val mono-ltr" style="color:var(--danger)">${flaggedAi}</div>
            </div>
            <div class="card kpi-card">
              <div class="text-muted" style="font-size:0.82rem">${ur ? 'کھلے تنازعات' : 'Open disputes'}</div>
              <div class="kpi-val mono-ltr">${openDisputes}</div>
            </div>
          </div>

          <div class="tabs">
            ${[
              { id: 'jobs', label: t('tabJobs') },
              { id: 'verify', label: `${t('tabVerify')} (${pendingProv})` },
              { id: 'ai-logs', label: `${t('tabAiLogs')} (${st.aiLogs.length})` },
              { id: 'pricing', label: t('tabPricing') },
            ].map((tb) => `
              <button class="tab-btn ${tab === tb.id ? 'active' : ''}" data-action="admin-tab" data-tab="${tb.id}">${tb.label}</button>
            `).join('')}
          </div>

          ${tab === 'jobs' ? `
            <div class="table-wrap">
              <table class="fw-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Job</th>
                    <th>Area</th>
                    <th>AI Estimate</th>
                    <th>Agreed Fare</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  ${st.jobs.map((j) => `
                    <tr>
                      <td class="mono-ltr"><strong>${j.id}</strong></td>
                      <td>${escapeHtml(S.bi(j, 'titleEn', 'titleUr'))}</td>
                      <td>${S.getAreaLabel(j.area)}</td>
                      <td class="mono-ltr">${S.formatPkr(j.aiMin)} – ${S.formatPkr(j.aiMax)}</td>
                      <td class="mono-ltr"><strong>${j.agreedPrice ? S.formatPkr(j.agreedPrice) : '—'}</strong></td>
                      <td><span class="badge ${j.status === 'completed' ? 'badge-verified' : j.status === 'active' ? 'badge-gold' : 'badge-navy'}">${j.stage}</span></td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          ` : ''}

          ${tab === 'verify' ? `
            <div class="grid-2">
              ${st.providers.map((p) => `
                <div class="card flex-col gap-3">
                  <div class="flex items-center justify-between gap-3">
                    <div class="flex items-center gap-3">
                      <img class="avatar avatar-sm" src="${p.avatar}" alt="" />
                      <div>
                        <strong style="color:var(--navy)">${escapeHtml(S.bi(p, 'nameEn', 'nameUr'))}</strong>
                        <div class="text-muted mono-ltr" style="font-size:0.78rem">CNIC: ${p.cnicMasked}</div>
                      </div>
                    </div>
                    <span class="badge ${p.verified === 'verified' ? 'badge-verified' : p.verified === 'suspended' ? 'badge-danger' : 'badge-warning'}">${p.verified}</span>
                  </div>
                  <div class="text-muted" style="font-size:0.84rem">${escapeHtml(S.bi(p, 'titleEn', 'titleUr'))} · ${S.getAreaLabel(p.area)}</div>
                  <div class="flex gap-2">
                    <button class="btn btn-success btn-sm" data-action="admin-verify" data-id="${p.id}" data-status="verified">${t('approveBtn')}</button>
                    <button class="btn btn-danger-outline btn-sm" data-action="admin-verify" data-id="${p.id}" data-status="suspended">${t('suspendBtn')}</button>
                  </div>
                </div>
              `).join('')}
            </div>
          ` : ''}

          ${tab === 'ai-logs' ? `
            <div class="flex-col gap-3">
              ${st.aiLogs.map((log) => `
                <div class="card flex-col gap-2" style="border-color:${log.flagged ? 'var(--danger-border)' : 'var(--border)'}">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <div class="flex flex-wrap items-center gap-2">
                      <strong class="mono-ltr" style="color:var(--navy)">${log.id}</strong>
                      <span class="badge ${log.severity === 'high' ? 'badge-danger' : log.severity === 'medium' ? 'badge-warning' : 'badge-verified'}">${log.severity}</span>
                      <span class="badge badge-navy mono-ltr">conf: ${Number(log.confidence).toFixed(2)}</span>
                      ${log.flagged ? `<span class="badge badge-danger">${ic('flag')} ${t('flaggedLabel')}</span>` : ''}
                    </div>
                    <span class="text-soft mono-ltr" style="font-size:0.78rem">${log.createdAt}</span>
                  </div>
                  <div style="font-size:0.9rem"><strong>${escapeHtml(log.jobTitle)}</strong> · ${S.getAreaLabel(log.area || 'gulberg')}</div>
                  <div class="text-muted mono-ltr" style="font-size:0.84rem">
                    Estimate: ${S.formatPkr(log.cost_min_pkr)} – ${S.formatPkr(log.cost_max_pkr)} · ${log.est_hours} hrs · pro_only: ${log.needs_professional}
                  </div>
                  ${log.safety_warning ? `<div style="font-size:0.82rem;color:var(--danger)">${ic('alertTriangle')} ${escapeHtml(log.safety_warning)}</div>` : ''}
                  ${log.note ? `<div class="text-soft" style="font-size:0.8rem">Note: ${escapeHtml(log.note)}</div>` : ''}
                  <div class="flex flex-wrap gap-2 mt-1">
                    <button class="btn ${log.flagged ? 'btn-outline' : 'btn-danger-outline'} btn-sm" data-action="admin-flag-ai" data-id="${log.id}">
                      ${ic('flag')} ${log.flagged ? t('markReviewed') : t('flagUnsafe')}
                    </button>
                    <button class="btn btn-ghost btn-sm" data-action="inspect-ai-json" data-id="${log.id}">
                      ${ic('code')} JSON
                    </button>
                  </div>
                </div>
              `).join('')}
            </div>
          ` : ''}

          ${tab === 'pricing' ? `
            <div class="flex-col gap-4">
              <div class="card">
                <h3 style="font-size:1.35rem;margin-bottom:0.4rem">${ur ? 'لاہور پرائس ٹیبل (لائیو)' : 'Lahore Price Table (Live AI Source)'}</h3>
                <p class="text-muted mb-3" style="font-size:0.88rem">
                  ${ur ? 'یہاں کی گئی تبدیلی فوری طور پر اے آئی مشیر کے اندازوں میں ظاہر ہوگی۔' : 'Editing any PKR range below immediately updates estimates returned by Screen 4 (AI Advisor Scan).'}
                </p>
                <div class="table-wrap">
                  <table class="fw-table">
                    <thead>
                      <tr>
                        <th>Service</th>
                        <th>Min (PKR)</th>
                        <th>Max (PKR)</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${st.priceTable.map((row) => `
                        <tr>
                          <td>
                            <strong>${escapeHtml(S.bi(row, 'serviceEn', 'serviceUr'))}</strong>
                            <div class="text-soft" style="font-size:0.75rem">${row.category} · updated ${row.updatedAt}</div>
                          </td>
                          <td><input id="pt-min-${row.id}" class="input mono-ltr" type="number" step="100" value="${row.minPkr}" style="max-width:125px;min-height:38px" /></td>
                          <td><input id="pt-max-${row.id}" class="input mono-ltr" type="number" step="100" value="${row.maxPkr}" style="max-width:125px;min-height:38px" /></td>
                          <td><button class="btn btn-primary btn-sm" data-action="save-price-row" data-id="${row.id}">${t('savePriceBtn')}</button></td>
                        </tr>
                      `).join('')}
                    </tbody>
                  </table>
                </div>
              </div>

              <div class="card">
                <h3 style="font-size:1.35rem;margin-bottom:0.9rem">${t('disputesTitle')}</h3>
                <div class="flex-col gap-3">
                  ${st.disputes.map((dsp) => `
                    <div class="card-muted flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <div class="flex items-center gap-2">
                          <strong class="mono-ltr">${dsp.id} (${dsp.jobId})</strong>
                          <span class="badge ${dsp.status === 'resolved' ? 'badge-verified' : 'badge-warning'}">${dsp.status}</span>
                        </div>
                        <div class="text-muted mt-1" style="font-size:0.86rem">${escapeHtml(dsp.customer)} ↔ ${escapeHtml(dsp.provider)}</div>
                        <p class="mt-1" style="font-size:0.88rem">${escapeHtml(S.bi(dsp, 'issueEn', 'issueUr'))}</p>
                      </div>
                      ${dsp.status === 'open' ? `
                        <button class="btn btn-success btn-sm" data-action="resolve-dispute" data-id="${dsp.id}">${t('resolveBtn')}</button>
                      ` : ''}
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>
          ` : ''}
        </div>
      `;
    },
  };
})();
