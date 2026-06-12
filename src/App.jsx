import { useState, useEffect, useRef } from "react";

const WORD = ["E","S","T","R","A","T","E","G","I","A"];
const VERSION = "A";
const TEAMS = ["ALFA", "GAMMA"];

const RETOS = [
  // BLOQUE 1 — CALENTAMIENTO (Retos 1–3, 10 min c/u)
  {
    id: 1,
    bloque: "CALENTAMIENTO",
    tiempo: 600,
    titulo: "El Costo Invisible",
    contexto: `Una empresa de servicios ejecutivos en Ciudad de Panamá tiene 40 empleados. Mensualmente consumen: 2,800 kWh de electricidad, 180 m³ de agua, 12 resmas de papel y generan 95 kg de residuos. La gerenta bilingüe recibe un informe de sostenibilidad y debe identificar qué tipo de huella ambiental genera cada recurso consumido.`,
    abierta: "Analicen el caso. ¿Qué tipo de huella ambiental (ecológica, hídrica o de carbono) corresponde a cada recurso consumido? Justifiquen su respuesta vinculando cada recurso con su impacto ambiental específico.",
    pregunta: "¿Cuál de las siguientes afirmaciones describe CORRECTAMENTE la relación entre consumo de electricidad y huella de carbono en una empresa de servicios?",
    opciones: [
      "A. La electricidad no genera huella de carbono porque es un servicio, no un producto físico.",
      "B. La huella de carbono por electricidad depende de la fuente de generación; en Panamá, la hidroeléctrica tiene menor factor de emisión que los combustibles fósiles.",
      "C. Toda electricidad genera la misma huella de carbono independientemente de cómo se produce.",
      "D. La huella de carbono solo aplica a empresas industriales, no a oficinas de servicios."
    ],
    correcta: 1,
    letra: "E",
    explicacion: "La huella de carbono varía según la fuente energética. Panamá tiene una matriz predominantemente hidroeléctrica (~65%), lo que resulta en factores de emisión menores que los países dependientes de fósiles. Un asistente ejecutivo debe comprender esto para elaborar reportes de sostenibilidad corporativa precisos."
  },
  {
    id: 2,
    bloque: "CALENTAMIENTO",
    tiempo: 600,
    titulo: "ODS en la Agenda Ejecutiva",
    contexto: `GlobalCorp Panamá, empresa multinacional con oficinas en Punta Pacífica, adoptó los ODS como marco de su estrategia de sostenibilidad. La directora de operaciones bilingüe debe priorizar acciones. La empresa tiene altos niveles de impresión en papel, viajes frecuentes en avión para reuniones y compras de equipos electrónicos sin criterio ambiental. Ha recibido propuestas para implementar reuniones virtuales, política de papel cero y compras verdes certificadas.`,
    abierta: "Identifiquen cuáles ODS se activan con cada propuesta de mejora (reuniones virtuales, papel cero, compras verdes). Expliquen la conexión directa entre cada acción y el ODS correspondiente, usando argumentos del perfil ejecutivo bilingüe.",
    pregunta: "Una empresa de servicios decide implementar una política de 'compras verdes'. ¿Con cuál combinación de ODS se alinea DIRECTAMENTE esta decisión?",
    opciones: [
      "A. ODS 1 (Fin de la pobreza) y ODS 2 (Hambre cero), porque beneficia a comunidades rurales.",
      "B. ODS 12 (Producción y consumo responsables) y ODS 13 (Acción por el clima), porque reduce residuos y emisiones asociadas a la cadena de suministro.",
      "C. ODS 6 (Agua limpia) y ODS 14 (Vida submarina), porque elimina el uso de plásticos en el mar.",
      "D. ODS 9 (Industria e innovación) únicamente, porque las compras verdes son una innovación tecnológica."
    ],
    correcta: 1,
    letra: "S",
    explicacion: "Las compras verdes impactan directamente ODS 12 al seleccionar proveedores y productos con menor huella ambiental, y ODS 13 al reducir emisiones embebidas en la cadena de suministro. Un profesional de Gestión Ejecutiva Bilingüe debe dominar esta alineación para justificar decisiones de compra ante clientes internacionales."
  },
  {
    id: 3,
    bloque: "CALENTAMIENTO",
    tiempo: 600,
    titulo: "La Empresa que No Se Conoce",
    contexto: `La asistente ejecutiva bilingüe de una firma de consultoría debe elaborar el diagnóstico ambiental inicial para certificación ISO 14001. Al revisar los registros encuentra: facturas de electricidad incompletas, ningún registro de consumo hídrico, residuos mezclados sin clasificar y ausencia total de política ambiental. La gerencia pregunta por dónde empezar.`,
    abierta: "Diseñen el orden lógico de pasos para iniciar un diagnóstico ambiental en esta empresa. ¿Qué datos deben recopilarse primero y por qué? Relacionen su propuesta con el ciclo PHVA de ISO 14001.",
    pregunta: "En el ciclo PHVA de ISO 14001, ¿en qué fase se ubica la elaboración del diagnóstico ambiental inicial de una empresa?",
    opciones: [
      "A. En la fase Hacer (H), porque implica ejecutar acciones concretas de mejora.",
      "B. En la fase Verificar (V), porque se está midiendo el desempeño actual.",
      "C. En la fase Planificar (P), porque es la base para establecer objetivos, metas e identificar aspectos e impactos ambientales.",
      "D. En la fase Actuar (A), porque es una corrección de problemas ya identificados."
    ],
    correcta: 2,
    letra: "T",
    explicacion: "El diagnóstico ambiental es la herramienta de la fase PLANIFICAR: permite identificar el contexto organizacional, los aspectos ambientales significativos y los requisitos legales aplicables. Sin esta base, no puede establecerse un Sistema de Gestión Ambiental coherente según ISO 14001:2015."
  },
  // BLOQUE 2 — NÚCLEO TÉCNICO (Retos 4–7, 8 min c/u)
  {
    id: 4,
    bloque: "NÚCLEO TÉCNICO",
    tiempo: 480,
    titulo: "Calculando la Huella Corporativa",
    contexto: `El equipo ejecutivo bilingüe de una firma legal panameña debe calcular su huella de carbono mensual. Datos disponibles: consumo eléctrico = 3,200 kWh/mes, factor de emisión de electricidad en Panamá = 0.272 kgCO₂e/kWh; flota vehicular = 4 vehículos que consumen 180 litros de gasolina/mes cada uno, factor de emisión gasolina = 2.31 kgCO₂/litro; viajes aéreos = 6 vuelos cortos (PTY–BOG) al mes, factor = 185 kgCO₂/pasajero/vuelo.`,
    abierta: "Calculen la huella de carbono mensual total en tCO₂e, desglosando cada fuente. Luego identifiquen cuál fuente de emisión representa la mayor prioridad de reducción y propongan una acción ejecutiva concreta para reducirla.",
    pregunta: "Con los datos del caso, ¿cuál es la fuente que genera MAYOR emisión de CO₂e mensual?",
    opciones: [
      "A. Electricidad: 3,200 × 0.272 = 870.4 kgCO₂e",
      "B. Flota vehicular: 4 × 180 × 2.31 = 1,663.2 kgCO₂e",
      "C. Viajes aéreos: 6 × 185 = 1,110 kgCO₂e",
      "D. Todas las fuentes generan exactamente la misma emisión."
    ],
    correcta: 1,
    letra: "R",
    explicacion: "Flota vehicular: 4 vehículos × 180 L × 2.31 kgCO₂/L = 1,663.2 kgCO₂e. Viajes aéreos: 6 × 185 = 1,110 kgCO₂e. Electricidad: 3,200 × 0.272 = 870.4 kgCO₂e. La flota es la mayor fuente, lo que orienta la estrategia de reducción hacia la electrificación vehicular o el teletrabajo."
  },
  {
    id: 5,
    bloque: "NÚCLEO TÉCNICO",
    tiempo: 480,
    titulo: "Aspectos e Impactos en la Oficina Ejecutiva",
    contexto: `Durante una auditoría interna ISO 14001 en una empresa de servicios empresariales de Panamá, el auditor identifica las siguientes actividades: (1) impresión masiva de documentos contractuales, (2) uso de aire acondicionado central 10 horas diarias, (3) generación de residuos electrónicos (RAEE) por renovación de equipos, (4) uso de productos de limpieza con químicos no biodegradables. La empresa debe elaborar su matriz de aspectos e impactos ambientales.`,
    abierta: "Para cada actividad, identifiquen el aspecto ambiental (lo que la empresa hace o usa) y el impacto ambiental (el efecto sobre el ambiente). Clasifiquen cada impacto como positivo o negativo y determinen cuál es el más significativo según criterios de frecuencia y severidad.",
    pregunta: "¿Cuál es la diferencia técnica correcta entre 'aspecto ambiental' e 'impacto ambiental' según ISO 14001?",
    opciones: [
      "A. Son sinónimos; ISO 14001 los usa de forma intercambiable para describir problemas ambientales.",
      "B. El aspecto es el elemento de las actividades de la organización que puede interactuar con el ambiente; el impacto es el cambio en el ambiente resultante de ese aspecto.",
      "C. El impacto es lo que la empresa hace; el aspecto es el daño que causa en el río más cercano.",
      "D. El aspecto ambiental solo aplica a residuos sólidos; el impacto ambiental aplica solo a emisiones al aire."
    ],
    correcta: 1,
    letra: "A",
    explicacion: "Según ISO 14001:2015 (cláusula 6.1.2): el aspecto ambiental es el elemento de las actividades, productos o servicios de la organización que puede interactuar con el medio ambiente (ej: uso de electricidad). El impacto ambiental es cualquier cambio en el medio ambiente como resultado del aspecto (ej: contribución al cambio climático por emisiones de CO₂)."
  },
  {
    id: 6,
    bloque: "NÚCLEO TÉCNICO",
    tiempo: 480,
    titulo: "Sostenibilidad Corporativa bajo la Lupa Legal",
    contexto: `Una empresa de servicios de eventos corporativos en Panamá recibió una notificación del Ministerio de Ambiente (MiAMBIENTE) por no tener registrada su actividad ante la autoridad ambiental competente. La directora ejecutiva bilingüe debe preparar una respuesta formal en inglés y español, y elaborar un plan de cumplimiento. La empresa genera residuos de decoración, usa generadores diésel en eventos al aire libre y contrata limpieza con aerosoles químicos.`,
    abierta: "Analicen el caso bajo la Ley 41 de 1998 (Ley General de Ambiente de Panamá). ¿Qué obligaciones legales está incumpliendo esta empresa? ¿Qué acciones inmediatas y de mediano plazo deben incluirse en el plan de cumplimiento?",
    pregunta: "Según la Ley 41 de 1998 de Panamá, ¿cuál es la autoridad nacional competente en materia ambiental y qué instrumento legal obliga a las empresas a identificar sus impactos ambientales antes de iniciar operaciones?",
    opciones: [
      "A. El Ministerio de Salud, a través de los Estudios de Impacto en Salud (EIS).",
      "B. MiAMBIENTE, a través del Estudio de Impacto Ambiental (EIA) obligatorio para categorías I, II y III según el tipo y magnitud de la actividad.",
      "C. La Contraloría General de la República, mediante auditorías ambientales anuales obligatorias.",
      "D. El Municipio correspondiente, a través del permiso de operación municipal con componente ambiental."
    ],
    correcta: 1,
    letra: "T",
    explicacion: "La Ley 41 de 1998 establece a MiAMBIENTE (antes ANAM) como autoridad ambiental nacional. El Decreto Ejecutivo 57 de 2000 categoriza las actividades en Categorías I, II y III según su impacto potencial, exigiendo EIA previo. Un profesional ejecutivo bilingüe debe conocer este marco para gestionar licencias y cumplimiento ambiental corporativo."
  },
  {
    id: 7,
    bloque: "NÚCLEO TÉCNICO",
    tiempo: 480,
    titulo: "El Informe Ejecutivo Verde",
    contexto: `La CEO de una empresa multinacional le pide a su asistente ejecutiva bilingüe que prepare un resumen ejecutivo del desempeño ambiental anual para presentar ante la Junta Directiva internacional. Los datos disponibles son: reducción del 18% en consumo eléctrico vs. año anterior, aumento del 12% en generación de RAEE, cumplimiento del 100% en disposición de residuos peligrosos, huella de carbono anual = 87.4 tCO₂e, meta establecida = 80 tCO₂e.`,
    abierta: "Redacten los tres mensajes clave que debe comunicar este informe ejecutivo, identificando logros, brechas y recomendaciones. ¿Cómo traduciría el concepto de 'huella de carbono' a un directivo internacional que desconoce el término técnico? Formulen una explicación ejecutiva en máximo tres oraciones.",
    pregunta: "Al comparar huella de carbono real (87.4 tCO₂e) vs. meta (80 tCO₂e), ¿cuál es el porcentaje de desviación y cómo debe clasificarse en un informe de sostenibilidad?",
    opciones: [
      "A. Desviación del 8.75%; se clasifica como incumplimiento crítico que requiere plan de acción correctiva inmediato.",
      "B. Desviación del 9.25%; se clasifica como tendencia positiva porque la empresa redujo emisiones respecto al año anterior.",
      "C. No hay desviación; 87.4 tCO₂e es prácticamente igual a 80 tCO₂e en términos ambientales.",
      "D. Desviación del 8.75%; se clasifica como incumplimiento que requiere revisión de objetivos y medidas de reducción, sin necesariamente descalificar el desempeño general si otros indicadores mejoraron."
    ],
    correcta: 3,
    letra: "E",
    explicacion: "Cálculo: (87.4 - 80) / 80 × 100 = 9.25% de desviación. La opción D es la más completa y madura para un reporte ejecutivo: reconoce el incumplimiento pero lo contextualiza con el cuadro completo de desempeño (reducción eléctrica, cumplimiento RAEE), que es la práctica estándar en reportes GRI y marcos de sostenibilidad corporativa."
  },
  // BLOQUE 3 — SPRINT FINAL (Retos 8–10, 5 min c/u)
  {
    id: 8,
    bloque: "SPRINT FINAL",
    tiempo: 300,
    titulo: "Crisis de Reputación Verde",
    contexto: `Una empresa panameña de servicios empresariales publicó en redes sociales que es "100% carbono neutral" sin haber realizado ningún cálculo de huella de carbono ni compensaciones verificadas. Una ONG ambiental denunció la situación como greenwashing. El gerente general convoca a la asistente ejecutiva bilingüe para gestionar la crisis comunicacional y elaborar un plan de corrección.`,
    abierta: "¿Qué es el greenwashing y por qué es éticamente y legalmente problemático para una empresa? Propongan tres acciones concretas para corregir la situación y restaurar la credibilidad corporativa.",
    pregunta: "¿Cuál de las siguientes acciones es la respuesta CORRECTA y éticamente adecuada ante una acusación de greenwashing corporativo?",
    opciones: [
      "A. Eliminar la publicación y negar públicamente haber hecho la afirmación.",
      "B. Contratar una agencia de PR para cambiar el tema en redes sociales sin abordar el fondo.",
      "C. Emitir un comunicado reconociendo el error, comprometerse a realizar la medición real de huella de carbono con metodología verificable y publicar los resultados en un plazo definido.",
      "D. Argumentar que la intención era buena y que legalmente no existe una definición oficial de 'carbono neutral' en Panamá."
    ],
    correcta: 2,
    letra: "G",
    explicacion: "La respuesta C es la única éticamente sólida y estratégicamente inteligente. El greenwashing destruye la reputación corporativa a largo plazo. La transparencia y el compromiso con métricas verificables (norma ISO 14064, GHG Protocol) son la única respuesta sostenible. Negar o desviar el problema agrava la crisis."
  },
  {
    id: 9,
    bloque: "SPRINT FINAL",
    tiempo: 300,
    titulo: "Decisión Ejecutiva Bajo Presión",
    contexto: `Una cadena de servicios empresariales debe decidir entre dos proveedores para renovar su parque tecnológico: Proveedor X ofrece equipos 15% más baratos pero sin certificación EPEAT ni Energy Star, fabricados en plantas sin reportes de sostenibilidad. Proveedor Y ofrece equipos 15% más caros, certificación EPEAT Gold, Energy Star, programa de devolución de RAEE y reporte de cadena de suministro verde. La dirección ejecutiva solo ve el costo inicial.`,
    abierta: "Construyan el argumento ejecutivo para justificar la elección del Proveedor Y ante una junta directiva orientada únicamente al costo. Incluyan al menos dos argumentos financieros de largo plazo y uno de reputación corporativa.",
    pregunta: "En el marco de compras verdes y ODS 12, ¿cuál criterio tiene mayor peso estratégico para una empresa que aspira a certificación ambiental?",
    opciones: [
      "A. El precio de compra inicial, porque define el presupuesto operativo anual.",
      "B. El costo total del ciclo de vida del producto, incluyendo eficiencia energética, durabilidad y disposición final responsable.",
      "C. El país de fabricación del equipo, porque los equipos europeos siempre son más sostenibles.",
      "D. La velocidad de entrega, porque un equipo que llega rápido reduce emisiones de almacenamiento."
    ],
    correcta: 1,
    letra: "I",
    explicacion: "El concepto de 'costo del ciclo de vida' (Life Cycle Cost) es fundamental en compras verdes: un equipo Energy Star puede generar ahorros del 20-30% en electricidad durante su vida útil, compensando el sobrecosto inicial. Además, los programas de devolución de RAEE eliminan costos de disposición. ODS 12.7 promueve explícitamente prácticas de contratación pública y privada sostenibles."
  },
  {
    id: 10,
    bloque: "SPRINT FINAL",
    tiempo: 300,
    titulo: "La Estrategia Final",
    contexto: `Es el año 2028. La empresa donde trabajas como directora ejecutiva bilingüe ha crecido un 40% en tres años. El Consejo de Administración te pide presentar el Plan Estratégico de Sostenibilidad para los próximos 5 años, alineado con los ODS, la normativa panameña y las expectativas de clientes internacionales. Debes sintetizar todo lo aprendido en Educación Ambiental para construir los tres pilares del plan.`,
    abierta: "Definan los tres pilares estratégicos del Plan de Sostenibilidad (uno ambiental, uno social y uno de gobernanza), cada uno con un objetivo SMART y un indicador clave de desempeño (KPI). Justifiquen por qué esta estructura responde al modelo de triple línea base (Triple Bottom Line).",
    pregunta: "El modelo Triple Bottom Line (Triple Línea Base) en sostenibilidad corporativa establece que el éxito empresarial debe medirse en tres dimensiones. ¿Cuáles son y cómo se articulan en una estrategia de sostenibilidad?",
    opciones: [
      "A. Ventas, marketing y recursos humanos; se articulan a través del plan de negocios anual.",
      "B. Económica (rentabilidad), Social (impacto en comunidades y empleados) y Ambiental (huella ecológica); se articulan integrando indicadores de las tres dimensiones en el cuadro de mando integral de la empresa.",
      "C. Local, nacional e internacional; se articulan según el mercado donde opera la empresa.",
      "D. Corto, mediano y largo plazo; se articulan en el cronograma estratégico quinquenal."
    ],
    correcta: 1,
    letra: "A",
    explicacion: "El modelo Triple Bottom Line (Elkington, 1994) es el marco conceptual central de la sostenibilidad corporativa: People (Social), Planet (Ambiental) y Profit (Económico). Su articulación en un Balanced Scorecard o cuadro de mando integral permite que cada decisión ejecutiva sea evaluada en sus tres dimensiones simultáneamente. Este es el estándar de reporte GRI y el fundamento de los marcos ESG actuales."
  }
];

const COLORES = {
  fondo: "#0a0e1a",
  panel: "#111827",
  panelBorde: "#1e3a5f",
  acento: "#1d6fa4",
  acentoClaro: "#3b9fd4",
  exito: "#10b981",
  error: "#ef4444",
  advertencia: "#f59e0b",
  texto: "#e2e8f0",
  textoSuave: "#94a3b8",
  dorado: "#f59e0b",
  calentamiento: "#1d4ed8",
  nucleo: "#7c3aed",
  sprint: "#dc2626"
};

function formatTime(s) {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${String(m).padStart(2,'0')}:${String(sec).padStart(2,'0')}`;
}

export default function App() {
  const [pantalla, setPantalla] = useState("bienvenida");
  const [equipo, setEquipo] = useState("");
  const [equipoInput, setEquipoInput] = useState("");
  const [retoIdx, setRetoIdx] = useState(0);
  const [letrasGanadas, setLetrasGanadas] = useState([]);
  const [tiempoReto, setTiempoReto] = useState(0);
  const [tiempoTotal, setTiempoTotal] = useState(5400);
  const [respuestaAbierta, setRespuestaAbierta] = useState("");
  const [opcionSeleccionada, setOpcionSeleccionada] = useState(null);
  const [estadoReto, setEstadoReto] = useState("abierta"); // abierta | multiple | resultado
  const [resultadoOpcion, setResultadoOpcion] = useState(null);
  const [intentoFallido, setIntentoFallido] = useState(false);
  const [juegoTerminado, setJuegoTerminado] = useState(false);
  const intervaloReto = useRef(null);
  const intervaloTotal = useRef(null);

  const reto = RETOS[retoIdx];
  const bloqueColor = reto?.bloque === "CALENTAMIENTO" ? COLORES.calentamiento : reto?.bloque === "NÚCLEO TÉCNICO" ? COLORES.nucleo : COLORES.sprint;

  useEffect(() => {
    if (pantalla === "juego") {
      setTiempoReto(reto.tiempo);
      setEstadoReto("abierta");
      setOpcionSeleccionada(null);
      setRespuestaAbierta("");
      setResultadoOpcion(null);
      setIntentoFallido(false);
    }
  }, [retoIdx, pantalla]);

  useEffect(() => {
    if (pantalla === "juego") {
      intervaloTotal.current = setInterval(() => {
        setTiempoTotal(t => { if (t <= 1) { clearInterval(intervaloTotal.current); return 0; } return t - 1; });
      }, 1000);
      return () => clearInterval(intervaloTotal.current);
    }
  }, [pantalla]);

  useEffect(() => {
    if (pantalla === "juego" && estadoReto !== "resultado") {
      intervaloReto.current = setInterval(() => {
        setTiempoReto(t => { if (t <= 1) { clearInterval(intervaloReto.current); return 0; } return t - 1; });
      }, 1000);
      return () => clearInterval(intervaloReto.current);
    } else {
      clearInterval(intervaloReto.current);
    }
  }, [pantalla, estadoReto, retoIdx]);

  function iniciarJuego() {
    const e = equipoInput.trim().toUpperCase();
    if (!TEAMS.includes(e)) { alert("Equipo no válido para Versión A. Los equipos válidos son: ALFA y GAMMA."); return; }
    setEquipo(e);
    setPantalla("juego");
  }

  function avanzarAMultiple() {
    if (respuestaAbierta.trim().length < 20) { alert("Por favor escriban su análisis antes de continuar."); return; }
    setEstadoReto("multiple");
  }

  function responderOpcion() {
    if (opcionSeleccionada === null) { alert("Seleccionen una opción antes de confirmar."); return; }
    if (opcionSeleccionada === reto.correcta) {
      setResultadoOpcion("correcto");
      setEstadoReto("resultado");
      setLetrasGanadas(prev => [...prev, reto.letra]);
    } else {
      setIntentoFallido(true);
      setResultadoOpcion("incorrecto");
      setOpcionSeleccionada(null);
    }
  }

  function siguienteReto() {
    if (retoIdx < RETOS.length - 1) {
      setRetoIdx(prev => prev + 1);
    } else {
      clearInterval(intervaloTotal.current);
      setJuegoTerminado(true);
      setPantalla("victoria");

    }
  }

  const palabraCompleta = letrasGanadas.join("");

  // ── PANTALLAS ──────────────────────────────────────────────────────

  if (pantalla === "bienvenida") return (
    <div style={{ minHeight:"100vh", background: COLORES.fondo, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"20px", fontFamily:"'Segoe UI', Arial, sans-serif" }}>
      <div style={{ maxWidth:"420px", width:"100%", textAlign:"center" }}>
        <div style={{ fontSize:"48px", marginBottom:"12px" }}>🔐</div>
        <h1 style={{ color: COLORES.dorado, fontSize:"22px", fontWeight:"900", letterSpacing:"3px", marginBottom:"4px" }}>OPERACIÓN</h1>
        <h1 style={{ color: COLORES.acentoClaro, fontSize:"28px", fontWeight:"900", letterSpacing:"4px", marginBottom:"8px" }}>CÓDIGO VERDE</h1>
        <p style={{ color: COLORES.textoSuave, fontSize:"13px", marginBottom:"4px" }}>Versión A · Gestión Ejecutiva Bilingüe</p>
        <p style={{ color: COLORES.textoSuave, fontSize:"12px", marginBottom:"28px" }}>EDA1001 · ITSE · II Cuatrimestre 2026</p>

        <div style={{ background: COLORES.panel, border:`1px solid ${COLORES.panelBorde}`, borderRadius:"12px", padding:"24px", marginBottom:"20px" }}>
          <p style={{ color: COLORES.texto, fontSize:"14px", marginBottom:"16px", lineHeight:"1.6" }}>
            Bienvenidos, agentes ejecutivos. Tienen <strong style={{color:COLORES.dorado}}>90 minutos</strong> para completar <strong style={{color:COLORES.dorado}}>10 retos</strong> de pensamiento crítico ambiental corporativo.
          </p>
          <p style={{ color: COLORES.textoSuave, fontSize:"13px", marginBottom:"20px" }}>
            Cada reto tiene dos partes: análisis abierto y pregunta de opción múltiple. Deben responder ambas correctamente para ganar la letra del reto. <strong style={{color:COLORES.error}}>Si la opción múltiple es incorrecta, no avanzan.</strong>
          </p>
          <label style={{ color: COLORES.acentoClaro, fontSize:"13px", fontWeight:"700", display:"block", marginBottom:"8px" }}>NOMBRE DE SU EQUIPO (Versión A)</label>
          <input
            value={equipoInput}
            onChange={e => setEquipoInput(e.target.value)}
            placeholder="ALFA o GAMMA"
            style={{ width:"100%", padding:"12px", borderRadius:"8px", border:`2px solid ${COLORES.acento}`, background:"#1a2332", color: COLORES.texto, fontSize:"16px", textAlign:"center", textTransform:"uppercase", boxSizing:"border-box" }}
          />
        </div>

        <button onClick={iniciarJuego} style={{ width:"100%", padding:"16px", background:`linear-gradient(135deg, ${COLORES.acento}, ${COLORES.acentoClaro})`, color:"#fff", fontWeight:"900", fontSize:"16px", borderRadius:"10px", border:"none", cursor:"pointer", letterSpacing:"2px" }}>
          ▶ INICIAR MISIÓN
        </button>

        <div style={{ marginTop:"20px", display:"flex", gap:"8px", justifyContent:"center", flexWrap:"wrap" }}>
          {["ALFA","GAMMA"].map(t => (
            <span key={t} style={{ background:"#1e3a5f", color: COLORES.acentoClaro, padding:"4px 12px", borderRadius:"20px", fontSize:"12px", fontWeight:"700" }}>{t}</span>
          ))}
        </div>
      </div>
    </div>
  );

  if (pantalla === "juego") {
    const progreso = (retoIdx / RETOS.length) * 100;
    const tiempoRetoPorc = (tiempoReto / reto.tiempo) * 100;
    const tiempoColor = tiempoReto < 60 ? COLORES.error : tiempoReto < 120 ? COLORES.advertencia : COLORES.exito;

    return (
      <div style={{ minHeight:"100vh", background: COLORES.fondo, fontFamily:"'Segoe UI', Arial, sans-serif", padding:"0 0 40px 0" }}>

        {/* Header */}
        <div style={{ background: COLORES.panel, borderBottom:`2px solid ${bloqueColor}`, padding:"12px 16px", position:"sticky", top:0, zIndex:10 }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", maxWidth:"500px", margin:"0 auto" }}>
            <div>
              <div style={{ color: COLORES.dorado, fontSize:"10px", fontWeight:"700", letterSpacing:"2px" }}>CÓDIGO VERDE · V.A</div>
              <div style={{ color: COLORES.acentoClaro, fontSize:"13px", fontWeight:"700" }}>Equipo: {equipo}</div>
            </div>
            <div style={{ textAlign:"center" }}>
              <div style={{ color: COLORES.textoSuave, fontSize:"10px" }}>TIEMPO TOTAL</div>
              <div style={{ color: tiempoTotal < 600 ? COLORES.error : COLORES.texto, fontSize:"20px", fontWeight:"900", fontFamily:"monospace" }}>{formatTime(tiempoTotal)}</div>
            </div>
            <div style={{ textAlign:"right" }}>
              <div style={{ color: COLORES.textoSuave, fontSize:"10px" }}>RETO</div>
              <div style={{ color: COLORES.texto, fontSize:"18px", fontWeight:"900" }}>{retoIdx+1}/10</div>
            </div>
          </div>
          <div style={{ maxWidth:"500px", margin:"8px auto 0", background:"#1a2332", borderRadius:"4px", height:"4px" }}>
            <div style={{ width:`${progreso}%`, height:"100%", background:`linear-gradient(90deg, ${COLORES.acento}, ${COLORES.dorado})`, borderRadius:"4px", transition:"width 0.3s" }} />
          </div>
        </div>

        <div style={{ maxWidth:"500px", margin:"0 auto", padding:"16px" }}>

          {/* Bloque y título */}
          <div style={{ background: bloqueColor, borderRadius:"8px 8px 0 0", padding:"8px 16px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
            <span style={{ color:"#fff", fontSize:"11px", fontWeight:"700", letterSpacing:"2px" }}>BLOQUE: {reto.bloque}</span>
            <span style={{ color:"#fff", fontSize:"11px", fontWeight:"700", fontFamily:"monospace" }}>⏱ {formatTime(tiempoReto)}</span>
          </div>
          <div style={{ background: COLORES.panel, border:`1px solid ${bloqueColor}`, borderTop:"none", borderRadius:"0 0 8px 8px", padding:"16px", marginBottom:"16px" }}>
            <h2 style={{ color: COLORES.dorado, fontSize:"16px", fontWeight:"900", margin:"0 0 12px 0" }}>
              RETO {reto.id}: {reto.titulo}
            </h2>
            <div style={{ background:"#0d1623", borderRadius:"6px", padding:"12px", borderLeft:`3px solid ${COLORES.acentoClaro}` }}>
              <p style={{ color: COLORES.texto, fontSize:"13px", lineHeight:"1.7", margin:0 }}>{reto.contexto}</p>
            </div>
          </div>

          {/* Fase: Análisis abierto */}
          {estadoReto === "abierta" && (
            <div style={{ background: COLORES.panel, border:`1px solid ${COLORES.panelBorde}`, borderRadius:"10px", padding:"16px", marginBottom:"16px" }}>
              <div style={{ color: COLORES.acentoClaro, fontSize:"11px", fontWeight:"700", letterSpacing:"2px", marginBottom:"10px" }}>📝 FASE 1: ANÁLISIS EN EQUIPO</div>
              <p style={{ color: COLORES.texto, fontSize:"13px", lineHeight:"1.6", marginBottom:"12px" }}>{reto.abierta}</p>
              <textarea
                value={respuestaAbierta}
                onChange={e => setRespuestaAbierta(e.target.value)}
                placeholder="Escriban aquí su análisis y argumentos como equipo..."
                rows={5}
                style={{ width:"100%", padding:"12px", borderRadius:"8px", border:`1px solid ${COLORES.acento}`, background:"#0d1623", color: COLORES.texto, fontSize:"13px", resize:"vertical", boxSizing:"border-box", fontFamily:"inherit" }}
              />
              <div style={{ color: COLORES.textoSuave, fontSize:"11px", marginTop:"6px", marginBottom:"12px" }}>Mínimo: análisis fundamentado (al menos 20 caracteres)</div>
              <button onClick={avanzarAMultiple} style={{ width:"100%", padding:"14px", background:`linear-gradient(135deg, ${COLORES.acento}, ${COLORES.acentoClaro})`, color:"#fff", fontWeight:"700", fontSize:"14px", borderRadius:"8px", border:"none", cursor:"pointer" }}>
                CONTINUAR A PREGUNTA TÉCNICA →
              </button>
            </div>
          )}

          {/* Fase: Opción múltiple */}
          {estadoReto === "multiple" && (
            <div style={{ background: COLORES.panel, border:`1px solid ${COLORES.panelBorde}`, borderRadius:"10px", padding:"16px", marginBottom:"16px" }}>
              <div style={{ color: COLORES.dorado, fontSize:"11px", fontWeight:"700", letterSpacing:"2px", marginBottom:"10px" }}>❓ FASE 2: PREGUNTA TÉCNICA</div>
              {intentoFallido && (
                <div style={{ background:"#2d1515", border:`1px solid ${COLORES.error}`, borderRadius:"8px", padding:"12px", marginBottom:"12px" }}>
                  <p style={{ color: COLORES.error, fontSize:"13px", fontWeight:"700", margin:"0 0 4px 0" }}>⛔ Respuesta incorrecta</p>
                  <p style={{ color:"#fca5a5", fontSize:"12px", margin:0 }}>Vuelvan a analizar el caso y seleccionen la opción correcta. No pueden avanzar sin responder correctamente.</p>
                </div>
              )}
              <p style={{ color: COLORES.texto, fontSize:"13px", lineHeight:"1.6", marginBottom:"14px", fontWeight:"600" }}>{reto.pregunta}</p>
              {reto.opciones.map((op, i) => (
                <button key={i} onClick={() => setOpcionSeleccionada(i)}
                  style={{ width:"100%", textAlign:"left", padding:"12px 14px", marginBottom:"8px", borderRadius:"8px", border:`2px solid ${opcionSeleccionada === i ? COLORES.acentoClaro : COLORES.panelBorde}`, background: opcionSeleccionada === i ? "#0d2340" : "#0d1623", color: COLORES.texto, fontSize:"13px", cursor:"pointer", transition:"all 0.2s", lineHeight:"1.5" }}>
                  {op}
                </button>
              ))}
              <button onClick={responderOpcion} style={{ width:"100%", padding:"14px", background: opcionSeleccionada !== null ? `linear-gradient(135deg, ${COLORES.exito}, #059669)` : "#374151", color:"#fff", fontWeight:"700", fontSize:"14px", borderRadius:"8px", border:"none", cursor: opcionSeleccionada !== null ? "pointer" : "not-allowed", marginTop:"4px" }}>
                CONFIRMAR RESPUESTA
              </button>
            </div>
          )}

          {/* Resultado */}
          {estadoReto === "resultado" && (
            <div style={{ background:"#0f2d1a", border:`2px solid ${COLORES.exito}`, borderRadius:"10px", padding:"20px", marginBottom:"16px", textAlign:"center" }}>
              <div style={{ fontSize:"40px", marginBottom:"8px" }}>✅</div>
              <h3 style={{ color: COLORES.exito, fontSize:"18px", fontWeight:"900", marginBottom:"8px" }}>¡CORRECTO! LETRA DESBLOQUEADA</h3>
              <div style={{ background: COLORES.dorado, color:"#000", fontSize:"36px", fontWeight:"900", width:"56px", height:"56px", borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 12px" }}>{reto.letra}</div>
              <div style={{ background:"#0d1623", borderRadius:"6px", padding:"10px", marginBottom:"16px" }}>
                <p style={{ color: COLORES.textoSuave, fontSize:"12px", margin:0, lineHeight:"1.6" }}><strong style={{color: COLORES.acentoClaro}}>Explicación técnica:</strong> {reto.explicacion}</p>
              </div>

              {/* Rastro de letras */}
              <div style={{ marginBottom:"16px" }}>
                <div style={{ color: COLORES.textoSuave, fontSize:"11px", marginBottom:"8px" }}>PALABRA EN CONSTRUCCIÓN:</div>
                <div style={{ display:"flex", justifyContent:"center", gap:"6px", flexWrap:"wrap" }}>
                  {WORD.map((l, i) => (
                    <div key={i} style={{ width:"32px", height:"32px", borderRadius:"6px", border:`2px solid ${letrasGanadas[i] ? COLORES.dorado : COLORES.panelBorde}`, background: letrasGanadas[i] ? "#2d2000" : "#0d1623", color: letrasGanadas[i] ? COLORES.dorado : "transparent", fontSize:"16px", fontWeight:"900", display:"flex", alignItems:"center", justifyContent:"center" }}>
                      {letrasGanadas[i] || ""}
                    </div>
                  ))}
                </div>
              </div>

              {retoIdx < RETOS.length - 1 ? (
                <button onClick={siguienteReto} style={{ width:"100%", padding:"14px", background:`linear-gradient(135deg, ${COLORES.acento}, ${COLORES.acentoClaro})`, color:"#fff", fontWeight:"700", fontSize:"14px", borderRadius:"8px", border:"none", cursor:"pointer" }}>
                  SIGUIENTE RETO ({retoIdx + 2}/10) →
                </button>
              ) : (
                <button onClick={siguienteReto} style={{ width:"100%", padding:"14px", background:`linear-gradient(135deg, ${COLORES.dorado}, #d97706)`, color:"#000", fontWeight:"900", fontSize:"14px", borderRadius:"8px", border:"none", cursor:"pointer" }}>
                  🏆 COMPLETAR MISIÓN
                </button>
              )}
            </div>
          )}

          {/* Letras en barra lateral */}
          {estadoReto !== "resultado" && letrasGanadas.length > 0 && (
            <div style={{ background: COLORES.panel, border:`1px solid ${COLORES.panelBorde}`, borderRadius:"8px", padding:"12px", textAlign:"center" }}>
              <div style={{ color: COLORES.textoSuave, fontSize:"10px", marginBottom:"6px" }}>LETRAS OBTENIDAS</div>
              <div style={{ display:"flex", justifyContent:"center", gap:"4px", flexWrap:"wrap" }}>
                {letrasGanadas.map((l, i) => (
                  <span key={i} style={{ background: COLORES.dorado, color:"#000", width:"28px", height:"28px", borderRadius:"4px", display:"inline-flex", alignItems:"center", justifyContent:"center", fontWeight:"900", fontSize:"14px" }}>{l}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (pantalla === "victoria") return (
    <div style={{ minHeight:"100vh", background: COLORES.fondo, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"24px", fontFamily:"'Segoe UI', Arial, sans-serif", textAlign:"center" }}>
      <div style={{ maxWidth:"420px", width:"100%" }}>
        <div style={{ fontSize:"56px", marginBottom:"12px" }}>🏆</div>
        <h1 style={{ color: COLORES.dorado, fontSize:"24px", fontWeight:"900", letterSpacing:"3px", marginBottom:"8px" }}>¡MISIÓN COMPLETADA!</h1>
        <p style={{ color: COLORES.acentoClaro, fontSize:"15px", marginBottom:"24px" }}>Equipo <strong>{equipo}</strong> · Versión A</p>

        <div style={{ background: COLORES.panel, border:`2px solid ${COLORES.dorado}`, borderRadius:"12px", padding:"24px", marginBottom:"20px" }}>
          <div style={{ color: COLORES.textoSuave, fontSize:"12px", marginBottom:"10px", letterSpacing:"2px" }}>PALABRA DESBLOQUEADA</div>
          <div style={{ display:"flex", justifyContent:"center", gap:"6px", flexWrap:"wrap", marginBottom:"16px" }}>
            {WORD.map((l, i) => (
              <div key={i} style={{ width:"36px", height:"36px", borderRadius:"6px", background: COLORES.dorado, color:"#000", fontSize:"18px", fontWeight:"900", display:"flex", alignItems:"center", justifyContent:"center" }}>{l}</div>
            ))}
          </div>
          <div style={{ color: COLORES.dorado, fontSize:"22px", fontWeight:"900", letterSpacing:"4px", marginBottom:"16px" }}>{WORD.join("")}</div>
          <div style={{ color: COLORES.textoSuave, fontSize:"12px" }}>Tiempo restante: <strong style={{color: COLORES.exito}}>{formatTime(tiempoTotal)}</strong></div>
        </div>

        <div style={{ background:"#0f2d1a", border:`1px solid ${COLORES.exito}`, borderRadius:"10px", padding:"16px", marginBottom:"16px" }}>
          <p style={{ color: COLORES.exito, fontSize:"14px", fontWeight:"700", marginBottom:"8px" }}>📸 SIGUIENTE PASO</p>
          <p style={{ color: COLORES.texto, fontSize:"13px", lineHeight:"1.6", margin:0 }}>
            Tomen una <strong>captura de pantalla</strong> de esta pantalla con la palabra completa y el tiempo restante visible, y publíquenla en el <strong>Canal General</strong> del grupo en Microsoft Teams.
          </p>
        </div>

        <p style={{ color: COLORES.textoSuave, fontSize:"12px", lineHeight:"1.6" }}>
          Han demostrado pensamiento crítico ambiental aplicado al mundo corporativo ejecutivo. ¡Excelente trabajo, Agentes Verdes!
        </p>
      </div>
    </div>
  );

  return null;
}
