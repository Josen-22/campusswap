const App = (() => {
  /* ══════════════════════════════════════════════
     STORAGE & DEFAULT DATA
     ══════════════════════════════════════════════ */
  const STORAGE = {
    products: "campusswap_products_v1",
    orders: "campusswap_orders_v1",
    me: "campusswap_me_v1",
    chats: "campusswap_chats_v1",
    offers: "campusswap_offers_v1",
    ratings: "campusswap_ratings_v1",
    wants: "campusswap_wants_v1",
  };

  const DefaultData = {
    me: { campus: "宝山校区", verified: true, creditScore: 92, name: "同学A" },
    products: [
      { id: "p_3001", title: "台式电脑主机+显示器 全套", category: "数码电子", price: 850, condition: "8成新", campus: "宝山校区", pickupOnly: true, imageUrl: "./assets/products/desktop.jpg", imageUrls: ["./assets/products/desktop.jpg"], description: "大二配的台式机，用了快两年，性能稳定无暗病。配置：i5-12400F + GTX 1660 Super + 16G DDR4 + 512G固态，带一台23.8寸1080P显示器。打LOL、CSGO、原神全高画质无压力，日常写代码跑MATLAB也很流畅。送键盘鼠标套装和一根网线。唯一小问题是机箱前置USB有一个口接触不太好，其他一切正常。毕业了换笔记本所以出掉，欢迎上门试机。", seller: { name: "小刘", verified: true, creditScore: 91 }, aiPriceRange: { min: 700, max: 1000 }, status: "available" },
      { id: "p_3002", title: "大容量笔袋（可装40+支笔）", category: "生活用品", price: 8, condition: "9成新", campus: "延长校区", pickupOnly: true, imageUrl: "./assets/products/pencil_case.jpg", imageUrls: ["./assets/products/pencil_case.jpg"], description: "考研时候买的，展开能装40多支笔+尺子+橡皮+便利贴，分区收纳设计很合理。用了不到三个月就上岸了，成色几乎全新。外层帆布材质耐磨耐脏，拉链顺滑不卡。展开尺寸大约22×14cm，折叠后和普通笔袋一样大。现在用不上了，8块钱随便出。", seller: { name: "小周", verified: false, creditScore: 75 }, aiPriceRange: { min: 5, max: 12 }, status: "available" },
      { id: "p_3003", title: "工程制图（第四版）教材", category: "教材资料", price: 12, condition: "7成新", campus: "宝山校区", pickupOnly: true, imageUrl: "./assets/products/engineering_drawing.jpg", imageUrls: ["./assets/products/engineering_drawing.jpg"], description: "大一下买的必修课教材，上完课就放书架了。封面有正常使用磨损，内页有少量铅笔笔记（画图辅助线之类的），可以擦掉。有几页的习题用中性笔写了答案。后面几章全新没翻过。原价36元，现在12块出。买就送我自己总结的考试重点（一张A4纸），期末复习够用了。", seller: { name: "小吴", verified: true, creditScore: 85 }, aiPriceRange: { min: 8, max: 18 }, status: "available" },
      { id: "p_3004", title: "A5活页笔记本（6孔 可替换内芯）", category: "生活用品", price: 10, condition: "95新", campus: "延长校区", pickupOnly: true, imageUrl: "./assets/products/notebook.jpg", imageUrls: ["./assets/products/notebook.jpg"], description: "开学冲动消费买的，结果根本没用过几次，成色95新。A5大小携带方便，封面是深灰色PU皮，手感很好。6孔活页设计，内芯可以自己替换。送全新未拆的横线内芯一包（50页）。做课堂笔记、会议记录、写日记都很合适。", seller: { name: "小郑", verified: false, creditScore: 70 }, aiPriceRange: { min: 6, max: 15 }, status: "available" },
      { id: "p_3005", title: "联想小新Pro 14 2023款", category: "数码电子", price: 3200, condition: "9成新", campus: "宝山校区", pickupOnly: true, imageUrl: "./assets/products/laptop.jpg", imageUrls: ["./assets/products/laptop.jpg"], description: "去年7月京东自营购入，有电子发票，保修到明年7月。锐龙R7-7840HS + 16G内存 + 1T固态，14寸2.8K屏120Hz高刷。平时主要用来看网课写论文，不玩游戏所以电池损耗很小（健康度96%）。机身无磕碰无划痕，屏幕完美，键盘无油光。原装65W Type-C充电器、包装盒都在。送一个笔记本支架。毕业换MacBook所以出掉，诚意可议价。", seller: { name: "小刘", verified: true, creditScore: 91 }, aiPriceRange: { min: 2800, max: 3600 }, status: "available" },
    ],
  };

  const ConditionRank = { "7成新": 7, "8成新": 8, "9成新": 9, "95新": 10, "全新": 11 };
  const PickupPoints = {
    宝山校区: ["一食堂门口", "快递驿站", "图书馆南门", "宿舍区服务点"],
    延长校区: ["操场入口", "快递驿站", "教学楼门口", "宿舍区服务点"],
  };
  const OrderStatus = { pending_payment: "待付款", pending_pickup: "待自提", pending_inspection: "待验货", completed: "已完成" };
  const OrderSteps = ["pending_payment", "pending_pickup", "pending_inspection", "completed"];
  const ProductStatusLabel = { available: "在售", reserved: "已预订", sold: "已售出" };
  const MAX_IMAGES = 9;
  const MIN_IMAGES = 1;

  const CategoryImage = {
    教材资料: "./assets/categories/textbook.svg", 数码电子: "./assets/categories/digital.svg",
    宿舍电器: "./assets/categories/appliance.svg", 生活用品: "./assets/categories/daily.svg", 其他: "./assets/categories/daily.svg",
  };
  const CategoryIcons = { 教材资料: "📚", 数码电子: "💻", 宿舍电器: "🔌", 生活用品: "🏠", 其他: "📦" };
  const ProductFallbackById = {};

  /* ══════════════════════════════════════════════
     GENERIC HELPERS
     ══════════════════════════════════════════════ */
  const qs = (sel, root = document) => root.querySelector(sel);
  const qsa = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const getQuery = () => { const sp = new URLSearchParams(window.location.search); const obj = {}; for (const [k, v] of sp.entries()) obj[k] = v; return obj; };
  const readJson = (key) => { try { const raw = localStorage.getItem(key); if (!raw) return null; return JSON.parse(raw); } catch { return null; } };
  const writeJson = (key, v) => { localStorage.setItem(key, JSON.stringify(v)); };
  const nextId = (p) => `${p}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  const money = (n) => `¥${Number(n).toFixed(0)}`;
  const escapeHtml = (s) => String(s).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#039;");
  const conditionTagClass = (c) => { const r = ConditionRank[c] ?? 0; if (r >= 9) return "ok"; if (r >= 8) return "warn"; return ""; };
  const productImageSrc = (p) => p.imageUrl || CategoryImage[p.category] || "";
  const productFallbackSrc = (p) => ProductFallbackById[p.id] || CategoryImage[p.category] || "";
  const formatChatTime = (iso) => { if (!iso) return ""; const d = new Date(iso), now = new Date(); const m = Math.floor((now - d) / 60000); if (m < 1) return "刚刚"; if (m < 60) return `${m}分钟前`; const h = Math.floor(m / 60); if (h < 24) return `${h}小时前`; const day = Math.floor(h / 24); if (day < 7) return `${day}天前`; return `${d.getMonth() + 1}/${d.getDate()}`; };
  const shuffle = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  const toast = (msg) => {
    const el = qs("#toast"); if (!el) { alert(msg); return; }
    el.textContent = msg; el.classList.add("show"); window.clearTimeout(el.__t);
    el.__t = window.setTimeout(() => el.classList.remove("show"), 2200);
  };

  const activeNav = () => {
    const page = document.body?.dataset?.page;
    qsa("[data-nav]").forEach((a) => { if (a.dataset.nav === page) a.classList.add("active"); else a.classList.remove("active"); });
  };

  const coverBadge = (p) => {
    const t = []; if (p.seller?.verified) t.push("同校认证"); if (p.pickupOnly) t.push("自提优先"); return t.length ? t.join(" · ") : "同校交易";
  };

  const readImageFileAsDataUrl = (file) => new Promise((resolve, reject) => {
    if (!file || !file.type?.startsWith?.("image/")) { reject(new Error("请选择图片文件")); return; }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("图片读取失败"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("图片解码失败"));
      img.onload = () => {
        const maxSide = 1280, scale = Math.min(1, maxSide / Math.max(img.width || 1, img.height || 1));
        const w = Math.max(1, Math.round(img.width * scale)), h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement("canvas"); canvas.width = w; canvas.height = h;
        const ctx = canvas.getContext("2d");
        if (!ctx) { resolve(reader.result); return; }
        ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, w, h); ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL("image/jpeg", 0.86));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });

  /* ══════════════════════════════════════════════
     DATA ACCESS
     ══════════════════════════════════════════════ */
  const getMe = () => readJson(STORAGE.me) ?? DefaultData.me;
  const setMe = (m) => writeJson(STORAGE.me, m);

  const normalizeProduct = (p) => {
    if (!p.status) p.status = "available";
    if (!p.imageUrls || !Array.isArray(p.imageUrls) || !p.imageUrls.length) p.imageUrls = p.imageUrl ? [p.imageUrl] : [];
    if (!p.imageUrl && p.imageUrls.length) p.imageUrl = p.imageUrls[0];
    return p;
  };

  const getProducts = () => {
    const stored = readJson(STORAGE.products);
    const base = Array.isArray(stored) && stored.length ? stored : DefaultData.products;
    const defById = Object.fromEntries(DefaultData.products.map((p) => [p.id, p]));
    return base.map((p) => { const d = defById[p.id]; if (!d) return normalizeProduct(p); return normalizeProduct({ ...p, imageUrl: d.imageUrl, imageUrls: d.imageUrls }); });
  };
  const setProducts = (v) => writeJson(STORAGE.products, v);
  const transitionProductStatus = (productId, newStatus) => {
    const prods = getProducts().map((p) => p.id === productId ? { ...p, status: newStatus } : p);
    setProducts(prods);
  };

  const getOrders = () => {
    const orders = readJson(STORAGE.orders) ?? [];
    /* migrate old orders missing buyerName/sellerName */
    let changed = false;
    const me = getMe();
    const prods = getProducts();
    const migrated = orders.map((o) => {
      if (!o.buyerName) { o = { ...o, buyerName: me.name }; changed = true; }
      if (!o.sellerName) { const p = prods.find((x) => x.id === o.productId); o = { ...o, sellerName: p?.seller?.name ?? "未知卖家" }; changed = true; }
      return o;
    });
    if (changed) setOrders(migrated);
    return migrated;
  };
  const setOrders = (v) => writeJson(STORAGE.orders, v);

  /* ---- offers ---- */
  const getOffers = () => readJson(STORAGE.offers) ?? [];
  const setOffers = (v) => writeJson(STORAGE.offers, v);

  /* ---- ratings ---- */
  const getRatings = () => readJson(STORAGE.ratings) ?? [];
  const setRatings = (v) => writeJson(STORAGE.ratings, v);

  const recalculateCredit = (userName) => {
    const all = getRatings().filter((r) => r.toName === userName);
    if (!all.length) return 70;
    return Math.min(100, Math.round(all.reduce((s, r) => s + r.stars, 0) / all.length * 20));
  };

  const getSellerRatingInfo = (userName) => {
    const all = getRatings().filter((r) => r.toName === userName);
    if (!all.length) return { avg: 0, count: 0, recent: [] };
    const avg = Math.round(all.reduce((s, r) => s + r.stars, 0) / all.length * 10) / 10;
    return { avg, count: all.length, recent: all.slice(-3).reverse() };
  };

  /* ---- wants ---- */
  const getWants = () => readJson(STORAGE.wants) ?? [];
  const setWants = (v) => writeJson(STORAGE.wants, v);
  const getWantCount = (productId) => getWants().filter((w) => w.productId === productId).length;
  const isWantedByUser = (productId, userName) => getWants().some((w) => w.productId === productId && w.userName === userName);
  const toggleWant = (productId, userName) => {
    const all = getWants();
    const idx = all.findIndex((w) => w.productId === productId && w.userName === userName);
    if (idx >= 0) { all.splice(idx, 1); setWants(all); return false; }
    else { all.push({ id: nextId("wt"), productId, userName, createdAt: new Date().toISOString() }); setWants(all); return true; }
  };

  /* ---- chats ---- */
  const getChats = () => readJson(STORAGE.chats) ?? [];
  const setChats = (v) => writeJson(STORAGE.chats, v);
  const getOrCreateChat = (productId, productTitle, buyer, seller) => {
    const chats = getChats();
    const ex = chats.find((c) => c.productId === productId && c.participants.includes(buyer) && c.participants.includes(seller));
    if (ex) return ex;
    const c = { id: nextId("chat"), productId, productTitle, participants: [buyer, seller], messages: [], lastActivity: new Date().toISOString() };
    setChats([c, ...chats]); return c;
  };
  const sendMessage = (chatId, from, text) => {
    const chats = getChats(); const chat = chats.find((c) => c.id === chatId); if (!chat) return null;
    const msg = { from, text: String(text).trim(), time: new Date().toISOString() };
    chat.messages.push(msg); chat.lastActivity = msg.time; setChats(chats); return msg;
  };

  /* ══════════════════════════════════════════════
     PRODUCT CARD
     ══════════════════════════════════════════════ */
  const productCard = (p, opts = {}) => {
    const tagClass = conditionTagClass(p.condition);
    const img = productImageSrc(p);
    const fallback = productFallbackSrc(p);
    const statusBadge = p.status === "reserved" ? `<span class="card-status-badge reserved">已预订</span>`
      : p.status === "sold" ? `<span class="card-status-badge sold">已售出</span>` : "";
    const wantN = opts.wantCount > 0 ? `<span class="card-want-badge">❤ ${opts.wantCount}人想要</span>` : "";
    const soldClass = p.status === "sold" ? " sold-card" : "";
    return `
      <div class="card${soldClass}" role="button" tabindex="0" data-open-product="${p.id}">
        <div class="cover">
        ${img ? `<img class="cover-img" src="${img}" data-fallback="${escapeHtml(fallback)}" onerror="this.onerror=null; if (this.dataset.fallback) this.src=this.dataset.fallback;" alt="${escapeHtml(p.title)}" loading="lazy" />` : ""}
          <span class="cover-badge">${coverBadge(p)}</span>${statusBadge}
        </div>
        <div class="card-body">
          <h3 class="card-title">${escapeHtml(p.title)}</h3>
          <div class="meta"><span>${escapeHtml(p.category)}</span><span>${escapeHtml(p.campus)}</span></div>
          <div class="price"><strong>${money(p.price)}</strong><span class="tag ${tagClass}">${escapeHtml(p.condition)}</span></div>
          ${wantN}
        </div>
      </div>`;
  };

  /* ══════════════════════════════════════════════
     PAGE: INDEX (homepage)
     ══════════════════════════════════════════════ */
  const renderIndex = () => {
    const products = getProducts();
    const me = getMe();
    const wants = getWants();

    /* category grid */
    const cats = ["教材资料", "数码电子", "宿舍电器", "生活用品", "其他"];
    const catCounts = {};
    cats.forEach((c) => { catCounts[c] = products.filter((p) => p.category === c && p.status === "available").length; });
    const catGrid = qs("#categoryGrid");
    if (catGrid) catGrid.innerHTML = cats.map((c) => `
      <div class="category-card" data-nav-category="${escapeHtml(c)}">
        <div class="cat-icon">${CategoryIcons[c] || "📦"}</div>
        <div class="cat-name">${c}</div>
        <div class="cat-count">${catCounts[c]}件在售</div>
      </div>`).join("");

    /* helpers */
    const wantCounts = {};
    products.forEach((p) => { wantCounts[p.id] = wants.filter((w) => w.productId === p.id).length; });
    const makeSection = (id, list) => {
      const el = qs(id); if (!el) return;
      el.innerHTML = list.length ? list.map((p) => productCard(p, { wantCount: wantCounts[p.id] || 0 })).join("")
        : `<div class="panel"><div class="panel-body" style="text-align:center;color:var(--muted);">暂无商品</div></div>`;
    };

    /* 为你推荐: same campus, verified first, best condition */
    const recommended = products.filter((p) => p.campus === me.campus && p.status !== "sold")
      .sort((a, b) => { const va = a.seller?.verified ? 1 : 0; const vb = b.seller?.verified ? 1 : 0; if (va !== vb) return vb - va; return (ConditionRank[b.condition] ?? 0) - (ConditionRank[a.condition] ?? 0); })
      .slice(0, 6);
    makeSection("#recommended", recommended);

    /* 猜你喜欢: other campuses, random */
    const others = shuffle(products.filter((p) => p.campus !== me.campus && p.status === "available")).slice(0, 6);
    makeSection("#guessLike", others);

    /* 最新发布: reverse */
    const latest = products.filter((p) => p.status !== "sold").slice().reverse().slice(0, 6);
    makeSection("#latest", latest);

    /* 热门想要: sort by want count */
    const hot = products.filter((p) => p.status === "available")
      .sort((a, b) => (wantCounts[b.id] || 0) - (wantCounts[a.id] || 0)).slice(0, 6);
    makeSection("#hotWants", hot);

    /* search */
    const sInput = qs("#search"), goBtn = qs("#goSearch");
    const onGo = () => { const q = (sInput?.value ?? "").trim(); const t = new URL("list.html", window.location.href); if (q) t.searchParams.set("q", q); window.location.href = t.toString(); };
    if (goBtn) goBtn.addEventListener("click", onGo);
    if (sInput) sInput.addEventListener("keydown", (e) => { if (e.key === "Enter") onGo(); });
  };

  /* ══════════════════════════════════════════════
     PAGE: LIST
     ══════════════════════════════════════════════ */
  const renderList = () => {
    const products = getProducts();
    const me = getMe();
    const wants = getWants();
    const q = getQuery();
    const wantCounts = {}; products.forEach((p) => { wantCounts[p.id] = wants.filter((w) => w.productId === p.id).length; });

    const uniq = (arr) => Array.from(new Set(arr)).sort();
    const cats = uniq(products.map((p) => p.category));
    const campuses = uniq(products.map((p) => p.campus));
    const conds = uniq(products.map((p) => p.condition)).sort((a, b) => (ConditionRank[b] ?? 0) - (ConditionRank[a] ?? 0));

    const qInput = qs("#q"), catSel = qs("#category"), campusSel = qs("#campus"), condSel = qs("#condition"), statusSel = qs("#statusFilter"), sortSel = qs("#sort");
    if (qInput) qInput.value = q.q ?? "";

    const fill = (sel, opts, ph) => { if (!sel) return; sel.innerHTML = [`<option value="">${ph}</option>`, ...opts.map((o) => `<option value="${escapeHtml(o)}">${escapeHtml(o)}</option>`)].join(""); };
    fill(catSel, cats, "全部品类"); fill(campusSel, campuses, "全部校区"); fill(condSel, conds, "全部成色");
    if (catSel) catSel.value = q.category ?? "";
    if (campusSel) campusSel.value = q.campus ?? "";
    if (condSel) condSel.value = q.condition ?? "";
    if (statusSel) statusSel.value = q.status ?? "";
    if (sortSel) sortSel.value = q.sort ?? "smart";

    const apply = () => {
      const sp = new URLSearchParams(window.location.search);
      const patch = { q: (qInput?.value ?? "").trim(), category: catSel?.value ?? "", campus: campusSel?.value ?? "", condition: condSel?.value ?? "", status: statusSel?.value ?? "", sort: sortSel?.value ?? "smart" };
      Object.entries(patch).forEach(([k, v]) => { if (!v) sp.delete(k); else sp.set(k, v); });
      window.location.search = sp.toString();
    };
    [qInput, catSel, campusSel, condSel, statusSel, sortSel].filter(Boolean).forEach((el) => el.addEventListener("change", () => apply()));

    let list = products.slice();
    if (q.q) { const kw = q.q.toLowerCase(); list = list.filter((p) => (p.title ?? "").toLowerCase().includes(kw) || (p.category ?? "").toLowerCase().includes(kw)); }
    if (q.category) list = list.filter((p) => p.category === q.category);
    if (q.campus) list = list.filter((p) => p.campus === q.campus);
    if (q.condition) list = list.filter((p) => p.condition === q.condition);
    if (q.status) list = list.filter((p) => p.status === q.status);

    const sortKey = q.sort ?? "smart";
    if (sortKey === "new") list = list.slice().reverse();
    if (sortKey === "price_asc") list.sort((a, b) => a.price - b.price);
    if (sortKey === "price_desc") list.sort((a, b) => b.price - a.price);
    if (sortKey === "want_desc") list.sort((a, b) => (wantCounts[b.id] || 0) - (wantCounts[a.id] || 0));
    if (sortKey === "smart") list.sort((a, b) => {
      const ca = a.campus === me.campus ? 1 : 0, cb = b.campus === me.campus ? 1 : 0; if (ca !== cb) return cb - ca;
      const va = a.seller?.verified ? 1 : 0, vb = b.seller?.verified ? 1 : 0; if (va !== vb) return vb - va;
      if (a.status === "available" && b.status !== "available") return -1; if (a.status !== "available" && b.status === "available") return 1;
      return (ConditionRank[b.condition] ?? 0) - (ConditionRank[a.condition] ?? 0);
    });

    const el = qs("#list");
    if (el) el.innerHTML = list.map((p) => productCard(p, { wantCount: wantCounts[p.id] || 0 })).join("") || `<div class="panel"><div class="panel-body">没有找到符合条件的商品，可以尝试清空筛选。</div></div>`;
  };

  /* ══════════════════════════════════════════════
     PAGE: DETAIL
     ══════════════════════════════════════════════ */
  const renderDetail = () => {
    const products = getProducts();
    const me = getMe();
    const { id } = getQuery();
    const p = products.find((x) => x.id === id);
    const box = qs("#detail");
    if (!box) return;
    if (!p) { box.innerHTML = `<div class="panel"><div class="panel-body">未找到该商品。</div></div>`; return; }

    const isMyProduct = p.seller?.name === me.name;
    const isAvailable = p.status === "available";
    const isReserved = p.status === "reserved";
    const wantCount = getWantCount(p.id);
    const wanted = isWantedByUser(p.id, me.name);

    const sellerRating = getSellerRatingInfo(p.seller?.name);
    const ratingDisplay = sellerRating.count > 0
      ? `<span class="avg-rating-display">⭐ ${sellerRating.avg} <span style="color:var(--muted);font-weight:400;">(${sellerRating.count}条评价)</span></span>`
      : `<span style="color:var(--muted);font-size:13px;">暂无评价</span>`;

    const sellerBadge = p.seller?.verified ? `<span class="tag ok">同校认证</span>` : `<span class="tag">未认证</span>`;
    const pickupBadge = p.pickupOnly ? `<span class="tag warn">自提/当面</span>` : `<span class="tag">自提/邮寄</span>`;
    const condCls = conditionTagClass(p.condition);
    const img = productImageSrc(p);
    const fallback = productFallbackSrc(p);
    const allImages = (p.imageUrls && p.imageUrls.length) ? p.imageUrls : (img ? [img] : []);

    const statusBanner = p.status === "reserved"
      ? `<div class="panel" style="border-color:rgba(255,125,0,0.35);background:rgba(255,125,0,0.04);margin-bottom:12px;"><div class="panel-body" style="text-align:center;color:var(--warn);font-weight:700;">该商品已被预订，暂无库存</div></div>`
      : p.status === "sold"
        ? `<div class="panel" style="border-color:rgba(100,106,115,0.35);background:rgba(100,106,115,0.04);margin-bottom:12px;"><div class="panel-body" style="text-align:center;color:var(--muted);font-weight:700;">该商品已售出</div></div>`
        : "";

    const imageGallery = allImages.length > 1 ? `
      <div class="detail-gallery">${allImages.map((src, i) => `<img class="detail-gallery-img ${i === 0 ? 'active' : ''}" src="${src}" data-fallback="${escapeHtml(fallback)}" onerror="this.onerror=null; if (this.dataset.fallback) this.src=this.dataset.fallback;" alt="${escapeHtml(p.title)} 图${i + 1}" />`).join("")}</div>
      <div class="detail-thumbs">${allImages.map((src, i) => `<div class="detail-thumb ${i === 0 ? 'active' : ''}" data-thumb-index="${i}" style="background-image:url(${src})" title="图${i + 1}"></div>`).join("")}</div>`
      : `<div class="cover" style="aspect-ratio: 16 / 9;">${img ? `<img class="cover-img" src="${img}" data-fallback="${escapeHtml(fallback)}" onerror="this.onerror=null; if (this.dataset.fallback) this.src=this.dataset.fallback;" alt="${escapeHtml(p.title)}" loading="lazy" />` : ""}<span class="cover-badge">${coverBadge(p)}</span></div>`;

    box.innerHTML = `
      ${statusBanner}
      <div class="panel">${imageGallery}
        <div class="detail-box">
          <div class="row" style="justify-content: space-between; gap: 10px;"><h1 class="detail-title">${escapeHtml(p.title)}</h1><div class="row">${sellerBadge}${pickupBadge}<span class="tag ${condCls}">${escapeHtml(p.condition)}</span></div></div>
          <div class="meta"><span>品类：${escapeHtml(p.category)}</span><span>校区：${escapeHtml(p.campus)}</span><span>卖家：${escapeHtml(p.seller?.name)} · 信用：${escapeHtml(p.seller?.creditScore ?? "--")}/100</span></div>
          <div class="meta" style="margin-top:4px;">${ratingDisplay}${wantCount > 0 ? ` · ❤ ${wantCount}人想要` : ""}</div>
          ${p.description ? `<div class="divider"></div><div class="detail-description"><div class="detail-description-label">商品描述</div><div class="detail-description-text">${escapeHtml(p.description).replace(/\n/g, '<br>')}</div></div>` : ""}
          <div class="divider"></div>
          <div class="row" style="justify-content: space-between;">
            <div>
              <div class="subtitle" style="margin:0;">参考价区间（AI辅助）：${money(p.aiPriceRange?.min ?? p.price)} – ${money(p.aiPriceRange?.max ?? p.price)}</div>
              <div class="subtitle" style="margin:6px 0 0;">担保支付：买家先付款到平台，验货确认后放款给卖家。</div>
              <div class="subtitle" style="margin:6px 0 0;">自提验货：到自提点/当面核验成色与配件后确认收货。</div>
            </div>
            <div style="text-align:right;">
              <div style="font-size:22px;font-weight:800;">${money(p.price)}</div>
              ${p.status === "reserved" ? `<span class="detail-offer-tag">${ProductStatusLabel[p.status]}</span>` : ""}
              ${p.status === "sold" ? `<span style="color:var(--muted);font-weight:700;">${ProductStatusLabel[p.status]}</span>` : ""}
              <div class="row" style="gap:8px;margin-top:8px;justify-content:flex-end;">
                ${isAvailable ? `<button class="want-btn ${wanted ? 'active' : ''}" id="wantBtn">❤ <span class="want-count" id="wantCount">${wantCount}</span></button>` : ""}
                ${!isMyProduct && isAvailable ? `<button class="btn ghost" id="chatBtn">💬 聊一聊</button>` : ""}
                ${!isMyProduct && isAvailable ? `<button class="btn" id="buy">担保下单</button>` : ""}
                ${!isMyProduct && isAvailable ? `<button class="btn ghost" id="offerBtn" style="color:var(--warn);border-color:rgba(255,125,0,0.3);">💰 我要出价</button>` : ""}
                ${isMyProduct ? `<span class="tag ok" style="font-size:13px;">这是我的商品</span>` : ""}
              </div>
            </div>
          </div>
          ${!isMyProduct && isAvailable ? `<div id="offerPanel" class="offer-panel" style="display:none;"></div>` : ""}
        </div>
      </div>

      <!-- seller ratings -->
      ${sellerRating.count > 0 ? `
      <div class="seller-section">
        <div class="seller-section-title">卖家 ${escapeHtml(p.seller?.name)} 的评价（${sellerRating.count}条）</div>
        ${sellerRating.recent.map((r) => `
          <div class="rating-card">
            <div class="rating-header"><strong>${escapeHtml(r.fromName)}</strong><span class="stars-display">${"★".repeat(r.stars)}${"☆".repeat(5 - r.stars)}</span></div>
            <div class="rating-comment">${escapeHtml(r.comment)}</div>
            <div class="rating-meta">${formatChatTime(r.createdAt)}</div>
          </div>`).join("")}
      </div>` : ""}

      <!-- seller's other items -->
      <div id="sellerMore"></div>
    `;

    /* gallery thumbs */
    qsa(".detail-thumb").forEach((t) => t.addEventListener("click", () => {
      const idx = Number(t.dataset.thumbIndex);
      qsa(".detail-gallery-img").forEach((gi, i) => gi.classList.toggle("active", i === idx));
      qsa(".detail-thumb").forEach((tt, i) => tt.classList.toggle("active", i === idx));
    }));

    /* seller's other available products */
    const sellerMore = qs("#sellerMore");
    if (sellerMore) {
      const others = products.filter((x) => x.seller?.name === p.seller?.name && x.id !== p.id && x.status === "available").slice(0, 4);
      if (others.length) {
        sellerMore.innerHTML = `<div class="seller-section"><div class="seller-section-title">卖家的其他在售商品</div><div class="grid">${others.map((x) => productCard(x)).join("")}</div></div>`;
      }
    }

    /* want button */
    const wantBtn = qs("#wantBtn");
    if (wantBtn) wantBtn.addEventListener("click", () => {
      const nowWanted = toggleWant(p.id, me.name);
      const newCount = getWantCount(p.id);
      wantBtn.classList.toggle("active", nowWanted);
      const wc = qs("#wantCount"); if (wc) wc.textContent = newCount;
      toast(nowWanted ? "已收藏，在「我的收藏」中查看" : "已取消收藏");
    });

    /* buy */
    const buyBtn = qs("#buy");
    if (buyBtn) buyBtn.addEventListener("click", () => {
      const orders = getOrders();
      const o = { id: nextId("o"), productId: p.id, buyerName: me.name, sellerName: p.seller.name, status: "pending_payment", offerPrice: null, pickupPoint: "", pickupTime: "", createdAt: new Date().toISOString() };
      setOrders([o, ...orders]);
      transitionProductStatus(p.id, "reserved");
      toast("订单已创建：进入担保支付流程");
      setTimeout(() => { window.location.href = `order.html?id=${encodeURIComponent(o.id)}`; }, 350);
    });

    /* chat */
    const chatBtn = qs("#chatBtn");
    if (chatBtn) chatBtn.addEventListener("click", () => {
      const chat = getOrCreateChat(p.id, p.title, me.name, p.seller.name);
      window.location.href = `chat.html?chat=${encodeURIComponent(chat.id)}`;
    });

    /* offer */
    const offerBtn = qs("#offerBtn");
    const offerPanel = qs("#offerPanel");
    if (offerBtn && offerPanel) {
      offerBtn.addEventListener("click", () => {
        offerPanel.style.display = "block";
        offerPanel.innerHTML = `
          <div style="font-weight:700;margin-bottom:10px;">出价议价</div>
          <div class="row">
            <input id="offerPrice" type="number" min="1" placeholder="期望价格（元）" style="max-width:150px;" />
            <input id="offerMsg" type="text" placeholder="说点什么…（选填）" style="flex:1;" />
          </div>
          <div class="row" style="margin-top:8px;justify-content:flex-end;">
            <button class="btn ghost" id="offerCancel">取消</button>
            <button class="btn" id="offerSubmit" style="background:var(--warn);border-color:rgba(255,125,0,0.3);">提交出价</button>
          </div>`;

        qs("#offerCancel").addEventListener("click", () => { offerPanel.style.display = "none"; });
        qs("#offerSubmit").addEventListener("click", () => {
          const offerPrice = Number(qs("#offerPrice")?.value ?? 0);
          if (!Number.isFinite(offerPrice) || offerPrice < Math.max(1, Math.round(p.price * 0.3)) || offerPrice >= p.price) {
            toast(offerPrice >= p.price ? "出价不能高于或等于原价，请直接下单" : "请输入有效的出价金额");
            return;
          }
          const offerMsg = (qs("#offerMsg")?.value ?? "").trim();
          const offers = getOffers();
          const offer = {
            id: nextId("of"), productId: p.id, productTitle: p.title, fromName: me.name, toName: p.seller.name,
            offerPrice, originalPrice: p.price, status: "pending", message: offerMsg,
            counterToOfferId: null, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
          };
          setOffers([offer, ...offers]);

          /* auto-send system message in chat */
          const chat = getOrCreateChat(p.id, p.title, me.name, p.seller.name);
          sendMessage(chat.id, "system", `💰 ${me.name} 出价 ${money(offerPrice)}（原价 ${money(p.price)}）${offerMsg ? "：" + offerMsg : ""}`);

          offerPanel.style.display = "none";
          toast("出价已发送，等待卖家回复。可在「我的出价」中查看进度。");
        });
      });
    }
  };

  /* ══════════════════════════════════════════════
     PAGE: PUBLISH
     ══════════════════════════════════════════════ */
  const renderPublish = () => {
    const me = getMe();
    const campusSel = qs("#campus"), categorySel = qs("#category"), conditionSel = qs("#condition");
    const cats = ["教材资料", "数码电子", "宿舍电器", "生活用品", "其他"];
    const conds = ["9成新", "8成新", "7成新", "95新", "全新"];
    const campuses = Object.keys(PickupPoints);
    const fill = (sel, opts) => { if (!sel) return; sel.innerHTML = opts.map((o) => `<option value="${escapeHtml(o)}">${escapeHtml(o)}</option>`).join(""); };
    fill(categorySel, cats); fill(conditionSel, conds); fill(campusSel, campuses);
    if (campusSel) campusSel.value = me.campus;

    const form = qs("#publishForm"); if (!form) return;
    const refs = {
      title: qs("#title"), imageInput: qs("#imageInput"), uploadBtn: qs("#uploadBtn"), clearUploadBtn: qs("#clearUploadBtn"),
      uploadGrid: qs("#uploadGrid"), mediaCountBadge: qs("#mediaCountBadge"), uploadHint: qs("#uploadHint"), submitBtn: qs("#submitBtn"),
    };
    const state = { uploadedImages: [] };
    const angleLabels = ["正面图", "侧面图", "底部图", "细节图", "配件图", "全景图", "标签图", "包装图", "其他角度"];

    const updatePublishUI = () => {
      const n = state.uploadedImages.length;
      if (refs.mediaCountBadge) {
        if (n >= MIN_IMAGES) { refs.mediaCountBadge.textContent = `已上传 ${n}/${MAX_IMAGES} 张 ✓`; refs.mediaCountBadge.classList.add("on"); }
        else { refs.mediaCountBadge.textContent = `已上传 ${n}/${MAX_IMAGES} 张（至少${MIN_IMAGES}张）`; refs.mediaCountBadge.classList.remove("on"); }
      }
      if (refs.clearUploadBtn) refs.clearUploadBtn.disabled = n === 0;
      if (refs.uploadHint) refs.uploadHint.textContent = n >= MIN_IMAGES ? "提示：已满足最低图片数量要求。点击空位可继续添加，最多9张。" : `提示：还差 ${MIN_IMAGES - n} 张图片。请上传至少${MIN_IMAGES}张不同角度的实物照片。`;
    };

    const renderGrid = () => {
      const grid = refs.uploadGrid; if (!grid) return;
      const n = state.uploadedImages.length, slots = Math.max(MIN_IMAGES, Math.min(n + 1, MAX_IMAGES));
      let h = "";
      for (let i = 0; i < slots; i++) {
        if (i < n) h += `<div class="upload-slot filled" data-slot="${i}"><img src="${state.uploadedImages[i]}" alt="角度${i + 1}" /><button class="upload-slot-remove" type="button" data-remove="${i}" title="删除">×</button><div class="upload-slot-label">${angleLabels[i] || `角度${i + 1}`}</div></div>`;
        else h += `<div class="upload-slot" data-slot="add"><div class="upload-slot-placeholder"><span class="plus">+</span><span>${i < MIN_IMAGES ? angleLabels[i] || '添加图片' : '添加更多'}</span></div></div>`;
      }
      grid.innerHTML = h;
      qsa("[data-remove]", grid).forEach((b) => b.addEventListener("click", (e) => { e.stopPropagation(); state.uploadedImages.splice(Number(b.dataset.remove), 1); renderGrid(); updatePublishUI(); }));
      qsa("[data-slot='add']", grid).forEach((s) => s.addEventListener("click", () => refs.imageInput?.click()));
      updatePublishUI();
    };

    if (refs.uploadBtn && refs.imageInput) refs.uploadBtn.addEventListener("click", () => refs.imageInput.click());
    if (refs.imageInput) refs.imageInput.addEventListener("change", async () => {
      const files = Array.from(refs.imageInput.files || []); if (!files.length) return;
      const rem = MAX_IMAGES - state.uploadedImages.length;
      if (rem <= 0) { toast(`最多上传${MAX_IMAGES}张`); refs.imageInput.value = ""; return; }
      const todo = files.slice(0, rem); if (files.length > rem) toast(`最多还能添加${rem}张，已自动截取`);
      for (const f of todo) { try { state.uploadedImages.push(await readImageFileAsDataUrl(f)); } catch (err) { toast(err?.message || "图片读取失败"); } }
      refs.imageInput.value = ""; renderGrid();
    });
    if (refs.clearUploadBtn) refs.clearUploadBtn.addEventListener("click", () => { if (!state.uploadedImages.length) return; state.uploadedImages = []; renderGrid(); toast("已清空全部图片"); });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const title = (qs("#title")?.value ?? "").trim();
      const price = Number(qs("#price")?.value ?? 0);
      const campus = campusSel?.value ?? me.campus, category = categorySel?.value ?? "其他", condition = conditionSel?.value ?? "8成新";
      const pickupOnly = (qs("#pickupOnly")?.value ?? "yes") === "yes";
      if (!title || !Number.isFinite(price) || price <= 0) { toast("请填写有效的标题与价格"); return; }
      if (state.uploadedImages.length < MIN_IMAGES) { toast(`请至少上传${MIN_IMAGES}张不同角度的商品图片（当前${state.uploadedImages.length}张）`); return; }
      const products = getProducts();
      const id = nextId("p");
      const aiMin = Math.max(1, Math.round(price * 0.8)), aiMax = Math.max(aiMin + 1, Math.round(price * 1.3));
      const description = (qs("#description")?.value ?? "").trim();
      const product = { id, title, category, price, condition, campus, pickupOnly, description, imageUrl: state.uploadedImages[0], imageUrls: state.uploadedImages.slice(), seller: { name: me.name, verified: me.verified, creditScore: me.creditScore }, aiPriceRange: { min: aiMin, max: aiMax }, status: "available" };
      setProducts([product, ...products]);
      toast("发布成功，已加入同校市场");
      setTimeout(() => { window.location.href = `detail.html?id=${encodeURIComponent(id)}`; }, 350);
    });
    renderGrid();
  };

  /* ══════════════════════════════════════════════
     PAGE: ORDER
     ══════════════════════════════════════════════ */
  const orderStepIndex = (s) => Math.max(0, OrderSteps.indexOf(s));

  const renderOrder = () => {
    const { id } = getQuery();
    const orders = getOrders(), products = getProducts(), me = getMe();
    const order = orders.find((o) => o.id === id);
    const box = qs("#order"); if (!box) return;
    if (!order) { box.innerHTML = `<div class="panel"><div class="panel-body">未找到该订单。</div></div>`; return; }

    const p = products.find((x) => x.id === order.productId);
    const isSeller = me.name === order.sellerName;
    const isBuyer = me.name === order.buyerName;
    const campus = p?.campus ?? "宝山校区";

    const steps = OrderSteps.map((s) => `<span class="step ${orderStepIndex(order.status) >= orderStepIndex(s) ? "on" : ""}">${OrderStatus[s]}</span>`).join("");
    const points = (PickupPoints[campus] ?? []).map((x) => `<option value="${escapeHtml(x)}">${escapeHtml(x)}</option>`).join("");
    const pointVal = order.pickupPoint ? `value="${escapeHtml(order.pickupPoint)}"` : "";

    /* price display */
    const hasOffer = order.offerPrice != null;
    const priceDisplay = hasOffer
      ? `<div style="font-size:22px;font-weight:800;">${money(order.offerPrice)}<span class="detail-offer-strikethrough">${money(p?.price ?? 0)}</span></div><div style="margin-top:2px;"><span class="detail-offer-tag">已议价</span></div>`
      : `<div style="font-size:22px;font-weight:800;">${money(p?.price ?? 0)}</div>`;

    /* actions */
    const action = (() => {
      if (order.status === "pending_payment") return { label: "模拟付款（进入待自提）", next: "pending_pickup", who: "buyer" };
      if (order.status === "pending_pickup") return { label: "确认到达自提点（进入待验货）", next: "pending_inspection", who: "buyer" };
      if (order.status === "pending_inspection") return { label: "验货通过并确认收货（完成）", next: "completed", who: "buyer" };
      return null;
    })();

    /* rating check */
    const ratings = getRatings();
    const myRating = ratings.find((r) => r.orderId === order.id && r.fromName === me.name);
    const theirRating = ratings.find((r) => r.orderId === order.id && r.fromName !== me.name);
    const hasRated = !!myRating;

    const actionHtml = order.status === "completed" ? `
      <div style="font-weight:700;margin-bottom:10px;">${hasRated ? "我的评价" : "去评价"}</div>
      ${hasRated ? `
        <div class="rating-card" style="margin:0;">
          <div class="rating-header"><strong>我的评价</strong><span class="stars-display">${"★".repeat(myRating.stars)}${"☆".repeat(5 - myRating.stars)}</span></div>
          <div class="rating-comment">${escapeHtml(myRating.comment || "（无文字）")}</div>
        </div>
        ${theirRating ? `<div class="rating-card" style="margin-top:8px;"><div class="rating-header"><strong>对方评价</strong><span class="stars-display">${"★".repeat(theirRating.stars)}${"☆".repeat(5 - theirRating.stars)}</span></div><div class="rating-comment">${escapeHtml(theirRating.comment || "（无文字）")}</div></div>` : "<div class=\"footer-note\">等待对方评价…</div>"}
        ${myRating && theirRating ? `<div style="text-align:center;margin-top:8px;font-weight:700;color:var(--ok);">✅ 互评完成</div>` : ""}
      ` : `
        <div id="ratingForm">
          <div style="margin-bottom:8px;font-weight:600;">打分</div>
          <div class="star-rating" id="starRating">${[1,2,3,4,5].map((i) => `<span class="star" data-star="${i}">★</span>`).join("")}</div>
          <textarea id="ratingComment" placeholder="写下你的评价…（选填）" maxlength="200" style="width:100%;margin-top:10px;padding:10px;border-radius:10px;border:1px solid var(--border);resize:vertical;min-height:60px;font-family:inherit;"></textarea>
          <button class="btn" id="submitRating" style="margin-top:8px;">提交评价</button>
        </div>
      `}`
      : (action && ((action.who === "buyer" && isBuyer) || (action.who === "seller")))
        ? `<button class="btn" id="next">${escapeHtml(action.label)}</button>`
        : `<span class="tag" style="font-size:13px;">等待${isBuyer ? "卖家" : "买家"}操作</span>`;

    box.innerHTML = `
      <div class="panel"><div class="panel-body">
        <div class="row" style="justify-content: space-between;">
          <div>
            <div style="font-weight:800;font-size:18px;">订单 ${escapeHtml(order.id)}</div>
            <div class="subtitle" style="margin-top:6px;">商品：${escapeHtml(p?.title ?? "—")}</div>
            <div class="subtitle" style="margin-top:2px;">买家：${escapeHtml(order.buyerName ?? "—")} · 卖家：${escapeHtml(order.sellerName ?? "—")}</div>
            <div class="subtitle" style="margin-top:2px;">当前状态：${escapeHtml(OrderStatus[order.status] ?? order.status)}</div>
          </div>
          <div style="text-align:right;">${priceDisplay}<div class="subtitle" style="margin-top:6px;">担保支付 · 自提验货</div></div>
        </div>
        <div class="divider"></div>
        <div class="status">${steps}</div>
        <div class="divider"></div>
        <div class="split">
          <div class="panel" style="box-shadow:none;"><div class="panel-body">
            <div style="font-weight:700;margin-bottom:10px;">自提信息</div>
            <div class="row" style="gap:10px;">
              <select id="pickupPoint" ${order.status === "pending_payment" ? "disabled" : ""} ${pointVal}><option value="">选择自提点（${escapeHtml(campus)}）</option>${points}</select>
              <input id="pickupTime" type="text" placeholder="自提时间（如：今晚 19:30）" value="${escapeHtml(order.pickupTime ?? "")}" ${order.status === "pending_payment" ? "disabled" : ""} />
            </div>
            <div class="footer-note">规则提示：到自提点核验成色、配件与功能；确认后平台放款给卖家。</div>
          </div></div>
          <div class="panel" style="box-shadow:none;"><div class="panel-body">
            <div style="font-weight:700;margin-bottom:10px;">操作</div>
            <div class="row" style="gap:10px;">${actionHtml}${order.status !== "completed" ? `<button class="btn ghost danger" id="cancel">取消订单（演示）</button>` : ""}</div>
            <div class="footer-note">这是一套课堂展示版流程：不接真实支付与登录，用状态切换演示"担保+验货"的可信交易闭环。</div>
          </div></div>
        </div>
      </div></div>`;

    const save = (patch) => { const no = getOrders().map((o) => (o.id === order.id ? { ...o, ...patch } : o)); setOrders(no); };

    const pointSel = qs("#pickupPoint"), timeInput = qs("#pickupTime");
    if (pointSel) pointSel.addEventListener("change", () => save({ pickupPoint: pointSel.value }));
    if (timeInput) timeInput.addEventListener("change", () => save({ pickupTime: timeInput.value }));

    const nextBtn = qs("#next");
    if (nextBtn && action) nextBtn.addEventListener("click", () => {
      const latest = getOrders().find((o) => o.id === order.id);
      if ((latest.status === "pending_pickup" || latest.status === "pending_inspection") && (!latest.pickupPoint || !latest.pickupTime)) { toast("请先选择自提点并填写自提时间"); return; }
      save({ status: action.next });
      if (action.next === "completed") transitionProductStatus(order.productId, "sold");
      toast(`状态更新为：${OrderStatus[action.next]}`);
      setTimeout(() => renderOrder(), 200);
    });

    /* rating */
    if (order.status === "completed" && !hasRated) {
      let selStars = 0;
      qsa("#starRating .star").forEach((s) => {
        s.addEventListener("click", () => { selStars = Number(s.dataset.star); qsa("#starRating .star").forEach((ss) => ss.classList.toggle("filled", Number(ss.dataset.star) <= selStars)); });
        s.addEventListener("mouseenter", () => { qsa("#starRating .star").forEach((ss) => ss.classList.toggle("filled", Number(ss.dataset.star) <= Number(s.dataset.star))); });
      });
      const starWrap = qs("#starRating");
      if (starWrap) starWrap.addEventListener("mouseleave", () => { qsa("#starRating .star").forEach((ss) => ss.classList.toggle("filled", Number(ss.dataset.star) <= selStars)); });

      const submitR = qs("#submitRating");
      if (submitR) submitR.addEventListener("click", () => {
        if (selStars === 0) { toast("请先选择评分（点击星星）"); return; }
        const comment = (qs("#ratingComment")?.value ?? "").trim();
        const r = { id: nextId("rt"), orderId: order.id, productId: order.productId, fromName: me.name, toName: isBuyer ? order.sellerName : order.buyerName, role: isBuyer ? "buyer" : "seller", stars: selStars, comment, createdAt: new Date().toISOString() };
        const allR = getRatings(); allR.push(r); setRatings(allR);

        /* recalc credit */
        const newCredit = recalculateCredit(r.toName);
        if (r.toName === me.name) { const nm = { ...getMe(), creditScore: newCredit }; setMe(nm); }
        /* update seller credit on their products */
        const prods = getProducts().map((pp) => pp.seller?.name === r.toName ? { ...pp, seller: { ...pp.seller, creditScore: newCredit } } : pp);
        setProducts(prods);
        toast("评价提交成功！");
        setTimeout(() => renderOrder(), 200);
      });
    }

    const cancelBtn = qs("#cancel");
    if (cancelBtn) cancelBtn.addEventListener("click", () => {
      setOrders(getOrders().filter((o) => o.id !== order.id));
      transitionProductStatus(order.productId, "available");
      toast("订单已取消，商品恢复在售（演示）");
      setTimeout(() => { window.location.href = "me.html"; }, 350);
    });
  };

  /* ══════════════════════════════════════════════
     PAGE: ME
     ══════════════════════════════════════════════ */
  const renderMe = () => {
    const me = getMe(), products = getProducts(), orders = getOrders(), chats = getChats();
    const offers = getOffers(), ratings = getRatings(), wants = getWants();
    const wantCounts = {}; products.forEach((p) => { wantCounts[p.id] = wants.filter((w) => w.productId === p.id).length; });

    const meBox = qs("#meBox"), myProducts = qs("#myProducts"), myOrders = qs("#myOrders");
    const myWants = qs("#myWants"), myChats = qs("#myChats"), myRatings = qs("#myRatings"), myOffers = qs("#myOffers");
    if (!meBox) return;

    /* profile */
    const vTag = me.verified ? `<span class="tag ok">已同校认证</span>` : `<span class="tag warn">未认证</span>`;
    meBox.innerHTML = `
      <div class="panel"><div class="panel-body">
        <div class="row" style="justify-content: space-between;">
          <div><div style="font-weight:800;font-size:18px;">${escapeHtml(me.name)}</div><div class="subtitle" style="margin-top:6px;">校区：${escapeHtml(me.campus)} · 信用：${escapeHtml(me.creditScore)}/100</div></div>
          <div class="row">${vTag}<button class="btn ghost" id="toggleVerify">切换认证（演示）</button></div>
        </div>
        <div class="footer-note">展示重点：同校认证、信用评价、担保+自提验货流程。</div>
      </div></div>`;

    qs("#toggleVerify")?.addEventListener("click", () => {
      const next = { ...getMe(), verified: !getMe().verified }; setMe(next);
      const prods = getProducts().map((p) => (p.seller?.name === next.name ? { ...p, seller: { ...p.seller, verified: next.verified } } : p));
      setProducts(prods); toast("认证状态已更新（演示）"); renderMe();
    });

    /* my products */
    if (myProducts) {
      const mine = products.filter((p) => p.seller?.name === me.name);
      myProducts.innerHTML = mine.map((p) => productCard(p, { wantCount: wantCounts[p.id] || 0 })).join("") || `<div class="panel"><div class="panel-body">你还没有发布商品，去 <a href="publish.html" style="text-decoration: underline;">发布</a> 一个吧。</div></div>`;
    }

    /* my wants */
    if (myWants) {
      const wanted = wants.filter((w) => w.userName === me.name).map((w) => products.find((p) => p.id === w.productId)).filter(Boolean);
      myWants.innerHTML = wanted.length
        ? wanted.map((p) => productCard(p, { wantCount: wantCounts[p.id] || 0 })).join("")
        : `<div class="panel"><div class="panel-body">暂无收藏，在商品详情页点击"想要"即可收藏。</div></div>`;
    }

    /* my offers */
    if (myOffers) {
      const renderOfferList = (list, role) => {
        if (!list.length) return `<div class="panel"><div class="panel-body">暂无出价记录。</div></div>`;
        return list.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)).map((o) => {
          const isPending = o.status === "pending";
          const parts = role === "received" ? [o.fromName, "→", "我"] : ["我", "→", o.toName];
          return `<div class="offer-card">
            <div class="offer-card-body">
              <div class="offer-card-price">${money(o.offerPrice)}<span class="original">${money(o.originalPrice)}</span><span class="arrow">→</span>${escapeHtml(o.productTitle)}</div>
              <div class="offer-card-meta">${parts.join(" ")} · ${escapeHtml(o.message || "无留言")} · ${formatChatTime(o.createdAt)}</div>
            </div>
            <div>
              ${isPending && role === "received" ? `<div class="offer-card-actions">
                <button class="btn" data-accept-offer="${o.id}" style="font-size:13px;padding:8px 12px;">接受</button>
                <button class="btn ghost" data-counter-offer="${o.id}" style="font-size:13px;">还价</button>
                <button class="btn ghost danger" data-reject-offer="${o.id}" style="font-size:13px;">拒绝</button>
              </div>` : `<span class="offer-status-tag ${o.status}">${o.status === "pending" ? "待回复" : o.status === "accepted" ? "已接受" : o.status === "rejected" ? "已拒绝" : ""}</span>`}
              ${o.status === "accepted" ? `<a class="btn ghost" href="order.html?id=${escapeHtml(getOrders().find((od) => od.productId === o.productId && od.buyerName === o.fromName && od.offerPrice === o.offerPrice)?.id ?? '')}" style="margin-left:6px;">查看订单</a>` : ""}
            </div>
          </div>`;
        }).join("");
      };

      let offerTab = qs('#myOffers')?.dataset?.activeTab || 'received';
      const renderOffers = () => {
        const ct = qs("#offerTabContent"); if (!ct) return;
        const list = offerTab === "received" ? offers.filter((o) => o.toName === me.name) : offers.filter((o) => o.fromName === me.name);
        ct.innerHTML = renderOfferList(list, offerTab);
        /* bind actions */
        qsa("[data-accept-offer]").forEach((b) => b.addEventListener("click", () => {
          const of = offers.find((x) => x.id === b.dataset.acceptOffer); if (!of) return;
          /* mark offer accepted */
          const upOffers = offers.map((x) => x.id === of.id ? { ...x, status: "accepted", updatedAt: new Date().toISOString() } : x);
          setOffers(upOffers);
          /* create order */
          const o = { id: nextId("o"), productId: of.productId, buyerName: of.fromName, sellerName: of.toName, status: "pending_payment", offerPrice: of.offerPrice, pickupPoint: "", pickupTime: "", createdAt: new Date().toISOString() };
          setOrders([o, ...getOrders()]);
          transitionProductStatus(of.productId, "reserved");
          /* system msg in chat */
          const chat = getOrCreateChat(of.productId, of.productTitle, of.fromName, of.toName);
          sendMessage(chat.id, "system", `✅ 卖家 ${of.toName} 接受了出价 ${money(of.offerPrice)}，订单已生成`);
          toast("出价已接受，订单已生成");
          setTimeout(() => renderMe(), 150);
        }));
        qsa("[data-reject-offer]").forEach((b) => b.addEventListener("click", () => {
          const upOffers = offers.map((x) => x.id === b.dataset.rejectOffer ? { ...x, status: "rejected", updatedAt: new Date().toISOString() } : x);
          setOffers(upOffers);
          const of = offers.find((x) => x.id === b.dataset.rejectOffer);
          if (of) { const chat = getOrCreateChat(of.productId, of.productTitle, of.fromName, of.toName); sendMessage(chat.id, "system", `❌ 卖家 ${of.toName} 拒绝了出价 ${money(of.offerPrice)}`); }
          toast("已拒绝该出价");
          setTimeout(() => renderMe(), 150);
        }));
        qsa("[data-counter-offer]").forEach((b) => b.addEventListener("click", () => {
          const of = offers.find((x) => x.id === b.dataset.counterOffer); if (!of) return;
          const price = prompt("输入还价金额（元）：", String(Math.round((of.originalPrice + of.offerPrice) / 2)));
          if (!price || !Number.isFinite(Number(price)) || Number(price) <= 0) return;
          const counterPrice = Number(price);
          const co = { id: nextId("of"), productId: of.productId, productTitle: of.productTitle, fromName: me.name, toName: of.fromName, offerPrice: counterPrice, originalPrice: of.originalPrice, status: "pending", message: `卖家还价：${counterPrice}元`, counterToOfferId: of.id, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
          setOffers([co, ...getOffers()]);
          const chat = getOrCreateChat(of.productId, of.productTitle, of.fromName, of.toName);
          sendMessage(chat.id, "system", `🔄 卖家 ${me.name} 还价 ${money(counterPrice)}`);
          toast(`还价 ${money(counterPrice)} 已发送`);
          setTimeout(() => renderMe(), 150);
        }));
      };

      qsa("[data-offer-tab]").forEach((t) => t.addEventListener("click", () => {
        offerTab = t.dataset.offerTab; const offDiv = qs('#myOffers'); if (offDiv) offDiv.dataset.activeTab = offerTab;
        qsa("[data-offer-tab]").forEach((tt) => tt.classList.toggle("active", tt === t));
        renderOffers();
      }));
      renderOffers();
    }

    /* my chats */
    if (myChats) {
      const myChatList = chats.filter((c) => c.participants.includes(me.name)).sort((a, b) => (new Date(b.lastActivity) - new Date(a.lastActivity)));
      if (!myChatList.length) myChats.innerHTML = `<div class="panel"><div class="panel-body">暂无消息，在商品详情页点击"聊一聊"开始对话。</div></div>`;
      else myChats.innerHTML = myChatList.map((c) => {
        const peer = c.participants.find((n) => n !== me.name) || c.participants[0];
        const last = c.messages.length ? c.messages[c.messages.length - 1] : null;
        const preview = last ? (last.from === me.name ? "我：" : "") + last.text : "暂无消息";
        return `<div class="chat-conversation" role="button" tabindex="0" data-open-chat="${c.id}"><div class="chat-conv-avatar">💬</div><div class="chat-conv-body"><div class="chat-conv-name">${escapeHtml(peer)} · ${escapeHtml(c.productTitle)}</div><div class="chat-conv-preview">${escapeHtml(preview)}</div></div><div class="chat-conv-meta"><div class="chat-conv-time">${formatChatTime(c.lastActivity)}</div></div></div>`;
      }).join("");
    }

    /* my ratings */
    if (myRatings) {
      const received = ratings.filter((r) => r.toName === me.name);
      const avg = received.length ? Math.round(received.reduce((s, r) => s + r.stars, 0) / received.length * 10) / 10 : 0;
      myRatings.innerHTML = received.length ? `
        <div class="rating-summary"><div><div class="rating-avg">${avg}</div><div class="rating-avg-label">共 ${received.length} 条评价</div></div><div class="stars-display">${"★".repeat(Math.round(avg))}${"☆".repeat(5 - Math.round(avg))}</div></div>
        ${received.slice().reverse().slice(0, 10).map((r) => `
          <div class="rating-card"><div class="rating-header"><strong>${escapeHtml(r.fromName)}</strong><span class="stars-display">${"★".repeat(r.stars)}${"☆".repeat(5 - r.stars)}</span><span class="rating-meta" style="margin-left:auto;">${formatChatTime(r.createdAt)}</span></div>${r.comment ? `<div class="rating-comment">${escapeHtml(r.comment)}</div>` : ""}</div>`).join("")}
      ` : `<div class="panel"><div class="panel-body">暂无评价，完成交易后可互评。</div></div>`;
    }

    /* my orders (tabs) */
    if (myOrders) {
      let orderTab = "bought";
      const renderOrderTab = () => {
        const list = orderTab === "bought" ? orders.filter((o) => o.buyerName === me.name) : orders.filter((o) => o.sellerName === me.name);
        if (!list.length) { myOrders.innerHTML = `<div class="panel"><div class="panel-body">暂无订单。</div></div>`; return; }
        myOrders.innerHTML = list.map((o) => {
          const prod = products.find((p) => p.id === o.productId);
          const roleLabel = orderTab === "sold" ? `买家：${escapeHtml(o.buyerName ?? "—")}` : `卖家：${escapeHtml(o.sellerName ?? "—")}`;
          const hasOffer = o.offerPrice != null;
          return `<div class="panel" style="box-shadow:none;"><div class="panel-body"><div class="row" style="justify-content: space-between;"><div><div style="font-weight:700;">${escapeHtml(prod?.title ?? "—")}</div><div class="meta" style="margin-top:6px;"><span>订单：${escapeHtml(o.id)}</span><span>状态：${escapeHtml(OrderStatus[o.status] ?? o.status)}</span><span>${roleLabel}</span>${hasOffer ? `<span class="offer-status-tag accepted">已议价</span>` : ""}</div></div><div class="row"><a class="btn ghost" href="order.html?id=${encodeURIComponent(o.id)}">查看订单</a></div></div></div></div>`;
        }).join("");
      };

      qsa("[data-order-tab]").forEach((t) => t.addEventListener("click", () => {
        orderTab = t.dataset.orderTab;
        qsa("[data-order-tab]").forEach((tt) => tt.classList.toggle("active", tt === t));
        renderOrderTab();
      }));
      renderOrderTab();
    }

    /* bind chat clicks */
    qsa("[data-open-chat]").forEach((el) => el.addEventListener("click", () => { window.location.href = `chat.html?chat=${encodeURIComponent(el.dataset.openChat)}`; }));
  };

  /* ══════════════════════════════════════════════
     PAGE: CHAT
     ══════════════════════════════════════════════ */
  const renderChatPage = () => {
    const me = getMe(); const { chat: chatId } = getQuery(); const app = qs("#chat-app"); if (!app) return;
    if (chatId) renderChatView(chatId, me); else renderChatList(me);
  };

  const renderChatList = (me) => {
    const cl = qs("#chatList"), cv = qs("#chatView"), items = qs("#chatListItems"), empty = qs("#chatEmpty");
    if (!cl || !cv) return; cl.style.display = "block"; cv.style.display = "none";
    const chats = getChats().filter((c) => c.participants.includes(me.name)).sort((a, b) => (new Date(b.lastActivity) - new Date(a.lastActivity)));
    if (!chats.length) { if (items) items.innerHTML = ""; if (empty) empty.style.display = "block"; return; }
    if (empty) empty.style.display = "none";
    if (items) items.innerHTML = chats.map((c) => {
      const peer = c.participants.find((n) => n !== me.name) || c.participants[0];
      const last = c.messages.length ? c.messages[c.messages.length - 1] : null;
      const preview = last ? (last.from === "system" ? "🔔 " : last.from === me.name ? "我：" : "") + last.text : "暂无消息";
      return `<div class="chat-conversation" role="button" tabindex="0" data-open-chat="${c.id}"><div class="chat-conv-avatar">💬</div><div class="chat-conv-body"><div class="chat-conv-name">${escapeHtml(peer)} · ${escapeHtml(c.productTitle)}</div><div class="chat-conv-preview">${escapeHtml(preview)}</div></div><div class="chat-conv-meta"><div class="chat-conv-time">${formatChatTime(c.lastActivity)}</div></div></div>`;
    }).join("");
    qsa("[data-open-chat]").forEach((el) => { el.addEventListener("click", () => { window.location.href = `chat.html?chat=${encodeURIComponent(el.dataset.openChat)}`; }); el.addEventListener("keydown", (e) => { if (e.key === "Enter") window.location.href = `chat.html?chat=${encodeURIComponent(el.dataset.openChat)}`; }); });
  };

  const renderChatView = (chatId, me) => {
    const chats = getChats(), chat = chats.find((c) => c.id === chatId);
    const cl = qs("#chatList"), cv = qs("#chatView"); if (!cv || !cl) return;
    if (!chat) { cl.style.display = "block"; cv.style.display = "none"; toast("未找到该会话"); return; }
    cl.style.display = "none"; cv.style.display = "flex"; cv.style.flexDirection = "column";
    const peer = chat.participants.find((n) => n !== me.name) || chat.participants[0];
    qs("#chatPeerName").textContent = peer; qs("#chatProductTitle").textContent = chat.productTitle; qs("#chatToProduct").href = `detail.html?id=${encodeURIComponent(chat.productId)}`;

    const msgEl = qs("#chatMessages");
    if (msgEl) {
      if (!chat.messages.length) msgEl.innerHTML = `<div style="text-align:center;color:var(--muted);padding:36px;">和 ${escapeHtml(peer)} 聊聊这件商品吧~</div>`;
      else {
        let lastDate = "";
        msgEl.innerHTML = chat.messages.map((msg) => {
          const d = new Date(msg.time), dl = `${d.getMonth() + 1}/${d.getDate()}`;
          const divider = dl !== lastDate ? `<div class="chat-date-divider"><span>${dl}</span></div>` : "";
          lastDate = dl;
          const isSys = msg.from === "system";
          const isMine = msg.from === me.name;
          const timeStr = `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
          const bubble = isSys ? `<div style="text-align:center;color:var(--muted);font-size:12px;padding:4px 0;">🔔 ${escapeHtml(msg.text)}</div>`
            : `<div class="chat-bubble ${isMine ? "mine" : "theirs"}"><div style="font-size:12px;opacity:0.7;margin-bottom:3px;">${isMine ? "我" : escapeHtml(msg.from)}</div><div>${escapeHtml(msg.text)}</div><div class="chat-bubble-time">${timeStr}</div></div>`;
          return divider + bubble;
        }).join("");
      }
      msgEl.scrollTop = msgEl.scrollHeight;
    }

    qs("#chatBack").onclick = () => { window.location.href = "chat.html"; };
    const inp = qs("#chatInput"), snd = qs("#chatSend");
    const doSend = () => { const t = (inp?.value ?? "").trim(); if (!t) return; sendMessage(chatId, me.name, t); if (inp) inp.value = ""; renderChatView(chatId, me); };
    if (snd) snd.onclick = doSend;
    if (inp) { inp.onkeydown = (e) => { if (e.key === "Enter") doSend(); }; setTimeout(() => inp.focus(), 100); }
  };

  /* ══════════════════════════════════════════════
     GLOBAL BINDINGS & ROUTER
     ══════════════════════════════════════════════ */
  const bindCardClicks = () => {
    document.addEventListener("click", (e) => {
      const card = e.target?.closest?.("[data-open-product]"); if (card) { window.location.href = `detail.html?id=${encodeURIComponent(card.dataset.openProduct)}`; return; }
      const chatEl = e.target?.closest?.("[data-open-chat]"); if (chatEl) { window.location.href = `chat.html?chat=${encodeURIComponent(chatEl.dataset.openChat)}`; return; }
      const catEl = e.target?.closest?.("[data-nav-category]"); if (catEl) { window.location.href = `list.html?category=${encodeURIComponent(catEl.dataset.navCategory)}`; return; }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Enter") return; const el = e.target; if (!(el instanceof HTMLElement)) return;
      const card = el.closest?.("[data-open-product]"); if (card) { window.location.href = `detail.html?id=${encodeURIComponent(card.dataset.openProduct)}`; return; }
      const chatEl = el.closest?.("[data-open-chat]"); if (chatEl) { window.location.href = `chat.html?chat=${encodeURIComponent(chatEl.dataset.openChat)}`; }
    });
  };

  /* sync product statuses with orders (migration + runtime consistency) */
  const syncProductStatuses = () => {
    const orders = getOrders();
    const prods = getProducts();
    const activeOrders = orders.filter((o) => o.status !== "completed");
    const completedOrders = orders.filter((o) => o.status === "completed");
    let changed = false;
    const updated = prods.map((p) => {
      if (completedOrders.some((o) => o.productId === p.id) && p.status !== "sold") { changed = true; return { ...p, status: "sold" }; }
      if (activeOrders.some((o) => o.productId === p.id) && p.status === "available") { changed = true; return { ...p, status: "reserved" }; }
      if (!activeOrders.some((o) => o.productId === p.id) && !completedOrders.some((o) => o.productId === p.id) && p.status === "reserved") { changed = true; return { ...p, status: "available" }; }
      return p;
    });
    if (changed) setProducts(updated);
  };

  const render = () => {
    syncProductStatuses();
    activeNav(); bindCardClicks();
    const page = document.body?.dataset?.page;
    if (page === "index") renderIndex();
    if (page === "list") renderList();
    if (page === "detail") renderDetail();
    if (page === "publish") renderPublish();
    if (page === "order") renderOrder();
    if (page === "me") renderMe();
    if (page === "chat") renderChatPage();
  };

  return { render, toast };
})();

window.addEventListener("DOMContentLoaded", () => { App.render(); });
