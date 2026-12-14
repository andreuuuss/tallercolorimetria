type GameMode = 'menu' | 'synthesis' | 'hsl' | 'harmonies' | 'psychology' | 'summary';

interface PlayerState {
  studentName: string;
  section: string;
  score: number;
  streak: number;
  maxStreak: number;
  completedModules: Record<Exclude<GameMode, 'menu' | 'summary'>, number>;
}

interface HSLChallenge {
  id: number;
  name: string;
  description: string;
  targetH: number;
  targetS: number;
  targetL: number;
  concept: string;
}

interface HarmonyNode {
  index: number;
  name: string;
  hex: string;
  category: 'Primario' | 'Secundario' | 'Terciario';
  temp: 'Cálido' | 'Frío';
}

interface HarmonyChallenge {
  id: number;
  type: 'Complementaria' | 'Análoga' | 'Tríada' | 'Complementaria Dividida';
  baseIndex: number;
  requiredIndices: number[];
  hint: string;
}

interface PsychQuestion {
  id: number;
  scenario: string;
  context: string;
  options: {
    label: string;
    hex: string;
    isCorrect: boolean;
    feedback: string;
  }[];
}

const WHEEL_NODES: HarmonyNode[] = [
  { index: 0, name: 'Amarillo', hex: '#FACC15', category: 'Primario', temp: 'Cálido' },
  { index: 1, name: 'Amarillo-Naranja', hex: '#FB923C', category: 'Terciario', temp: 'Cálido' },
  { index: 2, name: 'Naranja', hex: '#F97316', category: 'Secundario', temp: 'Cálido' },
  { index: 3, name: 'Rojo-Naranja', hex: '#EA580C', category: 'Terciario', temp: 'Cálido' },
  { index: 4, name: 'Rojo', hex: '#EF4444', category: 'Primario', temp: 'Cálido' },
  { index: 5, name: 'Rojo-Violeta', hex: '#DB2777', category: 'Terciario', temp: 'Cálido' },
  { index: 6, name: 'Violeta', hex: '#9333EA', category: 'Secundario', temp: 'Frío' },
  { index: 7, name: 'Azul-Violeta', hex: '#6366F1', category: 'Terciario', temp: 'Frío' },
  { index: 8, name: 'Azul', hex: '#2563EB', category: 'Primario', temp: 'Frío' },
  { index: 9, name: 'Azul-Verde', hex: '#0D9488', category: 'Terciario', temp: 'Frío' },
  { index: 10, name: 'Verde', hex: '#16A34A', category: 'Secundario', temp: 'Frío' },
  { index: 11, name: 'Amarillo-Verde', hex: '#84CC16', category: 'Terciario', temp: 'Frío' }
];

const HSL_CHALLENGES: HSLChallenge[] = [
  {
    id: 1,
    name: 'Tinte Pastel Cian',
    description: 'Genera un tinte luminoso (alta luminosidad, saturación media-alta) sobre el matiz 190°.',
    targetH: 190,
    targetS: 75,
    targetL: 78,
    concept: 'Tinte (Tint): Se obtiene al añadir blanco (incrementar Lightness) sobre un matiz puro.'
  },
  {
    id: 2,
    name: 'Sombra Carmesí Profunda',
    description: 'Ajusta un rojo puro (0°) hacia una sombra oscura manteniendo alta saturación.',
    targetH: 0,
    targetS: 85,
    targetL: 24,
    concept: 'Sombra (Shade): Se produce al agregar negro (reducir Lightness) disminuyendo su reflectancia.'
  },
  {
    id: 3,
    name: 'Tono Oliva Desaturado',
    description: 'Modula un amarillo-verde (75°) agregando gris neutro (baja saturación, luminosidad media).',
    targetH: 75,
    targetS: 28,
    targetL: 45,
    concept: 'Tono (Tone): Mezcla con gris neutro que reduce el croma/saturación sin llevarlo al blanco o negro.'
  },
  {
    id: 4,
    name: 'Violeta Imperial Saturado',
    description: 'Encuentra el matiz 275° con pureza cromática máxima y valor equilibrado.',
    targetH: 275,
    targetS: 92,
    targetL: 52,
    concept: 'Saturación (Chroma): Pureza espectral máxima libre de componentes acromáticos.'
  }
];

const HARMONY_CHALLENGES: HarmonyChallenge[] = [
  {
    id: 1,
    type: 'Complementaria',
    baseIndex: 8,
    requiredIndices: [8, 2],
    hint: 'Selecciona el color diametralmente opuesto (a 180°) al Azul en el círculo de Itten.'
  },
  {
    id: 2,
    type: 'Tríada',
    baseIndex: 4,
    requiredIndices: [4, 0, 8],
    hint: 'Forma un triángulo equilátero seleccionando los otros dos vértices equidistantes (cada 4 pasos).'
  },
  {
    id: 3,
    type: 'Análoga',
    baseIndex: 10,
    requiredIndices: [9, 10, 11],
    hint: 'Selecciona los dos colores inmediatamente vecinos a ambos lados del Verde.'
  },
  {
    id: 4,
    type: 'Complementaria Dividida',
    baseIndex: 0,
    requiredIndices: [0, 5, 7],
    hint: 'En lugar del opuesto directo (Violeta), selecciona los dos tonos adyacentes al Violeta.'
  }
];

const PSYCH_QUESTIONS: PsychQuestion[] = [
  {
    id: 1,
    scenario: 'Identidad Visual para Banca y Ciberseguridad',
    context: 'Una entidad financiera necesita proyectar estabilidad institucional, racionalidad, confianza y serenidad tecnológica.',
    options: [
      { label: 'Azul Profundo', hex: '#1D4ED8', isCorrect: true, feedback: 'Correcto: El azul transmite confianza, estabilidad, racionalidad y seguridad institucional.' },
      { label: 'Naranja Neón', hex: '#F97316', isCorrect: false, feedback: 'El naranja comunica extroversión juvenil e impulso, ideal para deportes o comida rápida, no banca.' },
      { label: 'Amarillo Ácido', hex: '#EAB308', isCorrect: false, feedback: 'El amarillo genera alerta y energía rápida, pero carece de sobriedad institucional.' }
    ]
  },
  {
    id: 2,
    scenario: 'Señalética de Emergencia y Urgencia Crítica',
    context: 'Se requiere diseñar un indicador visual que incremente la atención inmediata, advierta peligro y destaque por avance espacial.',
    options: [
      { label: 'Violeta Místico', hex: '#7E22CE', isCorrect: false, feedback: 'El violeta es un color frío asociado a introspección y lujo; retrocede visualmente.' },
      { label: 'Rojo Bermellón', hex: '#DC2626', isCorrect: true, feedback: 'Exacto: El rojo posee longitud de onda larga, avance espacial inmediato y asociación universal con urgencia.' },
      { label: 'Verde Bosque', hex: '#15803D', isCorrect: false, feedback: 'El verde connota equilibrio, seguridad permitida y naturaleza, opuesto a una alerta de peligro.' }
    ]
  },
  {
    id: 3,
    scenario: 'Atmósfera Pictórica de Profundidad y Distancia',
    context: 'En un paisaje atmosférico, ¿qué gama cromática debe predominar en las montañas lejanas para generar retroceso visual?',
    options: [
      { label: 'Gama Fría (Azules / Violetas)', hex: '#4F46E5', isCorrect: true, feedback: 'Muy bien: Los tonos fríos generan efecto óptico de lejanía y recesión espacial.' },
      { label: 'Gama Cálida (Rojos / Naranjas)', hex: '#EA580C', isCorrect: false, feedback: 'Los tonos cálidos avanzan ópticamente hacia el espectador, acercando el plano.' },
      { label: 'Amarillo Cadmio Puro', hex: '#FACC15', isCorrect: false, feedback: 'El amarillo puro tiene alta luminosidad y tiende a proyectarse hacia el primer plano.' }
    ]
  },
  {
    id: 4,
    scenario: 'Problema de Preprensa: RGB vs. CMYK',
    context: 'Un cartel con verde fosforescente diseñado en pantalla (RGB) pierde brillo al imprimirse en offset (CMYK). ¿A qué se debe?',
    options: [
      { label: 'Reducción del Gamut Cromático', hex: '#0D9488', isCorrect: true, feedback: 'Correcto: El espacio sustractivo CMYK tiene un gamut menor que el aditivo RGB y no emite luz propia.' },
      { label: 'Exceso de tinta Key (Negro)', hex: '#1E293B', isCorrect: false, feedback: 'La tinta K aporta densidad en sombras, pero la pérdida de fluorescencia ocurre por límites del gamut sustractivo.' },
      { label: 'Contraste Simultáneo de Itten', hex: '#9333EA', isCorrect: false, feedback: 'El contraste simultáneo es un fenómeno perceptual entre colores vecinos, no de conversión de tintas.' }
    ]
  }
];

const SYNTH_GOALS = [
  { mode: 'RGB' as const, label: 'Luz Blanca Pura', req: { r: true, g: true, b: true }, desc: 'Activa la suma máxima de radiación lumínica (Síntesis Aditiva).' },
  { mode: 'RGB' as const, label: 'Luz Amarilla Aditiva', req: { r: true, g: true, b: false }, desc: 'Combina las dos longitudes de onda largas/medias que producen amarillo en pantalla.' },
  { mode: 'RGB' as const, label: 'Luz Cian', req: { r: false, g: true, b: true }, desc: 'Superpón los haces verde y azul.' },
  { mode: 'CMYK' as const, label: 'Rojo Impreso (Sustractivo)', req: { c: false, m: true, y: true, k: false }, desc: 'Filtra el azul y el verde usando tintas Magenta y Amarilla.' },
  { mode: 'CMYK' as const, label: 'Negro Enriquecido (Rich Black)', req: { c: true, m: true, y: true, k: true }, desc: 'Combina la tricromía sustractiva más la placa Key (K) para densidad total.' }
];

const app = document.querySelector<HTMLDivElement>('#app')!;

const state: PlayerState = {
  studentName: '',
  section: '4to Bachillerato',
  score: 0,
  streak: 0,
  maxStreak: 0,
  completedModules: {
    synthesis: 0,
    hsl: 0,
    harmonies: 0,
    psychology: 0
  }
};

let currentMode: GameMode = 'menu';
let synthTab: 'RGB' | 'CMYK' = 'RGB';
let rgbState = { r: false, g: false, b: false };
let cmykState = { c: false, m: false, y: false, k: false };
let synthTargetIndex = 0;
let synthFeedback = '';

let hslChallengeIdx = 0;
let userHSL = { h: 180, s: 50, l: 50 };
let hslFeedback = '';

let harmonyChallengeIdx = 0;
let selectedWheelNodes: number[] = [];
let harmonyFeedback = '';

let psychIdx = 0;
let psychAnswered = false;
let psychSelectedOpt = -1;

function addPoints(pts: number) {
  state.streak += 1;
  if (state.streak > state.maxStreak) state.maxStreak = state.streak;
  const bonus = state.streak >= 3 ? 25 : 0;
  state.score += pts + bonus;
}

function resetStreak() {
  state.streak = 0;
}

function escapeHtml(str: string): string {
  return str.replace(/[&<>"']/g, (m) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[m] || m));
}

function renderHeader(): string {
  return `
    <header class="sticky top-0 z-30 glass-panel border-b border-purple-500/20 px-4 py-3">
      <div class="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">
        <div class="flex items-center gap-3 cursor-pointer" id="nav-home">
          <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-indigo-700 flex items-center justify-center font-black text-white shadow-lg">
            CL
          </div>
          <div>
            <h1 class="font-bold text-lg tracking-tight text-white leading-none">ChromaLab <span class="text-purple-400">4to</span></h1>
            <p class="text-xs text-slate-400">Laboratorio Interactivo de Colorimetría</p>
          </div>
        </div>

        <div class="flex items-center gap-3 sm:gap-5">
          ${state.studentName ? `
            <div class="hidden md:flex flex-col text-right">
              <span class="text-xs font-semibold text-purple-300">${escapeHtml(state.studentName)}</span>
              <span class="text-[11px] text-slate-400">${escapeHtml(state.section)}</span>
            </div>
          ` : ''}
          <div class="flex items-center gap-2 bg-[#1a162b] border border-purple-500/30 px-3 py-1.5 rounded-lg">
            <span class="text-xs text-slate-400">Racha:</span>
            <span class="font-bold text-amber-400 text-sm">🔥 ${state.streak}</span>
          </div>
          <div class="flex items-center gap-2 bg-[#1a162b] border border-purple-500/30 px-3.5 py-1.5 rounded-lg">
            <span class="text-xs text-slate-400">Puntos:</span>
            <span class="font-extrabold text-purple-300 text-sm">${state.score}</span>
          </div>
          ${currentMode !== 'menu' ? `
            <button id="btn-back-menu" class="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 border border-slate-700 transition">
              Menú Principal
            </button>
          ` : ''}
        </div>
      </div>
    </header>
  `;
}

function renderMenu(): string {
  const totalProgress = Object.values(state.completedModules).reduce((a, b) => a + b, 0);
  const maxProgress = 17;
  const pct = Math.min(100, Math.round((totalProgress / maxProgress) * 100));

  return `
    <main class="max-w-6xl mx-auto px-4 py-8 space-y-8">
      <section class="glass-panel rounded-2xl p-6 sm:p-8 glow-purple relative overflow-hidden">
        <div class="grid md:grid-cols-3 gap-6 items-center">
          <div class="md:col-span-2 space-y-3">
            <span class="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-purple-500/20 text-purple-300 border border-purple-500/30">
              Artes Visuales y Diseño · 4to Bachillerato
            </span>
            <h2 class="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              Domina la Ciencia y Percepción del Color
            </h2>
            <p class="text-slate-300 text-sm sm:text-base leading-relaxed">
              Experimenta en tiempo real con síntesis aditiva (RGB) y sustractiva (CMYK), calibra dimensiones HSL (tinte, sombra y tono), construye armonías en el círculo de Itten y resuelve casos de psicología cromática.
            </p>
            <div class="pt-2 flex flex-wrap gap-3 items-center">
              <input id="input-student" type="text" placeholder="Nombre del estudiante (opcional)" value="${escapeHtml(state.studentName)}"
                class="bg-[#0e0c16] border border-purple-500/30 rounded-xl px-4 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-400 w-64" />
              <button id="btn-save-name" class="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-sm font-semibold text-white transition">
                Registrar Alumno
              </button>
            </div>
          </div>

          <div class="bg-[#0f0d18]/90 border border-purple-500/25 rounded-xl p-5 space-y-3">
            <div class="flex justify-between text-xs font-semibold">
              <span class="text-slate-400">Progreso del Laboratorio</span>
              <span class="text-purple-400">${pct}%</span>
            </div>
            <div class="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
              <div class="h-full bg-gradient-to-r from-purple-600 to-fuchsia-500 transition-all duration-500" style="width: ${pct}%"></div>
            </div>
            <p class="text-xs text-slate-400">
              Retos superados: <strong class="text-white">${totalProgress} / ${maxProgress}</strong>
            </p>
            <button id="btn-summary" class="w-full mt-2 py-2 rounded-lg bg-slate-800 hover:bg-purple-900/50 border border-purple-500/30 text-xs font-semibold text-purple-200 transition">
              Ver Reporte de Calificación
            </button>
          </div>
        </div>
      </section>

      <section class="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        ${renderModuleCard('synthesis', '01 · Síntesis Cromática', 'Laboratorio RGB vs. CMYK', 'Mezcla haces de luz aditiva y tintas sustractivas para igualar objetivos espectrales.', `${state.completedModules.synthesis}/5 retos`, 'from-cyan-500 to-blue-600')}
        ${renderModuleCard('hsl', '02 · Dimensiones HSL', 'Calibrador Matiz, Croma y Valor', 'Domina la diferencia entre Tinte (+blanco), Sombra (+negro) y Tono (+gris).', `${state.completedModules.hsl}/4 retos`, 'from-purple-500 to-pink-600')}
        ${renderModuleCard('harmonies', '03 · Círculo de Itten', 'Constructor de Armonías', 'Identifica complementarios, tríadas, análogos y temperatura cálida/fría.', `${state.completedModules.harmonies}/4 retos`, 'from-amber-500 to-orange-600')}
        ${renderModuleCard('psychology', '04 · Semiótica y Gamut', 'Casos de Diseño y Psicología', 'Aplica simbolismo del color y diagnostica problemas de reproducción técnica.', `${state.completedModules.psychology}/4 retos`, 'from-emerald-500 to-teal-600')}
      </section>

      <section class="glass-panel rounded-xl p-4 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
        <div class="flex items-center gap-2">
          <span class="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
          <span>Listo para servidor local sin consola (Live Server / Python HTTP / XAMPP / IIS)</span>
        </div>
        <span>HTML5 + CSS3 + Tailwind + TypeScript Directo</span>
      </section>
    </main>
  `;
}

function renderModuleCard(mode: Exclude<GameMode, 'menu' | 'summary'>, tag: string, title: string, desc: string, progress: string, gradient: string): string {
  return `
    <article data-mode="${mode}" class="module-card group cursor-pointer glass-panel rounded-2xl p-5 flex flex-col justify-between hover:border-purple-400/60 hover:-translate-y-1 transition-all duration-200">
      <div class="space-y-3">
        <div class="flex items-center justify-between">
          <span class="text-[11px] font-bold uppercase tracking-wider text-purple-300">${tag}</span>
          <span class="text-[11px] px-2 py-0.5 rounded-md bg-white/5 text-slate-300">${progress}</span>
        </div>
        <div class="h-1.5 w-12 rounded-full bg-gradient-to-r ${gradient}"></div>
        <h3 class="text-lg font-bold text-white group-hover:text-purple-300 transition">${title}</h3>
        <p class="text-xs text-slate-400 leading-relaxed">${desc}</p>
      </div>
      <div class="pt-5">
        <span class="inline-flex items-center text-xs font-semibold text-purple-400 group-hover:translate-x-1 transition">
          Iniciar práctica →
        </span>
      </div>
    </article>
  `;
}

function renderSynthesisModule(): string {
  const goal = SYNTH_GOALS[synthTargetIndex];
  if (synthTab !== goal.mode) synthTab = goal.mode;

  let previewColor = '#000000';
  let previewLabel = 'Ausencia de luz (Negro)';

  if (synthTab === 'RGB') {
    const r = rgbState.r ? 255 : 0;
    const g = rgbState.g ? 255 : 0;
    const b = rgbState.b ? 255 : 0;
    previewColor = `rgb(${r}, ${g}, ${b})`;
    if (r && g && b) previewLabel = 'Luz Blanca (Suma Total 100%)';
    else if (r && g) previewLabel = 'Luz Amarilla (R + G)';
    else if (r && b) previewLabel = 'Luz Magenta (R + B)';
    else if (g && b) previewLabel = 'Luz Cian (G + B)';
    else if (r) previewLabel = 'Primario Rojo';
    else if (g) previewLabel = 'Primario Verde';
    else if (b) previewLabel = 'Primario Azul';
  } else {
    let r = 255, g = 255, b = 255;
    if (cmykState.c) { r -= 215; g -= 20; }
    if (cmykState.m) { g -= 215; b -= 35; }
    if (cmykState.y) { b -= 220; }
    if (cmykState.k) { r = Math.max(15, r - 180); g = Math.max(15, g - 180); b = Math.max(15, b - 180); }
    previewColor = `rgb(${Math.max(0, r)}, ${Math.max(0, g)}, ${Math.max(0, b)})`;
    if (!cmykState.c && !cmykState.m && !cmykState.y && !cmykState.k) previewLabel = 'Sustrato Blanco (Sin tinta)';
    else if (cmykState.c && cmykState.m && cmykState.y && cmykState.k) previewLabel = 'Negro Enriquecido (C+M+Y+K)';
    else if (cmykState.c && cmykState.m && cmykState.y) previewLabel = 'Pardo Oscuro (Impureza sin Key)';
    else if (cmykState.m && cmykState.y) previewLabel = 'Rojo Sustractivo (M + Y)';
    else if (cmykState.c && cmykState.y) previewLabel = 'Verde Sustractivo (C + Y)';
    else if (cmykState.c && cmykState.m) previewLabel = 'Azul Violáceo (C + M)';
    else previewLabel = 'Tinta Primaria Individual';
  }

  return `
    <main class="max-w-5xl mx-auto px-4 py-8 space-y-6">
      <div class="glass-panel rounded-2xl p-6 space-y-6">
        <div class="flex flex-wrap items-center justify-between gap-4 border-b border-purple-500/20 pb-4">
          <div>
            <span class="text-xs font-bold text-cyan-400 uppercase">Módulo 01 · Reto ${synthTargetIndex + 1} de ${SYNTH_GOALS.length}</span>
            <h2 class="text-2xl font-bold text-white">Objetivo: ${goal.label}</h2>
            <p class="text-sm text-slate-300 mt-1">${goal.desc}</p>
          </div>
          <span class="px-3 py-1.5 rounded-lg text-xs font-bold ${goal.mode === 'RGB' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'bg-pink-500/20 text-pink-300 border border-pink-500/40'}">
            Sistema Activo: ${goal.mode === 'RGB' ? 'Síntesis Aditiva (Luz)' : 'Síntesis Sustractiva (Tintas)'}
          </span>
        </div>

        <div class="grid md:grid-cols-2 gap-8 items-center">
          <div class="space-y-4">
            <h3 class="text-sm font-semibold text-slate-300 uppercase tracking-wider">
              ${goal.mode === 'RGB' ? 'Emisores de Espectro Lumínico' : 'Placas de Tinta Offset'}
            </h3>
            ${goal.mode === 'RGB' ? `
              ${renderToggleSwitch('rgb-r', 'Canal Rojo (Red · ~700 nm)', rgbState.r, 'bg-red-500')}
              ${renderToggleSwitch('rgb-g', 'Canal Verde (Green · ~530 nm)', rgbState.g, 'bg-green-500')}
              ${renderToggleSwitch('rgb-b', 'Canal Azul (Blue · ~450 nm)', rgbState.b, 'bg-blue-500')}
            ` : `
              ${renderToggleSwitch('cmyk-c', 'Tinta Cian (Absorbe Rojo)', cmykState.c, 'bg-cyan-400')}
              ${renderToggleSwitch('cmyk-m', 'Tinta Magenta (Absorbe Verde)', cmykState.m, 'bg-fuchsia-500')}
              ${renderToggleSwitch('cmyk-y', 'Tinta Amarilla (Absorbe Azul)', cmykState.y, 'bg-yellow-400')}
              ${renderToggleSwitch('cmyk-k', 'Tinta Key / Negro (Densidad)', cmykState.k, 'bg-slate-950 border border-slate-500')}
            `}
          </div>

          <div class="flex flex-col items-center justify-center bg-[#09080d] border border-purple-500/20 rounded-2xl p-6 space-y-4">
            <div class="w-44 h-44 rounded-full shadow-2xl border-4 border-white/15 transition-all duration-300"
                 style="background-color: ${previewColor}; box-shadow: 0 0 45px ${previewColor}66;">
            </div>
            <div class="text-center">
              <p class="text-sm font-bold text-white">${previewLabel}</p>
              <p class="text-xs text-slate-400 mt-0.5">${goal.mode === 'RGB' ? 'Fondo oscuro: suma de haces radiantes' : 'Sustrato blanco: sustracción por filtro químico'}</p>
            </div>
            <button id="btn-check-synth" class="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 font-bold text-sm text-white shadow-lg transition">
              Verificar Mezcla Cromática
            </button>
          </div>
        </div>

        ${synthFeedback ? `
          <div class="p-3.5 rounded-xl bg-rose-950/60 border border-rose-500/40 text-xs text-rose-200">
            ${synthFeedback}
          </div>
        ` : ''}
      </div>
    </main>
  `;
}

function renderToggleSwitch(id: string, label: string, active: boolean, dotClass: string): string {
  return `
    <button data-toggle="${id}" class="synth-toggle w-full flex items-center justify-between p-4 rounded-xl border transition ${active ? 'bg-purple-900/35 border-purple-400 text-white' : 'bg-[#110f1a] border-slate-800 text-slate-400 hover:border-slate-700'}">
      <div class="flex items-center gap-3">
        <span class="w-4 h-4 rounded-full ${dotClass}"></span>
        <span class="text-sm font-medium">${label}</span>
      </div>
      <span class="text-xs font-bold px-2.5 py-1 rounded ${active ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-800 text-slate-500'}">
        ${active ? 'ACTIVO (100%)' : 'APAGADO (0%)'}
      </span>
    </button>
  `;
}

function renderHSLModule(): string {
  const challenge = HSL_CHALLENGES[hslChallengeIdx];
  const targetCss = `hsl(${challenge.targetH}, ${challenge.targetS}%, ${challenge.targetL}%)`;
  const userCss = `hsl(${userHSL.h}, ${userHSL.s}%, ${userHSL.l}%)`;

  return `
    <main class="max-w-5xl mx-auto px-4 py-8 space-y-6">
      <div class="glass-panel rounded-2xl p-6 space-y-6">
        <div class="border-b border-purple-500/20 pb-4">
          <span class="text-xs font-bold text-pink-400 uppercase">Módulo 02 · Calibración ${hslChallengeIdx + 1} de ${HSL_CHALLENGES.length}</span>
          <h2 class="text-2xl font-bold text-white">${challenge.name}</h2>
          <p class="text-sm text-slate-300 mt-1">${challenge.description}</p>
        </div>

        <div class="grid md:grid-cols-2 gap-8 items-center">
          <div class="grid grid-cols-2 gap-4 bg-[#0b0a10] p-5 rounded-2xl border border-purple-500/20">
            <div class="space-y-2 text-center">
              <div class="h-36 rounded-xl border border-white/15 shadow-inner" style="background: ${targetCss};"></div>
              <span class="block text-xs font-bold text-slate-300">Muestra Objetivo</span>
              <span class="block text-[11px] text-slate-500">H:${challenge.targetH}° S:${challenge.targetS}% L:${challenge.targetL}%</span>
            </div>
            <div class="space-y-2 text-center">
              <div id="hsl-user-box" class="h-36 rounded-xl border border-white/15 shadow-inner transition-colors" style="background: ${userCss};"></div>
              <span class="block text-xs font-bold text-purple-300">Tu Calibración</span>
              <span id="hsl-readout" class="block text-[11px] text-slate-400">H:${userHSL.h}° S:${userHSL.s}% L:${userHSL.l}%</span>
            </div>
          </div>

          <div class="space-y-5">
            <div>
              <div class="flex justify-between text-xs font-semibold mb-1.5">
                <span class="text-slate-200">1. Matiz / Tono (Hue): <span id="val-h" class="text-purple-400">${userHSL.h}°</span></span>
                <span class="text-slate-500">0° - 360°</span>
              </div>
              <input id="slider-h" type="range" min="0" max="360" value="${userHSL.h}" class="w-full"
                style="background: linear-gradient(to right, #ff0000, #ffff00, #00ff00, #00ffff, #0000ff, #ff00ff, #ff0000);" />
            </div>

            <div>
              <div class="flex justify-between text-xs font-semibold mb-1.5">
                <span class="text-slate-200">2. Saturación / Croma (Saturation): <span id="val-s" class="text-purple-400">${userHSL.s}%</span></span>
                <span class="text-slate-500">Gris ↔ Puro</span>
              </div>
              <input id="slider-s" type="range" min="0" max="100" value="${userHSL.s}" class="w-full bg-gradient-to-r from-slate-500 to-purple-500" />
            </div>

            <div>
              <div class="flex justify-between text-xs font-semibold mb-1.5">
                <span class="text-slate-200">3. Valor / Luminosidad (Lightness): <span id="val-l" class="text-purple-400">${userHSL.l}%</span></span>
                <span class="text-slate-500">Sombra ↔ Tinte</span>
              </div>
              <input id="slider-l" type="range" min="0" max="100" value="${userHSL.l}" class="w-full bg-gradient-to-r from-black via-purple-500 to-white" />
            </div>

            <button id="btn-check-hsl" class="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 font-bold text-sm text-white transition">
              Validar Coordenadas HSL
            </button>
          </div>
        </div>

        ${hslFeedback ? `
          <div class="p-4 rounded-xl bg-purple-950/60 border border-purple-400/40 text-sm text-purple-100">
            ${hslFeedback}
          </div>
        ` : ''}
      </div>
    </main>
  `;
}

function renderHarmoniesModule(): string {
  const challenge = HARMONY_CHALLENGES[harmonyChallengeIdx];
  const baseNode = WHEEL_NODES[challenge.baseIndex];

  const cx = 180, cy = 180, r = 132;
  const nodesSvg = WHEEL_NODES.map((node, idx) => {
    const angle = (idx * 30 - 90) * (Math.PI / 180);
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    const isBase = idx === challenge.baseIndex;
    const isSelected = selectedWheelNodes.includes(idx);

    return `
      <g class="wheel-node cursor-pointer" data-node="${idx}">
        <circle cx="${x}" cy="${y}" r="${isSelected || isBase ? 24 : 20}" fill="${node.hex}"
          stroke="${isBase ? '#ffffff' : isSelected ? '#c084fc' : '#1e1b2e'}"
          stroke-width="${isBase ? 4 : isSelected ? 4 : 2}" />
        <text x="${x}" y="${y + 4}" text-anchor="middle" fill="#0b0a10" font-size="10" font-weight="800">
          ${idx + 1}
        </text>
      </g>
    `;
  }).join('');

  let polyPoints = '';
  if (selectedWheelNodes.length > 1) {
    polyPoints = selectedWheelNodes.map(idx => {
      const angle = (idx * 30 - 90) * (Math.PI / 180);
      return `${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`;
    }).join(' ');
  }

  return `
    <main class="max-w-5xl mx-auto px-4 py-8 space-y-6">
      <div class="glass-panel rounded-2xl p-6 space-y-6">
        <div class="flex flex-wrap items-center justify-between gap-4 border-b border-purple-500/20 pb-4">
          <div>
            <span class="text-xs font-bold text-amber-400 uppercase">Módulo 03 · Armonía ${harmonyChallengeIdx + 1} de ${HARMONY_CHALLENGES.length}</span>
            <h2 class="text-2xl font-bold text-white">Construye una Armonía: ${challenge.type}</h2>
            <p class="text-sm text-slate-300 mt-1">Color Base Anclado: <strong class="text-white">${baseNode.name}</strong> (${baseNode.category} · ${baseNode.temp})</p>
          </div>
          <span class="text-xs bg-amber-500/15 border border-amber-500/30 text-amber-200 px-3 py-1.5 rounded-lg">
            ${challenge.hint}
          </span>
        </div>

        <div class="grid md:grid-cols-2 gap-8 items-center">
          <div class="flex flex-col items-center bg-[#0b0a10] rounded-2xl p-4 border border-purple-500/20">
            <svg width="360" height="360" viewBox="0 0 360 360" class="max-w-full h-auto">
              <circle cx="180" cy="180" r="132" fill="none" stroke="rgba(168,85,247,0.2)" stroke-width="2" stroke-dasharray="4 4" />
              ${polyPoints ? `<polygon points="${polyPoints}" fill="rgba(168,85,247,0.18)" stroke="#c084fc" stroke-width="2.5" />` : ''}
              ${nodesSvg}
            </svg>
            <p class="text-xs text-slate-400">Haz clic sobre los nodos del círculo para activar o desactivar colores.</p>
          </div>

          <div class="space-y-4">
            <h3 class="text-sm font-semibold text-slate-300 uppercase">Matices Seleccionados (${selectedWheelNodes.length}/${challenge.requiredIndices.length})</h3>
            <div class="grid grid-cols-1 gap-2">
              ${selectedWheelNodes.map(idx => {
                const n = WHEEL_NODES[idx];
                return `
                  <div class="flex items-center justify-between bg-[#131020] border border-purple-500/25 px-3.5 py-2.5 rounded-xl">
                    <div class="flex items-center gap-3">
                      <span class="w-5 h-5 rounded-full border border-white/20" style="background:${n.hex}"></span>
                      <span class="text-sm font-semibold text-white">${n.name}</span>
                    </div>
                    <span class="text-xs text-slate-400">${n.category} · ${n.temp}</span>
                  </div>
                `;
              }).join('')}
            </div>

            <div class="flex gap-3 pt-2">
              <button id="btn-reset-wheel" class="px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition">
                Reiniciar Selección
              </button>
              <button id="btn-check-harmony" class="flex-1 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 font-bold text-sm text-slate-950 transition">
                Comprobar Esquema Armónico
              </button>
            </div>

            ${harmonyFeedback ? `
              <div class="p-3.5 rounded-xl bg-amber-950/50 border border-amber-500/40 text-xs text-amber-100">
                ${harmonyFeedback}
              </div>
            ` : ''}
          </div>
        </div>
      </div>
    </main>
  `;
}

function renderPsychologyModule(): string {
  const q = PSYCH_QUESTIONS[psychIdx];

  return `
    <main class="max-w-4xl mx-auto px-4 py-8 space-y-6">
      <div class="glass-panel rounded-2xl p-6 sm:p-8 space-y-6">
        <div class="border-b border-purple-500/20 pb-4">
          <span class="text-xs font-bold text-emerald-400 uppercase">Módulo 04 · Caso Aplicado ${psychIdx + 1} de ${PSYCH_QUESTIONS.length}</span>
          <h2 class="text-2xl font-bold text-white mt-1">${q.scenario}</h2>
          <p class="text-sm text-slate-300 mt-2 leading-relaxed">${q.context}</p>
        </div>

        <div class="space-y-3">
          ${q.options.map((opt, idx) => {
            let borderClass = 'border-slate-800 hover:border-purple-400/60 bg-[#120f1d]';
            if (psychAnswered) {
              if (opt.isCorrect) borderClass = 'border-emerald-500 bg-emerald-950/40';
              else if (idx === psychSelectedOpt) borderClass = 'border-rose-500 bg-rose-950/40';
              else borderClass = 'border-slate-800/60 opacity-60';
            }

            return `
              <button data-opt="${idx}" ${psychAnswered ? 'disabled' : ''} class="psych-opt w-full text-left p-4 rounded-xl border transition flex items-center justify-between gap-4 ${borderClass}">
                <div class="flex items-center gap-4">
                  <span class="w-8 h-8 rounded-lg shrink-0 border border-white/20 shadow" style="background:${opt.hex}"></span>
                  <div>
                    <span class="font-bold text-white text-sm block">${opt.label}</span>
                    ${psychAnswered && (opt.isCorrect || idx === psychSelectedOpt) ? `
                      <span class="text-xs text-slate-300 mt-1 block">${opt.feedback}</span>
                    ` : ''}
                  </div>
                </div>
                ${psychAnswered && opt.isCorrect ? '<span class="text-xs font-bold text-emerald-400">✓ Correcto</span>' : ''}
              </button>
            `;
          }).join('')}
        </div>

        ${psychAnswered ? `
          <div class="flex justify-end pt-2">
            <button id="btn-next-psych" class="px-6 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-sm font-bold text-white transition">
              ${psychIdx < PSYCH_QUESTIONS.length - 1 ? 'Siguiente Caso →' : 'Finalizar Módulo'}
            </button>
          </div>
        ` : ''}
      </div>
    </main>
  `;
}

function renderSummary(): string {
  const totalDone = Object.values(state.completedModules).reduce((a, b) => a + b, 0);
  const grade = Math.min(100, Math.round((totalDone / 17) * 100));

  return `
    <main class="max-w-3xl mx-auto px-4 py-10">
      <div class="glass-panel rounded-2xl p-8 text-center space-y-6 glow-purple">
        <span class="px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-xs font-bold">
          Acta de Desempeño · 4to Bachillerato
        </span>
        <h2 class="text-3xl font-extrabold text-white">
          ${state.studentName ? escapeHtml(state.studentName) : 'Estudiante de Artes Visuales'}
        </h2>
        <div class="grid grid-cols-3 gap-4 max-w-lg mx-auto">
          <div class="bg-[#0e0c17] p-4 rounded-xl border border-purple-500/20">
            <span class="block text-2xl font-black text-purple-400">${state.score}</span>
            <span class="text-xs text-slate-400">Puntaje Total</span>
          </div>
          <div class="bg-[#0e0c17] p-4 rounded-xl border border-purple-500/20">
            <span class="block text-2xl font-black text-amber-400">${state.maxStreak}</span>
            <span class="text-xs text-slate-400">Racha Máxima</span>
          </div>
          <div class="bg-[#0e0c17] p-4 rounded-xl border border-purple-500/20">
            <span class="block text-2xl font-black text-emerald-400">${grade}%</span>
            <span class="text-xs text-slate-400">Dominio Técnico</span>
          </div>
        </div>

        <div class="text-left bg-[#0e0c17] rounded-xl p-5 border border-slate-800 space-y-2 text-xs text-slate-300">
          <p>• <strong>Síntesis Aditiva y Sustractiva:</strong> ${state.completedModules.synthesis} / 5 completados</p>
          <p>• <strong>Dimensiones HSL (Matiz, Croma, Valor):</strong> ${state.completedModules.hsl} / 4 completados</p>
          <p>• <strong>Armonías del Círculo Cromático:</strong> ${state.completedModules.harmonies} / 4 completados</p>
          <p>• <strong>Psicología y Reproducción Técnica:</strong> ${state.completedModules.psychology} / 4 completados</p>
        </div>

        <button id="btn-return-home" class="px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 font-bold text-sm text-white transition">
          Volver al Laboratorio
        </button>
      </div>
    </main>
  `;
}

function render() {
  let content = '';
  if (currentMode === 'menu') content = renderMenu();
  else if (currentMode === 'synthesis') content = renderSynthesisModule();
  else if (currentMode === 'hsl') content = renderHSLModule();
  else if (currentMode === 'harmonies') content = renderHarmoniesModule();
  else if (currentMode === 'psychology') content = renderPsychologyModule();
  else if (currentMode === 'summary') content = renderSummary();

  app.innerHTML = renderHeader() + content;
  bindEvents();
}

function bindEvents() {
  document.getElementById('nav-home')?.addEventListener('click', () => {
    currentMode = 'menu';
    render();
  });

  document.getElementById('btn-back-menu')?.addEventListener('click', () => {
    currentMode = 'menu';
    render();
  });

  document.getElementById('btn-return-home')?.addEventListener('click', () => {
    currentMode = 'menu';
    render();
  });

  document.getElementById('btn-summary')?.addEventListener('click', () => {
    currentMode = 'summary';
    render();
  });

  document.getElementById('btn-save-name')?.addEventListener('click', () => {
    const input = document.getElementById('input-student') as HTMLInputElement;
    if (input && input.value.trim()) {
      state.studentName = input.value.trim();
      render();
    }
  });

  document.querySelectorAll('.module-card').forEach(card => {
    card.addEventListener('click', () => {
      const mode = card.getAttribute('data-mode') as GameMode;
      currentMode = mode;
      synthFeedback = '';
      if (mode === 'harmonies') {
        selectedWheelNodes = [HARMONY_CHALLENGES[harmonyChallengeIdx].baseIndex];
        harmonyFeedback = '';
      }
      render();
    });
  });

  document.querySelectorAll('.synth-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-toggle');
      if (id === 'rgb-r') rgbState.r = !rgbState.r;
      if (id === 'rgb-g') rgbState.g = !rgbState.g;
      if (id === 'rgb-b') rgbState.b = !rgbState.b;
      if (id === 'cmyk-c') cmykState.c = !cmykState.c;
      if (id === 'cmyk-m') cmykState.m = !cmykState.m;
      if (id === 'cmyk-y') cmykState.y = !cmykState.y;
      if (id === 'cmyk-k') cmykState.k = !cmykState.k;
      synthFeedback = '';
      render();
    });
  });

  document.getElementById('btn-check-synth')?.addEventListener('click', () => {
    const goal = SYNTH_GOALS[synthTargetIndex];
    let ok = false;
    if (goal.mode === 'RGB') {
      const req = goal.req as { r: boolean; g: boolean; b: boolean };
      ok = rgbState.r === req.r && rgbState.g === req.g && rgbState.b === req.b;
    } else {
      const req = goal.req as { c: boolean; m: boolean; y: boolean; k: boolean };
      ok = cmykState.c === req.c && cmykState.m === req.m && cmykState.y === req.y && cmykState.k === req.k;
    }

    if (ok) {
      addPoints(100);
      state.completedModules.synthesis = Math.max(state.completedModules.synthesis, synthTargetIndex + 1);
      rgbState = { r: false, g: false, b: false };
      cmykState = { c: false, m: false, y: false, k: false };
      synthFeedback = '';
      if (synthTargetIndex < SYNTH_GOALS.length - 1) {
        synthTargetIndex++;
      } else {
        synthTargetIndex = 0;
        currentMode = 'menu';
      }
      render();
    } else {
      resetStreak();
      synthFeedback = 'La combinación espectral aún no coincide con el objetivo solicitado. Revisa los canales activos.';
      render();
    }
  });

  const sH = document.getElementById('slider-h') as HTMLInputElement;
  const sS = document.getElementById('slider-s') as HTMLInputElement;
  const sL = document.getElementById('slider-l') as HTMLInputElement;

  const updateHslLive = () => {
    userHSL.h = Number(sH.value);
    userHSL.s = Number(sS.value);
    userHSL.l = Number(sL.value);
    const box = document.getElementById('hsl-user-box');
    const readout = document.getElementById('hsl-readout');
    const vh = document.getElementById('val-h');
    const vs = document.getElementById('val-s');
    const vl = document.getElementById('val-l');
    if (box) box.style.background = `hsl(${userHSL.h}, ${userHSL.s}%, ${userHSL.l}%)`;
    if (readout) readout.textContent = `H:${userHSL.h}° S:${userHSL.s}% L:${userHSL.l}%`;
    if (vh) vh.textContent = `${userHSL.h}°`;
    if (vs) vs.textContent = `${userHSL.s}%`;
    if (vl) vl.textContent = `${userHSL.l}%`;
  };

  sH?.addEventListener('input', updateHslLive);
  sS?.addEventListener('input', updateHslLive);
  sL?.addEventListener('input', updateHslLive);

  document.getElementById('btn-check-hsl')?.addEventListener('click', () => {
    const ch = HSL_CHALLENGES[hslChallengeIdx];
    const diffH = Math.min(Math.abs(userHSL.h - ch.targetH), 360 - Math.abs(userHSL.h - ch.targetH));
    const diffS = Math.abs(userHSL.s - ch.targetS);
    const diffL = Math.abs(userHSL.l - ch.targetL);

    if (diffH <= 14 && diffS <= 14 && diffL <= 12) {
      addPoints(120);
      state.completedModules.hsl = Math.max(state.completedModules.hsl, hslChallengeIdx + 1);
      hslFeedback = `¡Excelente precisión! ${ch.concept}`;
      if (hslChallengeIdx < HSL_CHALLENGES.length - 1) {
        hslChallengeIdx++;
      } else {
        hslChallengeIdx = 0;
      }
      render();
    } else {
      resetStreak();
      hslFeedback = `Aún hay desviación (ΔH: ${diffH}°, ΔS: ${diffS}%, ΔL: ${diffL}%). Ajusta los deslizadores con mayor precisión.`;
      render();
    }
  });

  document.querySelectorAll('.wheel-node').forEach(node => {
    node.addEventListener('click', () => {
      const idx = Number(node.getAttribute('data-node'));
      const baseIdx = HARMONY_CHALLENGES[harmonyChallengeIdx].baseIndex;
      if (idx === baseIdx) return;
      if (selectedWheelNodes.includes(idx)) {
        selectedWheelNodes = selectedWheelNodes.filter(n => n !== idx);
      } else {
        selectedWheelNodes.push(idx);
      }
      render();
    });
  });

  document.getElementById('btn-reset-wheel')?.addEventListener('click', () => {
    selectedWheelNodes = [HARMONY_CHALLENGES[harmonyChallengeIdx].baseIndex];
    harmonyFeedback = '';
    render();
  });

  document.getElementById('btn-check-harmony')?.addEventListener('click', () => {
    const req = [...HARMONY_CHALLENGES[harmonyChallengeIdx].requiredIndices].sort((a, b) => a - b);
    const cur = [...selectedWheelNodes].sort((a, b) => a - b);
    const match = req.length === cur.length && req.every((v, i) => v === cur[i]);

    if (match) {
      addPoints(130);
      state.completedModules.harmonies = Math.max(state.completedModules.harmonies, harmonyChallengeIdx + 1);
      if (harmonyChallengeIdx < HARMONY_CHALLENGES.length - 1) {
        harmonyChallengeIdx++;
        selectedWheelNodes = [HARMONY_CHALLENGES[harmonyChallengeIdx].baseIndex];
        harmonyFeedback = '¡Armonía validada correctamente! Nuevo reto cargado.';
      } else {
        harmonyChallengeIdx = 0;
        currentMode = 'menu';
      }
      render();
    } else {
      resetStreak();
      harmonyFeedback = 'La geometría seleccionada no corresponde a la armonía solicitada. Verifica las distancias en el círculo.';
      render();
    }
  });

  document.querySelectorAll('.psych-opt').forEach(btn => {
    btn.addEventListener('click', () => {
      if (psychAnswered) return;
      const idx = Number(btn.getAttribute('data-opt'));
      psychSelectedOpt = idx;
      psychAnswered = true;
      const isCorrect = PSYCH_QUESTIONS[psychIdx].options[idx].isCorrect;
      if (isCorrect) {
        addPoints(110);
        state.completedModules.psychology = Math.max(state.completedModules.psychology, psychIdx + 1);
      } else {
        resetStreak();
      }
      render();
    });
  });

  document.getElementById('btn-next-psych')?.addEventListener('click', () => {
    psychAnswered = false;
    psychSelectedOpt = -1;
    if (psychIdx < PSYCH_QUESTIONS.length - 1) {
      psychIdx++;
    } else {
      psychIdx = 0;
      currentMode = 'summary';
    }
    render();
  });
}

render();
