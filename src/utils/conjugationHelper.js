// Spanish 101 & 102 Conjugation & Grammar Helper
// Supports Present and Preterite (Past Tense) indicative and Reflexive Verbs

export const PRONOUNS = [
  { label: "yo (I)", idx: 0 },
  { label: "tú (you, informal)", idx: 1 },
  { label: "él / ella / usted (he/she/you, formal)", idx: 2 },
  { label: "nosotros / nosotras (we)", idx: 3 },
  { label: "vosotros / vosotras (you all, Spain)", idx: 4 },
  { label: "ellos / ellas / ustedes (they/you all)", idx: 5 }
];

export const REFLEXIVE_PRONOUNS = ["me", "te", "se", "nos", "os", "se"];

export const CONCRETE_PRONOUN_MAP = {
  0: [{ pronoun: "yo", meaning: "I", fullLabel: "yo (I)" }],
  1: [{ pronoun: "tú", meaning: "you, informal", fullLabel: "tú (you, informal)" }],
  2: [
    { pronoun: "él", meaning: "he", fullLabel: "él (he)" },
    { pronoun: "ella", meaning: "she", fullLabel: "ella (she)" },
    { pronoun: "usted", meaning: "you, formal", fullLabel: "usted (you, formal)" }
  ],
  3: [
    { pronoun: "nosotros", meaning: "we", fullLabel: "nosotros (we)" },
    { pronoun: "nosotras", meaning: "we, female", fullLabel: "nosotras (we, female)" }
  ],
  4: [
    { pronoun: "vosotros", meaning: "you all, Spain", fullLabel: "vosotros (you all, Spain)" },
    { pronoun: "vosotras", meaning: "you all, Spain female", fullLabel: "vosotras (you all, Spain female)" }
  ],
  5: [
    { pronoun: "ellos", meaning: "they", fullLabel: "ellos (they)" },
    { pronoun: "ellas", meaning: "they, female", fullLabel: "ellas (they, female)" },
    { pronoun: "ustedes", meaning: "you all", fullLabel: "ustedes (you all)" }
  ]
};

// -------------------------------------------------------------
// PRESENT TENSE IRREGULARS & STEM CHANGERS
// -------------------------------------------------------------
export const PRESENT_IRREGULARS = {
  // Core irregulars
  "ser": ["soy", "eres", "es", "somos", "sois", "son"],
  "estar": ["estoy", "estás", "está", "estamos", "estáis", "están"],
  "ir": ["voy", "vas", "va", "vamos", "vais", "van"],
  "haber": ["he", "has", "ha", "hemos", "habéis", "han"],
  "tener": ["tengo", "tienes", "tiene", "tenemos", "tenéis", "tienen"],
  "venir": ["vengo", "vienes", "viene", "venimos", "venís", "vienen"],
  "decir": ["digo", "dices", "dice", "decimos", "decís", "dicen"],
  "seguir": ["sigo", "sigues", "sigue", "seguimos", "seguís", "siguen"],
  "dar": ["doy", "das", "da", "damos", "dais", "dan"],
  "hacer": ["hago", "haces", "hace", "hacemos", "hacéis", "hacen"],
  "oír": ["oigo", "oyes", "oye", "oímos", "oís", "oyen"],
  "poner": ["pongo", "pones", "pone", "ponemos", "ponéis", "ponen"],
  "salir": ["salgo", "sales", "sale", "salimos", "salís", "salen"],
  "traer": ["traigo", "traes", "trae", "traemos", "traéis", "traen"],
  "valer": ["valgo", "vales", "vale", "valemos", "valéis", "valen"],
  "ver": ["veo", "ves", "ve", "vemos", "veis", "ven"],
  "saber": ["sé", "sabes", "sabe", "sabemos", "sabéis", "saben"],
  "conocer": ["conozco", "conoces", "conoce", "conocemos", "conocéis", "conocen"],
  "conducir": ["conduzco", "conduces", "conduce", "conducemos", "conducéis", "conducen"],
  "traducir": ["traduzco", "traduces", "traduce", "traducemos", "traducéis", "traducen"],
  "producir": ["produzco", "produces", "produce", "producemos", "producéis", "producen"],
  
  // Stem changers (o -> ue)
  "almorzar": ["almuerzo", "almuerzas", "almuerza", "almorzamos", "almorzáis", "almuerzan"],
  "jugar": ["juego", "juegas", "juega", "jugamos", "jugáis", "juegan"],
  "costar": ["cuesto", "cuestas", "cuesta", "costamos", "costáis", "cuestan"],
  "poder": ["puedo", "puedes", "puede", "podemos", "podéis", "pueden"],
  "devolver": ["devuelvo", "devuelves", "devuelve", "devolvemos", "devolvéis", "devuelven"],
  "recordar": ["recuerdo", "recuerdas", "recuerda", "recordamos", "recordáis", "recuerdan"],
  "dormir": ["duermo", "duermes", "duerme", "dormimos", "dormís", "duermen"],
  "volver": ["vuelvo", "vuelves", "vuelve", "volvemos", "volvéis", "vuelven"],
  "encontrar": ["encuentro", "encuentras", "encuentra", "encontramos", "encontráis", "encuentran"],
  "acostar": ["acuesto", "acuestas", "acuesta", "acostamos", "acostáis", "acuestan"],

  // Stem changers (e -> ie)
  "cerrar": ["cierro", "cierras", "cierra", "cerramos", "cerráis", "cierran"],
  "preferir": ["prefiero", "prefieres", "prefiere", "preferimos", "preferís", "prefieren"],
  "comenzar": ["comienzo", "comienzas", "comienza", "comenzamos", "comenzáis", "comienzan"],
  "querer": ["quiero", "quieres", "quiere", "queremos", "queréis", "quieren"],
  "empezar": ["empiezo", "empiezas", "empieza", "empezamos", "empezáis", "empiezan"],
  "sentir": ["siento", "sientes", "siente", "sentimos", "sentís", "sienten"],
  "sentar": ["siento", "sientas", "sienta", "sentamos", "sentáis", "sientan"],
  "despertar": ["despierto", "despiertas", "despierta", "despertamos", "despertáis", "despiertan"],
  "entender": ["entiendo", "entiendes", "entiende", "entendemos", "entendéis", "entienden"],
  "pensar": ["pienso", "piensas", "piensa", "pensamos", "pensáis", "piensan"],
  "perder": ["pierdo", "pierdes", "pierde", "perdemos", "perdéis", "pierden"],

  // Stem changers (e -> i)
  "pedir": ["pido", "pides", "pide", "pedimos", "pedís", "piden"],
  "servir": ["sirvo", "sirves", "sirve", "servimos", "servís", "sirven"],
  "reír": ["río", "ríes", "ríe", "reímos", "reís", "ríen"],
  "reir": ["río", "ríes", "ríe", "reímos", "reís", "ríen"],
  "sonreír": ["sonrío", "sonríes", "sonríe", "sonreímos", "sonreís", "sonríen"],
  "sonreir": ["sonrío", "sonríes", "sonríe", "sonreímos", "sonreís", "sonríen"],
  "repetir": ["repito", "repites", "repite", "repetimos", "repetís", "repiten"],
  "conseguir": ["consigo", "consigues", "consigue", "conseguimos", "conseguís", "consiguen"],
  "vestir": ["visto", "vistes", "viste", "vestimos", "vestís", "visten"],
  "desvestir": ["desvisto", "desvistes", "desviste", "desvestimos", "desvestís", "desvisten"],
  "medir": ["mido", "mides", "mide", "medimos", "medís", "miden"],
  "despedir": ["despido", "despides", "despide", "despedimos", "despedís", "despiden"],
  "reunir": ["reúno", "reúnes", "reúne", "reunimos", "reunís", "reúnen"],
  "mentir": ["miento", "mientes", "miente", "mentimos", "mentís", "mienten"],
  "divertir": ["divierto", "diviertes", "divierte", "divertimos", "divertís", "divierten"],
  "sugerir": ["sugiero", "sugieres", "sugiere", "sugerimos", "sugerís", "sugieren"],

  // Double vowel & -uir present verbs
  "caer": ["caigo", "caes", "cae", "caemos", "caéis", "caen"],
  "poseer": ["poseo", "posees", "posee", "poseemos", "poseéis", "poseen"],
  "proveer": ["proveo", "provees", "provee", "proveemos", "proveéis", "proveen"],
  "construir": ["construyo", "construyes", "construye", "construimos", "construís", "construyen"],
  "destruir": ["destruyo", "destruyes", "destruye", "destruimos", "destruís", "destruyen"],
  "incluir": ["incluyo", "incluyes", "incluye", "incluimos", "incluís", "incluyen"],
  "contribuir": ["contribuyo", "contribuyes", "contribuye", "contribuimos", "contribuís", "contribuyen"],
  "huir": ["huyo", "huyes", "huye", "huimos", "huís", "huyen"],
  "concluir": ["concluyo", "concluyes", "concluye", "concluimos", "concluís", "concluyen"]
};

// -------------------------------------------------------------
// PRETERITE (PAST TENSE) IRREGULARS & STEM CHANGERS
// -------------------------------------------------------------
export const PRETERITE_IRREGULARS = {
  // Core irregular stems (Unit 4)
  "ser": ["fui", "fuiste", "fue", "fuimos", "fuisteis", "fueron"],
  "ir": ["fui", "fuiste", "fue", "fuimos", "fuisteis", "fueron"],
  "hacer": ["hice", "hiciste", "hizo", "hicimos", "hicisteis", "hicieron"],
  "tener": ["tuve", "tuviste", "tuvo", "tuvimos", "tuvisteis", "tuvieron"],
  "estar": ["estuve", "estuviste", "estuvo", "estuvimos", "estuvisteis", "estuvieron"],
  "poder": ["pude", "pudiste", "pudo", "pudimos", "pudisteis", "pudieron"],
  "poner": ["puse", "pusiste", "puso", "pusimos", "pusisteis", "pusieron"],
  "saber": ["supe", "supiste", "supo", "supimos", "supisteis", "supieron"],
  "venir": ["vine", "viniste", "vino", "vinimos", "vinisteis", "vinieron"],
  "decir": ["dije", "dijiste", "dijo", "dijimos", "dijisteis", "dijeron"],
  "traer": ["traje", "trajiste", "trajo", "trajimos", "trajisteis", "trajeron"],
  "dar": ["di", "diste", "dio", "dimos", "disteis", "dieron"],
  "ver": ["vi", "viste", "vio", "vimos", "visteis", "vieron"],
  "querer": ["quise", "quisiste", "quiso", "quisimos", "quisisteis", "quisieron"],
  "haber": ["hube", "hubiste", "hubo", "hubimos", "hubisteis", "hubieron"],

  // Preterite 3rd-person stem changers (e->i, o->u in Unit 3/4 - Sandal Verbs)
  "pedir": ["pedí", "pediste", "pidió", "pedimos", "pedisteis", "pidieron"],
  "servir": ["serví", "serviste", "sirvió", "servimos", "servisteis", "sirvieron"],
  "dormir": ["dormí", "dormiste", "durmió", "dormimos", "dormisteis", "durmieron"],
  "preferir": ["preferí", "preferiste", "prefirió", "preferimos", "preferisteis", "prefirieron"],
  "repetir": ["repetí", "repetiste", "repitió", "repetimos", "repetisteis", "repitieron"],
  "seguir": ["seguí", "seguiste", "siguió", "seguimos", "seguisteis", "siguieron"],
  "conseguir": ["conseguí", "conseguiste", "consiguió", "conseguimos", "conseguisteis", "consiguieron"],
  "sentir": ["sentí", "sentiste", "sintió", "sentimos", "sentisteis", "sintieron"],
  "vestir": ["vestí", "vestiste", "vistió", "vestimos", "vestisteis", "vistieron"],
  "desvestir": ["desvestí", "desvestiste", "desvistió", "desvestimos", "desvestisteis", "desvistieron"],
  "medir": ["medí", "mediste", "midió", "medimos", "medisteis", "midieron"],
  "morir": ["morí", "moriste", "murió", "morimos", "moristeis", "murieron"],
  "despedir": ["despedí", "despediste", "despidió", "despedimos", "despedisteis", "despidieron"],
  "reunir": ["reuní", "reuniste", "reunió", "reunimos", "reunisteis", "reunieron"],
  "mentir": ["mentí", "mentiste", "mintió", "mentimos", "mentisteis", "mintieron"],
  "divertir": ["divertí", "divertiste", "divirtió", "divertimos", "divertisteis", "divirtieron"],
  "sugerir": ["sugerí", "sugeriste", "sugirió", "sugerimos", "sugeristeis", "sugirieron"],
  "reír": ["reí", "reíste", "rió", "reímos", "reísteis", "rieron"],
  "reir": ["reí", "reíste", "rió", "reímos", "reísteis", "rieron"],
  "sonreír": ["sonreí", "sonreíste", "sonrió", "sonreímos", "sonreísteis", "sonrieron"],
  "sonreir": ["sonreí", "sonreíste", "sonrió", "sonreímos", "sonreísteis", "sonrieron"],

  // Orthographic spelling changers in yo form (-car, -gar, -zar in Unit 3)
  "abrazar": ["abracé", "abrazaste", "abrazó", "abrazamos", "abrazasteis", "abrazaron"],
  "buscar": ["busqué", "buscaste", "buscó", "buscamos", "buscasteis", "buscaron"],
  "tocar": ["toqué", "tocaste", "tocó", "tocamos", "tocasteis", "tocaron"],
  "practicar": ["practiqué", "practicaste", "practicó", "practicamos", "practicasteis", "practicaron"],
  "sacar": ["saqué", "sacaste", "sacó", "sacamos", "sacasteis", "sacaron"],
  "pagar": ["pagué", "pagaste", "pagó", "pagamos", "pagasteis", "pagaron"],
  "llegar": ["llegué", "llegaste", "llegó", "llegamos", "llegasteis", "llegaron"],
  "jugar": ["jugué", "jugaste", "jugó", "jugamos", "jugasteis", "jugaron"],
  "almorzar": ["almorcé", "almorzaste", "almorzó", "almorzamos", "almorzasteis", "almorzaron"],
  "empezar": ["empecé", "empezaste", "empezó", "empezamos", "empezasteis", "empezaron"],
  "comenzar": ["comencé", "comenzaste", "comenzó", "comenzamos", "comenzasteis", "comenzaron"],
  "cruzar": ["crucé", "cruzaste", "cruzó", "cruzamos", "cruzasteis", "cruzaron"],
  "regar": ["regué", "regaste", "regó", "regamos", "regasteis", "regaron"],
  "explicar": ["expliqué", "explicaste", "explicó", "explicamos", "explicasteis", "explicaron"],
  "pescar": ["pesqué", "pescaste", "pescó", "pescamos", "pescasteis", "pescaron"],
  "secar": ["sequé", "secaste", "secó", "secamos", "secasteis", "secaron"],
  "marcar": ["marqué", "marcaste", "marcó", "marcamos", "marcasteis", "marcaron"],
  "apagar": ["apagué", "apagaste", "apagó", "apagamos", "apagasteis", "apagaron"],
  "entregar": ["entregué", "entregaste", "entregó", "entregamos", "entregasteis", "entregaron"],
  "cargar": ["cargué", "cargaste", "cargó", "cargamos", "cargasteis", "cargaron"],
  "organizar": ["organicé", "organizaste", "organizó", "organizamos", "organizasteis", "organizaron"],
  "alcanzar": ["alcancé", "alcanzaste", "alcanzó", "alcanzamos", "alcanzasteis", "alcanzaron"],
  "utilizar": ["utilicé", "utilizaste", "utilizó", "utilizamos", "utilizasteis", "utilizaron"],

  // Irregular stems & intervocalic i->y (Unit 3 & 4)
  "andar": ["anduve", "anduviste", "anduvo", "anduvimos", "anduvisteis", "anduvieron"],
  "conducir": ["conduje", "condujiste", "condujo", "condujimos", "condujisteis", "condujeron"],
  "traducir": ["traduje", "tradujiste", "tradujo", "tradujimos", "tradujisteis", "tradujeron"],
  "producir": ["produje", "produjiste", "produjo", "produjimos", "produjisteis", "produjeron"],
  "leer": ["leí", "leíste", "leyó", "leímos", "leísteis", "leyeron"],
  "creer": ["creí", "creíste", "creyó", "creímos", "creísteis", "creyeron"],
  "oír": ["oí", "oíste", "oyó", "oímos", "oísteis", "oyeron"],
  "oir": ["oí", "oíste", "oyó", "oímos", "oísteis", "oyeron"],
  "caer": ["caí", "caíste", "cayó", "caímos", "caísteis", "cayeron"],
  "poseer": ["poseí", "poseíste", "poseyó", "poseímos", "poseísteis", "poseyeron"],
  "proveer": ["proveí", "proveíste", "proveyó", "proveímos", "proveísteis", "proveyeron"],
  "destruir": ["destruí", "destruiste", "destruyó", "destruimos", "destruisteis", "destruyeron"],
  "construir": ["construí", "construiste", "construyó", "construimos", "construisteis", "construyeron"],
  "incluir": ["incluí", "incluiste", "incluyó", "incluimos", "incluisteis", "incluyeron"],
  "contribuir": ["contribuí", "contribuiste", "contribuyó", "contribuimos", "contribuisteis", "contribuyeron"],
  "huir": ["huí", "huiste", "huyó", "huimos", "huisteis", "huyeron"],
  "concluir": ["concluí", "concluiste", "concluyó", "concluimos", "concluisteis", "concluyeron"]
};

// Endings arrays for regular verbs
const PRES_AR_ENDINGS = ["o", "as", "a", "amos", "áis", "an"];
const PRES_ER_ENDINGS = ["o", "es", "e", "emos", "éis", "en"];
const PRES_IR_ENDINGS = ["o", "es", "e", "imos", "ís", "en"];

const PRET_AR_ENDINGS = ["é", "aste", "ó", "amos", "asteis", "aron"];
const PRET_ER_IR_ENDINGS = ["í", "iste", "ió", "imos", "isteis", "ieron"];

export const IMP_AR_ENDINGS = ["aba", "abas", "aba", "ábamos", "abais", "aban"];
export const IMP_ER_IR_ENDINGS = ["ía", "ías", "ía", "íamos", "íais", "ían"];

export const IMPERFECT_IRREGULARS = {
  "ser": ["era", "eras", "era", "éramos", "erais", "eran"],
  "ir": ["iba", "ibas", "iba", "íbamos", "ibais", "iban"],
  "ver": ["veía", "veías", "veía", "veíamos", "veíais", "veían"],
  "haber": ["había", "habías", "había", "habíamos", "habíais", "habían"]
};

export function getVocabKey(item) {
  if (!item) return "";
  if (typeof item === "string") return item;
  return item.cardKey || item.spanish || "";
}

export function isPreteriteFocusItem(item) {
  if (!item || typeof item !== "object") return false;
  return item.conjugationFocus === "preterite" || item.subcategory === "Verbos en Pretérito";
}

/**
 * Parses raw verb inputs (including reflexives, slash variants, and multi-word phrases)
 */
export function parseVerb(rawVerb) {
  let cleaned = (rawVerb || "").trim().toLowerCase();
  
  if (cleaned === "ir / ser" || cleaned === "ser / ir") {
    return { base: "ir", isReflexive: false, suffix: "" };
  }

  // Handle slash formats like "lavé / lavaste / lavó"
  if (cleaned.includes("/")) {
    const parts = cleaned.split("/").map(p => p.trim());
    // Guess base infinitive based on the first form
    const first = parts[0];
    if (first === "fui") return { base: "ir", isReflexive: false, suffix: "" };
    if (first === "hice") return { base: "hacer", isReflexive: false, suffix: "" };
    if (first === "tuve") return { base: "tener", isReflexive: false, suffix: "" };
    if (first === "estuve") return { base: "estar", isReflexive: false, suffix: "" };
    if (first === "pude") return { base: "poder", isReflexive: false, suffix: "" };
    if (first === "puse") return { base: "poner", isReflexive: false, suffix: "" };
    if (first === "supe") return { base: "saber", isReflexive: false, suffix: "" };
    if (first === "vine") return { base: "venir", isReflexive: false, suffix: "" };
    if (first === "dije") return { base: "decir", isReflexive: false, suffix: "" };
    if (first === "traje") return { base: "traer", isReflexive: false, suffix: "" };
    if (first === "anduve") return { base: "andar", isReflexive: false, suffix: "" };
    if (first === "conduje") return { base: "conducir", isReflexive: false, suffix: "" };
    if (first === "di") return { base: "dar", isReflexive: false, suffix: "" };
    if (first === "vi") return { base: "ver", isReflexive: false, suffix: "" };
    if (first === "leí") return { base: "leer", isReflexive: false, suffix: "" };
    if (first === "creí") return { base: "creer", isReflexive: false, suffix: "" };
    if (first === "oí") return { base: "oír", isReflexive: false, suffix: "" };
    if (first === "lavé") return { base: "lavar", isReflexive: false, suffix: "" };
    if (first === "barrí") return { base: "barrer", isReflexive: false, suffix: "" };
    if (first === "sacudí") return { base: "sacudir", isReflexive: false, suffix: "" };
    if (first === "compré") return { base: "comprar", isReflexive: false, suffix: "" };
    if (first === "pagué") return { base: "pagar", isReflexive: false, suffix: "" };
    if (first === "busqué") return { base: "buscar", isReflexive: false, suffix: "" };
    if (first === "pidió") return { base: "pedir", isReflexive: false, suffix: "" };
    if (first === "sirvió") return { base: "servir", isReflexive: false, suffix: "" };
    if (first === "durmió") return { base: "dormir", isReflexive: false, suffix: "" };
    if (first === "prefirió") return { base: "preferir", isReflexive: false, suffix: "" };
    if (first === "midió") return { base: "medir", isReflexive: false, suffix: "" };
    if (first === "repitió") return { base: "repetir", isReflexive: false, suffix: "" };
    if (first === "siguió") return { base: "seguir", isReflexive: false, suffix: "" };
    if (first === "sonreí" || first === "sonrió") return { base: "sonreír", isReflexive: false, suffix: "" };
    if (first === "reí" || first === "rió") return { base: "reír", isReflexive: false, suffix: "" };
    if (first === "caí" || first === "cayó") return { base: "caer", isReflexive: false, suffix: "" };
    if (first === "construí" || first === "construyó") return { base: "construir", isReflexive: false, suffix: "" };
    if (first === "destruí" || first === "destruyó") return { base: "destruir", isReflexive: false, suffix: "" };
    if (first === "almorcé") return { base: "almorzar", isReflexive: false, suffix: "" };
    if (first === "empecé") return { base: "empezar", isReflexive: false, suffix: "" };
    if (first === "comencé") return { base: "comenzar", isReflexive: false, suffix: "" };
    return { base: first, isReflexive: false, suffix: "" };
  }

  const tokens = cleaned.split(/\s+/);
  let mainWord = tokens[0];
  const suffix = tokens.length > 1 ? " " + tokens.slice(1).join(" ") : "";
  let isReflexive = false;

  if (mainWord.endsWith("se")) {
    isReflexive = true;
    mainWord = mainWord.slice(0, -2);
  }

  return { base: mainWord, isReflexive, suffix };
}

export const GUSTAR_VERBS = [
  "gustar",
  "encantar",
  "doler",
  "molestar",
  "fascinar",
  "importar",
  "faltar",
  "quedar"
];

export const GUSTAR_FORMS = {
  "gustar": {
    present: { singular: "gusta", plural: "gustan" },
    preterite: { singular: "gustó", plural: "gustaron" },
    imperfect: { singular: "gustaba", plural: "gustaban" }
  },
  "encantar": {
    present: { singular: "encanta", plural: "encantan" },
    preterite: { singular: "encantó", plural: "encantaron" },
    imperfect: { singular: "encantaba", plural: "encantaban" }
  },
  "doler": {
    present: { singular: "duele", plural: "duelen" },
    preterite: { singular: "dolió", plural: "dolieron" },
    imperfect: { singular: "dolía", plural: "dolían" }
  },
  "molestar": {
    present: { singular: "molesta", plural: "molestan" },
    preterite: { singular: "molestó", plural: "molestaron" },
    imperfect: { singular: "molestaba", plural: "molestaban" }
  },
  "fascinar": {
    present: { singular: "fascina", plural: "fascinan" },
    preterite: { singular: "fascinó", plural: "fascinaron" },
    imperfect: { singular: "fascinaba", plural: "fascinaban" }
  },
  "importar": {
    present: { singular: "importa", plural: "importan" },
    preterite: { singular: "importó", plural: "importaron" },
    imperfect: { singular: "importaba", plural: "importaban" }
  },
  "faltar": {
    present: { singular: "falta", plural: "faltan" },
    preterite: { singular: "faltó", plural: "faltaron" },
    imperfect: { singular: "faltaba", plural: "faltaban" }
  },
  "quedar": {
    present: { singular: "queda", plural: "quedan" },
    preterite: { singular: "quedó", plural: "quedaron" },
    imperfect: { singular: "quedaba", plural: "quedaban" }
  }
};

export const INDIRECT_OBJECT_PRONOUNS = [
  { pronoun: "(a mí)", iop: "me", translation: "to me / I like" },
  { pronoun: "(a ti)", iop: "te", translation: "to you (inf) / you like" },
  { pronoun: "(a él / ella / usted)", iop: "le", translation: "to him/her/you (formal)" },
  { pronoun: "(a nosotros / nosotras)", iop: "nos", translation: "to us / we like" },
  { pronoun: "(a vosotros / vosotras)", iop: "os", translation: "to you all (Spain)" },
  { pronoun: "(a ellos / ellas / ustedes)", iop: "les", translation: "to them/you all" }
];

export function isGustarVerb(itemOrStr) {
  if (!itemOrStr) return false;
  if (typeof itemOrStr === "object") {
    if (itemOrStr.subcategory === "Verbs Structured Like Gustar") return true;
    const base = parseVerb(itemOrStr.spanish).base;
    return GUSTAR_VERBS.includes(base);
  }
  const base = parseVerb(itemOrStr).base;
  return GUSTAR_VERBS.includes(base);
}

// -------------------------------------------------------------
// RECIPROCAL VERBS (Acciones Mutuas: "Each Other")
// In Spanish, reciprocal verbs describe mutual actions between two or more
// people. They ONLY exist in plural forms (nosotros, vosotros, ellos/ellas/ustedes).
// Singular forms (e.g., "yo me beso") are unnatural and require a Direct Object.
// -------------------------------------------------------------
export const RECIPROCAL_VERBS = [
  "abrazarse",
  "ayudarse",
  "besarse",
  "conocerse",
  "despedirse",
  "divorciarse",
  "mirarse",
  "pelearse",
  "reunirse",
  "turnarse",
  "saludarse",
  "escribirse",
  "hablarse"
];

export function isReciprocalVerb(itemOrStr) {
  if (!itemOrStr) return false;
  if (isSentenceItem(itemOrStr)) return false;

  if (typeof itemOrStr === "object") {
    // Exclude reflexive actions with specific object or prepositional phrase like "mirarse en el espejo"
    if (itemOrStr.spanish?.includes("en el espejo") || itemOrStr.english?.toLowerCase().includes("oneself")) {
      return false;
    }
    const sp = (itemOrStr.spanish || "").trim().toLowerCase();
    const parsed = parseVerb(sp);
    if (parsed.isReflexive) {
      const baseWithSe = parsed.base + "se";
      return RECIPROCAL_VERBS.includes(sp) || RECIPROCAL_VERBS.includes(baseWithSe);
    }
    return RECIPROCAL_VERBS.includes(sp);
  }

  const str = String(itemOrStr).toLowerCase().trim();
  if (str.includes("en el espejo")) return false;
  const parsed = parseVerb(str);
  if (parsed.isReflexive) {
    const baseWithSe = parsed.base + "se";
    return RECIPROCAL_VERBS.includes(str) || RECIPROCAL_VERBS.includes(baseWithSe);
  }
  return RECIPROCAL_VERBS.includes(str);
}

/**
 * Checks if a vocabulary item represents a verb (101 verbs, reflexives, preterites, reciprocals)
 */
export function isVerbItem(item) {
  if (!item) return false;
  if (item.isSentence || isSentenceItem(item)) return false;

  const sp = (typeof item === "string" ? item : item.spanish || "").trim().toLowerCase();
  if (!sp) return false;

  // Sentences or non-verbs with punctuation (excluding slash preterite drill strings like "lavé / lavaste / lavó")
  if (/[.,?¿!¡]/.test(sp)) {
    if (!sp.includes("/") || sp.split("/").length < 2) return false;
  }

  // Reject noun phrases or sentences starting with determiners or subject pronouns
  if (
    sp.startsWith("el ") ||
    sp.startsWith("la ") ||
    sp.startsWith("los ") ||
    sp.startsWith("las ") ||
    sp.startsWith("un ") ||
    sp.startsWith("una ") ||
    sp.startsWith("unos ") ||
    sp.startsWith("unas ") ||
    sp.startsWith("yo ") ||
    sp.startsWith("tú ") ||
    sp.startsWith("él ") ||
    sp.startsWith("ella ") ||
    sp.startsWith("usted ") ||
    sp.startsWith("nosotros ") ||
    sp.startsWith("nosotras ") ||
    sp.startsWith("vosotros ") ||
    sp.startsWith("vosotras ") ||
    sp.startsWith("ellos ") ||
    sp.startsWith("ellas ") ||
    sp.startsWith("ustedes ") ||
    sp.startsWith("a ellos ") ||
    sp.startsWith("a ellas ") ||
    sp.startsWith("mis ") ||
    sp.startsWith("sus ") ||
    sp.startsWith("nuestros ") ||
    sp.startsWith("es muy ") ||
    sp.startsWith("antes de ") ||
    sp.startsWith("después de ")
  ) {
    return false;
  }

  const parsed = parseVerb(sp);
  const baseNorm = parsed.base.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const baseEndsInVerb = baseNorm.endsWith("ar") || baseNorm.endsWith("er") || baseNorm.endsWith("ir");
  const isKnownVerb = baseEndsInVerb || !!PRESENT_IRREGULARS[parsed.base] || GUSTAR_VERBS.includes(parsed.base);

  if (!isKnownVerb) return false;

  return true;
}

/**
 * Determines whether a question or item targets Pretérito (Past Tense).
 */
export function isPreteriteTense(questionOrItem) {
  if (!questionOrItem) return false;
  if (questionOrItem.tense === "preterite" || questionOrItem.tense === "past") return true;
  if (typeof questionOrItem.tenseLabel === "string" && questionOrItem.tenseLabel.includes("Pretérito")) return true;
  if (questionOrItem.item) {
    if (questionOrItem.item.subcategory?.includes("Pretérito")) return true;
    if (questionOrItem.item.english?.toLowerCase().includes("preterite") || questionOrItem.item.english?.toLowerCase().includes("(past)")) return true;
  }
  return false;
}

/**
 * Determines whether a question or item targets Imperfecto (Past Tense).
 */
export function isImperfectTense(questionOrItem) {
  if (!questionOrItem) return false;
  if (questionOrItem.tense === "imperfect") return true;
  if (typeof questionOrItem.tenseLabel === "string" && questionOrItem.tenseLabel.includes("Imperfecto")) return true;
  if (questionOrItem.item) {
    if (questionOrItem.item.subcategory?.includes("Imperfecto")) return true;
    if (questionOrItem.item.english?.toLowerCase().includes("imperfect")) return true;
  }
  return false;
}

/**
 * Conjugates any Spanish 101 or 102 verb in Present, Preterite, or Imperfect (Past Tense).
 * Automatically prepending reflexive pronouns (me, te, se, nos, os, se) for reflexive verbs.
 * For gustar and gustar-like verbs, returns indirect object pronoun + gusta / gustan (or gustó/gustaron, gustaba/gustaban).
 */
export function conjugate(rawVerb, pronounIdx, tense = "present") {
  const { base, isReflexive, suffix } = parseVerb(rawVerb);

  // Special handling for Gustar and verbs structured like it:
  // Gustar does NOT conjugate by person. It only uses 3rd-person singular/plural with IOPs!
  if (isGustarVerb(rawVerb)) {
    const forms = GUSTAR_FORMS[base] || GUSTAR_FORMS["gustar"];
    let tenseForms = forms.present;
    if (tense === "imperfect") {
      tenseForms = forms.imperfect || forms.present;
    } else if (tense === "preterite" || tense === "past") {
      tenseForms = forms.preterite;
    }
    const iop = INDIRECT_OBJECT_PRONOUNS[pronounIdx]?.iop || "le";
    return `${iop} ${tenseForms.singular} (sing.) / ${iop} ${tenseForms.plural} (pl.)`;
  }

  let conjugatedBase = "";
  const deaccentBase = base.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

  if (tense === "imperfect") {
    const impForms = IMPERFECT_IRREGULARS[base] || IMPERFECT_IRREGULARS[deaccentBase];
    if (impForms) {
      conjugatedBase = impForms[pronounIdx];
    } else {
      const stem = base.slice(0, -2);
      const normEnding = deaccentBase.slice(-2);
      if (normEnding === "ar") {
        conjugatedBase = stem + IMP_AR_ENDINGS[pronounIdx];
      } else if (normEnding === "er" || normEnding === "ir") {
        conjugatedBase = stem + IMP_ER_IR_ENDINGS[pronounIdx];
      } else {
        conjugatedBase = base;
      }
    }
  } else if (tense === "preterite" || tense === "past") {
    const pretForms = PRETERITE_IRREGULARS[base] || PRETERITE_IRREGULARS[deaccentBase];
    if (pretForms) {
      conjugatedBase = pretForms[pronounIdx];
    } else {
      const stem = base.slice(0, -2);
      const normEnding = deaccentBase.slice(-2);
      if (normEnding === "ar") {
        if (pronounIdx === 0) {
          if (deaccentBase.endsWith("car")) {
            conjugatedBase = base.slice(0, -3) + "qué";
          } else if (deaccentBase.endsWith("gar")) {
            conjugatedBase = base.slice(0, -3) + "gué";
          } else if (deaccentBase.endsWith("zar")) {
            conjugatedBase = base.slice(0, -3) + "cé";
          } else {
            conjugatedBase = stem + PRET_AR_ENDINGS[pronounIdx];
          }
        } else {
          conjugatedBase = stem + PRET_AR_ENDINGS[pronounIdx];
        }
      } else if (normEnding === "er" || normEnding === "ir") {
        conjugatedBase = stem + PRET_ER_IR_ENDINGS[pronounIdx];
      } else {
        conjugatedBase = base;
      }
    }
  } else {
    // Present tense
    const presForms = PRESENT_IRREGULARS[base] || PRESENT_IRREGULARS[deaccentBase];
    if (presForms) {
      conjugatedBase = presForms[pronounIdx];
    } else {
      const stem = base.slice(0, -2);
      const normEnding = deaccentBase.slice(-2);
      if (normEnding === "ar") {
        conjugatedBase = stem + PRES_AR_ENDINGS[pronounIdx];
      } else if (normEnding === "er") {
        conjugatedBase = stem + PRES_ER_ENDINGS[pronounIdx];
      } else if (normEnding === "ir") {
        conjugatedBase = stem + PRES_IR_ENDINGS[pronounIdx];
      } else {
        conjugatedBase = base;
      }
    }
  }

  if (isReflexive) {
    const refPronoun = REFLEXIVE_PRONOUNS[pronounIdx] || "se";
    return `${refPronoun} ${conjugatedBase}${suffix}`;
  }

  return `${conjugatedBase}${suffix}`;
}

const GUSTAR_PRACTICE_TEMPLATES = [
  // Present - Singular
  {
    sentence: "A mí me [_____] la música clásica.",
    isPlural: false,
    meaning: "I like classical music (singular noun)",
    tense: "present"
  },
  {
    sentence: "A Juan le [_____] comer tacos en el restaurante.",
    isPlural: false,
    meaning: "Juan likes eating tacos (verb infinitive)",
    tense: "present"
  },
  {
    sentence: "A nosotros nos [_____] el café por la mañana.",
    isPlural: false,
    meaning: "We like coffee in the morning (singular noun)",
    tense: "present"
  },
  // Present - Plural
  {
    sentence: "A mis amigos les [_____] las películas de acción.",
    isPlural: true,
    meaning: "My friends like action movies (plural noun)",
    tense: "present"
  },
  {
    sentence: "¿A ti te [_____] las manzanas rojas?",
    isPlural: true,
    meaning: "Do you like red apples? (plural noun)",
    tense: "present"
  },
  {
    sentence: "A Elena y a Mateo les [_____] los libros de historia.",
    isPlural: true,
    meaning: "Elena and Mateo like history books (plural noun)",
    tense: "present"
  },
  // Preterite - Singular
  {
    sentence: "Ayer me [_____] mucho la fiesta de cumpleaños.",
    isPlural: false,
    meaning: "Yesterday I liked the birthday party a lot (singular past)",
    tense: "preterite"
  },
  {
    sentence: "¿A ti te [_____] el concierto del sábado pasado?",
    isPlural: false,
    meaning: "Did you like last Saturday's concert? (singular past)",
    tense: "preterite"
  },
  // Preterite - Plural
  {
    sentence: "A nosotros nos [_____] mucho las vacaciones en México.",
    isPlural: true,
    meaning: "We liked the vacation days in Mexico a lot (plural past)",
    tense: "preterite"
  },
  {
    sentence: "A ellos les [_____] las nuevas canciones del disco.",
    isPlural: true,
    meaning: "They liked the new songs on the album (plural past)",
    tense: "preterite"
  },
  // Imperfect - Singular
  {
    sentence: "De niño me [_____] mucho la música de los años ochenta.",
    isPlural: false,
    meaning: "As a child I used to like 80s music a lot (singular imperfect)",
    tense: "imperfect"
  },
  {
    sentence: "Cuando éramos pequeños, a mi hermano le [_____] comer helado.",
    isPlural: false,
    meaning: "When we were little, my brother liked eating ice cream (infinitive imperfect)",
    tense: "imperfect"
  },
  // Imperfect - Plural
  {
    sentence: "A mis primos les [_____] las películas de dibujos animados.",
    isPlural: true,
    meaning: "My cousins used to like animated cartoons (plural imperfect)",
    tense: "imperfect"
  },
  {
    sentence: "A nosotros nos [_____] los videojuegos en el Atari.",
    isPlural: true,
    meaning: "We used to love video games on the Atari (plural imperfect)",
    tense: "imperfect"
  }
];

// -------------------------------------------------------------
// VERB CATEGORY CLASSIFIERS & DEDICATED PRACTICE DECKS
// -------------------------------------------------------------
export function isPreteriteSpellingChanger(itemOrStr) {
  if (!itemOrStr) return false;
  const raw = typeof itemOrStr === "object" ? (itemOrStr.spanish || "") : String(itemOrStr);
  const { base } = parseVerb(raw);
  const norm = base.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  return norm.endsWith("car") || norm.endsWith("gar") || norm.endsWith("zar");
}

export function isPreteriteStemChanger(itemOrStr) {
  if (!itemOrStr) return false;
  const raw = typeof itemOrStr === "object" ? (itemOrStr.spanish || "") : String(itemOrStr);
  const { base } = parseVerb(raw);
  const norm = base.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const list = [
    "pedir", "servir", "dormir", "morir", "preferir", "repetir", "seguir",
    "conseguir", "sentir", "vestir", "desvestir", "medir", "despedir",
    "mentir", "divertir", "sugerir", "sonreir", "sonreír", "reir", "reír"
  ];
  return list.includes(norm) || list.includes(base);
}

export function isPreteriteDoubleVowel(itemOrStr) {
  if (!itemOrStr) return false;
  const raw = typeof itemOrStr === "object" ? (itemOrStr.spanish || "") : String(itemOrStr);
  const { base } = parseVerb(raw);
  const norm = base.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const list = [
    "leer", "creer", "oir", "oír", "caer", "poseer", "proveer",
    "destruir", "construir", "incluir", "contribuir", "huir", "concluir"
  ];
  return list.includes(norm) || list.includes(base);
}

export function isReflexiveVerb(itemOrStr) {
  if (!itemOrStr) return false;
  const raw = typeof itemOrStr === "object" ? (itemOrStr.spanish || "") : String(itemOrStr);
  return parseVerb(raw).isReflexive;
}

export const PRETERITE_SPELL_CHANGERS_CAR_GAR_ZAR = [
  { spanish: "buscar", english: "to look for / to search", note: "c -> qu in yo (yo busqué)" },
  { spanish: "pagar", english: "to pay", note: "g -> gu in yo (yo pagué)" },
  { spanish: "almorzar", english: "to eat lunch", note: "z -> c in yo (yo almorcé)" },
  { spanish: "tocar", english: "to touch / play instrument", note: "c -> qu in yo (yo toqué)" },
  { spanish: "sacar", english: "to take out / take photos", note: "c -> qu in yo (yo saqué)" },
  { spanish: "practicar", english: "to practice", note: "c -> qu in yo (yo practiqué)" },
  { spanish: "explicar", english: "to explain", note: "c -> qu in yo (yo expliqué)" },
  { spanish: "pescar", english: "to fish", note: "c -> qu in yo (yo pesqué)" },
  { spanish: "secar", english: "to dry", note: "c -> qu in yo (yo sequé)" },
  { spanish: "llegar", english: "to arrive", note: "g -> gu in yo (yo llegué)" },
  { spanish: "jugar", english: "to play (sports/games)", note: "g -> gu in yo (yo jugué)" },
  { spanish: "regar", english: "to water plants", note: "g -> gu in yo (yo regué)" },
  { spanish: "apagar", english: "to turn off / extinguish", note: "g -> gu in yo (yo apagué)" },
  { spanish: "entregar", english: "to deliver / turn in", note: "g -> gu in yo (yo entregué)" },
  { spanish: "empezar", english: "to begin / start", note: "z -> c in yo (yo empecé)" },
  { spanish: "comenzar", english: "to start / commence", note: "z -> c in yo (yo comencé)" },
  { spanish: "cruzar", english: "to cross", note: "z -> c in yo (yo crucé)" },
  { spanish: "abrazar", english: "to hug / embrace", note: "z -> c in yo (yo abracé)" },
  { spanish: "organizar", english: "to organize", note: "z -> c in yo (yo organicé)" },
  { spanish: "alcanzar", english: "to reach / attain", note: "z -> c in yo (yo alcancé)" }
];

export const PRETERITE_STEM_CHANGERS_LIST = [
  { spanish: "sonreír", english: "to smile", note: "e -> i in 3rd person (él sonrió, ellos sonrieron)" },
  { spanish: "reír", english: "to laugh", note: "e -> i in 3rd person (él rió, ellos rieron)" },
  { spanish: "pedir", english: "to ask for / order", note: "e -> i in 3rd person (él pidió, ellos pidieron)" },
  { spanish: "servir", english: "to serve", note: "e -> i in 3rd person (él sirvió, ellos sirvieron)" },
  { spanish: "dormir", english: "to sleep", note: "o -> u in 3rd person (él durmió, ellos durmieron)" },
  { spanish: "morir", english: "to die", note: "o -> u in 3rd person (él murió, ellos murieron)" },
  { spanish: "preferir", english: "to prefer", note: "e -> i in 3rd person (él prefirió, ellos prefirieron)" },
  { spanish: "repetir", english: "to repeat", note: "e -> i in 3rd person (él repitió, ellos repitieron)" },
  { spanish: "seguir", english: "to follow / continue", note: "e -> i in 3rd person (él siguió, ellos siguieron)" },
  { spanish: "conseguir", english: "to get / obtain", note: "e -> i in 3rd person (él consiguió, ellos consiguieron)" },
  { spanish: "sentir", english: "to feel / regret", note: "e -> i in 3rd person (él sintió, ellos sintieron)" },
  { spanish: "vestir", english: "to dress", note: "e -> i in 3rd person (él vistió, ellos vistieron)" },
  { spanish: "desvestir", english: "to undress", note: "e -> i in 3rd person (él desvistió, ellos desvistieron)" },
  { spanish: "medir", english: "to measure", note: "e -> i in 3rd person (él midió, ellos midieron)" },
  { spanish: "despedir", english: "to say goodbye to / fire", note: "e -> i in 3rd person (él despidió, ellos despidieron)" },
  { spanish: "mentir", english: "to lie", note: "e -> i in 3rd person (él mintió, ellos mintieron)" },
  { spanish: "sugerir", english: "to suggest", note: "e -> i in 3rd person (él sugirió, ellos sugirieron)" }
];

export const PRETERITE_DOUBLE_VOWEL_LIST = [
  { spanish: "leer", english: "to read", note: "double vowel root (leí, leíste, leyó, leímos, leyeron)" },
  { spanish: "creer", english: "to believe / think", note: "double vowel root (creí, creíste, creyó, creyeron)" },
  { spanish: "oír", english: "to hear", note: "double vowel root (oí, oíste, oyó, oímos, oyeron)" },
  { spanish: "caer", english: "to fall", note: "double vowel root (caí, caíste, cayó, caímos, cayeron)" },
  { spanish: "caerse", english: "to fall down (reflexive)", note: "reflexive + double vowel (me caí, se cayó, se cayeron)" },
  { spanish: "poseer", english: "to possess / own", note: "double vowel root (poseí, poseyó, poseyeron)" },
  { spanish: "proveer", english: "to provide", note: "double vowel root (proveí, proveyó, proveyeron)" },
  { spanish: "destruir", english: "to destroy", note: "-uir verb: i -> y (destruí, destruyó, destruyeron)" },
  { spanish: "construir", english: "to build / construct", note: "-uir verb: i -> y (construí, construyó, construyeron)" },
  { spanish: "incluir", english: "to include", note: "-uir verb: i -> y (incluí, incluyó, incluyeron)" },
  { spanish: "contribuir", english: "to contribute", note: "-uir verb: i -> y (contribuí, contribuyó, contribuyeron)" },
  { spanish: "huir", english: "to flee / run away", note: "-uir verb: i -> y (huí, huyó, huyeron)" },
  { spanish: "concluir", english: "to conclude", note: "-uir verb: i -> y (concluí, concluyó, concluyeron)" }
];

export const REFLEXIVE_VERBS_PRACTICE_LIST = [
  { spanish: "levantarse", english: "to get up / stand up", note: "reflexive pronoun: me levanto, te levantas, se levanta..." },
  { spanish: "acostarse", english: "to go to bed", note: "stem-changing (o->ue): me acuesto, te acuestas; pret: me acosté" },
  { spanish: "despertarse", english: "to wake up", note: "stem-changing (e->ie): me despierto, te despiertas; pret: me desperté" },
  { spanish: "lavarse", english: "to wash oneself", note: "reflexive: me lavo, te lavas, se lava; pret: me lavé" },
  { spanish: "ducharse", english: "to take a shower", note: "daily routine: me ducho, te duchas, se ducha; pret: me duché" },
  { spanish: "bañarse", english: "to take a bath", note: "daily routine: me baño, te bañas, se baña; pret: me bañé" },
  { spanish: "cepillarse", english: "to brush oneself (teeth/hair)", note: "daily routine: me cepillo, te cepillas, se cepilla" },
  { spanish: "peinarse", english: "to comb one's hair", note: "daily routine: me peino, te peinas, se peina" },
  { spanish: "vestirse", english: "to get dressed", note: "e->i stem changer: me visto, te vistes; pret: se vistió" },
  { spanish: "desvestirse", english: "to get undressed", note: "e->i stem changer: me desvisto; pret: se desvistió" },
  { spanish: "ponerse", english: "to put on (clothes) / become", note: "yo me pongo; pret: me puse, se puso contento" },
  { spanish: "secarse", english: "to dry oneself", note: "yo form preterite spelling change: me sequé" },
  { spanish: "afeitarse", english: "to shave oneself", note: "daily routine: me afeito, te afeitas, se afeita" },
  { spanish: "maquillarse", english: "to put on makeup", note: "daily routine: me maquillo, te maquillas" },
  { spanish: "sentarse", english: "to sit down", note: "stem-changing (e->ie): me siento, te sientas; pret: me senté" },
  { spanish: "sentirse", english: "to feel (emotion/health)", note: "e->ie pres / e->i pret: me siento bien; se sintió mal" },
  { spanish: "dormirse", english: "to fall asleep", note: "o->ue pres / o->u pret: me duermo; él se durmió" },
  { spanish: "despedirse", english: "to say goodbye", note: "e->i stem changer: me despido; pret: se despidió" },
  { spanish: "divertirse", english: "to have fun / enjoy oneself", note: "e->ie pres / e->i pret: me divierto; se divirtió" },
  { spanish: "acordarse", english: "to remember", note: "stem-changing (o->ue): me acuerdo de..." },
  { spanish: "llamarse", english: "to be called / named", note: "me llamo, te llamas, se llama..." },
  { spanish: "caerse", english: "to fall down", note: "double vowel reflexive: me caigo; pret: se cayó" },
  { spanish: "reírse", english: "to laugh to oneself", note: "stem-changing reflexive: me río; pret: se rió" },
  { spanish: "sonreírse", english: "to smile to oneself", note: "stem-changing reflexive: me sonrío; pret: se sonrió" }
];

export const PRETERITE_RADICAL_IRREGULARS_LIST = [
  { spanish: "tener", english: "to have (preterite: had)", note: "U-stem: tuve, tuviste, tuvo, tuvimos, tuvieron" },
  { spanish: "estar", english: "to be (location/condition)", note: "U-stem: estuve, estuviste, estuvo, estuvimos, estuvieron" },
  { spanish: "andar", english: "to walk / wander", note: "U-stem: anduve, anduviste, anduvo, anduvimos, anduvieron" },
  { spanish: "poder", english: "to manage / succeed (in past)", note: "U-stem: pude, pudiste, pudo, pudimos, pudieron" },
  { spanish: "poner", english: "to put / place", note: "U-stem: puse, pusiste, puso, pusimos, pusieron" },
  { spanish: "saber", english: "to find out (in past)", note: "U-stem: supe, supiste, supo, supimos, supieron" },
  { spanish: "hacer", english: "to do / to make", note: "I-stem: hice, hiciste, hizo (z!), hicimos, hicieron" },
  { spanish: "querer", english: "to try / refuse (in past)", note: "I-stem: quise, quisiste, quiso, quisimos, quisieron" },
  { spanish: "venir", english: "to come", note: "I-stem: vine, viniste, vino, vinimos, vinieron" },
  { spanish: "decir", english: "to say / to tell", note: "J-stem: dije, dijiste, dijo, dijimos, dijeron (-eron!)" },
  { spanish: "traer", english: "to bring", note: "J-stem: traje, trajiste, trajo, trajimos, trajeron (-eron!)" },
  { spanish: "conducir", english: "to drive", note: "J-stem: conduje, condujiste, condujo, condujimos, condujeron (-eron!)" },
  { spanish: "dar", english: "to give", note: "unaccented: di, diste, dio, dimos, disteis, dieron" },
  { spanish: "ver", english: "to see", note: "unaccented: vi, viste, vio, vimos, visteis, vieron" },
  { spanish: "ir", english: "to go (shared with ser)", note: "fui, fuiste, fue, fuimos, fuisteis, fueron" },
  { spanish: "ser", english: "to be (shared with ir)", note: "fui, fuiste, fue, fuimos, fuisteis, fueron" }
];

export function getVerbPracticeCards(subcategory) {
  if (!subcategory) return [];
  const s = subcategory.toLowerCase();
  let list = [];
  let defaultUnit = "Unit 3: Nosotros preferimos ir de compras";

  if (s.includes("ortográfico") || s.includes("-car, -gar, -zar") || s.includes("spelling")) {
    list = PRETERITE_SPELL_CHANGERS_CAR_GAR_ZAR;
    defaultUnit = "Unit 3: Nosotros preferimos ir de compras";
  } else if (s.includes("cambio de raíz") || s.includes("e->i, o->u") || s.includes("stem")) {
    list = PRETERITE_STEM_CHANGERS_LIST;
    defaultUnit = "Unit 3: Nosotros preferimos ir de compras";
  } else if (s.includes("doble vocal") || s.includes("i -> y") || s.includes("double vowel")) {
    list = PRETERITE_DOUBLE_VOWEL_LIST;
    defaultUnit = "Unit 4: ¿Adónde fuiste de vacaciones?";
  } else if (s.includes("reflexivo") || s.includes("rutina") || s.includes("reflexive")) {
    list = REFLEXIVE_VERBS_PRACTICE_LIST;
    defaultUnit = "Unit 2: ¿Qué haces todos los días?";
  } else if (s.includes("raíces irregulares") || s.includes("u, i, j") || s.includes("radical")) {
    list = PRETERITE_RADICAL_IRREGULARS_LIST;
    defaultUnit = "Unit 4: ¿Adónde fuiste de vacaciones?";
  } else if (s.includes("todos") || s.includes("all verbs")) {
    list = [
      ...PRETERITE_SPELL_CHANGERS_CAR_GAR_ZAR,
      ...PRETERITE_STEM_CHANGERS_LIST,
      ...PRETERITE_DOUBLE_VOWEL_LIST,
      ...REFLEXIVE_VERBS_PRACTICE_LIST,
      ...PRETERITE_RADICAL_IRREGULARS_LIST
    ];
    defaultUnit = "Unit 3: Nosotros preferimos ir de compras";
  } else {
    return [];
  }

  // De-duplicate by spanish infinitive
  const seen = new Set();
  const result = [];
  for (const item of list) {
    if (!seen.has(item.spanish)) {
      seen.add(item.spanish);
      result.push({
        spanish: item.spanish,
        english: item.note ? `${item.english} (${item.note})` : item.english,
        category: "Verbs",
        subcategory: subcategory,
        unit: defaultUnit,
        isVerbPracticeDeck: true
      });
    }
  }
  return result;
}

export const TWIN_VERBS_LIST = [
  { spanish: "ser", english: "to be (preterite: was/were)", note: "fui, fuiste, fue, fuimos, fuisteis, fueron" },
  { spanish: "ir", english: "to go (preterite: went)", note: "fui, fuiste, fue, fuimos, fuisteis, fueron" },
  { spanish: "dar", english: "to give (preterite: gave)", note: "di, diste, dio, dimos, disteis, dieron" },
  { spanish: "ver", english: "to see (preterite: saw)", note: "vi, viste, vio, vimos, visteis, vieron" }
];

export const VERB_LAB_GROUPS = [
  // --- Present Tense (101) ---
  {
    id: "present_regular",
    labelEn: "Regular -ar, -er, -ir",
    labelEs: "Regulares -ar, -er, -ir",
    icon: "🟢",
    tense: "present",
    group: "present"
  },
  {
    id: "present_stem_ie",
    labelEn: "Stem-Changing (e ➔ ie)",
    labelEs: "Cambio de Raíz (e ➔ ie)",
    icon: "👢",
    tense: "present",
    group: "present"
  },
  {
    id: "present_stem_ue",
    labelEn: "Stem-Changing (o ➔ ue)",
    labelEs: "Cambio de Raíz (o ➔ ue)",
    icon: "👢",
    tense: "present",
    group: "present"
  },
  {
    id: "present_stem_i",
    labelEn: "Stem-Changing (e ➔ i)",
    labelEs: "Cambio de Raíz (e ➔ i)",
    icon: "👢",
    tense: "present",
    group: "present"
  },
  {
    id: "present_yo_go",
    labelEn: "\"Yo-Go\" & Irregular Yo",
    labelEs: "Verbos en \"-go\" y Yo Irregular",
    icon: "⚡",
    tense: "present",
    group: "present"
  },
  {
    id: "present_core_irreg",
    labelEn: "Core Irregulars (ser, estar, ir, dar, saber...)",
    labelEs: "Irregulares Puros (ser, estar, ir, dar...)",
    icon: "⭐",
    tense: "present",
    group: "present"
  },
  {
    id: "present_gustar",
    labelEn: "Verbs Structured Like Gustar",
    labelEs: "Verbos Tipo Gustar",
    icon: "❤️",
    tense: "present",
    group: "present"
  },

  // --- Reflexive Verbs ---
  {
    id: "reflexive_verbs",
    labelEn: "Reflexive & Daily Routine",
    labelEs: "Verbos Reflexivos y Rutina Diaria",
    icon: "🪞",
    tense: "both",
    group: "reflexive"
  },

  // --- Preterite / Past Tense ---
  {
    id: "pret_regular",
    labelEn: "Regular Preterite (-ar, -er, -ir)",
    labelEs: "Pretérito Regular (-ar, -er, -ir)",
    icon: "🟢",
    tense: "preterite",
    group: "preterite"
  },
  {
    id: "pret_car_gar_zar",
    labelEn: "Spell Change (-car, -gar, -zar)",
    labelEs: "Cambios Ortográficos (-car, -gar, -zar)",
    icon: "✏️",
    tense: "preterite",
    group: "preterite"
  },
  {
    id: "pret_sandal",
    labelEn: "Sandal Verbs (3rd-Person e➔i, o➔u)",
    labelEs: "Verbos Sandalia (3ª Persona)",
    icon: "👡",
    tense: "preterite",
    group: "preterite"
  },
  {
    id: "pret_double_vowel",
    labelEn: "Double Vowel (i ➔ y: leer, creer...)",
    labelEs: "Doble Vocal (i ➔ y: leer, creer...)",
    icon: "🌊",
    tense: "preterite",
    group: "preterite"
  },
  {
    id: "pret_radical_uij",
    labelEn: "Radical Stems: U, I, J (tuve, hice, dije...)",
    labelEs: "Raíces Irregulares: U, I, J",
    icon: "📦",
    tense: "preterite",
    group: "preterite"
  },
  {
    id: "pret_twins",
    labelEn: "Twin & Irregular Verbs (ser/ir, dar, ver)",
    labelEs: "Verbos Gemelos (ser/ir, dar, ver)",
    icon: "⭐",
    tense: "preterite",
    group: "preterite"
  },

  // --- Imperfect / Past Tense (Unidad 5) ---
  {
    id: "imp_regular",
    labelEn: "Regular Imperfect (-aba, -ía)",
    labelEs: "Imperfecto Regular (-aba, -ía)",
    icon: "📜",
    tense: "imperfect",
    group: "imperfect"
  },
  {
    id: "imp_irregulars",
    labelEn: "The 3 Irregulars (ser, ir, ver) & haber",
    labelEs: "Los 3 Irregulares (ser, ir, ver) y haber",
    icon: "👑",
    tense: "imperfect",
    group: "imperfect"
  }
];

export function getVerbsForGroups(groupIds = [], customVocab = []) {
  if (!Array.isArray(groupIds) || groupIds.length === 0) return [];

  const rawList = [];
  const selectedSet = new Set(groupIds);
  const vocab = Array.isArray(customVocab) ? customVocab : [];

  if (selectedSet.has("present_regular")) {
    const items = vocab
      .filter(item => ["Regular -ar Verbs", "Regular -er Verbs", "Regular -ir Verbs"].includes(item.subcategory))
      .map(item => ({ ...item, defaultTense: "present", verbGroup: "present_regular" }));
    rawList.push(...items);
  }

  if (selectedSet.has("present_stem_ie")) {
    const items = vocab
      .filter(item => item.subcategory === "Stem-Changing Verbs (e -> ie)")
      .map(item => ({ ...item, defaultTense: "present", verbGroup: "present_stem_ie" }));
    rawList.push(...items);
  }

  if (selectedSet.has("present_stem_ue")) {
    const items = vocab
      .filter(item => item.subcategory === "Stem-Changing Verbs (o -> ue)")
      .map(item => ({ ...item, defaultTense: "present", verbGroup: "present_stem_ue" }));
    rawList.push(...items);
  }

  if (selectedSet.has("present_stem_i")) {
    const items = vocab
      .filter(item => item.subcategory === "Stem-Changing Verbs (e -> i)")
      .map(item => ({ ...item, defaultTense: "present", verbGroup: "present_stem_i" }));
    rawList.push(...items);
  }

  if (selectedSet.has("present_yo_go")) {
    const items = vocab
      .filter(item => item.subcategory === "Irregular Yo Form Verbs")
      .map(item => ({ ...item, defaultTense: "present", verbGroup: "present_yo_go" }));
    rawList.push(...items);
  }

  if (selectedSet.has("present_core_irreg")) {
    const items = vocab
      .filter(item => ["Core Irregular Verbs", "Verbs for Knowing"].includes(item.subcategory))
      .map(item => ({ ...item, defaultTense: "present", verbGroup: "present_core_irreg" }));
    rawList.push(...items);
  }

  if (selectedSet.has("present_gustar")) {
    const items = vocab
      .filter(item => item.subcategory === "Verbs Structured Like Gustar")
      .map(item => ({ ...item, defaultTense: "present", verbGroup: "present_gustar" }));
    rawList.push(...items);
  }

  if (selectedSet.has("reflexive_verbs")) {
    const items = REFLEXIVE_VERBS_PRACTICE_LIST.map(item => ({
      spanish: item.spanish,
      english: item.english,
      category: "Verbs",
      subcategory: "Verbos Reflexivos y Rutina Diaria (Reflexive Verbs)",
      unit: "Unit 2: ¿Qué haces todos los días?",
      defaultTense: "both",
      verbGroup: "reflexive_verbs"
    }));
    rawList.push(...items);
  }

  if (selectedSet.has("pret_regular")) {
    const items = vocab
      .filter(item => ["Regular -ar Verbs", "Regular -er Verbs", "Regular -ir Verbs"].includes(item.subcategory))
      .map(item => ({
        ...item,
        defaultTense: "preterite",
        verbGroup: "pret_regular",
        english: item.english ? `${item.english} (preterite / past)` : item.english
      }));
    rawList.push(...items);
  }

  if (selectedSet.has("pret_car_gar_zar")) {
    const items = PRETERITE_SPELL_CHANGERS_CAR_GAR_ZAR.map(item => ({
      spanish: item.spanish,
      english: item.note ? `${item.english} (${item.note})` : item.english,
      category: "Verbs",
      subcategory: "Verbos en Pretérito: Cambios Ortográficos (-car, -gar, -zar)",
      unit: "Unit 3: Nosotros preferimos ir de compras",
      defaultTense: "preterite",
      verbGroup: "pret_car_gar_zar"
    }));
    rawList.push(...items);
  }

  if (selectedSet.has("pret_sandal")) {
    const items = PRETERITE_STEM_CHANGERS_LIST.map(item => ({
      spanish: item.spanish,
      english: item.note ? `${item.english} (${item.note})` : item.english,
      category: "Verbs",
      subcategory: "Verbos en Pretérito: Cambio de Raíz (e->i, o->u)",
      unit: "Unit 3: Nosotros preferimos ir de compras",
      defaultTense: "preterite",
      verbGroup: "pret_sandal"
    }));
    rawList.push(...items);
  }

  if (selectedSet.has("pret_double_vowel")) {
    const items = PRETERITE_DOUBLE_VOWEL_LIST.map(item => ({
      spanish: item.spanish,
      english: item.note ? `${item.english} (${item.note})` : item.english,
      category: "Verbs",
      subcategory: "Verbos en Pretérito: Doble Vocal (i -> y)",
      unit: "Unit 4: ¿Adónde fuiste de vacaciones?",
      defaultTense: "preterite",
      verbGroup: "pret_double_vowel"
    }));
    rawList.push(...items);
  }

  if (selectedSet.has("pret_radical_uij")) {
    const items = PRETERITE_RADICAL_IRREGULARS_LIST.map(item => ({
      spanish: item.spanish,
      english: item.note ? `${item.english} (${item.note})` : item.english,
      category: "Verbs",
      subcategory: "Verbos en Pretérito: Raíces Irregulares (U, I, J)",
      unit: "Unit 4: ¿Adónde fuiste de vacaciones?",
      defaultTense: "preterite",
      verbGroup: "pret_radical_uij"
    }));
    rawList.push(...items);
  }

  if (selectedSet.has("pret_twins")) {
    const items = TWIN_VERBS_LIST.map(item => ({
      spanish: item.spanish,
      english: item.note ? `${item.english} (${item.note})` : item.english,
      category: "Verbs",
      subcategory: "Twin Verbs (Irregular)",
      unit: "Unit 4: ¿Adónde fuiste de vacaciones?",
      defaultTense: "preterite",
      verbGroup: "pret_twins"
    }));
    rawList.push(...items);
  }

  if (selectedSet.has("imp_regular")) {
    const regularModels = [
      { spanish: "hablar", english: "to speak / talk (imperfect: hablaba...)" },
      { spanish: "comer", english: "to eat (imperfect: comía...)" },
      { spanish: "vivir", english: "to live (imperfect: vivía...)" },
      { spanish: "estudiar", english: "to study (imperfect: estudiaba...)" },
      { spanish: "jugar", english: "to play (imperfect: jugaba...)" },
      { spanish: "chatear", english: "to chat online (imperfect: chateaba...)" },
      { spanish: "teclear", english: "to type (imperfect: tecleaba...)" },
      { spanish: "descargar", english: "to download (imperfect: descargaba...)" },
      { spanish: "mirar", english: "to watch (imperfect: miraba...)" },
      { spanish: "escuchar", english: "to listen (imperfect: escuchaba...)" }
    ];
    const items = regularModels.map(item => ({
      spanish: item.spanish,
      english: item.english,
      category: "Unidad 5",
      subcategory: "El Tiempo Imperfecto",
      unit: "Unit 5: ¡Luces, cámara, acción!",
      defaultTense: "imperfect",
      verbGroup: "imp_regular"
    }));
    rawList.push(...items);
  }

  if (selectedSet.has("imp_irregulars")) {
    const irregModels = [
      { spanish: "ser", english: "to be (imperfect: era, eras, era, éramos, erais, eran)" },
      { spanish: "ir", english: "to go (imperfect: iba, ibas, iba, íbamos, ibais, iban)" },
      { spanish: "ver", english: "to see / watch (imperfect: veía, veías, veía, veíamos, veíais, veían)" },
      { spanish: "haber", english: "there was / there were (imperfect: había)" }
    ];
    const items = irregModels.map(item => ({
      spanish: item.spanish,
      english: item.english,
      category: "Unidad 5",
      subcategory: "El Tiempo Imperfecto",
      unit: "Unit 5: ¡Luces, cámara, acción!",
      defaultTense: "imperfect",
      verbGroup: "imp_irregulars"
    }));
    rawList.push(...items);
  }

  // De-duplicate by spanish infinitive + defaultTense so a verb selected in both present and preterite is distinct
  const seen = new Set();
  const result = [];
  for (const item of rawList) {
    const key = `${item.spanish.toLowerCase()}__${item.defaultTense || "any"}`;
    if (!seen.has(key)) {
      seen.add(key);
      result.push({
        ...item,
        category: "Verbs",
        isVerbPracticeDeck: true
      });
    }
  }

  return result;
}

const SUBJECT_PRONOUNS_CLEAN_REGEX = /^(yo|tú|él|ella|usted|nosotros|nosotras|vosotros|vosotras|ellos|ellas|ustedes)\s+/i;

export function cleanConjugationInput(userStr, correctStr) {
  if (!userStr || !correctStr) return false;
  const cleanUser = userStr.trim().replace(/[¿¡!?.“”"'()\-–—,;:]/g, "").replace(/\s+/g, " ");
  const cleanCorrect = correctStr.trim().replace(/[¿¡!?.“”"'()\-–—,;:]/g, "").replace(/\s+/g, " ");

  if (cleanUser.toLowerCase() === cleanCorrect.toLowerCase()) return true;

  // Try stripping subject pronoun prefix from user input
  const strippedUser = cleanUser.replace(SUBJECT_PRONOUNS_CLEAN_REGEX, "");
  if (strippedUser.toLowerCase() === cleanCorrect.toLowerCase()) return true;

  // Try stripping subject pronoun prefix from correct answer if present
  const strippedCorrect = cleanCorrect.replace(SUBJECT_PRONOUNS_CLEAN_REGEX, "");
  if (cleanUser.toLowerCase() === strippedCorrect.toLowerCase()) return true;
  if (strippedUser.toLowerCase() === strippedCorrect.toLowerCase()) return true;

  return false;
}

/**
 * Sanitizes an English gloss/meaning string for quiz presentation so that
 * parenthetical verb conjugations (e.g. "(yo hago)", "(yo salgo)"), irregular stems
 * (e.g. "(irregular preterite: conduj-)"), stem changes (e.g. "[u -> ue]", "(o -> ue)"),
 * or tense cues do not spoil the answer to the student during active quizzes.
 */
export function sanitizeMeaningForQuiz(text) {
  if (!text || typeof text !== "string") return text;
  return text
    // Remove parentheticals containing yo/tú/él conjugations, stems, or grammar notes
    .replace(/\s*\([^)]*(?:yo\s+[a-záéíóúñ]+|preterite|past\b|stem|irregular|e\s*->\s*[ie]|o\s*->\s*ue|u\s*->\s*ue|e\s*->\s*i|\b(?:hago|salgo|pongo|traigo|valgo|veo|oigo|conduzco|sé|conozco|estoy|soy|voy|digo|sigo|vengo|tengo|conduj-)\b)[^)]*\)/gi, "")
    // Remove square brackets containing stem changes or grammar notes
    .replace(/\s*\[[^\]]*(?:->|stem|irregular|yo)[^\]]*\]/gi, "")
    // Clean up multiple spaces or dangling slashes/hyphens
    .replace(/\s{2,}/g, " ")
    .replace(/\s*[/,-]\s*$/g, "")
    .trim();
}

/**
 * Generates an interactive conjugation question for a given verb item.
 * Automatically handles reflexive pronouns, preterite past tense, and Gustar-structure verbs.
 */
export function generateConjugationQuestion(verbItem, options = {}) {
  if (!verbItem || !verbItem.spanish || !isVerbItem(verbItem) || isSentenceItem(verbItem)) {
    return null;
  }

  const parsedVerb = parseVerb(verbItem.spanish);
  const baseNorm = parsedVerb.base.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const baseEndsInVerb = baseNorm.endsWith("ar") || baseNorm.endsWith("er") || baseNorm.endsWith("ir");
  if (!baseEndsInVerb && !PRESENT_IRREGULARS[parsedVerb.base] && !GUSTAR_VERBS.includes(parsedVerb.base)) {
    return null;
  }

  const isGustar = isGustarVerb(verbItem);

  // Determine target tense: check options first, then infer from subcategory
  let targetTense = options.tense || "present";
  if (!options.tense) {
    if (verbItem.subcategory?.includes("Imperfecto") || verbItem.english?.toLowerCase().includes("imperfect")) {
      targetTense = "imperfect";
    } else if (verbItem.subcategory?.includes("Pretérito") || verbItem.english?.toLowerCase().includes("preterite") || verbItem.english?.toLowerCase().includes("(past)")) {
      targetTense = "preterite";
    }
  }

  let tenseLabel = "Presente";
  if (targetTense === "imperfect") {
    tenseLabel = "Imperfecto (Past Tense)";
  } else if (targetTense === "preterite") {
    tenseLabel = "Pretérito (Past Tense)";
  }

  // SPECIAL: Verbs Structured Like Gustar
  // Gustar does NOT conjugate by pronoun (yo/tú/él). It tests singular vs plural with IOPs!
  if (isGustar) {
    const templates = GUSTAR_PRACTICE_TEMPLATES.filter(t => t.tense === targetTense);
    const pool = templates.length > 0 ? templates : GUSTAR_PRACTICE_TEMPLATES;
    const tpl = pool[Math.floor(Math.random() * pool.length)];
    
    let correct = "";
    let choices = [];
    if (tpl.tense === "imperfect") {
      correct = tpl.isPlural ? "gustaban" : "gustaba";
      choices = tpl.isPlural 
        ? ["gustaban", "gustaba", "gustaron", "gustan"] 
        : ["gustaba", "gustaban", "gustó", "gusta"];
    } else if (tpl.tense === "preterite") {
      correct = tpl.isPlural ? "gustaron" : "gustó";
      choices = tpl.isPlural 
        ? ["gustaron", "gustó", "gustan", "gustaronte"] 
        : ["gustó", "gustaron", "gusta", "gusté"];
    } else {
      correct = tpl.isPlural ? "gustan" : "gusta";
      choices = tpl.isPlural 
        ? ["gustan", "gusta", "gusto", "gustas"] 
        : ["gusta", "gustan", "gusto", "gustamos"];
    }

    // Shuffle choices
    choices = choices.sort(() => Math.random() - 0.5);

    return {
      verb: tpl.sentence,
      infinitive: "gustar",
      subjectPronoun: tpl.isPlural ? "plural" : "singular",
      subjectMeaning: tpl.isPlural ? "plural object" : "singular object",
      prompt: tpl.sentence,
      meaning: tpl.meaning,
      pronoun: tpl.isPlural ? "Objeto Plural (¿gusta, gustó o gustaban?)" : "Objeto Singular / Verbo",
      tense: tpl.tense,
      tenseLabel: tenseLabel,
      isReflexive: false,
      isReciprocal: false,
      isGustar: true,
      questionWord: tpl.sentence,
      correct: correct,
      choices: choices
    };
  }

  const isReciprocal = isReciprocalVerb(verbItem);
  const { base, isReflexive, suffix } = parseVerb(verbItem.spanish);

  // Filter pronouns based on vosotros preference and reciprocal constraints
  let allowedPronouns = options.excludeVosotros 
    ? PRONOUNS.filter(p => p.idx !== 4) 
    : PRONOUNS;

  if (isReciprocal) {
    // Reciprocal actions describe mutual interactions ("each other"),
    // which strictly requires two or more subjects (plural pronouns only: nosotros, vosotros, ellos).
    // Singular forms like "yo me beso" ("I kiss myself") are unnatural and avoided.
    allowedPronouns = allowedPronouns.filter(p => p.idx === 3 || p.idx === 4 || p.idx === 5);
  }

  const randPronoun = allowedPronouns[Math.floor(Math.random() * allowedPronouns.length)];
  const correctForm = conjugate(verbItem.spanish, randPronoun.idx, targetTense);

  // Concrete subject pronoun for clean "yo (tener)" prompt formatting
  const candidates = CONCRETE_PRONOUN_MAP[randPronoun.idx] || CONCRETE_PRONOUN_MAP[0];
  const chosenPronounObj = candidates[Math.floor(Math.random() * candidates.length)];
  const chosenSubject = chosenPronounObj.pronoun;

  let pronounLabel = chosenPronounObj.fullLabel;
  if (isReciprocal) {
    pronounLabel = `${chosenSubject} (${chosenPronounObj.meaning} — each other)`;
  }

  const prompt = `${chosenSubject} (${verbItem.spanish})`;

  // Generate plausible distractors
  const distractors = new Set();
  const alternateTense = targetTense === "imperfect" ? "preterite" : (targetTense === "preterite" ? "present" : "preterite");

  if (isReciprocal) {
    // Only plural distractors (nosotros, vosotros, ellos)
    const pluralIndices = options.excludeVosotros ? [3, 5] : [3, 4, 5];
    for (const pIdx of pluralIndices) {
      if (pIdx !== randPronoun.idx) {
        distractors.add(conjugate(verbItem.spanish, pIdx, targetTense));
      }
    }
    for (const pIdx of pluralIndices) {
      distractors.add(conjugate(verbItem.spanish, pIdx, alternateTense));
    }
    // Plural wrong reciprocal pronoun (e.g. "se besamos" or "nos besan")
    const wrongReflexive = randPronoun.idx === 3 ? "se" : "nos";
    distractors.add(`${wrongReflexive} ${conjugate(base, randPronoun.idx, targetTense)}${suffix}`);
    // Bare plural verb without reciprocal pronoun
    distractors.add(`${conjugate(base, randPronoun.idx, targetTense)}${suffix}`);
  } else {
    // Distractor source 1: Other pronoun forms of the same verb and tense
    for (let i = 0; i < 6; i++) {
      if (i !== randPronoun.idx && !(options.excludeVosotros && i === 4)) {
        distractors.add(conjugate(verbItem.spanish, i, targetTense));
      }
    }

    // Distractor source 2: Forms from the alternate tense (e.g. Present vs Preterite vs Imperfect confusion)
    for (let i = 0; i < 6; i++) {
      if (!(options.excludeVosotros && i === 4)) {
        distractors.add(conjugate(verbItem.spanish, i, alternateTense));
      }
    }

    // Distractor source 3: Wrong reflexive pronouns for reflexives
    if (isReflexive) {
      const wrongReflexive = REFLEXIVE_PRONOUNS[(randPronoun.idx + 2) % 6];
      distractors.add(`${wrongReflexive} ${conjugate(base, randPronoun.idx, targetTense)}${suffix}`);
      // Bare verb without reflexive pronoun (critical student distractor!)
      distractors.add(`${conjugate(base, randPronoun.idx, targetTense)}${suffix}`);
      // Another common wrong reflexive pronoun
      const wrongReflexive2 = randPronoun.idx === 0 ? "se" : (randPronoun.idx === 3 ? "te" : "me");
      distractors.add(`${wrongReflexive2} ${conjugate(base, randPronoun.idx, targetTense)}${suffix}`);
    }

    // Distractor source 4: Grammatical distractors for past tense special categories
    if (targetTense === "imperfect") {
      const normBase = base.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
      // Add preterite equivalent as distractor (pretérito vs imperfecto confusion)
      distractors.add(conjugate(verbItem.spanish, randPronoun.idx, "preterite"));
      // Add cross-ending distractor (-ar with -ía, or -er/-ir with -aba)
      if (normBase.endsWith("ar")) {
        distractors.add(base.slice(0, -2) + IMP_ER_IR_ENDINGS[randPronoun.idx] + suffix);
      } else if (normBase.endsWith("er") || normBase.endsWith("ir")) {
        distractors.add(base.slice(0, -2) + IMP_AR_ENDINGS[randPronoun.idx] + suffix);
      }
    } else if (targetTense === "preterite") {
      const normBase = base.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
      // Spell changers in yo form: unspelled regular form (e.g. buscé, pagé, almorzé)
      if (randPronoun.idx === 0) {
        if (normBase.endsWith("car") || normBase.endsWith("gar") || normBase.endsWith("zar")) {
          distractors.add(base.slice(0, -2) + "é" + suffix);
        }
      }
      // Preterite stem changers in 3rd person: un-stem-changed form (e.g. pedió, dormió, sonreió)
      if (randPronoun.idx === 2 || randPronoun.idx === 5) {
        if (isPreteriteStemChanger(base)) {
          const fakeEnding = randPronoun.idx === 2 ? "ió" : "ieron";
          distractors.add(base.slice(0, -2) + fakeEnding + suffix);
        }
      }
      // Preterite double vowel in 3rd person: un-y form (e.g. leió, creieron, caió)
      if (randPronoun.idx === 2 || randPronoun.idx === 5) {
        if (isPreteriteDoubleVowel(base)) {
          const fakeEnding = randPronoun.idx === 2 ? "ió" : "ieron";
          distractors.add(base.slice(0, -2) + fakeEnding + suffix);
        }
      }
    }
  }

  let distractorsArray = Array.from(distractors).filter(form => form && form !== correctForm);
  distractorsArray = distractorsArray.sort(() => Math.random() - 0.5).slice(0, 3);

  const choices = [correctForm, ...distractorsArray].sort(() => Math.random() - 0.5);

  return {
    verb: prompt,
    infinitive: verbItem.spanish,
    subjectPronoun: chosenSubject,
    subjectMeaning: chosenPronounObj.meaning,
    prompt: prompt,
    meaning: sanitizeMeaningForQuiz(verbItem.english),
    pronoun: pronounLabel,
    tense: targetTense,
    tenseLabel: tenseLabel,
    isReflexive,
    isReciprocal,
    isSpellChanger: isPreteriteSpellingChanger(verbItem) && targetTense === "preterite",
    isStemChangerPreterite: isPreteriteStemChanger(verbItem) && targetTense === "preterite",
    isDoubleVowel: isPreteriteDoubleVowel(verbItem) && targetTense === "preterite",
    isImperfect: targetTense === "imperfect",
    isGustar: false,
    questionWord: prompt,
    correct: correctForm,
    choices: choices
  };
}

const ENGLISH_PAST_MAP = {
  "lavar": "washed",
  "barrer": "swept",
  "sacudir": "dusted",
  "comprar": "bought",
  "pagar": "paid",
  "buscar": "searched for",
  "pedir": "ordered",
  "servir": "served",
  "dormir": "slept",
  "preferir": "preferred",
  "medir": "measured",
  "repetir": "repeated",
  "seguir": "followed",
  "hacer": "made / did",
  "tener": "had",
  "estar": (subjectEn) => (subjectEn === "I" || subjectEn === "he" || subjectEn === "she" ? "was" : "were"),
  "poder": "could / managed to",
  "poner": "put",
  "saber": "found out",
  "venir": "came",
  "decir": "said",
  "traer": "brought",
  "dar": "gave",
  "ver": "saw",
  "conducir": "drove",
  "ir": "went",
  "ser": (subjectEn) => (subjectEn === "I" || subjectEn === "he" || subjectEn === "she" ? "was" : "were")
};

const PRETERITE_CROSS_VERB_LOOKALIKES = {
  "lavar": ["limpiar", "comprar", "pagar"],
  "barrer": ["sacudir", "lavar", "correr"],
  "sacudir": ["barrer", "lavar", "subir"],
  "comprar": ["pagar", "buscar", "lavar"],
  "pagar": ["comprar", "llegar", "jugar"],
  "buscar": ["tocar", "sacar", "pagar"],
  "pedir": ["servir", "medir", "repetir"],
  "servir": ["pedir", "seguir", "preferir"],
  "dormir": ["morir", "servir", "pedir"],
  "preferir": ["servir", "repetir", "pedir"],
  "medir": ["pedir", "servir", "repetir"],
  "repetir": ["pedir", "preferir", "medir"],
  "seguir": ["servir", "pedir", "conseguir"],
  "ir": ["dar", "ver", "hacer"],
  "ser": ["dar", "ver", "estar"],
  "hacer": ["decir", "tener", "poner"],
  "tener": ["estar", "poder", "poner"],
  "estar": ["tener", "andar", "poner"],
  "poder": ["poner", "tener", "saber"],
  "poner": ["poder", "tener", "saber"],
  "saber": ["poner", "poder", "tener"],
  "venir": ["ver", "tener", "decir"],
  "decir": ["hacer", "traer", "conducir"],
  "traer": ["decir", "conducir", "hacer"],
  "dar": ["ver", "ir", "decir"],
  "ver": ["dar", "ir", "venir"],
  "conducir": ["decir", "traer", "producir"]
};

const RADICAL_PRETERITE_BASES = new Set([
  "ir", "ser", "hacer", "tener", "estar", "poder", "poner",
  "saber", "venir", "decir", "traer", "dar", "ver", "conducir"
]);

const FLASHCARD_PRONOUN_ROWS = [
  { idx: 0, label: "yo" },
  { idx: 1, label: "tú" },
  { idx: 2, label: "él / ella / Ud." },
  { idx: 3, label: "nosotros" },
  { idx: 4, label: "vosotros" },
  { idx: 5, label: "ellos / Uds." }
];

function getPreteriteTrapDistractors(base, personIdx) {
  const traps = [];
  const normBase = base.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

  // 1. -car / -gar / -zar spelling traps
  if (normBase.endsWith("car") || normBase.endsWith("gar") || normBase.endsWith("zar")) {
    if (personIdx === 0) {
      traps.push(base.slice(0, -2) + "é"); // e.g., pagé, buscé
    } else {
      const yoStem = normBase.endsWith("car")
        ? base.slice(0, -3) + "qu"
        : normBase.endsWith("gar")
          ? base.slice(0, -3) + "gu"
          : base.slice(0, -3) + "c";
      traps.push(yoStem + PRET_AR_ENDINGS[personIdx]); // e.g., paguó, busquaste
    }
  }

  // 2. Sandal -ir verbs: un-stem-changed 3rd person OR over-changed 1st/2nd person
  if (isPreteriteStemChanger(base)) {
    const stem = base.slice(0, -2);
    if (personIdx === 2 || personIdx === 5) {
      traps.push(stem + (personIdx === 2 ? "ió" : "ieron")); // e.g., dormió, pedió
    } else {
      const thirdForm = PRETERITE_IRREGULARS[base]?.[2] || "";
      const changedStem = thirdForm.replace(/ió$/, "");
      if (changedStem) {
        traps.push(changedStem + PRET_ER_IR_ENDINGS[personIdx]); // e.g., durmí, pidiste
      }
    }
  }

  // 3. Regularized or mis-accented forms for Unit 4 irregulars
  const customTraps = {
    "ir": ["fuí", "fué", "iró", "fuió"],
    "ser": ["fuí", "fué", "seró", "fuió"],
    "hacer": ["hació", "hací", "hicó", "hacieron", "hizo", "hice"],
    "tener": ["tenió", "tení", "tuvó", "tuví", "tuveron"],
    "estar": ["estuvó", "estuví", "esté", "estuvieron", "estuvo"],
    "poder": ["pudió", "pudí", "pudó", "podí", "pudieron"],
    "poner": ["ponió", "poní", "pusó", "pusí", "ponieron"],
    "saber": ["sabió", "sabí", "supó", "supí", "sabieron"],
    "venir": ["venió", "vení", "vinó", "viní", "venieron"],
    "decir": ["deció", "decí", "dijió", "dijó", "dijieron"],
    "traer": ["traí", "trayó", "trajió", "trajó", "trajieron"],
    "dar": ["dió", "dó", "daí", "daron"],
    "ver": ["vió", "veí", "veó", "veron"],
    "conducir": ["condució", "conducí", "condujió", "condujó", "condujieron"]
  };
  if (customTraps[base]) {
    traps.push(...customTraps[base]);
  }

  // 4. Cross-ending traps for regular verbs (-ar vs -er/-ir)
  if (!PRETERITE_IRREGULARS[base] && !PRETERITE_IRREGULARS[normBase]) {
    const stem = base.slice(0, -2);
    if (normBase.endsWith("ar")) {
      traps.push(stem + PRET_ER_IR_ENDINGS[personIdx]); // e.g., lavió, comprí
      if (personIdx === 0) traps.push(stem + "e");
      if (personIdx === 2) traps.push(stem + "o");
    } else if (normBase.endsWith("er") || normBase.endsWith("ir")) {
      traps.push(stem + PRET_AR_ENDINGS[personIdx]); // e.g., barró, sacudé
    }
  }

  return traps;
}

/**
 * Builds structured flashcard data for preterite-focused verbs:
 * Front shows infinitive + full preterite conjugation list;
 * Back shows English infinitive + past-tense summary.
 */
export function getPreteriteFlashcardDetails(verbItem, excludeVosotros = true) {
  if (!verbItem || !verbItem.spanish) return null;
  const raw = verbItem.spanish.trim();
  const isIrSer = raw.toLowerCase() === "ir / ser";
  const { base } = parseVerb(raw);
  const normBase = base.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

  const isSpell = isPreteriteSpellingChanger(base);
  const isSandal = isPreteriteStemChanger(base);
  const isDouble = isPreteriteDoubleVowel(base);
  const isRadical = RADICAL_PRETERITE_BASES.has(normBase) || RADICAL_PRETERITE_BASES.has(base);

  const rows = FLASHCARD_PRONOUN_ROWS
    .filter(row => !(excludeVosotros && row.idx === 4))
    .map(row => {
      const form = conjugate(raw, row.idx, "preterite");
      const isHighlighted = isRadical
        || (isSpell && row.idx === 0)
        || ((isSandal || isDouble) && (row.idx === 2 || row.idx === 5));
      return {
        idx: row.idx,
        pronoun: row.label,
        form,
        isHighlighted
      };
    });

  const englishMeaning = verbItem.baseEnglish || sanitizeMeaningForQuiz(verbItem.english) || "";
  const pastSample = isIrSer
    ? "went / was, were"
    : (typeof ENGLISH_PAST_MAP[base] === "string"
      ? ENGLISH_PAST_MAP[base]
      : (base === "estar" ? "was / were" : ""));

  const pastSummary = isIrSer
    ? "I went/was, you went/were, he/she went/was, we went/were, they went/were"
    : pastSample
      ? `I ${pastSample}, you ${pastSample}, he/she ${pastSample}, we ${pastSample}, they ${pastSample}`
      : verbItem.english;

  return {
    infinitive: raw,
    englishMeaning,
    pastSample,
    pastSummary,
    rows,
    speechText: `${raw}. ${rows.map(r => r.form).join(", ")}`
  };
}

/**
 * Generates a single-form, spoiler-free English-to-Spanish preterite drill
 * with 3-tier adaptive difficulty (and optional typed recall on Tier 3).
 */
export function generatePreteriteTranslationMC(verbItem, options = {}) {
  if (!verbItem || !verbItem.spanish) return null;
  const raw = verbItem.spanish.trim();
  const isIrSer = raw.toLowerCase() === "ir / ser";
  const { base } = parseVerb(raw);
  const difficultyTier = Math.max(1, Math.min(3, Number(options.difficultyTier) || 1));
  const excludeVosotros = options.excludeVosotros !== undefined ? options.excludeVosotros : true;

  const allowedIndices = [0, 1, 2, 3, 5];
  if (!excludeVosotros) allowedIndices.push(4);
  const chosenIdx = allowedIndices[Math.floor(Math.random() * allowedIndices.length)];

  const candidates = CONCRETE_PRONOUN_MAP[chosenIdx] || CONCRETE_PRONOUN_MAP[0];
  const chosenPronounObj = candidates[Math.floor(Math.random() * candidates.length)];
  const spanishSubject = chosenPronounObj.pronoun;

  const effectiveBase = isIrSer ? (Math.random() > 0.5 ? "ir" : "ser") : base;
  const displayInfinitive = isIrSer ? effectiveBase : raw;
  const cleanEnglish = isIrSer
    ? (effectiveBase === "ir" ? "to go" : "to be")
    : (verbItem.baseEnglish || sanitizeMeaningForQuiz(verbItem.english || raw));

  const promptText = `${spanishSubject} (${displayInfinitive})`;
  const correctForm = conjugate(raw, chosenIdx, "preterite");

  const sameVerbOthers = [];
  for (const idx of allowedIndices) {
    if (idx !== chosenIdx) {
      sameVerbOthers.push(conjugate(raw, idx, "preterite"));
    }
  }

  const traps = getPreteriteTrapDistractors(effectiveBase, chosenIdx);
  const presentTrap = conjugate(effectiveBase, chosenIdx, "present");
  const imperfectTrap = conjugate(effectiveBase, chosenIdx, "imperfect");
  const lookalikeVerbs = PRETERITE_CROSS_VERB_LOOKALIKES[effectiveBase] || [];
  const crossVerbTraps = lookalikeVerbs.map(v => conjugate(v, chosenIdx, "preterite"));

  const distractorPool = [];
  const addCandidate = (form) => {
    if (
      form &&
      form !== correctForm &&
      !distractorPool.includes(form) &&
      !form.includes("/")
    ) {
      distractorPool.push(form);
    }
  };

  if (difficultyTier === 1) {
    // Tier 1: Clear different-person preterite options from the same verb
    [...sameVerbOthers].sort(() => Math.random() - 0.5).forEach(addCandidate);
  } else if (difficultyTier === 2) {
    // Tier 2: Plausible stem/spelling traps + close person pairs
    [...traps].sort(() => Math.random() - 0.5).slice(0, 2).forEach(addCandidate);
    [...sameVerbOthers].sort(() => Math.random() - 0.5).forEach(addCandidate);
  } else {
    // Tier 3: Stem/spelling traps + tense traps + cross-verb lookalikes
    [...traps].sort(() => Math.random() - 0.5).slice(0, 1).forEach(addCandidate);
    [presentTrap, imperfectTrap].sort(() => Math.random() - 0.5).slice(0, 1).forEach(addCandidate);
    [...crossVerbTraps].sort(() => Math.random() - 0.5).slice(0, 1).forEach(addCandidate);
    [...traps, ...sameVerbOthers, ...crossVerbTraps].sort(() => Math.random() - 0.5).forEach(addCandidate);
  }

  // Safety backfill if needed
  if (distractorPool.length < 3) {
    [...sameVerbOthers, ...traps, ...crossVerbTraps].forEach(addCandidate);
  }

  const finalDistractors = distractorPool.slice(0, 3);
  const choices = [correctForm, ...finalDistractors].sort(() => Math.random() - 0.5);
  const isTyped = Boolean(options.allowTyped && difficultyTier === 3);

  const categoryInfo = getVerbCategoryInfo(effectiveBase, "preterite");
  const ruleSummary = categoryInfo?.subcategory?.nameEn || categoryInfo?.category?.nameEn || "Preterite conjugation";

  return {
    isCardIntro: false,
    isConjugation: true,
    isPreteriteDrill: true,
    hideHints: true,
    isTyped,
    type: isTyped ? 2 : 0,
    difficultyTier,
    tense: "preterite",
    tenseLabel: "Pretérito (Past Tense)",
    infinitive: displayInfinitive,
    displayInfinitive,
    subjectPronoun: spanishSubject,
    subjectMeaning: chosenPronounObj.meaning,
    prompt: promptText,
    questionWord: promptText,
    meaning: cleanEnglish,
    pronoun: "",
    correct: correctForm,
    choices: isTyped ? [] : choices,
    explanationEn: `${displayInfinitive} (${spanishSubject}) ➔ ${correctForm} (${ruleSummary})`,
    explanationEs: `${displayInfinitive} (${spanishSubject}) ➔ ${correctForm}`
  };
}


// -------------------------------------------------------------
// FILL IN THE BLANK SENTENCE PRACTICE
// -------------------------------------------------------------
export const BLANK_SPECS = {
    // Spanish 101 Present Tense Sentences
    "la mujer come una manzana roja": {
      blanked: "la mujer [_____] una manzana roja",
      correct: "come",
      choices: ["como", "comes", "come", "comemos"],
      type: "verb",
      targetVerb: "comer",
      tense: "present"
    },
    "la mujer come una manzana roja (adj)": {
      blanked: "la mujer come una manzana [_____]",
      correct: "roja",
      choices: ["rojo", "roja", "rojos", "rojas"],
      type: "adjective"
    },
    "el muchacho tiene un perro negro": {
      blanked: "el muchacho [_____] un perro negro",
      correct: "tiene",
      choices: ["tengo", "tienes", "tiene", "tenemos"],
      type: "verb",
      targetVerb: "tener",
      tense: "present"
    },
    "el muchacho tiene un perro negro (adj)": {
      blanked: "el muchacho tiene un perro [_____]",
      correct: "negro",
      choices: ["negro", "negra", "negros", "negras"],
      type: "adjective"
    },
    "nosotros vivimos en una casa grande": {
      blanked: "nosotros [_____] en una casa grande",
      correct: "vivimos",
      choices: ["vivo", "vives", "vive", "vivimos"],
      type: "verb",
      targetVerb: "vivir",
      tense: "present"
    },
    "ellos quieren almorzar en la cafetería": {
      blanked: "ellos [_____] almorzar en la cafetería",
      correct: "quieren",
      choices: ["quiero", "quieres", "quiere", "quieren"],
      type: "verb",
      targetVerb: "querer",
      tense: "present"
    },
    "el estudiante hace la tarea en la biblioteca": {
      blanked: "el estudiante [_____] la tarea en la biblioteca",
      correct: "hace",
      choices: ["hago", "haces", "hace", "hacemos"],
      type: "verb",
      targetVerb: "hacer",
      tense: "present"
    },
    "yo no sé la respuesta": {
      blanked: "yo no [_____] la respuesta",
      correct: "sé",
      choices: ["sé", "sabes", "sabe", "sabemos"],
      type: "verb",
      targetVerb: "saber",
      tense: "present"
    },
    "el maestro enseña la clase de español": {
      blanked: "el maestro [_____] la clase de español",
      correct: "enseña",
      choices: ["enseño", "enseñas", "enseña", "enseñan"],
      type: "verb",
      targetVerb: "enseñar",
      tense: "present"
    },
    "dónde está la residencia estudiantil": {
      blanked: "dónde [_____] la residencia estudiantil",
      correct: "está",
      choices: ["estoy", "estás", "está", "están"],
      type: "verb",
      targetVerb: "estar",
      tense: "present"
    },
    "hace mucho frío en el invierno": {
      blanked: "hace mucho [_____] en el invierno",
      correct: "frío",
      choices: ["frío", "fría", "fríos", "frías"],
      type: "adjective"
    },
    "nosotros preferimos jugar al fútbol": {
      blanked: "nosotros [_____] jugar al fútbol",
      correct: "preferimos",
      choices: ["prefiero", "prefieres", "prefiere", "preferimos"],
      type: "verb",
      targetVerb: "preferir",
      tense: "present"
    },
    "mi familia prefiere comer pollo con arroz": {
      blanked: "mi familia [_____] comer pollo con arroz",
      correct: "prefiere",
      choices: ["prefiero", "prefieres", "prefiere", "preferimos"],
      type: "verb",
      targetVerb: "preferir",
      tense: "present"
    },
    "yo tengo que estudiar para el examen": {
      blanked: "yo [_____] que estudiar para el examen",
      correct: "tengo",
      choices: ["tengo", "tienes", "tiene", "tenemos"],
      type: "verb",
      targetVerb: "tener",
      tense: "present"
    },
    "ella habla español muy bien": {
      blanked: "ella [_____] español muy bien",
      correct: "habla",
      choices: ["hablo", "hablas", "habla", "hablan"],
      type: "verb",
      targetVerb: "hablar",
      tense: "present"
    },
    "qué quieres comer hoy": {
      blanked: "qué [_____] comer hoy",
      correct: "quieres",
      choices: ["quiero", "quieres", "quiere", "queremos"],
      type: "verb",
      targetVerb: "querer",
      tense: "present"
    },
    "el libro está encima del escritorio": {
      blanked: "el libro [_____] encima del escritorio",
      correct: "está",
      choices: ["estoy", "estás", "está", "están"],
      type: "verb",
      targetVerb: "estar",
      tense: "present"
    },
    "la escuela está cerca de la casa": {
      blanked: "la escuela [_____] cerca de la casa",
      correct: "está",
      choices: ["estoy", "estás", "está", "están"],
      type: "verb",
      targetVerb: "estar",
      tense: "present"
    },
    "nosotros compramos pan en el mercado": {
      blanked: "nosotros [_____] pan en el mercado",
      correct: "compramos",
      choices: ["compro", "compras", "compra", "compramos"],
      type: "verb",
      targetVerb: "comprar",
      tense: "present"
    },
    "yo vengo a la universidad en autobús": {
      blanked: "yo [_____] a la universidad en autobús",
      correct: "vengo",
      choices: ["vengo", "vienes", "viene", "venimos"],
      type: "verb",
      targetVerb: "venir",
      tense: "present"
    },
    "mi amigo duerme en la clase": {
      blanked: "mi amigo [_____] en la clase",
      correct: "duerme",
      choices: ["duermo", "duermes", "duerme", "dormimos"],
      type: "verb",
      targetVerb: "dormir",
      tense: "present"
    },

    // Spanish 102 Reciprocal and Direct Object Sentences:
    // Demonstrates both Conjugated forms (se abrazan, se besan) AND
    // Infinitive with attached pronouns (abrazarse, besarse, ayudarnos, lavarme, lavarse)
    // after modal verbs, 'ir a', prepositions (antes de, para, después de), and impersonal expressions.
    "los dos amigos se abrazan cuando se ven": {
      blanked: "los dos amigos [_____] cuando se ven",
      correct: "se abrazan",
      choices: ["se abrazan", "abrazarse", "abrazan", "se abraza"],
      type: "verb",
      targetVerb: "abrazarse",
      tense: "present",
      hint: "Verbo recíproco conjugado en presente para la 3ª persona plural."
    },
    "los dos amigos van a abrazarse con alegría": {
      blanked: "los dos amigos van a [_____] con alegría",
      correct: "abrazarse",
      choices: ["abrazarse", "se abrazan", "abrazar", "se abrazaron"],
      type: "verb",
      targetVerb: "abrazarse",
      tense: "present",
      hint: "Con perífrasis verbal ('ir a + infinitivo'), une el pronombre recíproco al final del infinitivo."
    },
    "los dos amigos corrieron para abrazarse con emoción": {
      blanked: "los dos amigos corrieron para [_____] con emoción",
      correct: "abrazarse",
      choices: ["abrazarse", "se abrazan", "abrazar", "se abrazaron"],
      type: "verb",
      targetVerb: "abrazarse",
      tense: "present",
      hint: "Después de una preposición ('para'), usa el infinitivo con el pronombre recíproco unido."
    },
    "a ellos les encanta abrazarse cuando hace frío": {
      blanked: "a ellos les encanta [_____] cuando hace frío",
      correct: "abrazarse",
      choices: ["abrazarse", "se abrazan", "abrazar", "se abrazaron"],
      type: "verb",
      targetVerb: "abrazarse",
      tense: "present",
      hint: "Después de un verbo como encantar, usa el infinitivo con el pronombre recíproco unido."
    },
    "ellos se besan antes de salir": {
      blanked: "ellos [_____] antes de salir",
      correct: "se besan",
      choices: ["se besan", "besarse", "besan", "se besaron"],
      type: "verb",
      targetVerb: "besarse",
      tense: "present",
      hint: "Verbo recíproco conjugado en presente para la 3ª persona plural."
    },
    "los novios quieren besarse en el parque": {
      blanked: "los novios quieren [_____] en el parque",
      correct: "besarse",
      choices: ["besarse", "se besan", "besar", "se besaron"],
      type: "verb",
      targetVerb: "besarse",
      tense: "present",
      hint: "Con dos verbos consecutivos ('querer + verbo'), el segundo verbo va en infinitivo con pronombre unido."
    },
    "los novios van a besarse en el altar": {
      blanked: "los novios van a [_____] en el altar",
      correct: "besarse",
      choices: ["besarse", "se besan", "besar", "se besaron"],
      type: "verb",
      targetVerb: "besarse",
      tense: "present",
      hint: "En la perífrasis 'ir a + infinitivo' sin pronombre previo, une el pronombre recíproco al final del infinitivo."
    },
    "a ellos les gusta besarse bajo la lluvia": {
      blanked: "a ellos les gusta [_____] bajo la lluvia",
      correct: "besarse",
      choices: ["besarse", "se besan", "besar", "se besaron"],
      type: "verb",
      targetVerb: "besarse",
      tense: "present",
      hint: "Después de la estructura con gustar, usa el infinitivo con el pronombre recíproco unido."
    },
    "nosotros vamos a besarnos antes de salir": {
      blanked: "nosotros vamos a [_____] antes de salir",
      correct: "besarnos",
      choices: ["besarnos", "besarse", "nos besamos", "besarme"],
      type: "verb",
      targetVerb: "besarse",
      tense: "present",
      hint: "Para nosotros tras la perífrasis, une el pronombre recíproco correspondiente al final del infinitivo."
    },
    "nosotros nos vamos a besar antes de salir": {
      blanked: "nosotros [_____] a besar antes de salir",
      correct: "nos vamos",
      choices: ["nos vamos", "vamos", "se van", "me voy"],
      type: "verb",
      targetVerb: "besarse",
      tense: "present",
      hint: "Coloca el pronombre recíproco de 1ª persona plural antes del verbo auxiliar conjugado."
    },
    "nosotros nos vamos a besar antes de salir (inf)": {
      blanked: "nosotros nos vamos a [_____] antes de salir",
      correct: "besar",
      choices: ["besar", "besarse", "besarnos", "besan"],
      type: "verb",
      targetVerb: "besarse",
      tense: "present",
      hint: "El pronombre ya está colocado antes del verbo conjugado; mantén el infinitivo simple sin duplicar el pronombre."
    },
    "los novios se van a besar en el altar": {
      blanked: "los novios [_____] a besar en el altar",
      correct: "se van",
      choices: ["se van", "van", "se va", "nos vamos"],
      type: "verb",
      targetVerb: "besarse",
      tense: "present",
      hint: "Coloca el pronombre recíproco de 3ª persona plural antes del verbo auxiliar conjugado."
    },
    "los novios se van a besar en el altar (inf)": {
      blanked: "los novios se van a [_____] en el altar",
      correct: "besar",
      choices: ["besar", "besarse", "besan", "besaron"],
      type: "verb",
      targetVerb: "besarse",
      tense: "present",
      hint: "El pronombre ya precede al verbo conjugado; mantén el infinitivo en su forma simple sin pronombre añadido."
    },
    "los novios se quieren besar en el parque": {
      blanked: "los novios se quieren [_____] en el parque",
      correct: "besar",
      choices: ["besar", "besarse", "besan", "se besan"],
      type: "verb",
      targetVerb: "besarse",
      tense: "present",
      hint: "El pronombre ya precede al verbo querer; usa el infinitivo simple sin duplicar el pronombre."
    },
    "nosotros nos debemos ayudar en la clase": {
      blanked: "nosotros nos debemos [_____] en la clase",
      correct: "ayudar",
      choices: ["ayudar", "ayudarnos", "ayudarse", "ayudamos"],
      type: "verb",
      targetVerb: "ayudarse",
      tense: "present",
      hint: "El pronombre ya está al inicio de la frase verbal; mantén el infinitivo simple sin pronombre añadido."
    },
    "los dos amigos se van a abrazar en el aeropuerto": {
      blanked: "los dos amigos [_____] a abrazar en el aeropuerto",
      correct: "se van",
      choices: ["se van", "van", "se va", "nos vamos"],
      type: "verb",
      targetVerb: "abrazarse",
      tense: "present",
      hint: "Coloca el pronombre recíproco de 3ª persona plural antes del verbo auxiliar conjugado."
    },
    "los dos amigos se van a abrazar en el aeropuerto (inf)": {
      blanked: "los dos amigos se van a [_____] en el aeropuerto",
      correct: "abrazar",
      choices: ["abrazar", "abrazarse", "abrazan", "abrazaron"],
      type: "verb",
      targetVerb: "abrazarse",
      tense: "present",
      hint: "El pronombre ya está antes del verbo auxiliar; mantén el infinitivo simple sin duplicarlo."
    },
    "nosotros nos vamos a abrazar con alegría": {
      blanked: "nosotros [_____] a abrazar con alegría",
      correct: "nos vamos",
      choices: ["nos vamos", "vamos", "se van", "me voy"],
      type: "verb",
      targetVerb: "abrazarse",
      tense: "present",
      hint: "Coloca el pronombre recíproco de 1ª persona plural antes del verbo auxiliar conjugado."
    },
    "nosotros nos vamos a abrazar con alegría (inf)": {
      blanked: "nosotros nos vamos a [_____] con alegría",
      correct: "abrazar",
      choices: ["abrazar", "abrazarnos", "abrazan", "abrazarse"],
      type: "verb",
      targetVerb: "abrazarse",
      tense: "present",
      hint: "El pronombre ya precede a la perífrasis verbal; usa el infinitivo simple sin pronombre adherido."
    },
    "nosotros vamos a abrazarnos con alegría": {
      blanked: "nosotros vamos a [_____] con alegría",
      correct: "abrazarnos",
      choices: ["abrazarnos", "abrazar", "abrazarse", "nos abrazamos"],
      type: "verb",
      targetVerb: "abrazarse",
      tense: "present",
      hint: "Sin pronombre previo a la perífrasis, une el pronombre recíproco de 1ª persona plural al final del infinitivo."
    },
    "los dos estudiantes se van a conocer hoy": {
      blanked: "los dos estudiantes [_____] a conocer hoy",
      correct: "se van",
      choices: ["se van", "van", "se va", "nos vamos"],
      type: "verb",
      targetVerb: "conocerse",
      tense: "present",
      hint: "Coloca el pronombre recíproco de 3ª persona plural antes de la forma conjugada de ir."
    },
    "los dos estudiantes se van a conocer hoy (inf)": {
      blanked: "los dos estudiantes se van a [_____] hoy",
      correct: "conocer",
      choices: ["conocer", "conocerse", "conocen", "conocieron"],
      type: "verb",
      targetVerb: "conocerse",
      tense: "present",
      hint: "El pronombre ya precede a la perífrasis verbal; mantén el infinitivo en su forma simple."
    },
    "nosotros nos queremos conocer mejor": {
      blanked: "nosotros [_____] conocer mejor",
      correct: "nos queremos",
      choices: ["nos queremos", "queremos", "se quieren", "me quiero"],
      type: "verb",
      targetVerb: "conocerse",
      tense: "present",
      hint: "Coloca el pronombre recíproco de 1ª persona plural antes del verbo querer conjugado."
    },
    "nosotros nos queremos conocer mejor (inf)": {
      blanked: "nosotros nos queremos [_____] mejor",
      correct: "conocer",
      choices: ["conocer", "conocernos", "conocen", "conocerse"],
      type: "verb",
      targetVerb: "conocerse",
      tense: "present",
      hint: "El pronombre ya antecede al verbo querer; usa el infinitivo simple sin pronombre añadido."
    },
    "nosotros queremos conocernos mejor": {
      blanked: "nosotros queremos [_____] mejor",
      correct: "conocernos",
      choices: ["conocernos", "conocer", "conocerse", "nos conocemos"],
      type: "verb",
      targetVerb: "conocerse",
      tense: "present",
      hint: "Une el pronombre recíproco de 1ª persona plural directamente al final del infinitivo."
    },
    "los amigos se van a despedir en la estación": {
      blanked: "los amigos [_____] a despedir en la estación",
      correct: "se van",
      choices: ["se van", "van", "se va", "nos vamos"],
      type: "verb",
      targetVerb: "despedirse",
      tense: "present",
      hint: "Coloca el pronombre recíproco de 3ª persona plural antes del verbo auxiliar conjugado."
    },
    "los amigos se van a despedir en la estación (inf)": {
      blanked: "los amigos se van a [_____] en la estación",
      correct: "despedir",
      choices: ["despedir", "despedirse", "despiden", "se despiden"],
      type: "verb",
      targetVerb: "despedirse",
      tense: "present",
      hint: "El pronombre ya está situado antes del verbo auxiliar; mantén el infinitivo simple."
    },
    "los amigos van a despedirse en la estación": {
      blanked: "los amigos van a [_____] en la estación",
      correct: "despedirse",
      choices: ["despedirse", "despedir", "se despiden", "despiden"],
      type: "verb",
      targetVerb: "despedirse",
      tense: "present",
      hint: "Sin pronombre antes de la perífrasis, une el pronombre recíproco de 3ª persona plural al final del infinitivo."
    },
    "nosotros nos tenemos que despedir ahora": {
      blanked: "nosotros nos tenemos que [_____] ahora",
      correct: "despedir",
      choices: ["despedir", "despedirnos", "despedirse", "nos despedimos"],
      type: "verb",
      targetVerb: "despedirse",
      tense: "present",
      hint: "El pronombre ya precede al verbo tener; usa el infinitivo simple sin duplicar el pronombre."
    },
    "nosotros tenemos que despedirnos ahora": {
      blanked: "nosotros tenemos que [_____] ahora",
      correct: "despedirnos",
      choices: ["despedirnos", "despedir", "despedirse", "nos despedimos"],
      type: "verb",
      targetVerb: "despedirse",
      tense: "present",
      hint: "Une el pronombre reflexivo/recíproco de 1ª persona plural al final del infinitivo tras 'que'."
    },
    "nosotros nos vamos a reunir en la cafetería": {
      blanked: "nosotros [_____] a reunir en la cafetería",
      correct: "nos vamos",
      choices: ["nos vamos", "vamos", "se van", "me voy"],
      type: "verb",
      targetVerb: "reunirse",
      tense: "present",
      hint: "Coloca el pronombre recíproco de 1ª persona plural antes del verbo auxiliar conjugado."
    },
    "nosotros nos vamos a reunir en la cafetería (inf)": {
      blanked: "nosotros nos vamos a [_____] en la cafetería",
      correct: "reunir",
      choices: ["reunir", "reunirnos", "reúnen", "reunirse"],
      type: "verb",
      targetVerb: "reunirse",
      tense: "present",
      hint: "El pronombre ya precede a la perífrasis verbal; usa el infinitivo simple."
    },
    "nosotros vamos a reunirnos en la cafetería": {
      blanked: "nosotros vamos a [_____] en la cafetería",
      correct: "reunirnos",
      choices: ["reunirnos", "reunir", "reunirse", "nos reunimos"],
      type: "verb",
      targetVerb: "reunirse",
      tense: "present",
      hint: "Une el pronombre recíproco de 1ª persona plural directamente al final del infinitivo."
    },
    "nosotros nos tenemos que ayudar con la tarea": {
      blanked: "nosotros nos tenemos que [_____] con la tarea",
      correct: "ayudar",
      choices: ["ayudar", "ayudarnos", "ayudan", "ayudarse"],
      type: "verb",
      targetVerb: "ayudarse",
      tense: "present",
      hint: "El pronombre ya precede al verbo tener; usa el infinitivo simple sin duplicar el pronombre."
    },
    "nosotros tenemos que ayudarnos con la tarea": {
      blanked: "nosotros tenemos que [_____] con la tarea",
      correct: "ayudarnos",
      choices: ["ayudarnos", "ayudar", "ayudarse", "nos ayudamos"],
      type: "verb",
      targetVerb: "ayudarse",
      tense: "present",
      hint: "Une el pronombre recíproco de 1ª persona plural directamente al final del infinitivo."
    },
    "yo me voy a acostar temprano esta noche": {
      blanked: "yo me voy a [_____] temprano esta noche",
      correct: "acostar",
      choices: ["acostar", "acostarme", "acuesto", "acostarse"],
      type: "verb",
      targetVerb: "acostarse",
      tense: "present",
      hint: "El pronombre reflexivo ya precede al verbo conjugado; mantén el infinitivo simple sin duplicarlo."
    },
    "yo voy a acostarme temprano esta noche": {
      blanked: "yo voy a [_____] temprano esta noche",
      correct: "acostarme",
      choices: ["acostarme", "acostar", "me acuesto", "acostarse"],
      type: "verb",
      targetVerb: "acostarse",
      tense: "present",
      hint: "Con perífrasis sin pronombre previo, une el pronombre reflexivo de 1ª persona singular al infinitivo."
    },
    "tú te tienes que lavar las manos antes de comer": {
      blanked: "tú te tienes que [_____] las manos antes de comer",
      correct: "lavar",
      choices: ["lavar", "lavarte", "lavas", "lavarse"],
      type: "verb",
      targetVerb: "lavarse",
      tense: "present",
      hint: "El pronombre reflexivo ya precede al verbo conjugado; mantén el infinitivo simple sin duplicarlo."
    },
    "tú tienes que lavarte las manos antes de comer": {
      blanked: "tú tienes que [_____] las manos antes de comer",
      correct: "lavarte",
      choices: ["lavarte", "lavar", "te lavas", "lavarse"],
      type: "verb",
      targetVerb: "lavarse",
      tense: "present",
      hint: "Con perífrasis sin pronombre previo, une el pronombre reflexivo de 2ª persona singular al infinitivo."
    },
    "los amigos se despiden en la estación": {
      blanked: "los amigos [_____] en la estación",
      correct: "se despiden",
      choices: ["se despiden", "despedirse", "despiden", "se despide"],
      type: "verb",
      targetVerb: "despedirse",
      tense: "present",
      hint: "Verbo recíproco conjugado en presente para la 3ª persona plural."
    },
    "antes de despedirse los estudiantes se dieron un abrazo": {
      blanked: "antes de [_____] los estudiantes se dieron un abrazo",
      correct: "despedirse",
      choices: ["despedirse", "se despiden", "despedir", "se despidieron"],
      type: "verb",
      targetVerb: "despedirse",
      tense: "present",
      hint: "Después de una preposición ('antes de'), el verbo recíproco va en infinitivo con su pronombre unido."
    },
    "nosotros nos ayudamos con la tarea de español": {
      blanked: "nosotros [_____] con la tarea de español",
      correct: "nos ayudamos",
      choices: ["nos ayudamos", "ayudarnos", "se ayudan", "ayudamos"],
      type: "verb",
      targetVerb: "ayudarse",
      tense: "present",
      hint: "Verbo recíproco conjugado en presente para la 1ª persona plural."
    },
    "nosotros debemos ayudarnos en la clase": {
      blanked: "nosotros debemos [_____] en la clase",
      correct: "ayudarnos",
      choices: ["ayudarnos", "nos ayudamos", "ayudarse", "ayudamos"],
      type: "verb",
      targetVerb: "ayudarse",
      tense: "present",
      hint: "Tras el verbo modal sin pronombre previo, une el pronombre recíproco de 1ª persona plural al infinitivo."
    },
    "es muy importante ayudarse entre compañeros": {
      blanked: "es muy importante [_____] entre compañeros",
      correct: "ayudarse",
      choices: ["ayudarse", "se ayudan", "ayudar", "nos ayudamos"],
      type: "verb",
      targetVerb: "ayudarse",
      tense: "present",
      hint: "En expresiones impersonales, usa el infinitivo con el pronombre reflexivo/recíproco general de 3ª persona."
    },
    "mis padres se conocieron en la universidad": {
      blanked: "mis padres [_____] en la universidad",
      correct: "se conocieron",
      choices: ["se conocieron", "conocerse", "se conocen", "conocieron"],
      type: "verb",
      targetVerb: "conocerse",
      tense: "preterite",
      hint: "Acción completada en el pasado con el pronombre recíproco y la terminación de pretérito para ellos."
    },
    "los dos estudiantes van a conocerse hoy": {
      blanked: "los dos estudiantes van a [_____] hoy",
      correct: "conocerse",
      choices: ["conocerse", "se conocen", "conocer", "se conocieron"],
      type: "verb",
      targetVerb: "conocerse",
      tense: "present",
      hint: "En la perífrasis 'ir a + infinitivo' sin pronombre previo, une el pronombre recíproco al final."
    },
    "los hermanos a veces se pelean por los juguetes": {
      blanked: "los hermanos a veces [_____] por los juguetes",
      correct: "se pelean",
      choices: ["se pelean", "pelearse", "pelean", "se pelea"],
      type: "verb",
      targetVerb: "pelearse",
      tense: "present",
      hint: "Verbo recíproco conjugado en presente correspondiente a ellos."
    },
    "después de pelearse los niños pidieron perdón": {
      blanked: "después de [_____] los niños pidieron perdón",
      correct: "pelearse",
      choices: ["pelearse", "se pelean", "pelear", "se pelearon"],
      type: "verb",
      targetVerb: "pelearse",
      tense: "present",
      hint: "Después de una preposición ('después de'), el verbo recíproco va en infinitivo con pronombre unido."
    },
    "yo me lavo las manos antes de comer": {
      blanked: "yo [_____] las manos antes de comer",
      correct: "me lavo",
      choices: ["me lavo", "lavarme", "te lavas", "se lava"],
      type: "verb",
      targetVerb: "lavarse",
      tense: "present",
      hint: "Verbo reflexivo regular en presente conjugado para la 1ª persona singular."
    },
    "yo me lavo las manos antes de comer (obj)": {
      blanked: "yo me lavo [_____] antes de comer",
      correct: "las manos",
      choices: ["las manos", "los dientes", "la chaqueta", "el pelo"],
      type: "noun",
      hint: "Identifica el objeto directo que indica la parte del cuerpo sobre la que recae la acción."
    },
    "yo necesito lavarme las manos": {
      blanked: "yo necesito [_____] las manos",
      correct: "lavarme",
      choices: ["lavarme", "me lavo", "lavarse", "lavar"],
      type: "verb",
      targetVerb: "lavarse",
      tense: "present",
      hint: "Con infinitivo tras verbo modal para 'yo', une el pronombre reflexivo de 1ª persona singular al final."
    },
    "antes de comer es necesario lavarse las manos": {
      blanked: "antes de comer es necesario [_____] las manos",
      correct: "lavarse",
      choices: ["lavarse", "se lava", "lavar", "me lavo"],
      type: "verb",
      targetVerb: "lavarse",
      tense: "present",
      hint: "En frases impersonales ('es necesario...'), usa el infinitivo con el pronombre reflexivo general de 3ª persona."
    },
    "él se cepilla los dientes después de cenar": {
      blanked: "él [_____] los dientes después de cenar",
      correct: "se cepilla",
      choices: ["se cepilla", "me cepillo", "te cepillas", "se cepillan"],
      type: "verb",
      targetVerb: "cepillarse",
      tense: "present"
    },
    "ella se pone la chaqueta porque hace frío": {
      blanked: "ella [_____] la chaqueta porque hace frío",
      correct: "se pone",
      choices: ["se pone", "me pongo", "te pones", "se ponen"],
      type: "verb",
      targetVerb: "ponerse",
      tense: "present"
    },
    "yo beso a mi madre todas las mañanas": {
      blanked: "yo beso [_____] mi madre todas las mañanas",
      correct: "a",
      choices: ["a", "de", "en", "con"],
      type: "preposition",
      hint: "Preposición requerida ante un objeto directo de persona específica."
    },
    "nosotros ayudamos a nuestros amigos": {
      blanked: "nosotros ayudamos [_____] nuestros amigos",
      correct: "a",
      choices: ["a", "de", "con", "por"],
      type: "preposition",
      hint: "Preposición requerida ante objetos directos humanos definidos."
    },
    "yo me despierto a las siete de la mañana": {
      blanked: "yo [_____] a las siete de la mañana",
      correct: "me despierto",
      choices: ["me despierto", "te despiertas", "se despierta", "nos despertamos"],
      type: "verb",
      targetVerb: "despertarse",
      tense: "present",
      hint: "Verbo reflexivo con cambio de raíz (e -> ie) conjugado para la 1ª persona singular."
    },
    "mi hermano se levanta tarde los fines de semana": {
      blanked: "mi hermano [_____] tarde los fines de semana",
      correct: "se levanta",
      choices: ["se levanta", "me levanto", "te levantas", "se levantan"],
      type: "verb",
      targetVerb: "levantarse",
      tense: "present"
    },
    "nosotros nos duchamos con agua caliente": {
      blanked: "nosotros [_____] con agua caliente",
      correct: "nos duchamos",
      choices: ["nos duchamos", "se duchan", "me ducho", "duchamos"],
      type: "verb",
      targetVerb: "ducharse",
      tense: "present"
    },
    "a mi hermano le duele mucho la garganta hoy": {
      blanked: "a mi hermano le [_____] mucho la garganta hoy",
      correct: "duele",
      choices: ["duele", "duelen", "doler", "duelo"],
      type: "verb",
      targetVerb: "doler",
      tense: "present",
      hint: "El verbo doler concuerda en singular con la parte del cuerpo afectada ('la garganta')."
    },
    "nosotros nos sentimos muy cansados": {
      blanked: "nosotros nos [_____] muy cansados",
      correct: "sentimos",
      choices: ["sentimos", "sienten", "siento", "sientes"],
      type: "verb",
      targetVerb: "sentirse",
      tense: "present"
    },
    "los amigos se saludan con un apretón de manos": {
      blanked: "los amigos [_____] con un apretón de manos",
      correct: "se saludan",
      choices: ["se saludan", "saludarse", "nos saludamos", "saludan"],
      type: "verb",
      targetVerb: "saludarse",
      tense: "present",
      hint: "Acción recíproca entre amigos expresada con pronombre y verbo conjugado para ellos."
    },
    "ayer compré una camisa azul en la tienda": {
      blanked: "ayer [_____] una camisa azul en la tienda",
      correct: "compré",
      choices: ["compré", "compro", "compró", "compramos"],
      type: "verb",
      targetVerb: "comprar",
      tense: "preterite",
      hint: "Usa la terminación regular de 1ª persona singular para verbos en -ar en pretérito (-é)."
    },
    "nosotros lavamos los platos anoche": {
      blanked: "nosotros [_____] los platos anoche",
      correct: "lavamos",
      choices: ["lavamos", "lavaron", "lavo", "lavaste"],
      type: "verb",
      targetVerb: "lavar",
      tense: "preterite"
    },
    "ella fue al supermercado ayer por la tarde": {
      blanked: "ella [_____] al supermercado ayer por la tarde",
      correct: "fue",
      choices: ["fue", "va", "fueron", "fui"],
      type: "verb",
      targetVerb: "ir",
      tense: "preterite",
      hint: "Usa la forma irregular de 3ª persona singular en pretérito para el verbo ir."
    },
    "mis amigos limpiaron la casa esta mañana": {
      blanked: "mis amigos [_____] la casa esta mañana",
      correct: "limpiaron",
      choices: ["limpiaron", "limpian", "limpió", "limpiamos"],
      type: "verb",
      targetVerb: "limpiar",
      tense: "preterite"
    },
    "tú pagaste la ropa con tarjeta de crédito": {
      blanked: "tú [_____] la ropa con tarjeta de crédito",
      correct: "pagaste",
      choices: ["pagaste", "pagas", "pagó", "pagué"],
      type: "verb",
      targetVerb: "pagar",
      tense: "preterite"
    },
    "yo busqué los zapatos nuevos en el centro comercial": {
      blanked: "yo [_____] los zapatos nuevos en el centro comercial",
      correct: "busqué",
      choices: ["busqué", "busco", "buscó", "buscaron"],
      type: "verb",
      targetVerb: "buscar",
      tense: "preterite",
      hint: "Verbos en -car cambian ortográficamente a -qué en la 1ª persona singular del pretérito."
    },
    "esta camisa de algodón cuesta treinta dólares": {
      blanked: "esta camisa de algodón [_____] treinta dólares",
      correct: "cuesta",
      choices: ["cuesta", "cuestan", "costó", "costar"],
      type: "verb",
      targetVerb: "costar",
      tense: "present"
    },
    "anoche comí pollo asado con verduras": {
      blanked: "anoche [_____] pollo asado con verduras",
      correct: "comí",
      choices: ["comí", "como", "comió", "comimos"],
      type: "verb",
      targetVerb: "comer",
      tense: "preterite"
    },
    "nosotros viajamos a méxico en avión": {
      blanked: "nosotros [_____] a México en avión",
      correct: "viajamos",
      choices: ["viajamos", "viajo", "viajaron", "viaja"],
      type: "verb",
      targetVerb: "viajar",
      tense: "preterite"
    },
    "el pasajero mostró el pasaporte en el mostrador": {
      blanked: "el pasajero [_____] el pasaporte en el mostrador",
      correct: "mostró",
      choices: ["mostró", "muestra", "mostraron", "mostré"],
      type: "verb",
      targetVerb: "mostrar",
      tense: "preterite"
    },
    "ellos hicieron las maletas antes del viaje": {
      blanked: "ellos [_____] las maletas antes del viaje",
      correct: "hicieron",
      choices: ["hicieron", "hacen", "hizo", "hicimos"],
      type: "verb",
      targetVerb: "hacer",
      tense: "preterite",
      hint: "Usa la raíz irregular hic- de hacer con la terminación de 3ª persona plural en pretérito."
    },
    "yo le di la tarjeta de embarque al agente": {
      blanked: "yo le [_____] la tarjeta de embarque al agente",
      correct: "di",
      choices: ["di", "da", "dio", "dimos"],
      type: "verb",
      targetVerb: "dar",
      tense: "preterite",
      hint: "Forma irregular de pretérito de 1ª persona singular para dar (monosílabo sin tilde)."
    },
    "nosotros nos quedamos en un hotel cómodo": {
      blanked: "nosotros [_____] en un hotel cómodo",
      correct: "nos quedamos",
      choices: ["nos quedamos", "se quedaron", "me quedé", "quedamos"],
      type: "verb",
      targetVerb: "quedarse",
      tense: "preterite"
    },
    "el recepcionista nos dio la llave de la habitación": {
      blanked: "el recepcionista nos [_____] la llave de la habitación",
      correct: "dio",
      choices: ["dio", "da", "di", "dieron"],
      type: "verb",
      targetVerb: "dar",
      tense: "preterite"
    },
    "ayer yo no pude encontrar mi pasaporte": {
      blanked: "ayer yo no [_____] encontrar mi pasaporte",
      correct: "pude",
      choices: ["pude", "puedo", "pudo", "pudimos"],
      type: "verb",
      targetVerb: "poder",
      tense: "preterite",
      hint: "Usa la raíz irregular pud- de poder con la terminación de 1ª persona singular (-e)."
    },
    "ella tuvo que cancelar la reserva": {
      blanked: "ella [_____] que cancelar la reserva",
      correct: "tuvo",
      choices: ["tuvo", "tiene", "tuve", "tuvieron"],
      type: "verb",
      targetVerb: "tener",
      tense: "preterite",
      hint: "Usa la raíz irregular tuv- de tener con la terminación de 3ª persona singular (-o)."
    },
    "nosotros estuvimos en españa durante las vacaciones": {
      blanked: "nosotros [_____] en España durante las vacaciones",
      correct: "estuvimos",
      choices: ["estuvimos", "estamos", "estuvo", "estuvieron"],
      type: "verb",
      targetVerb: "estar",
      tense: "preterite",
      hint: "Usa la raíz irregular estuv- de estar con la terminación de 1ª persona plural (-imos)."
    },
    "ella me lo explicó con calma": {
      blanked: "ella me [_____] explicó con calma",
      correct: "lo",
      choices: ["lo", "la", "los", "las"],
      type: "pronoun",
      hint: "Identifica el pronombre de objeto directo masculino singular."
    },

    // Spanish 102 Direct Object Pronoun (DOP) sentence drills:
    "yo lo tengo en la mochila": {
      blanked: "yo [_____] tengo en la mochila",
      correct: "lo",
      choices: ["lo", "la", "los", "las"],
      type: "pronoun",
      hint: "Usa el pronombre de objeto directo masculino singular que sustituye a 'el pasaporte'."
    },
    "yo la compré ayer": {
      blanked: "yo [_____] compré ayer",
      correct: "la",
      choices: ["la", "lo", "las", "le"],
      type: "pronoun",
      hint: "Identifica el pronombre de objeto directo femenino singular."
    },
    "nosotros los vamos a guardar": {
      blanked: "nosotros [_____] vamos a guardar",
      correct: "los",
      choices: ["los", "las", "les", "lo"],
      type: "pronoun",
      hint: "Usa el pronombre de objeto directo masculino plural colocado antes de la perífrasis verbal."
    },
    "nosotros vamos a guardarlos": {
      blanked: "nosotros vamos a [_____]",
      correct: "guardarlos",
      choices: ["guardarlos", "guardar", "guardarlas", "guardarse"],
      type: "verb",
      targetVerb: "guardar",
      tense: "present",
      hint: "Con infinitivo, une el pronombre de objeto directo masculino plural al final del verbo."
    },
    "ella las encontró en la habitación": {
      blanked: "ella [_____] encontró en la habitación",
      correct: "las",
      choices: ["las", "los", "la", "les"],
      type: "pronoun",
      hint: "Identifica el pronombre de objeto directo femenino plural."
    },
    "el botones lo sube en el ascensor": {
      blanked: "el botones [_____] sube en el ascensor",
      correct: "lo",
      choices: ["lo", "la", "los", "le"],
      type: "pronoun",
      hint: "Usa el pronombre de objeto directo masculino singular que sustituye a 'el equipaje'."
    },
    "nosotros las queremos ver": {
      blanked: "nosotros [_____] queremos ver",
      correct: "las",
      choices: ["las", "los", "la", "les"],
      type: "pronoun",
      hint: "Usa el pronombre de objeto directo femenino plural colocado antes del verbo querer."
    },
    "nosotros queremos verlas": {
      blanked: "nosotros queremos [_____]",
      correct: "verlas",
      choices: ["verlas", "verlos", "verla", "ver"],
      type: "verb",
      targetVerb: "ver",
      tense: "present",
      hint: "Une el pronombre de objeto directo femenino plural al final del infinitivo."
    },
    "mi hermana las tiene": {
      blanked: "mi hermana [_____] tiene",
      correct: "las",
      choices: ["las", "los", "la", "le"],
      type: "pronoun",
      hint: "Identifica el pronombre de objeto directo femenino plural."
    },
    "nosotros lo encontramos cerca del centro": {
      blanked: "nosotros [_____] encontramos cerca del centro",
      correct: "lo",
      choices: ["lo", "la", "los", "le"],
      type: "pronoun",
      hint: "Usa el pronombre de objeto directo masculino singular que sustituye a 'el hotel'."
    },
    "yo te escucho claramente": {
      blanked: "yo [_____] escucho claramente",
      correct: "te",
      choices: ["te", "me", "le", "lo"],
      type: "pronoun",
      hint: "Usa el pronombre de objeto directo de 2ª persona singular (para 'tú')."
    },
    "el profesor nos ayuda con la lección": {
      blanked: "el profesor [_____] ayuda con la lección",
      correct: "nos",
      choices: ["nos", "les", "me", "se"],
      type: "pronoun",
      hint: "Pronombre de objeto directo de 1ª persona plural."
    },

    // Spanish 102 Indirect Object Pronouns (IOP) & Double Object Drills:
    "me dio un regalo": {
      blanked: "[_____] dio un regalo",
      correct: "me",
      choices: ["me", "le", "te", "lo"],
      type: "pronoun",
      hint: "Usa el pronombre de objeto indirecto que corresponde a la 1ª persona singular ('a mí')."
    },
    "te dije la verdad": {
      blanked: "[_____] dije la verdad",
      correct: "te",
      choices: ["te", "le", "me", "lo"],
      type: "pronoun",
      hint: "Usa el pronombre de objeto indirecto que corresponde a la 2ª persona singular ('a ti')."
    },
    "le di las maletas": {
      blanked: "[_____] di las maletas",
      correct: "le",
      choices: ["le", "les", "lo", "la"],
      type: "pronoun",
      hint: "Usa el pronombre de objeto indirecto de 3ª persona singular ('a él / ella')."
    },
    "nos mandaron los pasajes": {
      blanked: "[_____] mandaron los pasajes",
      correct: "nos",
      choices: ["nos", "les", "me", "los"],
      type: "pronoun",
      hint: "Pronombre de objeto indirecto de 1ª persona plural."
    },
    "les pidió un taxi": {
      blanked: "[_____] pidió un taxi",
      correct: "les",
      choices: ["les", "le", "los", "se"],
      type: "pronoun",
      hint: "Usa el pronombre de objeto indirecto de 3ª persona plural ('a ellos / ellas')."
    },
    "se lo compré": {
      blanked: "[_____] lo compré",
      correct: "se",
      choices: ["se", "le", "me", "te"],
      type: "pronoun",
      hint: "En combinación de pronombres, el indirecto de 3ª persona cambia por eufonía antes de un pronombre directo con l-."
    },
    "te lo presto": {
      blanked: "[_____] lo presto",
      correct: "te",
      choices: ["te", "me", "le", "se"],
      type: "pronoun",
      hint: "En combinación de pronombres, el indirecto de 2ª persona singular precede al pronombre de objeto directo."
    },
    "nos lo explicaron": {
      blanked: "[_____] lo explicaron",
      correct: "nos",
      choices: ["nos", "les", "me", "los"],
      type: "pronoun",
      hint: "En combinación de pronombres, el indirecto de 1ª persona plural precede al pronombre de objeto directo."
    },
    "yo le di la tarjeta de embarque al agente (iop)": {
      blanked: "yo [_____] di la tarjeta de embarque al agente",
      correct: "le",
      choices: ["le", "les", "lo", "la"],
      type: "pronoun",
      hint: "Usa el pronombre de objeto indirecto singular que corresponde al destinatario ('al agente')."
    },
    "el recepcionista nos dio la llave de la habitación (iop)": {
      blanked: "el recepcionista [_____] dio la llave de la habitación",
      correct: "nos",
      choices: ["nos", "les", "me", "los"],
      type: "pronoun",
      hint: "Usa el pronombre de objeto indirecto de 1ª persona plural."
    },
    "el botones les subió las maletas a los huéspedes": {
      blanked: "el botones [_____] subió las maletas a los huéspedes",
      correct: "les",
      choices: ["les", "le", "los", "se"],
      type: "pronoun",
      hint: "Usa el pronombre de objeto indirecto plural correspondiente al destinatario 'a los huéspedes'."
    },
    "ella va a mostrarme las fotos del viaje": {
      blanked: "ella va a [_____] las fotos del viaje",
      correct: "mostrarme",
      choices: ["mostrarme", "mostrarte", "mostrarle", "mostrar"],
      type: "verb",
      targetVerb: "mostrar",
      tense: "present",
      hint: "Con infinitivo tras perífrasis, une el pronombre indirecto de 1ª persona singular al final del verbo."
    },
    "ella me va a mostrar las fotos del viaje": {
      blanked: "ella [_____] va a mostrar las fotos del viaje",
      correct: "me",
      choices: ["me", "te", "le", "lo"],
      type: "pronoun",
      hint: "Coloca el pronombre de objeto indirecto de 1ª persona singular antes de la perífrasis verbal conjugada."
    }
  };

// -------------------------------------------------------------
// SENTENCE & FLASHCARD ELIGIBILITY HELPERS
// -------------------------------------------------------------
export function isSentenceItem(item) {
  if (!item) return false;
  if (typeof item === "object" && item.isSentence) return true;
  if (typeof item === "object" && (item.category === "Sentences" || item.subcategory === "Syllabus Sentences")) return true;

  const sp = (typeof item === "string" ? item : item.spanish || "").trim().toLowerCase();
  if (!sp) return false;

  if (typeof BLANK_SPECS !== "undefined" && BLANK_SPECS[sp]) return true;

  // Exempt paradigm comparison cards like "conocer (imperfecto vs. pretérito)" or "haber (había vs. hubo)"
  if (/\([^)]*vs\.[^)]*\)/i.test(sp)) return false;

  // Sentences or non-verbs with punctuation (excluding slash preterite drill strings like "lavé / lavaste / lavó")
  if (/[.,?¿!¡]/.test(sp)) {
    if (!sp.includes("/") || sp.split("/").length < 2) return true;
  }

  // Multi-word phrases with sentence subject / clause starters
  const words = sp.split(/\s+/);
  if (!sp.includes("/") && words.length >= 3) {
    if (
      sp.startsWith("a ellos ") ||
      sp.startsWith("a ellas ") ||
      sp.startsWith("los dos ") ||
      sp.startsWith("los amigos ") ||
      sp.startsWith("los novios ") ||
      sp.startsWith("los hermanos ") ||
      sp.startsWith("los estudiantes ") ||
      sp.startsWith("mis padres ") ||
      sp.startsWith("yo ") ||
      sp.startsWith("tú ") ||
      sp.startsWith("él ") ||
      sp.startsWith("ella ") ||
      sp.startsWith("usted ") ||
      sp.startsWith("nosotros ") ||
      sp.startsWith("nosotras ") ||
      sp.startsWith("vosotros ") ||
      sp.startsWith("vosotras ") ||
      sp.startsWith("ellos ") ||
      sp.startsWith("ellas ") ||
      sp.startsWith("ustedes ") ||
      sp.startsWith("es muy ") ||
      sp.startsWith("antes de ") ||
      sp.startsWith("después de ") ||
      sp.startsWith("me dio ") ||
      sp.startsWith("te dije ") ||
      sp.startsWith("le di ") ||
      sp.startsWith("nos mandaron ") ||
      sp.startsWith("les pidió ") ||
      sp.startsWith("se lo ") ||
      sp.startsWith("te lo ") ||
      sp.startsWith("nos lo ") ||
      sp.startsWith("el pasajero ") ||
      sp.startsWith("el recepcionista ") ||
      sp.startsWith("el botones ") ||
      sp.startsWith("mi hermana ") ||
      sp.startsWith("el profesor ") ||
      sp.startsWith("el muchacho ") ||
      sp.startsWith("la mujer ") ||
      sp.startsWith("anoche ") ||
      sp.startsWith("ayer ")
    ) {
      return true;
    }
  }

  return false;
}

export function isEligibleForFlashcard(item) {
  if (!item || !item.spanish) return false;

  // 1. Full sentences and clause examples must never be flashcards
  if (isSentenceItem(item)) return false;

  // 2. Common conversational phrases/greetings that don't need formal vocabulary flashcards
  const clean = item.spanish.trim().toLowerCase().replace(/[¿?¡!.,]/g, '');
  const conversationalPhrases = [
    "más o menos", "mas o menos",
    "qué tal", "que tal",
    "cómo estás", "como estas",
    "cómo está usted", "como esta usted",
    "buenos días", "buenos dias",
    "buenas tardes",
    "buenas noches",
    "hasta luego",
    "hasta pronto",
    "hasta mañana", "hasta manana",
    "mucho gusto",
    "de nada",
    "por favor",
    "qué pasa", "que pasa",
    "cómo te llamas", "como te llamas",
    "de dónde eres", "de donde eres"
  ];
  if (conversationalPhrases.includes(clean)) {
    return false;
  }

  return true;
}

export function generateFillInTheBlank(sentenceItem) {
  const sentence = (sentenceItem?.spanish || "").trim();
  const normalizeKey = (str) => (str || "").trim().toLowerCase();
  let targetKey = normalizeKey(sentence);

  if (targetKey === "la mujer come una manzana roja" && Math.random() > 0.5) {
    targetKey = "la mujer come una manzana roja (adj)";
  } else if (targetKey === "el muchacho tiene un perro negro" && Math.random() > 0.5) {
    targetKey = "el muchacho tiene un perro negro (adj)";
  } else if (targetKey === "yo me lavo las manos antes de comer" && Math.random() > 0.5) {
    targetKey = "yo me lavo las manos antes de comer (obj)";
  } else if (targetKey === "nosotros nos vamos a besar antes de salir" && Math.random() > 0.5) {
    targetKey = "nosotros nos vamos a besar antes de salir (inf)";
  } else if (targetKey === "los novios se van a besar en el altar" && Math.random() > 0.5) {
    targetKey = "los novios se van a besar en el altar (inf)";
  } else if (targetKey === "los dos amigos se van a abrazar en el aeropuerto" && Math.random() > 0.5) {
    targetKey = "los dos amigos se van a abrazar en el aeropuerto (inf)";
  } else if (targetKey === "nosotros nos vamos a abrazar con alegría" && Math.random() > 0.5) {
    targetKey = "nosotros nos vamos a abrazar con alegría (inf)";
  } else if (targetKey === "los dos estudiantes se van a conocer hoy" && Math.random() > 0.5) {
    targetKey = "los dos estudiantes se van a conocer hoy (inf)";
  } else if (targetKey === "nosotros nos queremos conocer mejor" && Math.random() > 0.5) {
    targetKey = "nosotros nos queremos conocer mejor (inf)";
  } else if (targetKey === "los amigos se van a despedir en la estación" && Math.random() > 0.5) {
    targetKey = "los amigos se van a despedir en la estación (inf)";
  } else if (targetKey === "nosotros nos vamos a reunir en la cafetería" && Math.random() > 0.5) {
    targetKey = "nosotros nos vamos a reunir en la cafetería (inf)";
  } else if (targetKey === "yo le di la tarjeta de embarque al agente" && Math.random() > 0.5) {
    targetKey = "yo le di la tarjeta de embarque al agente (iop)";
  } else if (targetKey === "el recepcionista nos dio la llave de la habitación" && Math.random() > 0.5) {
    targetKey = "el recepcionista nos dio la llave de la habitación (iop)";
  }

  let spec = BLANK_SPECS[targetKey];
  if (!spec) {
    // Fallback: match without accents or trailing punctuation
    const deaccent = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[.,/#!$%^&*;:{}=\-_`~()¿?¡!]/g, "").trim().toLowerCase();
    const deaccentTarget = deaccent(targetKey);
    const foundKey = Object.keys(BLANK_SPECS).find(k => deaccent(k) === deaccentTarget);
    if (foundKey) spec = BLANK_SPECS[foundKey];
  }

  if (!spec) return null;

  return {
    sentence: spec.blanked,
    meaning: sentenceItem.english,
    correct: spec.correct,
    choices: [...spec.choices].sort(() => Math.random() - 0.5),
    type: spec.type,
    hint: spec.hint || null,
    targetVerb: spec.targetVerb || null,
    tense: spec.tense || null
  };
}

// -------------------------------------------------------------
// CONTRASTIVE QUESTIONS ENGINE ("Which One to Use When")
// Covers all 8 core contrast pairs from Spanish 101 Review & Units 2-4
// -------------------------------------------------------------
export const CONTRAST_QUESTIONS = {
  // UNIT 1: Repaso 101 (Saber vs Conocer, Ser vs Estar)
  1: [
    {
      contrastPair: "Saber vs Conocer",
      sentenceWithBlank: "Yo no [_____] la respuesta correcta a la pregunta.",
      englishMeaning: "I do not know the correct answer to the question.",
      choices: ["sé", "conozco", "sabe", "conocemos"],
      correct: "sé",
      hint: "Knowing a concrete fact or answer uses the irregular 1st person singular of saber.",
      ruleExplanation: "Use 'saber' for facts, data, or concrete information. The irregular 'yo' form is 'sé'.",
      ruleExplanationEs: "Usa 'saber' para hechos, datos o información concreta. La forma irregular en 'yo' es 'sé'."
    },
    {
      contrastPair: "Saber vs Conocer",
      sentenceWithBlank: "Nosotros [_____] a la nueva profesora de matemáticas.",
      englishMeaning: "We know the new female math teacher.",
      choices: ["conocemos", "sabemos", "conozco", "saben"],
      correct: "conocemos",
      hint: "Being acquainted with a person (marked by personal 'a') uses the 1st person plural of conocer.",
      ruleExplanation: "Use 'conocer' (+ personal 'a') to express familiarity or acquaintance with people or places.",
      ruleExplanationEs: "Usa 'conocer' (+ 'a' personal) para indicar familiaridad o conocimiento de personas y lugares."
    },
    {
      contrastPair: "Saber vs Conocer",
      sentenceWithBlank: "¿Tú [_____] tocar el piano o la guitarra?",
      englishMeaning: "Do you know how to play the piano or the guitar?",
      choices: ["sabes", "conoces", "sabe", "conoce"],
      correct: "sabes",
      hint: "Expressing how to perform a learned skill (+ infinitive) uses 2nd person singular of saber.",
      ruleExplanation: "Use 'saber' (+ infinitive) to express learned skills or abilities ('to know how to do something').",
      ruleExplanationEs: "Usa 'saber' (+ infinitivo) para habilidades aprendidas ('to know how to do something')."
    },
    {
      contrastPair: "Ser vs Estar",
      sentenceWithBlank: "Mi hermano [_____] médico en el hospital general.",
      englishMeaning: "My brother is a doctor at the general hospital.",
      choices: ["es", "está", "son", "están"],
      correct: "es",
      hint: "Professions and occupations use the verb for inherent identity (DOCTOR).",
      ruleExplanation: "Use 'ser' for professions, identity, and essential characteristics.",
      ruleExplanationEs: "Usa 'ser' para profesiones, identidad y características esenciales."
    },
    {
      contrastPair: "Ser vs Estar",
      sentenceWithBlank: "La biblioteca [_____] al lado del centro de estudiantes.",
      englishMeaning: "The library is next to the student center.",
      choices: ["está", "es", "están", "son"],
      correct: "está",
      hint: "Physical location of a building always uses the verb for position/location (PLACE).",
      ruleExplanation: "Use 'estar' for geographical location and physical position, even of permanent buildings.",
      ruleExplanationEs: "Usa 'estar' para ubicación geográfica y posición física, incluso de edificios permanentes."
    },
    {
      contrastPair: "Ser vs Estar",
      sentenceWithBlank: "Hoy los estudiantes [_____] muy cansados por el examen.",
      englishMeaning: "Today the students are very tired because of the exam.",
      choices: ["están", "son", "está", "es"],
      correct: "están",
      hint: "Temporary physical fatigue ('muy cansados') with a plural subject uses estar.",
      ruleExplanation: "Use 'estar' for temporary, physical, or changing emotional conditions and states.",
      ruleExplanationEs: "Usa 'estar' para estados temporales, físicos o emocionales cambiantes."
    }
  ],

  // UNIT 2: Por vs Para, Recíproco vs Reflexivo
  2: [
    {
      contrastPair: "Por vs Para",
      sentenceWithBlank: "Estudié español [_____] dos horas anoche en mi habitación.",
      englishMeaning: "I studied Spanish for two hours last night in my room.",
      choices: ["por", "para"],
      correct: "por",
      hint: "Duration of time ('dos horas') uses the preposition of cause, route, or time span.",
      ruleExplanation: "Use 'por' to express duration of time ('for 2 hours').",
      ruleExplanationEs: "Usa 'por' para expresar duración de tiempo ('for 2 hours')."
    },
    {
      contrastPair: "Por vs Para",
      sentenceWithBlank: "Tengo que entregar este ensayo [_____] el viernes a las tres.",
      englishMeaning: "I have to hand in this essay by Friday at three.",
      choices: ["para", "por"],
      correct: "para",
      hint: "A specific future deadline or due date ('el viernes') uses the forward-looking preposition.",
      ruleExplanation: "Use 'para' to indicate a specific deadline or due date ('by/for Friday').",
      ruleExplanationEs: "Usa 'para' para indicar una fecha límite o plazo específico ('by/for Friday')."
    },
    {
      contrastPair: "Por vs Para",
      sentenceWithBlank: "Pagué cuarenta dólares [_____] esta chaqueta de lana.",
      englishMeaning: "I paid forty dollars for this wool jacket.",
      choices: ["por", "para"],
      correct: "por",
      hint: "Price or financial exchange ('cuarenta dólares') uses the preposition of exchange.",
      ruleExplanation: "Use 'por' to indicate exchanges, price, or money paid ('in exchange for').",
      ruleExplanationEs: "Usa 'por' para indicar intercambios, precios o dinero pagado (exchange / price)."
    },
    {
      contrastPair: "Por vs Para",
      sentenceWithBlank: "Compré este medicamento en la farmacia [_____] mi abuela.",
      englishMeaning: "I bought this medicine at the pharmacy for my grandmother.",
      choices: ["para", "por"],
      correct: "para",
      hint: "The intended recipient or beneficiary ('mi abuela') uses the goal-oriented preposition.",
      ruleExplanation: "Use 'para' to indicate the recipient or final beneficiary of an action ('for whom').",
      ruleExplanationEs: "Usa 'para' para indicar el receptor o beneficiario final de una acción (recipient / beneficiary)."
    },
    {
      contrastPair: "Por vs Para",
      sentenceWithBlank: "Hago ejercicio todas las mañanas [_____] tener buena salud.",
      englishMeaning: "I exercise every morning in order to have good health.",
      choices: ["para", "por"],
      correct: "para",
      hint: "Purpose or goal followed directly by an infinitive ('in order to') uses the forward-looking preposition.",
      ruleExplanation: "Use 'para' (+ infinitive) to express purpose or goal ('in order to').",
      ruleExplanationEs: "Usa 'para' (+ infinitivo) para expresar propósito o meta ('in order to' / purpose)."
    },
    {
      contrastPair: "Por vs Para",
      sentenceWithBlank: "La ambulancia llegó al hospital [_____] la autopista central.",
      englishMeaning: "The ambulance arrived at the hospital via/through the central highway.",
      choices: ["por", "para"],
      correct: "por",
      hint: "Route, path, or travel along/through a highway ('la autopista') uses the preposition of trajectory.",
      ruleExplanation: "Use 'por' to indicate the route, path, or means of transportation/communication ('through / by').",
      ruleExplanationEs: "Usa 'por' para indicar la ruta, vía o medio de transporte/comunicación ('through / by')."
    },
    {
      contrastPair: "Por vs Para",
      sentenceWithBlank: "El tren de alta velocidad sale [_____] Sevilla a las diez.",
      englishMeaning: "The high-speed train departs for Seville at ten.",
      choices: ["para", "por"],
      correct: "para",
      hint: "Physical destination ('headed toward Seville') uses the goal-oriented preposition.",
      ruleExplanation: "Use 'para' to indicate the final physical destination of travel ('headed for / bound for').",
      ruleExplanationEs: "Usa 'para' para indicar el destino final de un viaje (destination: 'bound for')."
    },
    {
      contrastPair: "Por vs Para",
      sentenceWithBlank: "Tengo mucha fiebre y dolor de cabeza, [_____] eso no voy a trabajar.",
      englishMeaning: "I have a high fever and headache, that is why I am not going to work.",
      choices: ["por", "para"],
      correct: "por",
      hint: "The cause/reason idiom meaning 'therefore / that is why' pairs with 'eso'.",
      ruleExplanation: "The fixed idiom is 'por eso' ('that is why / therefore').",
      ruleExplanationEs: "La locución fija es 'por eso' (that's why / therefore)."
    },
    {
      contrastPair: "Por vs Para",
      sentenceWithBlank: "Después de esperar en la clínica, [_____] fin me atendió el médico.",
      englishMeaning: "After waiting at the clinic, at last the doctor saw me.",
      choices: ["por", "para"],
      correct: "por",
      hint: "Fixed idiomatic expression meaning 'at last / finally' pairs with 'fin'.",
      ruleExplanation: "The fixed expression is 'por fin' ('at last / finally').",
      ruleExplanationEs: "La expresión fija es 'por fin' (at last / finally)."
    },
    {
      contrastPair: "Por vs Para",
      sentenceWithBlank: "Llevo pastillas en mi bolso, [_____] si acaso me da alergia.",
      englishMeaning: "I carry pills in my bag, just in case my allergies act up.",
      choices: ["por", "para"],
      correct: "por",
      hint: "Fixed idiomatic expression meaning 'just in case' pairs with 'si acaso'.",
      ruleExplanation: "The idiomatic phrase is 'por si acaso' ('just in case').",
      ruleExplanationEs: "La locución idiomática es 'por si acaso' (just in case)."
    },
    {
      contrastPair: "Por vs Para",
      sentenceWithBlank: "[_____] empezar, debes descansar y beber mucha agua tibia.",
      englishMeaning: "To begin with, you should rest and drink plenty of warm water.",
      choices: ["Para", "Por"],
      correct: "Para",
      hint: "Fixed introductory phrase meaning 'to begin with' (+ infinitive 'empezar').",
      ruleExplanation: "The fixed phrase is 'Para empezar' ('to begin with / for starters').",
      ruleExplanationEs: "La locución fija es 'Para empezar' (to begin with / for starters)."
    },
    {
      contrastPair: "Por vs Para",
      sentenceWithBlank: "A mi hermano no le gusta ir al dentista [_____] nada.",
      englishMeaning: "My brother does not like going to the dentist at all.",
      choices: ["para", "por"],
      correct: "para",
      hint: "Emphatic negative expression meaning 'not at all' pairs with 'nada'.",
      ruleExplanation: "The emphatic negative idiom is 'para nada' ('not at all').",
      ruleExplanationEs: "La locución enfática negativa es 'para nada' (not at all)."
    },
    {
      contrastPair: "Por vs Para",
      sentenceWithBlank: "Este té de manzanilla caliente es [_____] mí.",
      englishMeaning: "This hot chamomile tea is for me.",
      choices: ["para", "por"],
      correct: "para",
      hint: "Recipient/beneficiary with a prepositional pronoun ('mí').",
      ruleExplanation: "Use 'para' with prepositional pronouns to indicate the recipient/opinion ('para mí' with accent).",
      ruleExplanationEs: "Usa 'para' con pronombres preposicionales para indicar el destinatario ('para mí' con tilde)."
    },
    {
      contrastPair: "Recíproco vs Reflexivo",
      sentenceWithBlank: "Los dos amigos se abrazaron el [_____] al otro al despedirse.",
      englishMeaning: "The two friends hugged each other upon saying goodbye.",
      choices: ["uno", "mismo", "propio", "otro"],
      correct: "uno",
      hint: "Reciprocal mutual action ('each other') uses the masculine indefinite pronoun paired with 'al otro'.",
      ruleExplanation: "The phrase 'el uno al otro' explicitly clarifies that the action is reciprocal between two subjects ('each other').",
      ruleExplanationEs: "La frase 'el uno al otro' clarifica explícitamente que la acción es recíproca entre dos sujetos."
    },
    {
      contrastPair: "Recíproco vs Reflexivo",
      sentenceWithBlank: "El paciente se miró a sí [_____] en el espejo del baño.",
      englishMeaning: "The patient looked at himself in the bathroom mirror.",
      choices: ["mismo", "uno", "otro", "propio"],
      correct: "mismo",
      hint: "True reflexive action ('himself') uses the emphatic intensifier paired with 'a sí'.",
      ruleExplanation: "The phrase 'a sí mismo' clarifies that the action is reflexive (the subject acts on themselves).",
      ruleExplanationEs: "La frase 'a sí mismo' clarifica que la acción es reflexiva (el sujeto actúa sobre sí mismo)."
    }
  ],

  // UNIT 3: Direct Object Pronouns, Personal 'a', Preterite Stem-changers & Spelling
  3: [
    {
      contrastPair: "Objeto Directo vs Indirecto",
      sentenceWithBlank: "¿Lavaste los platos de la cocina? —Sí, ya [_____] lavé todos.",
      englishMeaning: "Did you wash the kitchen dishes? —Yes, I already washed them all.",
      choices: ["los", "les", "lo", "las"],
      correct: "los",
      hint: "Identify the direct object noun being replaced and match its gender and plural number.",
      ruleExplanation: "'Los platos' is masculine plural direct object; it is replaced exclusively by 'los' (never 'les').",
      ruleExplanationEs: "'Los platos' es el objeto directo masculino plural; se reemplaza únicamente por 'los' (nunca 'les')."
    },
    {
      contrastPair: "Objeto Directo vs Indirecto",
      sentenceWithBlank: "¿Sacaste la basura al contenedor? —Sí, mi hermano [_____] sacó anoche.",
      englishMeaning: "Did you take out the trash to the bin? —Yes, my brother took it out last night.",
      choices: ["la", "le", "lo", "las"],
      correct: "la",
      hint: "Determine the gender and singular number of the feminine noun being replaced.",
      ruleExplanation: "'La basura' is feminine singular direct object; it is replaced by 'la'.",
      ruleExplanationEs: "'La basura' es objeto directo femenino singular; se reemplaza por 'la'."
    },
    {
      contrastPair: "Objeto Directo vs Indirecto (Destinatario)",
      sentenceWithBlank: "Yo [_____] di el dinero en efectivo a la cajera para pagar la cuenta.",
      englishMeaning: "I gave the cash to the cashier to pay the bill.",
      choices: ["le", "la", "lo", "se"],
      correct: "le",
      hint: "The person receiving the action ('a la cajera') is the indirect object recipient; distinguish from the direct item given.",
      ruleExplanation: "'A la cajera' is the 3rd person singular indirect object recipient, requiring the indirect pronoun 'le'.",
      ruleExplanationEs: "'A la cajera' es el objeto indirecto que recibe la acción, requiriendo el pronombre 'le'."
    },
    {
      contrastPair: "Colocación de Pronombres de Objeto Directo",
      sentenceWithBlank: "El piso de la cocina está sucio; voy a [_____] con la escoba.",
      englishMeaning: "The kitchen floor is dirty; I am going to sweep it with the broom.",
      choices: ["barrerlo", "barrerla", "barrerle", "barrerlos"],
      correct: "barrerlo",
      hint: "When attaching a direct object pronoun to an infinitive, agree with the masculine singular noun 'el piso'.",
      ruleExplanation: "'El piso' is masculine singular direct object; attach '-lo' to the end of the infinitive 'barrer'.",
      ruleExplanationEs: "'El piso' es objeto directo masculino singular; se adjunta '-lo' al final del infinitivo 'barrer'."
    },
    {
      contrastPair: "Personal 'a'",
      sentenceWithBlank: "Ayer mi madre acompañó [_____] mi abuela al supermercado.",
      englishMeaning: "Yesterday my mother accompanied my grandmother to the supermarket.",
      choices: ["a", "— (sin preposición)", "con", "de"],
      correct: "a",
      hint: "Consider whether the direct object receiving the action designates specific human beings.",
      ruleExplanation: "The personal 'a' is strictly required because the direct object is a specific person ('mi abuela').",
      ruleExplanationEs: "Se requiere obligatoriamente la 'a' personal porque el objeto directo es una persona específica ('mi abuela')."
    },
    {
      contrastPair: "Personal 'a'",
      sentenceWithBlank: "Nosotros limpiamos [_____] las mesas de la cafetería después de comer.",
      englishMeaning: "We cleaned the cafeteria tables after eating.",
      choices: ["— (sin preposición)", "a", "al", "para"],
      correct: "— (sin preposición)",
      hint: "Determine whether the noun receiving the verb's action is a person or an inanimate physical thing.",
      ruleExplanation: "Do NOT use the personal 'a' when the direct object is an inanimate thing or object ('las mesas').",
      ruleExplanationEs: "NO se usa la 'a' personal cuando el objeto directo es una cosa u objeto inanimado ('las mesas')."
    },
    {
      contrastPair: "Personal 'a'",
      sentenceWithBlank: "Tía Rosa llevó [_____] su perrito Lucas a la clínica veterinaria.",
      englishMeaning: "Aunt Rosa took her little dog Lucas to the veterinary clinic.",
      choices: ["a", "— (sin preposición)", "en", "por"],
      correct: "a",
      hint: "Recall the convention for named household pets treated as family members.",
      ruleExplanation: "Use the personal 'a' when a household pet is treated as a beloved member of the family.",
      ruleExplanationEs: "Se utiliza la 'a' personal cuando el animal doméstico es considerado parte afectiva de la familia."
    },
    {
      contrastPair: "Personal 'a'",
      sentenceWithBlank: "La empleada guardó [_____] los vestidos nuevos en el almacén.",
      englishMeaning: "The employee stored the new dresses in the stockroom.",
      choices: ["— (sin preposición)", "a", "al", "de"],
      correct: "— (sin preposición)",
      hint: "Decide if the direct object refers to human beings or merchandise items.",
      ruleExplanation: "Store items and clothing are non-human direct objects, so no personal 'a' is used.",
      ruleExplanationEs: "Las prendas y objetos de tienda son inanimados, por lo que no llevan la 'a' personal."
    },
    {
      contrastPair: "Pretérito: Cambio de Raíz (e -> i)",
      sentenceWithBlank: "En el restaurante elegante, el cliente [_____] salmón con verduras.",
      englishMeaning: "In the elegant restaurant, the customer ordered salmon with vegetables.",
      choices: ["pidió", "pedió", "pide", "pediste"],
      correct: "pidió",
      hint: "Remember that -ir verbs with e->i stem changes shift only in the 3rd person singular and plural of the preterite.",
      ruleExplanation: "Only -ir verbs stem-change in the preterite (e -> i) in the 3rd person: pedir -> pidió (never 'pedió').",
      ruleExplanationEs: "Solo los verbos -ir tienen cambio de raíz en el pretérito (e -> i) en 3ª persona: pedir -> pidió (nunca 'pedió')."
    },
    {
      contrastPair: "Pretérito: Cambio de Raíz (e -> i)",
      sentenceWithBlank: "Los camareros [_____] los platos principales con mucha rapidez.",
      englishMeaning: "The waiters served the main dishes very quickly.",
      choices: ["sirvieron", "servieron", "sirven", "servieronse"],
      correct: "sirvieron",
      hint: "Identify the sandal vowel change in the 3rd person plural for this -ir verb in the preterite.",
      ruleExplanation: "The verb servir (-ir) changes e -> i in the 3rd person plural of the preterite: sirvieron.",
      ruleExplanationEs: "El verbo servir (-ir) cambia e -> i en 3ª persona plural del pretérito: sirvieron."
    },
    {
      contrastPair: "Pretérito: Cambio de Raíz (e -> i)",
      sentenceWithBlank: "El profesor [_____] la explicación de gramática para los estudiantes.",
      englishMeaning: "The teacher repeated the grammar explanation for the students.",
      choices: ["repitió", "repetió", "repite", "repetiste"],
      correct: "repitió",
      hint: "Apply the 3rd person singular preterite sandal vowel shift to the -ir verb repetir.",
      ruleExplanation: "Repetir undergoes the preterite sandal stem change (e -> i) in the 3rd person singular: repitió.",
      ruleExplanationEs: "Repetir experimenta el cambio de raíz en pretérito (e -> i) en la 3ª persona del singular: repitió."
    },
    {
      contrastPair: "Pretérito: Cambio de Raíz (e -> i)",
      sentenceWithBlank: "Los turistas [_____] al guía por las calles del centro histórico.",
      englishMeaning: "The tourists followed the guide through the streets of the historic center.",
      choices: ["siguieron", "seguieron", "siguen", "seguieronse"],
      correct: "siguieron",
      hint: "Follow the sandal verb pattern for 3rd person plural in the preterite, including spelling harmony.",
      ruleExplanation: "Seguir undergoes the sandal change e -> i in the 3rd person plural of the preterite: siguieron.",
      ruleExplanationEs: "Seguir realiza el cambio e -> i en la 3ª persona plural del pretérito: siguieron."
    },
    {
      contrastPair: "Pretérito: Cambio de Raíz (o -> u)",
      sentenceWithBlank: "Anoche mi hermano pequeño [_____] diez horas seguidas en su cama.",
      englishMeaning: "Last night my little brother slept ten straight hours in his bed.",
      choices: ["durmió", "dormió", "duerme", "dormiste"],
      correct: "durmió",
      hint: "Notice that -ir verbs with 'o' in the stem shift to 'u' in the 3rd person of the preterite.",
      ruleExplanation: "Dormir changes o -> u in the 3rd person singular of the preterite: durmió (never 'dormió').",
      ruleExplanationEs: "Dormir cambia o -> u en la 3ª persona del singular del pretérito: durmió (nunca 'dormió')."
    },
    {
      contrastPair: "Pretérito: Cambio de Raíz (o -> u)",
      sentenceWithBlank: "Después del largo viaje, los niños [_____] profundamente en el coche.",
      englishMeaning: "After the long trip, the children slept deeply in the car.",
      choices: ["durmieron", "dormieron", "duermen", "dormisteis"],
      correct: "durmieron",
      hint: "Apply the sandal stem change (o -> u) to the 3rd person plural preterite.",
      ruleExplanation: "Dormir shifts o -> u in both 3rd person forms of the preterite: ellos durmieron.",
      ruleExplanationEs: "Dormir cambia o -> u en ambas formas de 3ª persona en el pretérito: ellos durmieron."
    },
    {
      contrastPair: "Pretérito: Sin Cambio en -ar/-er",
      sentenceWithBlank: "Nosotros devolvemos libros hoy, pero ayer ellos [_____] su ropa en la tienda.",
      englishMeaning: "We return books today, but yesterday they returned their clothes at the store.",
      choices: ["devolvieron", "devuelvieron", "devolvó", "devuelven"],
      correct: "devolvieron",
      hint: "Remember the cardinal rule: stem-changing -ar and -er verbs NEVER change vowels in the preterite.",
      ruleExplanation: "Verbs in -ar and -er with present tense stem changes never change stems in the preterite: devolvieron.",
      ruleExplanationEs: "Los verbos -ar y -er con cambio en presente no cambian su raíz en pretérito: devolvieron."
    },
    {
      contrastPair: "Pretérito: Sin Cambio en -ar/-er",
      sentenceWithBlank: "Durante la clase de ayer, ningún estudiante [_____] la tarea difícil.",
      englishMeaning: "During yesterday's class, no student understood the difficult homework.",
      choices: ["entendió", "entiendió", "entiende", "entende"],
      correct: "entendió",
      hint: "Unlike -ir verbs, -er verbs with present e->ie changes retain their regular stem in the preterite.",
      ruleExplanation: "-er verbs do not stem change in the preterite; entender uses its regular stem entend-: entendió.",
      ruleExplanationEs: "Los verbos en -er no sufren cambios de raíz en pretérito; entender mantiene su raíz regular: entendió."
    },
    {
      contrastPair: "Pretérito: Ortografía en Yo (-gar)",
      sentenceWithBlank: "Ayer yo [_____] la ropa en efectivo en la caja registradora.",
      englishMeaning: "Yesterday I paid for the clothes in cash at the cash register.",
      choices: ["pagué", "pagé", "pagó", "pago"],
      correct: "pagué",
      hint: "Consider which spelling preserves the hard /g/ sound before 'e' in the 1st person singular.",
      ruleExplanation: "Verbs ending in -gar change g -> gu before 'e' in the 'yo' preterite form to maintain the hard /g/ sound: pagué.",
      ruleExplanationEs: "Los verbos en -gar cambian g -> gu delante de 'e' en la forma yo del pretérito para mantener el sonido /g/: pagué."
    },
    {
      contrastPair: "Pretérito: Ortografía en Yo (-car)",
      sentenceWithBlank: "Yo [_____] un buzón para depositar la carta durante media hora.",
      englishMeaning: "I looked for a mailbox to drop off the letter for half an hour.",
      choices: ["busqué", "buscé", "buscó", "busco"],
      correct: "busqué",
      hint: "Identify the orthographic letter combination needed to represent the /k/ sound before the letter 'e'.",
      ruleExplanation: "Verbs ending in -car change c -> qu in the 'yo' preterite form to maintain the /k/ sound: busqué.",
      ruleExplanationEs: "Los verbos en -car cambian c -> qu en la forma yo del pretérito para mantener el sonido /k/: busqué."
    },
    {
      contrastPair: "Pretérito: Ortografía en Yo (-zar)",
      sentenceWithBlank: "Esta mañana yo [_____] a limpiar mi dormitorio muy temprano.",
      englishMeaning: "This morning I started to clean my bedroom very early.",
      choices: ["empecé", "empezé", "empezó", "empiezo"],
      correct: "empecé",
      hint: "Recall the Spanish spelling rule regarding the letter 'z' when followed by the vowel 'e' in preterite yo.",
      ruleExplanation: "Verbs ending in -zar change z -> c before 'e' in the 1st person singular preterite: empecé (Spanish avoids 'ze').",
      ruleExplanationEs: "Los verbos en -zar cambian z -> c delante de 'e' en la forma yo del pretérito: empecé (se evita la combinación 'ze')."
    },
    {
      contrastPair: "Pretérito: Doble Vocal Intervocálica (y)",
      sentenceWithBlank: "Ayer el dependiente [_____] la etiqueta del precio en el escaparate.",
      englishMeaning: "Yesterday the clerk read the price tag in the store window.",
      choices: ["leyó", "leió", "lee", "leyeron"],
      correct: "leyó",
      hint: "Notice what happens when an unaccented 'i' falls between two vowels in 3rd person singular preterite.",
      ruleExplanation: "When the preterite ending -ió is preceded by a vowel (le-ió), the unstressed 'i' changes to 'y': leyó.",
      ruleExplanationEs: "Cuando la terminación -ió va tras una vocal, la 'i' átona entre vocales cambia a 'y': leyó."
    },
    {
      contrastPair: "Pretérito: Doble Vocal Intervocálica (y)",
      sentenceWithBlank: "Los clientes no [_____] que los precios estuvieran tan rebajados.",
      englishMeaning: "The customers did not believe that the prices were so discounted.",
      choices: ["creyeron", "creieron", "creen", "creyeran"],
      correct: "creyeron",
      hint: "Look for the intervocalic 'y' spelling shift in the 3rd person plural of double-vowel verbs.",
      ruleExplanation: "In double-vowel verbs like creer, the 3rd person plural ending -ieron changes to -yeron: creyeron.",
      ruleExplanationEs: "En verbos con doble vocal como creer, la terminación -ieron de 3ª persona plural cambia a -yeron: creyeron."
    },
    {
      contrastPair: "Pretérito Reflexivo: Ropa (Probarse vs Probar)",
      sentenceWithBlank: "Mi hermana fue al probador y [_____] una chaqueta de lana gris.",
      englishMeaning: "My sister went to the fitting room and tried on a gray wool jacket.",
      choices: ["se probó", "probó", "se prueba", "le probó"],
      correct: "se probó",
      hint: "Trying on clothes on oneself requires the reflexive pronoun with the preterite form.",
      ruleExplanation: "Trying on clothes (*probarse*) is reflexive: 'se probó'. Non-reflexive 'probó' means to taste food or test something.",
      ruleExplanationEs: "Probarse ropa es reflexivo: 'se probó'. En cambio, 'probó' sin pronombre significa degustar o probar una cosa."
    },
    {
      contrastPair: "Pretérito Reflexivo: Verbo Sandalia (Vestirse)",
      sentenceWithBlank: "Para la boda de su primo, Roberto [_____] con un traje muy elegante.",
      englishMeaning: "For his cousin's wedding, Roberto got dressed in a very elegant suit.",
      choices: ["se vistió", "se vestió", "vistió", "se viste"],
      correct: "se vistió",
      hint: "Combine both the 3rd person reflexive pronoun and the sandal e->i stem change in the preterite.",
      ruleExplanation: "Vestirse requires both the reflexive pronoun 'se' and the sandal stem change (e -> i) in the 3rd person: se vistió.",
      ruleExplanationEs: "Vestirse combina el pronombre reflexivo 'se' con el cambio de raíz de sandalia (e -> i) en 3ª persona: se vistió."
    },
    {
      contrastPair: "Devolver vs Volver",
      sentenceWithBlank: "Tengo que [_____] esta camisa apretada a la tienda de ropa.",
      englishMeaning: "I have to return this tight shirt to the clothing store.",
      choices: ["devolver", "volver", "devolví", "vuelvo"],
      correct: "devolver",
      hint: "Choose between returning an object/merchandise versus a human physically returning to a location.",
      ruleExplanation: "Use 'devolver' to return an item or money to a place/store. Use 'volver' for a person returning physically.",
      ruleExplanationEs: "Usa 'devolver' para devolver un objeto o dinero a su lugar. Usa 'volver' para el regreso físico de una persona."
    },
    {
      contrastPair: "Pretérito vs Presente (-é vs -o)",
      sentenceWithBlank: "Ayer por la tarde yo [_____] una corbata de seda para mi padre.",
      englishMeaning: "Yesterday afternoon I bought a silk tie for my father.",
      choices: ["compré", "compro", "compró", "compras"],
      correct: "compré",
      hint: "Check the past time marker 'ayer por la tarde' to select the accented 1st person preterite ending.",
      ruleExplanation: "The past indicator 'ayer' triggers the preterite: regular -ar 1st person takes -é (compré), while -o (compro) is present.",
      ruleExplanationEs: "El marcador temporal de pasado 'ayer' exige pretérito: 1ª persona -é (compré); -o (compro) es presente."
    },
    {
      contrastPair: "Pretérito: Gemelos Irregulares (Ser / Ir)",
      sentenceWithBlank: "El sábado pasado mi familia y yo [_____] al centro comercial en autobús.",
      englishMeaning: "Last Saturday my family and I went to the mall by bus.",
      choices: ["fuimos", "íbamos", "vamos", "fueron"],
      correct: "fuimos",
      hint: "Identify the irregular preterite form shared by 'ser' and 'ir' for the 1st person plural.",
      ruleExplanation: "Ser and ir share identical forms in the preterite; for nosotros, the completed journey to a place uses 'fuimos'.",
      ruleExplanationEs: "Ser e ir comparten formas idénticas en pretérito; para nosotros, el viaje completado a un lugar usa 'fuimos'."
    }
  ],

  // UNIT 4: To Become, To Realize, Double Object Pronouns (se lo), Irregular Preterites
  4: [
    {
      contrastPair: "To Become (Ponerse vs Volverse vs Hacerse)",
      sentenceWithBlank: "Cuando el recepcionista perdió la reservación, el huésped se [_____] furioso.",
      englishMeaning: "When the receptionist lost the reservation, the guest became furious.",
      choices: ["puso", "volvió", "hizo", "llegó"],
      correct: "puso",
      hint: "A sudden, temporary emotional reaction uses the irregular u-stem preterite of ponerse.",
      ruleExplanation: "Use 'ponerse' for sudden, temporary, and involuntary changes in emotional or physical state.",
      ruleExplanationEs: "Usa 'ponerse' para cambios de estado emocional o físico rápidos, pasajeros e involuntarios."
    },
    {
      contrastPair: "To Become (Ponerse vs Volverse vs Hacerse)",
      sentenceWithBlank: "Mi perro se [_____] completamente loco cuando escucha truenos fuertes.",
      englishMeaning: "My dog becomes completely crazy when he hears loud thunder.",
      choices: ["vuelve", "pone", "hace", "llega"],
      correct: "vuelve",
      hint: "A drastic or extreme change in behavior ('completely crazy') uses volverse.",
      ruleExplanation: "Use 'volverse' for radical transformations or drastic changes in behavior or mental disposition.",
      ruleExplanationEs: "Usa 'volverse' para transformaciones extremas o cambios drásticos de conducta o estado mental."
    },
    {
      contrastPair: "To Become (Ponerse vs Volverse vs Hacerse)",
      sentenceWithBlank: "Después de estudiar diez años en la facultad, ella se [_____] cirujana.",
      englishMeaning: "After studying ten years in medical school, she became a surgeon.",
      choices: ["hizo", "puso", "volvió", "dio"],
      correct: "hizo",
      hint: "Becoming a profession through study and conscious effort uses hacerse.",
      ruleExplanation: "Use 'hacerse' for changes in profession, religion, or status requiring conscious effort, study, and time.",
      ruleExplanationEs: "Usa 'hacerse' para cambios de profesión o estatus que requieren esfuerzo consciente, estudio y tiempo."
    },
    {
      contrastPair: "To Realize (Darse cuenta vs Realizar)",
      sentenceWithBlank: "Solo me [_____] cuenta de que no tenía el pasaporte al llegar al aeropuerto.",
      englishMeaning: "I only realized that I didn't have my passport upon arriving at the airport.",
      choices: ["di", "realicé", "hice", "puse"],
      correct: "di",
      hint: "Mentally realizing a fact uses the reflexive idiom 'darse cuenta de' in 1st person preterite.",
      ruleExplanation: "Use 'darse cuenta de' to mentally realize or become aware of a fact ('me di cuenta').",
      ruleExplanationEs: "Usa 'darse cuenta de' para percatarse o darse cuenta mentalmente de un hecho ('me di cuenta')."
    },
    {
      contrastPair: "To Realize (Darse cuenta vs Realizar)",
      sentenceWithBlank: "El arquitecto [_____] su gran sueño de construir el hotel ecológico.",
      englishMeaning: "The architect fulfilled his great dream of building the eco-friendly hotel.",
      choices: ["realizó", "se dio cuenta de", "se puso", "se volvió"],
      correct: "realizó",
      hint: "Fulfilling or carrying out a dream or project uses the false cognate verb in 3rd person preterite.",
      ruleExplanation: "False cognate! 'Realizar' means to fulfill, carry out, or achieve a project or dream (to fulfill / achieve).",
      ruleExplanationEs: "¡Cognado falso! 'Realizar' significa cumplir, llevar a cabo o materializar un proyecto o sueño (to fulfill / achieve)."
    },
    {
      contrastPair: "Pronombres Dobles (se lo / se la)",
      sentenceWithBlank: "¿Le diste los billetes al turista? —Sí, ya [_____] di en el mostrador.",
      englishMeaning: "Did you give the tickets to the tourist? —Yes, I already gave them to him at the counter.",
      choices: ["se los", "le los", "les los", "se las"],
      correct: "se los",
      hint: "Replace 'le' before a 3rd person masculine plural direct object pronoun ('los billetes') to avoid 'le los'.",
      ruleExplanation: "Mandatory rule: When 'le' or 'les' appears before 'lo/la/los/las', it changes phonetically to 'se' ('se los', never 'le los').",
      ruleExplanationEs: "Regla obligatoria: Cuando 'le' o 'les' se encuentra antes de 'lo/la/los/las', cambia por fonética a 'se'."
    },
    {
      contrastPair: "Pronombres Dobles (se lo / se la)",
      sentenceWithBlank: "¿Nos puedes mostrar la escultura? —Sí, con gusto [_____] muestro ahora mismo.",
      englishMeaning: "Can you show us the sculpture? —Yes, gladly I will show it to you (plural) right now.",
      choices: ["se la", "nos la", "le la", "os lo"],
      correct: "se la",
      hint: "When answering 'ustedes', indirect 'les' shifts before feminine singular direct object 'la escultura'.",
      ruleExplanation: "'A ustedes' (indirect pronoun le/les) changes to 'se' before the direct object 'la' ('se la muestro').",
      ruleExplanationEs: "'A ustedes' (indirecto le/les) cambia a 'se' antes del objeto directo 'la' ('se la muestro')."
    },
    {
      contrastPair: "Posición de Pronombres",
      sentenceWithBlank: "Mamá tiene mi tarjeta de embarque y va a [_____] en el control de seguridad.",
      englishMeaning: "Mom has my boarding pass and is going to give it to me at security.",
      choices: ["dármela", "darle la", "darsela", "me la dar"],
      correct: "dármela",
      hint: "Attach Indirect ('me') + Direct ('la' for tarjeta) to the infinitive 'dar' with a written accent.",
      ruleExplanation: "When attaching two pronouns to the end of an infinitive, keep Indirect + Direct order and add a written accent: dármela.",
      ruleExplanationEs: "Al adjuntar dos pronombres al final de un infinitivo, se conserva el orden Indirecto + Directo y se añade tilde: dármela."
    },
    {
      contrastPair: "Pretérito Irregular Radical",
      sentenceWithBlank: "Ayer nosotros [_____] por toda la ciudad histórica durante tres horas.",
      englishMeaning: "Yesterday we walked throughout the historic city for three hours.",
      choices: ["anduvimos", "andamos", "anduvisteis", "andaron"],
      correct: "anduvimos",
      hint: "Andar uses an irregular u-stem ('anduv-') with unaccented preterite endings for 'nosotros'.",
      ruleExplanation: "The verb andar has the irregular preterite stem 'anduv-': anduvimos (no written accent).",
      ruleExplanationEs: "El verbo andar tiene raíz irregular 'anduv-' en pretérito: anduvimos (sin tilde)."
    },
    {
      contrastPair: "Pretérito Irregular Radical",
      sentenceWithBlank: "El conductor del taxi [_____] con mucho cuidado hacia el aeropuerto.",
      englishMeaning: "The taxi driver drove very carefully toward the airport.",
      choices: ["condujo", "condució", "conduje", "condujeron"],
      correct: "condujo",
      hint: "Verbs ending in -ducir use an irregular j-stem in 3rd person singular preterite without an accent.",
      ruleExplanation: "Verbs ending in -ducir have 'j' stems in the preterite: condujo (3rd person singular, no written accent).",
      ruleExplanationEs: "Los verbos en -ducir tienen raíz en 'j' en el pretérito: condujo (3ª pers. sing. sin tilde)."
    },
    {
      contrastPair: "To Become (Llegar a ser)",
      sentenceWithBlank: "Tras veinte años de esfuerzo en la aerolínea, nuestro tío [_____] piloto.",
      englishMeaning: "After twenty years of effort at the airline, our uncle eventually became a pilot.",
      choices: ["llegó a ser", "se puso", "se volvió", "se dio cuenta de"],
      correct: "llegó a ser",
      hint: "Gradual culmination of a long-term career ambition uses the three-word phrase.",
      ruleExplanation: "Use 'llegar a ser' for the culmination of a long journey, career, or ambition.",
      ruleExplanationEs: "Usa 'llegar a ser' para la culminación de una larga trayectoria o meta profesional."
    },
    {
      contrastPair: "Pronombres Dobles (me lo / te la)",
      sentenceWithBlank: "¿Te dio el agente tu pasaporte? —Sí, [_____] dio antes de abordar.",
      englishMeaning: "Did the agent give you your passport? —Yes, he gave it to me before boarding.",
      choices: ["me lo", "te lo", "se lo", "me la"],
      correct: "me lo",
      hint: "Indirect pronoun for 'yo' + masculine singular direct pronoun for 'el pasaporte'.",
      ruleExplanation: "Indirect 'me' precedes masculine singular direct 'lo' before the conjugated verb ('me lo dio').",
      ruleExplanationEs: "El indirecto 'me' precede al directo masculino singular 'lo' antes del verbo conjugado ('me lo dio')."
    },
    {
      contrastPair: "Pronombres Dobles (nos las)",
      sentenceWithBlank: "¿Quién les mostró las habitaciones a ustedes? —La recepcionista [_____] mostró.",
      englishMeaning: "Who showed you all the rooms? —The receptionist showed them to us.",
      choices: ["nos las", "se las", "nos los", "les las"],
      correct: "nos las",
      hint: "Indirect pronoun for 'nosotros' + feminine plural direct pronoun for 'las habitaciones'.",
      ruleExplanation: "'Nos' does not change to 'se' before 'las' — only 'le/les' changes to 'se'.",
      ruleExplanationEs: "'Nos' no cambia a 'se' delante de 'las'; solo 'le/les' cambia a 'se'."
    },
    {
      contrastPair: "Pretérito Irregular Radical (Estar)",
      sentenceWithBlank: "El verano pasado yo [_____] en un hotel pequeño cerca de la estación.",
      englishMeaning: "Last summer I was in a small hotel near the station.",
      choices: ["estuve", "estaba", "estuvo", "estoy"],
      correct: "estuve",
      hint: "1st person singular irregular u-stem preterite of estar (no written accent).",
      ruleExplanation: "Estar uses irregular stem 'estuv-' with unaccented '-e' in 'yo' preterite.",
      ruleExplanationEs: "Estar usa la raíz irregular 'estuv-' con '-e' sin tilde en la forma 'yo' del pretérito."
    },
    {
      contrastPair: "Pretérito Irregular Radical (Tener)",
      sentenceWithBlank: "Por la tormenta, los pasajeros [_____] que esperar tres horas en la puerta.",
      englishMeaning: "Because of the storm, the passengers had to wait three hours at the gate.",
      choices: ["tuvieron", "tenían", "tuvo", "tuvimos"],
      correct: "tuvieron",
      hint: "3rd person plural irregular u-stem preterite of tener.",
      ruleExplanation: "Tener uses irregular stem 'tuv-' + '-ieron' in 3rd person plural preterite.",
      ruleExplanationEs: "Tener usa la raíz irregular 'tuv-' + '-ieron' en 3ª persona plural del pretérito."
    },
    {
      contrastPair: "Pretérito Irregular Radical (Hacer)",
      sentenceWithBlank: "Ayer el botones [_____] todo lo posible para subir nuestras maletas.",
      englishMeaning: "Yesterday the bellhop did everything possible to bring up our suitcases.",
      choices: ["hizo", "hacía", "hice", "hicieron"],
      correct: "hizo",
      hint: "3rd person singular i-stem preterite of hacer changes 'c' to 'z' before 'o'.",
      ruleExplanation: "In 3rd person singular preterite, 'hacer' changes c -> z to keep the soft /s/ sound.",
      ruleExplanationEs: "En 3ª persona singular del pretérito, 'hacer' cambia c -> z para mantener el sonido suave."
    },
    {
      contrastPair: "Pretérito Irregular Radical (Querer)",
      sentenceWithBlank: "Yo [_____] cambiar mi asiento de ventanilla, pero el vuelo estaba lleno.",
      englishMeaning: "I tried to change my window seat, but the flight was full.",
      choices: ["quise", "quería", "quiso", "quisimos"],
      correct: "quise",
      hint: "1st person singular i-stem preterite of querer (no written accent).",
      ruleExplanation: "Querer uses irregular stem 'quis-' with unaccented '-e' in 1st person singular preterite.",
      ruleExplanationEs: "Querer usa la raíz irregular 'quis-' con '-e' sin tilde en 1ª persona singular."
    },
    {
      contrastPair: "Pretérito Irregular Radical (Venir)",
      sentenceWithBlank: "¿A qué hora [_____] ustedes de la excursión al museo?",
      englishMeaning: "At what time did you all come back from the museum excursion?",
      choices: ["vinieron", "venían", "vino", "vinimos"],
      correct: "vinieron",
      hint: "3rd person plural i-stem preterite of venir for 'ustedes'.",
      ruleExplanation: "Venir uses irregular stem 'vin-' + '-ieron' for ellos/ustedes in the preterite.",
      ruleExplanationEs: "Venir usa la raíz irregular 'vin-' + '-ieron' para ellos/ustedes en pretérito."
    },
    {
      contrastPair: "Pretérito Irregular Radical (Decir - J-stem)",
      sentenceWithBlank: "Las empleadas de la aduana nos [_____] que abriéramos la maleta.",
      englishMeaning: "The customs employees told us to open the suitcase.",
      choices: ["dijeron", "dijieron", "dijo", "decían"],
      correct: "dijeron",
      hint: "J-stem verbs drop the 'i' in the 3rd person plural ending (-eron).",
      ruleExplanation: "Decir uses j-stem 'dij-' and drops 'i' in 3rd person plural (never *dijieron*).",
      ruleExplanationEs: "Decir usa la raíz 'dij-' y omite la 'i' en 3ª persona plural (nunca *dijieron*)."
    },
    {
      contrastPair: "Pretérito Irregular Radical (Traer - J-stem)",
      sentenceWithBlank: "Mis amigos me [_____] recuerdos típicos de su viaje a Oaxaca.",
      englishMeaning: "My friends brought me typical souvenirs from their trip to Oaxaca.",
      choices: ["trajeron", "trajieron", "trajo", "traían"],
      correct: "trajeron",
      hint: "J-stem verb traer drops the 'i' in 3rd person plural preterite.",
      ruleExplanation: "Traer uses j-stem 'traj-' and takes '-eron' (without 'i') in 3rd person plural.",
      ruleExplanationEs: "Traer usa la raíz 'traj-' y toma '-eron' (sin 'i') en 3ª persona plural."
    },
    {
      contrastPair: "Pretérito Irregular Radical (Poder)",
      sentenceWithBlank: "Por suerte nosotros [_____] abordar el avión antes de que cerraran la puerta.",
      englishMeaning: "Luckily we managed to board the plane before they closed the gate.",
      choices: ["pudimos", "podíamos", "pudo", "pudieron"],
      correct: "pudimos",
      hint: "1st person plural u-stem preterite of poder.",
      ruleExplanation: "Poder uses irregular stem 'pud-' + '-imos' in 1st person plural preterite.",
      ruleExplanationEs: "Poder usa la raíz irregular 'pud-' + '-imos' en 1ª persona plural del pretérito."
    },
    {
      contrastPair: "Pretérito Irregular Radical (Poner)",
      sentenceWithBlank: "¿Dónde [_____] tú las llaves de la habitación del hotel?",
      englishMeaning: "Where did you put the keys to the hotel room?",
      choices: ["pusiste", "ponías", "puso", "puse"],
      correct: "pusiste",
      hint: "2nd person singular u-stem preterite of poner.",
      ruleExplanation: "Poner uses irregular stem 'pus-' + '-iste' for 'tú' in the preterite.",
      ruleExplanationEs: "Poner usa la raíz irregular 'pus-' + '-iste' para 'tú' en pretérito."
    }
  ],

  // UNIT 5: Pretérito vs Imperfecto, Indefinite vs Negative Words, Comparatives (Tan/Tanto vs Más/Menos)
  5: [
    {
      contrastPair: "Pretérito vs Imperfecto",
      sentenceWithBlank: "Cuando era niña, yo siempre [_____] los dibujos animados en el televisor.",
      englishMeaning: "When I was a little girl, I always used to watch cartoons on the television.",
      choices: ["veía", "vi", "veo", "vería"],
      correct: "veía",
      hint: "Think about whether this action was a completed one-time event or a recurring childhood habit.",
      ruleExplanation: "Childhood routine with 'siempre' expresses a habitual past action, requiring the imperfect form.",
      ruleExplanationEs: "La rutina en la niñez con 'siempre' expresa una acción habitual en el pasado, exigiendo el imperfecto."
    },
    {
      contrastPair: "Pretérito vs Imperfecto",
      sentenceWithBlank: "Ayer mi hermano [_____] una película de horror en el cine.",
      englishMeaning: "Yesterday my brother watched a horror movie at the movie theater.",
      choices: ["vio", "veía", "ve", "veían"],
      correct: "vio",
      hint: "Identify the time marker 'ayer' to determine whether this action was completed at a specific past point.",
      ruleExplanation: "Specific completed action in the past ('ayer') requires the preterite tense.",
      ruleExplanationEs: "Una acción completada en un momento específico ('ayer') requiere el tiempo pretérito."
    },
    {
      contrastPair: "Pretérito vs Imperfecto",
      sentenceWithBlank: "En aquellos tiempos, nosotros [_____] películas en la tienda de videos todos los viernes.",
      englishMeaning: "In those days, we used to rent movies at the video store every Friday.",
      choices: ["alquilábamos", "alquilamos", "alquilaron", "alquilaban"],
      correct: "alquilábamos",
      hint: "Look for recurring past frequency cues ('en aquellos tiempos', 'todos los viernes') and match the first person plural.",
      ruleExplanation: "Repetitive habitual past actions with 'en aquellos tiempos' and 'todos los viernes' use imperfect -ar ending (-ábamos).",
      ruleExplanationEs: "Las acciones habituales con 'en aquellos tiempos' y 'todos los viernes' usan imperfecto en -ábamos."
    },
    {
      contrastPair: "Pretérito vs Imperfecto (Irregulares: Ser)",
      sentenceWithBlank: "Cuando mi abuelo [_____] niño, no existían los teléfonos inteligentes.",
      englishMeaning: "When my grandfather was a boy, smartphones did not exist.",
      choices: ["era", "fue", "es", "sería"],
      correct: "era",
      hint: "Recur to the irregular imperfect paradigm of ser used to describe past background identity or childhood.",
      ruleExplanation: "Describing background conditions or age/identity in childhood uses the imperfect of ser.",
      ruleExplanationEs: "Describir condiciones de fondo o la niñez en el pasado usa el imperfecto de ser."
    },
    {
      contrastPair: "Pretérito vs Imperfecto (Irregulares: Ir)",
      sentenceWithBlank: "Cada verano, mi familia y yo [_____] a la playa en coche.",
      englishMeaning: "Every summer, my family and I used to go to the beach by car.",
      choices: ["íbamos", "fuimos", "vamos", "ibais"],
      correct: "íbamos",
      hint: "Pay attention to the habitual time marker 'cada verano' and the written accent on the nosotros form of ir.",
      ruleExplanation: "Recurring summer trips ('cada verano') express habitual past action, requiring the imperfect of ir with accent on 'í'.",
      ruleExplanationEs: "Viajes recurrentes ('cada verano') expresan hábito en el pasado, requiriendo el imperfecto de ir con tilde en la 'í'."
    },
    {
      contrastPair: "Pretérito vs Imperfecto (Haber)",
      sentenceWithBlank: "En los años noventa no [_____] tabletas electrónicas.",
      englishMeaning: "In the 1990s there were no electronic tablets.",
      choices: ["había", "hubo", "hay", "habían"],
      correct: "había",
      hint: "Remember that impersonal ongoing past existence in Spanish is always singular in this tense.",
      ruleExplanation: "Impersonal ongoing past existence ('there was / there were') uses the singular imperfect form.",
      ruleExplanationEs: "La existencia continua en el pasado ('había') se usa únicamente en forma singular."
    },
    {
      contrastPair: "Palabras Indefinidas vs Negativas",
      sentenceWithBlank: "¿Viste a [_____] conocido en el cine? No, no vi a nadie.",
      englishMeaning: "Did you see anyone you know at the cinema? No, I didn't see anyone.",
      choices: ["alguien", "nadie", "algo", "nada"],
      correct: "alguien",
      hint: "Notice that this question is in the affirmative before the negative reply appears.",
      ruleExplanation: "Affirmative questions asking about an unspecified person use the indefinite personal pronoun.",
      ruleExplanationEs: "Las preguntas afirmativas sobre personas usan el pronombre indefinido correspondiente."
    },
    {
      contrastPair: "Palabras Indefinidas vs Negativas",
      sentenceWithBlank: "No tengo [_____] en los bolsillos de mi chaqueta.",
      englishMeaning: "I have nothing in the pockets of my jacket.",
      choices: ["nada", "algo", "alguien", "nadie"],
      correct: "nada",
      hint: "Observe the negative verb 'no tengo' and consider whether you are referring to a person or a thing.",
      ruleExplanation: "Following a negative verb ('no tengo'), use the negative pronoun referring to inanimate things.",
      ruleExplanationEs: "Tras un verbo negado ('no tengo'), se usa el pronombre negativo para cosas inanimadas."
    },
    {
      contrastPair: "Doble Negación en Español",
      sentenceWithBlank: "[_____] compra periódicos impresos en la calle hoy en día.",
      englishMeaning: "Nobody buys printed newspapers on the street nowadays.",
      choices: ["Nadie", "Alguien", "Ninguno", "Nada"],
      correct: "Nadie",
      hint: "Determine which word functions as a negative personal subject placed directly before the verb.",
      ruleExplanation: "When a negative word precedes the verb as the grammatical subject, 'no' is omitted.",
      ruleExplanationEs: "Cuando la palabra negativa antecede al verbo como sujeto, se omite el 'no'."
    },
    {
      contrastPair: "Algún / Ningún (Apócope)",
      sentenceWithBlank: "No tengo [_____] libro electrónico en mi nueva tableta.",
      englishMeaning: "I do not have any e-book on my new tablet.",
      choices: ["ningún", "ninguno", "ninguna", "alguno"],
      correct: "ningún",
      hint: "Check the gender and number of 'libro' and remember how modifying adjectives change form before a masculine singular noun.",
      ruleExplanation: "Before a masculine singular noun ('libro'), the negative adjective shortens and adds a written accent.",
      ruleExplanationEs: "Delante de un sustantivo masculino singular ('libro'), el adjetivo negativo se apocopa con tilde."
    },
    {
      contrastPair: "También vs Tampoco",
      sentenceWithBlank: "Yo no uso las redes sociales y mi abuelo no las usa [_____].",
      englishMeaning: "I don't use social networks and my grandfather doesn't use them either.",
      choices: ["tampoco", "también", "nada", "nunca"],
      correct: "tampoco",
      hint: "Look at the preceding clause: when agreeing with a negative statement ('neither / not either'), select the proper negative adverb.",
      ruleExplanation: "To agree with a negative statement ('neither / not either'), use this negative adverb.",
      ruleExplanationEs: "Para concordar con una declaración negativa ('not either'), se usa este adverbio negativo."
    },
    {
      contrastPair: "Comparaciones de Igualdad (Tan vs Tanto)",
      sentenceWithBlank: "Un enfermero es [_____] importante como un médico en el hospital.",
      englishMeaning: "A nurse is as important as a doctor in the hospital.",
      choices: ["tan", "tanto", "tanta", "más"],
      correct: "tan",
      hint: "Identify the word following the blank ('importante'): adjectives require an invariant comparative modifier before 'como'.",
      ruleExplanation: "For comparisons of equality with adjectives or adverbs, use the invariant modifier before 'como'.",
      ruleExplanationEs: "Para comparaciones de igualdad con adjetivos o adverbios, se usa la forma invariable antes de 'como'."
    },
    {
      contrastPair: "Comparaciones de Igualdad (Concordancia de Tanto)",
      sentenceWithBlank: "El músico tiene [_____] instrumentos como el cantante.",
      englishMeaning: "The musician has as many instruments as the singer.",
      choices: ["tantos", "tan", "tanto", "tantas"],
      correct: "tantos",
      hint: "Match the gender and plural number of the noun 'instrumentos' when expressing 'as many... as'.",
      ruleExplanation: "When modifying a masculine plural noun ('instrumentos'), match gender and number before 'como'.",
      ruleExplanationEs: "Al modificar a un sustantivo masculino plural ('instrumentos'), concuerda en género y número antes de 'como'."
    },
    {
      contrastPair: "Comparaciones con Números",
      sentenceWithBlank: "Ese portátil de última generación cuesta [_____] quinientos dólares.",
      englishMeaning: "That latest-generation laptop costs more than five hundred dollars.",
      choices: ["más de", "más que", "tan", "como"],
      correct: "más de",
      hint: "When comparing numerical quantities or prices directly before a number, note the specific preposition needed instead of 'que'.",
      ruleExplanation: "When expressing comparative inequality with numerical quantities or figures, use this prepositional comparative.",
      ruleExplanationEs: "Al expresar desigualdad comparativa con cifras numéricas, se usa la preposición correspondiente."
    },
    {
      contrastPair: "Pretérito vs Imperfecto (Interrupción)",
      sentenceWithBlank: "Yo miraba mi serie favorita cuando de repente se [_____] la luz.",
      englishMeaning: "I was watching my favorite show when suddenly the power went out.",
      choices: ["cortó", "cortaba", "corta", "cortaría"],
      correct: "cortó",
      hint: "Identify the sudden interruption ('de repente') that cuts into the ongoing background action.",
      ruleExplanation: "An interrupting event that breaks an ongoing background action requires the preterite tense.",
      ruleExplanationEs: "Un evento que interrumpe una acción en progreso requiere el pretérito."
    },
    {
      contrastPair: "Pretérito vs Imperfecto (Simultaneidad con Mientras)",
      sentenceWithBlank: "Mientras mi papá [_____] el noticiero, mi mamá navegaba por internet.",
      englishMeaning: "While my dad was listening to the news, my mom was browsing the internet.",
      choices: ["escuchaba", "escuchó", "escucha", "escucharía"],
      correct: "escuchaba",
      hint: "Notice 'mientras' connecting two ongoing, simultaneous past actions without a defined completion boundary.",
      ruleExplanation: "Two simultaneous ongoing actions in the past linked by 'mientras' both use the imperfect.",
      ruleExplanationEs: "Dos acciones simultáneas en curso en el pasado unidas por 'mientras' usan el imperfecto."
    },
    {
      contrastPair: "Pretérito vs Imperfecto (Hora en el Pasado)",
      sentenceWithBlank: "Cuando empezó la película en el cine, [_____] las ocho de la noche.",
      englishMeaning: "When the movie started at the cinema, it was eight o'clock at night.",
      choices: ["eran", "fueron", "son", "serían"],
      correct: "eran",
      hint: "Recall that telling time in the past sets background context and takes the imperfect form of ser.",
      ruleExplanation: "Telling time in the past is treated as descriptive background condition and takes the imperfect of ser.",
      ruleExplanationEs: "Expresar la hora en el pasado es una descripción de fondo que requiere el imperfecto de ser."
    },
    {
      contrastPair: "Pretérito vs Imperfecto (Edad en el Pasado)",
      sentenceWithBlank: "Mi hermana [_____] diez años cuando recibió su primera tableta digital.",
      englishMeaning: "My sister was ten years old when she received her first digital tablet.",
      choices: ["tenía", "tuvo", "tiene", "tendría"],
      correct: "tenía",
      hint: "Stating someone's age during past events describes an ongoing condition, requiring the imperfect of tener.",
      ruleExplanation: "Describing age in the past expresses ongoing background state and uses the imperfect of tener.",
      ruleExplanationEs: "Expresar la edad en el pasado describe un estado continuo y usa el imperfecto de tener."
    },
    {
      contrastPair: "Pretérito vs Imperfecto (Irregulares: Ver)",
      sentenceWithBlank: "Todos los domingos, nosotros [_____] documentales de animales en el televisor.",
      englishMeaning: "Every Sunday, we used to watch animal documentaries on the television.",
      choices: ["veíamos", "vimos", "vemos", "veríamos"],
      correct: "veíamos",
      hint: "Examine the routine trigger 'todos los domingos' and apply the irregular imperfect ending for ver with nosotros.",
      ruleExplanation: "Habitual Sunday routines use the imperfect of ver, keeping the 'e' from the stem and adding -íamos.",
      ruleExplanationEs: "Las rutinas dominicales usan el imperfecto de ver, manteniendo la 'e' de la raíz con -íamos."
    },
    {
      contrastPair: "Pretérito vs Imperfecto (Estado Mental / Saber)",
      sentenceWithBlank: "El director de la película no [_____] qué final elegir para la historia.",
      englishMeaning: "The film director did not know which ending to choose for the story.",
      choices: ["sabía", "supo", "sabe", "sabrá"],
      correct: "sabía",
      hint: "Ongoing mental state ('didn't know') takes the imperfect, whereas the preterite of saber means 'found out'.",
      ruleExplanation: "An ongoing mental state in the past uses the imperfect of saber; in the preterite, saber means 'found out'.",
      ruleExplanationEs: "Un estado mental continuo usa el imperfecto de saber; en pretérito significa 'descubrió / se enteró'."
    },
    {
      contrastPair: "Palabras Indefinidas vs Negativas ('a' personal)",
      sentenceWithBlank: "Fui al festival de cine pero no conocí [_____] allí.",
      englishMeaning: "I went to the film festival but I didn't meet anyone there.",
      choices: ["a nadie", "a alguien", "nadie", "alguien"],
      correct: "a nadie",
      hint: "Remember that people acting as direct objects require the personal preposition along with the negative pronoun.",
      ruleExplanation: "When negative words referring to people act as direct objects, the personal 'a' is required.",
      ruleExplanationEs: "Cuando las palabras negativas sobre personas funcionan como objeto directo, requieren la 'a' personal."
    },
    {
      contrastPair: "Doble Negación (Conjunción Correlativa Ni... Ni)",
      sentenceWithBlank: "Ese teléfono viejo no tiene [_____] cámara ni pantalla táctil.",
      englishMeaning: "That old phone has neither a camera nor a touch screen.",
      choices: ["ni", "o", "tan", "más"],
      correct: "ni",
      hint: "Notice the correlative pair used to deny both elements: 'neither... nor'.",
      ruleExplanation: "The correlative negative conjunction 'ni... ni' coordinates multiple negative items following a negated verb.",
      ruleExplanationEs: "La conjunción correlativa 'ni... ni' coordina elementos negativos tras un verbo negado."
    },
    {
      contrastPair: "Algún vs Ningún (Concordancia Femenina)",
      sentenceWithBlank: "¿Tienes [_____] pregunta sobre la contraseña de la red Wi-Fi?",
      englishMeaning: "Do you have any question about the Wi-Fi network password?",
      choices: ["alguna", "algún", "ningún", "ninguno"],
      correct: "alguna",
      hint: "Look at the noun 'pregunta': it is feminine singular, and the clause is an affirmative inquiry.",
      ruleExplanation: "In an affirmative question with a feminine singular noun ('pregunta'), use the feminine indefinite adjective.",
      ruleExplanationEs: "En una pregunta afirmativa con sustantivo femenino singular ('pregunta'), se usa 'alguna'."
    },
    {
      contrastPair: "Algún vs Ningún (Apócope Afirmativo)",
      sentenceWithBlank: "¿Conoces [_____] sitio web confiable para descargar podcasts?",
      englishMeaning: "Do you know any reliable website to download podcasts?",
      choices: ["algún", "alguno", "ningún", "ninguno"],
      correct: "algún",
      hint: "Consider the affirmative context and apply apocopation before the masculine singular noun 'sitio'.",
      ruleExplanation: "Before a masculine singular noun in an affirmative question, 'alguno' shortens to 'algún' with a written accent.",
      ruleExplanationEs: "Antes de un sustantivo masculino singular en contexto afirmativo, 'alguno' se apocopa a 'algún'."
    },
    {
      contrastPair: "Comparaciones de Igualdad (Concordancia Femenina de Tanto)",
      sentenceWithBlank: "La diseñadora gráfica tiene [_____] paciencia como la arquitecta.",
      englishMeaning: "The graphic designer has as much patience as the architect.",
      choices: ["tanta", "tanto", "tan", "tantas"],
      correct: "tanta",
      hint: "Match the gender and singular number of the noun 'paciencia' when stating 'as much... as'.",
      ruleExplanation: "When modifying a feminine singular noun ('paciencia'), 'tanto' agrees in gender and number before 'como'.",
      ruleExplanationEs: "Al modificar un sustantivo femenino singular ('paciencia'), concuerda en género y número antes de 'como'."
    },
    {
      contrastPair: "Comparaciones de Igualdad con Verbos (Tanto Como)",
      sentenceWithBlank: "Ese teléfono inteligente cuesta [_____] una computadora portátil moderna.",
      englishMeaning: "That smartphone costs as much as a modern laptop.",
      choices: ["tanto como", "tan como", "más de", "menos de"],
      correct: "tanto como",
      hint: "When comparing the action of a verb directly without an intervening adjective or noun, use the fixed comparative unit.",
      ruleExplanation: "Comparing verb action directly uses the unchanging phrase 'tanto como' immediately after the verb.",
      ruleExplanationEs: "Comparar directamente la acción de un verbo usa la locución invariable 'tanto como' tras el verbo."
    },
    {
      contrastPair: "Comparaciones Irregulares (Mejor / Peor)",
      sentenceWithBlank: "En mi opinión, la primera temporada fue mucho [_____] que la segunda.",
      englishMeaning: "In my opinion, the first season was much better than the second.",
      choices: ["mejor", "más buena", "tan buena", "bien"],
      correct: "mejor",
      hint: "Spanish uses a single irregular comparative word for 'better' instead of combining 'más' with 'bueno'.",
      ruleExplanation: "The irregular comparative of 'bueno' is 'mejor' (never *'más bueno'* for quality).",
      ruleExplanationEs: "El comparativo irregular de 'bueno' es 'mejor' (nunca *'más bueno'* para calidad)."
    },
    {
      contrastPair: "Comparaciones Irregulares (Mayor / Menor)",
      sentenceWithBlank: "Mi hermano tiene 20 años y yo tengo 15; él es cinco años [_____] que yo.",
      englishMeaning: "My brother is 20 years old and I am 15; he is five years older than I am.",
      choices: ["mayor", "más viejo", "más grande", "menor"],
      correct: "mayor",
      hint: "When comparing human age ('older'), Spanish uses a dedicated irregular comparative adjective rather than 'más viejo'.",
      ruleExplanation: "To express 'older' when referring to people's ages, use the irregular comparative 'mayor'.",
      ruleExplanationEs: "Para expresar mayor edad entre personas ('older'), se usa el comparativo irregular 'mayor'."
    }
  ],
  6: [
    {
      contrastPair: "Imperfecto (Descripción) vs. Pretérito (Evento)",
      sentenceWithBlank: "La casa de mi niñez [_____] azul con una puerta verde.",
      englishMeaning: "My childhood house was blue with a green door.",
      choices: ["era", "fue", "sea", "está"],
      correct: "era",
      hint: "Describing ongoing physical characteristics of a place in the past calls for the descriptive past tense.",
      ruleExplanation: "Use the imperfect ('era') to describe physical appearance, qualities, and background settings in the past.",
      ruleExplanationEs: "Usa el imperfecto ('era') para describir la apariencia física, cualidades y escenarios de fondo en el pasado."
    },
    {
      contrastPair: "Imperfecto (Fondo) vs. Pretérito (Interrupción)",
      sentenceWithBlank: "Yo estaba en la tienda. De repente, los melones [_____] al suelo.",
      englishMeaning: "I was in the store. Suddenly, the melons fell to the floor.",
      choices: ["se cayeron", "se caían", "se caen", "cayeron"],
      correct: "se cayeron",
      hint: "The marker 'de repente' signals a sudden, completed interrupting event in the past.",
      ruleExplanation: "Sudden or interrupting events triggered by 'de repente' or 'de pronto' require the preterite ('se cayeron').",
      ruleExplanationEs: "Los eventos repentinos o que interrumpen, introducidos por 'de repente' o 'de pronto', requieren el pretérito ('se cayeron')."
    },
    {
      contrastPair: "Imperfecto (Habitual) vs. Pretérito (Evento Único)",
      sentenceWithBlank: "Cuando cumplí 15 años, mis padres me [_____] una gran fiesta.",
      englishMeaning: "When I turned 15, my parents threw me a big party.",
      choices: ["hicieron", "hacían", "hice", "hacen"],
      correct: "hicieron",
      hint: "Turning 15 happened once as a specific completed milestone event.",
      ruleExplanation: "A single completed celebration at a specific moment uses the preterite ('hicieron').",
      ruleExplanationEs: "Una celebración única y completada en un momento específico usa el pretérito ('hicieron')."
    },
    {
      contrastPair: "Imperfecto (Habitual) vs. Pretérito (Completado)",
      sentenceWithBlank: "Cuando éramos jóvenes, siempre nos [_____] en las fiestas.",
      englishMeaning: "When we were young, we always used to have fun at parties.",
      choices: ["divertíamos", "divertimos", "divertí", "divertían"],
      correct: "divertíamos",
      hint: "The cue 'siempre' paired with 'cuando éramos jóvenes' points to a repeated past habit.",
      ruleExplanation: "Habitual or repeated actions in the past ('siempre') take the imperfect ('nos divertíamos').",
      ruleExplanationEs: "Las acciones habituales o repetidas en el pasado ('siempre') llevan el imperfecto ('nos divertíamos')."
    },
    {
      contrastPair: "Imperfecto + Imperfecto (Acciones Simultáneas)",
      sentenceWithBlank: "Mis hermanos y yo tomábamos refrescos mientras los adultos [_____] champán.",
      englishMeaning: "My siblings and I were drinking sodas while the adults were drinking champagne.",
      choices: ["bebían", "bebieron", "beben", "bebía"],
      correct: "bebían",
      hint: "Two actions happening at the exact same time with 'mientras' both use the ongoing past tense.",
      ruleExplanation: "Simultaneous ongoing actions connected by 'mientras' both use the imperfect ('tomábamos... bebían').",
      ruleExplanationEs: "Dos acciones simultáneas en progreso conectadas por 'mientras' usan el imperfecto ('tomábamos... bebían')."
    },
    {
      contrastPair: "Pretérito + Pretérito (Acciones Consecutivas)",
      sentenceWithBlank: "En la fiesta de cumpleaños, primero rompimos la piñata y luego [_____] pastel.",
      englishMeaning: "At the birthday party, first we broke the piñata and then we ate cake.",
      choices: ["comimos", "comíamos", "comieron", "comemos"],
      correct: "comimos",
      hint: "Sequential events marked by 'primero... y luego...' tell the order of completed actions.",
      ruleExplanation: "A sequence of completed events ('primero... luego...') uses the preterite for each step ('rompimos... comimos').",
      ruleExplanationEs: "Una secuencia de eventos completados ('primero... luego...') usa el pretérito en cada paso ('rompimos... comimos')."
    },
    {
      contrastPair: "Imperfecto (En Curso) + Pretérito (Interrupción)",
      sentenceWithBlank: "Nuestra prima bailaba con mi hermano cuando su novio [_____] a la fiesta.",
      englishMeaning: "Our cousin was dancing with my brother when her boyfriend arrived at the party.",
      choices: ["llegó", "llegaba", "llega", "llegaron"],
      correct: "llegó",
      hint: "Dancing was already in progress when a single arrival interrupted the scene.",
      ruleExplanation: "The ongoing background action uses imperfect ('bailaba'), while the interrupting action uses preterite ('llegó').",
      ruleExplanationEs: "La acción en progreso usa el imperfecto ('bailaba'), mientras que la acción que interrumpe usa el pretérito ('llegó')."
    },
    {
      contrastPair: "Imperfecto (Hora / Fondo) vs. Pretérito",
      sentenceWithBlank: "[_____] las diez de la mañana cuando comenzó la graduación en la plaza.",
      englishMeaning: "It was ten in the morning when the graduation began in the plaza.",
      choices: ["Eran", "Fueron", "Son", "Estaban"],
      correct: "Eran",
      hint: "Telling what time it was as background information in the past always uses the descriptive past.",
      ruleExplanation: "Telling time in the past always uses the imperfect of 'ser' ('Era la una' / 'Eran las diez').",
      ruleExplanationEs: "Decir la hora en el pasado siempre usa el imperfecto de 'ser' ('Era la una' / 'Eran las diez')."
    },
    {
      contrastPair: "Imperfecto (Edad) vs. Pretérito",
      sentenceWithBlank: "Cuando mis padres se casaron hace 25 años, ellos [_____] 26 años solamente.",
      englishMeaning: "When my parents got married 25 years ago, they were only 26 years old.",
      choices: ["tenían", "tuvieron", "tienen", "tendrán"],
      correct: "tenían",
      hint: "Stating someone's age as background context in the past requires the imperfect.",
      ruleExplanation: "Age in the past is background description and uses the imperfect ('tenían 26 años').",
      ruleExplanationEs: "La edad en el pasado es una descripción de fondo y usa el imperfecto ('tenían 26 años')."
    },
    {
      contrastPair: "Imperfecto (Clima de Fondo) vs. Pretérito",
      sentenceWithBlank: "Esa mañana [_____] buen tiempo, pero de repente empezó a llover.",
      englishMeaning: "That morning the weather was nice, but suddenly it started to rain.",
      choices: ["hacía", "hizo", "hace", "hará"],
      correct: "hacía",
      hint: "Describing the weather as the initial setting before something sudden happens uses the imperfect.",
      ruleExplanation: "Background weather descriptions in the past use the imperfect ('hacía buen tiempo').",
      ruleExplanationEs: "Las descripciones de fondo sobre el clima en el pasado usan el imperfecto ('hacía buen tiempo')."
    },
    {
      contrastPair: "Imperfecto (En Progreso) vs. Pretérito (Fin de Acción)",
      sentenceWithBlank: "El novio se [_____] poniendo celoso hasta que yo le expliqué la situación.",
      englishMeaning: "The groom was getting jealous until I explained the situation to him.",
      choices: ["estaba", "estuvo", "está", "estará"],
      correct: "estaba",
      hint: "The ongoing progressive state lasted up until another completed action interrupted it.",
      ruleExplanation: "An ongoing progressive state ('estaba poniendo') pairs with the preterite ('expliqué') that ends or interrupts it.",
      ruleExplanationEs: "Un estado progresivo en curso ('estaba poniendo') se combina con el pretérito ('expliqué') que lo interrumpe o termina."
    },
    {
      contrastPair: "Pretérito (Aniversario Único) vs. Imperfecto (Costumbre)",
      sentenceWithBlank: "En su aniversario de oro el año pasado, Marco [_____] un brindis con champán.",
      englishMeaning: "On their golden anniversary last year, Marco made a toast with champagne.",
      choices: ["hizo", "hacía", "hace", "hará"],
      correct: "hizo",
      hint: "The phrase 'el año pasado' and a one-time 50th anniversary point to a single completed event.",
      ruleExplanation: "A single completed action at a specific past event ('el año pasado') uses the preterite ('hizo').",
      ruleExplanationEs: "Una acción única completada en un evento pasado específico ('el año pasado') usa el pretérito ('hizo')."
    },
    {
      contrastPair: "Imperfecto (Costumbre) vs. Pretérito (Evento Único)",
      sentenceWithBlank: "Todos los años ellos [_____] juntos con la canción de su boda.",
      englishMeaning: "Every year they used to dance together to their wedding song.",
      choices: ["bailaban", "bailaron", "bailan", "bailó"],
      correct: "bailaban",
      hint: "The time marker 'todos los años' indicates a repeated tradition over time.",
      ruleExplanation: "Repeated annual habits ('todos los años') require the imperfect ('bailaban').",
      ruleExplanationEs: "Los hábitos anuales repetidos ('todos los años') requieren el imperfecto ('bailaban')."
    },
    {
      contrastPair: "Pretérito (Serie Rápida) vs. Imperfecto",
      sentenceWithBlank: "Mi tío la salvó antes de tocar el piso, la levantó y la [_____] girar por un momento.",
      englishMeaning: "My uncle caught her before she touched the floor, lifted her up, and twirled her for a moment.",
      choices: ["hizo", "hacía", "hace", "hicieron"],
      correct: "hizo",
      hint: "This is the third action in a rapid sequence of completed events.",
      ruleExplanation: "Each completed step in a chronological chain of events uses the preterite ('salvó... levantó... hizo').",
      ruleExplanationEs: "Cada paso completado en una cadena cronológica de eventos usa el pretérito ('salvó... levantó... hizo')."
    },
    {
      contrastPair: "Imperfecto + Imperfecto (Descripción Simultánea)",
      sentenceWithBlank: "La banda tocaba música tradicional y mis tíos se [_____] nostálgicos.",
      englishMeaning: "The band was playing traditional music and my aunt and uncle were feeling nostalgic.",
      choices: ["sentían", "sintieron", "sienten", "sentía"],
      correct: "sentían",
      hint: "Both the music and the emotional state were happening simultaneously in the background.",
      ruleExplanation: "Two simultaneous ongoing states or actions joined by 'y' both use the imperfect ('tocaba... se sentían').",
      ruleExplanationEs: "Dos acciones o estados simultáneos en progreso unidos por 'y' usan el imperfecto ('tocaba... se sentían')."
    },
    {
      contrastPair: "Pretérito (Llegada) vs. Imperfecto",
      sentenceWithBlank: "Cuando [_____] a la fiesta, inmediatamente me fijé en las velas y los globos.",
      englishMeaning: "When I arrived at the party, I immediately noticed the candles and the balloons.",
      choices: ["llegué", "llegaba", "llego", "llegó"],
      correct: "llegué",
      hint: "Arriving and immediately noticing something are consecutive completed actions for 'yo'.",
      ruleExplanation: "Consecutive completed actions in the first person singular ('yo') use the preterite ('llegué... me fijé').",
      ruleExplanationEs: "Las acciones consecutivas completadas en primera persona singular ('yo') usan el pretérito ('llegué... me fijé')."
    },
    {
      contrastPair: "Acciones Simultáneas (Mientras + Imperfecto)",
      sentenceWithBlank: "Mientras la banda tocaba salsa, los invitados [_____] bocadillos y refrescos.",
      englishMeaning: "While the band was playing salsa, the guests were eating appetizers and sodas.",
      choices: ["comían", "comieron", "comen", "comió"],
      correct: "comían",
      hint: "Two ongoing background activities happening at the same time in the past.",
      ruleExplanation: "Simultaneous ongoing actions in the past ('mientras') both take the imperfect tense.",
      ruleExplanationEs: "Las acciones simultáneas en progreso en el pasado ('mientras') llevan el imperfecto en ambas cláusulas."
    },
    {
      contrastPair: "Interrupción Repentina (De repente + Pretérito)",
      sentenceWithBlank: "Estábamos cortando el pastel cuando, de repente, [_____] la alarma del salón.",
      englishMeaning: "We were cutting the cake when, suddenly, the hall alarm rang.",
      choices: ["sonó", "sonaba", "suena", "sonaron"],
      correct: "sonó",
      hint: "The cue 'de repente' signals a sudden interrupting event.",
      ruleExplanation: "An event that suddenly interrupts an ongoing background action uses the preterite.",
      ruleExplanationEs: "Un evento repentino que interrumpe una acción en curso usa el pretérito."
    },
    {
      contrastPair: "Secuencia Rápida (Primero / Luego / Entonces)",
      sentenceWithBlank: "Primero brindamos con la familia y luego [_____] la piñata en el jardín.",
      englishMeaning: "First we toasted with the family and then we broke the piñata in the garden.",
      choices: ["rompimos", "rompíamos", "rompemos", "rompieron"],
      correct: "rompimos",
      hint: "Sequential markers 'primero' and 'luego' narrate completed steps for 'nosotros'.",
      ruleExplanation: "Series of completed sequential events ('primero... luego') take the preterite.",
      ruleExplanationEs: "Una serie de eventos secuenciales completados ('primero... luego') lleva el pretérito."
    },
    {
      contrastPair: "Descripción de Fondo (Hora en el Pasado)",
      sentenceWithBlank: "[_____] las nueve de la noche cuando empezaron los fuegos artificiales.",
      englishMeaning: "It was nine o'clock at night when the fireworks started.",
      choices: ["Eran", "Fueron", "Son", "Serán"],
      correct: "Eran",
      hint: "Telling clock time in the past always serves as background description.",
      ruleExplanation: "Clock time in the past is always expressed with the imperfect ('Eran las...').",
      ruleExplanationEs: "La hora en el pasado siempre se expresa con el imperfecto ('Eran las...')."
    },
    {
      contrastPair: "Verbo Reflexivo en Pretérito (Caerse)",
      sentenceWithBlank: "El mesero tropezó con la alfombra y [_____] delante de todos los invitados.",
      englishMeaning: "The waiter tripped on the rug and fell down in front of all the guests.",
      choices: ["se cayó", "se caía", "cayó", "se cae"],
      correct: "se cayó",
      hint: "Combine the 3rd person reflexive pronoun with the completed preterite event (watch the intervocalic 'y').",
      ruleExplanation: "'Caerse' (to fall down) uses reflexive 'se' and changes unstressed 'i' to 'y' in 3rd person preterite.",
      ruleExplanationEs: "'Caerse' usa el pronombre reflexivo 'se' y cambia la 'i' átona a 'y' en 3ª persona del pretérito."
    },
    {
      contrastPair: "Cambio Emocional en Pretérito (Ponerse celoso)",
      sentenceWithBlank: "En la fiesta, Marcos [_____] celoso cuando vio bailar a su novia con otro chico.",
      englishMeaning: "At the party, Marcos became jealous when he saw his girlfriend dance with another guy.",
      choices: ["se puso", "se ponía", "puso", "se pone"],
      correct: "se puso",
      hint: "A sudden emotional reaction at a specific moment uses the irregular reflexive preterite.",
      ruleExplanation: "Sudden onset of an emotion ('became jealous') takes the preterite of 'ponerse'.",
      ruleExplanationEs: "El inicio repentino de una emoción ('se puso celoso') usa el pretérito de 'ponerse'."
    },
    {
      contrastPair: "Acción Habitual vs. Evento Único (Vestirse de blanco)",
      sentenceWithBlank: "El día de su boda, la novia [_____] de blanco y caminó hacia el altar.",
      englishMeaning: "On her wedding day, the bride dressed in white and walked toward the altar.",
      choices: ["se vistió", "se vestía", "se viste", "vistió"],
      correct: "se vistió",
      hint: "A specific single-day event with a sandal e->i stem change and reflexive pronoun.",
      ruleExplanation: "A completed single event ('el día de su boda') uses the reflexive sandal preterite.",
      ruleExplanationEs: "Un evento único completado ('el día de su boda') usa el pretérito reflexivo con cambio e->i."
    },
    {
      contrastPair: "Imperfecto Habitual vs. Pretérito (Divertirse)",
      sentenceWithBlank: "Cuando éramos niños, siempre nos [_____] muchísimo en los bautizos familiares.",
      englishMeaning: "When we were children, we always used to have a lot of fun at family baptisms.",
      choices: ["divertíamos", "divertimos", "divertiremos", "divierten"],
      correct: "divertíamos",
      hint: "The cue 'cuando éramos niños' and 'siempre' signal a habitual childhood routine.",
      ruleExplanation: "Habitual past experiences ('siempre', 'cuando éramos niños') use the imperfect.",
      ruleExplanationEs: "Las experiencias habituales de la niñez ('siempre', 'cuando éramos niños') usan el imperfecto."
    },
    {
      contrastPair: "Testigo e Interrupción (Ver en Pretérito)",
      sentenceWithBlank: "Mientras el ladrón salía por la puerta, el testigo lo [_____] claramente.",
      englishMeaning: "While the thief was leaving through the door, the witness saw him clearly.",
      choices: ["vio", "veía", "ve", "vieron"],
      correct: "vio",
      hint: "The thief's exit is ongoing background; the witness's sudden sighting is a completed point.",
      ruleExplanation: "A specific completed observation interrupting an ongoing movement uses the preterite of 'ver'.",
      ruleExplanationEs: "Una observación puntual completada que coincide con una acción en curso usa el pretérito de 'ver'."
    },
    {
      contrastPair: "Hito Completado (Cumplir años)",
      sentenceWithBlank: "El sábado pasado mi hermana [_____] quince años y celebramos una quinceañera.",
      englishMeaning: "Last Saturday my sister turned fifteen and we celebrated a quinceañera.",
      choices: ["cumplió", "cumplía", "cumple", "cumplieron"],
      correct: "cumplió",
      hint: "Reaching a specific birthday on 'el sábado pasado' is a completed milestone.",
      ruleExplanation: "Turning a specific age on a completed date uses the preterite of 'cumplir'.",
      ruleExplanationEs: "Cumplir años en una fecha específica completada usa el pretérito de 'cumplir'."
    }
  ],
  7: [
    {
      contrastPair: "Estar: Imperfecto (Estado) vs. Pretérito (Inicio)",
      sentenceWithBlank: "Mamá [_____] enojada cuando le dimos una fiesta sorpresa.",
      englishMeaning: "Mom got angry when we gave her a surprise party.",
      choices: ["estuvo", "estaba", "está", "estarán"],
      correct: "estuvo",
      hint: "Here the verb expresses the sudden onset ('got angry') triggered by a specific event.",
      ruleExplanation: "In the preterite, 'estar' expresses the onset or change into a state ('got/became angry').",
      ruleExplanationEs: "En el pretérito, 'estar' expresa el inicio o cambio hacia un estado ('se puso/estuvo enojada')."
    },
    {
      contrastPair: "Sentirse: Pretérito (Inicio) vs. Imperfecto (En Progreso)",
      sentenceWithBlank: "El abuelo se [_____] mareado en su fiesta de 90 años y lo llevamos al doctor.",
      englishMeaning: "Grandfather got dizzy at his 90th birthday party and we took him to the doctor.",
      choices: ["sintió", "sentía", "siente", "sentí"],
      correct: "sintió",
      hint: "A sudden onset of a physical symptom during a specific event takes the preterite.",
      ruleExplanation: "Use the preterite of 'sentirse' ('se sintió') for the onset of an emotion or physical condition.",
      ruleExplanationEs: "Usa el pretérito de 'sentirse' ('se sintió') para el inicio de una emoción o condición física."
    },
    {
      contrastPair: "Ponerse: Imperfecto (Habitual) vs. Pretérito (Cambio)",
      sentenceWithBlank: "Mi amigo se [_____] emocionado cada Día de San Patricio porque le encantaba el color verde.",
      englishMeaning: "My friend would get excited every St. Patrick's Day because he loved the color green.",
      choices: ["ponía", "puso", "pone", "pondrá"],
      correct: "ponía",
      hint: "The cue 'cada Día de San Patricio' indicates a repeated emotional reaction every year.",
      ruleExplanation: "Habitual or repeated emotional reactions use the imperfect ('se ponía'), even with 'ponerse'.",
      ruleExplanationEs: "Las reacciones emocionales habituales o repetidas usan el imperfecto ('se ponía'), incluso con 'ponerse'."
    },
    {
      contrastPair: "Ponerse: Pretérito (Cambio Único) vs. Imperfecto",
      sentenceWithBlank: "Ella se [_____] nerviosa antes de invitar al chico guapo a la fiesta.",
      englishMeaning: "She got nervous before inviting the handsome boy to the party.",
      choices: ["puso", "ponía", "pone", "pusieron"],
      correct: "puso",
      hint: "This describes a one-time emotional shift right before a specific moment.",
      ruleExplanation: "A single change of emotion ('got nervous') uses the preterite of 'ponerse' ('se puso').",
      ruleExplanationEs: "Un cambio único de emoción ('se puso nerviosa') usa el pretérito de 'ponerse'."
    },
    {
      contrastPair: "Aburrirse: Pretérito vs. Imperfecto",
      sentenceWithBlank: "Él no se aburrió en la fiesta porque era raro; siempre se [_____] en fiestas sin música.",
      englishMeaning: "He didn't get bored at the party, which was strange; he was always bored at parties without music.",
      choices: ["aburría", "aburrió", "aburre", "aburrían"],
      correct: "aburría",
      hint: "The adverb 'siempre' signals a habitual past emotional pattern.",
      ruleExplanation: "Use the imperfect ('se aburría') for recurring emotional states in the past.",
      ruleExplanationEs: "Usa el imperfecto ('se aburría') para estados emocionales recurrentes en el pasado."
    },
    {
      contrastPair: "Tener (Estado Físico): Pretérito vs. Imperfecto",
      sentenceWithBlank: "Cuando vimos la cena de Navidad, de pronto todos [_____] mucha hambre.",
      englishMeaning: "When we saw the Christmas dinner, suddenly we all got very hungry.",
      choices: ["tuvimos", "teníamos", "tenemos", "tuvo"],
      correct: "tuvimos",
      hint: "The marker 'de pronto' shows the sudden onset of hunger upon seeing the food.",
      ruleExplanation: "With 'de pronto', 'tener hambre' in the preterite ('tuvimos') expresses suddenly becoming hungry.",
      ruleExplanationEs: "Con 'de pronto', 'tener hambre' en pretérito ('tuvimos') expresa el inicio repentino del hambre."
    },
    {
      contrastPair: "Tener (Estado Físico): Imperfecto de Fondo",
      sentenceWithBlank: "Eran las Navidades, pero [_____] calor porque vivíamos en Centroamérica.",
      englishMeaning: "It was Christmastime, but we were hot because we were living in Central America.",
      choices: ["teníamos", "tuvimos", "tenemos", "tenía"],
      correct: "teníamos",
      hint: "Ongoing physical condition as background explanation uses the descriptive past.",
      ruleExplanation: "Ongoing physical conditions without a sudden onset use the imperfect ('teníamos calor').",
      ruleExplanationEs: "Las condiciones físicas continuas sin inicio repentino usan el imperfecto ('teníamos calor')."
    },
    {
      contrastPair: "Conocer: Imperfecto (Conocía) vs. Pretérito (Conocí)",
      sentenceWithBlank: "Yo ya [_____] a muchas personas en la fiesta, pero conocí a una nueva empleada.",
      englishMeaning: "I already knew many people at the party, but I met a new employee.",
      choices: ["conocía", "conocí", "conozco", "conoció"],
      correct: "conocía",
      hint: "The word 'ya' (already) indicates being acquainted with people before the event.",
      ruleExplanation: "In the imperfect, 'conocer' ('conocía') means 'was acquainted with / already knew'; in the preterite ('conocí'), it means 'met for the first time'.",
      ruleExplanationEs: "En imperfecto, 'conocía' significa que ya trataba o sabía de alguien; en pretérito ('conocí'), significa conocer por primera vez."
    },
    {
      contrastPair: "Conocer: Pretérito (Primera Vez) vs. Imperfecto",
      sentenceWithBlank: "Fui a una fiesta el sábado y [_____] a una nueva empleada de nuestro trabajo.",
      englishMeaning: "I went to a party on Saturday and met a new employee from our job.",
      choices: ["conocí", "conocía", "conozco", "conoció"],
      correct: "conocí",
      hint: "Meeting someone for the first time at a specific Saturday party uses the completed past.",
      ruleExplanation: "To express 'met (for the first time)', use the preterite of 'conocer' ('conocí').",
      ruleExplanationEs: "Para expresar que conociste a alguien por primera vez, usa el pretérito ('conocí')."
    },
    {
      contrastPair: "Saber: Imperfecto (Sabía) vs. Pretérito (Supe)",
      sentenceWithBlank: "No lo sabía antes, pero lo [_____] cuando alguien me invitó a su casa.",
      englishMeaning: "I didn't know before, but I found out when someone invited me to his house.",
      choices: ["supe", "sabía", "sé", "supo"],
      correct: "supe",
      hint: "Discovering or finding out a fact at a specific moment uses the preterite.",
      ruleExplanation: "In the preterite, 'saber' ('supe') means 'found out / discovered', whereas imperfect ('sabía') means 'knew'.",
      ruleExplanationEs: "En pretérito, 'saber' ('supe') significa 'me enteré / descubrí', mientras que el imperfecto ('sabía') significa 'sabía'."
    },
    {
      contrastPair: "Haber: Imperfecto (Había) vs. Pretérito (Hubo)",
      sentenceWithBlank: "No [_____] luces en la calle; por eso hubo un accidente.",
      englishMeaning: "There were no lights on the street; that is why there was an accident.",
      choices: ["había", "hubo", "hay", "habrá"],
      correct: "había",
      hint: "The lack of streetlights is background scenery describing the situation before the incident.",
      ruleExplanation: "Use 'había' (imperfect) for background existence, and 'hubo' (preterite) for an event or incident that occurred.",
      ruleExplanationEs: "Usa 'había' (imperfecto) para describir existencia de fondo, y 'hubo' (pretérito) para un incidente o evento que ocurrió."
    },
    {
      contrastPair: "Haber: Pretérito (Incidente) vs. Imperfecto (Fondo)",
      sentenceWithBlank: "Mejor que no fuiste a la fiesta: [_____] mucho drama cuando llegó su exnovio.",
      englishMeaning: "Good thing you didn't go to the party: there was a lot of drama when his ex arrived.",
      choices: ["hubo", "había", "hay", "habrán"],
      correct: "hubo",
      hint: "An event or incident that took place at a specific party uses the preterite of 'haber'.",
      ruleExplanation: "'Hubo' (preterite of 'haber') reports that an event, incident, or drama occurred.",
      ruleExplanationEs: "'Hubo' (pretérito de 'haber') informa que ocurrió un evento, incidente o drama."
    },
    {
      contrastPair: "Querer: Imperfecto (Deseo) vs. Pretérito (Intento)",
      sentenceWithBlank: "La niña pequeña [_____] asistir a la fiesta de quince años, pero luego se sintió cohibida.",
      englishMeaning: "The little girl wanted to attend the quinceañera party, but then she felt shy.",
      choices: ["quería", "quiso", "quiere", "querrá"],
      correct: "quería",
      hint: "Having a desire or wish in the background before changing one's mind uses the imperfect.",
      ruleExplanation: "In the imperfect, 'querer' ('quería') expresses an ongoing desire ('wanted').",
      ruleExplanationEs: "En imperfecto, 'querer' ('quería') expresa un deseo continuo ('quería')."
    },
    {
      contrastPair: "No Querer: Pretérito (Rehusar) vs. Imperfecto",
      sentenceWithBlank: "Cuando empezó la música, la niña se sintió cohibida y no [_____] salir a bailar.",
      englishMeaning: "When the music started, the girl felt shy and refused to go out to dance.",
      choices: ["quiso", "quería", "quiere", "quisieron"],
      correct: "quiso",
      hint: "In the negative preterite, this verb means someone refused to do something at that moment.",
      ruleExplanation: "In the preterite, 'no querer' ('no quiso') means 'refused to' at a specific moment.",
      ruleExplanationEs: "En pretérito, 'no querer' ('no quiso') significa 'se negó / rehusó' en un momento específico."
    },
    {
      contrastPair: "Poder: Imperfecto (Capacidad) vs. Pretérito (Logro)",
      sentenceWithBlank: "Después de practicar mucho, por fin [_____] bailar toda la noche sin cansarse.",
      englishMeaning: "After practicing a lot, she finally managed to dance all night without getting tired.",
      choices: ["pudo", "podía", "puede", "pudieron"],
      correct: "pudo",
      hint: "The cue 'por fin' highlights successfully accomplishing something after trying.",
      ruleExplanation: "In the preterite, 'poder' ('pudo') means 'managed to / succeeded in' accomplishing an action.",
      ruleExplanationEs: "En pretérito, 'poder' ('pudo') significa 'logró / consiguió' realizar una acción."
    },
    {
      contrastPair: "Hacer (Clima): Imperfecto vs. Pretérito",
      sentenceWithBlank: "[_____] más frío durante los inviernos cuando yo era joven.",
      englishMeaning: "It used to be colder during the winters when I was young.",
      choices: ["Hacía", "Hizo", "Hace", "Hará"],
      correct: "Hacía",
      hint: "General habitual weather during past winters ('cuando yo era joven') uses the imperfect.",
      ruleExplanation: "Habitual or background weather in the past uses the imperfect ('Hacía frío').",
      ruleExplanationEs: "El clima habitual o de fondo en el pasado usa el imperfecto ('Hacía frío')."
    },
    {
      contrastPair: "Hacer (Clima): Pretérito (Evento Específico) vs. Imperfecto",
      sentenceWithBlank: "En las celebraciones navideñas de aquel año [_____] tanto calor que llevamos pantalones cortos.",
      englishMeaning: "During the Christmas celebrations of that year it was so hot that we wore shorts.",
      choices: ["hizo", "hacía", "hace", "hará"],
      correct: "hizo",
      hint: "Weather during a specific bounded event ('aquel año') uses the completed past.",
      ruleExplanation: "Weather lasting for a specific, bounded event or time frame uses the preterite ('hizo calor').",
      ruleExplanationEs: "El clima durante un evento o período específico y delimitado usa el pretérito ('hizo calor')."
    },
    {
      contrastPair: "Sentir (Físico): Imperfecto Habitual vs. Pretérito",
      sentenceWithBlank: "Siempre que iba al desfile de Navidad [_____] mucho frío porque olvidaba el suéter.",
      englishMeaning: "Whenever I went to the Christmas parade I would feel very cold because I forgot my sweater.",
      choices: ["sentía", "sintió", "siento", "sentí"],
      correct: "sentía",
      hint: "The phrase 'siempre que iba' indicates a repeated, habitual feeling in the past.",
      ruleExplanation: "Repeated past feelings ('siempre que iba') take the imperfect ('sentía').",
      ruleExplanationEs: "Los sentimientos repetidos en el pasado ('siempre que iba') llevan el imperfecto ('sentía')."
    },
    {
      contrastPair: "Conocer: Imperfecto (Familiaridad) vs. Pretérito (Primera Vez)",
      sentenceWithBlank: "Mis padres [_____] a los abuelos de Elena por primera vez en la fiesta de Año Nuevo.",
      englishMeaning: "My parents met Elena's grandparents for the first time at the New Year's party.",
      choices: ["conocieron", "conocían", "conocen", "conocerán"],
      correct: "conocieron",
      hint: "The phrase 'por primera vez' signals meeting someone as a completed event.",
      ruleExplanation: "'Conocer' in the preterite means 'met for the first time' (whereas imperfect means 'knew/was acquainted with').",
      ruleExplanationEs: "'Conocer' en pretérito significa 'conocer por primera vez' (mientras que en imperfecto significa 'ya tenía amistad/trato')."
    },
    {
      contrastPair: "Saber: Imperfecto (Conocimiento) vs. Pretérito (Descubrir)",
      sentenceWithBlank: "Ayer por la tarde nosotros [_____] la verdad sobre la leyenda del pueblo.",
      englishMeaning: "Yesterday afternoon we found out the truth about the town's legend.",
      choices: ["supimos", "sabíamos", "sabemos", "supieron"],
      correct: "supimos",
      hint: "Discovering or finding out news at a specific time uses the irregular u-stem preterite.",
      ruleExplanation: "'Saber' in the preterite means 'found out / discovered' (1st person plural irregular: supimos).",
      ruleExplanationEs: "'Saber' en pretérito significa 'descubrir / enterarse' (1ª persona plural irregular: supimos)."
    },
    {
      contrastPair: "Haber: Imperfecto (Fondo) vs. Pretérito (Incidente)",
      sentenceWithBlank: "Anoche [_____] un desfile enorme en la plaza para celebrar el Día de Independencia.",
      englishMeaning: "Last night a huge parade took place in the plaza to celebrate Independence Day.",
      choices: ["hubo", "había", "hay", "habrá"],
      correct: "hubo",
      hint: "An event or occurrence taking place on 'anoche' uses the preterite impersonal form.",
      ruleExplanation: "Use 'hubo' when stating that an event or incident occurred; use 'había' for ongoing background existence.",
      ruleExplanationEs: "Usa 'hubo' para indicar que un evento o incidente ocurrió; usa 'había' para describir existencia de fondo."
    },
    {
      contrastPair: "Poder: Imperfecto (Capacidad) vs. Pretérito (Logro)",
      sentenceWithBlank: "Después de practicar mucho, Luisa finalmente [_____] preparar las artesanías tradicionales.",
      englishMeaning: "After practicing a lot, Luisa finally managed to prepare the traditional handicrafts.",
      choices: ["pudo", "podía", "puede", "pudieron"],
      correct: "pudo",
      hint: "Succeeding or managing to accomplish something after effort ('finalmente') uses the preterite.",
      ruleExplanation: "'Poder' in the preterite means 'managed to / succeeded in' accomplishing an action.",
      ruleExplanationEs: "'Poder' en pretérito significa 'lograr / conseguir' hacer algo tras un esfuerzo."
    },
    {
      contrastPair: "No Querer: Imperfecto vs. Pretérito (Rechazo)",
      sentenceWithBlank: "Invitamos a Carlos al carnaval, pero él no [_____] disfrazarse con nosotros.",
      englishMeaning: "We invited Carlos to Carnival, but he refused to put on a costume with us.",
      choices: ["quiso", "quería", "quiere", "quisieron"],
      correct: "quiso",
      hint: "In the negative past, refusing to do something at a specific moment uses the i-stem preterite.",
      ruleExplanation: "'No querer' in the preterite means 'refused' (whereas 'no quería' means 'didn't want to').",
      ruleExplanationEs: "'No querer' en pretérito significa 'rehusarse / negarse' (mientras que 'no quería' es 'no tenía deseos')."
    },
    {
      contrastPair: "Emociones: Inicio (Aburrirse) vs. Estado Continuo",
      sentenceWithBlank: "El discurso fue tan largo que todos los niños se [_____] rápidamente.",
      englishMeaning: "The speech was so long that all the children got bored quickly.",
      choices: ["aburrieron", "aburrían", "aburren", "aburrió"],
      correct: "aburrieron",
      hint: "A change in emotional state ('got bored') during a bounded event uses the 3rd person plural preterite.",
      ruleExplanation: "The onset of a new emotional state uses the preterite ('se aburrieron').",
      ruleExplanationEs: "El inicio de un nuevo estado emocional usa el pretérito ('se aburrieron')."
    },
    {
      contrastPair: "Emociones: Inicio (Alegrarse) vs. Estado Continuo",
      sentenceWithBlank: "Cuando recibieron las doce uvas, los abuelos se [_____] muchísimo.",
      englishMeaning: "When they received the twelve grapes, the grandparents became very happy.",
      choices: ["alegraron", "alegraban", "alegran", "alegró"],
      correct: "alegraron",
      hint: "Sudden emotional joy triggered by 'cuando recibieron' uses the preterite.",
      ruleExplanation: "An emotional reaction triggered by a specific event uses the reflexive preterite.",
      ruleExplanationEs: "Una reacción emocional provocada por un evento específico usa el pretérito reflexivo."
    },
    {
      contrastPair: "Emociones: Inicio (Asustarse) vs. Imperfecto",
      sentenceWithBlank: "De pronto se apagaron las luces y mi hermano pequeño se [_____].",
      englishMeaning: "All of a sudden the lights went out and my little brother got scared.",
      choices: ["asustó", "asustaba", "asusta", "asustaron"],
      correct: "asustó",
      hint: "Sudden fright caused by 'de pronto se apagaron' uses the 3rd person singular preterite.",
      ruleExplanation: "Sudden emotional reactions triggered by 'de pronto' require the preterite.",
      ruleExplanationEs: "Las reacciones emocionales repentinas tras 'de pronto' requieren el pretérito."
    },
    {
      contrastPair: "Condiciones Físicas: Tener Sueño (Imperfecto vs. Pretérito)",
      sentenceWithBlank: "A las once de la noche, los niños [_____] mucho sueño pero querían ver el desfile.",
      englishMeaning: "At eleven o'clock at night, the children were very sleepy but they wanted to watch the parade.",
      choices: ["tenían", "tuvieron", "tienen", "tuvo"],
      correct: "tenían",
      hint: "Ongoing background physical tiredness at a given hour uses the imperfect.",
      ruleExplanation: "Ongoing physical conditions serving as background description use the imperfect.",
      ruleExplanationEs: "Las condiciones físicas continuas que sirven de trasfondo usan el imperfecto."
    },
    {
      contrastPair: "Estado Emocional vs. Cambio (Estar Cohibido)",
      sentenceWithBlank: "Al principio de la fiesta, el estudiante [_____] cohibido, pero luego habló con todos.",
      englishMeaning: "At the beginning of the party, the student was shy, but later he talked with everyone.",
      choices: ["estaba", "estuvo", "está", "estaban"],
      correct: "estaba",
      hint: "Describing an ongoing emotional state as background before a change occurs.",
      ruleExplanation: "Ongoing emotional background states ('was shy') use the imperfect of 'estar'.",
      ruleExplanationEs: "Los estados emocionales de fondo ('estaba cohibido') usan el imperfecto de 'estar'."
    }
  ],
  8: [
    {
      contrastPair: "Ser vs Estar (Ubicación vs Origen)",
      sentenceWithBlank: "El Museo del Prado [_____] en Madrid, pero muchos de sus cuadros son de otros países.",
      englishMeaning: "The Prado Museum is in Madrid, but many of its paintings are from other countries.",
      choices: ["está", "es", "son", "están"],
      correct: "está",
      hint: "Geographical location of a building uses estar (PLACE), even though it is permanent.",
      ruleExplanation: "Use 'estar' for physical/geographical location, even for permanent landmarks.",
      ruleExplanationEs: "Usa 'estar' para ubicación física o geográfica, incluso para monumentos permanentes."
    },
    {
      contrastPair: "Saber vs Conocer (Presente)",
      sentenceWithBlank: "¿[_____] tú dónde queda la tienda de artesanías tradicionales?",
      englishMeaning: "Do you know where the traditional handicrafts store is located?",
      choices: ["Sabes", "Conoces", "Conoce", "Sabe"],
      correct: "Sabes",
      hint: "Knowing a piece of information or fact ('where something is') uses 2nd person singular of saber.",
      ruleExplanation: "Use 'saber' for facts and information ('knowing where something is'), not 'conocer'.",
      ruleExplanationEs: "Usa 'saber' para hechos e información ('saber dónde está algo'), no 'conocer'."
    },
    {
      contrastPair: "Por vs Para (Intercambio vs Propósito)",
      sentenceWithBlank: "Pagué sesenta dólares [_____] este boleto de tren para llegar a tiempo.",
      englishMeaning: "I paid sixty dollars for this train ticket in order to arrive on time.",
      choices: ["por", "para", "de", "con"],
      correct: "por",
      hint: "Money paid in exchange for an item uses the exchange preposition.",
      ruleExplanation: "Financial exchange ('sixty dollars in exchange for') uses 'por'; purpose ('para llegar') uses 'para'.",
      ruleExplanationEs: "El intercambio económico ('sesenta dólares por') usa 'por'; el propósito ('para llegar') usa 'para'."
    },
    {
      contrastPair: "Por vs Para (Destinatario)",
      sentenceWithBlank: "Guardamos las doce uvas en el refrigerador [_____] nuestra abuela.",
      englishMeaning: "We saved the twelve grapes in the refrigerator for our grandmother.",
      choices: ["para", "por", "a", "sin"],
      correct: "para",
      hint: "Intended recipient or beneficiary ('for whom') uses the goal-oriented preposition.",
      ruleExplanation: "Use 'para' to indicate the recipient or beneficiary of an action.",
      ruleExplanationEs: "Usa 'para' para indicar el destinatario o beneficiario de una acción."
    },
    {
      contrastPair: "Personal 'a' vs Sin Preposición",
      sentenceWithBlank: "Ayer acompañamos [_____] los invitados internacionales al salón de fiestas.",
      englishMeaning: "Yesterday we accompanied the international guests to the banquet hall.",
      choices: ["a", "— (sin preposición)", "para", "por"],
      correct: "a",
      hint: "Specific human beings acting as the direct object require the personal preposition.",
      ruleExplanation: "Specific people as direct objects ('los invitados') require the personal 'a'.",
      ruleExplanationEs: "Las personas específicas como objeto directo ('los invitados') requieren la 'a' personal."
    },
    {
      contrastPair: "Objeto Directo vs Indirecto",
      sentenceWithBlank: "¿Probaste los bocadillos de queso? —Sí, [_____] comí todos antes de la cena.",
      englishMeaning: "Did you try the cheese appetizers? —Yes, I ate them all before dinner.",
      choices: ["los", "les", "las", "lo"],
      correct: "los",
      hint: "Match the masculine plural direct object noun for the cheese appetizers.",
      ruleExplanation: "'Los bocadillos' is masculine plural direct object, replaced by 'los' (never 'les').",
      ruleExplanationEs: "'Los bocadillos' es objeto directo masculino plural; se reemplaza por 'los' (nunca 'les')."
    },
    {
      contrastPair: "Pronombres Dobles (se lo / se la)",
      sentenceWithBlank: "El guía le explicó la leyenda al turista y [_____] contó con mucha emoción.",
      englishMeaning: "The guide explained the legend to the tourist and told it to him with great emotion.",
      choices: ["se la", "le la", "se lo", "la se"],
      correct: "se la",
      hint: "Indirect 'le' shifts before feminine singular direct object 'la leyenda'.",
      ruleExplanation: "'Le' + 'la' becomes 'se la' before the conjugated verb.",
      ruleExplanationEs: "'Le' + 'la' cambia a 'se la' antes del verbo conjugado."
    },
    {
      contrastPair: "Pretérito Ortográfico (-gar)",
      sentenceWithBlank: "Anoche yo [_____] al hotel a medianoche porque el vuelo se retrasó.",
      englishMeaning: "Last night I arrived at the hotel at midnight because the flight was delayed.",
      choices: ["llegué", "llegé", "llegó", "llegaba"],
      correct: "llegué",
      hint: "1st person singular preterite of -gar verbs inserts 'u' before 'é' to keep the hard /g/ sound.",
      ruleExplanation: "-gar verbs change g -> gu before 'e' in the 'yo' preterite: llegué.",
      ruleExplanationEs: "Los verbos en -gar cambian g -> gu delante de 'e' en 'yo' pretérito: llegué."
    },
    {
      contrastPair: "Pretérito Sandalia (-ir e->i)",
      sentenceWithBlank: "En el banquete, los meseros [_____] el pastel de bodas después del brindis.",
      englishMeaning: "At the banquet, the waiters served the wedding cake after the toast.",
      choices: ["sirvieron", "servieron", "sirven", "sirvió"],
      correct: "sirvieron",
      hint: "3rd person plural preterite of -ir verb servir undergoes the sandal e -> i shift.",
      ruleExplanation: "-ir sandal verbs shift e -> i in 3rd person preterite: sirvieron.",
      ruleExplanationEs: "Los verbos sandalia en -ir cambian e -> i en 3ª persona del pretérito: sirvieron."
    },
    {
      contrastPair: "Pretérito: Sin Cambio en -er",
      sentenceWithBlank: "Ayer mis hermanos [_____] las chaquetas apretadas a la tienda de ropa.",
      englishMeaning: "Yesterday my brothers returned the tight jackets to the clothing store.",
      choices: ["devolvieron", "devuelvieron", "volvieron", "devolvían"],
      correct: "devolvieron",
      hint: "Returning merchandise uses devolver, and -er verbs NEVER stem-change in the preterite.",
      ruleExplanation: "-er verbs retain their regular stem in the preterite (devolvieron, never *devuelvieron*).",
      ruleExplanationEs: "Los verbos en -er conservan su raíz regular en pretérito (devolvieron, nunca *devuelvieron*)."
    },
    {
      contrastPair: "Pretérito Reflexivo (Probarse vs Vestirse)",
      sentenceWithBlank: "Para la ceremonia, Elena [_____] de blanco y se miró en el espejo.",
      englishMeaning: "For the ceremony, Elena dressed in white and looked at herself in the mirror.",
      choices: ["se vistió", "se vestió", "vistió", "se viste"],
      correct: "se vistió",
      hint: "Combine reflexive 'se' with the 3rd person singular e -> i sandal preterite of vestirse.",
      ruleExplanation: "Vestirse takes reflexive 'se' and sandal stem change e -> i in 3rd person: se vistió.",
      ruleExplanationEs: "Vestirse lleva 'se' reflexivo y cambio sandalia e -> i en 3ª persona: se vistió."
    },
    {
      contrastPair: "To Become (Ponerse vs Volverse vs Hacerse)",
      sentenceWithBlank: "Después de años de práctica y estudio, mi primo [_____] arquitecto.",
      englishMeaning: "After years of practice and study, my cousin became an architect.",
      choices: ["se hizo", "se puso", "se volvió", "llegó"],
      correct: "se hizo",
      hint: "Achieving a profession through conscious study and effort uses hacerse.",
      ruleExplanation: "Professions and statuses achieved with effort use 'hacerse' ('se hizo arquitecto').",
      ruleExplanationEs: "Las profesiones logradas con esfuerzo usan 'hacerse' ('se hizo arquitecto')."
    },
    {
      contrastPair: "To Realize (Darse cuenta de vs Realizar)",
      sentenceWithBlank: "Al abrir la maleta, me [_____] cuenta de que olvidé mis calcetines.",
      englishMeaning: "Upon opening the suitcase, I realized that I forgot my socks.",
      choices: ["di", "realicé", "puse", "hice"],
      correct: "di",
      hint: "Mentally noticing or realizing something uses 'darse cuenta de' in 1st person preterite.",
      ruleExplanation: "'Darse cuenta de' means to mentally realize ('me di cuenta de'); 'realizar' means to fulfill/carry out.",
      ruleExplanationEs: "'Darse cuenta de' significa percatarse ('me di cuenta de'); 'realizar' es llevar a cabo."
    },
    {
      contrastPair: "Pretérito Irregular (J-stem)",
      sentenceWithBlank: "Los testigos le [_____] al policía exactamente lo que vieron en el salón.",
      englishMeaning: "The witnesses told the police officer exactly what they saw in the hall.",
      choices: ["dijeron", "dijieron", "decían", "dijo"],
      correct: "dijeron",
      hint: "J-stem verb decir drops the 'i' in 3rd person plural (-eron).",
      ruleExplanation: "J-stem preterites drop 'i' in ellos/ustedes: dijeron (never *dijieron*).",
      ruleExplanationEs: "Los pretéritos en 'j' omiten la 'i' en ellos/ustedes: dijeron (nunca *dijieron*)."
    },
    {
      contrastPair: "Imperfecto Habitual vs Pretérito",
      sentenceWithBlank: "Cuando éramos jóvenes, nosotros siempre [_____] el Año Nuevo en casa de los abuelos.",
      englishMeaning: "When we were young, we always used to celebrate New Year's at our grandparents' house.",
      choices: ["celebrábamos", "celebramos", "celebraron", "celebraremos"],
      correct: "celebrábamos",
      hint: "Time cues 'cuando éramos jóvenes' and 'siempre' indicate a habitual childhood tradition.",
      ruleExplanation: "Habitual past traditions take the imperfect ('celebrábamos').",
      ruleExplanationEs: "Las tradiciones habituales del pasado llevan el imperfecto ('celebrábamos')."
    },
    {
      contrastPair: "Aspecto: Interrupción (Imperfecto + Pretérito)",
      sentenceWithBlank: "Yo buscaba una talla mediana en el estante cuando, de repente, [_____] mi teléfono.",
      englishMeaning: "I was looking for a medium size on the shelf when, suddenly, my phone rang.",
      choices: ["sonó", "sonaba", "suena", "sonaron"],
      correct: "sonó",
      hint: "The cue 'de repente' marks the sudden action interrupting an ongoing background search.",
      ruleExplanation: "Sudden events that interrupt an ongoing imperfect action use the preterite.",
      ruleExplanationEs: "Los eventos repentinos que interrumpen una acción continua en imperfecto usan el pretérito."
    },
    {
      contrastPair: "Aspecto: Acciones Simultáneas (Mientras)",
      sentenceWithBlank: "Mientras la quinceañera bailaba con su padre, todos los invitados [_____] fotos.",
      englishMeaning: "While the quinceañera was dancing with her father, all the guests were taking photos.",
      choices: ["tomaban", "tomaron", "toman", "tomó"],
      correct: "tomaban",
      hint: "Two ongoing background actions occurring simultaneously with 'mientras'.",
      ruleExplanation: "Simultaneous ongoing actions in the past ('mientras') both take the imperfect.",
      ruleExplanationEs: "Las acciones simultáneas en progreso en el pasado ('mientras') usan el imperfecto."
    },
    {
      contrastPair: "Verbos sin Acción: Conocer",
      sentenceWithBlank: "Mi hermana [_____] a su esposo por primera vez en el aeropuerto de Cancún.",
      englishMeaning: "My sister met her husband for the first time at the Cancun airport.",
      choices: ["conoció", "conocía", "conoce", "conocerá"],
      correct: "conoció",
      hint: "Meeting someone 'por primera vez' is a completed event in the preterite.",
      ruleExplanation: "'Conocer' in the preterite means 'met for the first time'.",
      ruleExplanationEs: "'Conocer' en pretérito significa 'conocer por primera vez'."
    },
    {
      contrastPair: "Verbos sin Acción: Saber",
      sentenceWithBlank: "Ayer por la noche [_____] que nuestra familia heredó una casa antigua.",
      englishMeaning: "Last night I found out that our family inherited an old house.",
      choices: ["supe", "sabía", "sé", "supo"],
      correct: "supe",
      hint: "Finding out news on 'ayer por la noche' uses the 1st person irregular preterite of saber.",
      ruleExplanation: "'Saber' in the preterite means 'found out / discovered' (yo: supe).",
      ruleExplanationEs: "'Saber' en pretérito significa 'descubrir / enterarse' (yo: supe)."
    },
    {
      contrastPair: "Verbos sin Acción: Haber (Había vs Hubo)",
      sentenceWithBlank: "El sábado pasado [_____] un desfile espectacular con fuegos artificiales en la plaza.",
      englishMeaning: "Last Saturday a spectacular parade with fireworks took place in the plaza.",
      choices: ["hubo", "había", "hay", "habrá"],
      correct: "hubo",
      hint: "Stating that a specific event took place on 'el sábado pasado' uses the preterite of haber.",
      ruleExplanation: "'Hubo' reports that an event occurred; 'había' describes ongoing background existence.",
      ruleExplanationEs: "'Hubo' indica que un evento ocurrió; 'había' describe existencia de fondo."
    },
    {
      contrastPair: "Verbos sin Acción: No Querer (Rechazo)",
      sentenceWithBlank: "Le ofrecimos bocadillos al ladrón, perdón al testigo, pero no [_____] comer nada.",
      englishMeaning: "We offered appetizers to the witness, but he refused to eat anything.",
      choices: ["quiso", "quería", "quiere", "quisieron"],
      correct: "quiso",
      hint: "Refusing to do something at a specific moment uses the i-stem preterite.",
      ruleExplanation: "'No querer' in the preterite means 'refused'.",
      ruleExplanationEs: "'No querer' en pretérito significa 'rehusarse / negarse'."
    },
    {
      contrastPair: "Verbos sin Acción: Poder (Logro)",
      sentenceWithBlank: "Después de buscar la cartera por una hora, finalmente [_____] encontrarla.",
      englishMeaning: "After looking for the wallet for an hour, I finally managed to find it.",
      choices: ["pude", "podía", "puedo", "pudiste"],
      correct: "pude",
      hint: "Succeeding or managing to do something ('finalmente') uses 1st person u-stem preterite of poder.",
      ruleExplanation: "'Poder' in the preterite means 'managed to / succeeded in' (yo: pude).",
      ruleExplanationEs: "'Poder' en pretérito significa 'lograr / conseguir' (yo: pude)."
    },
    {
      contrastPair: "Doble Negación ('a' Personal + Nadie)",
      sentenceWithBlank: "Fui al salón de fiestas temprano y no vi [_____] todavía.",
      englishMeaning: "I went to the banquet hall early and I did not see anyone yet.",
      choices: ["a nadie", "nadie", "a alguien", "alguien"],
      correct: "a nadie",
      hint: "After a negated verb, use the negative pronoun referring to people WITH the personal preposition.",
      ruleExplanation: "Negative words referring to people as direct objects require the personal 'a' ('no vi a nadie').",
      ruleExplanationEs: "Las palabras negativas sobre personas como objeto directo requieren la 'a' personal ('no vi a nadie')."
    },
    {
      contrastPair: "Algún vs Ningún (Apócope)",
      sentenceWithBlank: "Revisé toda la habitación del hotel, pero no encontré [_____] cargador.",
      englishMeaning: "I checked the entire hotel room, but I did not find any charger.",
      choices: ["ningún", "ninguno", "algún", "alguno"],
      correct: "ningún",
      hint: "Negative sentence before a masculine singular noun ('cargador') uses the shortened negative form with an accent.",
      ruleExplanation: "After 'no', 'ninguno' shortens to 'ningún' before a masculine singular noun.",
      ruleExplanationEs: "Tras 'no', 'ninguno' se apocopa a 'ningún' delante de un sustantivo masculino singular."
    },
    {
      contrastPair: "Comparaciones de Igualdad (Tanto vs Tan)",
      sentenceWithBlank: "En la fiesta de cumpleaños había [_____] globos como el año pasado.",
      englishMeaning: "At the birthday party there were as many balloons as last year.",
      choices: ["tantos", "tan", "tanto", "tantas"],
      correct: "tantos",
      hint: "Agree in gender and plural number with the masculine plural noun 'globos'.",
      ruleExplanation: "Use 'tanto/a/os/as + noun + como' agreeing with the noun ('tantos globos').",
      ruleExplanationEs: "Usa 'tanto/a/os/as + sustantivo + como' concordando con el sustantivo ('tantos globos')."
    },
    {
      contrastPair: "Comparaciones con Cifras (Más de vs Más que)",
      sentenceWithBlank: "La quinceañera invitó a [_____] cincuenta amigos y familiares al banquete.",
      englishMeaning: "The quinceañera invited more than fifty friends and relatives to the banquet.",
      choices: ["más de", "más que", "tan como", "menos que"],
      correct: "más de",
      hint: "Comparing against a specific number ('cincuenta') requires the preposition 'de'.",
      ruleExplanation: "Before numerical quantities, 'more than' is always 'más de' (never *'más que'*).",
      ruleExplanationEs: "Delante de cifras numéricas, 'more than' siempre es 'más de' (nunca *'más que'*)."
    },
    {
      contrastPair: "Comparativos Irregulares (Mayor / Mejor)",
      sentenceWithBlank: "El folclor de esta región es mucho [_____] de lo que imaginábamos.",
      englishMeaning: "The folklore of this region is much better than we imagined.",
      choices: ["mejor", "más bueno", "mayor", "bien"],
      correct: "mejor",
      hint: "The irregular comparative of 'bueno' (quality).",
      ruleExplanation: "Use irregular 'mejor' for 'better' (never *'más bueno'* for quality).",
      ruleExplanationEs: "Usa el comparativo irregular 'mejor' (nunca *'más bueno'* para calidad)."
    },
    {
      contrastPair: "Inicio Emocional vs Estado (Ponerse / Tener)",
      sentenceWithBlank: "Cuando escuchamos la leyenda de los antepasados, todos [_____] mucho miedo.",
      englishMeaning: "When we heard the ancestors' legend, everyone got very scared.",
      choices: ["tuvimos", "teníamos", "estábamos", "hacíamos"],
      correct: "tuvimos",
      hint: "Sudden onset of fear triggered by a completed past event uses 1st person plural u-stem preterite.",
      ruleExplanation: "Onset of a physical/emotional 'tener' state at a specific moment uses the preterite ('tuvimos miedo').",
      ruleExplanationEs: "El inicio de un estado de 'tener' en un momento específico usa el pretérito ('tuvimos miedo')."
    }
  ]
};

/**
 * Generates a focused contrastive decision question for the current stage and level.
 */
export function generateContrastQuestion(stageVal, _levelVal) {
  const pool = CONTRAST_QUESTIONS[stageVal] || CONTRAST_QUESTIONS[1] || [];
  if (pool.length === 0) return null;

  const chosen = pool[Math.floor(Math.random() * pool.length)];
  return {
    isContrastDecision: true,
    isCardIntro: false,
    isConjugation: false,
    isFillInTheBlank: false,
    isSentenceBuilder: false,
    contrastPair: chosen.contrastPair,
    questionWord: chosen.sentenceWithBlank,
    context: chosen.englishMeaning,
    meaning: chosen.englishMeaning,
    prompt: "Choose the correct option according to the rule of " + chosen.contrastPair + ":",
    correct: chosen.correct,
    choices: [...chosen.choices].sort(() => Math.random() - 0.5),
    ruleExplanation: chosen.ruleExplanation,
    ruleExplanationEs: chosen.ruleExplanationEs || chosen.ruleExplanation,
    hint: chosen.hint || chosen.ruleExplanation
  };
}

// -------------------------------------------------------------
// CATEGORIZED IRREGULAR & REGULAR VERBS FOR CONJUGATION HELPER
// Separated cleanly by tense:
// - Present Tense: Boot Stem Changers (e->ie, o->ue, e->i), "Yo-Go" Verbs, "-zco" Verbs, Core Irregulars, Regular Models
// - Preterite Tense: Radical U-Group, I-Group, J-Group, Spell Changers (-car/-gar/-zar), Sandal Verbs, Twin Verbs, Double Vowels, Regular Models
// -------------------------------------------------------------

export const PRESENT_VERB_CATEGORIES = [
  {
    id: "boot_stem_change",
    labelEn: "👢 Boot Verbs (Stem Change)",
    labelEs: "👢 Verbos Bota (Cambio de Raíz)",
    badge: "Bota",
    color: "#a855f7",
    ruleEn: "Present Boot Verbs: The vowel changes in all singular forms (yo, tú, él/ella) and ellos/ellas (forming a boot shape). The nosotros and vosotros forms NEVER change their stem!",
    ruleEs: "Verbos Bota en Presente: La vocal cambia en todas las formas singulares (yo, tú, él) y ellos (en forma de bota). ¡Nosotros y vosotros NUNCA cambian su raíz!",
    subcategories: [
      {
        id: "boot_e_ie",
        label: "e ➔ ie",
        ruleEn: "Stem changes e -> ie in present boot forms (yo pienso, tú piensas, él piensa, ellos piensan). Nosotros (pensamos) and vosotros (pensáis) do not change.",
        ruleEs: "Cambio e -> ie en las formas de la bota (pienso, piensas, piensa, piensan). Nosotros (pensamos) y vosotros (pensáis) no cambian.",
        verbs: [
          { verb: "pensar", stem: "e ➔ ie (pienso)", meaning: "to think" },
          { verb: "cerrar", stem: "e ➔ ie (cierro)", meaning: "to close" },
          { verb: "entender", stem: "e ➔ ie (entiendo)", meaning: "to understand" },
          { verb: "empezar", stem: "e ➔ ie (empiezo)", meaning: "to begin / start" },
          { verb: "comenzar", stem: "e ➔ ie (comienzo)", meaning: "to start" },
          { verb: "querer", stem: "e ➔ ie (quiero)", meaning: "to want / love" },
          { verb: "preferir", stem: "e ➔ ie (prefiero)", meaning: "to prefer" },
          { verb: "sentir", stem: "e ➔ ie (siento)", meaning: "to feel" },
          { verb: "perder", stem: "e ➔ ie (pierdo)", meaning: "to lose" },
          { verb: "despertar", stem: "e ➔ ie (despierto)", meaning: "to wake up" }
        ]
      },
      {
        id: "boot_o_ue",
        label: "o ➔ ue (u ➔ ue)",
        ruleEn: "Stem changes o -> ue (or u -> ue in jugar) in present boot forms (yo puedo, tú puedes, él puede, ellos pueden). Nosotros (podemos) and vosotros (podéis) do not change.",
        ruleEs: "Cambio o -> ue (o u -> ue en jugar) en las formas de la bota (puedo, puedes, puede, pueden). Nosotros (podemos) y vosotros (podéis) no cambian.",
        verbs: [
          { verb: "poder", stem: "o ➔ ue (puedo)", meaning: "to be able / can" },
          { verb: "dormir", stem: "o ➔ ue (duermo)", meaning: "to sleep" },
          { verb: "almorzar", stem: "o ➔ ue (almuerzo)", meaning: "to eat lunch" },
          { verb: "volver", stem: "o ➔ ue (vuelvo)", meaning: "to return (person)" },
          { verb: "devolver", stem: "o ➔ ue (devuelvo)", meaning: "to return (object)" },
          { verb: "jugar", stem: "u ➔ ue (juego)", meaning: "to play (game/sport)" },
          { verb: "costar", stem: "o ➔ ue (cuesta)", meaning: "to cost" },
          { verb: "recordar", stem: "o ➔ ue (recuerdo)", meaning: "to remember" },
          { verb: "encontrar", stem: "o ➔ ue (encuentro)", meaning: "to find" },
          { verb: "acostar", stem: "o ➔ ue (acuesto)", meaning: "to lie down" }
        ]
      },
      {
        id: "boot_e_i",
        label: "e ➔ i",
        ruleEn: "Stem changes e -> i in present boot forms (yo pido, tú pides, él pide, ellos piden). Nosotros (pedimos) and vosotros (pedís) do not change.",
        ruleEs: "Cambio e -> i en las formas de la bota (pido, pides, pide, piden). Nosotros (pedimos) y vosotros (pedís) no cambian.",
        verbs: [
          { verb: "pedir", stem: "e ➔ i (pido)", meaning: "to ask for / order" },
          { verb: "servir", stem: "e ➔ i (sirvo)", meaning: "to serve" },
          { verb: "repetir", stem: "e ➔ i (repito)", meaning: "to repeat" },
          { verb: "seguir", stem: "e ➔ i (sigo)", meaning: "to follow / continue" },
          { verb: "conseguir", stem: "e ➔ i (consigo)", meaning: "to get / obtain" },
          { verb: "vestir", stem: "e ➔ i (visto)", meaning: "to dress / wear" },
          { verb: "medir", stem: "e ➔ i (mido)", meaning: "to measure" },
          { verb: "despedir", stem: "e ➔ i (despido)", meaning: "to say goodbye / fire" }
        ]
      }
    ]
  },
  {
    id: "yo_go",
    labelEn: "⚡ \"Yo-Go\" Verbs",
    labelEs: "⚡ Verbos en \"-go\"",
    badge: "Yo en -go",
    color: "#f59e0b",
    ruleEn: "Irregular 'Yo' in -go: The first-person singular ends in -go (hago, pongo, salgo, traigo). Verbs like tener, venir, and decir also have boot stem changes in tú, él, ellos.",
    ruleEs: "Verbos con 'Yo' irregular en -go: La primera persona singular termina en -go (hago, pongo, salgo, traigo). Verbos como tener, venir y decir además cambian de raíz en la bota.",
    verbs: [
      { verb: "tener", stem: "tengo / e ➔ ie", meaning: "to have" },
      { verb: "poner", stem: "yo pongo", meaning: "to put / place" },
      { verb: "hacer", stem: "yo hago", meaning: "to do / make" },
      { verb: "salir", stem: "yo salgo", meaning: "to leave / go out" },
      { verb: "venir", stem: "vengo / e ➔ ie", meaning: "to come" },
      { verb: "traer", stem: "yo traigo", meaning: "to bring" },
      { verb: "decir", stem: "digo / e ➔ i", meaning: "to say / tell" },
      { verb: "oír", stem: "oigo / y", meaning: "to hear" },
      { verb: "valer", stem: "yo valgo", meaning: "to be worth" }
    ]
  },
  {
    id: "yo_zco",
    labelEn: "🎭 \"-zco\" Verbs (-cer/-cir)",
    labelEs: "🎭 Verbos en \"-zco\"",
    badge: "Yo en -zco",
    color: "#8b5cf6",
    ruleEn: "Verbs ending in vowel + -cer/-cir change c -> zc only in the 'yo' form (yo conozco, yo conduzco, yo traduzco) to preserve a soft sound before 'o'. All other forms follow regular -er/-ir endings (conoces, conduce).",
    ruleEs: "Verbos en vocal + -cer/-cir cambian c -> zc solo en la forma 'yo' (yo conozco, yo conduzco, yo traduzco). El resto son regulares (conoces, conduce).",
    verbs: [
      { verb: "conocer", stem: "yo conozco", meaning: "to know / meet (person/place)" },
      { verb: "conducir", stem: "yo conduzco", meaning: "to drive" },
      { verb: "traducir", stem: "yo traduzco", meaning: "to translate" },
      { verb: "producir", stem: "yo produzco", meaning: "to produce" }
    ]
  },
  {
    id: "core_irregulars",
    labelEn: "⭐ Core Irregulars",
    labelEs: "⭐ Irregulares Puros",
    badge: "Irregulares",
    color: "#06b6d4",
    ruleEn: "Highly irregular verbs with unique stems, endings, or accent patterns throughout the present tense: ser, estar, ir, dar, ver, saber, and haber.",
    ruleEs: "Verbos altamente irregulares con raíces, terminaciones o acentos únicos en el presente: ser, estar, ir, dar, ver, saber y haber.",
    verbs: [
      { verb: "ser", stem: "soy, eres, es...", meaning: "to be (essence/traits)" },
      { verb: "estar", stem: "estoy, estás, está...", meaning: "to be (location/state)" },
      { verb: "ir", stem: "voy, vas, va...", meaning: "to go" },
      { verb: "dar", stem: "doy, das, da...", meaning: "to give" },
      { verb: "ver", stem: "veo, ves, ve...", meaning: "to see / watch" },
      { verb: "saber", stem: "sé, sabes, sabe...", meaning: "to know (facts/info)" },
      { verb: "haber", stem: "he, has, ha / hay...", meaning: "to have (auxiliary) / there is" }
    ]
  },
  {
    id: "regulars",
    labelEn: "🟢 Regular Models",
    labelEs: "🟢 Modelos Regulares",
    badge: "Regular",
    color: "#10b981",
    ruleEn: "Regular Verbs: Follow standard, predictable -ar (-o, -as, -a, -amos, -áis, -an), -er (-o, -es, -e, -emos, -éis, -en), and -ir (-o, -es, -e, -imos, -ís, -en) ending patterns.",
    ruleEs: "Verbos Regulares: Siguen patrones estándar de -ar, -er e -ir en el presente.",
    verbs: [
      { verb: "hablar", stem: "Regular -ar", meaning: "to speak / talk" },
      { verb: "comer", stem: "Regular -er", meaning: "to eat" },
      { verb: "vivir", stem: "Regular -ir", meaning: "to live" }
    ]
  }
];

export const PRETERITE_VERB_CATEGORIES = [
  {
    id: "u_group",
    labelEn: "📦 U-Group (Radical)",
    labelEs: "📦 Grupo U (Radical)",
    badge: "U-Stem",
    color: "#3b82f6",
    ruleEn: "Preterite Radical U-Stem: takes special endings with NO ACCENTS (-e, -iste, -o, -imos, -isteis, -ieron).",
    ruleEs: "Pretérito Raíz U: terminaciones especiales SIN ACENTOS (-e, -iste, -o, -imos, -isteis, -ieron).",
    verbs: [
      { verb: "tener", stem: "tuv-", meaning: "to have" },
      { verb: "estar", stem: "estuv-", meaning: "to be (state/loc)" },
      { verb: "poder", stem: "pud-", meaning: "to be able / can" },
      { verb: "poner", stem: "pus-", meaning: "to put / place" },
      { verb: "saber", stem: "sup-", meaning: "to know (facts)" },
      { verb: "andar", stem: "anduv-", meaning: "to walk" },
      { verb: "haber", stem: "hub-", meaning: "there was / had" }
    ]
  },
  {
    id: "i_group",
    labelEn: "⚡ I-Group (Radical)",
    labelEs: "⚡ Grupo I (Radical)",
    badge: "I-Stem",
    color: "#eab308",
    ruleEn: "Preterite Radical I-Stem: takes endings with NO ACCENTS (-e, -iste, -o, -imos, -isteis, -ieron). Note: hacer becomes 'hizo' in él/ella/usted to preserve the /s/ sound.",
    ruleEs: "Pretérito Raíz I: terminaciones SIN ACENTOS (-e, -iste, -o, -imos, -isteis, -ieron). Nota: hacer cambia a 'hizo' en 3ª persona.",
    verbs: [
      { verb: "hacer", stem: "hic- / hiz-", meaning: "to do / make" },
      { verb: "querer", stem: "quis-", meaning: "to want / tried" },
      { verb: "venir", stem: "vin-", meaning: "to come" }
    ]
  },
  {
    id: "j_group",
    labelEn: "🎯 J-Group (Radical)",
    labelEs: "🎯 Grupo J (Radical)",
    badge: "J-Stem",
    color: "#f97316",
    ruleEn: "Preterite Radical J-Stem: takes endings with NO ACCENTS, and DROPS the 'i' in ellos/ellas/ustedes: -eron (dijeron, trajeron, condujeron - never -ieron)!",
    ruleEs: "Pretérito Raíz J: terminaciones SIN ACENTOS y PIERDEN la 'i' en ellos: -eron (dijeron, trajeron, condujeron).",
    verbs: [
      { verb: "decir", stem: "dij-", meaning: "to say / tell" },
      { verb: "traer", stem: "traj-", meaning: "to bring" },
      { verb: "conducir", stem: "conduj-", meaning: "to drive" },
      { verb: "traducir", stem: "traduj-", meaning: "to translate" },
      { verb: "producir", stem: "produj-", meaning: "to produce" }
    ]
  },
  {
    id: "spell_change",
    labelEn: "✏️ Spell Change (-car/-gar/-zar)",
    labelEs: "✏️ Ortográficos (-car/-gar/-zar)",
    badge: "Ortografía",
    color: "#ec4899",
    ruleEn: "Spelling Change in Preterite: ONLY in the 'yo' form to preserve original consonant sounds: -car -> qué, -gar -> gué, -zar -> cé. All other forms are regular.",
    ruleEs: "Cambio Ortográfico en Pretérito: SOLO en la forma 'yo': -car -> qué, -gar -> gué, -zar -> cé. El resto son regulares.",
    subcategories: [
      {
        id: "car",
        label: "-car (c ➔ qu)",
        ruleEn: "Verbs in -car change c -> qu before 'e' (yo busqué)",
        ruleEs: "Verbos en -car cambian c -> qu delante de 'e' (yo busqué)",
        verbs: [
          { verb: "buscar", stem: "c ➔ qu (yo busqué)", meaning: "to search / look for" },
          { verb: "practicar", stem: "c ➔ qu (yo practiqué)", meaning: "to practice" },
          { verb: "tocar", stem: "c ➔ qu (yo toqué)", meaning: "to play / touch" },
          { verb: "sacar", stem: "c ➔ qu (yo saqué)", meaning: "to take out" },
          { verb: "explicar", stem: "c ➔ qu (yo expliqué)", meaning: "to explain" }
        ]
      },
      {
        id: "gar",
        label: "-gar (g ➔ gu)",
        ruleEn: "Verbs in -gar change g -> gu before 'e' (yo pagué)",
        ruleEs: "Verbos en -gar cambian g -> gu delante de 'e' (yo pagué)",
        verbs: [
          { verb: "pagar", stem: "g ➔ gu (yo pagué)", meaning: "to pay" },
          { verb: "llegar", stem: "g ➔ gu (yo llegué)", meaning: "to arrive" },
          { verb: "jugar", stem: "g ➔ gu (yo jugué)", meaning: "to play (sport/game)" },
          { verb: "apagar", stem: "g ➔ gu (yo apagué)", meaning: "to turn off" },
          { verb: "regar", stem: "g ➔ gu (yo regué)", meaning: "to water (plants)" }
        ]
      },
      {
        id: "zar",
        label: "-zar (z ➔ c)",
        ruleEn: "Verbs in -zar change z -> c before 'e' (yo empecé)",
        ruleEs: "Verbos en -zar cambian z -> c delante de 'e' (yo empecé)",
        verbs: [
          { verb: "empezar", stem: "z ➔ c (yo empecé)", meaning: "to begin / start" },
          { verb: "comenzar", stem: "z ➔ c (yo comencé)", meaning: "to start" },
          { verb: "almorzar", stem: "z ➔ c (yo almorcé)", meaning: "to eat lunch" },
          { verb: "cruzar", stem: "z ➔ c (yo crucé)", meaning: "to cross" },
          { verb: "organizar", stem: "z ➔ c (yo organicé)", meaning: "to organize" }
        ]
      }
    ]
  },
  {
    id: "sandal",
    labelEn: "👡 Sandal Verbs (3rd Person)",
    labelEs: "👡 Verbos Sandalia (3ª Persona)",
    badge: "Sandalia",
    color: "#a855f7",
    ruleEn: "Preterite Sandal Verbs: ONLY -ir verbs change their stem in the preterite, and ONLY in the 3rd person (él: -ió, ellos: -ieron) with e->i or o->u. Yo, tú, nosotros, and vosotros use standard regular endings!",
    ruleEs: "Verbos Sandalia en Pretérito: ¡SOLO los verbos -ir cambian de raíz en pretérito, y SOLO en 3ª persona (él: -ió, ellos: -ieron) con e->i u o->u! Las demás formas son regulares.",
    subcategories: [
      {
        id: "sandal_ei",
        label: "Sandal (e ➔ i)",
        ruleEn: "-ir verbs with e -> i in 3rd person (él pidió, ellos pidieron)",
        ruleEs: "Verbos -ir con e -> i en 3ª persona (él pidió, ellos pidieron)",
        verbs: [
          { verb: "pedir", stem: "e ➔ i (pidió, pidieron)", meaning: "to ask for / order" },
          { verb: "servir", stem: "e ➔ i (sirvió, sirvieron)", meaning: "to serve" },
          { verb: "preferir", stem: "e ➔ i (prefirió, prefirieron)", meaning: "to prefer" },
          { verb: "repetir", stem: "e ➔ i (repitió, repitieron)", meaning: "to repeat" },
          { verb: "seguir", stem: "e ➔ i (siguió, siguieron)", meaning: "to follow / continue" },
          { verb: "sentir", stem: "e ➔ i (sintió, sintieron)", meaning: "to feel" },
          { verb: "vestir", stem: "e ➔ i (vistió, vistieron)", meaning: "to dress / wear" }
        ]
      },
      {
        id: "sandal_ou",
        label: "Sandal (o ➔ u)",
        ruleEn: "-ir verbs with o -> u in 3rd person (él durmió, ellos durmieron)",
        ruleEs: "Verbos -ir con o -> u en 3ª persona (él durmió, ellos durmieron)",
        verbs: [
          { verb: "dormir", stem: "o ➔ u (durmió, durmieron)", meaning: "to sleep" },
          { verb: "morir", stem: "o ➔ u (murió, murieron)", meaning: "to die" }
        ]
      }
    ]
  },
  {
    id: "twin_verbs",
    labelEn: "⭐ Twin Verbs (Irregular)",
    labelEs: "⭐ Verbos Gemelos",
    badge: "Gemelos",
    color: "#06b6d4",
    ruleEn: "Core Irregulars: Ser and Ir share identical forms in the preterite (fui, fuiste, fue...). Dar and Ver share parallel preterite endings with NO ACCENTS (di/vi, dio/vio).",
    ruleEs: "Irregulares Puros: Ser e Ir comparten conjugación idéntica en pretérito (fui, fuiste, fue...). Dar y Ver tienen formas paralelas SIN ACENTOS (di/vi, dio/vio).",
    verbs: [
      { verb: "ser", stem: "fui, fuiste, fue...", meaning: "to be (essence/traits)" },
      { verb: "ir", stem: "fui, fuiste, fue...", meaning: "to go" },
      { verb: "dar", stem: "di, diste, dio...", meaning: "to give" },
      { verb: "ver", stem: "vi, viste, vio...", meaning: "to see / watch" }
    ]
  },
  {
    id: "double_vowel",
    labelEn: "🌊 Double Vowel (i ➔ y)",
    labelEs: "🌊 Doble Vocal (i ➔ y)",
    badge: "i ➔ y",
    color: "#818cf8",
    ruleEn: "Intervocalic i -> y: Unstressed 'i' becomes 'y' in 3rd person (él leyó, ellos leyeron; oyó, creyó, destruyó). Other forms carry written accents.",
    ruleEs: "i intervocálica -> y: La 'i' átona cambia a 'y' en 3ª persona (él leyó, ellos leyeron; oyó, creyó, destruyó).",
    verbs: [
      { verb: "leer", stem: "i ➔ y (leyó, leyeron)", meaning: "to read" },
      { verb: "creer", stem: "i ➔ y (creyó, creyeron)", meaning: "to believe" },
      { verb: "oír", stem: "i ➔ y (oyó, oyeron)", meaning: "to hear" },
      { verb: "caer", stem: "i ➔ y (cayó, cayeron)", meaning: "to fall" },
      { verb: "destruir", stem: "i ➔ y (destruyó, destruyeron)", meaning: "to destroy" }
    ]
  },
  {
    id: "regulars",
    labelEn: "🟢 Regular Models",
    labelEs: "🟢 Modelos Regulares",
    badge: "Regular",
    color: "#10b981",
    ruleEn: "Regular Preterite Verbs: Follow standard -ar (-é, -aste, -ó, -amos, -asteis, -aron) and -er/-ir (-í, -iste, -ió, -imos, -isteis, -ieron) patterns with written accents on yo and él/ella.",
    ruleEs: "Verbos Regulares: Patrones estándar de pretérito en -ar y -er/-ir con acentos escritos en yo y él/ella.",
    verbs: [
      { verb: "hablar", stem: "Regular -ar", meaning: "to speak / talk" },
      { verb: "comer", stem: "Regular -er", meaning: "to eat" },
      { verb: "vivir", stem: "Regular -ir", meaning: "to live" }
    ]
  }
];

export const IMPERFECT_VERB_CATEGORIES = [
  {
    id: "imp_irregulars",
    labelEn: "👑 The 3 Irregulars: ser, ir, ver (+ haber)",
    labelEs: "👑 Los 3 Irregulares: ser, ir, ver (+ haber)",
    badge: "Irregulares",
    color: "#ef4444",
    ruleEn: "In the Imperfect tense, there are ONLY three irregular verbs in all of Spanish: ser (era...), ir (iba...), and ver (veía...), plus haber (había).",
    ruleEs: "En el imperfecto SOLO hay tres verbos irregulares en todo el idioma: ser (era...), ir (iba...) y ver (veía...), más haber (había).",
    verbs: [
      { verb: "ser", stem: "era, eras, era, éramos, erais, eran", meaning: "to be (descriptions, identity, time, age in past)" },
      { verb: "ir", stem: "iba, ibas, iba, íbamos, ibais, iban", meaning: "to go (habitual past movement, was going)" },
      { verb: "ver", stem: "veía, veías, veía, veíamos, veíais, veían", meaning: "to see / watch (habitual viewing, was watching)" },
      { verb: "haber", stem: "había (strictly singular)", meaning: "there was / there were (ongoing past existence)" }
    ]
  },
  {
    id: "imp_ar_regulars",
    labelEn: "🟢 Regular -ar Verbs (-aba)",
    labelEs: "🟢 Regulares -ar (-aba)",
    badge: "-AR",
    color: "#10b981",
    ruleEn: "Regular -ar verbs in the imperfect: add -aba, -abas, -aba, -ábamos, -abais, -aban. Note: only nosotros carries a written accent (-ábamos).",
    ruleEs: "Verbos regulares en -ar en imperfecto: añaden -aba, -abas, -aba, -ábamos, -abais, -aban. Nota: solo nosotros lleva tilde (-ábamos).",
    verbs: [
      { verb: "hablar", stem: "hablaba, hablabas, hablaba...", meaning: "to speak / talk" },
      { verb: "jugar", stem: "jugaba, jugabas, jugaba...", meaning: "to play" },
      { verb: "estudiar", stem: "estudiaba, estudiabas, estudiaba...", meaning: "to study" },
      { verb: "chatear", stem: "chateaba, chateabas, chateaba...", meaning: "to chat online" },
      { verb: "mirar", stem: "miraba, mirabas, miraba...", meaning: "to watch / look at" },
      { verb: "escuchar", stem: "escuchaba, escuchabas, escuchaba...", meaning: "to listen" },
      { verb: "usar", stem: "usaba, usabas, usaba...", meaning: "to use" }
    ]
  },
  {
    id: "imp_er_ir_regulars",
    labelEn: "🔵 Regular -er / -ir Verbs (-ía)",
    labelEs: "🔵 Regulares -er / -ir (-ía)",
    badge: "-ER / -IR",
    color: "#3b82f6",
    ruleEn: "Regular -er and -ir verbs in the imperfect: add -ía, -ías, -ía, -íamos, -íais, -ían. Every person carries a written accent on the 'í'.",
    ruleEs: "Verbos regulares en -er e -ir en imperfecto: añaden -ía, -ías, -ía, -íamos, -íais, -ían. Todas las formas llevan tilde en la 'í'.",
    verbs: [
      { verb: "comer", stem: "comía, comías, comía...", meaning: "to eat" },
      { verb: "vivir", stem: "vivía, vivías, vivía...", meaning: "to live" },
      { verb: "tener", stem: "tenía, tenías, tenía...", meaning: "to have / used to have" },
      { verb: "hacer", stem: "hacía, hacías, hacía...", meaning: "to do / make" },
      { verb: "escribir", stem: "escribía, escribías, escribía...", meaning: "to write" }
    ]
  }
];

export function getVerbCategories(tense = "present") {
  if (tense === "imperfect") return IMPERFECT_VERB_CATEGORIES;
  return tense === "preterite" ? PRETERITE_VERB_CATEGORIES : PRESENT_VERB_CATEGORIES;
}

// Backwards compatibility alias
export const VERB_CATEGORIES = PRETERITE_VERB_CATEGORIES;

/**
 * Resolves which grammatical category a verb belongs to for the Conjugation Helper
 * conditioned on the active tense (present, preterite, or imperfect).
 */
export function getVerbCategoryInfo(rawVerb, tense = "present") {
  if (!rawVerb) return null;
  const base = parseVerb(rawVerb).base.toLowerCase();
  const categories = tense === "imperfect"
    ? IMPERFECT_VERB_CATEGORIES
    : (tense === "preterite" ? PRETERITE_VERB_CATEGORIES : PRESENT_VERB_CATEGORIES);

  for (const cat of categories) {
    if (cat.verbs) {
      const match = cat.verbs.find(v => v.verb === base);
      if (match) {
        return {
          categoryId: cat.id,
          category: cat,
          subcategoryId: null,
          subcategory: null,
          verbMeta: match
        };
      }
    }
    if (cat.subcategories) {
      for (const sub of cat.subcategories) {
        const match = sub.verbs.find(v => v.verb === base);
        if (match) {
          return {
            categoryId: cat.id,
            category: cat,
            subcategoryId: sub.id,
            subcategory: sub,
            verbMeta: match
          };
        }
      }
    }
  }

  // Preterite fallback checks for -car, -gar, -zar
  if (tense === "preterite") {
    if (base.endsWith("car")) {
      const spellCat = categories.find(c => c.id === "spell_change");
      const sub = spellCat?.subcategories?.find(s => s.id === "car");
      return {
        categoryId: "spell_change",
        category: spellCat,
        subcategoryId: "car",
        subcategory: sub,
        verbMeta: { verb: base, stem: "c ➔ qu (yo)", meaning: "" }
      };
    }
    if (base.endsWith("gar")) {
      const spellCat = categories.find(c => c.id === "spell_change");
      const sub = spellCat?.subcategories?.find(s => s.id === "gar");
      return {
        categoryId: "spell_change",
        category: spellCat,
        subcategoryId: "gar",
        subcategory: sub,
        verbMeta: { verb: base, stem: "g ➔ gu (yo)", meaning: "" }
      };
    }
    if (base.endsWith("zar")) {
      const spellCat = categories.find(c => c.id === "spell_change");
      const sub = spellCat?.subcategories?.find(s => s.id === "zar");
      return {
        categoryId: "spell_change",
        category: spellCat,
        subcategoryId: "zar",
        subcategory: sub,
        verbMeta: { verb: base, stem: "z ➔ c (yo)", meaning: "" }
      };
    }
  }

  const regCat = categories.find(c => c.id === "regulars");
  return {
    categoryId: "regulars",
    category: regCat,
    subcategoryId: null,
    subcategory: null,
    verbMeta: { verb: base, stem: base.endsWith("ar") ? "Regular -ar" : base.endsWith("er") ? "Regular -er" : "Regular -ir", meaning: "" }
  };
}
