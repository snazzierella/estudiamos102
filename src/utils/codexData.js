// -------------------------------------------------------------
// CODEX BILINGUAL DATA & GRAMMAR RULES (Spanish 102)
// English by default with full Spanish toggle support.
// -------------------------------------------------------------

export const CONTRAST_CODEX_TABS = [
  { id: 'por_para', labelEn: '⏳ Por vs Para', labelEs: '⏳ Por vs Para' },
  { id: 'to_become', labelEn: '🔄 To Become', labelEs: '🔄 To Become' },
  { id: 'to_realize', labelEn: '💡 To Realize', labelEs: '💡 To Realize' },
  { id: 'personal_a', labelEn: '👤 Personal "a"', labelEs: '👤 "A" Personal' },
  { id: 'reciprocal_reflexive', labelEn: '🤝 Reciprocal vs Reflexive', labelEs: '🤝 Recíproco vs Reflexivo' },
  { id: 'saber_conocer_ser_estar', labelEn: '🔍 Saber & Ser', labelEs: '🔍 Saber & Ser' },
  { id: 'preterite_families', labelEn: '📦 Preterite Families', labelEs: '📦 Familias Pretérito' },
  { id: 'preterite_sandals', labelEn: '👟 Sandal Verbs (e->i, o->u)', labelEs: '👟 Verbos Sandalia (e->i, o->u)' },
  { id: 'preterite_spelling', labelEn: '✍️ Preterite Spelling (-car/-gar/-zar)', labelEs: '✍️ Ortografía Pretérito (-car/-gar/-zar)' },
  { id: 'devolver_volver', labelEn: '🔄 Devolver vs Volver', labelEs: '🔄 Devolver vs Volver' },
  { id: 'preterite_imperfect', labelEn: '⏳ Preterite vs Imperfect', labelEs: '⏳ Pretérito vs Imperfecto' },
  { id: 'aspect_combinations', labelEn: '🎬 Past Aspect (Simultaneous vs. Interruption)', labelEs: '🎬 Aspecto Pasado (Simultaneidad vs. Interrupción)' },
  { id: 'non_action_verbs', labelEn: '🎭 Non-Action & Emotion Verbs (Past)', labelEs: '🎭 Verbos sin Acción y Emociones (Pasado)' },
  { id: 'indefinite_negative', labelEn: '🚫 Indefinite & Negative Words', labelEs: '🚫 Palabras Indefinidas y Negativas' },
  { id: 'comparatives', labelEn: '⚖️ Comparatives (Tan/Tanto vs Más/Menos)', labelEs: '⚖️ Comparaciones (Tan/Tanto vs Más/Menos)' }
];

export const CONTRAST_TABS_CONTENT = {
  por_para: {
    bannerEn: "POR looks back at the cause, reason, route, duration, or exchange (\"because of / through / for\"). PARA looks forward toward the goal, destination, recipient, deadline, or purpose (\"in order to / for the benefit of\").",
    bannerEs: "POR mira hacia la causa o el trayecto (motivo, duración, medio, intercambio). PARA mira hacia la meta o el futuro (destino, destinatario, fecha límite, propósito + infinitivo).",
    headersEn: ["Usage / Rule", "Preposition", "Key Example"],
    headersEs: ["Uso / Regla", "Preposición", "Ejemplo Clave"],
    rows: [
      { ruleEn: "Cause or motive ('because of')", ruleEs: "Causa o motivo ('because of')", prep: "por", ex: "No fuimos por la lluvia." },
      { ruleEn: "Duration of time ('for 2 hours')", ruleEs: "Duración de tiempo", prep: "por", ex: "Estudié por dos horas." },
      { ruleEn: "Means of transport or communication", ruleEs: "Medio de transporte o comunicación", prep: "por", ex: "Mando la carta por correo / por tren." },
      { ruleEn: "Exchange, trade, or price ('in exchange for')", ruleEs: "Intercambio o precio", prep: "por", ex: "Pagué 20 dólares por el libro." },
      { ruleEn: "Movement through, along, or by ('through the park')", ruleEs: "Movimiento por / a través de ('through')", prep: "por", ex: "Paseamos por el parque." },
      { ruleEn: "Common fixed idiomatic expressions", ruleEs: "Expresiones fijas comunes", prep: "por", ex: "Por favor, por fin, por ejemplo, por si acaso." },
      { ruleEn: "Physical destination or heading toward", ruleEs: "Destino o dirección física", prep: "para", ex: "Salimos para Madrid mañana." },
      { ruleEn: "Recipient / Beneficiary ('for whom')", ruleEs: "Destinatario ('for whom')", prep: "para", ex: "Este regalo es para ti." },
      { ruleEn: "Purpose or goal (+ infinitive: 'in order to')", ruleEs: "Propósito u objetivo (+ infinitivo)", prep: "para", ex: "Estudio para aprender español." },
      { ruleEn: "Deadline or due date ('by Friday')", ruleEs: "Fecha límite ('deadline')", prep: "para", ex: "La tarea es para el viernes." },
      { ruleEn: "Personal opinion / Comparison standard", ruleEs: "Opinión personal / Estándar", prep: "para", ex: "Para mí, es muy importante." }
    ],
    tipEn: "💡 Mnemonic: POR = Cause / Route / Exchange. PARA = Destination / Deadline / Purpose.",
    tipEs: "💡 Regla Mnemotécnica: POR = Motivo / Trayecto / Intercambio. PARA = Destino / Plazo / Propósito."
  },

  to_become: {
    bannerEn: "In English, \"to become\" covers many scenarios, but Spanish requires choosing based on speed, effort, and permanence.",
    bannerEs: "En inglés solo se usa \"to become\", pero en español se elige según la velocidad, el esfuerzo y la permanencia.",
    headersEn: ["Verb", "Type of Change", "Effort / Nature", "Key Example"],
    headersEs: ["Verbo", "Tipo de Cambio", "Esfuerzo", "Ejemplo Clave"],
    rows: [
      { verb: "Ponerse + adj.", typeEn: "Sudden emotion or temporary physical appearance", typeEs: "Emoción / estado físico o ánimo pasajero", effortEn: "Involuntary, rapid, temporary", effortEs: "Involuntario, rápido", ex: "Se puso furioso / rojo / triste." },
      { verb: "Volverse + adj.", typeEn: "Radical transformation of personality or mental disposition", typeEs: "Transformación radical de personalidad", effortEn: "Deep, drastic, lasting shift", effortEs: "Profundo, drástico", ex: "Se volvió loco / rebelde / muy desconfiado." },
      { verb: "Hacerse + noun/adj.", typeEn: "Profession, status, political ideology, or religion", typeEs: "Profesión, estatus, ideología, religión", effortEn: "Conscious, with personal effort/time", effortEs: "Consciente, con tiempo y estudio", ex: "Se hizo médica / abogado / vegetariano." },
      { verb: "Llegar a ser + noun", typeEn: "Culmination of a long journey, career, or ambition", typeEs: "Culminación de una carrera exitosa", effortEn: "Long-term triumph through dedication", effortEs: "Meta final tras largo esfuerzo", ex: "Llegó a ser presidente de la empresa." }
    ],
    tipEn: "💡 Golden Rule: Rapid emotion = Ponerse. Drastic character shift = Volverse. College degree or profession = Hacerse.",
    tipEs: "💡 Regla de Oro: Emoción rápida = Ponerse. Cambio radical de conducta = Volverse. Título o carrera universitaria = Hacerse."
  },

  to_realize: {
    bannerEn: "⚠️ False Cognate Warning! In Spanish, 'realizar' NEVER means to mentally realize or become aware.",
    bannerEs: "⚠️ ¡Peligro de cognado falso! En español, realizar NUNCA significa percatarse mentalmente.",
    headersEn: ["Expression", "Real Meaning", "Correct Example"],
    headersEs: ["Expresión", "Significado Real", "Ejemplo Correcto"],
    rows: [
      { expr: "Darse cuenta de (que...)", isGood: true, meaningEn: "To become aware / realize mentally", meaningEs: "To become aware / realize mentally", ex: "\"Me di cuenta de que no tenía mi pasaporte.\"" },
      { expr: "Realizar (False Cognate!)", isGood: false, meaningEn: "To achieve, carry out, or fulfill a dream/project", meaningEs: "To achieve, carry out, fulfill a project or dream", ex: "\"El arquitecto realizó su gran proyecto.\"" }
    ],
    warningEn: "❌ Never say: \"Yo realicé que tenía tarea.\"\n✅ Always say: \"Me di cuenta de que tenía tarea.\"",
    warningEs: "❌ Nunca digas: \"Yo realicé que tenía tarea.\"\n✅ Siempre di: \"Me di cuenta de que tenía tarea.\""
  },

  personal_a: {
    bannerEn: "Mandatory whenever the direct object of the verb is a specific person or a beloved pet.",
    bannerEs: "Se usa obligatoriamente cuando el objeto directo del verbo es una persona específica o una mascota querida.",
    headersEn: ["Situation", "Takes \"a\"?", "Key Example"],
    headersEs: ["Situación", "¿Lleva \"a\"?", "Ejemplo Clave"],
    rows: [
      { sitEn: "Specific and known person", sitEs: "Persona humana específica y conocida", takes: "YES / SÍ", isYes: true, ex: "Visito a mi abuela en el hospital." },
      { sitEn: "Beloved pet or domestic animal", sitEs: "Mascota o animal doméstico querido", takes: "YES / SÍ", isYes: true, ex: "Paseo a mi perro por el parque." },
      { sitEn: "Inanimate object or thing", sitEs: "Cosa u objeto inanimado", takes: "NO", isYes: false, ex: "Compré el boleto de avión." },
      { sitEn: "Non-specific or indefinite person", sitEs: "Persona no específica / desconocida", takes: "NO", isYes: false, ex: "Busco un recepcionista bilingüe." },
      { sitEn: "With the verb tener (ordinary possession)", sitEs: "Con el verbo tener (posesión ordinaria)", takes: "NO", isYes: false, ex: "Tengo dos hermanos y un gato." }
    ],
    tipEn: "💡 Remember: a + el = al (Llamo al doctor).",
    tipEs: "💡 Recuerda: a + el = al (Llamo al doctor)."
  },

  reciprocal_reflexive: {
    bannerEn: "Reciprocal actions occur mutually between two or more people (\"each other\"), while reflexive actions affect the subject themselves.",
    bannerEs: "Las acciones recíprocas ocurren mutuamente entre dos o más personas (\"el uno al otro\"), mientras que las reflexivas recaen sobre el propio sujeto.",
    headersEn: ["Type", "Who receives action?", "Pronouns", "Example"],
    headersEs: ["Tipo", "¿Quién recibe la acción?", "Pronombres", "Ejemplo"],
    rows: [
      { type: "Reflexive / Reflexivo", targetEn: "The subject acts upon themselves", targetEs: "El propio sujeto (a sí mismo)", pron: "me, te, se, nos, os, se", ex: "\"Juan se mira en el espejo.\"" },
      { type: "Reciprocal / Recíproco", targetEn: "Mutually on each other (\"each other\")", targetEs: "Mutuamente el uno al otro (\"each other\")", pron: "ONLY plural! nos, os, se", ex: "\"Juan y Elena se miran el uno al otro.\"" }
    ],
    tipEn: "💡 Key clue: Reciprocal verbs ALWAYS require plural subjects (nosotros, vosotros, ellos/ellas/ustedes).",
    tipEs: "💡 Pista Clave: Los verbos recíprocos SIEMPRE requieren sujetos plurales (nosotros, vosotros, ellos/ellas/ustedes)."
  },

  saber_conocer_ser_estar: {
    bannerEn: "Contrasting foundational verb pairs (Saber & Conocer = \"to know\", Ser & Estar = \"to be\") and their special meanings in the preterite tense.",
    bannerEs: "Pares fundamentales de verbos (Saber y Conocer = \"to know\", Ser y Estar = \"to be\") y sus significados especiales en el tiempo pretérito.",
    headersEn: ["Pair & Meaning", "Fundamental Usage", "In Preterite (Special Meaning)"],
    headersEs: ["Par y Significado", "Uso Fundamental", "En Pretérito (Significado Especial)"],
    rows: [
      { 
        pair: "Saber", 
        meaningEn: "to know", 
        meaningEs: "to know", 
        useEn: "Facts, data, information, how-to (+ inf.)", 
        useEs: "Datos, hechos, información, cómo hacer algo (+ inf.)", 
        pret: "\"Supe la noticia ayer\" (I found out / learned)" 
      },
      { 
        pair: "Conocer", 
        meaningEn: "to know / be familiar with", 
        meaningEs: "to know / be familiar with", 
        useEn: "People (with 'a'), places, familiarity", 
        useEs: "Personas (con 'a'), lugares, familiaridad", 
        pret: "\"Conocí a María anoche\" (I met for the first time)" 
      },
      { 
        pair: "Ser (DOCTOR)", 
        meaningEn: "to be", 
        meaningEs: "to be", 
        useEn: "Description, Occupation, Characteristic, Time/Date, Origin, Material", 
        useEs: "Descripción, Ocupación, Característica, Hora, Origen, Material", 
        pret: "\"Fue una fiesta divertida\"" 
      },
      { 
        pair: "Estar (PLACE)", 
        meaningEn: "to be", 
        meaningEs: "to be", 
        useEn: "Position, Location, Action (-ndo), Condition, Emotion", 
        useEs: "Posición, Ubicación, Acción (-ndo), Condición, Emoción", 
        pret: "\"Estuve en el hotel tres días\"" 
      }
    ],
    noteEn: "📌 English Meanings Note:\n• Saber & Conocer both mean \"to know\" in English: Saber is for facts, data, and skills (how-to); Conocer is for people (with personal 'a') and places (familiarity).\n• Ser & Estar both mean \"to be\" in English: Ser is for inherent identity, occupation, traits, origin, and time (DOCTOR); Estar is for position, location, action (-ndo), condition, and emotions (PLACE).",
    noteEs: "📌 Nota sobre significados en inglés:\n• Saber y Conocer significan ambos \"to know\" en inglés: Saber se usa para hechos, datos y habilidades; Conocer se usa para personas (con 'a' personal) y lugares (familiaridad).\n• Ser y Estar significan ambos \"to be\" en inglés: Ser se usa para identidad inherente, ocupación, origen y hora (DOCTOR); Estar se usa para posición, ubicación, estados y emociones (PLACE).",
    tipEn: "💡 In the preterite: Saber = found out / learned news; Conocer = met someone for the first time.",
    tipEs: "💡 En pretérito: Saber = enterarse de algo; Conocer = conocer a alguien por primera vez."
  },

  preterite_families: {
    bannerEn: "The 7 verb families of the preterite tense and their irregular stem rules.",
    bannerEs: "Familias de verbos en el pretérito y sus reglas de raíz irregular.",
    headersEn: ["Family", "Specific Rule", "Examples"],
    headersEs: ["Familia", "Regla Específica", "Ejemplos"],
    rows: [
      { fam: "Regulars / Regulares", ruleEn: "-ar (-é, -aste, -ó, -amos, -aron) vs -er/-ir (-í, -iste, -ió, -imos, -ieron)", ruleEs: "-ar (-é, -aste, -ó, -amos, -aron) vs -er/-ir (-í, -iste, -ió, -imos, -ieron)", ex: "habló, comió, vivió" },
      { fam: "Stem-Changers (Sandal)", ruleEn: "ONLY -ir verbs! ONLY in 3rd person (él/ellos)! (e->i, o->u)", ruleEs: "¡SOLO verbos -ir! ¡SOLO en 3ª persona (él/ellos)! (e->i, o->u)", ex: "pidió/pidieron, durmió/durmieron, sirvió" },
      { fam: "Spelling (yo)", ruleEn: "-car -> qué, -gar -> gué, -zar -> cé", ruleEs: "-car -> qué, -gar -> gué, -zar -> cé", ex: "busqué, pagué, crucé, regué" },
      { fam: "Double Vowel (i->y)", ruleEn: "Double vowel in 3rd person (él/ellos)", ruleEs: "Doble vocal en 3ª persona", ex: "leyó/leyeron, creyó, oyó, destruyó" },
      { fam: "Radical U-stem", ruleEn: "Irregular stem WITHOUT accents (-e, -iste, -o, -imos, -ieron)", ruleEs: "Raíz irregular SIN acentos (-e, -iste, -o, -imos, -ieron)", ex: "estuve, tuve, anduve, puse, pude, supe" },
      { fam: "Radical I-stem", ruleEn: "hacer (hice/hizo), querer (quise), venir (vine)", ruleEs: "hacer (hice/hizo), querer (quise), venir (vine)", ex: "hice, hizo, quiso, vino" },
      { fam: "Radical J-stem", ruleEn: "Drop the 'i' in ellos (-eron)", ruleEs: "Terminan en -eron en ellos (sin 'i')", ex: "dije/dijeron, traje/trajeron, conduje/condujeron" }
    ],
    warningEn: "⚠️ Critical Rule: Verbs in -ar and -er (like volver, devolver, entender) NEVER stem-change in the preterite (*ellos devolvieron*, *él entendió*).",
    warningEs: "⚠️ Regla Crítica: Los verbos -ar y -er (como volver, devolver, entender) NUNCA tienen cambio de raíz en pretérito (*ellos devolvieron*, *él entendió*)."
  },

  preterite_sandals: {
    bannerEn: "👟 The Sandal Rule: ONLY -ir verbs change stems in the preterite, and ONLY in the 3rd person singular (él/ella/usted) and 3rd person plural (ellos/ellas/ustedes). The vowels change e ➔ i or o ➔ u.",
    bannerEs: "👟 La Regla de la Sandalia: ¡SOLO los verbos -ir cambian de raíz en pretérito, y ÚNICAMENTE en 3ª persona singular (él/ella/usted) y plural (ellos/ellas/ustedes)! Las vocales cambian e ➔ i u o ➔ u.",
    headersEn: ["Infinitive", "Stem Shift", "3rd Person Singular", "3rd Person Plural", "Key Context"],
    headersEs: ["Infinitivo", "Cambio", "3ª Persona Singular", "3ª Persona Plural", "Contexto Clave"],
    rows: [
      { verb: "pedir", shift: "e ➔ i", sing: "pidió", plur: "pidieron", exEn: "El cliente pidió una camisa.", exEs: "El cliente pidió una camisa." },
      { verb: "servir", shift: "e ➔ i", sing: "sirvió", plur: "sirvieron", exEn: "Los meseros sirvieron la comida.", exEs: "Los meseros sirvieron la comida." },
      { verb: "dormir", shift: "o ➔ u", sing: "durmió", plur: "durmieron", exEn: "El bebé durmió ocho horas.", exEs: "El bebé durmió ocho horas." },
      { verb: "preferir", shift: "e ➔ i", sing: "prefirió", plur: "prefirieron", exEn: "Ella prefirió pagar en efectivo.", exEs: "Ella prefirió pagar en efectivo." },
      { verb: "vestirse", shift: "e ➔ i", sing: "se vistió", plur: "se vistieron", exEn: "Él se vistió con un traje azul.", exEs: "Él se vistió con un traje azul." },
      { verb: "repetir", shift: "e ➔ i", sing: "repitió", plur: "repitieron", exEn: "El profesor repitió la regla.", exEs: "El profesor repitió la regla." },
      { verb: "seguir", shift: "e ➔ i", sing: "siguió", plur: "siguieron", exEn: "Ellos siguieron las instrucciones.", exEs: "Ellos siguieron las instrucciones." },
      { verb: "morir", shift: "o ➔ u", sing: "murió", plur: "murieron", exEn: "La planta murió por el frío.", exEs: "La planta murió por el frío." }
    ],
    warningEn: "⚠️ Crucial Contrast: -ar and -er stem-changing verbs (like cerrar, volver, devolver, entender) NEVER change in the preterite (*cerró, volvió, devolvieron, entendió*). Only -ir verbs change!",
    warningEs: "⚠️ Contraste Crucial: Los verbos -ar y -er con cambio en presente (como cerrar, volver, devolver, entender) NUNCA cambian en pretérito (*cerró, volvió, devolvieron, entendió*). ¡Solo los verbos -ir!",
    tipEn: "💡 Why called 'Sandal Verbs'? Because when arranged in a traditional 2-column conjugation chart (yo/tú/él on the left, nosotros/vosotros/ellos on the right), drawing a loop around only the 3rd person forms (bottom row) resembles the shape of a sandal sole!",
    tipEs: "💡 ¿Por qué se llaman 'Verbos Sandalia'? Porque en la tabla tradicional de conjugación, al encerrar únicamente las formas de tercera persona (fila inferior: él y ellos), el contorno parece la suela de una sandalia."
  },

  preterite_spelling: {
    bannerEn: "✍️ Phonetic Conservation: Verbs ending in -car, -gar, and -zar undergo a spelling change EXCLUSIVELY in the 1st person singular ('yo') of the preterite to preserve their original consonant pronunciation before the vowel 'e'. All other persons are 100% regular.",
    bannerEs: "✍️ Conservación Fonética: Los verbos en -car, -gar y -zar sufren un cambio ortográfico EXCLUSIVAMENTE en la 1ª persona singular ('yo') del pretérito para conservar el sonido consonántico original ante la vocal 'e'. Todas las demás personas son 100% regulares.",
    headersEn: ["Ending Category", "Yo Form Shift", "Example Verb", "Preterite Yo Form", "Other Persons (Regular)"],
    headersEs: ["Terminación", "Cambio en Yo", "Verbo Ejemplo", "Forma Yo Pretérito", "Otras Personas (Regulares)"],
    rows: [
      { cat: "-car", shift: "c ➔ qu", verb: "buscar", yoForm: "busqué", other: "buscaste, buscó, buscamos, buscaron" },
      { cat: "-car", shift: "c ➔ qu", verb: "practicar", yoForm: "practiqué", other: "practicaste, practicó, practicamos" },
      { cat: "-car", shift: "c ➔ qu", verb: "sacar", yoForm: "saqué", other: "sacaste, sacó la basura, sacamos" },
      { cat: "-gar", shift: "g ➔ gu", verb: "pagar", yoForm: "pagué", other: "pagaste, pagó en efectivo, pagamos" },
      { cat: "-gar", shift: "g ➔ gu", verb: "llegar", yoForm: "llegué", other: "llegaste, llegó a tiempo, llegamos" },
      { cat: "-gar", shift: "g ➔ gu", verb: "entregar", yoForm: "entregué", other: "entregaste, entregó la tarea, entregamos" },
      { cat: "-zar", shift: "z ➔ c", verb: "empezar", yoForm: "empecé", other: "empezaste, empezó, empezamos, empezaron" },
      { cat: "-zar", shift: "z ➔ c", verb: "almorzar", yoForm: "almorcé", other: "almorzaste, almorzó, almorzamos" },
      { cat: "-zar", shift: "z ➔ c", verb: "cruzar", yoForm: "crucé", other: "cruzaste, cruzó la calle, cruzamos" }
    ],
    tipEn: "💡 Memory Aid: The letters c, g, and z sound different before 'e' (ce = /se/, ge = /he/, ze = forbidden). The shifts to qu, gu, and c preserve the /k/, /g/, and /s/ sounds: busqué, pagué, empecé.",
    tipEs: "💡 Ayuda Memoria: Las letras c, g y z sonarían distinto ante 'e'. Los cambios a qu, gu y c mantienen los sonidos originales /k/, /g/ y /s/: busqué, pagué, empecé."
  },

  devolver_volver: {
    bannerEn: "Returning an object or money vs returning physically as a person.",
    bannerEs: "Devolver un objeto o dinero vs regresar físicamente como persona.",
    headersEn: ["Verb", "Meaning", "Key Example"],
    headersEs: ["Verbo", "Significado", "Ejemplo Clave"],
    rows: [
      { verb: "Devolver", meanEn: "To return an item, object, or money to a person or store", meanEs: "Regresar un objeto o dinero a su tienda o lugar", ex: "\"Tengo que devolver estos pantalones a la tienda.\"" },
      { verb: "Volver", meanEn: "To return or come back physically as a person", meanEs: "Regresar una persona físicamente", ex: "\"Nosotros volvimos de las vacaciones ayer.\"" }
    ],
    tipEn: "💡 Quick test: If you are returning an object, use DEVOLVER. If a human is returning, use VOLVER.",
    tipEs: "💡 Prueba rápida: Si devuelves una cosa, usa DEVOLVER. Si una persona regresa, usa VOLVER."
  },

  preterite_imperfect: {
    bannerEn: "PRETERITE (perfective aspect) narrates completed past actions, sequences ('primero... luego'), or sudden interruptions ('de repente'). IMPERFECT (progressive aspect) describes ongoing background actions, simultaneous events ('mientras'), habitual routines, weather, age, and time.",
    bannerEs: "El PRETÉRITO (aspecto perfecto) narra acciones completadas, secuencias ('primero... luego') o interrupciones repentinas ('de repente'). El IMPERFECTO (aspecto progresivo) describe acciones en progreso, simultáneas ('mientras'), hábitos, clima, edad y hora.",
    headersEn: ["Tense / Aspect", "Usage / Trigger Phrases", "Key Example"],
    headersEs: ["Tiempo / Aspecto", "Uso / Frases Clave", "Ejemplo Clave"],
    rows: [
      { ruleEn: "Preterite: Completed action at specific past time", ruleEs: "Pretérito: Acción completada en tiempo específico", prep: "ayer, anoche, el año pasado", ex: "El año pasado celebramos su aniversario de oro." },
      { ruleEn: "Preterite + Preterite: Sequential completed events", ruleEs: "Pretérito + Pretérito: Secuencia de eventos", prep: "primero, luego, entonces", ex: "Primero rompimos la piñata y luego comimos pastel." },
      { ruleEn: "Imperfect: Habitual, repeated or usual actions in past", ruleEs: "Imperfecto: Acciones habituales o repetidas", prep: "siempre, todos los años", ex: "Cuando éramos jóvenes siempre nos divertíamos en las fiestas." },
      { ruleEn: "Imperfect + Imperfect: Simultaneous ongoing actions", ruleEs: "Imperfecto + Imperfecto: Acciones simultáneas", prep: "mientras, y", ex: "La banda tocaba música y mis tíos se sentían nostálgicos." },
      { ruleEn: "Imperfect + Preterite: Ongoing action interrupted", ruleEs: "Imperfecto + Pretérito: Acción en curso interrumpida", prep: "cuando, de repente, de pronto", ex: "Nuestra prima bailaba cuando su novio llegó a la fiesta." },
      { ruleEn: "Imperfect: Time, Age, Weather & Background", ruleEs: "Imperfecto: Hora, Edad, Clima y Fondo", prep: "eran las..., tenía... años, hacía...", ex: "Eran las diez y hacía buen tiempo cuando comenzó." },
      { ruleEn: "Imperfect: The 3 Irregulars (ser, ir, ver)", ruleEs: "Imperfecto: Los 3 Irregulares (ser, ir, ver)", prep: "era, iba, veía", ex: "La casa de mi niñez era azul con una puerta verde." }
    ],
    tipEn: "💡 Golden Rule: Background / ongoing / simultaneous = IMPERFECT. Sequential / completed / interrupting = PRETERITE.",
    tipEs: "💡 Regla de Oro: Fondo / en curso / simultáneo = IMPERFECTO. Secuencial / completado / interrupción = PRETÉRITO."
  },

  aspect_combinations: {
    bannerEn: "Unidad 6 focuses on how Preterite (perfective aspect) and Imperfect (progressive/background aspect) combine inside the same narrative sentence.",
    bannerEs: "La Unidad 6 se enfoca en cómo se combinan el Pretérito (aspecto perfectivo) y el Imperfecto (aspecto progresivo/de fondo) dentro de la misma narración.",
    headersEn: ["Narrative Pattern", "Tense Formula", "Key Example"],
    headersEs: ["Patrón Narrativo", "Fórmula Verbal", "Ejemplo Clave"],
    rows: [
      { ruleEn: "Simultaneous Ongoing Actions ('while / at the same time')", ruleEs: "Acciones Simultáneas en Progreso ('mientras / al mismo tiempo')", prep: "Imperfecto + Imperfecto", ex: "\"Mientras la banda tocaba, los invitados comían bocadillos.\"" },
      { ruleEn: "Ongoing Action Interrupted ('when / suddenly')", ruleEs: "Acción en Curso Interrumpida ('cuando / de repente')", prep: "Imperfecto + Pretérito", ex: "\"Cortábamos el pastel cuando de repente sonó el teléfono.\"" },
      { ruleEn: "Rapid Sequential Events ('first / then / so')", ruleEs: "Eventos Secuenciales Rápidos ('primero / luego / entonces')", prep: "Pretérito + Pretérito", ex: "\"Primero brindamos y luego rompimos la piñata.\"" },
      { ruleEn: "Background Setting + Main Event (Time / Age / Weather)", ruleEs: "Escenario de Fondo + Evento Principal (Hora / Edad / Clima)", prep: "Imperfecto (fondo) + Pretérito", ex: "\"Eran las diez de la noche cuando empezaron los fuegos artificiales.\"" },
      { ruleEn: "Reflexive Milestones vs. Habitual Childhood", ruleEs: "Hitos Reflexivos vs. Niñez Habitual", prep: "Pretérito (hito) / Imperfecto (hábito)", ex: "\"El novio se puso celoso.\" vs. \"Siempre nos divertíamos mucho.\"" }
    ],
    tipEn: "💡 Cue Words: 'mientras / al mismo tiempo' ➔ usually Imperfect + Imperfect. 'de repente / de pronto / inmediatamente' ➔ Preterite!",
    tipEs: "💡 Palabras Clave: 'mientras / al mismo tiempo' ➔ normalmente Imperfecto + Imperfecto. 'de repente / de pronto / inmediatamente' ➔ ¡Pretérito!"
  },

  non_action_verbs: {
    bannerEn: "Stative ('non-action') verbs and emotion/physical condition verbs shift meaning between IMPERFECT (ongoing state, prior acquaintance, background) and PRETERITE (onset/change of state, first-time event, incident, refusal).",
    bannerEs: "Los verbos sin acción y de emoción/estado físico cambian de significado entre el IMPERFECTO (estado continuo, conocimiento previo, fondo) y el PRETÉRITO (inicio/cambio de estado, primera vez, incidente, rechazo).",
    headersEn: ["Verb", "Imperfect (Ongoing / Background)", "Preterite (Onset / Event / Change)"],
    headersEs: ["Verbo", "Imperfecto (Continuo / Fondo)", "Pretérito (Inicio / Evento / Cambio)"],
    rows: [
      { ruleEn: "Conocer", ruleEs: "Conocer", prep: "conocía (was acquainted with)", ex: "conocí (met for the first time)" },
      { ruleEn: "Saber", ruleEs: "Saber", prep: "sabía (knew facts)", ex: "supe (found out / discovered)" },
      { ruleEn: "Haber", ruleEs: "Haber", prep: "había (there was/were background)", ex: "hubo (there was/were an incident)" },
      { ruleEn: "Poder", ruleEs: "Poder", prep: "podía (had ability)", ex: "pudo (managed to / succeeded)" },
      { ruleEn: "Querer / No querer", ruleEs: "Querer / No querer", prep: "quería (wanted / had desire)", ex: "quiso (tried) / no quiso (refused)" },
      { ruleEn: "Hacer (weather)", ruleEs: "Hacer (clima)", prep: "hacía frío (general weather)", ex: "hizo calor (specific/bounded weather)" },
      { ruleEn: "Estar / Sentirse / Ponerse", ruleEs: "Estar / Sentirse / Ponerse", prep: "estaba / se sentía / se ponía (ongoing or habitual state)", ex: "estuvo / se sintió / se puso (got/became — onset of condition)" },
      { ruleEn: "Tener (hambre, frío, miedo...)", ruleEs: "Tener (hambre, frío, miedo...)", prep: "tenía calor (ongoing condition)", ex: "tuvo hambre (suddenly got hungry)" }
    ],
    tipEn: "💡 Onset Cue: Words like 'de pronto' or 'cuando' with emotions/tener expressions trigger PRETERITE (onset: 'got dizzy', 'got hungry'). Habitual cues like 'siempre' or 'cada año' keep IMPERFECT.",
    tipEs: "💡 Pista de Inicio: Marcadores como 'de pronto' o 'cuando' con emociones/tener activan el PRETÉRITO (inicio). Marcadores habituales como 'siempre' o 'cada año' mantienen el IMPERFECTO."
  },

  indefinite_negative: {
    bannerEn: "In Spanish, negative words require double negatives when placed after the verb ('No' + verb + negative). Words placed before the verb act as subjects and do not take 'no'.",
    bannerEs: "En español se usa la doble negación cuando la palabra negativa va después del verbo ('No' + verbo + negativa). Si va antes del verbo como sujeto, no se usa 'no'.",
    headersEn: ["Affirmative (Indefinite)", "Negative Equivalent", "Key Example"],
    headersEs: ["Afirmativa (Indefinida)", "Equivalente Negativa", "Ejemplo Clave"],
    rows: [
      { ruleEn: "Alguien (Someone / Anyone)", ruleEs: "Alguien (Alguien)", prep: "Nadie (No one / Nobody)", ex: "\"Nadie compra periódicos hoy en día.\" / \"No vi a nadie.\"" },
      { ruleEn: "Algo (Something / Anything)", ruleEs: "Algo (Algo)", prep: "Nada (Nothing / Not anything)", ex: "\"Nada es fácil.\" / \"No tengo nada en los bolsillos.\"" },
      { ruleEn: "Siempre (Always)", ruleEs: "Siempre (Siempre)", prep: "Nunca / Jamás (Never)", ex: "\"Nunca compro ropa en la tienda.\" / \"No voy nunca.\"" },
      { ruleEn: "También (Also / Too)", ruleEs: "También (También)", prep: "Tampoco (Neither / Not either)", ex: "\"No uso esa aplicación tampoco.\"" },
      { ruleEn: "Algún / alguno/a/os/as (Some / Any)", ruleEs: "Algún / alguno/a/os/as", prep: "Ningún / ninguno/a (None / Not any)", ex: "\"No tengo ningún libro en mi tableta.\"" },
      { ruleEn: "O... o (Either... or)", ruleEs: "O... o", prep: "Ni... ni (Neither... nor)", ex: "\"No tenemos ni computadora ni tableta.\"" }
    ],
    warningEn: "⚠️ Double Negative Rule: When a negative word follows the verb, you MUST place 'no' before the verb (e.g., \"No vi a nadie\", NEVER *\"Vi a nadie\"*). When the negative word is before the verb, do NOT use 'no' (\"Nadie vino\").",
    warningEs: "⚠️ Regla de Doble Negación: Si la palabra negativa va después del verbo, es OBLIGATORIO poner 'no' antes del verbo (\"No vi a nadie\"). Si va antes del verbo, NO uses 'no' (\"Nadie vino\")."
  },

  comparatives: {
    bannerEn: "Comparisons of equality use TAN (with adjectives/adverbs) or TANTO/A/OS/AS (matching nouns) + COMO. Comparisons of inequality use MÁS / MENOS + QUE (or DE before numbers).",
    bannerEs: "Las comparaciones de igualdad usan TAN (adjetivos/adverbios) o TANTO/A/OS/AS (sustantivos) + COMO. Las de desigualdad usan MÁS / MENOS + QUE (o DE con números).",
    headersEn: ["Type of Comparison", "Grammar Structure", "Key Example"],
    headersEs: ["Tipo de Comparación", "Estructura Gramatical", "Ejemplo Clave"],
    rows: [
      { ruleEn: "Equality: Adjectives / Adverbs", ruleEs: "Igualdad: Adjetivos / Adverbios", prep: "tan + adj/adv + como", ex: "\"Un enfermero es tan importante como un médico.\"" },
      { ruleEn: "Equality: Nouns (Gender/Number Agreement)", ruleEs: "Igualdad: Sustantivos (Concordancia)", prep: "tanto/a/os/as + sust. + como", ex: "\"El músico tiene tantos instrumentos como el cantante.\"" },
      { ruleEn: "Equality: Verbs", ruleEs: "Igualdad: Verbos", prep: "verbo + tanto como", ex: "\"Yo corro tanto como un futbolista.\"" },
      { ruleEn: "Inequality: Adjectives / Adverbs / Nouns", ruleEs: "Desigualdad: Adjetivos / Sustantivos", prep: "más / menos + palabra + que", ex: "\"Ella camina más que yo.\" / \"Estudia menos horas que tú.\"" },
      { ruleEn: "Inequality: Numbers (Quantity)", ruleEs: "Desigualdad: Cifras Numéricas", prep: "más de / menos de + número", ex: "\"El portátil cuesta más de quinientos dólares.\"" },
      { ruleEn: "Irregular Comparatives", ruleEs: "Comparativos Irregulares", prep: "mejor, peor, mayor, menor", ex: "\"Esta serie es mejor que la otra.\" / \"Mi hermano es menor que yo.\"" }
    ],
    tipEn: "💡 Number Alert: Always use 'más de' or 'menos de' when comparing numerical quantities (e.g., 'más de 10 dólares', never *'más que 10 dólares'*).",
    tipEs: "💡 Alerta de Números: Usa 'más de' o 'menos de' con cantidades numéricas ('más de 10 dólares', nunca *'más que 10 dólares'*)."
  }
};
