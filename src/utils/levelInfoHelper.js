// Level metadata and pedagogical guidance for Spanish 102 Quest Stages and Levels

export function getLevelInfo(stageNum, levelNum, isEarlyBoss = false, translate = false) {
  if (levelNum === 25 && isEarlyBoss) {
    return {
      title: translate 
        ? `⚡ Desafío de Salto (Jefe de Unidad ${stageNum}) • Skip Challenge`
        : `⚡ Desafío de Salto (Jefe de Unidad ${stageNum})`,
      focus: translate 
        ? "Sudden Death • 30 Questions" 
        : "Muerte Súbita (Sudden Death) • 30 Preguntas",
      desc: translate
        ? `Early Skip Challenge! Face the Unit Boss directly to bypass all 24 lessons of Unit ${stageNum}. Extended 30-question advanced synthesis assessment in Sudden Death: a single mistake terminates the challenge immediately!`
        : `¡Reto de Salto Anticipado! Enfréntate directamente al Jefe para saltarte las 24 lecciones de la Unidad ${stageNum}. Evaluación extendida de 30 preguntas de síntesis avanzada en Muerte Súbita: ¡un solo fallo termina el reto de inmediato!`
    };
  }

  if (stageNum === 1) {
    switch (levelNum) {
      case 1:
        return {
          title: translate ? "Saludos y Artículos (Greetings & Articles)" : "Saludos y Artículos",
          focus: "Greetings, Conversation & Articles",
          desc: "Review core greetings, polite phrases, definite/indefinite articles (el/la/los/las), and basic conversation nouns."
        };
      case 2:
        return {
          title: translate ? "Familia y Personas (Family & People)" : "Familia y Personas",
          focus: "Family Members & Professions",
          desc: "Practice family relations, professions, and subject pronoun identification."
        };
      case 3:
        return {
          title: translate ? "La Casa y Comida (The House & Food)" : "La Casa y Comida",
          focus: "The House, Kitchen & Food",
          desc: "Rooms, tableware, common foods, and daily breakfast/dinner items."
        };
      case 4:
        return {
          title: translate ? "Deportes y El Clima (Sports & Weather)" : "Deportes y El Clima",
          focus: "Sports, Hobbies & Weather",
          desc: "Athletics, leisure activities, seasons, weather adjectives, and date expressions."
        };
      case 5:
        return {
          title: translate ? "Verbos Regulares en Presente (Regular Present Verbs)" : "Verbos Regulares en Presente",
          focus: "Regular -ar, -er, -ir Verbs",
          desc: "Present tense regular verb conjugations (hablar, comer, vivir) across all grammatical persons."
        };
      case 6:
        return {
          title: translate ? "Cambio de Raíz: O ➔ UE (Stem Changers: O ➔ UE)" : "Cambio de Raíz: O ➔ UE",
          focus: "Stem-Changing Verbs (o ➔ ue)",
          desc: "Conjugations and fill-in-the-blank drills for dormir, poder, volver, almorzar, and costar."
        };
      case 7:
        return {
          title: translate ? "Cambio de Raíz: E ➔ IE (Stem Changers: E ➔ IE)" : "Cambio de Raíz: E ➔ IE",
          focus: "Stem-Changing Verbs (e ➔ ie)",
          desc: "Conjugations and sentences for querer, preferir, empezar, entender, and pensar."
        };
      case 8:
        return {
          title: translate ? "Cambio de Raíz: E ➔ I (Stem Changers: E ➔ I)" : "Cambio de Raíz: E ➔ I",
          focus: "Stem-Changing Verbs (e ➔ i)",
          desc: "Conjugations and sentences for pedir, servir, repetir, and seguir."
        };
      case 9:
        return {
          title: translate ? "Verbos Irregulares en Yo (Irregular 'Yo' Form Verbs)" : "Verbos Irregulares en Yo",
          focus: "Irregular 'Yo' Form Verbs",
          desc: "Mastering unique first-person present forms: hago, salgo, pongo, traigo, and veo."
        };
      case 10:
        return {
          title: translate ? "Verbos Clave de Alta Frecuencia (Core High-Frequency Verbs)" : "Verbos Clave de Alta Frecuencia",
          focus: "Core Irregulars (ir, ser, estar, tener)",
          desc: "Contrast between ser vs estar, destination ir, and idiomatic expressions with tener."
        };
      case 11:
        return {
          title: translate ? "Saber vs Conocer (Knowing Facts vs People)" : "Saber vs Conocer",
          focus: "Verbs for Knowing",
          desc: "Knowing facts, skills, and how to do things (saber) vs acquaintance with people and places (conocer with personal 'a')."
        };
      case 12:
        return {
          title: translate ? "Verbos como Gustar (Verbs Like Gustar)" : "Verbos como Gustar",
          focus: "Verbs Structured Like Gustar",
          desc: "Structures with indirect pronouns: me gusta/gustan, te encanta, nos interesa, and les fascina."
        };
      case 13:
        return {
          title: translate ? "Preguntas y Conectores (Questions & Conjunctions)" : "Preguntas y Conectores",
          focus: "Interrogatives & Conjunctions",
          desc: "Question words (qué, cuál, cómo, cuándo, por qué) and coordinating conjunctions (pero, porque, y, o)."
        };
      case 14:
        return {
          title: translate ? "Concordancia de Adjetivos (Adjective Agreement)" : "Concordancia de Adjetivos",
          focus: "Adjective Agreement & Position",
          desc: "Gender and number agreement for descriptive, physical, personality, and possessive adjectives."
        };
      case 15:
        return {
          title: translate ? "Adverbios y Preposiciones (Adverbs & Prepositions)" : "Adverbios y Preposiciones",
          focus: "Location & Frequency",
          desc: "Spatial location words (debajo de, encima de, cerca de) and time/frequency adverbs (siempre, a menudo, nunca)."
        };
      case 16:
        return {
          title: translate ? "Construcción de Oraciones I (Sentence Construction I)" : "Construcción de Oraciones I",
          focus: "Sentence Synthesis: Core Clauses",
          desc: "Interactive word ordering puzzles with subject-verb-object arrangement and distractor handling."
        };
      case 17:
        return {
          title: translate ? "Construcción de Oraciones II (Sentence Construction II)" : "Construcción de Oraciones II",
          focus: "Sentence Synthesis: Modals & Infinitives",
          desc: "Puzzles combining modal auxiliaries (poder, querer, preferir) directly followed by infinitives."
        };
      case 18:
        return {
          title: translate ? "Verbos Reflexivos y Rutina (Reflexive Verbs & Routine Review)" : "Verbos Reflexivos y Rutina",
          focus: "101 Reflexive Foundations",
          desc: "Reflexive pronouns and daily routine actions (levantarse, acostarse, vestirse) in the present tense."
        };
      case 19:
        return {
          title: translate ? "Preguntas y Respuestas Complejas (Complex Questions & Answers)" : "Preguntas y Respuestas Complejas",
          focus: "Interrogative Syntax & Conversational Flow",
          desc: "Formulating interrogative clauses and matching logical conversational responses."
        };
      case 20:
        return {
          title: translate ? "Contraste Fundamental: Ser vs Estar & Saber vs Conocer (Foundational Contrasts)" : "Contraste Fundamental: Ser vs Estar & Saber vs Conocer",
          focus: "101 High-Frequency Contrasts",
          desc: "Targeted decisions distinguishing permanent characteristics/locations and knowledge of facts vs familiarity with people."
        };
      case 21:
        return {
          title: translate ? "Desafío de Concordancia y Plurales (Agreement & Plurals Challenge)" : "Desafío de Concordancia y Plurales",
          focus: "Syntactic Precision: Gender, Number & Modifiers",
          desc: "Multi-element agreement drills ensuring adjectives, articles, and verbs match their subjects."
        };
      case 22:
        return {
          title: translate ? "Traducción Contextual I: Vida Cotidiana (Contextual Translation I: Daily Life)" : "Traducción Contextual I: Vida Cotidiana",
          focus: "Applied Dialogue & Real-World Scenarios",
          desc: "Interactive sentence building for restaurant orders, campus life, and family discussions."
        };
      case 23:
        return {
          title: translate ? "Traducción Contextual II: Diálogos y Preguntas (Contextual Translation II: Dialogues)" : "Traducción Contextual II: Diálogos y Preguntas",
          focus: "Advanced Sentence Ordering & Distractor Traps",
          desc: "Complex English-to-Spanish sentence translations with targeted grammar distractors."
        };
      case 24:
        return {
          title: translate ? "Ensayo General de Nivel 101 (101 Grand Rehearsal)" : "Ensayo General de Nivel 101",
          focus: "Pre-Boss Cumulative Challenge",
          desc: "The final rehearsal covering all 101 topics before taking on the Unit 1 Review Gate."
        };
      case 25:
        return {
          title: translate ? "🛡️ Puerta de Revisión (Jefe de Unidad 1) • Review Gate" : "🛡️ Puerta de Revisión (Jefe de Unidad 1)",
          focus: "Boss Battle: 101 Review Gate",
          desc: "Comprehensive evaluation across all Spanish 101 topics. Requires a strict 80% passing grade (16/20) to unlock Unidad 2."
        };
      default:
        return { 
          title: translate ? `Nivel ${levelNum} (Level ${levelNum})` : `Nivel ${levelNum}`, 
          focus: translate ? "Repaso 101 (101 Review)" : "Repaso 101", 
          desc: translate ? `Practice level ${levelNum}.` : `Nivel de práctica ${levelNum}.` 
        };
    }
  } else if (stageNum === 2) {
    if (levelNum <= 5) {
      return {
        title: translate ? `El Cuerpo y Salud (The Body & Health) (Pt. ${levelNum})` : `El Cuerpo y Salud (Pt. ${levelNum})`,
        focus: "Body Parts, Health Emergencies & Initial Vocab",
        desc: "Essential vocabulary for anatomy, health conditions, illness symptoms, and doctor visits (Levels 1–5 Vocab Intro)."
      };
    } else if (levelNum <= 10) {
      return {
        title: translate ? `Rutina Diaria y Verbos Reflexivos (Daily Routine & Reflexives) (Pt. ${levelNum - 5})` : `Rutina Diaria y Verbos Reflexivos (Pt. ${levelNum - 5})`,
        focus: "Daily Routine, Hygiene Verbs & Reflexive Pronouns",
        desc: "Reflexive pronouns (me, te, se, nos) and hygiene verbs (levantarse, ducharse, cepillarse, vestirse)."
      };
    } else if (levelNum <= 15) {
      return {
        title: translate ? `Emociones, Estados y Verbos Recíprocos (Emotions & Reciprocals) (Pt. ${levelNum - 10})` : `Emociones, Estados y Verbos Recíprocos (Pt. ${levelNum - 10})`,
        focus: "Emotions, Reciprocals & Por/Para Triggers",
        desc: "Reciprocal verbs (abrazarse, besarse), expressions of emotional states, and distinctions between Por and Para."
      };
    } else if (levelNum <= 19) {
      return {
        title: translate ? `Contrastes de Uso & Vocabulario Final (Usage Contrasts & Final Vocab) (Pt. ${levelNum - 15})` : `Contrastes de Uso & Vocabulario Final (Pt. ${levelNum - 15})`,
        focus: "Usage Contrasts (Por vs Para, Ponerse vs Sentirse) & Final Vocab Completion",
        desc: "Targeted contrast decisions, idioms with por/para, emotional transitions, and final unit vocabulary mastery (147/147 words completed by Level 19)."
      };
    } else if (levelNum <= 24) {
      return {
        title: translate ? `Síntesis de Unidad 2: Maestría Activa (Unidad 2 Active Synthesis) (Pt. ${levelNum - 19})` : `Síntesis de Unidad 2: Maestría Activa (Pt. ${levelNum - 19})`,
        focus: "100% Active Challenge • Zero Flashcards",
        desc: "Pure active mastery: advanced sentence builder puzzles, medical consultation dialogues, reflexive syntax, and contrastive decisions with zero flashcards."
      };
    } else {
      return {
        title: translate ? "🛡️ Puerta de Revisión (Jefe de Unidad 2) • Review Gate" : "🛡️ Puerta de Revisión (Jefe de Unidad 2)",
        focus: "Boss Battle: Unidad 2 Review Gate",
        desc: "Comprehensive final evaluation across all Unidad 2 topics. Requires 80% (16/20) to unlock Unidad 3."
      };
    }
  } else if (stageNum === 3) {
    if (levelNum <= 5) {
      return {
        title: translate ? `Tareas, Mandados y la 'a' Personal (Chores & Personal 'a') (Pt. ${levelNum})` : `Tareas, Mandados y la 'a' Personal (Pt. ${levelNum})`,
        focus: "Chores, Errands & Personal 'a' with Direct Objects",
        desc: "Household tasks, errands, personal care objects, and the personal 'a' with specific person direct objects."
      };
    } else if (levelNum <= 10) {
      return {
        title: translate ? `De Compras y Pretérito Regular (Shopping & Regular Preterite) (Pt. ${levelNum - 5})` : `De Compras y Pretérito Regular (Pt. ${levelNum - 5})`,
        focus: "Shopping, Stores & Regular Preterite (-car/-gar/-zar yo changes)",
        desc: "Clothing, sizes, supermarket items, regular past tense endings (-é, -í), and -car/-gar/-zar yo spelling shifts (busqué, pagué, empecé)."
      };
    } else if (levelNum <= 14) {
      return {
        title: translate ? `Pretérito de Sandalia y Pronombres de Objeto Directo (Pt. ${levelNum - 10})` : `Pretérito de Sandalia y Pronombres DO (Pt. ${levelNum - 10})`,
        focus: "Sandal Verbs (e->i, o->u in 3rd person) & DO Pronoun Placement (lo/la/los/las)",
        desc: "Mastering sandal shifts (pidió/durmió/se vistió - 3rd person only) and DO pronoun placement (before conjugated verbs or attached to infinitives). All 83 unit words introduced by Level 14!"
      };
    } else if (levelNum <= 19) {
      return {
        title: translate ? `Pretérito Reflexivo y Diálogos de Tienda (Reflexive Preterite & Shopping) (Pt. ${levelNum - 14})` : `Pretérito Reflexivo y Diálogos de Tienda (Pt. ${levelNum - 14})`,
        focus: "Reflexive Preterites (probarse, ponerse, vestirse), Twin Verbs (fui/di/vi) & Retail Decisions",
        desc: "Combining reflexive pronouns with the preterite tense (me probé, se puso, se vistió), irregular twin verbs, and shopping dialogues with zero flashcards."
      };
    } else if (levelNum <= 24) {
      return {
        title: translate ? `Síntesis de Unidad 3: Traducción en Pasado (Unidad 3 Past Synthesis) (Pt. ${levelNum - 19})` : `Síntesis de Unidad 3: Traducción en Pasado (Pt. ${levelNum - 19})`,
        focus: "100% Active Challenge • Zero Flashcards",
        desc: "Pure active mastery: complex past narrative sentence builders, reflexive preterite combinations, DO pronoun substitutions, and shopping conversations."
      };
    } else {
      return {
        title: translate ? "🛡️ Puerta de Revisión (Jefe de Unidad 3) • Review Gate" : "🛡️ Puerta de Revisión (Jefe de Unidad 3)",
        focus: "Boss Battle: Unidad 3 Review Gate",
        desc: "Final evaluation for Unidad 3. Requires 80% (16/20) to unlock Unidad 4."
      };
    }
  } else if (stageNum === 4) {
    if (levelNum <= 5) {
      return {
        title: translate ? `Viajes, Transporte y Aeropuertos (Travel & Airports) (Pt. ${levelNum})` : `Viajes, Transporte y Aeropuertos (Pt. ${levelNum})`,
        focus: "Travel, Airports, Trains & Flight Navigation",
        desc: "Airport navigation, trains, flights, luggage, and completed travel action narratives in the preterite."
      };
    } else if (levelNum <= 10) {
      return {
        title: translate ? `Hoteles y Pretéritos Irregulares Radicales (Hotels & Radical Preterites) (Pt. ${levelNum - 5})` : `Hoteles y Pretéritos Irregulares Radicales (Pt. ${levelNum - 5})`,
        focus: "Hotels, Lodging & Unaccented Radical Stems",
        desc: "Hotel check-in, amenities, and unaccented preterite stems (anduv-, estuv-, tuv-, pud-, pus-, sup-, dij-, traj-)."
      };
    } else if (levelNum <= 16) {
      return {
        title: translate ? `Verbos de Cambio, Darse Cuenta y Pronombres Dobles (Pt. ${levelNum - 10})` : `Verbos de Cambio, Darse Cuenta y Pronombres Dobles (Pt. ${levelNum - 10})`,
        focus: "Ponerse vs Volverse vs Hacerse, Darse cuenta vs Realizar & Se lo/la",
        desc: "Contrasts between ways to say 'to become', mental realization vs 'realizar', and double object pronouns (all 104 unit words introduced by Level 16!)."
      };
    } else if (levelNum <= 19) {
      return {
        title: translate ? `Guía de Contrastes de Viaje y Decisiones Gramaticales (Pt. ${levelNum - 16})` : `Guía de Contrastes de Viaje (Pt. ${levelNum - 16})`,
        focus: "Travel Contrast Guide (Por/Para, Darse cuenta, Se lo) • Zero Flashcards",
        desc: "Mastering the PowerPoint contrast rules in authentic travel and accommodation scenarios."
      };
    } else if (levelNum <= 24) {
      return {
        title: translate ? `Síntesis de Unidad 4: Gran Traducción de Viajes (Unidad 4 Synthesis) (Pt. ${levelNum - 19})` : `Síntesis de Unidad 4: Gran Traducción de Viajes (Pt. ${levelNum - 19})`,
        focus: "100% Active Challenge • Zero Flashcards",
        desc: "Pure active mastery: full travel narrative translations, double object pronoun constructions (se lo/la), and irregular preterite mastery."
      };
    } else {
      return {
        title: translate ? "🛡️ Puerta de Revisión (Jefe de Unidad 4) • Review Gate" : "🛡️ Puerta de Revisión (Jefe de Unidad 4)",
        focus: "Boss Battle: Unidad 4 Review Gate",
        desc: "Final evaluation for Unidad 4. Requires 80% (16/20) to unlock Unidad 5."
      };
    }
  } else if (stageNum === 5) {
    if (levelNum <= 5) {
      return {
        title: translate ? `Tecnología y Entretenimiento (Technology & Entertainment) (Pt. ${levelNum})` : `Tecnología y Entretenimiento (Pt. ${levelNum})`,
        focus: "Tech Devices, Media, Internet & Digital Actions",
        desc: "Vocabulary for electronics, smartphones, apps, television, movies, and computing actions (bajar, grabar, funcionar, apagar)."
      };
    } else if (levelNum <= 10) {
      return {
        title: translate ? `El Tiempo Imperfecto y la Niñez (Imperfect Tense & Childhood) (Pt. ${levelNum - 5})` : `El Tiempo Imperfecto y la Niñez (Pt. ${levelNum - 5})`,
        focus: "Imperfect Tense (-aba, -ía), Irregulars (ser, ir, ver) & Habitual Past",
        desc: "Regular imperfect conjugations, the 3 irregular verbs (era, iba, veía), childhood habits, descriptions in the past, and ongoing background actions."
      };
    } else if (levelNum <= 15) {
      return {
        title: translate ? `Palabras Indefinidas y Negativas (Indefinite & Negative Words) (Pt. ${levelNum - 10})` : `Palabras Indefinidas y Negativas (Pt. ${levelNum - 10})`,
        focus: "Affirmative vs Negative Pairs & Double Negatives",
        desc: "Mastering negative syntax (no + verb + negative word), either/or (o... o), neither/nor (ni... ni), and 'alguno'/'ninguno' shortening (algún/ningún)."
      };
    } else if (levelNum <= 19) {
      return {
        title: translate ? `Comparaciones y Maestría Léxica (Comparisons & Lexical Mastery) (Pt. ${levelNum - 15})` : `Comparaciones y Maestría Léxica (Pt. ${levelNum - 15})`,
        focus: "Inequality (más/menos que), Equality (tan/tanto como) & Irregular Comparatives",
        desc: "Comparisons of inequality, equality (tan... como, tanto/a/os/as... como), irregular comparatives (mejor, peor, mayor, menor), and completing all 121 unit words by Level 19!"
      };
    } else if (levelNum <= 24) {
      return {
        title: translate ? `Síntesis de Unidad 5: Maestría Activa (Unidad 5 Active Synthesis) (Pt. ${levelNum - 19})` : `Síntesis de Unidad 5: Maestría Activa (Pt. ${levelNum - 19})`,
        focus: "100% Active Challenge • Zero Flashcards",
        desc: "Pure active mastery: complex past narrative sentence builder puzzles, imperfect vs preterite contrast decisions, double negative formations, and comparative constructions with zero flashcards."
      };
    } else {
      return {
        title: translate ? "🛡️ Puerta de Revisión (Jefe de Unidad 5) • Review Gate" : "🛡️ Puerta de Revisión (Jefe de Unidad 5)",
        focus: "Boss Battle: Unidad 5 Review Gate",
        desc: "Comprehensive final evaluation across all Unidad 5 topics: technology vocabulary, imperfect conjugations, preterite vs imperfect usage, indefinite/negative words, and comparisons. Requires 80% (16/20) to unlock Unidad 6."
      };
    }
  } else if (stageNum === 6) {
    if (levelNum <= 6) {
      return {
        title: translate ? `Fiestas y Celebraciones Modernas (Modern Celebrations) (Pt. ${levelNum})` : `Fiestas y Celebraciones Modernas (Pt. ${levelNum})`,
        focus: "Parties, Weddings, Quinceañeras & Celebration Actions",
        desc: "Vocabulary for modern celebrations (los globos, el pastel, el brindis, la boda, la quinceañera, los fuegos artificiales) and party verbs (brindar, casarse, decorar, divertirse)."
      };
    } else if (levelNum <= 13) {
      return {
        title: translate ? `Aspecto: Descripción vs. Narración (Description vs. Narration) (Pt. ${levelNum - 6})` : `Aspecto: Descripción vs. Narración (Pt. ${levelNum - 6})`,
        focus: "Imperfect for Background vs. Preterite for Completed Events",
        desc: "Understanding perfective vs. progressive aspect: using the imperfect for background details, time, age, and weather, and the preterite with sequence markers (primero, luego, de repente)."
      };
    } else if (levelNum <= 19) {
      return {
        title: translate ? `Combinando Pasados: Simultaneidad e Interrupción (Combining Past Tenses) (Pt. ${levelNum - 13})` : `Combinando Pasados: Simultaneidad e Interrupción (Pt. ${levelNum - 13})`,
        focus: "Imperfect + Imperfect, Preterite + Preterite & Interruptions",
        desc: "Combining past tenses naturally: simultaneous ongoing actions with 'mientras', rapid sequential events, ongoing actions interrupted by a sudden preterite event, and completing all 60 unit words by Level 19!"
      };
    } else if (levelNum <= 24) {
      return {
        title: translate ? `Síntesis de Unidad 6: Maestría Activa (Unidad 6 Active Synthesis) (Pt. ${levelNum - 19})` : `Síntesis de Unidad 6: Maestría Activa (Pt. ${levelNum - 19})`,
        focus: "100% Active Challenge • Zero Flashcards",
        desc: "Pure active mastery: narrative past sentence builder puzzles, imperfect vs. preterite aspect decisions, and celebration vocabulary recall with zero flashcards."
      };
    } else {
      return {
        title: translate ? "🛡️ Puerta de Revisión (Jefe de Unidad 6) • Review Gate" : "🛡️ Puerta de Revisión (Jefe de Unidad 6)",
        focus: "Boss Battle: Unidad 6 Review Gate",
        desc: "Comprehensive final evaluation across all Unidad 6 topics: modern celebrations vocabulary, imperfect vs. preterite aspect, simultaneous actions, and interruptions. Requires 80% (16/20) to unlock Unidad 7."
      };
    }
  } else if (stageNum === 7) {
    if (levelNum <= 6) {
      return {
        title: translate ? `Tradiciones y Festivales (Traditions & Festivals) (Pt. ${levelNum})` : `Tradiciones y Festivales (Pt. ${levelNum})`,
        focus: "Cultural Heritage, Traditional Holidays & Customs",
        desc: "Vocabulary for traditional holidays and cultural heritage (los antepasados, el Año Nuevo, el Día de los Muertos, el desfile, la costumbre, conmemorar, disfrazarse, heredar)."
      };
    } else if (levelNum <= 13) {
      return {
        title: translate ? `Emociones y Estados Físicos (Emotions & Physical States) (Pt. ${levelNum - 6})` : `Emociones y Estados Físicos (Pt. ${levelNum - 6})`,
        focus: "Ongoing States vs. Onset of Emotions & Physical Conditions",
        desc: "Distinguishing ongoing past conditions (imperfect) from sudden emotional or physical shifts (preterite) with estar, sentirse, ponerse, reflexive emotion verbs, and tener expressions."
      };
    } else if (levelNum <= 19) {
      return {
        title: translate ? `Verbos sin Acción y Narraciones (Non-Action Verbs & Narrations) (Pt. ${levelNum - 13})` : `Verbos sin Acción y Narraciones (Pt. ${levelNum - 13})`,
        focus: "Meaning-Changing Verbs (conocer, saber, haber, poder, querer, hacer)",
        desc: "Mastering subtle meaning shifts between imperfect and preterite in non-action verbs (conocía vs. conocí, sabía vs. supe, había vs. hubo, quería vs. quiso) and completing all 64 unit words by Level 19!"
      };
    } else if (levelNum <= 24) {
      return {
        title: translate ? `Síntesis de Unidad 7: Maestría Activa (Unidad 7 Active Synthesis) (Pt. ${levelNum - 19})` : `Síntesis de Unidad 7: Maestría Activa (Pt. ${levelNum - 19})`,
        focus: "100% Active Challenge • Zero Flashcards",
        desc: "Pure active mastery: full past narrations integrating preterite and imperfect, non-action verb contrasts, and cultural traditions with zero flashcards."
      };
    } else {
      return {
        title: translate ? "🛡️ Puerta de Revisión (Jefe de Unidad 7) • Review Gate" : "🛡️ Puerta de Revisión (Jefe de Unidad 7)",
        focus: "Boss Battle: Unidad 7 Review Gate",
        desc: "Comprehensive final evaluation across all Unidad 7 topics: traditional holidays, emotions and physical states, meaning-changing non-action verbs, and complete narrations. Requires 80% (16/20) to unlock Unidad 8: ¡Gran Final!"
      };
    }
  } else if (stageNum === 8) {
    if (levelNum <= 5) {
      return {
        title: translate ? `Gran Final I: Presente y Rutina Reflexiva (Review & Reflexives) (Pt. ${levelNum})` : `Gran Final I: Presente y Rutina Reflexiva (Pt. ${levelNum})`,
        focus: "Cumulative Synthesis: Units 1–2 • Zero New Flashcards",
        desc: "Put-it-all-together review of Repaso 101 & Unidad 2: ser vs. estar, saber vs. conocer, stem-changers, reflexive & reciprocal verbs, and por vs. para."
      };
    } else if (levelNum <= 10) {
      return {
        title: translate ? `Gran Final II: Pretérito Maestro y Pronombres (Preterite & Pronouns) (Pt. ${levelNum - 5})` : `Gran Final II: Pretérito Maestro y Pronombres (Pt. ${levelNum - 5})`,
        focus: "Cumulative Synthesis: Units 3–4 • Zero New Flashcards",
        desc: "Synthesizing regular, sandal, spelling, and irregular u/i/j-stem preterites with personal 'a', direct/indirect/double object pronouns (se lo), and verbs of change."
      };
    } else if (levelNum <= 15) {
      return {
        title: translate ? `Gran Final III: Imperfecto, Negativos y Comparativos (Imperfect & Comparisons) (Pt. ${levelNum - 10})` : `Gran Final III: Imperfecto, Negativos y Comparativos (Pt. ${levelNum - 10})`,
        focus: "Cumulative Synthesis: Unit 5 • Zero New Flashcards",
        desc: "Combining imperfect descriptions, double negatives (no... nada/nadie/ningún), and equality/inequality comparisons (tan/tanto/más de/mayor/mejor)."
      };
    } else if (levelNum <= 20) {
      return {
        title: translate ? `Gran Final IV: Aspecto Narrativo y Verbos sin Acción (Aspect & Statives) (Pt. ${levelNum - 15})` : `Gran Final IV: Aspecto Narrativo y Verbos sin Acción (Pt. ${levelNum - 15})`,
        focus: "Cumulative Synthesis: Units 6–7 • Zero New Flashcards",
        desc: "Mastering simultaneous vs. interrupted past actions and stative meaning shifts (conocía vs. conocí, sabía vs. supe, había vs. hubo, quería vs. quiso)."
      };
    } else if (levelNum <= 24) {
      return {
        title: translate ? `Gran Final V: Síntesis Total de Español 102 (Full Course Synthesis) (Pt. ${levelNum - 20})` : `Gran Final V: Síntesis Total de Español 102 (Pt. ${levelNum - 20})`,
        focus: "100% Put-It-All-Together Mastery • Zero New Flashcards",
        desc: "Ultimate multi-unit challenges integrating reflexives, double object pronouns, preterite vs. imperfect, and cultural/travel/shopping vocabulary in one place."
      };
    } else {
      return {
        title: translate ? "👑 Gran Final: Examen Maestro de Español 102 • Final Boss" : "👑 Gran Final: Examen Maestro de Español 102",
        focus: "Final Boss Battle: Complete Spanish 102 Capstone",
        desc: "The ultimate Put-It-All-Together capstone challenge across all 7 units of Spanish 102. Requires 80% (16/20) to earn the Maestro de Estudiamos 102 crown!"
      };
    }
  }

  return {
    title: translate ? `Nivel ${levelNum} (Level ${levelNum})` : `Nivel ${levelNum}`,
    focus: translate ? `Etapa ${stageNum} (Stage ${stageNum})` : `Etapa ${stageNum}`,
    desc: translate ? `Learning mission for Stage ${stageNum}, Level ${levelNum}.` : `Misión de aprendizaje para la Etapa ${stageNum}, Nivel ${levelNum}.`
  };
}
