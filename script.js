/* =========================================================
   奄美ひとり旅・空き時間プラン（名瀬）
   ---------------------------------------------------------
   ■ データを書き換える場所は、このファイルの上半分だけです。
     1. SPOTS … スポットの紹介文と地図の検索語
     2. PLANS … 6つのプラン（時間帯2 × やりたいこと3）
   ■ 時刻・所要時間はすべて「目安」です（2026年12月時点）。
   ========================================================= */

/* ---------- 1. スポット ----------
   name : 表示名
   desc : 1〜2行の紹介文（自分の言葉で書く。他サイトの文章を写さない）
   map  : Googleマップで検索する語（null なら地図リンクを出さない）
*/
const SPOTS = {
  center: {
    name: "名瀬中心部（中央通り周辺）",
    desc: "名瀬のまちの中心。アーケードの商店街があり、プランの出発・帰着地点にしています。",
    map: "奄美市名瀬 中央通り"
  },
  ohama: {
    name: "大浜海浜公園・奄美海洋展示館",
    desc: "名瀬市街の西にある海辺の公園。展示館では奄美の海の生き物を見られます。",
    map: "奄美海洋展示館"
  },
  museum: {
    name: "奄美市立奄美博物館",
    desc: "奄美の自然・歴史・暮らしをまとめて知ることができる博物館。旅の最初に行くと島の見え方が変わります。",
    map: "奄美市立奄美博物館"
  },
  ogami: {
    name: "おがみ山公園",
    desc: "名瀬の市街地と港を見渡せる高台の公園。中心部から歩いて行けます。",
    map: "おがみ山公園 奄美市"
  },
  market: {
    name: "末広市場・永田橋市場",
    desc: "昔ながらの雰囲気が残る名瀬の市場。営業している店は日によって変わります。",
    map: "末広市場 奄美市名瀬"
  },
  keihan: {
    name: "鶏飯のお店",
    desc: "鶏飯（けいはん）は、ご飯に具をのせて鶏のスープをかける奄美の郷土料理。名瀬には食べられるお店がいくつかあります。",
    map: "鶏飯 奄美市名瀬"
  },
  yanigo: {
    name: "屋仁川通り（やんご通り）",
    desc: "名瀬の飲食店が集まる通り。昼は静かで、夕方から夜ににぎわいます。",
    map: "屋仁川通り 奄美市"
  },
  souvenir: {
    name: "おみやげ探し（中央通り周辺）",
    desc: "黒糖や島の特産品など、帰りの荷物に入るおみやげを探します。",
    map: null
  },
  cafe: {
    name: "カフェで休憩",
    desc: "歩き疲れたら一休み。次の行き先と夕食の場所を決める時間にします。",
    map: "カフェ 奄美市名瀬"
  }
};

/* ---------- 2. プラン ----------
   キーは「時間帯-やりたいこと」。
   steps の各行：time=時刻, spot=SPOTSのキー, doing=過ごし方, move=次への移動（最後は帰着など）
*/
const PLANS = {
  "am-nature": {
    title: "午前の海さんぽ ― 海洋展示館と大浜の海",
    summary: "約4時間｜バス＋徒歩",
    steps: [
      { time: "9:00",  spot: "center", doing: "中心部を出発", move: "バス約20分＋徒歩約15分" },
      { time: "9:40",  spot: "ohama",  doing: "展示館で奄美の海の生き物を見て、浜辺を散歩", move: "徒歩＋バスで中心部へ（約40分）" },
      { time: "12:10", spot: "keihan", doing: "中心部に戻って鶏飯の昼食", move: "13:00ごろ終了" }
    ]
  },
  "am-culture": {
    title: "午前の島学び ― 博物館からまち歩きへ",
    summary: "約4時間｜徒歩＋タクシー",
    steps: [
      { time: "9:00",  spot: "museum", doing: "開館直後に入館。島の自然と歴史をひととおり見る", move: "タクシーまたは徒歩で中心部へ（約15〜30分）" },
      { time: "11:15", spot: "center", doing: "中央通り周辺をまち歩き", move: "徒歩数分" },
      { time: "12:00", spot: "keihan", doing: "鶏飯の昼食", move: "13:00ごろ終了" }
    ]
  },
  "am-food": {
    title: "午前の味めぐり ― 市場と鶏飯",
    summary: "約3時間半｜徒歩のみ",
    steps: [
      { time: "9:30",  spot: "market",   doing: "市場をのぞいて、島の食材を見る", move: "徒歩約10分" },
      { time: "10:45", spot: "center",   doing: "中央通り周辺をまち歩き", move: "徒歩数分" },
      { time: "11:45", spot: "keihan",   doing: "鶏飯の昼食", move: "徒歩数分" },
      { time: "12:30", spot: "souvenir", doing: "おみやげ探し", move: "13:00ごろ終了" }
    ]
  },
  "pm-nature": {
    title: "午後の海と夕景 ― 海洋展示館からおがみ山へ",
    summary: "約4時間｜バス＋徒歩",
    steps: [
      { time: "13:00", spot: "center", doing: "中心部を出発", move: "バス約20分＋徒歩約15分" },
      { time: "13:40", spot: "ohama",  doing: "展示館と浜辺でゆっくり過ごす", move: "徒歩＋バスで中心部へ戻り、徒歩で上る（約50分）" },
      { time: "16:15", spot: "ogami",  doing: "高台から夕方の名瀬の街と港を眺める", move: "17:00ごろ中心部へ戻って終了" }
    ]
  },
  "pm-culture": {
    title: "午後の島学び ― 博物館から街を見渡す",
    summary: "約4時間｜徒歩＋タクシー",
    steps: [
      { time: "13:00", spot: "museum", doing: "島の自然と歴史を見る（最終入館16:30の情報あり）", move: "タクシーまたは徒歩で中心部へ（約15〜30分）" },
      { time: "15:15", spot: "center", doing: "中央通り周辺をまち歩き", move: "徒歩約15分" },
      { time: "16:15", spot: "ogami",  doing: "博物館で知った島の姿を、高台から見渡す", move: "17:00ごろ終了" }
    ]
  },
  "pm-food": {
    title: "午後の味めぐり ― 鶏飯から屋仁川通りへ",
    summary: "約4時間｜徒歩のみ",
    steps: [
      { time: "13:00", spot: "keihan", doing: "少し遅めの昼食に鶏飯", move: "徒歩数分" },
      { time: "14:00", spot: "center", doing: "中央通り周辺をまち歩き", move: "徒歩約10分" },
      { time: "15:00", spot: "market", doing: "市場をのぞく（午後は閉まっている店もあります）", move: "徒歩約10分" },
      { time: "16:00", spot: "cafe",   doing: "休憩しながら夕食の店を考える", move: "徒歩数分" },
      { time: "16:45", spot: "yanigo", doing: "夕食の店の場所を確認して終了", move: "17:00ごろ終了" }
    ]
  }
};

const LABELS = {
  time:  { am: "午前", pm: "午後" },
  theme: { nature: "海・自然", culture: "歴史・文化", food: "食・まち歩き" }
};

/* =========================================================
   ここから下は画面の動き（ふだんは触らなくてよい）
   ========================================================= */
const selected = { time: null, theme: null };

const form = document.getElementById("plan-form");
const errorBox = document.getElementById("form-error");
const searchSec = document.getElementById("search");
const resultSec = document.getElementById("result");

// 選択ボタン（各グループで1つだけ選べる）
document.querySelectorAll(".choices").forEach((group) => {
  const key = group.dataset.group;
  group.querySelectorAll(".choice").forEach((btn) => {
    btn.setAttribute("aria-pressed", "false");
    btn.addEventListener("click", () => {
      group.querySelectorAll(".choice").forEach((b) => b.setAttribute("aria-pressed", "false"));
      btn.setAttribute("aria-pressed", "true");
      selected[key] = btn.dataset.value;
      if (selected.time && selected.theme) errorBox.hidden = true;
    });
  });
});

// 「プランを見る」
form.addEventListener("submit", (e) => {
  e.preventDefault();
  // 入力チェック：どちらかが未選択ならエラー案内
  if (!selected.time || !selected.theme) {
    errorBox.hidden = false;
    return;
  }
  const plan = PLANS[`${selected.time}-${selected.theme}`];
  if (!plan) return;
  showPlan(plan);
});

// 「条件を変える」
document.getElementById("change-btn").addEventListener("click", () => {
  resultSec.hidden = true;
  searchSec.scrollIntoView({ behavior: "smooth" });
});

function mapUrl(query) {
  return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(query);
}

function showPlan(plan) {
  document.getElementById("result-tags").textContent =
    `${LABELS.time[selected.time]} × ${LABELS.theme[selected.theme]}`;
  document.getElementById("result-title").textContent = plan.title;
  document.getElementById("result-summary").textContent = plan.summary;

  const list = document.getElementById("timeline");
  list.innerHTML = "";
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

    const photo = document.createElement("div");
    photo.className = "stop-photo";
    photo.setAttribute("aria-hidden", "true");
    photo.textContent = "写真準備中";

    const name = document.createElement("h3");
    name.textContent = spot.name;

    const doing = document.createElement("p");
    doing.className = "stop-doing";
    doing.textContent = step.doing;

    const desc = document.createElement("p");
    desc.className = "stop-desc";
    desc.textContent = spot.desc;

    body.append(photo, name, doing, desc);

    if (spot.map) {
      const a = document.createElement("a");
      a.className = "map-link";
      a.href = mapUrl(spot.map);
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = "Googleマップで開く";
      body.append(a);
    }

    const move = document.createElement("p");
    move.className = "stop-move";
    // 「どこからどこまで」の移動かが分かるように、次のスポット名を添える
    move.textContent = next
      ? `次の「${SPOTS[next.spot].name}」まで：${step.move}`
      : `このあと：${step.move}`;
    body.append(move);

    li.append(time, body);
    list.append(li);
  });

  resultSec.hidden = false;
  resultSec.scrollIntoView({ behavior: "smooth" });
}
