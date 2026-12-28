// UI strings. story titles/summaries come with the data; article headlines stay turkish.
// a few strings contain markup on purpose; they're static, never user data.

export const TEXT = {
  tr: {
    subtitle: "Aynı haber muhalif, bağımsız ve iktidara yakın basında nasıl yer buluyor?",
    aboutBody:
      "<b>{n}</b> haber sitesinin başlıklarını tarar ve aynı olayı anlatanları bir araya getirir. " +
      "Çubuk, haberin hangi kesimde ne kadar yer bulduğunu gösterir. " +
      "Kaynakların neden o grupta olduğu sayfanın altında yazıyor.",
    light: "Açık tema",
    dark: "Koyu tema",
    moreStories: "Diğer haberler",
    updated: "Son güncelleme",
    betaNote: "",
    timeframe: "Zaman aralığı",
    time1: "Bugün",
    time7: "Bu hafta",
    time30: "Bu ay",
    topics: "Konu filtresi",
    allStories: "Hepsi",
    agenda: "Gündem",
    blindspots: "Kör noktalar",
    blindspotsBody:
      "İktidara yakın ya da muhalif basının kapsamının <b>%10'un altında</b> kaldığı haberler. " +
      "Sadece en az 3 kaynağın yer verdiği haberler hesaba katılır.",
    missedByOpposition: "Muhalif basının atladıkları",
    missedByProgov: "İktidara yakın basının atladıkları",
    oppCoverage: "Muhalif kapsamı",
    progovCoverage: "İktidara yakın kapsamı",
    noOppMiss: "Şu an muhalif basının atladığı bir gündem yok.",
    noProgovMiss: "Şu an iktidara yakın basının atladığı bir gündem yok.",
    moreBlindspots: "Diğerleri",
    sources: (n) => `${n} kaynak`,
    articles: (n) => `${n} haber`,
    headlines: "Manşetler",
    noArticles: "Bu kesimden haber yok.",
    share: "Paylaş",
    copied: "Bağlantı kopyalandı",
    close: "Kapat",
    allTime: "Son 30 gün",
    storyGone: "Bu haber artık listede değil. Haberler 30 gün sonra arşivden düşer.",
    emptyWindow: "Bu zaman aralığında henüz gruplanmış haber yok.",
    tryWeek: "Bu haftaya bak",
    noData: "Veri yüklenemedi. Sayfayı yenilemeyi deneyin.",
    loading: "Yükleniyor…",
    methodology: "Kaynaklar ve yöntem",
    removed: "Listeden çıkarılan kaynaklar",
    status: { sourced: "Kaynaklı", review: "Değerlendirme sürüyor", disputed: "Tartışmalı" },
    footer: "Başlıklar {n} haber sitesinin RSS akışından gelir, Google Gemini ile gruplanır.",
    disclaimer: "Bu site senin hakkında veri toplamaz, çerez kullanmaz. Haberler yayıncılarına aittir.",
    sourceCode: "Kaynak kodu",
  },
  en: {
    subtitle: "How opposition, independent and pro-government papers in Turkey cover the same story.",
    aboutBody:
      "Reads the headlines of <b>{n}</b> news sites and puts the ones about the same event together. " +
      "The bar shows how much each side covered it. " +
      "Why an outlet is in its group is explained at the bottom of the page.",
    light: "Light theme",
    dark: "Dark theme",
    moreStories: "More stories",
    updated: "Last updated",
    betaNote: "Article headlines are shown in their original Turkish.",
    timeframe: "Timeframe",
    time1: "Today",
    time7: "This week",
    time30: "This month",
    topics: "Topic filter",
    allStories: "All",
    agenda: "Top Stories",
    blindspots: "Blindspots",
    blindspotsBody:
      "Stories where pro-government or opposition media coverage stays <b>below 10%</b>. " +
      "Only stories covered by at least 3 outlets are counted.",
    missedByOpposition: "Missed by the opposition press",
    missedByProgov: "Missed by the pro-government press",
    oppCoverage: "opposition coverage",
    progovCoverage: "pro-gov coverage",
    noOppMiss: "Currently no major blindspots for opposition media.",
    noProgovMiss: "Currently no major blindspots for pro-government media.",
    moreBlindspots: "More",
    sources: (n) => `${n} ${n === 1 ? "source" : "sources"}`,
    articles: (n) => `${n} ${n === 1 ? "article" : "articles"}`,
    headlines: "Headlines",
    noArticles: "No coverage from this side.",
    share: "Share",
    copied: "Link copied",
    close: "Close",
    allTime: "Last 30 days",
    storyGone: "This story is no longer listed. Stories drop out after 30 days.",
    emptyWindow: "No grouped stories in this timeframe yet.",
    tryWeek: "Show this week",
    noData: "Couldn't load the data. Try reloading the page.",
    loading: "Loading…",
    methodology: "Sources and method",
    removed: "Removed outlets",
    status: { sourced: "Sourced", review: "Under review", disputed: "Disputed" },
    footer: "Headlines come from the RSS feeds of {n} news sites and are grouped with Google Gemini.",
    disclaimer: "This site collects nothing about you and sets no cookies. The news belongs to its publishers.",
    sourceCode: "Source code",
  },
};

export const GROUP_LABEL = {
  tr: { opposition: "Muhalif", independent: "Ana akım / Bağımsız", progov: "İktidara yakın" },
  en: { opposition: "Opposition", independent: "Mainstream / Independent", progov: "Pro-government" },
};

// shorter versions for bar tooltips and tabs on small screens.
export const GROUP_SHORT = {
  tr: { opposition: "Muhalif", independent: "Ana akım", progov: "İktidara yakın" },
  en: { opposition: "Opposition", independent: "Mainstream", progov: "Pro-gov" },
};

export const TAGS_EN = {
  "#İçPolitika": "#DomesticPolitics", "#DışPolitika": "#ForeignPolicy",
  "#EkonomiVePiyasalar": "#Economy&Markets", "#EnflasyonVeGeçim": "#Inflation&Living",
  "#AdaletVeYargı": "#Justice&Law", "#AnayasaVeMeclis": "#Constitution&Parliament",
  "#SeçimVePartiler": "#Elections&Parties", "#GüvenlikVeTerör": "#Security&Terrorism",
  "#SavunmaSanayii": "#DefenseIndustry", "#GöçVeSığınmacılar": "#Migration&Refugees",
  "#Eğitim": "#Education", "#Sağlık": "#Health", "#KadınVeÇocukHakları": "#Women&ChildrenRights",
  "#İnsanHaklarıVeHukuk": "#HumanRights", "#MedyaVeİfadeÖzgürlüğü": "#Media&FreeSpeech",
  "#YerelYönetimler": "#LocalGov", "#ÇevreVeİklim": "#Environment&Climate",
  "#DepremVeAfet": "#Earthquake&Disaster",
  "#EmekVeÇalışmaHayatı": "#Labour&Work", "#Enerji": "#Energy",
  "#BilimVeTeknoloji": "#Science&Tech", "#TarımVeGıda": "#Agriculture&Food",
  "#KültürVeSanat": "#Culture&Arts", "#Spor": "#Sports",
};

export const METHOD = {
  tr: (updated, repoUrl) => `
    <p><b>Gruplar nasıl belirlendi?</b> Her kaynak; sahiplik yapısı ve bağımsız kuruluşların (Reuters Institute Digital News Report,
    Media Bias/Fact Check, Media Ownership Monitor) değerlendirmeleri esas alınarak üç gruptan birine yerleştirilir. Türkiye'de medyadaki
    temel ayrım sol–sağ değil, iktidara yakınlık–muhalefet ekseninde olduğu için gruplar bu eksende tanımlanmıştır.</p>
    <p><b>Kapsam çubukları:</b> Gruplardaki kaynak sayıları farklı olduğu için önce her grubun kendi kaynaklarının yüzde kaçının habere
    yer verdiği hesaplanır, sonra bu oranlar karşılaştırılır.</p>
    <p><b>Kör noktalar:</b> En az 3 kaynağın yer verdiği bir haberde bir grubun payı %10'un altındaysa haber o grubun kör noktası sayılır.
    Hesap RSS beslemelerinde görünen haberlere dayanır; kör nokta, o grubun haberi hiç yapmadığını kesin olarak göstermez.</p>
    <p><b>Gruplama ve özetler:</b> Aynı olayı anlatan haberler Google Gemini ile gruplanır. Özetleri de yapay zekâ yazar, hata
    içerebilir.</p>
    <p>Sınıflandırmaların son gözden geçirilme tarihi: ${updated}.${repoUrl
      ? ` Hatalı bulduğunuz bir sınıflandırmayı <a href="${repoUrl}/issues" target="_blank" rel="noopener">GitHub üzerinden</a> bildirebilirsiniz.`
      : ""}</p>`,
  en: (updated, repoUrl) => `
    <p><b>How are outlets grouped?</b> Each outlet is placed in one of three groups based on ownership and on assessments by independent
    organisations (Reuters Institute Digital News Report, Media Bias/Fact Check, Media Ownership Monitor). In Turkey the main media divide
    is not left vs. right but proximity to the government vs. opposition, so the groups follow that axis.</p>
    <p><b>Coverage bars:</b> Groups have different numbers of outlets, so we first compute what share of each group's outlets covered a
    story, then compare these shares.</p>
    <p><b>Blindspots:</b> For stories covered by at least 3 outlets, a group's share below 10% marks a blindspot. This is based on what
    appears in RSS feeds; a blindspot does not prove that a group ignored the story entirely.</p>
    <p><b>Clustering &amp; summaries:</b> Stories about the same event are grouped with Google Gemini. The summaries are
    AI-generated too and may contain errors.</p>
    <p>Classification last reviewed: ${updated}. Explanations below are in Turkish.${repoUrl
      ? ` Spotted a wrong classification? <a href="${repoUrl}/issues" target="_blank" rel="noopener">Open an issue on GitHub</a>.`
      : ""}</p>`,
};
