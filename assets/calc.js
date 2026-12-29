/* 구독료 절약 랩 — 내 구독료 진단 & 최적 조합 계산기
   순수 클라이언트 계산. 서버로 아무것도 보내지 않습니다. */
(function () {
  "use strict";
  var D = window.SUBLAB;
  if (!D) return;

  var won = function (n) { return Math.round(n).toLocaleString("ko-KR") + "원"; };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var state = { sel: {}, carrier: "none", plan: "", card: "none", annual: false, ios: false };

  function planOf(key, planId) {
    var it = D.items[key]; if (!it) return null;
    for (var i = 0; i < it.plans.length; i++) if (it.plans[i].id === planId) return it.plans[i];
    return null;
  }
  function webPrice(key, planId) { var p = planOf(key, planId); return p ? p.price : 0; }
  function payPrice(key, planId) {
    var p = planOf(key, planId); if (!p) return 0;
    return state.ios && typeof p.ios === "number" ? p.ios : p.price;
  }

  /* ---------- 단품 경로 계산 ---------- */
  function singleBest(key, planId, carrier) {
    var p = planOf(key, planId);
    var best = { cost: payPrice(key, planId), label: state.ios && p && typeof p.ios === "number" ? "정가 (iOS 앱 결제)" : "정가 (웹 결제)", route: "regular" };
    // 연간 결제 (월 환산)
    if (state.annual && p && typeof p.annual === "number") {
      var m = p.annual / 12;
      if (m < best.cost - 0.001) best = { cost: m, label: "연간 결제 (월 환산 " + won(m) + ", 연 " + won(p.annual) + ")", route: "annual" };
    }
    // 통신 단품 결합
    for (var i = 0; i < D.singles.length; i++) {
      var s = D.singles[i];
      if (s.item !== key || s.plan !== planId) continue;
      if (s.carrier !== "all" && s.carrier !== carrier) continue;
      if (s.cost < best.cost - 0.001) best = { cost: s.cost, label: s.label, route: "telecom" };
    }
    return best;
  }

  /* ---------- 최적 조합 탐색 ---------- */
  function compatibleBundles(selected) {
    var out = [];
    D.bundles.forEach(function (b) {
      var ok = b.items.every(function (pair) {
        return selected.some(function (s) { return s.key === pair[0] && s.planId === pair[1]; });
      });
      if (ok) out.push(b);
    });
    return out;
  }
  function compatiblePlanOptions(carrier, planId, selected) {
    var out = [null];
    if (!carrier || carrier === "none" || !planId) return out;
    var c = D.carriers[carrier]; if (!c) return out;
    var pl = null;
    for (var i = 0; i < c.plans.length; i++) if (c.plans[i].id === planId) pl = c.plans[i];
    if (!pl) return out;
    pl.options.forEach(function (o) {
      var ok = o.items.every(function (pair) {
        return selected.some(function (s) { return s.key === pair[0] && s.planId === pair[1]; });
      });
      if (ok) out.push({ planName: pl.name, opt: o });
    });
    return out;
  }

  function optimize(selected) {
    if (!selected.length) return null;
    var bundles = compatibleBundles(selected);
    var planOpts = compatiblePlanOptions(state.carrier, state.plan, selected);
    var best = null;

    planOpts.forEach(function (po) {
      var covered = {};
      var baseCost = 0;
      if (po) { po.opt.items.forEach(function (p) { covered[p[0]] = true; }); baseCost += po.opt.cost; }
      var rest = selected.filter(function (s) { return !covered[s.key]; });

      var bCompatible = bundles.filter(function (b) {
        return b.items.every(function (p) { return rest.some(function (s) { return s.key === p[0] && s.planId === p[1]; }); });
      });
      var n = bCompatible.length;
      var subsets = 1 << n;
      for (var mask = 0; mask < subsets; mask++) {
        var used = {}; var cost = baseCost; var assign = []; var ok = true; var contracts = 0;
        for (var bi = 0; bi < n && ok; bi++) {
          if (!(mask & (1 << bi))) continue;
          var b = bCompatible[bi];
          for (var k = 0; k < b.items.length; k++) {
            if (used[b.items[k][0]]) { ok = false; break; }
            used[b.items[k][0]] = true;
          }
          if (!ok) break;
          cost += b.cost; if (b.contract) contracts++;
          b.items.forEach(function (p) {
            var sel = rest.filter(function (s) { return s.key === p[0]; })[0];
            assign.push({ key: p[0], planId: p[1], planName: sel ? planName(p[0], p[1]) : p[1], cost: null, route: "bundle", label: b.label, bundleCost: b.cost, bundleItems: b.items });
          });
        }
        if (!ok) continue;
        for (var ri = 0; ri < rest.length; ri++) {
          var s = rest[ri];
          if (used[s.key]) continue;
          var sb = singleBest(s.key, s.planId, state.carrier);
          cost += sb.cost;
          assign.push({ key: s.key, planId: s.planId, planName: planName(s.key, s.planId), cost: sb.cost, route: sb.route, label: sb.label });
        }
        if (po) {
          po.opt.items.forEach(function (p) {
            assign.push({ key: p[0], planId: p[1], planName: planName(p[0], p[1]), cost: null, route: "plan", label: po.planName + " · " + po.opt.label, planCost: po.opt.cost, planItems: po.opt.items });
          });
        }
        var score = cost + contracts * 0.01; // 동점이면 약정 없는 쪽
        if (!best || score < best.score) best = { score: score, cost: cost, assign: assign, contracts: contracts, planUsed: !!po };
      }
    });
    // 번들 내부 비용 분배 (표시용)
    best.assign.forEach(function (a) {
      if (a.route === "bundle") a.cost = a.bundleCost / a.bundleItems.length;
      if (a.route === "plan") a.cost = a.planCost / a.planItems.length;
    });
    return best;
  }

  function planName(key, planId) {
    var p = planOf(key, planId);
    return p ? p.name.replace(/\s*\d[\d,]*원.*$/, "").trim() : planId;
  }
  function itemName(key) { return (D.items[key] && D.items[key].name) || key; }

  /* ---------- 렌더 ---------- */
  function renderControls() {
    var host = $("#svc-groups"); if (!host) return;
    var groups = [
      ["ott", "OTT·영상"], ["ai", "AI 구독"], ["cloud", "클라우드"], ["music", "음악"]
    ];
    host.innerHTML = "";
    groups.forEach(function (g) {
      var wrap = document.createElement("div");
      wLabel: {
        var h = document.createElement("div");
        h.className = "grp-title";
        h.textContent = g[1];
        wrap.appendChild(h);
      }
      var grid = document.createElement("div");
      grid.className = "svc-grid";
      Object.keys(D.items).forEach(function (key) {
        var it = D.items[key];
        if (it.cat !== g[0]) return;
        var d = document.createElement("div");
        d.className = "svc";
        var lab = document.createElement("label"); lab.setAttribute("for", "svc-" + key); lab.textContent = it.name;
        var sel = document.createElement("select"); sel.id = "svc-" + key; sel.dataset.key = key;
        var o0 = document.createElement("option"); o0.value = ""; o0.textContent = "안 씀"; sel.appendChild(o0);
        it.plans.forEach(function (p) {
          var o = document.createElement("option"); o.value = p.id; o.textContent = p.name; sel.appendChild(o);
        });
        sel.addEventListener("change", function () {
          if (sel.value) state.sel[key] = sel.value; else delete state.sel[key];
          update();
        });
        d.appendChild(lab); d.appendChild(sel);
        grid.appendChild(d);
      });
      wrap.appendChild(grid);
      host.appendChild(wrap);
    });
  }

  function renderCarrierPlans() {
    var cSel = $("#carrier"), pSel = $("#plan");
    if (!cSel) return;
    cSel.innerHTML = "";
    Object.keys(D.carriers).forEach(function (cid) {
      var o = document.createElement("option"); o.value = cid; o.textContent = D.carriers[cid].name; cSel.appendChild(o);
    });
    function fillPlans() {
      pSel.innerHTML = "";
      var o0 = document.createElement("option"); o0.value = ""; o0.textContent = "해당 없음 / 다른 요금제"; pSel.appendChild(o0);
      var c = D.carriers[state.carrier];
      if (c) c.plans.forEach(function (pl) {
        var o = document.createElement("option"); o.value = pl.id; o.textContent = pl.name; pSel.appendChild(o);
      });
      pSel.disabled = !c || !c.plans.length;
      pSel.value = state.plan || "";
    }
    cSel.addEventListener("change", function () { state.carrier = cSel.value; state.plan = ""; fillPlans(); update(); });
    pSel.addEventListener("change", function () { state.plan = pSel.value; update(); });

    var kSel = $("#card");
    if (kSel) {
      kSel.innerHTML = "";
      D.cards.forEach(function (c) {
        var o = document.createElement("option"); o.value = c.id; o.textContent = c.name; kSel.appendChild(o);
      });
      kSel.addEventListener("change", function () { state.card = kSel.value; update(); });
    }
    var aChk = $("#opt-annual"), iChk = $("#opt-ios");
    if (aChk) aChk.addEventListener("change", function () { state.annual = aChk.checked; update(); });
    if (iChk) iChk.addEventListener("change", function () { state.ios = iChk.checked; update(); });
    fillPlans();
  }

  function applyStateToControls() {
    Object.keys(D.items).forEach(function (key) {
      var sel = document.getElementById("svc-" + key);
      if (sel) sel.value = state.sel[key] || "";
    });
    var cSel = $("#carrier"); if (cSel) {
      var keepPlan = state.plan || "";
      cSel.value = state.carrier;
      cSel.dispatchEvent(new Event("change"));
      state.plan = keepPlan;
      var pSel0 = $("#plan"); if (pSel0) pSel0.value = keepPlan;
    }
    var pSel = $("#plan"); if (pSel) { pSel.value = state.plan || ""; }
    var kSel = $("#card"); if (kSel) kSel.value = state.card;
    var aChk = $("#opt-annual"); if (aChk) aChk.checked = !!state.annual;
    var iChk = $("#opt-ios"); if (iChk) iChk.checked = !!state.ios;
  }

  function encodeState() {
    var selArr = Object.keys(state.sel).map(function (k) { return [k, state.sel[k]]; });
    var o = { v: 1, s: selArr, c: state.carrier, p: state.plan || "", k: state.card, a: state.annual ? 1 : 0, i: state.ios ? 1 : 0 };
    var json = JSON.stringify(o);
    return btoa(unescape(encodeURIComponent(json))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  function decodeState(str) {
    try {
      var b = str.replace(/-/g, "+").replace(/_/g, "/");
      while (b.length % 4) b += "=";
      var o = JSON.parse(decodeURIComponent(escape(atob(b))));
      if (!o || o.v !== 1) return false;
      state.sel = {};
      (o.s || []).forEach(function (p) {
        if (D.items[p[0]] && planOf(p[0], p[1])) state.sel[p[0]] = p[1];
      });
      state.carrier = D.carriers[o.c] ? o.c : "none";
      state.plan = o.p || "";
      state.card = D.cards.some(function (c) { return c.id === o.k; }) ? o.k : "none";
      state.annual = !!o.a; state.ios = !!o.i;
      return true;
    } catch (e) { return false; }
  }

  function update() {
    var out = $("#result"); if (!out) return;
    var sel = Object.keys(state.sel).map(function (k) { return { key: k, planId: state.sel[k] }; });
    var box = $("#sharebox") || document.getElementById("sharebox");
    if (box) { var inp = $("#share-url"); if (inp) inp.value = location.origin + location.pathname + "?s=" + encodeState(); }

    if (!sel.length) {
      out.innerHTML = '<div class="note">쓰고 있는 구독을 하나 이상 골라 주세요. 고르는 즉시 최적 조합이 아래에 계산됩니다. 입력값은 브라우저 밖으로 나가지 않습니다.</div>';
      return;
    }
    var base = 0, rows = "";
    sel.forEach(function (s) { base += payPrice(s.key, s.planId); });
    var best = optimize(sel);
    var card = D.cards.filter(function (c) { return c.id === state.card; })[0] || D.cards[0];
    var eligibleSum = 0;
    best.assign.forEach(function (a) {
      if (a.route === "regular" && D.cardEligible.indexOf(a.key) >= 0) eligibleSum += payPrice(a.key, a.planId);
    });
    var cardDisc = card.rate > 0 ? Math.min(card.cap, eligibleSum * card.rate) : 0;
    var totalNoCard = best.cost;
    var total = totalNoCard - cardDisc;
    var save = base - total;

    // 행 정리 (입력 순서대로)
    var order = Object.keys(D.items);
    best.assign.sort(function (a, b) { return order.indexOf(a.key) - order.indexOf(b.key); });
    best.assign.forEach(function (a) {
      rows += '<li><div><div class="nm">' + itemName(a.key) + ' <span class="small">· ' + a.planName + '</span></div>' +
        '<div class="how">' + a.label + '</div></div><div class="num" style="font-weight:700;white-space:nowrap">' + won(a.cost) + '/월</div></li>';
    });

    var warns = [];
    if (best.contracts > 0) warns.push("유독 더블 스트리밍은 12개월 약정입니다. 중도 해지 시 받은 할인(월 3,000원 × 이용 개월)을 반환해야 합니다.");
    if (best.planUsed) warns.push("요금제 포함형은 해당 통신사·요금제를 계속 유지하는 조건입니다. 통신비는 이미 내고 있는 금액이라 구독료 절약분만 계산했습니다.");
    if (cardDisc > 0) warns.push("카드 할인은 전월 실적·월 한도·카드사 공식 홈페이지/앱 정기결제(자동이체) 조건을 충족할 때만 적용됩니다. 앱스토어 인앱결제·통신사 합산 청구는 대부분 제외됩니다.");
    if (state.ios) warns.push("iOS 앱 인앱결제 가격으로 계산했습니다. 웹으로 결제하면 유튜브 프리미엄 -4,600원, 라이트 -2,400원, Claude Pro -3,500원 등의 차이가 납니다.");
    if (state.annual) warns.push("연간 결제는 1년 치 선불입니다. 중도 해지 시 1개월 정상가 기준으로 정산되는 상품(티빙·웨이브 등)이 있습니다.");
    warns.push("표시 금액은 2026-12-30 확인 공개 요금 기준 추정치입니다. 실제 청구액·조건은 각 서비스·통신사·카드사 공식 안내를 확인하세요.");

    var html = '';
    html += '<div class="kpis">';
    html += '<div class="kpi"><div class="k">지금 이대로 (정가, ' + (state.ios ? "iOS 앱 결제" : "웹 결제") + ')</div><div class="v">' + won(base) + '</div><div class="small">월 · 연 ' + won(base * 12) + '</div></div>';
    html += '<div class="kpi"><div class="k">최적 조합' + (cardDisc > 0 ? ' (카드 할인 포함)' : '') + '</div><div class="v">' + won(totalNoCard - cardDisc) + '</div><div class="small">월 · 연 ' + won(totalNoCard * 12 - cardDisc * 12) + '</div></div>';
    html += '<div class="kpi"><div class="k">절약</div><div class="v good">' + won(save) + '</div><div class="small">월 · 연 ' + won(save * 12) + (base > 0 ? ' (' + Math.round(save / base * 100) + '%)' : '') + '</div></div>';
    html += '</div>';

    html += '<div class="card" style="margin-top:12px"><h3 style="margin-top:0">추천 조합</h3><ul class="res-list">' + rows + '</ul>';
    if (cardDisc > 0) html += '<div class="small" style="margin-top:8px">카드 할인: ' + card.name + ' → <b>-' + won(cardDisc) + '/월</b> (대상 합계 ' + won(eligibleSum) + ' × ' + Math.round(card.rate * 100) + '%, 한도 ' + won(card.cap) + ')</div>';
    html += '</div>';
    html += '<ul class="warns" style="margin-top:10px">' + warns.map(function (w) { return '<li>' + w + '</li>'; }).join("") + '</ul>';
    out.innerHTML = html;
  }

  function init() {
    renderControls();
    renderCarrierPlans();
    var q = new URLSearchParams(location.search);
    if (q.get("s")) { if (decodeState(q.get("s"))) applyStateToControls(); }
    update();
    var copyBtn = $("#copy-url"); if (copyBtn) copyBtn.addEventListener("click", function () {
      var inp = $("#share-url"); if (!inp) return;
      inp.select();
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(inp.value).then(function () { copyBtn.textContent = "복사됨"; setTimeout(function () { copyBtn.textContent = "링크 복사"; }, 1500); });
      else { try { document.execCommand("copy"); } catch (e) {} }
    });
    var resetBtn = $("#reset-calc"); if (resetBtn) resetBtn.addEventListener("click", function () {
      state = { sel: {}, carrier: "none", plan: "", card: "none", annual: false, ios: false };
      applyStateToControls(); update();
      history.replaceState(null, "", location.pathname);
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
