document.addEventListener('DOMContentLoaded', function() {
  var searchBox = document.querySelector('.vstrb-search');
  if (!searchBox) return;

  var rooms = [
    { id: 1059, title: 'Camera Etna', rate: 90, img: './wp-content/uploads/2025/03/9-768x576.jpg', desc: 'Letto King size, bagno privato in camera, balcone personale e self check-in.' },
    { id: 1061, title: 'Camera Il Molo di Levante', rate: 100, img: './wp-content/uploads/2025/03/foto-principale-1-768x576.jpg', desc: 'Vista verso il porto, letto King size, bagno privato, balcone e colazione inclusa.' },
    { id: 1060, title: 'Camera Scirocco', rate: 110, img: './wp-content/uploads/2025/03/13-800x600.jpg', desc: 'Suite vista mare con finiture siciliane, letto King size e balcone privato.' }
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
          '<div class="attom-card-nightly-row"><p class="vstrb-search-card-meta">' + nights + ' notti</p><span class="attom-nightly-pill">' + r.rate + '€ / notte</span></div>' +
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
    var searchForm = searchBox.querySelector('.vstrb-search-form, form');
    if (searchForm) searchForm.style.display = 'none';
    resultsWrap.style.display = 'none';

    var co = document.getElementById('attom-static-checkout') || document.createElement('div');
    co.id = 'attom-static-checkout';
    co.style.marginTop = '8px';
    co.innerHTML =
      '<div style="margin-bottom:16px;"><button type="button" id="sim-back-rooms" class="vstrb-btn" style="background:#f3f4f6;color:#111;border:1px solid #d1d5db;padding:8px 16px;font-size:12px;">← Cambia camera o date</button></div>' +
      '<div class="vstrb-booking">' +
      '<div class="attom-checkout-grid">' +
        '<div class="attom-checkout-main">' +
          '<div class="attom-checkout-card">' +
            '<h3 class="attom-checkout-sec-title">Calendario Disponibilità</h3>' +
            '<div class="attom-avail-cal">' +
              '<div class="attom-avail-head"><span class="attom-avail-title">dicembre 2026</span></div>' +
              '<div class="attom-avail-grid">' +
                '<div class="attom-avail-dow">Lun</div><div class="attom-avail-dow">Mar</div><div class="attom-avail-dow">Mer</div><div class="attom-avail-dow">Gio</div><div class="attom-avail-dow">Ven</div><div class="attom-avail-dow">Sab</div><div class="attom-avail-dow">Dom</div>' +
                '<div></div><div class="attom-avail-day">1<small>' + r.rate + '€</small></div><div class="attom-avail-day">2<small>' + r.rate + '€</small></div><div class="attom-avail-day">3<small>' + r.rate + '€</small></div><div class="attom-avail-day">4<small>' + r.rate + '€</small></div><div class="attom-avail-day">5<small>' + r.rate + '€</small></div><div class="attom-avail-day">6<small>' + r.rate + '€</small></div>' +
                '<div class="attom-avail-day">7<small>' + r.rate + '€</small></div><div class="attom-avail-day">8<small>' + r.rate + '€</small></div><div class="attom-avail-day is-occ">9</div><div class="attom-avail-day is-selected">10<small>' + r.rate + '€</small></div><div class="attom-avail-day is-selected">11<small>' + r.rate + '€</small></div><div class="attom-avail-day">12<small>' + r.rate + '€</small></div><div class="attom-avail-day">13<small>' + r.rate + '€</small></div>' +
                '<div class="attom-avail-day">14<small>' + r.rate + '€</small></div><div class="attom-avail-day">15<small>' + r.rate + '€</small></div><div class="attom-avail-day">16<small>' + r.rate + '€</small></div><div class="attom-avail-day">17<small>' + r.rate + '€</small></div><div class="attom-avail-day is-occ">18</div><div class="attom-avail-day">19<small>' + r.rate + '€</small></div><div class="attom-avail-day">20<small>' + r.rate + '€</small></div>' +
                '<div class="attom-avail-day">21<small>' + r.rate + '€</small></div><div class="attom-avail-day">22<small>' + r.rate + '€</small></div><div class="attom-avail-day">23<small>' + r.rate + '€</small></div><div class="attom-avail-day">24<small>' + r.rate + '€</small></div><div class="attom-avail-day">25<small>' + r.rate + '€</small></div><div class="attom-avail-day">26<small>' + r.rate + '€</small></div><div class="attom-avail-day">27<small>' + r.rate + '€</small></div>' +
                '<div class="attom-avail-day">28<small>' + r.rate + '€</small></div><div class="attom-avail-day">29<small>' + r.rate + '€</small></div><div class="attom-avail-day">30<small>' + r.rate + '€</small></div><div class="attom-avail-day">31<small>' + r.rate + '€</small></div>' +
              '</div>' +
              '<div class="attom-avail-legend"><span><i style="background:#FBF8F0;border:1px solid #D5DBE3;"></i>Disponibile</span><span><i style="background:#CFAA51;"></i>Selezionato</span><span><i style="background:#FEE2E2;"></i>Occupato</span></div>' +
            '</div>' +
          '</div>' +
          '<div class="attom-checkout-card attom-checkout-card-stack attom-extras-compact">' +
            '<h3 class="attom-checkout-sec-title">Ospiti &amp; Servizi Extra</h3>' +
            '<div class="vstrb-form-section vstrb-section-guests">' +
              '<input id="sim-guests" type="number" class="vstrb-guests" min="1" max="2" value="' + guests + '">' +
              '<small class="attom-guests-hint">Inserisci il numero di ospiti</small>' +
            '</div>' +
            '<div class="vstrb-services-box">' +
              '<div class="vstrb-svc"><label><input type="checkbox" checked disabled> <span>Tassa di soggiorno (Comune di Catania) <small>(2.00 EUR / persona / notte)</small></span></label></div>' +
              '<div class="vstrb-svc"><label><input type="checkbox" class="sim-ext" data-p="40"> <span>Transfer Aeroporto Catania Fontanarossa <small>(40.00 EUR)</small></span></label></div>' +
              '<div class="vstrb-svc"><label><input type="checkbox" class="sim-ext" data-p="10"> <span>Rosa in camera <small>(10.00 EUR)</small></span></label></div>' +
              '<div class="vstrb-svc"><label><input type="checkbox" class="sim-ext" data-p="30"> <span>Mazzo di fiori in camera <small>(30.00 EUR)</small></span></label></div>' +
              '<div class="vstrb-svc"><label><input type="checkbox" class="sim-ext" data-p="50"> <span>Bottiglia di champagne in camera <small>(50.00 EUR)</small></span></label></div>' +
            '</div>' +
          '</div>' +
          '<div class="attom-checkout-card">' +
            '<h3 class="attom-checkout-sec-title">Dati dell\'Ospite</h3>' +
            '<div class="vstrb-row"><label>Nome *</label><input type="text" placeholder="Mario"></div>' +
            '<div class="vstrb-row"><label>Cognome *</label><input type="text" placeholder="Rossi"></div>' +
            '<div class="vstrb-row"><label>Email *</label><input type="email" placeholder="mario.rossi@email.it"></div>' +
            '<div class="vstrb-row"><label>Data di nascita *</label><input type="date" value="1990-05-15"></div>' +
            '<div class="vstrb-row"><label>Paese *</label><select><option selected>Italia (IT)</option></select></div>' +
            '<div class="vstrb-row"><label>Telefono *</label><input type="tel" value="+39 "></div>' +
          '</div>' +
        '</div>' +
        '<aside class="attom-checkout-sidebar">' +
          '<div class="attom-checkout-room-card">' +
            '<img src="' + r.img + '" alt="' + r.title + '">' +
            '<div class="attom-checkout-room-meta"><div class="attom-checkout-room-badge">Prenotazione Diretta Garantita</div><h3 class="attom-checkout-room-title">' + r.title + '</h3><p class="attom-checkout-room-sub">' + fromDate + ' → ' + toDate + ' (' + nights + ' notti)</p></div>' +
          '</div>' +
          '<div class="attom-checkout-card">' +
            '<h3 class="attom-checkout-sec-title">Riepilogo Prezzo &amp; Extra</h3>' +
            '<p style="margin:0 0 8px;">Camera (' + nights + ' notti × ' + r.rate + '€): <strong>' + roomBase.toFixed(2) + ' EUR</strong></p>' +
            '<p style="margin:0 0 8px;">Tassa di soggiorno: <strong id="sim-tax">' + tax.toFixed(2) + ' EUR</strong></p>' +
            '<p style="margin:0 0 8px;">Servizi extra: <strong id="sim-ext-tot">0.00 EUR</strong></p>' +
            '<hr style="margin:12px 0;border:0;border-top:1px solid #eee;">' +
            '<p style="font-size:20px;margin:0;">Totale: <strong id="sim-grand">' + (roomBase + tax).toFixed(2) + ' EUR</strong></p>' +
          '</div>' +
          '<div class="attom-checkout-paybox">' +
            '<h3 class="attom-checkout-sec-title">Metodo di Pagamento</h3>' +
            '<label style="display:block;margin-bottom:8px;"><input type="radio" name="simpay" checked> Carta di Credito / Debito (Stripe)</label>' +
            '<label style="display:block;margin-bottom:14px;"><input type="radio" name="simpay"> Bonifico Bancario</label>' +
            '<button type="button" id="sim-complete" class="vstrb-btn vstrb-btn-primary" style="width:100%;">Completa la prenotazione</button>' +
            '<div id="sim-done" style="display:none;margin-top:12px;padding:12px;background:#ecfdf5;border:1px solid #10b981;color:#065f46;border-radius:4px;font-weight:700;">✓ Prenotazione completata! Email di conferma inviata.</div>' +
          '</div>' +
        '</aside>' +
      '</div></div>';

    searchBox.appendChild(co);
    window.scrollTo({ top: searchBox.getBoundingClientRect().top + window.scrollY - 90, behavior: 'smooth' });

    document.getElementById('sim-back-rooms').addEventListener('click', function() {
      co.remove();
      if (searchForm) searchForm.style.display = '';
      resultsWrap.style.display = '';
    });

    function recalc() {
      var g = Math.min(2, Math.max(1, parseInt(document.getElementById('sim-guests').value || '2', 10)));
      var t = g * nights * 2;
      var ext = 0;
      co.querySelectorAll('.sim-ext:checked').forEach(function(cb) { ext += parseFloat(cb.getAttribute('data-p') || '0'); });
      document.getElementById('sim-tax').textContent = t.toFixed(2) + ' EUR';
      document.getElementById('sim-ext-tot').textContent = ext.toFixed(2) + ' EUR';
      document.getElementById('sim-grand').textContent = (roomBase + t + ext).toFixed(2) + ' EUR';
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
      renderResults(f, t, g);
    }, true);
  }

  var qs = new URLSearchParams(window.location.search);
  if (qs.get('checkin') && qs.get('checkout')) {
    renderResults(qs.get('checkin'), qs.get('checkout'), parseInt(qs.get('guests') || '2', 10));
  }
});
