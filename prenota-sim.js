document.addEventListener('DOMContentLoaded', function() {
  var searchBox = document.querySelector('.vstrb-search');
  if (!searchBox) return;

  var rooms = [
    {
      id: 1059,
      title: 'Camera Etna',
      rate: 90,
      img: './wp-content/uploads/2025/03/9-768x576.jpg',
      desc: 'Letto King size, bagno privato in camera, balcone personale e self check-in.',
      sub: 'Letto King size \u2022 Bagno privato \u2022 Balcone personale'
    },
    {
      id: 1061,
      title: 'Camera Il Molo di Levante',
      rate: 100,
      img: './wp-content/uploads/2025/03/foto-principale-1-768x576.jpg',
      desc: 'Vista verso il porto, letto King size, bagno privato, balcone e colazione inclusa.',
      sub: 'Vista porto \u2022 Letto King size \u2022 Colazione inclusa'
    },
    {
      id: 1060,
      title: 'Camera Scirocco',
      rate: 110,
      img: './wp-content/uploads/2025/03/13-800x600.jpg',
      desc: 'Suite vista mare con finiture siciliane, letto King size e balcone privato.',
      sub: 'Suite vista mare \u2022 Letto King size \u2022 Balcone privato'
    }
  ];

  var extraServices = [
    { id: 'transfer', label: 'Transfer Aeroporto Catania Fontanarossa', price: 40 },
    { id: 'rose', label: 'Rosa in camera', price: 10 },
    { id: 'flowers', label: 'Mazzo di fiori in camera', price: 30 },
    { id: 'champagne', label: 'Bottiglia di champagne in camera', price: 50 }
  ];

  var resultsWrap = searchBox.querySelector('.vstrb-search-results') || document.createElement('div');
  if (!resultsWrap.parentNode) {
    resultsWrap.className = 'vstrb-search-results';
    searchBox.appendChild(resultsWrap);
  }

  function calcNights(f, t) {
    var d1 = new Date(f), d2 = new Date(t);
    var diff = Math.round((d2 - d1) / 86400000);
    return isNaN(diff) || diff < 1 ? 2 : diff;
  }

  function buildCalendarHtml(rate, fromDate, toDate) {
    // Dicembre 2026: 1 Dicembre = Martedi (1 cella vuota prima di Lun)
    var selDays = [];
    var d1 = new Date(fromDate + 'T00:00:00');
    var d2 = new Date(toDate + 'T00:00:00');
    if (!isNaN(d1) && !isNaN(d2)) {
      for (var d = new Date(d1); d < d2; d.setDate(d.getDate() + 1)) {
        if (d.getFullYear() === 2026 && d.getMonth() === 11) {
          selDays.push(d.getDate());
        }
      }
    }
    if (!selDays.length) selDays = [10, 11];

    var cells = '<div></div>';
    for (var day = 1; day <= 31; day++) {
      var cls = 'attom-avail-day';
      if (day === 1) {
        cls += ' is-past';
      } else if (selDays.indexOf(day) !== -1) {
        cls += ' is-selected';
      }
      cells += '<div class="' + cls + '">' + day + '<small>' + rate + '\u20ac</small></div>';
    }

    return '<div class="attom-avail-cal">' +
      '<div class="attom-avail-head">' +
        '<button type="button" class="attom-avail-nav" aria-label="Mese precedente">\u2039</button>' +
        '<span class="attom-avail-title">Dicembre 2026</span>' +
        '<button type="button" class="attom-avail-nav" aria-label="Mese successivo">\u203a</button>' +
      '</div>' +
      '<div class="attom-avail-grid">' +
        '<div class="attom-avail-dow">Lun</div><div class="attom-avail-dow">Mar</div><div class="attom-avail-dow">Mer</div>' +
        '<div class="attom-avail-dow">Gio</div><div class="attom-avail-dow">Ven</div><div class="attom-avail-dow">Sab</div><div class="attom-avail-dow">Dom</div>' +
        cells +
      '</div>' +
      '<div class="attom-avail-legend">' +
        '<span><i style="background:#FBF8F0;border:1px solid #D5DBE3;"></i>Disponibile</span>' +
        '<span><i style="background:#CFAA51;"></i>Selezionato</span>' +
        '<span><i style="background:#FEE2E2;"></i>Occupato</span>' +
      '</div>' +
    '</div>';
  }

  function renderResults(fromDate, toDate, guests) {
    var nights = calcNights(fromDate, toDate);
    var fb = document.getElementById('attom-direct-rooms-fallback');
    if (fb) fb.style.display = 'none';

    if (nights < 2 || guests > 2) {
      resultsWrap.innerHTML = '<div class="vstrb-search-empty">Nessuna camera disponibile per le date selezionate (ricorda: soggiorno minimo 2 notti, massimo 2 ospiti adulti).</div>';
      return;
    }

    var html = '';
    rooms.forEach(function(r, idx) {
      var tax = guests * nights * 2;
      var total = (r.rate * nights) + tax;
      html += '<article class="vstrb-search-card" data-attom-enhanced="1">' +
        '<div class="vstrb-search-card-media"><img class="vstrb-search-card-image" src="' + r.img + '" alt="' + r.title + '"></div>' +
        '<div class="vstrb-search-card-body">' +
          '<h3 class="vstrb-search-card-title"><a href="#">' + r.title + '</a></h3>' +
          '<p class="vstrb-search-card-excerpt">' + r.desc + '</p>' +
          '<div class="attom-card-nightly-row"><p class="vstrb-search-card-meta">' + nights + ' notti</p><span class="attom-nightly-pill">' + r.rate + '\u20ac / notte</span></div>' +
          '<div class="vstrb-search-card-footer"><div class="vstrb-search-card-price"><small>Totale per il soggiorno</small><strong>' + total + ' EUR</strong></div>' +
          '<button type="button" class="vstrb-btn vstrb-btn-primary vstrb-search-select" data-idx="' + idx + '">Seleziona</button></div>' +
        '</div></article>';
    });
    resultsWrap.innerHTML = html;

    resultsWrap.querySelectorAll('.vstrb-search-select').forEach(function(btn) {
      btn.addEventListener('click', function() {
        var r = rooms[parseInt(btn.getAttribute('data-idx'), 10)];
        renderCheckout(r, fromDate, toDate, nights, guests);
      });
    });
  }

  function renderCheckout(r, fromDate, toDate, nights, guests) {
    var tax = guests * nights * 2;
    var roomBase = r.rate * nights;
    var initialTotal = roomBase + tax;

    var searchForm = searchBox.querySelector('.vstrb-search-form, form');
    if (searchForm) searchForm.style.display = 'none';
    resultsWrap.style.display = 'none';

    var co = document.getElementById('attom-static-checkout') || document.createElement('div');
    co.id = 'attom-static-checkout';
    co.className = 'vstrb-search-booking';

    var svcHtml = '<div class="vstrb-svc"><label style="display:flex;gap:10px;align-items:center">' +
      '<input type="checkbox" class="vstrb-svc-check" checked disabled>' +
      '<span>Tassa di soggiorno (Comune di Catania) <small>(per persona/notte, 2.00 EUR)</small></span>' +
      '</label></div>';
    extraServices.forEach(function(s) {
      svcHtml += '<div class="vstrb-svc"><label style="display:flex;gap:10px;align-items:center">' +
        '<input type="checkbox" class="vstrb-svc-check sim-ext" data-label="' + s.label + '" data-p="' + s.price + '">' +
        '<span>' + s.label + ' <small>(per soggiorno, ' + s.price.toFixed(2) + ' EUR)</small></span>' +
        '</label></div>';
    });

    co.innerHTML =
      '<button type="button" id="sim-back-rooms" class="vstrb-btn vstrb-search-back">Torna ai risultati</button>' +
      '<p class="vstrb-search-summary"><strong>' + r.title + '</strong> \u00b7 ' + fromDate + ' \u2192 ' + toDate + ' \u00b7 ' + nights + ' notti</p>' +
      '<div class="vstrb vstrb-booking vstrb-booking-layout-stacked vstrb-design-modern vstrb-booking-from-search" data-attom-checkout-ready="1">' +
        '<div style="text-align: right; font-size: 12px; color: #999999FF; margin-top: 20px; opacity: 0.8;">' +
          '<a href="https://vachr.cz/short-term-rental-booking-plugin-wordpress/?utm_source=website&amp;utm_medium=referral&amp;utm_campaign=booking_form" target="_blank" rel="noopener">Vachr Short-Term Rental Reservations</a>' +
        '</div>' +
        '<div class="attom-checkout-grid">' +
          '<div class="attom-checkout-main">' +
            '<div class="vstrb-form-section vstrb-section-calendar">' +
              '<h3 class="attom-checkout-sec-title">Calendario Disponibilit\u00e0</h3>' +
              buildCalendarHtml(r.rate, fromDate, toDate) +
            '</div>' +
            '<div class="attom-checkout-card attom-checkout-card-stack attom-extras-compact">' +
              '<h3 class="attom-checkout-sec-title">Ospiti &amp; Servizi Extra</h3>' +
              '<div class="vstrb-form-section vstrb-section-guests">' +
                '<div class="vstrb-row">' +
                  '<input id="sim-guests" type="number" class="vstrb-guests" min="1" max="2" value="' + guests + '">' +
                '</div>' +
                '<small class="attom-guests-hint">Inserisci il numero di ospiti</small>' +
              '</div>' +
              '<div class="vstrb-form-section vstrb-section-services">' +
                '<div class="vstrb-services vstrb-services-box">' + svcHtml + '</div>' +
              '</div>' +
            '</div>' +
            '<div class="vstrb-form-section vstrb-section-contact">' +
              '<h3 class="attom-checkout-sec-title">Dati dell\'Ospite</h3>' +
              '<div class="vstrb-row vstrb-row-half vstrb-contact-field-name">' +
                '<div class="vstrb-field vstrb-contact-field-first-name">' +
                  '<label for="sim-first-name">Nome *</label>' +
                  '<input id="sim-first-name" type="text" class="vstrb-name" name="first_name" autocomplete="given-name" required>' +
                '</div>' +
                '<div class="vstrb-field vstrb-contact-field-last-name">' +
                  '<label for="sim-last-name">Cognome *</label>' +
                  '<input id="sim-last-name" type="text" class="vstrb-lastname" name="last_name" autocomplete="family-name" required>' +
                '</div>' +
              '</div>' +
              '<div class="vstrb-row vstrb-contact-field-gender">' +
                '<label for="sim-gender">Sesso</label>' +
                '<select id="sim-gender" class="vstrb-gender">' +
                  '<option value="male">Uomo</option>' +
                  '<option value="female">Donna</option>' +
                  '<option value="other">Altro</option>' +
                '</select>' +
              '</div>' +
              '<div class="vstrb-row vstrb-country-field vstrb-contact-field-country">' +
                '<label for="sim-country">Paese</label>' +
                '<select id="sim-country" class="vstrb-country" name="country">' +
                  '<option value="IT" selected>Italia (IT)</option>' +
                  '<option value="FR">Francia (FR)</option>' +
                  '<option value="DE">Germania (DE)</option>' +
                  '<option value="GB">Regno Unito (GB)</option>' +
                  '<option value="US">Stati Uniti (US)</option>' +
                '</select>' +
              '</div>' +
              '<div class="vstrb-row vstrb-contact-field-email">' +
                '<label for="sim-email">E-mail *</label>' +
                '<input id="sim-email" type="email" class="vstrb-email" name="email" autocomplete="email" required>' +
              '</div>' +
              '<div class="vstrb-row vstrb-contact-field-phone">' +
                '<label for="sim-phone">Telefono *</label>' +
                '<div class="vstrb-phone-wrapper" style="display: flex; gap: 5px;">' +
                  '<select id="sim-phone-prefix" class="vstrb-phone-prefix" style="flex: 0 0 185px;">' +
                    '<option value="+39" selected>+39 (Italia, Citt\u00e0 del Vaticano)</option>' +
                    '<option value="+33">+33 (Francia)</option>' +
                    '<option value="+49">+49 (Germania)</option>' +
                    '<option value="+44">+44 (Regno Unito)</option>' +
                  '</select>' +
                  '<input id="sim-phone" type="text" class="vstrb-phone" name="phone" autocomplete="tel-national" required style="flex: 1;">' +
                '</div>' +
              '</div>' +
              '<div class="vstrb-custom-fields vstrb-row-v vstrb-contact-field-custom-fields">' +
                '<div class="vstrb-row vstrb-custom-field-row" style="margin-bottom:10px">' +
                  '<label>Data di nascita (GG/MM/AAAA) *</label>' +
                  '<input type="text" class="vstrb-custom-input" data-key="guest_dob" style="width:100%" required>' +
                '</div>' +
                '<div class="vstrb-row vstrb-custom-field-row" style="margin-bottom:10px">' +
                  '<label>Cellulare (numero con WhatsApp) *</label>' +
                  '<input type="text" class="vstrb-custom-input" data-key="guest_whatsapp_phone" style="width:100%" required>' +
                '</div>' +
                '<div class="vstrb-row vstrb-custom-field-row vstrb-consent-row" style="margin-bottom:10px">' +
                  '<label class="vstrb-consent-option">' +
                    '<input type="checkbox" class="vstrb-custom-input vstrb-consent-input" data-key="adults_18_confirmation" data-required="1" required>' +
                    '<span>Confermo che tutti gli ospiti sono maggiorenni (18+), senza bambini e senza animali *</span>' +
                  '</label>' +
                '</div>' +
                '<div class="vstrb-row vstrb-custom-field-row vstrb-consent-row" style="margin-bottom:10px">' +
                  '<label class="vstrb-consent-option">' +
                    '<input type="checkbox" class="vstrb-custom-input vstrb-consent-input" data-key="gdpr_privacy_consent" data-required="1" required>' +
                    '<span>Autorizzo il trattamento dei dati personali ai sensi del GDPR (i documenti d\'identit\u00e0 saranno richiesti dopo la conferma via Check-in Online) *</span>' +
                  '</label>' +
                '</div>' +
                '<div class="vstrb-row vstrb-custom-field-row vstrb-consent-row" style="margin-bottom:10px">' +
                  '<label class="vstrb-consent-option">' +
                    '<input type="checkbox" class="vstrb-custom-input vstrb-consent-input" data-key="cancellation_policy_consent" data-required="1" required>' +
                    '<span>Ho letto e accetto i Termini di Cancellazione e Rimborso *</span>' +
                  '</label>' +
                '</div>' +
              '</div>' +
              '<div class="vstrb-row vstrb-contact-field-note">' +
                '<label for="sim-note">Nota</label>' +
                '<textarea id="sim-note" class="vstrb-note"></textarea>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<aside class="attom-checkout-sidebar">' +
            '<div class="attom-checkout-room-card">' +
              '<img src="' + r.img + '" alt="' + r.title + '">' +
              '<div class="attom-checkout-room-meta">' +
                '<div class="attom-checkout-room-badge">Prenotazione Diretta Garantita</div>' +
                '<h3 class="attom-checkout-room-title">' + r.title + '</h3>' +
                '<p class="attom-checkout-room-sub">' + r.sub + '</p>' +
              '</div>' +
            '</div>' +
            '<div class="vstrb-form-section vstrb-section-pricing">' +
              '<h3 class="attom-checkout-sec-title">Riepilogo Prezzo &amp; Extra</h3>' +
              '<div class="vstrb-row vstrb-quote">' +
                '<span class="vstrb-total-label">Prezzo totale con i servizi selezionati:</span>' +
                '<span class="vstrb-total" id="sim-total-top">' + initialTotal.toFixed(2) + '</span>' +
                '<span class="vstrb-currency">EUR</span>' +
              '</div>' +
              '<div class="vstrb-price-breakdown is-visible" aria-live="polite">' +
                '<div class="vstrb-price-line"><span>Notti</span><span class="vstrb-price-nights">' + nights + ' notti</span></div>' +
                '<div class="vstrb-price-line"><span>Alloggio</span><span class="vstrb-price-base">' + roomBase.toFixed(2) + ' EUR</span></div>' +
                '<div class="vstrb-price-line vstrb-price-services-row"><span>Servizi</span><span class="vstrb-price-services" id="sim-svc-sum">' + tax.toFixed(2) + ' EUR</span></div>' +
                '<div class="vstrb-price-service-lines" id="sim-svc-lines">' +
                  '<div class="vstrb-price-line vstrb-price-service-line">' +
                    '<span>Tassa di soggiorno (Comune di Catania) <small class="vstrb-price-service-calc">(' + (guests * nights) + ' x 2.00 EUR)</small></span>' +
                    '<span style="white-space:nowrap;">' + tax.toFixed(2) + ' EUR</span>' +
                  '</div>' +
                '</div>' +
                '<div class="vstrb-price-line vstrb-price-final-line"><span>Totale finale</span><span class="vstrb-price-final" id="sim-grand">' + initialTotal.toFixed(2) + ' EUR</span></div>' +
              '</div>' +
            '</div>' +
            '<div class="attom-checkout-paybox">' +
              '<h3 class="attom-checkout-sec-title">Metodo di Pagamento</h3>' +
              '<div class="vstrb-form-section vstrb-section-payment">' +
                '<div class="vstrb-row vstrb-row-v">' +
                  '<label class="vstrb-label-block">Metodo di pagamento</label>' +
                  '<div class="vstrb-payment-methods">' +
                    '<label class="vstrb-payment-option"><input type="radio" class="vstrb-payment-method" name="simpay" checked><span>Carta di pagamento (Stripe)</span></label>' +
                    '<label class="vstrb-payment-option"><input type="radio" class="vstrb-payment-method" name="simpay"><span>Bonifico bancario</span></label>' +
                    '<div class="attom-vachr-pay-badges">' +
                      '<strong>Pagamenti sicuri &amp; Regole soggiorno</strong>' +
                      '<div class="attom-vachr-badge-row">' +
                        '<span>Carta di Credito (Stripe)</span>' +
                        '<span>PayPal (via Stripe)</span>' +
                        '<span>Apple Pay / Google Pay</span>' +
                        '<span>Bonifico Bancario</span>' +
                      '</div>' +
                      '<div style="margin-top:8px;font-size:12px;color:#494949;">Soggiorno minimo 2 notti \u2022 Solo ospiti 18+ \u2022 No animali \u2022 Documenti richiesti post-conferma via Check-in Online.</div>' +
                    '</div>' +
                  '</div>' +
                '</div>' +
                '<div class="vstrb-billing-box vstrb-booking-billing-box">' +
                  '<label class="vstrb-label-block"><input type="checkbox" class="vstrb-book-billing-enabled" id="sim-billing-toggle"> Aggiungi dati di fatturazione</label>' +
                  '<div id="sim-billing-fields" style="display:none;margin-top:10px;">' +
                    '<div class="vstrb-row"><label>Ragione sociale / Nome</label><input type="text" style="width:100%"></div>' +
                    '<div class="vstrb-row"><label>Codice Fiscale / P.IVA</label><input type="text" style="width:100%"></div>' +
                  '</div>' +
                '</div>' +
              '</div>' +
              '<div class="vstrb-form-section vstrb-section-submit">' +
                '<div class="vstrb-row">' +
                  '<button type="button" id="sim-complete" class="vstrb-btn vstrb-btn-primary vstrb-submit">Completa la prenotazione</button>' +
                  '<div id="sim-done" style="display:none;margin-top:12px;padding:12px;background:#ecfdf5;border:1px solid #10b981;color:#065f46;border-radius:4px;font-weight:700;">\u2713 Prenotazione completata! Email di conferma inviata.</div>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</aside>' +
        '</div>' +
      '</div>';

    searchBox.appendChild(co);
    window.scrollTo({ top: searchBox.getBoundingClientRect().top + window.scrollY - 90, behavior: 'smooth' });

    document.getElementById('sim-back-rooms').addEventListener('click', function() {
      co.remove();
      if (searchForm) searchForm.style.display = '';
      resultsWrap.style.display = '';
    });

    document.getElementById('sim-billing-toggle').addEventListener('change', function(e) {
      document.getElementById('sim-billing-fields').style.display = e.target.checked ? 'block' : 'none';
    });

    function recalc() {
      var g = Math.min(2, Math.max(1, parseInt(document.getElementById('sim-guests').value || '2', 10)));
      var t = g * nights * 2;
      var ext = 0;
      var lines = '<div class="vstrb-price-line vstrb-price-service-line">' +
        '<span>Tassa di soggiorno (Comune di Catania) <small class="vstrb-price-service-calc">(' + (g * nights) + ' x 2.00 EUR)</small></span>' +
        '<span style="white-space:nowrap;">' + t.toFixed(2) + ' EUR</span></div>';

      co.querySelectorAll('.sim-ext:checked').forEach(function(cb) {
        var p = parseFloat(cb.getAttribute('data-p') || '0');
        var lbl = cb.getAttribute('data-label') || 'Servizio extra';
        ext += p;
        lines += '<div class="vstrb-price-line vstrb-price-service-line">' +
          '<span>' + lbl + '</span><span style="white-space:nowrap;">' + p.toFixed(2) + ' EUR</span></div>';
      });

      var svcTotal = t + ext;
      var grand = roomBase + svcTotal;
      document.getElementById('sim-total-top').textContent = grand.toFixed(2);
      document.getElementById('sim-svc-sum').textContent = svcTotal.toFixed(2) + ' EUR';
      document.getElementById('sim-svc-lines').innerHTML = lines;
      document.getElementById('sim-grand').textContent = grand.toFixed(2) + ' EUR';
    }

    document.getElementById('sim-guests').addEventListener('change', recalc);
    co.querySelectorAll('.sim-ext').forEach(function(cb) { cb.addEventListener('change', recalc); });
    document.getElementById('sim-complete').addEventListener('click', function() {
      document.getElementById('sim-done').style.display = 'block';
    });
  }

  var searchBtn = searchBox.querySelector('button[type="submit"], .vstrb-search-btn');
  if (searchBtn) {
    searchBtn.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopImmediatePropagation();
      var f = (searchBox.querySelector('.vstrb-search-from') || {}).value || '2026-12-10';
      var t = (searchBox.querySelector('.vstrb-search-to') || {}).value || '2026-12-12';
      var g = parseInt((searchBox.querySelector('.vstrb-search-adults') || {}).value || '2', 10);
      renderResults(f, t, isNaN(g) ? 2 : g);
    }, true);
  }
});
