/* Tìm kiếm: bỏ dấu, gõ dở vẫn ra, tự sửa lỗi gõ nhẹ ("macalan" -> macallan), hiểu khoảng giá ("chivas dưới 2 triệu", "1-3tr", "tầm 500k"). */
(function(){
"use strict";
var R = window.VL_ROUTES, vocab = {}, index = {};
var STOP = {ruou:1, chai:1, mua:1, gia:1, ban:1, loai:1, cho:1};
var POPULAR = ["Macallan 12", "Chivas 18", "Johnnie Walker Blue Label", "Hibiki", "Hennessy XO", "Hộp quà Chivas", "Whisky Nhật", "Vang Ý", "Glenfiddich 18", "Ballantine's 17", "Yamazaki", "Baileys"];

function tokens(s){ return R.fold(s).replace(/['’]/g, "").replace(/([a-z])(\d)/g, "$1 $2").replace(/(\d)([a-z])/g, "$1 $2").split(/[^a-z0-9]+/).filter(Boolean); }
function build(P){
  vocab = {}; index = {};
  P.forEach(function(p){
    var name = tokens(p.name + " " + (p.brand || "")), all = {};
    name.concat(tokens([p.id, p.sub, p.origin, (R.CATS[p.cat] || {}).name, R.isGift(p) ? "hộp quà tết biếu tặng" : ""].concat(p.variants.map(function(v){ return v.label; })).join(" ")))
      .forEach(function(t){ all[t] = 1; vocab[t] = 1; });
    index[p.id] = {name:name, all:Object.keys(all)};
  });
}
function starts(list, w){ for (var i = 0; i < list.length; i++) if (list[i].indexOf(w) === 0) return true; return false; }

/* khoảng cách sửa chữ, dừng sớm khi vượt ngưỡng */
function near(a, b, max){
  if (Math.abs(a.length - b.length) > max) return max + 1;
  var prev = [], cur, i, j; for (j = 0; j <= b.length; j++) prev[j] = j;
  for (i = 1; i <= a.length; i++) {
    cur = [i]; var low = i;
    for (j = 1; j <= b.length; j++) { cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); if (cur[j] < low) low = cur[j]; }
    if (low > max) return max + 1;
    prev = cur;
  }
  return prev[b.length];
}
function repair(w){
  if (w.length < 4 || /\d/.test(w)) return w;
  var V = Object.keys(vocab); if (starts(V, w)) return w;
  var max = w.length >= 7 ? 2 : 1, best = w, bd = max + 1;
  V.forEach(function(t){ if (t.length < 4 || /\d/.test(t) || t[0] !== w[0]) return; var d = near(w, t, max); if (d < bd) { bd = d; best = t; } });
  return best;
}

/* ---------- khoảng giá trong câu tìm ---------- */
var NUM = "(\\d+(?:[.,]\\d+)*)\\s*(trieu|tr|cu|nghin|ngan|k|vnd|dong|d)?(?:(?<=tr|trieu|cu)\\s?(\\d)(?!\\d))?(?![a-z0-9])";
function amount(n, u, tail, inherit){
  u = u || inherit || "";
  if (/^(tr|trieu|cu)$/.test(u)) return Math.round((parseFloat(n.replace(",", ".")) + (tail ? +tail / 10 : 0)) * 1000000);
  if (/^(k|nghin|ngan)$/.test(u)) return Math.round(parseFloat(n.replace(/[.,](?=\d{3}\b)/g, "").replace(",", ".")) * 1000);
  var v = +n.replace(/[.,]/g, ""); return v >= 50000 ? v : null;
}
function safeRe(src){ try { return new RegExp(src); } catch(e) { return new RegExp(src.replace(/\(\?<=[^)]*\)/g, "")); } } /* trình duyệt cũ không có lookbehind */
var RE_RANGE = safeRe("(?:\\btu\\s+)?" + "(?:^|\\s)?" + NUM + "\\s*(?:-|–|den|toi)\\s*" + NUM);
var RE_MAX = safeRe("(?:\\bduoi|\\bkhong qua|\\btoi da|\\bnho hon|\\bden|<)\\s*" + NUM);
var RE_MIN = safeRe("(?:\\btren|\\bhon|\\btoi thieu|\\btu|>)\\s*" + NUM);
var RE_AT = safeRe("(?:\\btam|\\bkhoang|\\bco)?\\s*(?:^|\\s)" + NUM);
function priceIn(q){
  var s = " " + R.fold(q) + " ", m, a, b;
  var rest = function(){ return s.replace(m[0], " ").replace(/\s+/g, " ").trim(); };
  if ((m = RE_RANGE.exec(s))) { a = amount(m[1], m[2], m[3], m[5]); b = amount(m[4], m[5], m[6]); if (a != null && b != null && b > a) return {min:a, max:b, rest:rest()}; }
  if ((m = RE_MAX.exec(s)) && (b = amount(m[1], m[2], m[3])) != null) return {min:0, max:b, rest:rest()};
  if ((m = RE_MIN.exec(s)) && (a = amount(m[1], m[2], m[3])) != null) return {min:a, max:null, rest:rest()};
  if ((m = RE_AT.exec(s)) && (a = amount(m[1], m[2], m[3])) != null) return {min:Math.round(a * 0.8), max:Math.round(a * 1.2), rest:rest()};
  return null;
}

/* câu tìm -> {words, text, fixed, min, max} */
function parse(q){
  var pr = priceIn(q), raw = tokens(pr ? pr.rest : q), words = raw.filter(function(w){ return !STOP[w]; });
  if (!words.length && !pr) words = raw;
  var fixed = words.map(repair), changed = fixed.join(" ") !== words.join(" ");
  var text = pr ? pr.rest.split(" ").filter(function(w){ return !STOP[w]; }).join(" ") : String(q).trim();
  return {words:fixed, text:text, fixed:changed ? fixed.join(" ") : "", min:pr ? pr.min : 0, max:pr ? pr.max : null, hasPrice:!!pr};
}
function match(p, words){ var x = index[p.id]; return !!x && words.every(function(w){ return starts(x.all, w); }); }
/* điểm càng cao càng sát: khớp trong tên, khớp nguyên chữ, tên ngắn gọn, chai thường trước hộp quà */
function score(p, words){
  var x = index[p.id], s = 0;
  words.forEach(function(w){ if (x.name.indexOf(w) >= 0) s += 6; else if (starts(x.name, w)) s += 4; });
  return s - x.name.length * 0.1 - (/hộp quà/i.test(p.name) ? 0.5 : 0);
}
function find(L, words){
  if (!words.length) return L;
  var hit = L.filter(function(p){ return match(p, words); }), pos = {};
  hit.forEach(function(p, i){ pos[p.id] = i; });
  return hit.sort(function(a, b){ return score(b, words) - score(a, words) || pos[a.id] - pos[b.id]; });
}

/* gợi ý khi gõ */
function suggest(P, q){
  var x = parse(q), st = R.blank({min:x.min, max:x.max}), L = find(R.filter(st), x.words), out = {parsed:x, products:L.slice(0, 6), total:L.length, terms:[], price:null};
  if (x.hasPrice) out.price = {name:(x.text ? x.text + " · " : "Rượu ") + R.priceName(x.min, x.max).toLowerCase(), url:R.url(R.blank({q:x.text, min:x.min, max:x.max})), n:L.length};
  if (x.words.length) {
    var seen = {};
    R.landings().forEach(function(l){
      if (l.kind === "price" || (l.kind === "cat" && l.st.cat === "all")) return;
      var t = tokens(l.name); if (!x.words.every(function(w){ return starts(t, w); })) return;
      out.terms.push({name:l.name, url:l.url, n:l.n, kind:l.kind}); seen[R.fold(l.name)] = 1;
    });
    POPULAR.forEach(function(k){
      var t = tokens(k); if (seen[R.fold(k)] || !x.words.every(function(w){ return starts(t, w); })) return;
      var n = find(P, parse(k).words).length; if (n) out.terms.push({name:k, url:R.url(R.blank({q:k})), n:n, kind:"key"});
    });
    out.terms = out.terms.slice(0, 5);
  }
  return out;
}
/* ô nhập giá: "500" -> 500 nghìn, "2" -> 2 triệu, "1tr5", "800k", "1.500.000" */
function money(s){
  s = R.fold(s).trim(); if (!s) return null;
  var m = /^(\d+(?:[.,]\d+)*)\s*(trieu|tr|cu|nghin|ngan|k|vnd|dong|d)?\s*(\d)?$/.exec(s); if (!m) return null;
  if (m[2]) return amount(m[1], m[2], m[3]);
  if (/^\d{1,2}[.,]\d{1,2}$/.test(s)) return amount(m[1], "tr");
  var v = +m[1].replace(/[.,]/g, "") * (m[3] ? 10 : 1) + (m[3] ? +m[3] : 0);
  return v < 100 ? v * 1000000 : v < 10000 ? v * 1000 : v;
}
window.VL_SEARCH = {build:build, parse:parse, match:match, find:find, suggest:suggest, money:money, POPULAR:POPULAR};
})();
