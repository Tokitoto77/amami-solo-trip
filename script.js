/* =========================================================
   奄美ひとり旅・空き時間プラン（名瀬）
   ---------------------------------------------------------
   ■ データを書き換える場所は、このファイルの上半分だけです。
     1. SPOTS   … スポットの紹介文と地図の検索語
     2. COURSES … 登録済みモデルプラン（体験3 × 2・3・4時間、海・自然は徒歩版も）
   ■ 時刻・所要時間はすべて「目安」です（2026年12月時点）。
   ========================================================= */

/* ---------- 1. スポット ----------
   icon : スポットの種類を表す小さな絵（絵文字）
   name : 表示名
   desc : 1〜2行の紹介文（自分の言葉で書く。他サイトの文章を写さない）
   map  : Googleマップで検索する語（null なら地図リンクを出さない）
*/
const SPOTS = {
  center: {
    icon: "🏘️",
    name: "名瀬中心部（中央通り周辺）",
    desc: "名瀬のまちの中心。アーケードの商店街があり、プランの出発・帰着地点にしています。",
    map: "奄美市名瀬 中央通り"
  },
  ohama: {
    icon: "🏖️",
    name: "大浜海浜公園・奄美海洋展示館",
    desc: "名瀬市街の西にある海辺の公園。展示館では奄美の海の生き物を見られます。",
    map: "奄美海洋展示館"
  },
  museum: {
    icon: "🏛️",
    name: "奄美市立奄美博物館",
    desc: "奄美の自然・歴史・暮らしをまとめて知ることができる博物館。旅の最初に行くと島の見え方が変わります。",
    map: "奄美市立奄美博物館"
  },
  ogami: {
    icon: "⛰️",
    name: "おがみ山公園",
    desc: "名瀬の市街地と港を見渡せる高台の公園。中心部から歩いて行けます。",
    map: "おがみ山公園 奄美市"
  },
  market: {
    icon: "🐟",
    name: "末広市場・永田橋市場",
    desc: "昔ながらの雰囲気が残る名瀬の市場。営業している店は日によって変わります。",
    map: "末広市場 奄美市名瀬"
  },
  keihan: {
    icon: "🍲",
    name: "鶏飯のお店",
    desc: "鶏飯（けいはん）は、ご飯に具をのせて鶏のスープをかける奄美の郷土料理。名瀬には食べられるお店がいくつかあります。",
    map: "鶏飯 奄美市名瀬"
  },
  yanigo: {
    icon: "🏮",
    name: "屋仁川通り（やんご通り）",
    desc: "名瀬の飲食店が集まる通り。昼は静かで、夕方から夜ににぎわいます。",
    map: "屋仁川通り 奄美市"
  },
  souvenir: {
    icon: "🎁",
    name: "おみやげ探し（中央通り周辺）",
    desc: "黒糖や島の特産品など、帰りの荷物に入るおみやげを探します。",
    map: null
  },
  cafe: {
    icon: "☕",
    name: "カフェで休憩",
    desc: "歩き疲れたら一休み。次の行き先と夕食の場所を決める時間にします。",
    map: "カフェ 奄美市名瀬"
  }
};

/* ---------- 2. コース（登録済みモデルプラン） ----------
   体験（theme）× 使える時間（2・3・4時間）× 必要な移動手段（mode）ごとに登録。
   開始時刻は利用者が選ぶので、各行は「開始から何分後か（at）」で持つ。
   mode : 0=徒歩のみで回れる, 1=路線バスが必要
   steps: at=開始から何分後, spot=SPOTSのキー, doing=過ごし方, move=次への移動
   出発・帰着は名瀬中心部。屋仁川通りで終えたい場合は、最後に屋仁川通りを足す（中心部から徒歩数分）。
*/
const COURSES = [
  // ---- 海・自然（バスあり）：大浜海浜公園・海洋展示館 ----
  { theme: "nature", mode: 1, hours: 2, title: "海洋展示館と大浜の海",
    steps: [
      { at: 0,   spot: "center", doing: "中心部を出発", move: "バス約20分＋徒歩約15分" },
      { at: 40,  spot: "ohama",  doing: "展示館で奄美の海の生き物を見て、浜辺を少し歩く", move: "徒歩＋バスで中心部へ（約40分）" }
    ] },
  { theme: "nature", mode: 1, hours: 3, title: "海洋展示館と大浜の海、街でひと休み",
    steps: [
      { at: 0,   spot: "center", doing: "中心部を出発", move: "バス約20分＋徒歩約15分" },
      { at: 40,  spot: "ohama",  doing: "展示館と浜辺でゆっくり過ごす", move: "徒歩＋バスで中心部へ（約40分）" },
      { at: 145, spot: "cafe",   doing: "中心部に戻ってカフェでひと休み", move: "中心部で終了" }
    ] },
  { theme: "nature", mode: 1, hours: 4, title: "海洋展示館からおがみ山へ",
    steps: [
      { at: 0,   spot: "center", doing: "中心部を出発", move: "バス約20分＋徒歩約15分" },
      { at: 40,  spot: "ohama",  doing: "展示館と浜辺でゆっくり過ごす", move: "徒歩＋バスで中心部へ戻り、徒歩で上る（約50分）" },
      { at: 190, spot: "ogami",  doing: "高台から名瀬の街と港を眺める", move: "徒歩約15分で中心部へ" }
    ] },
  // ---- 海・自然（徒歩のみ）：おがみ山公園 ----
  { theme: "nature", mode: 0, hours: 2, title: "おがみ山から街と港を眺める",
    tip: "徒歩だけで行ける自然スポットはおがみ山公園です。海辺まで行くなら、移動手段で「路線バス」を選んでください。",
    steps: [
      { at: 0,   spot: "center", doing: "中心部を出発", move: "徒歩約15分" },
      { at: 15,  spot: "ogami",  doing: "高台を散歩して、名瀬の街と港を見渡す", move: "徒歩約15分で中心部へ" },
      { at: 75,  spot: "cafe",   doing: "カフェでひと休み", move: "中心部で終了" }
    ] },
  { theme: "nature", mode: 0, hours: 3, title: "おがみ山とまち歩き",
    tip: "徒歩だけで行ける自然スポットはおがみ山公園です。海辺まで行くなら、移動手段で「路線バス」を選んでください。",
    steps: [
      { at: 0,   spot: "center", doing: "中心部を出発", move: "徒歩約15分" },
      { at: 15,  spot: "ogami",  doing: "高台を散歩して、名瀬の街と港を見渡す", move: "徒歩約15分で中心部へ" },
      { at: 90,  spot: "center", doing: "中央通り周辺をまち歩き", move: "徒歩数分" },
      { at: 135, spot: "cafe",   doing: "カフェでひと休み", move: "中心部で終了" }
    ] },
  { theme: "nature", mode: 0, hours: 4, title: "おがみ山とまち歩き、おみやげ探し",
    tip: "徒歩だけで行ける自然スポットはおがみ山公園です。海辺まで行くなら、移動手段で「路線バス」を選んでください。",
    steps: [
      { at: 0,   spot: "center",   doing: "中心部を出発", move: "徒歩約15分" },
      { at: 15,  spot: "ogami",    doing: "高台を散歩して、名瀬の街と港を見渡す", move: "徒歩約15分で中心部へ" },
      { at: 105, spot: "center",   doing: "中央通り周辺をまち歩き", move: "徒歩数分" },
      { at: 150, spot: "cafe",     doing: "カフェでひと休み", move: "徒歩数分" },
      { at: 200, spot: "souvenir", doing: "おみやげ探し", move: "中心部で終了" }
    ] },
  // ---- 歴史・文化（徒歩のみで可。タクシーを使えば移動が短くなる） ----
  { theme: "culture", mode: 0, hours: 2, title: "奄美博物館で島を知る",
    steps: [
      { at: 0,   spot: "center", doing: "中心部を出発", move: "タクシー約15分または徒歩約30分" },
      { at: 30,  spot: "museum", doing: "島の自然と歴史をひととおり見る（最終入館16:30の情報あり）", move: "タクシー約15分または徒歩約30分で中心部へ" }
    ] },
  { theme: "culture", mode: 0, hours: 3, title: "博物館からまち歩きへ",
    steps: [
      { at: 0,   spot: "center", doing: "中心部を出発", move: "タクシー約15分または徒歩約30分" },
      { at: 30,  spot: "museum", doing: "島の自然と歴史をひととおり見る（最終入館16:30の情報あり）", move: "タクシー約15分または徒歩約30分で中心部へ" },
      { at: 135, spot: "center", doing: "中央通り周辺をまち歩き", move: "中心部で終了" }
    ] },
  { theme: "culture", mode: 0, hours: 4, title: "博物館から街を見渡す",
    steps: [
      { at: 0,   spot: "center", doing: "中心部を出発", move: "タクシー約15分または徒歩約30分" },
      { at: 30,  spot: "museum", doing: "島の自然と歴史をひととおり見る（最終入館16:30の情報あり）", move: "タクシー約15分または徒歩約30分で中心部へ" },
      { at: 135, spot: "center", doing: "中央通り周辺をまち歩き", move: "徒歩約15分" },
      { at: 190, spot: "ogami",  doing: "博物館で知った島の姿を、高台から見渡す", move: "徒歩約15分で中心部へ" }
    ] },
  // ---- 食・まち歩き（徒歩のみ） ----
  { theme: "food", mode: 0, hours: 2, title: "市場と鶏飯",
    steps: [
      { at: 0,   spot: "market", doing: "市場をのぞいて、島の食材を見る（時間帯によっては閉まっている店もあります）", move: "徒歩約10分" },
      { at: 60,  spot: "keihan", doing: "鶏飯を味わう", move: "中心部で終了" }
    ] },
  { theme: "food", mode: 0, hours: 3, title: "市場、まち歩き、鶏飯",
    steps: [
      { at: 0,   spot: "market",   doing: "市場をのぞいて、島の食材を見る（時間帯によっては閉まっている店もあります）", move: "徒歩約10分" },
      { at: 50,  spot: "center",   doing: "中央通り周辺をまち歩き", move: "徒歩数分" },
      { at: 100, spot: "keihan",   doing: "鶏飯を味わう", move: "徒歩数分" },
      { at: 150, spot: "souvenir", doing: "おみやげ探し", move: "中心部で終了" }
    ] },
  { theme: "food", mode: 0, hours: 4, title: "市場から鶏飯、カフェとおみやげまで",
    steps: [
      { at: 0,   spot: "market",   doing: "市場をのぞいて、島の食材を見る（時間帯によっては閉まっている店もあります）", move: "徒歩約10分" },
      { at: 50,  spot: "center",   doing: "中央通り周辺をまち歩き", move: "徒歩数分" },
      { at: 100, spot: "keihan",   doing: "鶏飯を味わう", move: "徒歩数分" },
      { at: 160, spot: "cafe",     doing: "カフェでひと休み", move: "徒歩数分" },
      { at: 205, spot: "souvenir", doing: "おみやげ探し", move: "中心部で終了" }
    ] }
];

const CLOSE_HOUR = 17; // 施設が閉まる目安

const LABELS = {
  theme: { nature: "海・自然", culture: "歴史・文化", food: "食・まち歩き" },
  mode: ["徒歩のみ", "徒歩＋路線バス", "徒歩＋路線バス＋タクシー"],
  to: { center: "名瀬中心部", yanigo: "屋仁川通り", any: "どこでもよい" }
};

/* =========================================================
   ここから下は画面の動き（ふだんは触らなくてよい）
   ========================================================= */
let theme = null;

const form = document.getElementById("plan-form");
const errorBox = document.getElementById("form-error");
const searchSec = document.getElementById("search");
const resultSec = document.getElementById("result");
const $ = (id) => document.getElementById(id);

const fmt = (min) => `${Math.floor(min / 60)}:${String(min % 60).padStart(2, "0")}`;

// 開始時刻に合わせて、17:00を超える「使える時間」を選べなくする
function syncHours() {
  const start = $("start-time").value === "" ? null : Number($("start-time").value);
  const hoursSel = $("hours");
  [...hoursSel.options].forEach((o) => {
    if (!o.value) return;
    o.disabled = start !== null && start + Number(o.value) > CLOSE_HOUR;
  });
  if (hoursSel.selectedOptions[0] && hoursSel.selectedOptions[0].disabled) hoursSel.value = "";
  const h = hoursSel.value === "" ? null : Number(hoursSel.value);
  $("end-preview").textContent =
    start !== null && h !== null ? `${start}:00〜${start + h}:00` : "開始と使える時間を選ぶと表示";
}
$("start-time").addEventListener("change", syncHours);
$("hours").addEventListener("change", syncHours);

// 体験の選択ボタン（1つだけ選べる）
document.querySelectorAll('.choices[data-group="theme"] .choice').forEach((btn, _, all) => {
  btn.setAttribute("aria-pressed", "false");
  btn.addEventListener("click", () => {
    all.forEach((b) => b.setAttribute("aria-pressed", "false"));
    btn.setAttribute("aria-pressed", "true");
    theme = btn.dataset.value;
  });
});

// 入力値の検証（仕様書：入力値の検証）
function readInput() {
  const v = {
    start: $("start-time").value === "" ? null : Number($("start-time").value),
    hours: $("hours").value === "" ? null : Number($("hours").value),
    from: $("from").value || null,
    to: $("to").value || null,
    mode: $("mode").value === "" ? null : Number($("mode").value),
    theme
  };
  const missing = [];
  if (v.start === null || v.hours === null) missing.push("開始時刻・使える時間");
  if (!v.from) missing.push("出発地");
  if (!v.to) missing.push("最後に到着したい場所");
  if (v.mode === null) missing.push("移動手段");
  if (!v.theme) missing.push("希望する体験");
  if (missing.length) return { error: `${missing.join("・")}を選んでください` };
  if (v.start + v.hours > CLOSE_HOUR) return { error: `施設が閉まる${CLOSE_HOUR}:00までに終わるよう、開始時刻か使える時間を見直してください` };
  return { value: v };
}

// 登録済みコースから、条件に合うものを選んで時刻を当てはめる
function findPlans(v) {
  if (v.from !== "center") return { hits: [], reasons: new Set(["from"]) };
  // 使える移動手段の中で、いちばん行動範囲が広いコースを選ぶ
  const cands = COURSES.filter((c) => c.theme === v.theme && c.hours === v.hours && c.mode <= v.mode)
    .sort((a, b) => b.mode - a.mode);
  if (!cands.length) return { hits: [], reasons: new Set(["mode"]) };
  const c = cands[0];
  const base = v.start * 60;
  const endMin = base + c.hours * 60;
  const steps = c.steps.map((st) => ({ ...st, time: fmt(base + st.at) }));
  if (v.to === "yanigo") {
    steps[steps.length - 1] = { ...steps[steps.length - 1], move: "徒歩数分" };
    steps.push({ time: fmt(endMin - 10), spot: "yanigo", doing: "夕食の店の場所を確かめて終了", move: `${fmt(endMin)}ごろ終了` });
  } else {
    const last = steps[steps.length - 1];
    const endText = last.move === "中心部で終了"
      ? `${fmt(endMin)}ごろ中心部で終了`
      : `${last.move}、${fmt(endMin)}ごろ終了`;
    steps[steps.length - 1] = { ...last, move: endText };
  }
  return {
    hits: [{
      title: `${c.title}（${c.hours}時間）`,
      theme: c.theme,
      start: v.start, end: v.start + c.hours,
      summary: `${LABELS.mode[c.mode]}で回れます${c.tip ? "。" + c.tip : ""}`,
      steps
    }],
    reasons: new Set()
  };
}

// 条件に合うプランがないときの「条件変更の案内」（仕様書 機能②）
const ADVICE = {
  from: "出発地：今は「名瀬中心部」発のプランだけを用意しています。中心部に着いてからご利用ください。",
  mode: "移動手段：この体験は「徒歩＋路線バス」以上で回れます。"
};

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const r = readInput();
  if (r.error) {
    errorBox.textContent = r.error;
    errorBox.hidden = false;
    return;
  }
  errorBox.hidden = true;
  const v = r.value;
  const { hits, reasons } = findPlans(v);

  $("result-tags").textContent =
    `${v.start}:00〜${v.start + v.hours}:00 × ${LABELS.theme[v.theme]} × ${LABELS.mode[v.mode]} × 着：${LABELS.to[v.to]}`;
  const noPlan = $("no-plan");
  const plansBox = $("plans");
  plansBox.innerHTML = "";

  if (hits.length === 0) {
    $("result-summary").textContent = "条件に合うプランが見つかりませんでした。";
    noPlan.innerHTML = "<p><strong>次の条件を変えてみてください</strong></p>";
    const ul = document.createElement("ul");
    [...reasons].forEach((k) => {
      const li = document.createElement("li");
      li.textContent = ADVICE[k];
      ul.append(li);
    });
    noPlan.append(ul);
    noPlan.hidden = false;
  } else {
    noPlan.hidden = true;
    $("result-summary").textContent = `条件に合うプランが ${hits.length} 件あります。`;
    hits.forEach((plan) => plansBox.append(renderPlan(plan)));
  }
  resultSec.hidden = false;
  resultSec.scrollIntoView({ behavior: "smooth" });
});

// 「条件を変える」
$("change-btn").addEventListener("click", () => {
  resultSec.hidden = true;
  searchSec.scrollIntoView({ behavior: "smooth" });
});

function mapUrl(query) {
  return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(query);
}

// 移動の区間：アイコンが道の上を、次の目的地に向かって進む
const MOVE_ICONS = [["徒歩", "🚶", "walk", "徒歩"], ["バス", "🚌", "ride", "バス"], ["タクシー", "🚕", "ride", "タクシー"]];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function renderLeg(moveText, nextSpot) {
  const li = document.createElement("li");
  li.className = nextSpot ? "leg" : "leg leg-end";
  const side = document.createElement("div"); // 左の時刻列（線だけ）
  side.className = "leg-side";
  const main = document.createElement("div");
  main.className = "leg-main";

  const label = document.createElement("p");
  label.className = "leg-text";
  label.textContent = moveText;

  const found = MOVE_ICONS
    .map(([word, icon, kind, name]) => ({ pos: moveText.indexOf(word), icon, kind, name }))
    .filter((m) => m.pos >= 0)
    .sort((x, y) => x.pos - y.pos);

  // 目的地の札（道の右端）
  const dest = document.createElement("span");
  dest.className = "leg-dest";
  dest.textContent = nextSpot ? `${nextSpot.icon} ${nextSpot.name}` : "🏁 ゴール";

  if (!found.length) {
    main.append(label, dest);
    li.append(side, main);
    return li;
  }

  const road = document.createElement("div");
  road.className = "leg-road";
  road.setAttribute("role", "img");
  road.setAttribute("aria-label",
    `${found.map((m) => m.name).join(moveText.includes("または") ? "または" : "と")}で${nextSpot ? nextSpot.name : "ゴール"}へ向かう`);
  const track = document.createElement("div");
  track.className = "leg-track";
  road.append(track, dest);

  // 「AまたはB」は選べる手段なので、どちらか1つ（最初の手段）を進ませ、もう一方は札で示す
  const alt = moveText.includes("または");
  const movers = alt ? [found[0]] : found;
  if (alt && found[1]) {
    const or = document.createElement("span");
    or.className = "leg-alt";
    or.textContent = `${found[1].icon} でも可`;
    label.append(" ", or);
  }

  const els = movers.map((m) => {
    const el = document.createElement("span");
    el.className = `mover mover-${m.kind}`;
    const inner = document.createElement("span");
    inner.className = "mover-inner";
    inner.textContent = m.icon;
    el.append(inner);
    track.append(el);
    return el;
  });

  // 区間をいくつかに分け、手段ごとに順番に進ませる。
  // 速さは手段ごとに変える：道の端から端まで進むのにかかる時間（ミリ秒）
  const SPEED = { walk: 7000, ride: 1600 };
  const PAUSE = 900; // 目的地に着いてから、また出発するまでの間
  const n = els.length;
  const durs = movers.map((m) => SPEED[m.kind] / n); // 各手段が自分の区間（1/n）を進む時間
  const cycle = durs.reduce((x, y) => x + y, 0) + PAUSE;
  let t = 0;
  els.forEach((el, i) => {
    const from = (i / n) * 100, to = ((i + 1) / n) * 100;
    if (reduceMotion) { el.style.left = `${(from + to) / 2}%`; el.style.opacity = 1; return; }
    const t0 = t / cycle;
    t += durs[i];
    const t1 = t / cycle;
    const last = i === n - 1;
    const kf = [];
    if (t0 > 0) kf.push({ offset: 0, left: `${from}%`, opacity: 0 }, { offset: t0 - 0.0001, left: `${from}%`, opacity: 0 });
    kf.push({ offset: t0, left: `${from}%`, opacity: 1 });
    kf.push({ offset: t1, left: `${to}%`, opacity: 1 });
    // 最後の手段は目的地で少し止まる。途中の手段は次の手段に交代して消える
    if (last) kf.push({ offset: 1, left: `${to}%`, opacity: 1 });
    else kf.push({ offset: t1 + 0.0001, left: `${to}%`, opacity: 0 }, { offset: 1, left: `${to}%`, opacity: 0 });
    const anim = el.animate(kf, { duration: cycle, iterations: Infinity, easing: "linear" });
    anim.pause();
    el._anim = anim;
  });
  // 画面に見えているときだけ動かす
  if (!reduceMotion && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => els.forEach((el) => (e.isIntersecting ? el._anim.play() : el._anim.pause())));
    });
    io.observe(road);
  } else if (!reduceMotion) {
    els.forEach((el) => el._anim.play());
  }

  main.append(label, road);
  li.append(side, main);
  return li;
}

function renderPlan(plan) {
  const wrap = document.createElement("article");
  wrap.className = "plan";
  const h = document.createElement("h3");
  h.className = "plan-title";
  h.textContent = plan.title;
  const sum = document.createElement("p");
  sum.className = "result-summary";
  sum.textContent = `${plan.start}:00〜${plan.end}:00｜${plan.summary}`;
  const list = document.createElement("ol");
  list.className = "timeline";

  plan.steps.forEach((step, i) => {
    const spot = SPOTS[step.spot];
    const next = plan.steps[i + 1];
    const li = document.createElement("li");
    li.className = "stop";

    const time = document.createElement("div");
    time.className = "stop-time";
    time.textContent = step.time;

    const body = document.createElement("div");
    body.className = "stop-body";

    const name = document.createElement("h4");
    const ic = document.createElement("span");
    ic.className = "spot-icon";
    ic.setAttribute("aria-hidden", "true");
    ic.textContent = spot.icon || "📍";
    name.append(ic, spot.name);

    const doing = document.createElement("p");
    doing.className = "stop-doing";
    doing.textContent = step.doing;

    const desc = document.createElement("p");
    desc.className = "stop-desc";
    desc.textContent = spot.desc;

    body.append(name, doing, desc);

    if (spot.map) {
      const a = document.createElement("a");
      a.className = "map-link";
      a.href = mapUrl(spot.map);
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = "Googleマップで開く";
      body.append(a);
    }

    li.append(time, body);
    list.append(li);
    list.append(renderLeg(step.move, next ? SPOTS[next.spot] : null));
  });

  // テーマのイメージ画像（AI生成。特定のスポットの写真ではない）
  const fig = document.createElement("figure");
  fig.className = "plan-image";
  const img = document.createElement("img");
  img.src = `images/theme-${plan.theme}.jpg`;
  img.alt = `${LABELS.theme[plan.theme]}のイメージ`;
  img.loading = "lazy";
  img.addEventListener("error", () => fig.remove()); // 画像がまだ無いときは何も出さない
  const cap = document.createElement("figcaption");
  cap.textContent = "※AIで生成したイメージ画像です。実際の施設・料理の写真ではありません。";
  fig.append(img, cap);

  wrap.append(fig, h, sum, list);
  return wrap;
}
