/* Kết nối Firebase (dùng chung dự án shopvinhloi) cho website công khai – không cần đăng nhập.
 * - Đọc cấu hình từ /__/firebase/init.json (có sẵn khi web chạy trên Firebase Hosting cùng dự án)
 *   hoặc từ window.VL_FIREBASE (file assets/firebase-config.js nếu tự khai báo).
 * - Đọc danh mục sản phẩm đã xuất bản: collection web_products (công khai).
 * - Ghi lượt xem / click: collection web_events (chỉ được tạo mới, không đọc được từ web).
 * - Nhận đơn đặt hàng: collection web_orders (khách chỉ tạo mới, chỉ quản trị đọc được).
 * Không có cấu hình -> web chạy bằng dữ liệu tĩnh như cũ, không ghi thống kê. */
(function(){
  var cfgP = null, SID = Math.random().toString(36).slice(2, 10);
  function config(){
    if (cfgP) return cfgP;
    var saved = null; try { saved = JSON.parse(localStorage.getItem("vl-fb-config")); } catch(e) {}
    cfgP = (window.VL_FIREBASE || saved ? Promise.resolve(window.VL_FIREBASE || saved)
      : fetch("/__/firebase/init.json", {cache:"force-cache"}).then(function(r){ if (!r.ok) throw 0; return r.json(); }))
      .then(function(c){ return c && c.projectId && c.apiKey ? c : null; }).catch(function(){ return null; });
    return cfgP;
  }
  function base(c){ return "https://firestore.googleapis.com/v1/projects/" + c.projectId + "/databases/(default)/documents"; }
  /* chuyển đổi kiểu dữ liệu Firestore REST <-> JS */
  function fromV(v){
    if (!v) return null;
    if ("stringValue" in v) return v.stringValue;
    if ("integerValue" in v) return Number(v.integerValue);
    if ("doubleValue" in v) return v.doubleValue;
    if ("booleanValue" in v) return v.booleanValue;
    if ("nullValue" in v) return null;
    if ("timestampValue" in v) return v.timestampValue;
    if ("arrayValue" in v) return (v.arrayValue.values || []).map(fromV);
    if ("mapValue" in v) { var o = {}, f = v.mapValue.fields || {}; for (var k in f) o[k] = fromV(f[k]); return o; }
    return null;
  }
  function toV(x){
    if (x === null || x === undefined) return {nullValue:null};
    if (typeof x === "boolean") return {booleanValue:x};
    if (typeof x === "number") return Number.isInteger(x) ? {integerValue:String(x)} : {doubleValue:x};
    if (typeof x === "string") return {stringValue:x};
    if (Array.isArray(x)) return {arrayValue:{values:x.map(toV)}};
    var f = {}; for (var k in x) if (x[k] !== undefined) f[k] = toV(x[k]); return {mapValue:{fields:f}};
  }
  /* cả danh mục nằm trong MỘT bản ghi web_meta/catalog (field json) -> mỗi lượt khách chỉ tốn 1 lượt đọc */
  function loadProducts(){
    return config().then(function(c){
      if (!c) return null;
      return fetch(base(c) + "/web_meta/catalog?key=" + c.apiKey)
        .then(function(r){ if (!r.ok) throw 0; return r.json(); })
        .then(function(d){
          var L = JSON.parse((d.fields && d.fields.json && d.fields.json.stringValue) || "[]").filter(function(p){ return p && !p.hidden; });
          return L.length ? L.sort(function(a, b){ return (a.order || 0) - (b.order || 0); }) : null;
        }).catch(function(){ return null; });
    });
  }
  /* ảnh do quản trị tải lên được lưu trong web_images/<id> (field data = data URL WebP) */
  var imgCache = {};
  function image(id){
    if (imgCache[id]) return imgCache[id];
    imgCache[id] = config().then(function(c){
      if (!c) return null;
      return fetch(base(c) + "/web_images/" + encodeURIComponent(id) + "?key=" + c.apiKey).then(function(r){ return r.ok ? r.json() : null; })
        .then(function(d){ return d && d.fields && d.fields.data ? d.fields.data.stringValue : null; });
    }).catch(function(){ return null; });
    return imgCache[id];
  }
  /* ghi sự kiện thống kê */
  var dev = /Mobi|Android|iPhone/i.test(navigator.userAgent) ? "mobile" : "desktop";
  var ref = (function(){ try { var h = document.referrer ? new URL(document.referrer).hostname : ""; return h === location.hostname ? "" : h.replace(/^www\./, ""); } catch(e){ return ""; } })();
  function track(type, data){
    config().then(function(c){
      if (!c) return;
      var doc = Object.assign({t:type, ts:new Date().toISOString(), sid:SID, dev:dev}, data || {});
      if (type === "visit") doc.ref = ref || "(trực tiếp)";
      fetch(base(c) + "/web_events?key=" + c.apiKey, {method:"POST", keepalive:true, headers:{"Content-Type":"application/json"},
        body:JSON.stringify({fields:toV(doc).mapValue.fields})}).catch(function(){});
    });
  }
  /* ---------- đơn hàng: collection web_orders (khách chỉ được tạo mới; chỉ quản trị đọc được) ---------- */
  function rnd(n){ var A = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ", b = new Uint8Array(n), s = ""; crypto.getRandomValues(b); for (var i = 0; i < n; i++) s += A[b[i] % A.length]; return s; }
  function post(url, body, ms){
    var ac = window.AbortController ? new AbortController() : null, t = setTimeout(function(){ if (ac) ac.abort(); }, ms);
    return fetch(url, {method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(body), signal:ac ? ac.signal : undefined})
      .then(function(r){ clearTimeout(t); return r; }, function(e){ clearTimeout(t); throw e; });
  }
  /* trả về mã đơn; lỗi mạng thì thử lại 1 lần với đúng mã đó nên không bao giờ tạo trùng đơn */
  function placeOrder(o){
    return config().then(function(c){
      if (!c) throw new Error("no-config");
      var d = new Date(), two = function(n){ return (n < 10 ? "0" : "") + n; };
      var code = "VL" + two(d.getDate()) + two(d.getMonth() + 1) + "-" + rnd(4), id = d.toISOString().slice(0, 10).replace(/-/g, "") + "-" + code + "-" + rnd(6);
      var doc = {code:code, status:"new", dev:dev, name:o.name, phone:o.phone, addr:o.addr || "", note:o.note || "", items:o.items, total:o.total, n:o.n, contact:!!o.contact};
      var url = base(c) + ":commit?key=" + c.apiKey;
      var body = {writes:[{update:{name:"projects/" + c.projectId + "/databases/(default)/documents/web_orders/" + id, fields:toV(doc).mapValue.fields},
        updateTransforms:[{fieldPath:"at", setToServerValue:"REQUEST_TIME"}], currentDocument:{exists:false}}]};
      var send = function(again){
        return post(url, body, 12000).then(function(r){
          if (r.ok || r.status === 409) return code; /* 409: lần gửi trước đã ghi được */
          if (r.status >= 500 && !again) return send(true);
          throw new Error("http " + r.status);
        }, function(e){ if (again) throw e; return send(true); });
      };
      return send(false).then(function(){ notify(c, Object.assign({at:d.toISOString()}, doc)); return code; });
    });
  }
  /* báo đơn mới qua email/Telegram: địa chỉ Google Apps Script khai báo trong Admin › Cài đặt (web_meta/config, field notifyUrl) */
  function notify(c, doc){
    fetch(base(c) + "/web_meta/config?key=" + c.apiKey).then(function(r){ return r.ok ? r.json() : null; }).then(function(d){
      var u = d && d.fields && d.fields.notifyUrl && d.fields.notifyUrl.stringValue;
      if (u && /^https:\/\/script\.google\.com\//.test(u)) return fetch(u, {method:"POST", mode:"no-cors", keepalive:true, headers:{"Content-Type":"text/plain;charset=utf-8"}, body:JSON.stringify(doc)});
    }).catch(function(){});
  }
  window.VLCloud = {config:config, loadProducts:loadProducts, image:image, track:track, placeOrder:placeOrder, fromV:fromV, toV:toV};
})();
