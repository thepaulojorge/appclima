/* ==================================================================
   1. TABELA DE CÓDIGOS WMO
   Traduz o "weather_code" da API em: texto PT, grupo (define o céu) e ícone.
   ================================================================== */
const WMO = {
  0:  { t: "Céu limpo",              g: "clear",   i: "sun" },
  1:  { t: "Predomínio de sol",      g: "clear",   i: "sun" },
  2:  { t: "Parcialmente nublado",   g: "cloud",   i: "cloudSun" },
  3:  { t: "Nublado",                g: "cloud",   i: "cloud" },
  45: { t: "Neblina",                g: "fog",     i: "fog" },
  48: { t: "Neblina com geada",      g: "fog",     i: "fog" },
  51: { t: "Garoa fraca",            g: "rain",    i: "rain" },
  53: { t: "Garoa",                  g: "rain",    i: "rain" },
  55: { t: "Garoa intensa",          g: "rain",    i: "rain" },
  56: { t: "Garoa congelante",       g: "rain",    i: "rain" },
  57: { t: "Garoa congelante forte", g: "rain",    i: "rain" },
  61: { t: "Chuva fraca",            g: "rain",    i: "rain" },
  63: { t: "Chuva",                  g: "rain",    i: "rain" },
  65: { t: "Chuva forte",            g: "rain",    i: "rain" },
  66: { t: "Chuva congelante",       g: "rain",    i: "rain" },
  67: { t: "Chuva congelante forte", g: "rain",    i: "rain" },
  71: { t: "Neve fraca",             g: "snow",    i: "snow" },
  73: { t: "Neve",                   g: "snow",    i: "snow" },
  75: { t: "Neve forte",             g: "snow",    i: "snow" },
  77: { t: "Grãos de neve",          g: "snow",    i: "snow" },
  80: { t: "Pancadas de chuva",      g: "rain",    i: "rain" },
  81: { t: "Pancadas fortes",        g: "rain",    i: "rain" },
  82: { t: "Pancadas violentas",     g: "rain",    i: "rain" },
  85: { t: "Pancadas de neve",       g: "snow",    i: "snow" },
  86: { t: "Pancadas de neve fortes",g: "snow",    i: "snow" },
  95: { t: "Trovoada",               g: "thunder", i: "thunder" },
  96: { t: "Trovoada com granizo",   g: "thunder", i: "thunder" },
  99: { t: "Trovoada com granizo",   g: "thunder", i: "thunder" },
};

/* Ícones SVG em linha */
const ICONS = {
  sun: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><circle cx="32" cy="32" r="12"/><path d="M32 6v8M32 50v8M6 32h8M50 32h8M13 13l6 6M45 45l6 6M51 13l-6 6M19 45l-6 6"/></svg>`,
  cloudSun: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="22" cy="20" r="8"/><path d="M22 6v4M8 20h4M12 10l3 3M32 10l-3 3"/><path d="M28 44a10 10 0 0 1 1-20 12 12 0 0 1 23 3 8 8 0 0 1-2 17H28z"/></svg>`,
  cloud: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"><path d="M20 46a11 11 0 0 1 1-22 13 13 0 0 1 25 3 9 9 0 0 1-2 19H20z"/></svg>`,
  rain: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 38a11 11 0 0 1 1-22 13 13 0 0 1 25 3 9 9 0 0 1-2 19H20z"/><path d="M24 48l-2 6M34 48l-2 6M44 48l-2 6"/></svg>`,
  snow: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 38a11 11 0 0 1 1-22 13 13 0 0 1 25 3 9 9 0 0 1-2 19H20z"/><path d="M26 50h.01M34 54h.01M42 50h.01"/></svg>`,
  fog: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M12 26h40M8 36h48M14 46h36"/></svg>`,
  thunder: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 36a11 11 0 0 1 1-22 13 13 0 0 1 25 3 9 9 0 0 1-2 19H20z"/><path d="M32 40l-6 10h8l-6 10"/></svg>`,
};

/* ==================================================================
   2. ATALHOS DE DOM
   ================================================================== */
const $ = (id) => document.getElementById(id);
const els = {
  form: $("form"), q: $("q"), geo: $("geo"), msg: $("msg"), suggest: $("suggest"),
  status: $("status"), city: $("city"), country: $("country"),
  icon: $("icon"), temp: $("temp"), desc: $("desc"), feels: $("feels"),
  wind: $("wind"), hum: $("hum"), uv: $("uv"), prec: $("prec"), days: $("days"),
  sunrise: $("sunrise"), sunset: $("sunset"),
  aqi: $("aqi"), aqiVal: $("aqiVal"), aqiLabel: $("aqiLabel"), aqiDot: $("aqiDot"),
};

/* Pequeno utilitário: adia a execução até o usuário parar de digitar */
function debounce(fn, ms) {
  let t;
  return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), ms); };
}

/* ==================================================================
   3. FUNÇÕES DE API (Open-Meteo — sem chave)
   ================================================================== */

// Retorna uma LISTA de cidades que batem com o texto (para o autocomplete).
// O parâmetro "signal" permite cancelar a requisição se outra for disparada.
async function searchCities(name, limit = 5, signal) {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=${limit}&language=pt&format=json`;
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error("network");
  const data = await res.json();
  return data.results || [];
}

// Previsão a partir de coordenadas (inclui nascer/pôr do sol)
async function getWeather(lat, lon) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}`
    + `&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m,is_day,precipitation,uv_index`
    + `&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset`
    + `&timezone=auto&forecast_days=6`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("network");
  return res.json();
}

// Qualidade do ar — endpoint SEPARADO da Open-Meteo
async function getAirQuality(lat, lon) {
  const url = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&current=us_aqi&timezone=auto`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("network");
  return res.json();
}

// Converte o número do AQI (padrão americano, 0–500) em categoria + cor
function aqiCategory(v) {
  if (v <= 50)  return { label: "Boa",                color: "#43a047" };
  if (v <= 100) return { label: "Moderada",           color: "#e6b800" };
  if (v <= 150) return { label: "Ruim p/ sensíveis",  color: "#fb8c00" };
  if (v <= 200) return { label: "Ruim",               color: "#e53935" };
  if (v <= 300) return { label: "Muito ruim",         color: "#8e24aa" };
  return              { label: "Perigosa",           color: "#6d4c41" };
}

/* ==================================================================
   4. AUTOCOMPLETE
   ================================================================== */
let acController = null; // controla o cancelamento da busca em voo
let suggestions = [];    // resultados atuais mostrados na lista
let activeIndex = -1;    // item destacado pelo teclado (-1 = nenhum)

// Dispara enquanto digita, mas só 250ms depois da última tecla (debounce)
const onType = debounce(async () => {
  const v = els.q.value.trim();
  if (v.length < 2) { closeSuggest(); return; }

  // cancela a busca anterior que ainda não voltou (evita respostas fora de ordem)
  if (acController) acController.abort();
  acController = new AbortController();

  try {
    const results = await searchCities(v, 5, acController.signal);
    renderSuggest(results);
  } catch (e) {
    if (e.name !== "AbortError") closeSuggest(); // ignora cancelamentos
  }
}, 250);

function renderSuggest(results) {
  suggestions = results;
  activeIndex = -1;
  if (!results.length) { closeSuggest(); return; }

  els.suggest.innerHTML = results.map((r, idx) => {
    const sub = [r.admin1, r.country].filter(Boolean).join(", ");
    return `<li role="option" id="opt-${idx}" data-index="${idx}">
      <span class="s-name">${r.name}</span>
      <span class="s-sub">${sub}</span>
    </li>`;
  }).join("");

  els.suggest.classList.add("show");
  els.q.setAttribute("aria-expanded", "true");
}

function closeSuggest() {
  els.suggest.classList.remove("show");
  els.q.setAttribute("aria-expanded", "false");
  els.q.removeAttribute("aria-activedescendant");
  activeIndex = -1;
}

// Move o destaque pelo teclado (com "volta ao início" no fim da lista)
function move(dir) {
  const n = suggestions.length;
  if (!n) return;
  activeIndex = (activeIndex + dir + n) % n;
  [...els.suggest.children].forEach((li, i) => li.classList.toggle("active", i === activeIndex));
  els.q.setAttribute("aria-activedescendant", `opt-${activeIndex}`);
}

// Seleciona uma sugestão: já temos as coordenadas, então nem refazemos o geocode
function selectSuggest(i) {
  const p = suggestions[i];
  if (!p) return;
  els.q.value = p.name;
  closeSuggest();
  loadByPlace({
    lat: p.latitude, lon: p.longitude, name: p.name,
    admin: p.admin1 || "", country: p.country_code || p.country || "",
  });
}

/* ==================================================================
   5. RENDERIZAÇÃO
   ================================================================== */
function skyTheme(group, isDay) {
  if (group === "clear") return isDay ? "clear-day" : "clear-night";
  if (group === "cloud") return isDay ? "cloudy-day" : "cloudy-night";
  return group;
}

// Pega só "HH:mm" da string "2026-07-13T06:45" (já no horário local do lugar)
const clock = (iso) => iso.split("T")[1].slice(0, 5);

function render(place, data) {
  const c = data.current;
  const d = data.daily;
  const info = WMO[c.weather_code] || WMO[0];

  document.body.dataset.sky = skyTheme(info.g, c.is_day === 1);

  els.city.textContent = place.name;
  els.country.textContent = [place.admin, place.country].filter(Boolean).join(" · ");

  els.icon.innerHTML = ICONS[info.i];
  els.temp.innerHTML = `${Math.round(c.temperature_2m)}<sup>°</sup>`;
  els.desc.textContent = info.t;
  els.feels.textContent = `Sensação ${Math.round(c.apparent_temperature)}°`;

  els.wind.textContent = `${Math.round(c.wind_speed_10m)} km/h`;
  els.hum.textContent  = `${c.relative_humidity_2m}%`;
  els.uv.textContent   = c.uv_index != null ? Math.round(c.uv_index) : "—";
  els.prec.textContent = `${c.precipitation ?? 0} mm`;

  // Nascer / pôr do sol (índice 0 = hoje)
  els.sunrise.textContent = clock(d.sunrise[0]);
  els.sunset.textContent  = clock(d.sunset[0]);

  // Previsão (pula hoje → começa em i=1)
  const fmt = new Intl.DateTimeFormat("pt-BR", { weekday: "short" });
  els.days.innerHTML = "";
  for (let i = 1; i < d.time.length; i++) {
    const di = WMO[d.weather_code[i]] || WMO[0];
    const dow = fmt.format(new Date(d.time[i] + "T12:00")).replace(".", "");
    els.days.insertAdjacentHTML("beforeend", `
      <div class="day">
        <span class="dow">${dow}</span>
        <span class="mini">${ICONS[di.i]}</span>
        <span class="hi">${Math.round(d.temperature_2m_max[i])}°</span>
        <span class="lo">${Math.round(d.temperature_2m_min[i])}°</span>
      </div>`);
  }

  els.status.textContent = "Atualizado agora";
}

// A qualidade do ar é renderizada à parte: se ela falhar, o resto do app segue vivo
async function renderAirQuality(lat, lon) {
  els.aqiVal.textContent = "…";
  els.aqiLabel.textContent = "";
  try {
    const data = await getAirQuality(lat, lon);
    const aqi = data.current && data.current.us_aqi;
    if (aqi == null) throw new Error("empty");
    const cat = aqiCategory(aqi);
    els.aqiVal.textContent = aqi;
    els.aqiLabel.textContent = cat.label;
    els.aqiDot.style.background = cat.color;
  } catch {
    els.aqiVal.textContent = "—";
    els.aqiLabel.textContent = "indisponível";
    els.aqiDot.style.background = "var(--text-dim)";
  }
}

/* ==================================================================
   6. ESTADOS (carregando / erro)
   ================================================================== */
function setLoading(on) {
  document.body.classList.toggle("loading", on);
  if (on) { els.status.textContent = "Carregando…"; els.msg.classList.remove("show"); }
}
function showError(kind) {
  setLoading(false);
  const texts = {
    notfound: "Cidade não encontrada. Confira o nome e tente de novo.",
    network:  "Não consegui buscar os dados agora. Verifique a conexão e tente de novo.",
    geo:      "Não consegui acessar sua localização. Permita o acesso ou busque por cidade.",
  };
  els.msg.textContent = texts[kind] || texts.network;
  els.msg.classList.add("show");
  els.status.textContent = "Erro";
}

/* ==================================================================
   7. FLUXOS DE USO
   ================================================================== */

// Carrega a partir de um "place" que já tem coordenadas
async function loadByPlace(place) {
  try {
    setLoading(true);
    const data = await getWeather(place.lat, place.lon);
    render(place, data);
    renderAirQuality(place.lat, place.lon); // roda em paralelo, sem travar o resto
    setLoading(false);
  } catch (e) { showError(e.message); }
}

// Carrega por nome digitado (busca a 1ª cidade e delega para loadByPlace)
async function loadByCity(name) {
  try {
    setLoading(true);
    const results = await searchCities(name, 1);
    if (!results.length) throw new Error("notfound");
    const r = results[0];
    await loadByPlace({
      lat: r.latitude, lon: r.longitude, name: r.name,
      admin: r.admin1 || "", country: r.country_code || r.country || "",
    });
  } catch (e) { showError(e.message); }
}

/* ==================================================================
   8. EVENTOS
   ================================================================== */
els.q.addEventListener("input", onType);

// Teclas dentro do campo: setas navegam, Enter escolhe, Esc fecha
els.q.addEventListener("keydown", (e) => {
  if (!els.suggest.classList.contains("show")) return;
  if (e.key === "ArrowDown")      { e.preventDefault(); move(1); }
  else if (e.key === "ArrowUp")   { e.preventDefault(); move(-1); }
  else if (e.key === "Enter" && activeIndex >= 0) { e.preventDefault(); selectSuggest(activeIndex); }
  else if (e.key === "Escape")    { closeSuggest(); }
});

// Clique numa sugestão (usando delegação de evento na lista)
els.suggest.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (li) selectSuggest(Number(li.dataset.index));
});

// Fecha a lista ao clicar fora do campo
document.addEventListener("click", (e) => {
  if (!e.target.closest(".field")) closeSuggest();
});

// Enviar o formulário: se há item destacado usa ele, senão busca o texto
els.form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (activeIndex >= 0 && suggestions[activeIndex]) { selectSuggest(activeIndex); return; }
  const v = els.q.value.trim();
  if (v) { closeSuggest(); loadByCity(v); }
});

// Botão de localização
els.geo.addEventListener("click", () => {
  if (!navigator.geolocation) return showError("geo");
  setLoading(true);
  navigator.geolocation.getCurrentPosition(
    (pos) => loadByPlace({ lat: pos.coords.latitude, lon: pos.coords.longitude, name: "Minha localização", admin: "", country: "" }),
    ()    => showError("geo")
  );
});

// Cidade inicial (pra não abrir vazio)
loadByCity("São Paulo");