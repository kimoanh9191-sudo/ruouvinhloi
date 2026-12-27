/* Đường dẫn + SEO dùng chung cho website (index.html) và trình sinh trang tĩnh (tools/seo.js).
 * Mỗi sản phẩm, bài viết, danh mục, thương hiệu, dòng rượu, vùng, mức giá có một địa chỉ thật:
 *   sp/<id>.html · tin-tuc/<id>.html · danh-muc/<…>.html · thuong-hieu/<…>.html · loai/<…>.html · vung/<…>.html · muc-gia/<…>.html
 * Tiêu đề, mô tả, canonical, schema của trang tĩnh và của trang khi chạy trên trình duyệt đều lấy từ đây nên luôn khớp nhau. */
(function(){
"use strict";
var SITE = "https://ruouvinhloi.com/"; /* tên miền chính thức – đổi ở đây (và khối SEO:START của index.html) */
var STORE = "Rượu Vĩnh Lợi";
/* mùa Tết đang bán: mỗi năm chỉ sửa dòng này rồi chạy lại tools/seo.js (địa chỉ danh-muc/qua-tet.html giữ nguyên để không mất hạng) */
var TET = {year:2027, name:"Đinh Mùi", day:"thứ Bảy, ngày 6/2/2027"};

/* ---------- danh mục ---------- */
var CATS = {
  all: {slug:"tat-ca-san-pham", name:"Tất cả sản phẩm", h1:"Tất cả sản phẩm", kw:"rượu ngoại nhập khẩu",
    intro:["Toàn bộ rượu ngoại đang có tại Rượu Vĩnh Lợi: whisky Scotland và Nhật Bản, cognac Pháp, rượu vang, rượu mạnh, rượu mùi và hộp quà. Dùng bộ lọc danh mục, thương hiệu và khoảng giá để tìm nhanh chai phù hợp.",
      "Hàng nhập khẩu chính ngạch, giá niêm yết trên từng sản phẩm. Cần tư vấn chọn rượu hoặc mua số lượng lớn, hãy đặt hàng trên web hoặc liên hệ Zalo, Vĩnh Lợi sẽ gọi lại."]},
  whisky: {slug:"ruou-whisky", name:"Rượu Whisky", h1:"Rượu Whisky", kw:"rượu whisky",
    intro:["Whisky được chưng cất từ ngũ cốc và ủ trong thùng gỗ sồi. Tại Vĩnh Lợi có đủ các dòng chính: single malt (Macallan, Glenfiddich, Balvenie, Glenlivet), blended Scotch (Chivas, Johnnie Walker, Ballantine's), whisky Nhật (Hibiki, Yamazaki) cùng whisky Mỹ và Ireland.",
      "Mới uống nên bắt đầu với blended Scotch 12 năm hoặc single malt vùng Speyside vì vị mềm, thơm trái cây. Để biếu tặng, các chai từ 18 năm tuổi trở lên hoặc bản hộp quà là lựa chọn an toàn."]},
  cognac: {slug:"ruou-cognac", name:"Cognac", h1:"Rượu Cognac", kw:"rượu cognac",
    intro:["Cognac là rượu mạnh chưng cất hai lần từ vang trắng, chỉ được sản xuất tại vùng Cognac của Pháp và ủ trong thùng gỗ sồi Pháp. Ký hiệu trên nhãn cho biết tuổi của phần rượu trẻ nhất trong chai: VS từ 2 năm, VSOP từ 4 năm và XO từ 10 năm.",
      "VSOP hợp uống với đá hoặc trong bữa tiệc; XO và các dòng cao cấp nên uống thẳng bằng ly bầu, dùng cùng sô-cô-la đen."]},
  red: {slug:"ruou-vang-do", name:"Rượu vang đỏ", h1:"Rượu vang đỏ nhập khẩu", kw:"rượu vang đỏ",
    intro:["Vang đỏ được lên men cùng vỏ nho nên có màu đỏ và vị chát (tannin) đặc trưng. Vĩnh Lợi có vang Pháp với các lâu đài Bordeaux được xếp hạng, vang Ý vùng Puglia đậm và ngọt trái cây, vang Chile và vang Úc dễ uống.",
      "Vang đỏ hợp thịt bò, cừu, đồ nướng và phô mai. Với khí hậu Việt Nam, nên để tủ mát 15–20 phút trước khi mở để rượu đạt khoảng 16–18°C."]},
  white: {slug:"ruou-vang-trang", name:"Rượu vang trắng", h1:"Rượu vang trắng nhập khẩu", kw:"rượu vang trắng",
    intro:["Vang trắng được ép lấy nước nho trước khi lên men nên vị tươi mát, ít chát, thơm trái cây và hoa trắng. Đây là lựa chọn quen thuộc cho hải sản, cá, thịt gà và các món Á thanh nhẹ.",
      "Nên ướp lạnh vang trắng ở khoảng 8–12°C trước khi uống. Chai đã mở đậy kín, để tủ lạnh và dùng trong 3–5 ngày."]},
  sparkling: {slug:"vang-no-vang-ngot", name:"Vang nổ & vang ngọt", h1:"Vang nổ & vang ngọt", kw:"vang nổ, vang ngọt",
    intro:["Vang nổ có bọt khí tự nhiên sinh ra trong quá trình lên men, dùng để khai tiệc và chúc mừng. Vang ngọt sủi nhẹ có nồng độ cồn thấp, vị ngọt thanh, dễ uống với người mới làm quen với rượu vang.",
      "Ướp lạnh kỹ trước khi mở, dùng ly cao để giữ bọt. Hợp đồ khai vị, trái cây tươi, bánh ngọt và tiệc sinh nhật."]},
  spirits: {slug:"ruou-manh", name:"Rượu mạnh khác", h1:"Vodka, Gin, Rum, Tequila", kw:"vodka, gin, rum, tequila",
    intro:["Nhóm rượu mạnh dùng để pha cocktail hoặc uống lạnh: vodka sạch và êm, gin thơm thảo mộc, rum từ mía của vùng Caribe và tequila từ cây thùa xanh của Mexico.",
      "Gợi ý pha nhanh tại nhà: gin với tonic và lát chanh, rum với cola, vodka với nước cam. Tequila làm từ 100% agave có thể uống thẳng như whisky."]},
  liqueur: {slug:"ruou-mui-ruou-sua", name:"Rượu mùi & rượu sữa", h1:"Rượu mùi & rượu sữa", kw:"rượu mùi, rượu sữa",
    intro:["Rượu mùi là rượu mạnh được tạo hương bằng trái cây, thảo mộc hoặc cà phê và thêm đường, vị ngọt và nồng độ nhẹ hơn. Rượu sữa như Baileys có thêm kem sữa, béo mịn và rất dễ uống.",
      "Uống với đá, rót vào cà phê hoặc kem vani, hoặc dùng làm nguyên liệu pha cocktail và làm bánh. Rượu sữa sau khi mở nên để tủ lạnh và dùng trong khoảng 6 tháng."]},
  other: {slug:"sake-set-qua", name:"Sake & set quà", h1:"Sake & set quà", kw:"rượu sake, set quà",
    intro:["Sake Nhật Bản, đồ uống không cồn và các set quà đóng gói sẵn để biếu tặng.",
      "Sake có thể uống lạnh hoặc hâm ấm, hợp sashimi, hải sản và các món lẩu. Set quà tiện cho dịp lễ Tết, cảm ơn đối tác và người thân."]},
  gift: {slug:"qua-tet", name:"Quà Tết " + TET.year, h1:"Quà Tết " + TET.year + " – Hộp quà rượu ngoại", kw:"quà Tết " + TET.year,
    intro:["Quà Tết " + TET.year + " tại Vĩnh Lợi là các hộp quà rượu ngoại để biếu Tết " + TET.name + ", tặng đối tác và cảm ơn khách hàng: Chivas, Johnnie Walker, Macallan, Glenfiddich, Ballantine's và nhiều thương hiệu khác. Giá hiển thị là giá của đúng phiên bản hộp quà.",
      "Chọn theo ngân sách bằng bộ lọc khoảng giá. Đặt số lượng lớn hoặc cần xuất hoá đơn VAT, hãy để lại ghi chú khi đặt hàng để Vĩnh Lợi gọi lại báo giá."]},
  rare: {slug:"ruou-quy-hiem", name:"Old & Rare", h1:"Rượu quý hiếm – Old & Rare", kw:"rượu quý hiếm, rượu sưu tầm",
    intro:["Những chai từ 5 triệu đồng trở lên dành cho người sưu tầm và biếu tặng trang trọng: whisky lâu năm, phiên bản giới hạn và cognac cao cấp.",
      "Rượu mạnh chưa mở giữ chất lượng rất lâu nếu để đứng chai, tránh nắng và nhiệt độ cao. Nên liên hệ trước để Vĩnh Lợi xác nhận tình trạng hàng và gửi ảnh thực tế."]},
  wish: {slug:"", name:"Sản phẩm yêu thích", h1:"Sản phẩm yêu thích", kw:"", intro:[]}
};

/* ---------- khoảng giá (tính cả hai đầu mút) ---------- */
var PRICES = [
  {slug:"duoi-500-nghin", min:0, max:500000, name:"Dưới 500 nghìn"},
  {slug:"500-nghin-1-trieu", min:500000, max:1000000, name:"500 nghìn – 1 triệu"},
  {slug:"1-2-trieu", min:1000000, max:2000000, name:"1 – 2 triệu"},
  {slug:"2-3-trieu", min:2000000, max:3000000, name:"2 – 3 triệu"},
  {slug:"3-5-trieu", min:3000000, max:5000000, name:"3 – 5 triệu"},
  {slug:"5-10-trieu", min:5000000, max:10000000, name:"5 – 10 triệu"},
  {slug:"tren-10-trieu", min:10000000, max:null, name:"Trên 10 triệu"}
];

/* ---------- vùng single malt ---------- */
var REGION_OF = {"The Macallan":"speyside","Glenfiddich":"speyside","The Glenlivet":"speyside","The Balvenie":"speyside","Mortlach":"speyside","Aberlour":"speyside","The Singleton":"speyside","Lagavulin":"islay","Bowmore":"islay","Talisker":"island","Highland Park":"island"};
var REGIONS = {speyside:"Speyside", highland:"Highland", islay:"Islay – rượu khói", island:"Island – vùng đảo", lowland:"Lowland", campbeltown:"Campbeltown"};

/* ---------- tiện ích ---------- */
var GIFT_RE = /hộp quà/i;
function fold(s){ return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d"); }
function slug(s){ return fold(s).replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
function abs(u){ return /^https?:/.test(u) ? u : SITE + String(u || "").replace(/^\.?\//, ""); }
function vnd(n){ return n == null ? "Liên hệ" : n.toLocaleString("vi-VN") + "₫"; }
function clip(s, n){ s = String(s || "").replace(/\s+/g, " ").trim(); return s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, "") + "…" : s; }
function price(p){ return p._v ? p._v.price : p.variants[0].price; }
function isGift(p){ return GIFT_RE.test(p.name) || p.variants.some(function(v){ return GIFT_RE.test(v.label); }); }
/* phiên bản hộp quà ưu tiên: mẫu năm mới nhất, sau đó mẫu có ảnh riêng */
function giftVariant(p){
  var best = null, score = -1;
  p.variants.forEach(function(v){
    if (!GIFT_RE.test(v.label)) return;
    var y = +(String(v.label).match(/20\d\d/) || [0])[0], s = y * 10 + (v.img ? 1 : 0);
    if (s > score) { score = s; best = v; }
  });
  return best;
}
/* bản hiển thị dùng phiên bản hộp quà (ảnh + giá) */
function giftView(p){
  if (GIFT_RE.test(p.name)) return p;
  var v = giftVariant(p);
  return v ? Object.assign({}, p, {img: v.img || p.img, _v: v}) : p;
}
/* ảnh nhỏ do tools/thumbs.py tạo: k = "t" (thẻ, rộng 480) hoặc "m" (trang sản phẩm, rộng 800); ảnh tải lên từ quản trị giữ nguyên */
function thumb(u, k){
  u = String(u || "");
  if (/^images\/[^\/]+\.jpg$/.test(u)) return u.replace("images/", "images/" + (k || "t") + "/").replace(/jpg$/, "webp");
  return u.replace(/^images\/cut\/([^\/]+\.webp)$/, "images/cut/s/$1");
}
/* bài viết có nhắc tới sản phẩm (hoặc bản chai thường của hộp quà) */
function postsOf(p){
  var ids = [p.id].concat(p.base || []);
  return POSTS.filter(function(a){ return ids.some(function(i){ return (a.related || []).indexOf(i) >= 0 || a.body.indexOf("[[" + i + "]]") >= 0; }); }).slice(0, 4);
}
function regionOf(p){ return p.sub === "Single Malt" ? (REGION_OF[p.brand] || (p.id === "ballantines-glenburgie-15" ? "speyside" : "")) : ""; }
function money(n){
  if (n >= 1000000) return (n / 1000000).toLocaleString("vi-VN", {maximumFractionDigits: 2}) + " triệu";
  return Math.round(n / 1000).toLocaleString("vi-VN") + " nghìn";
}
function priceName(min, max){
  var i; for (i = 0; i < PRICES.length; i++) if (PRICES[i].min === (min || 0) && PRICES[i].max === max) return PRICES[i].name;
  if (!min) return "Dưới " + money(max);
  if (max == null) return "Trên " + money(min);
  return (min >= 1000000 ? money(min).replace(" triệu", "") : max < 1000000 ? money(min).replace(" nghìn", "") : money(min)) + " – " + money(max);
}

/* ---------- trạng thái danh mục <-> địa chỉ ---------- */
function blank(o){ return Object.assign({cat:"all", brand:"", min:0, max:null, sort:"", q:"", region:"", sub:""}, o || {}); }
var P = [], POSTS = [], byId = {}, postById = {}, brandInfo = {}, subInfo = {}, brandBySlug = {}, subBySlug = {}, catBySlug = {}, priceBySlug = {};
Object.keys(CATS).forEach(function(k){ if (CATS[k].slug) catBySlug[CATS[k].slug] = k; });
PRICES.forEach(function(r){ priceBySlug[r.slug] = r; });
var MIN_PAGE = 2; /* thương hiệu / dòng rượu có từ 2 sản phẩm mới lập trang riêng; 1 sản phẩm thì trang sản phẩm đã đủ */

function group(key){
  var m = {};
  P.forEach(function(p){ var k = p[key]; if (!k) return; var g = m[k] || (m[k] = {n:0, cats:{}}); g.n++; g.cats[p.cat] = 1; });
  Object.keys(m).forEach(function(k){ var c = Object.keys(m[k].cats); m[k].cat = c.length === 1 ? c[0] : ""; });
  return m;
}
function use(list, posts){
  P = list || []; if (posts) POSTS = posts;
  byId = {}; postById = {}; brandBySlug = {}; subBySlug = {};
  P.forEach(function(p){ byId[p.id] = p; });
  POSTS.forEach(function(a){ postById[a.id] = a; });
  brandInfo = group("brand"); subInfo = group("sub");
  ["Vang đỏ", "Vang đỏ & trắng"].forEach(function(s){ if (subInfo[s]) subInfo[s].n = 0; }); /* gần trùng danh mục Rượu vang đỏ -> không lập trang riêng */
  Object.keys(brandInfo).forEach(function(b){ brandBySlug[slug(b)] = b; });
  Object.keys(subInfo).forEach(function(s){ subBySlug[slug(s)] = s; });
}
function hasPage(info, k){ return !!(info[k] && info[k].n >= MIN_PAGE); }
function onlyIn(info, k, cat){ return cat === "all" || info[k].cat === cat; }

function filter(st, wish){
  var L = P.filter(function(p){
    if (st.cat === "gift") { if (!isGift(p)) return false; }
    else if (st.cat === "wish") { if ((wish || []).indexOf(p.id) < 0) return false; }
    else if (st.cat === "rare") { if (!(price(p) >= 5000000)) return false; }
    else if (st.cat !== "all" && p.cat !== st.cat) return false;
    if (st.brand && st.brand.split("|").indexOf(p.brand) < 0) return false;
    if (st.region && regionOf(p) !== st.region) return false;
    if (st.sub && p.sub !== st.sub) return false;
    if (st.min || st.max != null) {
      var m = st.cat === "gift" ? price(giftView(p)) : price(p);
      if (m == null || m < (st.min || 0) || (st.max != null && m > st.max)) return false;
    }
    return true;
  });
  return L;
}

function url(st){
  var s = blank(st), base;
  if (s.brand && hasPage(brandInfo, s.brand) && onlyIn(brandInfo, s.brand, s.cat)) { base = "thuong-hieu/" + slug(s.brand); s.brand = ""; s.cat = "all"; }
  else if (s.region && (s.cat === "all" || s.cat === "whisky")) { base = "vung/" + s.region; s.region = ""; s.cat = "all"; }
  else if (s.sub && hasPage(subInfo, s.sub) && onlyIn(subInfo, s.sub, s.cat)) { base = "loai/" + slug(s.sub); s.sub = ""; s.cat = "all"; }
  else if (s.cat !== "all" && CATS[s.cat] && CATS[s.cat].slug) { base = "danh-muc/" + CATS[s.cat].slug; s.cat = "all"; }
  else {
    var pr = !s.q && !s.brand && !s.sub && !s.region && s.cat === "all" && PRICES.filter(function(r){ return r.min === (s.min || 0) && r.max === s.max; })[0];
    if (pr) { base = "muc-gia/" + pr.slug; s.min = 0; s.max = null; }
    else base = "danh-muc/" + CATS.all.slug;
  }
  var q = [], add = function(k, v){ q.push(k + "=" + encodeURIComponent(v)); };
  if (s.q) add("q", s.q);
  if (s.cat === "wish") add("dm", "wish");
  if (s.brand) add("th", s.brand);
  if (s.region) add("vung", s.region);
  if (s.sub) add("loai", s.sub);
  if (s.min || s.max != null) add("gia", (s.min || 0) + "-" + (s.max == null ? "" : s.max));
  if (s.sort) add("xep", s.sort);
  return base + ".html" + (q.length ? "?" + q.join("&") : "");
}
function productUrl(id){ return "sp/" + id + ".html"; }
function postUrl(id){ return "tin-tuc/" + id + ".html"; }

/* đường dẫn (tính từ gốc web) -> trang cần hiện */
function parse(path, search){
  path = String(path || "").replace(/^\/+/, "").replace(/(^|\/)index\.html$/, "$1").replace(/\.html$/, "");
  if (!path) return {view:"home"};
  if (path === "tin-tuc" || path === "tin-tuc/") return {view:"blog"};
  var m = path.match(/^([a-z-]+)\/([^\/]+)$/);
  if (!m) return {view:"missing"};
  var dir = m[1], k = m[2], st = null;
  if (dir === "sp") return byId[k] ? {view:"product", id:k} : {view:"missing", id:k};
  if (dir === "tin-tuc") return postById[k] ? {view:"post", id:k} : {view:"missing"};
  if (dir === "danh-muc" && catBySlug[k]) st = blank({cat:catBySlug[k]});
  if (dir === "thuong-hieu" && brandBySlug[k]) st = blank({brand:brandBySlug[k]});
  if (dir === "loai" && subBySlug[k]) st = blank({sub:subBySlug[k]});
  if (dir === "vung" && REGIONS[k]) st = blank({cat:"whisky", region:k});
  if (dir === "muc-gia" && priceBySlug[k]) st = blank({min:priceBySlug[k].min, max:priceBySlug[k].max});
  if (!st) return {view:"missing"};
  var g = {};
  String(search || "").replace(/^\?/, "").split("&").forEach(function(kv){
    var i = kv.indexOf("="); if (i < 1) return;
    try { g[kv.slice(0, i)] = decodeURIComponent(kv.slice(i + 1).replace(/\+/g, " ")); } catch(e) {}
  });
  if (g.q) st.q = g.q.slice(0, 80);
  if (g.dm === "wish") st.cat = "wish";
  if (g.th) st.brand = g.th;
  if (REGIONS[g.vung]) st.region = g.vung;
  if (g.loai) st.sub = g.loai;
  var r = /^(\d{1,12})-(\d{0,12})$/.exec(g.gia || "");
  if (r) { st.min = +r[1]; st.max = r[2] === "" ? null : +r[2]; }
  if (/^(asc|desc|name)$/.test(g.xep || "")) st.sort = g.xep;
  return {view:"catalog", st:st};
}

/* ---------- tên trang danh mục ---------- */
function brandName(b){ return b.split("|")[0]; }
function titleOf(st){
  if (st.q) return "Kết quả tìm “" + st.q + "”" + (st.min || st.max != null ? " · " + priceName(st.min, st.max).toLowerCase() : "");
  var t;
  if (st.brand) t = (st.cat === "gift" ? "Hộp quà " : st.cat === "rare" ? "Old & Rare – " : "Rượu ") + brandName(st.brand);
  else if (st.region) t = "Single malt vùng " + REGIONS[st.region].split(" – ")[0];
  else if (st.sub) t = st.sub;
  else if (st.cat === "all" && (st.min || st.max != null)) return "Rượu ngoại " + priceName(st.min, st.max).toLowerCase();
  else t = (CATS[st.cat] || CATS.all).h1;
  return t + (st.min || st.max != null ? " " + priceName(st.min, st.max).toLowerCase() : "");
}
function range(L){
  var a = L.map(price).filter(function(n){ return n != null; });
  return a.length ? {lo:Math.min.apply(null, a), hi:Math.max.apply(null, a)} : null;
}
function shown(st, wish){ var L = filter(st, wish); return st.cat === "gift" ? L.map(giftView) : L; }

/* đoạn giới thiệu cuối trang danh mục: mảng câu chữ thuần */
function introOf(st){
  if (st.q || st.cat === "wish") return [];
  var C = (typeof window !== "undefined" && window.VL_CONTENT) || {}, L = shown(st), r = range(L), out = [];
  if (st.brand && st.cat !== "gift") { if (C.brands && C.brands[brandName(st.brand)]) out.push(C.brands[brandName(st.brand)]); }
  else if (st.region) { if (C.regions && C.regions[st.region]) out.push(C.regions[st.region].replace(/^Chai rượu đến từ /, "Single malt trong mục này đến từ ")); }
  else if (st.sub) { var s = C.subs && C.subs[st.sub]; if (s) out.push(s.about, s.pair); }
  else if (st.cat === "all" && (st.min || st.max != null)) {
    var by = {}; L.forEach(function(p){ by[p.cat] = (by[p.cat] || 0) + 1; });
    var parts = Object.keys(by).sort(function(a, b){ return by[b] - by[a]; }).map(function(k){ return by[k] + " " + CATS[k].name.toLowerCase(); });
    if (L.length) out.push("Trong khoảng giá này Vĩnh Lợi có " + L.length + " sản phẩm: " + parts.join(", ") + ". Giá đã niêm yết trên từng chai, có thể lọc tiếp theo thương hiệu hoặc danh mục.");
    out.push("Muốn biếu tặng, hãy xem thêm mục hộp quà rượu Tết. Cần tư vấn trong đúng ngân sách, đặt hàng trên web hoặc liên hệ Zalo, Vĩnh Lợi sẽ gọi lại.");
  }
  else out = (CATS[st.cat] || CATS.all).intro.slice();
  if (r && L.length > 1 && (st.brand || st.region || st.sub)) out.push("Vĩnh Lợi hiện có " + L.length + " sản phẩm " + titleOf(st).replace(/^Rượu /, "") + ", giá từ " + vnd(r.lo) + " đến " + vnd(r.hi) + ".");
  return out;
}

/* phần hướng dẫn chọn quà của trang Quà Tết: số lượng và giá lấy thẳng từ danh mục nên luôn đúng */
function esc(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"}[c]; }); }
function onlyGift(st){ return st.cat === "gift" && !st.q && !st.brand && !st.region && !st.sub && !st.min && st.max == null; }
function guideHtml(st){
  if (!onlyGift(st)) return "";
  var L = shown(st), r = range(L), y = TET.year, by = {}, h = "";
  if (!r) return "";
  h += "<h2>Chọn quà Tết " + y + " theo ngân sách</h2><ul>" + [[0,1e6],[1e6,2e6],[2e6,3e6],[3e6,5e6],[5e6,null]].map(function(b){
    var s = blank({cat:"gift", min:b[0], max:b[1]}), G = shown(s), seen = {}, pick;
    if (!G.length) return "";
    pick = G.filter(function(p){ return price(p) !== b[1] && !seen[p.brand] && (seen[p.brand] = 1); }).slice(0, 4);
    return "<li><b>" + priceName(b[0], b[1]) + ":</b> " + pick.map(function(p){ return '<a href="' + productUrl(p.id) + '">' + esc(p.name) + "</a> (" + vnd(price(p)) + ")"; }).join(", ") + '. <a href="' + esc(url(s)) + '">Xem cả ' + G.length + " hộp quà</a></li>";
  }).join("") + "</ul>";
  L.forEach(function(p){ if (p.brand) by[p.brand] = (by[p.brand] || 0) + 1; });
  h += "<h2>Hộp quà Tết theo thương hiệu</h2><nav class=\"links-row\">" + Object.keys(by).sort(function(a, b){ return by[b] - by[a]; }).map(function(b){ return '<a href="' + esc(url(blank({cat:"gift", brand:b}))) + '">Hộp quà ' + esc(b) + " (" + by[b] + ")</a>"; }).join("") + "</nav>";
  h += "<h2>Câu hỏi thường gặp</h2>" +
    "<h3>Hộp quà rượu Tết " + y + " giá bao nhiêu?</h3><p>Vĩnh Lợi có " + L.length + " mẫu hộp quà, giá từ " + vnd(r.lo) + " đến " + vnd(r.hi) + ". Giá trên từng sản phẩm đã là giá của phiên bản hộp quà.</p>" +
    "<h3>Có gói quà, kèm thiệp và giao tận nơi không?</h3><p>Có. Vĩnh Lợi nhận gói quà, kèm thiệp và giao tận nơi theo yêu cầu, bạn ghi lời chúc và địa chỉ người nhận vào ô ghi chú khi đặt hàng.</p>" +
    "<h3>Mua quà Tết số lượng lớn cho công ty thì đặt thế nào?</h3><p>Chọn mẫu, nhập số lượng và ghi yêu cầu xuất hoá đơn VAT vào ghi chú, Vĩnh Lợi sẽ gọi lại báo giá.</p>" +
    "<h3>Tết " + TET.name + " " + y + " là ngày nào?</h3><p>Mùng 1 Tết " + TET.name + " rơi vào " + TET.day + ". Bạn nên đặt sớm để có đủ mẫu lựa chọn và kịp thời gian giao quà.</p>";
  if (postById["chon-ruou-bieu-tet"]) h += '<p>Xem thêm: <a href="' + postUrl("chon-ruou-bieu-tet") + '">' + esc(postById["chon-ruou-bieu-tet"].title) + "</a></p>";
  return '<section class="panel cat-intro guide">' + h + "</section>";
}

/* ---------- thẻ meta + schema ---------- */
function crumbLd(items){ return {"@type":"BreadcrumbList", itemListElement: items.map(function(it, i){ return {"@type":"ListItem", position:i + 1, name:it[0], item:abs(it[1])}; })}; }
/* đường dẫn phân cấp của sản phẩm: Trang chủ › Danh mục › Thương hiệu › Sản phẩm */
function productCrumbs(p){
  var c = [["Trang chủ", ""], [(CATS[p.cat] || CATS.all).name, url({cat:p.cat})]];
  if (p.brand && hasPage(brandInfo, p.brand)) c.push([p.brand, url({brand:p.brand})]);
  c.push([p.name, productUrl(p.id)]);
  return c;
}
/* Google cắt tiêu đề dài: lấy mẫu đầu tiên vừa khoảng 65 ký tự */
function fitTitle(L){ return L.filter(function(t){ return t.length <= 65; })[0] || L[L.length - 1]; }
function productMeta(p){
  var pr = p.variants[0].price, u = productUrl(p.id), seller = {"@type":"Organization", name:STORE}, offers = p.variants.filter(function(v){ return v.price != null; });
  var prices = offers.map(function(v){ return v.price; });
  var pics = (p.gallery && p.gallery.length ? p.gallery : [p.img]).filter(function(x){ return x && x.indexOf("fs:") !== 0; }).map(abs);
  var gia = pr != null ? " – giá " + vnd(pr) : "", d = p.name + (pr != null ? " giá " + vnd(pr) : "") + ". " + p.desc;
  if (d.length < 115) d += " Hàng nhập khẩu chính ngạch, giao tận nơi.";
  return {title:fitTitle([p.name + " chính hãng" + gia + " | " + STORE, p.name + " chính hãng" + gia, p.name + gia]), url:u, type:"product",
    image: p.img && p.img.indexOf("fs:") !== 0 ? p.img : "", desc:clip(d, 158),
    ld:{"@context":"https://schema.org", "@graph":[
      {"@type":"Product", name:p.name, sku:p.id, description:p.desc, image:pics.length ? pics : undefined, brand:p.brand ? {"@type":"Brand", name:p.brand} : undefined, category:p.sub, url:abs(u),
        offers: !offers.length ? undefined : offers.length === 1
          ? {"@type":"Offer", priceCurrency:"VND", price:prices[0], availability:"https://schema.org/InStock", itemCondition:"https://schema.org/NewCondition", url:abs(u), seller:seller}
          : {"@type":"AggregateOffer", priceCurrency:"VND", lowPrice:Math.min.apply(null, prices), highPrice:Math.max.apply(null, prices), offerCount:offers.length, availability:"https://schema.org/InStock", url:abs(u), seller:seller}},
      crumbLd(productCrumbs(p))]}};
}
function postMeta(a){
  var c = byId[a.cover], u = postUrl(a.id), im = c && c.img && c.img.indexOf("fs:") !== 0 ? c.img : "";
  return {title:fitTitle([a.title + " | " + STORE, a.title]), url:u, desc:clip(a.excerpt, 158), image:im, type:"article",
    ld:{"@context":"https://schema.org", "@graph":[
      {"@type":"BlogPosting", headline:a.title, description:a.excerpt, datePublished:a.date, dateModified:a.date, image:abs(im || "assets/og-cover.jpg"), mainEntityOfPage:abs(u),
        author:{"@type":"Organization", name:STORE}, publisher:{"@type":"Organization", name:STORE, logo:{"@type":"ImageObject", url:abs("assets/logo-emblem-navy.png")}}},
      crumbLd([["Trang chủ", ""], ["Tin tức", "tin-tuc/"], [a.title, u]])]}};
}
function catalogMeta(st){
  var L = shown(st), r = range(L), t = titleOf(st), u = url(Object.assign({}, st, {sort:""})), page = u.split("?")[0], from = r ? ", giá từ " + vnd(r.lo) : "";
  var kw = st.brand || st.region || st.sub ? t : st.cat === "all" && (st.min || st.max != null) ? t : (CATS[st.cat] || CATS.all).kw;
  var lead = introOf(st)[0] || "", tet = onlyGift(st) && r, cover = tet && (byId["chivas-18-gold-hop-qua"] || L[0]);
  return {title:tet ? "Quà Tết " + TET.year + ": Hộp quà rượu ngoại biếu Tết | " + STORE : (st.q || st.cat === "wish" ? t : t + (t.length < 34 ? " chính hãng, giá tốt" : " chính hãng")) + " | " + STORE, url:page, type:"website", image:cover && cover.img && cover.img.indexOf("fs:") !== 0 ? cover.img : "",
    desc:clip(tet ? "Quà Tết " + TET.year + ": " + L.length + " hộp quà rượu Chivas, Johnnie Walker, Macallan, Hennessy, giá từ " + vnd(r.lo) + ". Nhận gói quà, kèm thiệp, giao tận nơi." : st.q || st.cat === "wish" ? t + " tại " + STORE + "." : "Bảng giá " + kw.replace(/^(Rượu|Vang|Set|Whisky) /, function(m){ return m.toLowerCase(); }) + " tại " + STORE + ": " + L.length + " sản phẩm" + from + ". " + lead, 158),
    noindex: !!st.q || st.cat === "wish",
    ld: st.q || st.cat === "wish" ? null : {"@context":"https://schema.org", "@graph":[
      {"@type":"CollectionPage", name:t, url:abs(page), isPartOf:{"@type":"WebSite", name:STORE, url:SITE},
        mainEntity:{"@type":"ItemList", numberOfItems:L.length, itemListElement:L.slice(0, 50).map(function(p, i){ return {"@type":"ListItem", position:i + 1, name:p.name, url:abs(productUrl(p.id))}; })}},
      crumbLd([["Trang chủ", ""], [t, page]])]}};
}
var HOME = {title:"Rượu Vĩnh Lợi – Whisky, Cognac, Vang nhập khẩu chính hãng", url:"", type:"website", image:"", ld:null,
  desc:"Rượu ngoại nhập khẩu chính ngạch từ 1990: whisky Macallan, Chivas, Hibiki, cognac Hennessy, vang Pháp, Ý, Chile và hộp quà Tết. Giá niêm yết, giao tận nơi."};
function blogMeta(){
  return {title:"Tin tức & kiến thức về rượu | " + STORE, url:"tin-tuc/", type:"website", image:"",
    desc:"Kiến thức whisky, cognac, rượu vang: cách đọc nhãn, phân biệt dòng rượu, thưởng thức và chọn quà biếu Tết.",
    ld:{"@context":"https://schema.org", "@type":"Blog", name:"Tin tức & kiến thức – " + STORE, url:abs("tin-tuc/"),
      blogPost:POSTS.map(function(a){ return {"@type":"BlogPosting", headline:a.title, url:abs(postUrl(a.id)), datePublished:a.date}; })}};
}
function meta(r){
  if (r.view === "product") return productMeta(byId[r.id]);
  if (r.view === "post") return postMeta(postById[r.id]);
  if (r.view === "blog") return blogMeta();
  if (r.view === "catalog") return catalogMeta(r.st);
  if (r.view === "missing") return Object.assign({}, HOME, {title:"Không tìm thấy trang | " + STORE, noindex:true});
  return HOME;
}

/* ---------- danh sách trang đích (danh mục, dòng rượu, vùng, thương hiệu, mức giá) ---------- */
function landings(){
  var out = [];
  var push = function(kind, name, st){ var n = filter(st).length; if (n) out.push({kind:kind, name:name, st:st, url:url(st), n:n}); };
  ["all","whisky","cognac","red","white","sparkling","spirits","liqueur","other","gift","rare"].forEach(function(k){ push("cat", CATS[k].name, blank({cat:k})); });
  Object.keys(subInfo).filter(function(s){ return hasPage(subInfo, s) && !Object.keys(CATS).some(function(k){ return CATS[k].slug && slug(CATS[k].name) === slug(s); }) && !(subInfo[s].cat && subInfo[s].n === filter(blank({cat:subInfo[s].cat})).length); })
    .forEach(function(s){ push("sub", s, blank({sub:s})); });
  Object.keys(REGIONS).forEach(function(k){ push("region", "Single malt " + REGIONS[k].split(" – ")[0], blank({cat:"whisky", region:k})); });
  Object.keys(brandInfo).filter(function(b){ return hasPage(brandInfo, b); }).sort(function(a, b){ return brandInfo[b].n - brandInfo[a].n; }).forEach(function(b){ push("brand", b, blank({brand:b})); });
  PRICES.forEach(function(r){ push("price", r.name, blank({min:r.min, max:r.max})); });
  return out;
}

window.VL_ROUTES = {SITE:SITE, TET:TET, guideHtml:guideHtml, CATS:CATS, PRICES:PRICES, REGIONS:REGIONS, GIFT_RE:GIFT_RE, use:use, blank:blank, url:url, parse:parse, filter:filter, meta:meta, landings:landings,
  productUrl:productUrl, postUrl:postUrl, productCrumbs:productCrumbs, titleOf:titleOf, introOf:introOf, priceName:priceName, money:money, shown:shown,
  fold:fold, slug:slug, abs:abs, thumb:thumb, postsOf:postsOf, vnd:vnd, clip:clip, price:price, isGift:isGift, giftVariant:giftVariant, giftView:giftView, regionOf:regionOf,
  brandCount:function(b){ return brandInfo[b] ? brandInfo[b].n : 0; }};
})();
