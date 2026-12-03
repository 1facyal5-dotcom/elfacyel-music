const STORAGE_KEY = "elfacyel_music_catalog_v1";
const LANG_KEY = "elfacyel_music_lang_v1";

const DEFAULT_RELEASES = [
  {
    id: "kohl-qatrane-2026",
    title: "كحل قطران",
    artist: "ELFACYEL",
    releaseDate: "2026-12-07",
    genre: "Rai Drill / Emotional",
    status: "Scheduled",
    isrc: "Pending",
    upc: "Pending",
    cover: "assets/covers/kohl-qatrane.jpg",
    wav: "masters/kohl-qatrane.wav",
    streamUrl: "",
    videoUrl: "",
    notes: "Scheduled single under ELFACYEL MUSIC."
  },
  {
    id: "hikayatuna-ma-kamlatch-2026",
    title: "حكايتنا ما كملتش",
    artist: "ELFACYEL",
    releaseDate: "2026-11-30",
    genre: "Dark Trap / Melodic",
    status: "Review / Rejected",
    isrc: "Pending",
    upc: "Pending",
    cover: "assets/covers/hikayatuna-ma-kamlatch.jpg",
    wav: "masters/hikayatuna-ma-kamlatch.wav",
    streamUrl: "",
    videoUrl: "",
    notes: "Original rejection noted — verify 3000x3000 cover and WAV master before next step."
  },
  {
    id: "hayer-bil-mawt-2026",
    title: "حاير بالموت",
    artist: "ELFACYEL",
    releaseDate: "2026-12-14",
    genre: "Rai Drill / Cinematic",
    status: "Scheduled",
    isrc: "Pending",
    upc: "Pending",
    cover: "assets/covers/hayer-bil-mawt.jpg",
    wav: "masters/hayer-bil-mawt.wav",
    streamUrl: "",
    videoUrl: "",
    notes: "Scheduled single under ELFACYEL MUSIC."
  },
  {
    id: "daqiqa-wa-daqiqa-2026",
    title: "دقيقة وردقيقة",
    artist: "ELFACYEL",
    releaseDate: "2026-10-23",
    genre: "Algerian Rap / Drill",
    status: "Released",
    isrc: "Pending",
    upc: "Pending",
    cover: "assets/covers/daqiqa-wa-daqiqa.jpg",
    wav: "masters/daqiqa-wa-daqiqa.wav",
    streamUrl: "",
    videoUrl: "",
    notes: "October 2026 release record."
  }
];

const I18N = {
  ar: {
    dir: "rtl",
    tagline: "من الجزائر إلى العالم 🇩🇿🌍",
    nav_home: "الرئيسية",
    nav_artists: "الفنانون",
    nav_releases: "الإصدارات",
    nav_archive: "أرشيف الماستر",
    nav_dashboard: "لوحة الإدارة",
    nav_rights: "الحقوق",
    nav_contact: "التواصل",
    hero_desc: "علامة موسيقية جزائرية مستقلة تأسست لتقديم إنتاج فني وصوتي حر دون اشتراكات شهرية أو قيود وسطاء، من الجزائر إلى العالم.",
    cta_releases: "استكشف الإصدارات",
    cta_dashboard: "فتح لوحة الإدارة",
    latest_label: "أحدث الإصدارات المسجلة",
    sec_artists: "ARTISTS — ELFACYEL",
    artist_role: "فنان، كاتب، ومنتج موسيقي مستقل — مؤسس ELFACYEL MUSIC",
    artist_bio: "ELFACYEL فنان، كاتب، ومنتج موسيقي مستقل من الجزائر، ومؤسس علامة ELFACYEL MUSIC. يمزج بين الدارجة الجزائرية ولمسات فرنسية وإنجليزية في طابع درامي وعاطفي يجمع بين البيانو، الكمان أو الكمنجة، الإيقاعات التقليدية، و808 الدريل.",
    artist_discography_title: "الكتالوج الحالي",
    artist_links_title: "المنصات والقنوات الرسمية",
    sec_releases: "RELEASES",
    sec_archive: "MASTER ARCHIVE",
    archive_note: "سجل أرشيفي مرجعي لتتبع ملفات WAV الأصلية، الأغلفة (3000×3000 JPG)، الكلمات الكاملة، البيانات الوصفية، وسجلات الملكية والإنتاج.",
    sec_dashboard: "LABEL DASHBOARD",
    add_release_title: "إضافة / تحديث إصدار في الكتالوج",
    save_release_btn: "حفظ الإصدار",
    backup_title: "إدارة النسخ الاحتياطي والبيانات",
    backup_desc: "يتم حفظ بياناتك تلقائياً في المتصفح ويمكنك تصديرها كملف JSON احتياطي في أي وقت أو استيرادها على جهاز آخر.",
    sec_rights: "RIGHTS & OWNERSHIP",
    sec_contact: "CONTACT"
  },
  en: {
    dir: "ltr",
    tagline: "From Algeria to the World 🇩🇿🌍",
    nav_home: "Home",
    nav_artists: "Artists",
    nav_releases: "Releases",
    nav_archive: "Master Archive",
    nav_dashboard: "Dashboard",
    nav_rights: "Rights",
    nav_contact: "Contact",
    hero_desc: "Independent Algerian music label built for full creative and master control with zero monthly subscriptions.",
    cta_releases: "Explore Releases",
    cta_dashboard: "Open Dashboard",
    latest_label: "Catalog Highlights",
    sec_artists: "ARTISTS — ELFACYEL",
    artist_role: "Independent Artist, Songwriter & Producer — Founder of ELFACYEL MUSIC",
    artist_bio: "ELFACYEL is an independent artist, songwriter, and producer from Algeria, and the founder of ELFACYEL MUSIC—blending Algerian Darija with French and English touches over dark cinematic arrangements, traditional percussion, and sliding 808 drill basslines.",
    artist_discography_title: "Current Catalog",
    artist_links_title: "Official Channels",
    sec_releases: "RELEASES",
    sec_archive: "MASTER ARCHIVE",
    archive_note: "Reference registry for original WAV masters, 3000×3000 JPG covers, lyrics, metadata, and ownership records.",
    sec_dashboard: "LABEL DASHBOARD",
    add_release_title: "Add / Update Catalog Release",
    save_release_btn: "Save Release",
    backup_title: "Backup & Data Portability",
    backup_desc: "Data is stored locally in your browser and can be exported or imported anytime as a JSON backup.",
    sec_rights: "RIGHTS & OWNERSHIP",
    sec_contact: "CONTACT"
  },
  fr: {
    dir: "ltr",
    tagline: "De l'Algérie au Monde 🇩🇿🌍",
    nav_home: "Accueil",
    nav_artists: "Artistes",
    nav_releases: "Sorties",
    nav_archive: "Archives Master",
    nav_dashboard: "Tableau de Bord",
    nav_rights: "Droits",
    nav_contact: "Contact",
    hero_desc: "Label musical indépendant algérien conçu pour garder la maîtrise de vos masters et de votre catalogue sans abonnement mensuel.",
    cta_releases: "Voir les Sorties",
    cta_dashboard: "Ouvrir le Tableau",
    latest_label: "Aperçu du Catalogue",
    sec_artists: "ARTISTS — ELFACYEL",
    artist_role: "Artiste, Auteur et Producteur Indépendant — Fondateur d'ELFACYEL MUSIC",
    artist_bio: "ELFACYEL est un artiste, auteur et producteur indépendant d'Algérie, fondateur d'ELFACYEL MUSIC, mêlant Darija algérienne, touches de français et d'anglais, ambiances sombres et basses 808 drill.",
    artist_discography_title: "Catalogue Actuel",
    artist_links_title: "Liens Officiels",
    sec_releases: "RELEASES",
    sec_archive: "MASTER ARCHIVE",
    archive_note: "Registre de référence pour les masters WAV, pochettes 3000×3000 JPG, paroles, métadonnées et droits.",
    sec_dashboard: "LABEL DASHBOARD",
    add_release_title: "Ajouter / Mettre à jour une Sortie",
    save_release_btn: "Enregistrer",
    backup_title: "Sauvegarde & Export JSON",
    backup_desc: "Vos données sont enregistrées localement dans le navigateur et exportables en JSON à tout moment.",
    sec_rights: "RIGHTS & OWNERSHIP",
    sec_contact: "CONTACT"
  }
};

let editingId = null;

function loadReleases() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_RELEASES));
      return [...DEFAULT_RELEASES];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [...DEFAULT_RELEASES];
  } catch {
    return [...DEFAULT_RELEASES];
  }
}

function saveReleases(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

function applyLanguage(lang) {
  const dict = I18N[lang] || I18N.ar;
  document.documentElement.lang = lang;
  document.documentElement.dir = dict.dir;
  localStorage.setItem(LANG_KEY, lang);

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });

  const bioEl = document.getElementById("artistBioText");
  if (bioEl) bioEl.textContent = dict.artist_bio;
}

function renderAll() {
  const releases = loadReleases();
  const query = (document.getElementById("releaseSearch")?.value || "").trim().toLowerCase();
  const statusFilter = document.getElementById("statusFilter")?.value || "ALL";

  const latestList = document.getElementById("latestReleasesList");
  if (latestList) {
    latestList.innerHTML = releases
      .slice(0, 4)
      .map(
        (r) => `
        <div class="mini-item">
          <div>
            <strong>${escapeHtml(r.title)}</strong>
            <div class="muted" style="font-size:0.78rem;">${escapeHtml(r.artist)} · ${escapeHtml(r.releaseDate || "-")}</div>
          </div>
          <span class="badge">${escapeHtml(r.status)}</span>
        </div>`
      )
      .join("");
  }

  const discographyEl = document.getElementById("artistDiscography");
  if (discographyEl) {
    discographyEl.innerHTML = releases
      .map((r) => `<li class="mini-item"><span>${escapeHtml(r.title)}</span><span class="muted">${escapeHtml(r.releaseDate || "")}</span></li>`)
      .join("");
  }

  const filtered = releases.filter((r) => {
    const matchesStatus = statusFilter === "ALL" || r.status === statusFilter;
    const hay = `${r.title} ${r.artist} ${r.genre} ${r.status} ${r.isrc} ${r.upc}`.toLowerCase();
    return matchesStatus && (!query || hay.includes(query));
  });

  const releasesGrid = document.getElementById("releasesGrid");
  if (releasesGrid) {
    releasesGrid.innerHTML = filtered.length
      ? filtered
          .map(
            (r) => `
          <article class="release-card">
            <div>
              <div class="release-top">
                <h3 class="release-title">${escapeHtml(r.title)}</h3>
                <span class="badge">${escapeHtml(r.status)}</span>
              </div>
              <p class="muted" style="font-size:0.85rem; margin-bottom:10px;">${escapeHtml(r.artist)} · ${escapeHtml(r.genre || "Independent")}</p>
              <div class="release-meta">
                <div>Date: ${escapeHtml(r.releaseDate || "-")}</div>
                <div>ISRC: ${escapeHtml(r.isrc || "Pending")}</div>
                <div>UPC: ${escapeHtml(r.upc || "Pending")}</div>
                <div>Cover: ${escapeHtml(r.cover || "-")}</div>
              </div>
            </div>
            <div class="card-actions">
              <button type="button" class="btn btn-secondary btn-sm" onclick="editRelease('${r.id}')">Edit</button>
              <button type="button" class="btn btn-danger-outline btn-sm" onclick="deleteRelease('${r.id}')">Delete</button>
            </div>
          </article>`
          )
          .join("")
      : `<p class="muted">No matching releases found.</p>`;
  }

  const archiveGrid = document.getElementById("archiveGrid");
  if (archiveGrid) {
    archiveGrid.innerHTML = releases
      .map(
        (r) => `
        <div class="archive-row">
          <div>
            <strong>${escapeHtml(r.title)}</strong>
            <div class="muted" style="font-size:0.82rem;">WAV: ${escapeHtml(r.wav || "-")} | Cover: ${escapeHtml(r.cover || "-")}</div>
            <div class="muted" style="font-size:0.8rem;">${escapeHtml(r.notes || "")}</div>
          </div>
          <span class="pill">℗ © 2026 ELFACYEL MUSIC</span>
        </div>`
      )
      .join("");
  }

  document.getElementById("statTotal").textContent = String(releases.length);
  document.getElementById("statScheduled").textContent = String(releases.filter((r) => r.status === "Scheduled").length);
  document.getElementById("statReleased").textContent = String(releases.filter((r) => r.status === "Released").length);
}

function editRelease(id) {
  const releases = loadReleases();
  const item = releases.find((r) => r.id === id);
  if (!item) return;

  editingId = item.id;
  document.getElementById("fTitle").value = item.title || "";
  document.getElementById("fArtist").value = item.artist || "ELFACYEL";
  document.getElementById("fDate").value = item.releaseDate || "";
  document.getElementById("fGenre").value = item.genre || "";
  document.getElementById("fStatus").value = item.status || "Scheduled";
  document.getElementById("fIsrc").value = item.isrc || "";
  document.getElementById("fUpc").value = item.upc || "";
  document.getElementById("fCover").value = item.cover || "";
  document.getElementById("fWav").value = item.wav || "";
  document.getElementById("fStream").value = item.streamUrl || "";
  document.getElementById("fVideo").value = item.videoUrl || "";
  document.getElementById("fNotes").value = item.notes || "";
  document.getElementById("dashboard").scrollIntoView({ behavior: "smooth" });
}

function deleteRelease(id) {
  const next = loadReleases().filter((r) => r.id !== id);
  saveReleases(next);
  if (editingId === id) resetForm();
  renderAll();
}

function resetForm() {
  editingId = null;
  document.getElementById("releaseForm")?.reset();
  document.getElementById("fArtist").value = "ELFACYEL";
}

function escapeHtml(str) {
  return String(str || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

document.addEventListener("DOMContentLoaded", () => {
  const savedLang = localStorage.getItem(LANG_KEY) || "ar";
  applyLanguage(savedLang);

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  document.getElementById("releaseSearch")?.addEventListener("input", renderAll);
  document.getElementById("statusFilter")?.addEventListener("change", renderAll);
  document.getElementById("clearFormBtn")?.addEventListener("click", resetForm);

  document.getElementById("releaseForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const releases = loadReleases();
    const entry = {
      id: editingId || `rel-${Date.now()}`,
      title: document.getElementById("fTitle").value.trim(),
      artist: document.getElementById("fArtist").value.trim() || "ELFACYEL",
      releaseDate: document.getElementById("fDate").value,
      genre: document.getElementById("fGenre").value.trim(),
      status: document.getElementById("fStatus").value,
      isrc: document.getElementById("fIsrc").value.trim() || "Pending",
      upc: document.getElementById("fUpc").value.trim() || "Pending",
      cover: document.getElementById("fCover").value.trim(),
      wav: document.getElementById("fWav").value.trim(),
      streamUrl: document.getElementById("fStream").value.trim(),
      videoUrl: document.getElementById("fVideo").value.trim(),
      notes: document.getElementById("fNotes").value.trim()
    };

    const idx = releases.findIndex((r) => r.id === entry.id);
    if (idx >= 0) releases[idx] = entry;
    else releases.unshift(entry);

    saveReleases(releases);
    resetForm();
    renderAll();
  });

  document.getElementById("exportJsonBtn")?.addEventListener("click", () => {
    const data = JSON.stringify(loadReleases(), null, 2);
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "elfacyel-music-catalog-backup.json";
    a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById("importJsonInput")?.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(String(reader.result || "[]"));
        if (!Array.isArray(imported)) throw new Error("Invalid format");
        saveReleases(imported);
        renderAll();
      } catch {
        alert("تعذر قراءة ملف JSON. تأكد من صحة البنية.");
      }
    };
    reader.readAsText(file);
  });

  document.getElementById("resetDemoBtn")?.addEventListener("click", () => {
    saveReleases([...DEFAULT_RELEASES]);
    resetForm();
    renderAll();
  });

  renderAll();
});
                       
