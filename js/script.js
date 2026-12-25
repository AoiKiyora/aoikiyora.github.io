/* ============================================================
   CHỈNH SỬA THÔNG TIN CỦA BẠN Ở ĐÂY
   ============================================================ */
const CONFIG = {
  name: "Aoi Kiyora",
  bio: ["Thank you for stopping by ♡"],
  enterText: "click to enter...",

  // ảnh (đường dẫn hoặc link), hoặc video .mp4 / .webm
  background: "https://i.postimg.cc/hGFnP3Qh/jiu-baosanha-puwo-xusanai-jiu-bao-zhu-xiao-mo-xie-lian-xi.png",
  backgroundFit: "left",                 // "left": nhân vật đứng bên trái, "cover": phủ kín trang
  avatar: "https://i.postimg.cc/mkkJSQ15/jiu-baosanha-puwo-xusanai-jiu-bao-zhu-xiao-mo-xie-lian-xi-1-1.png",
  decoration: "butterfly",

  discord: {
    username: "aoikiyora",
    avatar: "https://i.postimg.cc/mkkJSQ15/jiu-baosanha-puwo-xusanai-jiu-bao-zhu-xiao-mo-xie-lian-xi-1-1.png",
    activity: "Thanks for flower",
    status: "online",
    userId: "",
  },

  // url: link của bạn. copy: bấm vào sẽ sao chép nội dung.
  socials: [
    { icon: "facebook", label: "Facebook", color: "#0866ff", url: "https://www.facebook.com/AoiKiyora" },
    { icon: "youtube",  label: "YouTube",  color: "#ff0000", url: "https://www.youtube.com/@AoiKiyora?sub_confirmation=1" },
    { icon: "discord",  label: "Discord",  color: "#5865f2", url: "https://www.discord.com/invite/hxrQ4PTkWA" },
    { icon: "tiktok",   label: "TikTok",   color: "#111318", url: "https://www.tiktok.com/@aoikiyora" },
    { icon: "twitch",   label: "Twitch",   color: "#9146ff", url: "https://www.twitch.tv/aoi_kiyora" },
    { icon: "squares",  label: "ZyPage",   color: "#3f74c9", url: "https://zypage.com/aoikiyora" },
  ],

  // Thêm nhiều bài vào danh sách để dùng nút trước / tiếp
  tracks: [
    { title: "Montagem Nada Tropica", src: "assets/music/montagem-nada-tropica.mp3", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/2d/d5/1a/2dd51a0f-982e-b867-85fe-7fdf425ad803/199350379369.jpg/300x300bb.jpg" },
  ],
  volume: 0.5,

  viewsBase: 79,                         // số khởi đầu, cộng số lần mở trên trình duyệt này
  hearts: 14,                            // số trái tim bay, 0 = tắt
  protectImages: true,                   // chặn chuột phải, kéo thả, nhấn giữ để lưu ảnh
  tilt: true,                            // nghiêng 3D theo chuột, tự đung đưa trên điện thoại
};

/* ============================================================ */
const ICONS = {
  facebook: "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z",
  youtube: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
  discord: "M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z",
  tiktok: "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z",
  twitch: "M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714Z",
  squares: "M4 1h11a3 3 0 0 1 3 3v2h2a3 3 0 0 1 3 3v11a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3v-2H4a3 3 0 0 1-3-3V4a3 3 0 0 1 3-3Zm4 7v8h8V8Z",
};
// Phần ruột màu trắng của icon
const BACKING = {
  facebook: '<path fill="#fff" d="M6 6h11v17.300H8z"/>',
  youtube: '<path fill="#fff" d="M9 7.500h7.500v9H9z"/>',
};
const SVG = {
  play: '<svg viewBox="0 0 24 24"><path d="M6 3v18l15-9z"/></svg>',
  pause: '<svg viewBox="0 0 24 24"><rect x="4" y="3" width="5.500" height="18" rx="2"/><rect x="14.500" y="3" width="5.500" height="18" rx="2"/></svg>',
  sound: '<svg viewBox="0 0 24 24"><path d="M3 9v6h4l6 5V4L7 9zM16 9a4 4 0 0 1 0 6M18.500 6a8 8 0 0 1 0 12"/></svg>',
  muted: '<svg viewBox="0 0 24 24"><path d="M3 9v6h4l6 5V4L7 9zM17 9.500l5 5M22 9.500l-5 5"/></svg>',
};

const $ = (id) => document.getElementById(id);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

let toastTimer;
function toast(text) {
  $("toast").textContent = text;
  $("toast").classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("toast").classList.remove("show"), 2400);
}

// Hiện chữ cái đầu cho tới khi ảnh tải xong (hoặc nếu thiếu ảnh)
function setImage(box, src, fallback) {
  box.dataset.src = src || "";
  box.textContent = fallback.charAt(0).toUpperCase();
  if (!src) return;
  const img = new Image();
  img.alt = "";
  img.onload = () => { if (box.dataset.src === src) box.replaceChildren(img); };
  img.src = src;
}

/* ---------- Chặn lưu ảnh ---------- */
// Chỉ cản người dùng thông thường, không chặn được chụp màn hình hay F12
if (CONFIG.protectImages) {
  document.body.classList.add("protect");
  document.addEventListener("contextmenu", (e) => {
    if (!e.target.closest("a, input")) e.preventDefault();   // link vẫn mở menu bình thường
  });
  document.addEventListener("dragstart", (e) => {
    if (e.target.nodeName === "IMG") e.preventDefault();
  });
}

/* ---------- Nội dung ---------- */
document.title = CONFIG.name;
$("enterText").textContent = CONFIG.enterText;
$("name").textContent = CONFIG.name;
setImage($("avatar"), CONFIG.avatar, CONFIG.name);

$("butterflies").hidden = CONFIG.decoration !== "butterfly";
$("decoration").hidden = ["butterfly", "none", ""].includes(CONFIG.decoration);
if (!$("decoration").hidden && CONFIG.decoration !== "hearts") {
  const img = new Image();
  img.alt = "";
  img.src = CONFIG.decoration;
  $("decoration").replaceChildren(img);
}

document.body.classList.toggle("bg-left", CONFIG.backgroundFit === "left");
if (CONFIG.background) {
  const isVideo = /\.(mp4|webm)$/i.test(CONFIG.background);
  const el = document.createElement(isVideo ? "video" : "img");
  if (isVideo) Object.assign(el, { muted: true, loop: true, autoplay: true, playsInline: true });
  else el.alt = "";
  el.onerror = () => el.remove();
  if (isVideo && calm) el.autoplay = false;
  el.src = CONFIG.background;
  $("background").append(el);
}

for (const s of CONFIG.socials) {
  const el = document.createElement(s.url ? "a" : "button");
  if (s.url) Object.assign(el, { href: s.url, target: "_blank", rel: "noopener noreferrer" });
  else {
    el.type = "button";
    el.onclick = async () => {
      if (!s.copy) return toast(`Chưa có link ${s.label}`);
      try {
        await navigator.clipboard.writeText(s.copy);
        toast(`Đã sao chép: ${s.copy}`);
      } catch {
        toast(`${s.label}: ${s.copy}`);
      }
    };
  }
  el.style.setProperty("--c", s.color);
  el.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${BACKING[s.icon] || ""}<path fill-rule="${s.icon === "squares" ? "evenodd" : "nonzero"}" d="${ICONS[s.icon]}"/></svg><span></span>`;
  el.lastChild.textContent = s.label;
  $("socials").append(el);
}

/* ---------- Lượt xem (chỉ đếm trên trình duyệt này) ---------- */
let visits = 0;
try {
  visits = Number(localStorage.getItem("visits") || 0);
  if (!sessionStorage.getItem("counted")) {
    localStorage.setItem("visits", ++visits);
    sessionStorage.setItem("counted", "1");
  }
} catch { /* trình duyệt chặn lưu trữ */ }
$("views").textContent = (CONFIG.viewsBase + Math.max(0, visits - 1)).toLocaleString("vi-VN");

/* ---------- Discord ---------- */
function showDiscord({ username, avatar, activity, status }) {
  $("discordName").textContent = username;
  $("discordActivity").textContent = activity;
  $("discordStatus").className = "status " + status;
  $("discordStatus").title = status;
  if ($("discordAvatar").dataset.src !== avatar) setImage($("discordAvatar"), avatar, username);
}
async function syncDiscord() {
  try {
    const res = await fetch("https://api.lanyard.rest/v1/users/" + CONFIG.discord.userId);
    const { success, data } = await res.json();
    if (!success) return;
    const u = data.discord_user;
    const custom = data.activities.find((a) => a.type === 4);
    const game = data.activities.find((a) => a.type !== 4);
    showDiscord({
      username: u.username,
      avatar: u.avatar ? `https://cdn.discordapp.com/avatars/${u.id}/${u.avatar}.png?size=256` : CONFIG.discord.avatar,
      activity: custom?.state || game?.name || CONFIG.discord.activity,
      status: data.discord_status,
    });
  } catch { /* mất mạng: giữ thông tin hiện tại */ }
}
showDiscord(CONFIG.discord);
if (CONFIG.discord.userId) {
  syncDiscord();
  setInterval(syncDiscord, 30000);
}

/* ---------- Gõ chữ bio ---------- */
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
async function typeBio() {
  const el = $("bio");
  if (calm) { el.textContent = CONFIG.bio[0]; return; }
  for (let i = 0; ; i = (i + 1) % CONFIG.bio.length) {
    const chars = [...CONFIG.bio[i]];
    for (let n = 1; n <= chars.length; n++) { el.textContent = chars.slice(0, n).join(""); await wait(85); }
    await wait(3500);
    for (let n = chars.length; n >= 0; n--) { el.textContent = chars.slice(0, n).join(""); await wait(40); }
    await wait(400);
  }
}

/* ---------- Nhạc ---------- */
const audio = $("audio");
const seek = $("seek");
const range = $("volumeRange");
let index = 0;
let seeking = false;

const fmt = (s) => Number.isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}` : "0:00";
const setFill = (el, pct) => el.style.setProperty("--fill", pct + "%");

function loadTrack(i) {
  index = (i + CONFIG.tracks.length) % CONFIG.tracks.length;
  const t = CONFIG.tracks[index];
  $("trackTitle").textContent = t.title;
  setImage($("cover"), t.cover, "♪");
  audio.src = t.src;
  seek.value = 0;
  setFill(seek, 0);
  $("timeNow").textContent = $("timeTotal").textContent = "0:00";
}
function play() {
  audio.play().catch((e) => {
    if (e.name === "NotSupportedError") toast(`Không mở được file nhạc: ${CONFIG.tracks[index].src}`);
  });
}
function showPlaying() {
  $("player").classList.toggle("playing", !audio.paused);
  $("playBtn").innerHTML = audio.paused ? SVG.play : SVG.pause;
  $("playBtn").setAttribute("aria-label", audio.paused ? "Phát" : "Tạm dừng");
}
function saveVolume() {
  try { localStorage.setItem("volume", audio.volume); } catch { /* bị chặn lưu trữ */ }
}
function changeTrack(step) { loadTrack(index + step); play(); }

$("playBtn").onclick = () => (audio.paused ? play() : audio.pause());
$("prevBtn").onclick = () => changeTrack(-1);
$("nextBtn").onclick = () => changeTrack(1);
audio.onplay = audio.onpause = showPlaying;
audio.onended = () => changeTrack(1);
audio.onloadedmetadata = () => { $("timeTotal").textContent = fmt(audio.duration); };
audio.ontimeupdate = () => {
  if (seeking || !audio.duration) return;
  const pct = (audio.currentTime / audio.duration) * 100;
  seek.value = pct;
  setFill(seek, pct);
  $("timeNow").textContent = fmt(audio.currentTime);
};
seek.oninput = () => {
  seeking = true;
  setFill(seek, seek.value);
  $("timeNow").textContent = fmt((seek.value / 100) * audio.duration);
};
seek.onchange = () => {
  if (audio.duration) audio.currentTime = (seek.value / 100) * audio.duration;
  seeking = false;
};

function showVolume() {
  const silent = audio.muted || audio.volume === 0;
  $("muteBtn").innerHTML = silent ? SVG.muted : SVG.sound;
  $("muteBtn").setAttribute("aria-label", silent ? "Bật tiếng" : "Tắt tiếng");
  range.value = audio.muted ? 0 : audio.volume;
  setFill(range, range.value * 100);
}
range.onchange = saveVolume;
range.oninput = () => { audio.muted = false; audio.volume = range.value; };
$("muteBtn").onclick = () => {
  if (audio.volume === 0) { audio.volume = CONFIG.volume || 0.5; audio.muted = false; }
  else audio.muted = !audio.muted;
};
audio.onvolumechange = showVolume;

let savedVolume = null;
try { savedVolume = localStorage.getItem("volume"); } catch { /* bị chặn lưu trữ */ }
audio.volume = savedVolume === null ? CONFIG.volume : Math.min(1, Math.max(0, Number(savedVolume) || 0));
const hasMusic = CONFIG.tracks.length > 0;
if (hasMusic) loadTrack(0);
$("player").hidden = $("volume").hidden = !hasMusic;
showPlaying();
showVolume();

/* ---------- Vào trang ---------- */
$("enter").onclick = () => {
  if (document.body.classList.contains("entered")) return;
  document.body.classList.add("entered");
  $("page").inert = false;
  if (hasMusic) play();
  typeBio();
};

/* ---------- Nghiêng 3D theo chuột ---------- */
// Hướng nghiêng từ -1 đến 1. CSS dùng --px, --py để xoay card, đổi cạnh dày, bóng và ánh sáng
const view = { x: 0, y: 0 };
if (CONFIG.tilt && !calm) {
  const root = document.documentElement;
  let pointer = null;     // null: không có chuột (điện thoại, chuột rời trang) thì tự đung đưa
  let held = false;       // đang kéo thanh nhạc hoặc âm lượng thì giữ yên card
  // Tính theo cửa sổ, không theo card đang xoay, để không bị giật
  addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch") return;
    pointer = { x: (e.clientX / innerWidth) * 2 - 1, y: (e.clientY / innerHeight) * 2 - 1 };
  });
  root.addEventListener("pointerleave", () => { pointer = null; });
  addEventListener("pointerdown", (e) => { held = e.target instanceof HTMLInputElement; });
  for (const type of ["pointerup", "pointercancel"]) addEventListener(type, () => { held = false; });

  let last = performance.now();
  const follow = (now) => {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    if (!held) {
      const goal = pointer || { x: Math.sin(now / 1900) * 0.45, y: Math.cos(now / 2500) * 0.35 };
      const ease = 1 - Math.exp(-dt * (pointer ? 7 : 2));
      view.x += (goal.x - view.x) * ease;
      view.y += (goal.y - view.y) * ease;
      root.style.setProperty("--px", view.x.toFixed(4));
      root.style.setProperty("--py", view.y.toFixed(4));
    }
    requestAnimationFrame(follow);
  };
  requestAnimationFrame(follow);
}

/* ---------- Trái tim 3D bay lên ---------- */
if (CONFIG.hearts > 0 && !calm) {
  const canvas = $("hearts");
  const ctx = canvas.getContext("2d");
  const heart = new Path2D("M0 10C-18-3-13-17-5-15-2-14 0-11 0-9 0-11 2-14 5-15 13-17 18-3 0 10Z");
  const LAYERS = 9, THICK = 11;          // xếp nhiều lát mỏng để tạo khối
  // Tim ở xa nhạt màu hơn tim ở gần
  const paint = (light, base, dark) => {
    const face = ctx.createRadialGradient(-5, -10, 0, -1, -4, 17);
    face.addColorStop(0, light);
    face.addColorStop(0.45, base);
    face.addColorStop(1, dark);
    return { face, side: dark };
  };
  const NEAR = paint("#fff3f5", "#f6b1bd", "#dd8397");
  const FAR = paint("#ffffff", "#f8d3da", "#e9b4c0");

  let w, h;
  const resize = () => {
    const dpr = devicePixelRatio || 1;
    w = innerWidth; h = innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  addEventListener("resize", resize);
  resize();

  // z: 0 là xa, 1 là gần. Vẽ từ xa tới gần. Tim lắc qua lại khoảng 57 độ, không xoay hẳn sang cạnh
  const items = Array.from({ length: CONFIG.hearts }, () => ({
    x: Math.random(), y: Math.random() * h, z: Math.random(),
    speed: 14 + Math.random() * 10, turn: 0.5 + Math.random() * 0.7, phase: Math.random() * 6.28,
  })).sort((a, b) => a.z - b.z);

  const drawHeart = (angle, { face, side }) => {
    const sin = Math.sin(angle), cos = Math.cos(angle);
    for (let i = 0; i < LAYERS; i++) {
      const t = (i / (LAYERS - 1)) * 2 - 1;                 // -1: mặt sau, 1: mặt trước
      const round = 1 - 0.22 * t * t;                       // bo tròn cạnh
      ctx.save();
      ctx.translate(t * Math.sign(cos || 1) * sin * THICK / 2, 0);
      ctx.scale(Math.max(Math.abs(cos), 0.1) * round, round);
      ctx.fillStyle = i === LAYERS - 1 ? face : side;
      ctx.fill(heart);
      ctx.restore();
    }
  };

  let last = performance.now();
  const frame = (now) => {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    ctx.clearRect(0, 0, w, h);
    for (const f of items) {
      f.y -= f.speed * (0.6 + f.z) * dt;
      if (f.y < -40) { f.y = h + 40; f.x = Math.random(); }
      const size = (0.4 + f.z * 0.8) * Math.min(1, Math.max(0, f.y / (h * 0.2)));   // nhỏ dần khi lên cao
      if (!size) continue;
      ctx.save();
      ctx.translate(f.x * w + Math.sin(now / 1600 + f.phase) * 16 - view.x * f.z * 40, f.y - view.y * f.z * 24);
      ctx.rotate(Math.sin(now / 1900 + f.phase) * 0.3);
      ctx.scale(size, size);
      drawHeart(Math.sin((now / 1000) * f.turn + f.phase), f.z < 0.4 ? FAR : NEAR);
      ctx.restore();
    }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
