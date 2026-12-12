// -------------------------------------------------------------
// SENTENCE BUILDER / CONSTRUCTION ENGINE
// High-quality sentence pools across Spanish 101 Review & Units 2-4,
// with grammar-aligned distractors for drag-and-drop & tap construction.
// -------------------------------------------------------------

export const SENTENCE_POOLS = {
  // UNIT 1: Repaso de Español 101 (Present tense, articles, agreement, basic syntax)
  1: [
    {
      spanish: "La mujer come una manzana roja",
      english: "The woman eats a red apple",
      distractors: ["el", "como", "rojo"],
      hint: "Subject + Verb + Object (feminine noun & adjective agreement)",
      syntaxBreakdown: "[Subject: La mujer] + [Present Verb: come] + [Direct Object (fem. sing.): una manzana roja]"
    },
    {
      spanish: "El muchacho tiene un perro negro",
      english: "The boy has a black dog",
      distractors: ["la", "tengo", "negra"],
      hint: "Check verb form for 'él' and masculine adjective agreement",
      syntaxBreakdown: "[Subject: El muchacho] + [Present Verb: tiene] + [Direct Object (masc. sing.): un perro negro]"
    },
    {
      spanish: "Nosotros vivimos en una casa grande",
      english: "We live in a big house",
      distractors: ["vivo", "el", "pequeño"],
      hint: "Remember the 'nosotros' -ir verb ending (-imos)",
      syntaxBreakdown: "[Subject: Nosotros] + [Present Verb (-ir): vivimos] + [Prepositional Phrase / Location: en una casa grande]"
    },
    {
      spanish: "Ellos quieren almorzar en la cafetería",
      english: "They want to eat lunch in the cafeteria",
      distractors: ["quiere", "el", "almuerzan"],
      hint: "Stem-changing verb 'querer' followed by an infinitive",
      syntaxBreakdown: "[Subject: Ellos] + [Stem-Changing Verb (e->ie): quieren] + [Infinitive: almorzar] + [Location: en la cafetería]"
    },
    {
      spanish: "El estudiante hace la tarea en la biblioteca",
      english: "The student does homework in the library",
      distractors: ["hago", "un", "las"],
      hint: "Irregular verb 'hacer' with feminine direct object",
      syntaxBreakdown: "[Subject: El estudiante] + [Irregular Verb (hacer): hace] + [Direct Object: la tarea] + [Location: en la biblioteca]"
    },
    {
      spanish: "El maestro enseña la clase de español",
      english: "The teacher teaches the Spanish class",
      distractors: ["enseño", "un", "las"],
      hint: "Regular -ar verb ending for 3rd person singular",
      syntaxBreakdown: "[Subject: El maestro] + [Present Verb (-ar): enseña] + [Direct Object: la clase de español]"
    },
    {
      spanish: "Nosotros compramos pan en el mercado",
      english: "We buy bread in the market",
      distractors: ["compro", "la", "compran"],
      hint: "Regular -ar verb ending for 1st person plural (nosotros).",
      syntaxBreakdown: "[Subject: Nosotros] + [Present Verb: compramos] + [Direct Object: pan] + [Location: en el mercado]"
    },
    {
      spanish: "Ella habla español muy bien",
      english: "She speaks Spanish very well",
      distractors: ["hablo", "el", "bueno"],
      hint: "Adverb 'bien' describes how she speaks",
      syntaxBreakdown: "[Subject: Ella] + [Present Verb: habla] + [Direct Object: español] + [Adverb of Manner: muy bien]"
    },
    {
      spanish: "Yo tengo que estudiar para el examen",
      english: "I have to study for the exam",
      distractors: ["tiene", "por", "un"],
      hint: "Tener que + infinitive expresses obligation",
      syntaxBreakdown: "[Subject: Yo] + [Obligation: tengo que estudiar] + [Purpose / Goal (para): para el examen]"
    },
    {
      spanish: "A mí me gusta el café caliente",
      english: "I like hot coffee",
      distractors: ["gustan", "te", "la"],
      hint: "Use singular 'gusta' for singular coffee",
      syntaxBreakdown: "[Clarifier: A mí] + [Indirect Object Pronoun: me] + [Gustar Verb (sing.): gusta] + [Subject: el café caliente]"
    },
    {
      spanish: "Mis amigos van al parque los domingos",
      english: "My friends go to the park on Sundays",
      distractors: ["va", "el", "las"],
      hint: "Ir a + el contracts to 'al'",
      syntaxBreakdown: "[Subject: Mis amigos] + [Irregular Verb (ir): van] + [Contraction (a + el): al parque] + [Time Expression: los domingos]"
    },
    {
      spanish: "A qué hora es la clase de inglés",
      english: "What time is the English class",
      distractors: ["son", "en", "el"],
      hint: "Time question with 'es' for a singular event",
      syntaxBreakdown: "[Question Phrase: A qué hora] + [Verb (ser): es] + [Subject: la clase de inglés]"
    },
    {
      spanish: "Los estudiantes leen muchos libros interesantes",
      english: "The students read many interesting books",
      distractors: ["lee", "mucho", "interesante"],
      hint: "3rd person plural verb ending (-en) and plural adjective agreement",
      syntaxBreakdown: "[Subject: Los estudiantes] + [Present Verb: leen] + [Direct Object (pl.): muchos libros interesantes]"
    },
    {
      spanish: "Yo sé la respuesta a la pregunta",
      english: "I know the answer to the question",
      distractors: ["conozco", "sabe", "el"],
      hint: "Use saber for facts/answers; irregular yo form is 'sé'",
      syntaxBreakdown: "[Subject: Yo] + [Irregular Verb (saber - facts): sé] + [Direct Object: la respuesta] + [Indirect Object / Direction: a la pregunta]"
    },
    {
      spanish: "Nosotros conocemos a la profesora nueva",
      english: "We know the new female teacher",
      distractors: ["sabemos", "conocen", "nuevo"],
      hint: "Use conocer with personal 'a' for people; feminine adjective",
      syntaxBreakdown: "[Subject: Nosotros] + [Verb (conocer - people): conocemos] + [Personal 'a': a la profesora nueva]"
    },
    {
      spanish: "A ellos les gustan las frutas frescas",
      english: "They like fresh fruits",
      distractors: ["gusta", "le", "fresco"],
      hint: "Use plural 'gustan' for plural fruits and indirect pronoun 'les'",
      syntaxBreakdown: "[Clarifier: A ellos] + [Indirect Object Pronoun: les] + [Gustar Verb (pl.): gustan] + [Plural Subject: las frutas frescas]"
    },
    {
      spanish: "Tú duermes ocho horas todas las noches",
      english: "You sleep eight hours every night",
      distractors: ["duerme", "dormir", "todos"],
      hint: "Stem-changing verb dormir (o -> ue) for tú",
      syntaxBreakdown: "[Subject: Tú] + [Stem-Changing Verb (o->ue): duermes] + [Duration: ocho horas] + [Frequency: todas las noches]"
    },
    {
      spanish: "El profesor explica la lección difícil",
      english: "The professor explains the difficult lesson",
      distractors: ["explico", "un", "las"],
      hint: "Regular -ar verb ending (-a) with feminine noun agreement",
      syntaxBreakdown: "[Subject: El profesor] + [Present Verb: explica] + [Direct Object: la lección difícil]"
    },
    {
      spanish: "Mi familia y yo comemos juntos los domingos",
      english: "My family and I eat together on Sundays",
      distractors: ["come", "comen", "junto"],
      hint: "Subject (Mi familia y yo) takes 1st person plural verb ending (-emos).",
      syntaxBreakdown: "[Compound Subject: Mi familia y yo] + [Verb (nosotros): comemos] + [Adjective / Manner: juntos] + [Time: los domingos]"
    },
    {
      spanish: "Ustedes pueden hablar con el director hoy",
      english: "You all can speak with the principal today",
      distractors: ["puedo", "puede", "hablan"],
      hint: "Modal verb poder (o -> ue) followed by an infinitive",
      syntaxBreakdown: "[Subject: Ustedes] + [Modal Verb (o->ue): pueden] + [Infinitive: hablar] + [Prepositional Phrase: con el director] + [Time: hoy]"
    },
    {
      spanish: "Yo salgo con mis amigos los fines de semana",
      english: "I go out with my friends on the weekends",
      distractors: ["sale", "el", "amigo"],
      hint: "Irregular 'yo-go' form of salir in present tense.",
      syntaxBreakdown: "[Subject: Yo] + [Irregular 'yo' Verb: salgo] + [Accompaniment: con mis amigos] + [Time: los fines de semana]"
    },
    {
      spanish: "El agua fría está en el refrigerador",
      english: "The cold water is in the refrigerator",
      distractors: ["es", "frío", "los"],
      hint: "Agua is feminine (fría), uses estar for location",
      syntaxBreakdown: "[Subject: El agua fría] + [Verb (estar - location): está] + [Location: en el refrigerador]"
    },
    {
      spanish: "Nosotros siempre decimos la verdad en casa",
      english: "We always tell the truth at home",
      distractors: ["decen", "dices", "el"],
      hint: "Irregular verb decir with nosotros ending (-imos)",
      syntaxBreakdown: "[Subject: Nosotros] + [Frequency Adverb: siempre] + [Irregular Verb (decir): decimos] + [Direct Object: la verdad] + [Location: en casa]"
    },
    {
      spanish: "Ella prefiere tomar té por la mañana",
      english: "She prefers to drink tea in the morning",
      distractors: ["prefiero", "toma", "el"],
      hint: "Stem changer preferir (e -> ie) + infinitive",
      syntaxBreakdown: "[Subject: Ella] + [Stem-Changing Verb (e->ie): prefiere] + [Infinitive: tomar] + [Direct Object: té] + [Time (por): por la mañana]"
    },
    {
      spanish: "Los niños juegan en el jardín grande",
      english: "The children play in the big garden",
      distractors: ["juega", "jugamos", "la"],
      hint: "Stem changer jugar (u -> ue) for plural ellos",
      syntaxBreakdown: "[Subject: Los niños] + [Stem-Changing Verb (u->ue): juegan] + [Location: en el jardín grande]"
    },
    {
      spanish: "Yo pongo los libros en la mesa",
      english: "I put the books on the table",
      distractors: ["pone", "el", "las"],
      hint: "Irregular 'yo-go' form of poner in present tense.",
      syntaxBreakdown: "[Subject: Yo] + [Irregular 'yo' Verb: pongo] + [Direct Object: los libros] + [Location: en la mesa]"
    },
    {
      spanish: "Mi hermano menor pide ayuda con la tarea",
      english: "My younger brother asks for help with homework",
      distractors: ["pede", "pido", "el"],
      hint: "Stem changer pedir (e -> i) for 3rd person singular",
      syntaxBreakdown: "[Subject: Mi hermano menor] + [Stem-Changing Verb (e->i): pide] + [Direct Object: ayuda] + [Prepositional Phrase: con la tarea]"
    },
    {
      spanish: "Dónde compras tú la ropa bonita",
      english: "Where do you buy pretty clothes",
      distractors: ["compra", "el", "bonito"],
      hint: "Question word with tú form of regular -ar verb",
      syntaxBreakdown: "[Question Word: Dónde] + [Present Verb: compras] + [Subject: tú] + [Direct Object: la ropa bonita]"
    },
    {
      spanish: "Nosotros almorzamos en la cafetería a las doce",
      english: "We eat lunch in the cafeteria at twelve",
      distractors: ["almuerzan", "el", "almuerzo"],
      hint: "Remember the nosotros form (-amos) does not change stem for almorzar",
      syntaxBreakdown: "[Subject: Nosotros] + [Present Verb (no stem change in nosotros): almorzamos] + [Location: en la cafetería] + [Time: a las doce]"
    },
    {
      spanish: "Tú tienes que hacer la tarea de matemáticas",
      english: "You have to do the math homework",
      distractors: ["hago", "por", "los"],
      hint: "Tener que + infinitive expresses obligation",
      syntaxBreakdown: "[Subject: Tú] + [Obligation: tienes que hacer] + [Direct Object: la tarea de matemáticas]"
    },
    {
      spanish: "Mi hermana menor tiene quince años",
      english: "My younger sister is fifteen years old",
      distractors: ["es", "un", "hermano"],
      hint: "In Spanish, age uses tener (to have years), not ser",
      syntaxBreakdown: "[Subject: Mi hermana menor] + [Age Verb (tener): tiene] + [Years: quince años]"
    },
    {
      spanish: "A mi padre le gusta beber café con leche",
      english: "My father likes to drink coffee with milk",
      distractors: ["gustan", "me", "el"],
      hint: "Use le gusta before an infinitive verb (beber)",
      syntaxBreakdown: "[Clarifier: A mi padre] + [Indirect Object Pronoun: le] + [Gustar Verb (sing. before infinitive): gusta] + [Infinitive Phrase: beber café con leche]"
    },
    {
      spanish: "Ellos entienden la lección de gramática hoy",
      english: "They understand the grammar lesson today",
      distractors: ["entiende", "un", "las"],
      hint: "Stem changer entender (e -> ie) for ellos",
      syntaxBreakdown: "[Subject: Ellos] + [Stem-Changing Verb (e->ie): entienden] + [Direct Object: la lección de gramática] + [Time: hoy]"
    },
    {
      spanish: "Yo quiero pedir una hamburguesa con papas fritas",
      english: "I want to order a hamburger with french fries",
      distractors: ["quiere", "pido", "la"],
      hint: "First verb is conjugated (quiero), second is infinitive (pedir)",
      syntaxBreakdown: "[Subject: Yo] + [Stem-Changing Verb (e->ie): quiero] + [Infinitive (e->i stem): pedir] + [Direct Object: una hamburguesa con papas fritas]"
    },
    {
      spanish: "Nosotros sabemos dónde está la biblioteca central",
      english: "We know where the central library is",
      distractors: ["conocemos", "saben", "el"],
      hint: "Use saber for facts/locations of places with interrogatives",
      syntaxBreakdown: "[Subject: Nosotros] + [Verb (saber - facts): sabemos] + [Indirect Question / Location: dónde está la biblioteca central]"
    },
    {
      spanish: "Tú conoces muy bien esta hermosa ciudad",
      english: "You know this beautiful city very well",
      distractors: ["sabes", "este", "bueno"],
      hint: "Use conocer to be acquainted with a city/place",
      syntaxBreakdown: "[Subject: Tú] + [Verb (conocer - places): conoces] + [Adverb: muy bien] + [Direct Object: esta hermosa ciudad]"
    },
    {
      spanish: "A qué hora empieza la fiesta de cumpleaños",
      english: "What time does the birthday party start",
      distractors: ["son", "en", "empiezan"],
      hint: "Stem changer empezar (e -> ie) for singular la fiesta",
      syntaxBreakdown: "[Question Phrase: A qué hora] + [Stem-Changing Verb (e->ie): empieza] + [Subject: la fiesta de cumpleaños]"
    },
    {
      spanish: "El profesor repite las palabras difíciles para los estudiantes",
      english: "The professor repeats the difficult words for the students",
      distractors: ["repito", "difícil", "por"],
      hint: "Stem changer repetir (e -> i) with plural adjective agreement",
      syntaxBreakdown: "[Subject: El profesor] + [Stem-Changing Verb (e->i): repite] + [Direct Object: las palabras difíciles] + [Beneficiary (para): para los estudiantes]"
    }
  ],

  // UNIT 2: Rutina Diaria, Salud, Emociones, Verbos Reflexivos y Recíprocos
  2: [
    {
      spanish: "Yo me lavo las manos antes de comer",
      english: "I wash my hands before eating",
      distractors: ["te", "lava", "los"],
      hint: "Reflexive pronoun 'me' goes before conjugated verb 'lavo'",
      syntaxBreakdown: "[Subject: Yo] + [Reflexive Pronoun: me] + [Conjugated Verb: lavo] + [Direct Object (body part): las manos] + [Time Clause: antes de comer]"
    },
    {
      spanish: "Los dos amigos se abrazan cuando se ven",
      english: "The two friends hug each other when they see each other",
      distractors: ["nos", "abraza", "abrazarse"],
      hint: "Reciprocal action with plural pronoun 'se'",
      syntaxBreakdown: "[Subject: Los dos amigos] + [Reciprocal Pronoun: se] + [Reciprocal Verb: abrazan] + [Conjunction & Clause: cuando se ven]"
    },
    {
      spanish: "Ella se cepilla los dientes después de cenar",
      english: "She brushes her teeth after dinner",
      distractors: ["me", "cepillan", "el"],
      hint: "Reflexive pronoun 'se' + singular verb 'cepilla'",
      syntaxBreakdown: "[Subject: Ella] + [Reflexive Pronoun: se] + [Conjugated Verb: cepilla] + [Direct Object: los dientes] + [Time Clause: después de cenar]"
    },
    {
      spanish: "Nosotros nos ayudamos con la tarea de español",
      english: "We help each other with the Spanish homework",
      distractors: ["se", "ayudan", "para"],
      hint: "Reciprocal 'nosotros nos ayudamos'",
      syntaxBreakdown: "[Subject: Nosotros] + [Reciprocal Pronoun: nos] + [Reciprocal Verb: ayudamos] + [Prepositional Phrase: con la tarea de español]"
    },
    {
      spanish: "A Juan le duele la cabeza hoy",
      english: "Juan's head hurts today",
      distractors: ["duelen", "el", "les"],
      hint: "Doler uses singular 'duele' for one body part",
      syntaxBreakdown: "[Clarifier: A Juan] + [Indirect Object Pronoun: le] + [Verb of Pain (sing.): duele] + [Singular Subject: la cabeza] + [Time: hoy]"
    },
    {
      spanish: "Ellos quieren besarse antes de salir",
      english: "They want to kiss each other before leaving",
      distractors: ["besan", "se", "nos"],
      hint: "Infinitive with attached reciprocal pronoun following the modal verb querer.",
      syntaxBreakdown: "[Subject: Ellos] + [Modal Verb: quieren] + [Infinitive + Attached Reciprocal Pronoun: besarse] + [Time Clause: antes de salir]"
    },
    {
      spanish: "Los dos amigos se van a abrazar en el aeropuerto",
      english: "The two friends are going to hug each other at the airport",
      distractors: ["abrazarse", "nos", "vamos"],
      hint: "Since the reciprocal pronoun precedes the auxiliary verb, keep the following infinitive in its simple form.",
      syntaxBreakdown: "[Subject: Los dos amigos] + [Fronted Reciprocal Pronoun: se] + [Future Verb Phrase: van a abrazar] + [Location: en el aeropuerto]"
    },
    {
      spanish: "Nosotros nos vamos a reunir en la cafetería",
      english: "We are going to meet up in the cafeteria",
      distractors: ["se", "reunirse", "reúnen"],
      hint: "Place the reciprocal pronoun for nosotros before the conjugated auxiliary verb.",
      syntaxBreakdown: "[Subject: Nosotros] + [Fronted Reciprocal Pronoun: nos] + [Future Verb Phrase: vamos a reunir] + [Location: en la cafetería]"
    },
    {
      spanish: "El médico me examina la garganta en el consultorio",
      english: "The doctor examines my throat in the office",
      distractors: ["te", "examino", "al"],
      hint: "Indirect object pronoun 'me' goes before conjugated verb 'examina'.",
      syntaxBreakdown: "[Subject: El médico] + [Indirect Object Pronoun: me] + [Conjugated Verb: examina] + [Direct Object (body part): la garganta] + [Location: en el consultorio]"
    },
    {
      spanish: "Tengo fiebre alta y necesito tomar este antibiótico",
      english: "I have a high fever and need to take this antibiotic",
      distractors: ["estoy", "toma", "esta"],
      hint: "Use 'tener' for bodily symptoms and 'necesito + infinitive' for medical needs.",
      syntaxBreakdown: "[Symptom: Tengo fiebre alta] + [Conjunction: y] + [Modal Phrase: necesito tomar] + [Direct Object (masc.): este antibiótico]"
    },
    {
      spanish: "Compramos las pastillas para el dolor en la farmacia",
      english: "We buy the pain pills at the pharmacy",
      distractors: ["por", "compro", "los"],
      hint: "Use 'para' for purpose or intended remedy ('para el dolor').",
      syntaxBreakdown: "[Subject: (Nosotros)] + [Present Verb: Compramos] + [Direct Object: las pastillas] + [Purpose (para): para el dolor] + [Location: en la farmacia]"
    },
    {
      spanish: "La ambulancia lleva al paciente a la sala de emergencias",
      english: "The ambulance takes the patient to the emergency room",
      distractors: ["el", "llevo", "por"],
      hint: "Remember the personal 'a' before direct human object 'al paciente'.",
      syntaxBreakdown: "[Subject: La ambulancia] + [Conjugated Verb: lleva] + [Personal 'a' + Direct Object: al paciente] + [Destination: a la sala de emergencias]"
    },
    {
      spanish: "Ella estornuda mucho porque tiene alergia al polen",
      english: "She sneezes a lot because she is allergic to pollen",
      distractors: ["estornudo", "por qué", "el"],
      hint: "Conjugate 'estornudar' for 'ella' and use 'porque' for reason.",
      syntaxBreakdown: "[Subject: Ella] + [Conjugated Verb: estornuda] + [Adverb: mucho] + [Causal Clause: porque tiene alergia al polen]"
    },
    {
      spanish: "A mí me duele la espalda después del entrenamiento",
      english: "My back hurts after the workout",
      distractors: ["duelen", "te", "en"],
      hint: "Use 'A mí me duele' with singular 'la espalda'.",
      syntaxBreakdown: "[Clarifier: A mí] + [Indirect Object Pronoun: me] + [Verb of Pain (sing.): duele] + [Singular Subject: la espalda] + [Time Clause: después del entrenamiento]"
    },
    {
      spanish: "A mi abuelo le duelen las rodillas cuando camina mucho",
      english: "My grandfather's knees hurt when he walks a lot",
      distractors: ["duele", "me", "les"],
      hint: "Use plural 'duelen' for plural body parts ('las rodillas').",
      syntaxBreakdown: "[Clarifier: A mi abuelo] + [Indirect Object Pronoun: le] + [Verb of Pain (plural): duelen] + [Plural Subject: las rodillas] + [Conditional Clause: cuando camina mucho]"
    },
    {
      spanish: "Él se lastimó el tobillo jugando al fútbol ayer",
      english: "He injured his ankle playing soccer yesterday",
      distractors: ["me", "lastima", "la"],
      hint: "Reflexive verb 'lastimarse' in preterite for 3rd person singular.",
      syntaxBreakdown: "[Subject: Él] + [Reflexive Pronoun: se] + [Preterite Verb: lastimó] + [Direct Object (body part): el tobillo] + [Activity & Time: jugando al fútbol ayer]"
    },
    {
      spanish: "A nosotros nos duelen los ojos de mirar la pantalla",
      english: "Our eyes hurt from looking at the screen",
      distractors: ["duele", "se", "les"],
      hint: "Doler agrees with plural 'los ojos' ('duelen') with indirect object 'nos'.",
      syntaxBreakdown: "[Clarifier: A nosotros] + [Indirect Object Pronoun: nos] + [Verb of Pain (plural): duelen] + [Plural Subject: los ojos] + [Cause: de mirar la pantalla]"
    },
    {
      spanish: "Yo me despierto a las seis y me ducho con agua tibia",
      english: "I wake up at six and take a shower with warm water",
      distractors: ["te", "despierta", "ducha"],
      hint: "Reflexive pronouns 'me' before both 1st person singular verbs.",
      syntaxBreakdown: "[Subject: Yo] + [Reflexive Action 1: me despierto a las seis] + [Connector: y] + [Reflexive Action 2: me ducho con agua tibia]"
    },
    {
      spanish: "Los niños se visten rápidamente para ir a la escuela",
      english: "The children get dressed quickly to go to school",
      distractors: ["nos", "viste", "por"],
      hint: "Stem-changing verb 'vestirse' (e -> i) in plural 'se visten'.",
      syntaxBreakdown: "[Subject: Los niños] + [Reflexive Pronoun: se] + [Stem-Changing Verb: visten] + [Adverb: rápidamente] + [Purpose (para): para ir a la escuela]"
    },
    {
      spanish: "Mi padre se afeita la cara antes de desayunar",
      english: "My father shaves his face before having breakfast",
      distractors: ["me", "afeitan", "el"],
      hint: "Reflexive 'afeitarse' for 3rd person singular.",
      syntaxBreakdown: "[Subject: Mi padre] + [Reflexive Pronoun: se] + [Conjugated Verb: afeita] + [Direct Object: la cara] + [Time Clause: antes de desayunar]"
    },
    {
      spanish: "Tú te duermes temprano cuando estás muy cansado",
      english: "You fall asleep early when you are very tired",
      distractors: ["se", "duermen", "duermo"],
      hint: "Dormirse (o -> ue) indicates falling asleep.",
      syntaxBreakdown: "[Subject: Tú] + [Reflexive Pronoun: te] + [Stem-Changing Verb (o->ue): duermes] + [Adverb: temprano] + [State Clause: cuando estás muy cansado]"
    },
    {
      spanish: "Ella se pone una chaqueta abrigada porque hace frío",
      english: "She puts on a warm jacket because it is cold",
      distractors: ["me", "ponen", "por"],
      hint: "Ponerse expresses putting on clothing.",
      syntaxBreakdown: "[Subject: Ella] + [Reflexive Pronoun: se] + [Conjugated Verb: pone] + [Direct Object: una chaqueta abrigada] + [Causal Clause: porque hace frío]"
    },
    {
      spanish: "Tenemos que terminar el informe médico para el lunes",
      english: "We have to finish the medical report for Monday",
      distractors: ["por", "termino", "la"],
      hint: "Use 'para' to express a future deadline or due date.",
      syntaxBreakdown: "[Obligation Phrase: Tenemos que terminar] + [Direct Object: el informe médico] + [Deadline (para): para el lunes]"
    },
    {
      spanish: "Ella va a la clínica para visitar a su tía enferma",
      english: "She goes to the clinic to visit her sick aunt",
      distractors: ["por", "visita", "al"],
      hint: "Use 'para' before an infinitive to state purpose or goal.",
      syntaxBreakdown: "[Subject: Ella] + [Verb & Destination: va a la clínica] + [Purpose (para + inf.): para visitar] + [Personal 'a' + Object: a su tía enferma]"
    },
    {
      spanish: "Pagué veinte dólares por el jarabe para la tos",
      english: "I paid twenty dollars for the cough syrup",
      distractors: ["a", "pago", "al"],
      hint: "Use 'por' for cost, money, or exchange, and 'para' for purpose or remedy ('para la tos').",
      syntaxBreakdown: "[Subject & Verb: Pagué] + [Amount: veinte dólares] + [Exchange (por): por el jarabe] + [Purpose (para): para la tos]"
    },
    {
      spanish: "Caminamos por el parque durante media hora cada tarde",
      english: "We walk through the park for half an hour every afternoon",
      distractors: ["para", "camino", "la"],
      hint: "Use 'por' for movement through, along, or around an area.",
      syntaxBreakdown: "[Verb: Caminamos] + [Path / Movement (por): por el parque] + [Duration: durante media hora] + [Frequency: cada tarde]"
    },
    {
      spanish: "Gracias por ayudarme con las medicinas de mi abuela",
      english: "Thank you for helping me with my grandmother's medicines",
      distractors: ["para", "ayudar", "la"],
      hint: "Always use 'por' after 'gracias' to express gratitude for an action.",
      syntaxBreakdown: "[Gratitude (por): Gracias por] + [Infinitive + Pronoun: ayudarme] + [Prepositional Phrase: con las medicinas de mi abuela]"
    },
    {
      spanish: "Mis primos y yo nos escribimos mensajes todas las semanas",
      english: "My cousins and I text each other every week",
      distractors: ["se", "escriben", "los"],
      hint: "Reciprocal action for 1st person plural ('nosotros nos escribimos').",
      syntaxBreakdown: "[Subject: Mis primos y yo] + [Reciprocal Pronoun: nos] + [Conjugated Verb: escribimos] + [Direct Object: mensajes] + [Frequency: todas las semanas]"
    },
    {
      spanish: "Ellos no se entienden bien cuando discuten sobre política",
      english: "They do not understand each other well when they argue about politics",
      distractors: ["nos", "entiende", "por"],
      hint: "Reciprocal verb expressing mutual comprehension with plural pronoun 'se'.",
      syntaxBreakdown: "[Subject: Ellos] + [Negation & Reciprocal: no se entienden] + [Adverb: bien] + [Time Clause: cuando discuten sobre política]"
    },
    {
      spanish: "Los dos hermanos siempre se apoyan en los momentos difíciles",
      english: "The two brothers always support each other in difficult moments",
      distractors: ["nos", "apoya", "el"],
      hint: "Reciprocal verb 'apoyarse' expressing mutual emotional support.",
      syntaxBreakdown: "[Subject: Los dos hermanos] + [Frequency: siempre] + [Reciprocal Pronoun: se] + [Reciprocal Verb: apoyan] + [Circumstance: en los momentos difíciles]"
    },
    {
      spanish: "A menudo me cepillo los dientes tres veces al día",
      english: "I often brush my teeth three times a day",
      distractors: ["te", "cepilla", "por"],
      hint: "'A menudo' is an adverb of frequency ('often').",
      syntaxBreakdown: "[Frequency Adverb: A menudo] + [Reflexive Pronoun: me] + [Conjugated Verb: cepillo] + [Direct Object: los dientes] + [Frequency: tres veces al día]"
    },
    {
      spanish: "Casi nunca me enfermo durante el invierno",
      english: "I almost never get sick during the winter",
      distractors: ["te", "enferma", "por"],
      hint: "'Casi nunca' expresses 'almost never' with reflexive 'enfermarse'.",
      syntaxBreakdown: "[Frequency Adverb: Casi nunca] + [Reflexive Pronoun: me] + [Conjugated Verb: enfermo] + [Time Phrase: durante el invierno]"
    },
    {
      spanish: "De vez en cuando nos reunimos con el doctor para un chequeo",
      english: "From time to time we meet with the doctor for a checkup",
      distractors: ["se", "reúnen", "por"],
      hint: "'De vez en cuando' is an idiom for 'from time to time / occasionally'.",
      syntaxBreakdown: "[Frequency Idiom: De vez en cuando] + [Reciprocal/Reflexive Pronoun: nos] + [Conjugated Verb: reunimos] + [Companion: con el doctor] + [Purpose (para): para un chequeo]"
    },
    {
      spanish: "Yo me voy a acostar temprano esta noche",
      english: "I am going to go to bed early tonight",
      distractors: ["te", "acostarme", "acuesto"],
      hint: "Since the reflexive pronoun precedes the conjugated verb, keep the infinitive in its plain form.",
      syntaxBreakdown: "[Subject: Yo] + [Fronted Reflexive Pronoun: me] + [Future Verb Phrase: voy a acostar] + [Time / Adverb: temprano esta noche]"
    },
    {
      spanish: "Tú te tienes que lavar las manos antes de comer",
      english: "You have to wash your hands before eating",
      distractors: ["se", "lavarte", "lavas"],
      hint: "Since the reflexive pronoun is in front of the conjugated verb, keep the infinitive plain without repeating the pronoun.",
      syntaxBreakdown: "[Subject: Tú] + [Fronted Reflexive Pronoun: te] + [Obligation: tienes que lavar] + [Direct Object: las manos] + [Time Clause: antes de comer]"
    },
    {
      spanish: "Yo estudio español por dos horas todos los días",
      english: "I study Spanish for two hours every day",
      distractors: ["para", "estudia", "las"],
      hint: "Use 'por' for duration of time",
      syntaxBreakdown: "[Subject: Yo] + [Verb: estudio] + [Direct Object: español] + [Duration (por): por dos horas] + [Frequency: todos los días]"
    },
    {
      spanish: "El regalo es para mi hermana menor",
      english: "The gift is for my younger sister",
      distractors: ["por", "la", "mis"],
      hint: "Use 'para' for a recipient",
      syntaxBreakdown: "[Subject: El regalo] + [Verb (ser): es] + [Recipient / Beneficiary (para): para mi hermana menor]"
    },
    {
      spanish: "Mis padres se conocieron en la universidad",
      english: "My parents met each other in college",
      distractors: ["nos", "conoció", "el"],
      hint: "Reciprocal action in preterite for 3rd person plural (ellos).",
      syntaxBreakdown: "[Subject: Mis padres] + [Reciprocal Pronoun: se] + [Preterite Verb: conocieron] + [Location: en la universidad]"
    },
    {
      spanish: "Tú te despiertas temprano por la mañana",
      english: "You wake up early in the morning",
      distractors: ["se", "despierto", "para"],
      hint: "Stem-changing reflexive verb (e -> ie) for 2nd person singular.",
      syntaxBreakdown: "[Subject: Tú] + [Reflexive Pronoun: te] + [Stem-Changing Verb (e->ie): despiertas] + [Adverb: temprano] + [Time of Day (por): por la mañana]"
    },
    {
      spanish: "Yo me despierto a las siete de la mañana",
      english: "I wake up at seven in the morning",
      distractors: ["te", "despierta", "por"],
      hint: "Stem-changing reflexive (e -> ie) with pronoun 'me'",
      syntaxBreakdown: "[Subject: Yo] + [Reflexive Pronoun: me] + [Stem-Changing Verb (e->ie): despierto] + [Specific Time: a las siete de la mañana]"
    },
    {
      spanish: "Mi hermano se levanta tarde los fines de semana",
      english: "My brother gets up late on weekends",
      distractors: ["me", "levantan", "el"],
      hint: "Reflexive pronoun 'se' with 3rd-person singular 'levanta'",
      syntaxBreakdown: "[Subject: Mi hermano] + [Reflexive Pronoun: se] + [Verb: levanta] + [Adverb: tarde] + [Frequency: los fines de semana]"
    },
    {
      spanish: "Nosotros nos duchamos con agua caliente",
      english: "We shower with hot water",
      distractors: ["se", "duchan", "ducha"],
      hint: "Nosotros requires the reflexive pronoun 'nos'",
      syntaxBreakdown: "[Subject: Nosotros] + [Reflexive Pronoun: nos] + [Verb: duchamos] + [Prepositional Phrase: con agua caliente]"
    },
    {
      spanish: "Ella se viste rápidamente para ir a trabajar",
      english: "She gets dressed quickly to go to work",
      distractors: ["me", "visten", "por"],
      hint: "Stem-changing reflexive verb vestir (e -> i) for 3rd person singular.",
      syntaxBreakdown: "[Subject: Ella] + [Reflexive Pronoun: se] + [Stem-Changing Verb (e->i): viste] + [Adverb: rápidamente] + [Purpose (para): para ir a trabajar]"
    },
    {
      spanish: "Tú te acuestas temprano cuando tienes examen",
      english: "You go to bed early when you have an exam",
      distractors: ["se", "acuesto", "para"],
      hint: "Stem-changing reflexive verb acostar (o -> ue) for 2nd person singular.",
      syntaxBreakdown: "[Subject: Tú] + [Reflexive Pronoun: te] + [Stem-Changing Verb (o->ue): acuestas] + [Adverb: temprano] + [Conditional Clause: cuando tienes examen]"
    },
    {
      spanish: "Antes de acostarse los niños leen un cuento",
      english: "Before going to bed the children read a story",
      distractors: ["acostarme", "se acuestan", "acostar"],
      hint: "After a preposition (antes de), use the infinitive with attached reflexive pronoun.",
      syntaxBreakdown: "[Preposition + Attached Pronoun: Antes de acostarse] + [Subject: los niños] + [Verb: leen] + [Direct Object: un cuento]"
    },
    {
      spanish: "Yo voy a lavarme la cara con jabón",
      english: "I am going to wash my face with soap",
      distractors: ["me lavo", "lavarse", "el"],
      hint: "With 'ir a + infinitive', attach the 1st person reflexive pronoun to the end of the infinitive.",
      syntaxBreakdown: "[Subject: Yo] + [Verb (ir a): voy a] + [Infinitive + Attached Reflexive Pronoun: lavarme] + [Direct Object: la cara] + [Instrument: con jabón]"
    },
    {
      spanish: "A mi hermano le duele mucho la garganta hoy",
      english: "My brother's throat hurts a lot today",
      distractors: ["duelen", "me", "el"],
      hint: "Doler agrees in singular with the affected body part.",
      syntaxBreakdown: "[Clarifier: A mi hermano] + [Indirect Object Pronoun: le] + [Verb of Pain: duele] + [Degree: mucho] + [Subject (body part): la garganta] + [Time: hoy]"
    },
    {
      spanish: "El médico dice que debes tomar esta medicina por cinco días",
      english: "The doctor says you must take this medicine for five days",
      distractors: ["para", "digo", "este"],
      hint: "Use 'por' to express duration of time",
      syntaxBreakdown: "[Subject: El médico] + [Reporting Verb: dice que] + [Obligation: debes tomar] + [Direct Object: esta medicina] + [Duration (por): por cinco días]"
    },
    {
      spanish: "Nosotros nos sentimos muy cansados después de correr",
      english: "We feel very tired after running",
      distractors: ["se", "sienten", "cansado"],
      hint: "Sentirse expresses how one feels emotionally or physically",
      syntaxBreakdown: "[Subject: Nosotros] + [Reflexive Pronoun: nos] + [Stem-Changing Verb (e->ie): sentimos] + [Predicate Adjective: muy cansados] + [Time Clause: después de correr]"
    },
    {
      spanish: "Tengo fiebre y necesito descansar en la cama",
      english: "I have a fever and need to rest in bed",
      distractors: ["estoy", "un", "el"],
      hint: "Use tener for symptoms like fiebre (fever) and tos (cough)",
      syntaxBreakdown: "[Condition (tener): Tengo fiebre] + [Connector: y] + [Need + Infinitive: necesito descansar] + [Location: en la cama]"
    },
    {
      spanish: "Ella toma té de manzanilla para aliviar el dolor de estómago",
      english: "She drinks chamomile tea to relieve the stomach ache",
      distractors: ["por", "los", "alivia"],
      hint: "Use 'para' before an infinitive to express purpose ('in order to')",
      syntaxBreakdown: "[Subject: Ella] + [Verb: toma] + [Direct Object: té de manzanilla] + [Purpose + Infinitive (para): para aliviar el dolor de estómago]"
    },
    {
      spanish: "Los amigos se saludan con un apretón de manos",
      english: "The friends greet each other with a handshake",
      distractors: ["nos", "saluda", "saludarse"],
      hint: "Reciprocal action with plural subject (ellos se saludan)",
      syntaxBreakdown: "[Subject: Los amigos] + [Reciprocal Pronoun: se] + [Reciprocal Verb: saludan] + [Manner: con un apretón de manos]"
    },
    {
      spanish: "Mis abuelos se miran con mucho cariño y amor",
      english: "My grandparents look at each other with much affection and love",
      distractors: ["nos", "mira", "mirarse"],
      hint: "Reciprocal action in present tense for 3rd person plural.",
      syntaxBreakdown: "[Subject: Mis abuelos] + [Reciprocal Pronoun: se] + [Reciprocal Verb: miran] + [Manner: con mucho cariño y amor]"
    },
    {
      spanish: "El paciente se siente mejor después de descansar",
      english: "The patient feels better after resting",
      distractors: ["me", "sienten", "un"],
      hint: "Reflexive verb sentirse for 3rd person singular.",
      syntaxBreakdown: "[Subject: El paciente] + [Reflexive Pronoun: se] + [Conjugated Verb: siente] + [Adverb: mejor] + [Time Clause: después de descansar]"
    },
    {
      spanish: "Nosotros nos vemos todos los días en la cafetería",
      english: "We see each other every day in the cafeteria",
      distractors: ["se", "ven", "ve"],
      hint: "Reciprocal action for 1st person plural with subject and pronoun.",
      syntaxBreakdown: "[Subject: Nosotros] + [Reciprocal Pronoun: nos] + [Reciprocal Verb: vemos] + [Frequency: todos los días] + [Location: en la cafetería]"
    }
  ],

  // UNIT 3: De Compras, Ropa, Quehaceres y Verbos en Pretérito
  3: [
    {
        "spanish": "Ayer compré una camisa azul en la tienda",
        "english": "Yesterday I bought a blue shirt in the store",
        "distractors": [
            "compro",
            "compró",
            "el"
        ],
        "hint": "Preterite regular -ar verb ending for 1st person singular (-é).",
        "syntaxBreakdown": "[Time Adverb: Ayer] + [Preterite Verb: compré] + [Direct Object: una camisa azul] + [Location: en la tienda]"
    },
    {
        "spanish": "Nosotros lavamos los platos anoche",
        "english": "We washed the dishes last night",
        "distractors": [
            "lavan",
            "lavo",
            "el"
        ],
        "hint": "Preterite regular -ar verb ending for 1st person plural (-amos).",
        "syntaxBreakdown": "[Subject: Nosotros] + [Preterite Verb: lavamos] + [Direct Object: los platos] + [Time: anoche]"
    },
    {
        "spanish": "Ella fue al supermercado ayer por la tarde",
        "english": "She went to the supermarket yesterday afternoon",
        "distractors": [
            "va",
            "fueron",
            "el"
        ],
        "hint": "Irregular preterite form of ir for 3rd person singular.",
        "syntaxBreakdown": "[Subject: Ella] + [Preterite Verb: fue] + [Destination: al supermercado] + [Time: ayer por la tarde]"
    },
    {
        "spanish": "Mis amigos limpiaron la casa esta mañana",
        "english": "My friends cleaned the house this morning",
        "distractors": [
            "limpia",
            "limpió",
            "el"
        ],
        "hint": "Preterite regular -ar verb ending for 3rd person plural (-aron).",
        "syntaxBreakdown": "[Subject: Mis amigos] + [Preterite Verb: limpiaron] + [Direct Object: la casa] + [Time: esta mañana]"
    },
    {
        "spanish": "Tú pagaste la ropa con tarjeta de crédito",
        "english": "You paid for the clothes with a credit card",
        "distractors": [
            "pagas",
            "pagó",
            "por"
        ],
        "hint": "Preterite regular -ar verb ending for 2nd person singular (-aste).",
        "syntaxBreakdown": "[Subject: Tú] + [Preterite Verb: pagaste] + [Direct Object: la ropa] + [Instrumento: con tarjeta de crédito]"
    },
    {
        "spanish": "Ayer lavé los platos y los sequé",
        "english": "Yesterday I washed the dishes and I dried them",
        "distractors": [
            "les",
            "lo",
            "las"
        ],
        "hint": "Replace the masculine plural noun object with the appropriate direct object pronoun placed before the second preterite verb.",
        "syntaxBreakdown": "[Time: Ayer] + [Verbo 1: lavé los platos] + [Conjunción: y] + [DOP Pronoun: los] + [Verbo 2: sequé]"
    },
    {
        "spanish": "Mi padre sacó la basura y la llevó al contenedor",
        "english": "My father took out the trash and carried it to the bin",
        "distractors": [
            "le",
            "lo",
            "las"
        ],
        "hint": "Replace the feminine singular direct object with the corresponding pronoun preceding the conjugated preterite verb.",
        "syntaxBreakdown": "[Subject: Mi padre] + [Verbo 1: sacó la basura] + [Conjunción: y] + [DOP Pronoun: la] + [Verbo 2: llevó al contenedor]"
    },
    {
        "spanish": "No debes barrer el piso ahora",
        "english": "You should not sweep the floor now",
        "distractors": [
            "barres",
            "barrió",
            "lo"
        ],
        "hint": "Modal auxiliary deber followed by infinitive barrer",
        "syntaxBreakdown": "[Negación: No] + [Verbo modal: debes] + [Infinitivo: barrer] + [Direct Object: el piso] + [Time: ahora]"
    },
    {
        "spanish": "No lo debes barrer ahora",
        "english": "You should not sweep it now",
        "distractors": [
            "la",
            "le",
            "los"
        ],
        "hint": "When using a modal auxiliary verb with an infinitive, you may place the direct object pronoun immediately before the conjugated modal verb.",
        "syntaxBreakdown": "[Negación: No] + [DOP Pronoun: lo] + [Verbo modal: debes] + [Infinitivo: barrer] + [Time: ahora]"
    },
    {
        "spanish": "No debes barrerlo ahora",
        "english": "You should not sweep it now",
        "distractors": [
            "barrerla",
            "barrerle",
            "barrerlos"
        ],
        "hint": "When using a modal auxiliary verb with an infinitive, you may attach the direct object pronoun directly to the end of the infinitive.",
        "syntaxBreakdown": "[Negación: No] + [Verbo modal: debes] + [Infinitivo con OD adjunto: barrerlo] + [Time: ahora]"
    },
    {
        "spanish": "Mamá dejó a los niños en la escuela esta mañana",
        "english": "Mom dropped off the children at school this morning",
        "distractors": [
            "para",
            "con",
            "de"
        ],
        "hint": "Personal 'a' is required because the direct object is specific people ('a los niños')",
        "syntaxBreakdown": "[Subject: Mamá] + [Preterite Verb: dejó] + ['a' personal + OD: a los niños] + [Location: en la escuela] + [Time: esta mañana]"
    },
    {
        "spanish": "Tía Sara llevó a su gato al veterinario",
        "english": "Aunt Sara took her cat to the vet",
        "distractors": [
            "para",
            "con",
            "en"
        ],
        "hint": "Personal 'a' is used because the family pet is treated like family",
        "syntaxBreakdown": "[Subject: Tía Sara] + [Preterite Verb: llevó] + ['a' personal + OD: a su gato] + [Destination: al veterinario]"
    },
    {
        "spanish": "Yo acompañé a mi abuela al supermercado ayer",
        "english": "I accompanied my grandmother to the supermarket yesterday",
        "distractors": [
            "para",
            "de",
            "con"
        ],
        "hint": "Personal 'a' is mandatory before human direct object 'mi abuela'",
        "syntaxBreakdown": "[Subject: Yo] + [Preterite Verb: acompañé] + ['a' personal + OD: a mi abuela] + [Destination: al supermercado] + [Time: ayer]"
    },
    {
        "spanish": "El camarero nos sirvió la comida caliente",
        "english": "The waiter served us the hot food",
        "distractors": [
            "servió",
            "sirve",
            "les"
        ],
        "hint": "Preterite stem changer: -ir verb changes e -> i in 3rd person singular.",
        "syntaxBreakdown": "[Subject: El camarero] + [IOP Pronoun: nos] + [Pretérito con cambio de raíz: sirvió] + [Direct Object: la comida caliente]"
    },
    {
        "spanish": "El cliente pidió salmón con verduras frescas",
        "english": "The customer ordered salmon with fresh vegetables",
        "distractors": [
            "pedió",
            "pide",
            "pidieron"
        ],
        "hint": "Preterite stem changer: -ir verb changes e -> i in 3rd person singular.",
        "syntaxBreakdown": "[Subject: El cliente] + [Pretérito con cambio de raíz: pidió] + [Direct Object: salmón con verduras frescas]"
    },
    {
        "spanish": "Las dependientas las midieron con la cinta métrica",
        "english": "The store clerks measured them with the tape measure",
        "distractors": [
            "medieron",
            "miden",
            "los"
        ],
        "hint": "Preterite stem changer: -ir verb changes e -> i in 3rd person plural.",
        "syntaxBreakdown": "[Subject: Las dependientas] + [DOP Pronoun: las] + [Pretérito con cambio: midieron] + [Instrumento: con la cinta métrica]"
    },
    {
        "spanish": "Mi hermano pequeño durmió ocho horas anoche",
        "english": "My little brother slept eight hours last night",
        "distractors": [
            "dormió",
            "duerme",
            "dormiste"
        ],
        "hint": "Preterite stem changer — dormir changes o -> u in 3rd person singular.",
        "syntaxBreakdown": "[Subject: Mi hermano pequeño] + [Pretérito con cambio: durmió] + [Duration: ocho horas] + [Time: anoche]"
    },
    {
        "spanish": "Ella prefirió comprar la falda rebajada",
        "english": "She preferred to buy the discounted skirt",
        "distractors": [
            "preferió",
            "prefiere",
            "el"
        ],
        "hint": "Preterite stem changer: -ir verb changes e -> i in 3rd person singular.",
        "syntaxBreakdown": "[Subject: Ella] + [Pretérito con cambio: prefirió] + [Infinitivo: comprar] + [Direct Object: la falda rebajada]"
    },
    {
        "spanish": "Yo busqué un buzón de correos en la calle",
        "english": "I looked for a mailbox on the street",
        "distractors": [
            "buscé",
            "buscó",
            "el"
        ],
        "hint": "Orthographic spelling change in preterite: -car changes c -> qu in 1st person singular.",
        "syntaxBreakdown": "[Subject: Yo] + [Pretérito ortográfico: busqué] + [Direct Object: un buzón de correos] + [Location: en la calle]"
    },
    {
        "spanish": "Ayer yo pagué la cuenta en efectivo",
        "english": "Yesterday I paid the bill in cash",
        "distractors": [
            "pagé",
            "pagó",
            "por"
        ],
        "hint": "Orthographic spelling change in preterite: -gar changes g -> gu in 1st person singular.",
        "syntaxBreakdown": "[Time: Ayer] + [Subject: yo] + [Pretérito ortográfico: pagué] + [Direct Object: la cuenta] + [Modo: en efectivo]"
    },
    {
        "spanish": "Yo crucé la calle con mucho cuidado",
        "english": "I crossed the street very carefully",
        "distractors": [
            "cruzé",
            "cruzó",
            "el"
        ],
        "hint": "Orthographic spelling change in preterite: -zar changes z -> c in 1st person singular.",
        "syntaxBreakdown": "[Subject: Yo] + [Pretérito ortográfico: crucé] + [Direct Object: la calle] + [Modo: con mucho cuidado]"
    },
    {
        "spanish": "Yo empecé a estudiar después de cenar",
        "english": "I began to study after having dinner",
        "distractors": [
            "empezé",
            "empezó",
            "por"
        ],
        "hint": "Orthographic spelling change in preterite: -zar changes z -> c in 1st person singular before 'a'.",
        "syntaxBreakdown": "[Subject: Yo] + [Pretérito ortográfico: empecé a] + [Infinitivo: estudiar] + [Time: después de cenar]"
    },
    {
        "spanish": "Ella leyó el periódico de ayer por la mañana",
        "english": "She read yesterday's newspaper in the morning",
        "distractors": [
            "leió",
            "lee",
            "un"
        ],
        "hint": "Intervocalic spelling change — double vowels change i -> y in 3rd person singular.",
        "syntaxBreakdown": "[Subject: Ella] + [Pretérito intervocal: leyó] + [Direct Object: el periódico de ayer] + [Time: por la mañana]"
    },
    {
        "spanish": "Ellos creyeron las noticias de la televisión",
        "english": "They believed the news on television",
        "distractors": [
            "creieron",
            "creen",
            "una"
        ],
        "hint": "Intervocalic spelling change — double vowels change i -> y in 3rd person plural.",
        "syntaxBreakdown": "[Subject: Ellos] + [Pretérito intervocal: creyeron] + [Direct Object: las noticias de la televisión]"
    },
    {
        "spanish": "Nosotros oímos la música alegre en el pasillo",
        "english": "We heard the cheerful music in the aisle",
        "distractors": [
            "oemos",
            "oyen",
            "un"
        ],
        "hint": "Preterite form of oír for 1st person plural with an accent mark.",
        "syntaxBreakdown": "[Subject: Nosotros] + [Pretérito: oímos] + [Direct Object: la música alegre] + [Location: en el pasillo]"
    },
    {
        "spanish": "El cajero me dio el recibo y la vuelta",
        "english": "The cashier gave me the receipt and the change",
        "distractors": [
            "da",
            "le",
            "los"
        ],
        "hint": "Irregular preterite form of dar for 3rd person singular (monosyllable without accent).",
        "syntaxBreakdown": "[Subject: El cajero] + [IOP Pronoun: me] + [Pretérito irregular: dio] + [Direct Object: el recibo y la vuelta]"
    },
    {
        "spanish": "Ella se probó el vestido rojo en el probador",
        "english": "She tried on the red dress in the fitting room",
        "distractors": [
            "se prueba",
            "le",
            "vestidor"
        ],
        "hint": "Reflexive preterite form for 3rd person singular.",
        "syntaxBreakdown": "[Subject: Ella] + [Pronombre reflexivo: se] + [Pretérito: probó] + [Direct Object: el vestido rojo] + [Location: en el probador]"
    },
    {
        "spanish": "Compramos una docena de huevos en el pasillo central",
        "english": "We bought a dozen eggs in the central aisle",
        "distractors": [
            "compran",
            "medio",
            "la"
        ],
        "hint": "Preterite 1st person plural form with quantity expression.",
        "syntaxBreakdown": "[Preterite Verb: Compramos] + [Cantidad y OD: una docena de huevos] + [Location: en el pasillo central]"
    },
    {
        "spanish": "El cliente pidió la entrega urgente del paquete",
        "english": "The customer requested express delivery of the package",
        "distractors": [
            "pedió",
            "pide",
            "un"
        ],
        "hint": "Preterite stem changer (e -> i) for 3rd person singular.",
        "syntaxBreakdown": "[Subject: El cliente] + [Pretérito con cambio: pidió] + [Direct Object: la entrega urgente del paquete]"
    },
    {
        "spanish": "Separamos el reciclaje de la basura en la cocina",
        "english": "We separated the recycling from the trash in the kitchen",
        "distractors": [
            "separan",
            "por",
            "un"
        ],
        "hint": "Preterite regular -ar verb ending for 1st person plural.",
        "syntaxBreakdown": "[Preterite Verb: Separamos] + [Direct Object: el reciclaje de la basura] + [Location: en la cocina]"
    },
    {
        "spanish": "Dejé los trajes limpios en la tintorería",
        "english": "I dropped off the clean suits at the dry cleaners",
        "distractors": [
            "dejo",
            "dejó",
            "las"
        ],
        "hint": "Preterite regular -ar verb ending for 1st person singular (-é).",
        "syntaxBreakdown": "[Preterite Verb: Dejé] + [Direct Object: los trajes limpios] + [Location: en la tintorería]"
    },
    {
        "spanish": "Esta camisa de algodón cuesta treinta dólares",
        "english": "This cotton shirt costs thirty dollars",
        "distractors": [
            "costó",
            "cuestan",
            "el"
        ],
        "hint": "Stem-changing verb costar (o -> ue) in 3rd person singular.",
        "syntaxBreakdown": "[Subject: Esta camisa de algodón] + [Verbo: cuesta] + [Price: treinta dólares]"
    },
    {
        "spanish": "Nosotros compramos unos pantalones negros de lana",
        "english": "We bought some black wool pants",
        "distractors": [
            "compro",
            "compraron",
            "las"
        ],
        "hint": "Preterite regular -ar verb ending for 1st person plural.",
        "syntaxBreakdown": "[Subject: Nosotros] + [Preterite Verb: compramos] + [Direct Object: unos pantalones negros de lana]"
    },
    {
        "spanish": "Ayer mi hermana barrió el piso de la cocina",
        "english": "Yesterday my sister swept the kitchen floor",
        "distractors": [
            "barre",
            "barrieron",
            "un"
        ],
        "hint": "Preterite regular -er verb ending for 3rd person singular (-ió).",
        "syntaxBreakdown": "[Time: Ayer] + [Subject: mi hermana] + [Preterite Verb: barrió] + [Direct Object: el piso de la cocina]"
    },
    {
        "spanish": "Mi hermano pasó la aspiradora en la sala",
        "english": "My brother vacuumed in the living room",
        "distractors": [
            "pasa",
            "pasaron",
            "el"
        ],
        "hint": "Preterite regular -ar verb ending for 3rd person singular (-ó).",
        "syntaxBreakdown": "[Subject: Mi hermano] + [Preterite Verb: pasó] + [Direct Object: la aspiradora] + [Location: en la sala]"
    },
    {
        "spanish": "Yo me probé los zapatos de cuero en la zapatería",
        "english": "I tried on the leather shoes at the shoe store",
        "distractors": [
            "se",
            "probaste",
            "una"
        ],
        "hint": "Remember to use the 1st person singular reflexive pronoun with the regular preterite -é ending.",
        "syntaxBreakdown": "[Subject: Yo] + [Reflexive Pronoun: me] + [Preterite Verb: probé] + [Direct Object: los zapatos de cuero] + [Location: en la zapatería]"
    },
    {
        "spanish": "Mi hermana se puso un vestido muy elegante para la fiesta",
        "english": "My sister put on a very elegant dress for the party",
        "distractors": [
            "pusieron",
            "una",
            "te"
        ],
        "hint": "Ponerse in the preterite has an irregular stem (pus-) and requires the 3rd person singular reflexive pronoun.",
        "syntaxBreakdown": "[Subject: Mi hermana] + [Reflexive Pronoun: se] + [Irregular Preterite: puso] + [Direct Object: un vestido muy elegante] + [Purpose: para la fiesta]"
    },
    {
        "spanish": "Nosotros nos quitamos las botas sucias en la entrada",
        "english": "We took off our dirty boots at the entrance",
        "distractors": [
            "se",
            "quitaron",
            "los"
        ],
        "hint": "Reflexive verb expressing removing clothing; match 1st person plural pronoun with the preterite -amos ending.",
        "syntaxBreakdown": "[Subject: Nosotros] + [Reflexive Pronoun: nos] + [Preterite Verb: quitamos] + [Direct Object: las botas sucias] + [Location: en la entrada]"
    },
    {
        "spanish": "Él se vistió con un traje azul y una corbata de seda",
        "english": "He got dressed in a blue suit and a silk tie",
        "distractors": [
            "vestió",
            "me",
            "otro"
        ],
        "hint": "Vestirse is a sandal verb in the preterite — stem changes from e to i exclusively in the 3rd person singular and plural.",
        "syntaxBreakdown": "[Subject: Él] + [Reflexive Pronoun: se] + [Sandal Preterite Verb: vistió] + [Prepositional Phrase: con un traje azul y una corbata de seda]"
    },
    {
        "spanish": "Ellas se vistieron con ropa de moda para salir",
        "english": "They dressed in fashionable clothes to go out",
        "distractors": [
            "vestieron",
            "nos",
            "por"
        ],
        "hint": "Third person plural preterite of vestirse undergoes the sandal vowel shift e -> i.",
        "syntaxBreakdown": "[Subject: Ellas] + [Reflexive Pronoun: se] + [Sandal Preterite Verb: vistieron] + [Prepositional Phrase: con ropa de moda] + [Purpose: para salir]"
    },
    {
        "spanish": "El abuelo se probó una chaqueta de lana bastante cómoda",
        "english": "Grandfather tried on a quite comfortable wool jacket",
        "distractors": [
            "me",
            "probaron",
            "un"
        ],
        "hint": "Combine the 3rd person reflexive pronoun with the regular -ó preterite ending for -ar verbs.",
        "syntaxBreakdown": "[Subject: El abuelo] + [Reflexive Pronoun: se] + [Preterite Verb: probó] + [Direct Object: una chaqueta de lana bastante cómoda]"
    },
    {
        "spanish": "Nosotros nos quedamos en casa para terminar los quehaceres",
        "english": "We stayed at home to finish the chores",
        "distractors": [
            "se",
            "quedaron",
            "las"
        ],
        "hint": "Quedarse (to stay/remain) takes reflexive pronouns; regular 1st person plural preterite ending.",
        "syntaxBreakdown": "[Subject: Nosotros] + [Reflexive Pronoun: nos] + [Preterite Verb: quedamos] + [Location: en casa] + [Purpose: para terminar los quehaceres]"
    },
    {
        "spanish": "Ella se olvidó de comprar la leche en el supermercado",
        "english": "She forgot to buy milk at the supermarket",
        "distractors": [
            "me",
            "olvidaron",
            "un"
        ],
        "hint": "Olvidarse de requires a reflexive pronoun and is followed by preposition 'de' and an infinitive.",
        "syntaxBreakdown": "[Subject: Ella] + [Reflexive Pronoun: se] + [Preterite Verb: olvidó] + [Infinitive Phrase: de comprar la leche] + [Location: en el supermercado]"
    },
    {
        "spanish": "La falda de seda estaba rebajada en el escaparate de la tienda",
        "english": "The silk skirt was discounted in the store window",
        "distractors": [
            "rebajado",
            "estaban",
            "un"
        ],
        "hint": "Past participle used as an adjective must agree in gender and number with the feminine singular subject.",
        "syntaxBreakdown": "[Subject: La falda de seda] + [Imperfect Verb: estaba] + [Adjective: rebajada] + [Location: en el escaparate de la tienda]"
    },
    {
        "spanish": "Estos pantalones de mezclilla me quedan muy apretados",
        "english": "These jeans fit me very tight",
        "distractors": [
            "apretada",
            "queda",
            "te"
        ],
        "hint": "Quedar works like gustar to describe how clothing fits someone; adjective agrees with the plural noun.",
        "syntaxBreakdown": "[Subject: Estos pantalones de mezclilla] + [Indirect Object Pronoun: me] + [Verb: quedan] + [Adverb + Adjective: muy apretados]"
    },
    {
        "spanish": "El cliente pidió una camisa blanca de talla mediana",
        "english": "The customer asked for a white medium-sized shirt",
        "distractors": [
            "pedió",
            "pidieron",
            "un"
        ],
        "hint": "Pedir is an -ir sandal verb in the preterite — stem shifts from e to i in the 3rd person singular.",
        "syntaxBreakdown": "[Subject: El cliente] + [Sandal Preterite Verb: pidió] + [Direct Object: una camisa blanca de talla mediana]"
    },
    {
        "spanish": "Los zapatos de marca son demasiado caros en esa tienda",
        "english": "The brand-name shoes are too expensive in that store",
        "distractors": [
            "caras",
            "es",
            "este"
        ],
        "hint": "Predicate adjective must match the masculine plural subject in gender and number.",
        "syntaxBreakdown": "[Subject: Los zapatos de marca] + [Verb: son] + [Adverb + Adjective: demasiado caros] + [Location: en esa tienda]"
    },
    {
        "spanish": "La empleada buscó un suéter ancho de color gris",
        "english": "The employee looked for a loose gray sweater",
        "distractors": [
            "ancha",
            "buscaron",
            "una"
        ],
        "hint": "Regular 3rd person singular preterite of -car verbs keeps the regular -ó ending (spelling change only occurs in the yo form).",
        "syntaxBreakdown": "[Subject: La empleada] + [Preterite Verb: buscó] + [Direct Object: un suéter ancho de color gris]"
    },
    {
        "spanish": "Compré unos calcetines baratos y cómodos en el mercado",
        "english": "I bought some cheap and comfortable socks at the market",
        "distractors": [
            "baratas",
            "compró",
            "un"
        ],
        "hint": "1st person singular preterite for -ar verbs takes -é with a written accent; adjectives match masculine plural noun.",
        "syntaxBreakdown": "[Preterite Verb: Compré] + [Direct Object: unos calcetines baratos y cómodos] + [Location: en el mercado]"
    },
    {
        "spanish": "El cajero guardó el dinero en efectivo en la caja registradora",
        "english": "The cashier put the cash in the cash register",
        "distractors": [
            "guarda",
            "guardaron",
            "un"
        ],
        "hint": "Preterite regular -ar verb ending for 3rd person singular (-ó); vocabulary focuses on retail payment methods.",
        "syntaxBreakdown": "[Subject: El cajero] + [Preterite Verb: guardó] + [Direct Object: el dinero en efectivo] + [Location: en la caja registradora]"
    },
    {
        "spanish": "Tengo que devolver estos pantalones anchos a la tienda de ropa",
        "english": "I have to return these wide pants to the clothing store",
        "distractors": [
            "anchas",
            "volver",
            "estas"
        ],
        "hint": "Devolver is used for returning items/merchandise (volver is returning in person); preceded by modal phrase tener que.",
        "syntaxBreakdown": "[Modal Verb Phrase: Tengo que devolver] + [Direct Object: estos pantalones anchos] + [Recipient/Location: a la tienda de ropa]"
    },
    {
        "spanish": "Pusimos tres latas de atún y dos frascos de mermelada en el carrito",
        "english": "We put three cans of tuna and two jars of jam in the cart",
        "distractors": [
            "puso",
            "cuatro",
            "la"
        ],
        "hint": "Poner has the irregular preterite stem pus-; 1st person plural ending is -imos.",
        "syntaxBreakdown": "[Irregular Preterite: Pusimos] + [Direct Object 1: tres latas de atún] + [Conjunction: y] + [Direct Object 2: dos frascos de mermelada] + [Location: en el carrito]"
    },
    {
        "spanish": "Compré una libra de carne y medio kilo de queso fresco",
        "english": "I bought a pound of meat and half a kilo of fresh cheese",
        "distractors": [
            "compraste",
            "media",
            "un"
        ],
        "hint": "Use 1st person preterite for -ar verbs with an accent on -é; measure nouns take feminine or masculine gender matching.",
        "syntaxBreakdown": "[Preterite Verb: Compré] + [Direct Object 1: una libra de carne] + [Conjunction: y] + [Direct Object 2: medio kilo de queso fresco]"
    },
    {
        "spanish": "Ellos encontraron botellas de aceite de oliva en el último estante",
        "english": "They found bottles of olive oil on the top shelf",
        "distractors": [
            "encontró",
            "última",
            "la"
        ],
        "hint": "Regular 3rd person plural preterite ending -aron for -ar verbs.",
        "syntaxBreakdown": "[Subject: Ellos] + [Preterite Verb: encontraron] + [Direct Object: botellas de aceite de oliva] + [Location: en el último estante]"
    },
    {
        "spanish": "La dependienta llenó el formulario para recibir el descuento especial",
        "english": "The clerk filled out the form to receive the special discount",
        "distractors": [
            "llena",
            "llenaron",
            "este"
        ],
        "hint": "Preterite 3rd person singular ending -ó; followed by purpose preposition para and an infinitive.",
        "syntaxBreakdown": "[Subject: La dependienta] + [Preterite Verb: llenó] + [Direct Object: el formulario] + [Purpose: para recibir el descuento especial]"
    },
    {
        "spanish": "Ayer escribí un ensayo largo y entregué la composición a tiempo",
        "english": "Yesterday I wrote a long essay and turned in the composition on time",
        "distractors": [
            "entregé",
            "escribió",
            "el"
        ],
        "hint": "Entregar is a -gar verb requiring the spelling change -gu- before -é in the 1st person preterite (yo).",
        "syntaxBreakdown": "[Time: Ayer] + [Preterite Verb 1: escribí un ensayo largo] + [Conjunction: y] + [Spelling-change Preterite Verb 2: entregué la composición] + [Adverbial Phrase: a tiempo]"
    },
    {
        "spanish": "Mi hermano cortó el césped y sacudió el polvo de los muebles",
        "english": "My brother mowed the lawn and dusted the furniture",
        "distractors": [
            "corta",
            "sacude",
            "la"
        ],
        "hint": "Both household chore actions happened in the past: 3rd person singular preterite endings -ó (-ar) and -ió (-ir).",
        "syntaxBreakdown": "[Subject: Mi hermano] + [Preterite Verb 1: cortó el césped] + [Conjunction: y] + [Preterite Verb 2: sacudió el polvo de los muebles]"
    },
    {
        "spanish": "Fui al banco y deposité un cheque antes de devolver los libros",
        "english": "I went to the bank and deposited a check before returning the books",
        "distractors": [
            "fue",
            "deposita",
            "las"
        ],
        "hint": "Ir has the irregular preterite form fui for the 1st person singular; regular preterite deposité has accented -é.",
        "syntaxBreakdown": "[Irregular Preterite Verb 1: Fui al banco] + [Conjunction: y] + [Preterite Verb 2: deposité un cheque] + [Time Phrase: antes de devolver los libros]"
    }
],

  // UNIT 4: Viajes, Transporte, Hoteles y Pronombres Dobles
  4: [
    {
        "spanish": "Nosotros viajamos a México en avión",
        "english": "We traveled to Mexico by plane",
        "distractors": [
            "viajo",
            "viajaron",
            "por"
        ],
        "hint": "Preterite travel verb with transport preposition 'en'",
        "syntaxBreakdown": "[Subject: Nosotros] + [Preterite Verb: viajamos] + [Destination: a México] + [Transport: en avión]"
    },
    {
        "spanish": "El pasajero mostró el pasaporte en el mostrador",
        "english": "The passenger showed the passport at the counter",
        "distractors": [
            "muestra",
            "la",
            "mostraron"
        ],
        "hint": "Completed past action with regular -ar ending for 3rd person singular (-ó).",
        "syntaxBreakdown": "[Subject: El pasajero] + [Preterite Verb: mostró] + [Direct Object: el pasaporte] + [Location: en el mostrador]"
    },
    {
        "spanish": "Ellos hicieron las maletas antes del viaje",
        "english": "They packed the suitcases before the trip",
        "distractors": [
            "hace",
            "hizo",
            "los"
        ],
        "hint": "Irregular preterite stem of hacer (hic-) for 3rd person plural.",
        "syntaxBreakdown": "[Subject: Ellos] + [Pretérito irregular: hicieron] + [Direct Object: las maletas] + [Time: antes del viaje]"
    },
    {
        "spanish": "Yo le di la tarjeta de embarque al agente",
        "english": "I gave the boarding pass to the agent",
        "distractors": [
            "les",
            "da",
            "el"
        ],
        "hint": "Irregular preterite of dar for 1st person singular with indirect pronoun.",
        "syntaxBreakdown": "[Subject: Yo] + [IOP Pronoun: le] + [Pretérito irregular: di] + [Direct Object: la tarjeta de embarque] + [Destinatario: al agente]"
    },
    {
        "spanish": "El huésped se puso furioso con el retraso del vuelo",
        "english": "The guest became furious with the flight delay",
        "distractors": [
            "volvió",
            "hizo",
            "pusieron"
        ],
        "hint": "Use 'ponerse' in preterite 3rd person singular for a sudden emotional change.",
        "syntaxBreakdown": "[Subject: El huésped] + [Pronombre reflexivo: se] + [Verb of Becoming: puso] + [Adjetivo de emoción: furioso] + [Cause: con el retraso del vuelo]"
    },
    {
        "spanish": "Él se pone rojo cuando habla en público",
        "english": "He turns red when he speaks in public",
        "distractors": [
            "vuelve",
            "hace",
            "puso"
        ],
        "hint": "Use 'ponerse' for effortless, involuntary physical reactions (blushing / turning red)",
        "syntaxBreakdown": "[Subject: Él] + [Pronombre reflexivo: se] + [Verb of Becoming: pone] + [Adjetivo: rojo] + [Condición: cuando habla en público]"
    },
    {
        "spanish": "Mi perro se vuelve loco cuando escucha truenos",
        "english": "My dog goes crazy when he hears thunder",
        "distractors": [
            "pone",
            "hace",
            "volvió"
        ],
        "hint": "Use 'volverse' for sudden, extreme involuntary behavioral or character transformations",
        "syntaxBreakdown": "[Subject: Mi perro] + [Pronombre reflexivo: se] + [Verbo de transformación: vuelve] + [Adjetivo extremo: loco] + [Condición: cuando escucha truenos]"
    },
    {
        "spanish": "La madre se volvió un ogro con las malas noticias",
        "english": "The mother turned into an ogre with the bad news",
        "distractors": [
            "puso",
            "hizo",
            "volverse"
        ],
        "hint": "Use 'volverse' (+ noun/extreme state) for drastic personality transformations",
        "syntaxBreakdown": "[Subject: La madre] + [Pronombre reflexivo: se] + [Verbo de transformación: volvió] + [Sustantivo extremo: un ogro] + [Cause: con las malas noticias]"
    },
    {
        "spanish": "Ella se hizo médica después de muchos años de estudio",
        "english": "She became a doctor after many years of study",
        "distractors": [
            "puso",
            "volvió",
            "dio"
        ],
        "hint": "Use 'hacerse' for career or professional achievements requiring conscious effort and time",
        "syntaxBreakdown": "[Subject: Ella] + [Pronombre reflexivo: se] + [Verbo de logro profesional: hizo] + [Profesión: médica] + [Tiempo y esfuerzo: después de muchos años de estudio]"
    },
    {
        "spanish": "El arquitecto llegó a ser muy famoso en su tiempo",
        "english": "The architect reached the status of being very famous in his time",
        "distractors": [
            "ponerse",
            "volverse",
            "hacerse"
        ],
        "hint": "Use 'llegar a ser' for long-term status achieved over an extended career",
        "syntaxBreakdown": "[Subject: El arquitecto] + [Verbo compuesto de logro: llegó a ser] + [Adjetivo: muy famoso] + [Time: en su tiempo]"
    },
    {
        "spanish": "Me di cuenta de que olvidé mi pasaporte en casa",
        "english": "I realized that I forgot my passport at home",
        "distractors": [
            "realicé",
            "puse",
            "hice"
        ],
        "hint": "Use 'darse cuenta de que' for mental realization ('I realized that...')",
        "syntaxBreakdown": "[Pronombre reflexivo: Me] + [Verbo: di cuenta de que] + [Cláusula subordinada: olvidé mi pasaporte en casa]"
    },
    {
        "spanish": "Ella solo se dio cuenta del error al llegar al aeropuerto",
        "english": "She only realized the error upon arriving at the airport",
        "distractors": [
            "realizó",
            "puso",
            "hizo"
        ],
        "hint": "Use 'darse cuenta de' (+ sustantivo) to denote becoming aware of a fact or mistake",
        "syntaxBreakdown": "[Subject: Ella] + [Adverbio: solo] + [Verbo de percatación: se dio cuenta del error] + [Time: al llegar al aeropuerto]"
    },
    {
        "spanish": "El escritor realizó su sueño de publicar una novela",
        "english": "The writer fulfilled his dream of publishing a novel",
        "distractors": [
            "se dio cuenta",
            "se puso",
            "se volvió"
        ],
        "hint": "¡Cognado falso! 'Realizar' means to fulfill or carry out a dream or project, NOT to realize mentally",
        "syntaxBreakdown": "[Subject: El escritor] + [Verbo de cumplimiento: realizó] + [Direct Object: su sueño de publicar una novela]"
    },
    {
        "spanish": "El botones se las subió a los huéspedes",
        "english": "The bellhop took them up for the guests",
        "distractors": [
            "le las",
            "les las",
            "se los"
        ],
        "hint": "Double object pronoun rule — indirect 'les' becomes 'se' before 3rd person direct object.",
        "syntaxBreakdown": "[Subject: El botones] + [Pronombre OI cambiado: se] + [DOP Pronoun: las] + [Preterite Verb: subió] + [Destinatario aclarado: a los huéspedes]"
    },
    {
        "spanish": "El recepcionista nos los mandó por correo electrónico",
        "english": "The receptionist sent them to us by email",
        "distractors": [
            "los nos",
            "les los",
            "se los"
        ],
        "hint": "Double object pronoun order — Indirect pronoun precedes Direct pronoun before the conjugated verb.",
        "syntaxBreakdown": "[Subject: El recepcionista] + [IOP Pronoun: nos] + [DOP Pronoun: los] + [Preterite Verb: mandó] + [Medio: por correo electrónico]"
    },
    {
        "spanish": "Tu padre sabe la noticia porque se la dije ayer",
        "english": "Your father knows the news because I told it to him yesterday",
        "distractors": [
            "le la",
            "la le",
            "se lo"
        ],
        "hint": "Double object pronoun rule — indirect 'le' becomes 'se' before 3rd person direct object.",
        "syntaxBreakdown": "[Cláusula 1: Tu padre sabe la noticia] + [Conector: porque] + [IOP Pronoun: se] + [DOP Pronoun: la] + [Preterite Verb: dije] + [Time: ayer]"
    },
    {
        "spanish": "Mamá va a dármela al entrar en el puesto de seguridad",
        "english": "Mom is going to give it to me when entering the security checkpoint",
        "distractors": [
            "darsela",
            "darle la",
            "darla me"
        ],
        "hint": "Attach both pronouns to the infinitive in Indirect + Direct order with an accent mark.",
        "syntaxBreakdown": "[Subject: Mamá] + [Perífrasis verbal: va a] + [Infinitivo con pronombres adjuntos: dármela] + [Time: al entrar en el puesto de seguridad]"
    },
    {
        "spanish": "Ayer nosotros anduvimos por toda la ciudad histórica",
        "english": "Yesterday we walked throughout the entire historic city",
        "distractors": [
            "andamos",
            "andaron",
            "para"
        ],
        "hint": "Irregular preterite stem anduv- for 1st person plural.",
        "syntaxBreakdown": "[Time: Ayer] + [Subject: nosotros] + [Pretérito irregular: anduvimos] + [Lugar y ruta: por toda la ciudad histórica]"
    },
    {
        "spanish": "El taxista condujo con cuidado hacia la estación de tren",
        "english": "The taxi driver drove carefully toward the train station",
        "distractors": [
            "condució",
            "conduje",
            "condujeron"
        ],
        "hint": "Irregular j-stem preterite — verbs in -ducir take j-stem with -o in 3rd person singular.",
        "syntaxBreakdown": "[Subject: El taxista] + [Pretérito irregular: condujo] + [Modo: con cuidado] + [Destination: hacia la estación de tren]"
    },
    {
        "spanish": "El conserje le pidió un taxi a la señora",
        "english": "The concierge called a taxi for the lady",
        "distractors": [
            "les",
            "lo",
            "se"
        ],
        "hint": "Singular indirect object pronoun 'le' redundant with 'a la señora'",
        "syntaxBreakdown": "[Subject: El conserje] + [IOP Pronoun: le] + [Pretérito con cambio: pidió] + [Direct Object: un taxi] + [Beneficiaria: a la señora]"
    },
    {
        "spanish": "Nosotros trajimos las maletas a la habitación triple",
        "english": "We brought the suitcases to the triple room",
        "distractors": [
            "traemos",
            "trajeron",
            "los"
        ],
        "hint": "Irregular preterite stem traj- for 1st person plural.",
        "syntaxBreakdown": "[Subject: Nosotros] + [Pretérito irregular: trajimos] + [Direct Object: las maletas] + [Destination: a la habitación triple]"
    },
    {
        "spanish": "El avión despegó a tiempo de la pista principal",
        "english": "The airplane took off on time from the main runway",
        "distractors": [
            "despega",
            "despegaron",
            "en"
        ],
        "hint": "Preterite regular -ar verb ending for 3rd person singular (-ó).",
        "syntaxBreakdown": "[Subject: El avión] + [Preterite Verb: despegó] + [Modo: a tiempo] + [Origen: de la pista principal]"
    },
    {
        "spanish": "Compré un billete de ida y vuelta para Madrid",
        "english": "I bought a round-trip ticket for Madrid",
        "distractors": [
            "compras",
            "una",
            "por"
        ],
        "hint": "Preterite regular -ar verb ending for 1st person singular (-é).",
        "syntaxBreakdown": "[Preterite Verb: Compré] + [Direct Object: un billete de ida y vuelta] + [Destination: para Madrid]"
    },
    {
        "spanish": "Ayer yo no pude encontrar mi pasaporte en la mochila",
        "english": "Yesterday I could not find my passport in the backpack",
        "distractors": [
            "puedo",
            "pudo",
            "el"
        ],
        "hint": "Irregular preterite stem pud- for 1st person singular (-e).",
        "syntaxBreakdown": "[Time: Ayer] + [Subject: yo] + [Negación: no] + [Pretérito irregular: pude] + [Infinitivo: encontrar] + [Direct Object: mi pasaporte en la mochila]"
    },
    {
        "spanish": "Ella tuvo que cancelar la reserva por mal tiempo",
        "english": "She had to cancel the reservation due to bad weather",
        "distractors": [
            "tiene",
            "para",
            "tuvieron"
        ],
        "hint": "Irregular preterite stem tuv- for 3rd person singular (-o).",
        "syntaxBreakdown": "[Subject: Ella] + [Pretérito irregular: tuvo que] + [Infinitivo: cancelar] + [Direct Object: la reserva] + [Causa con por: por mal tiempo]"
    },
    {
        "spanish": "Nosotros estuvimos en España durante las vacaciones de verano",
        "english": "We were in Spain during the summer vacation",
        "distractors": [
            "estamos",
            "estuvo",
            "por"
        ],
        "hint": "Irregular preterite stem estuv- for 1st person plural (-imos).",
        "syntaxBreakdown": "[Subject: Nosotros] + [Pretérito irregular: estuvimos] + [Location: en España] + [Time: durante las vacaciones de verano]"
    },
    {
        "spanish": "Ellos dijeron la verdad sobre el retraso del vuelo",
        "english": "They told the truth about the flight delay",
        "distractors": [
            "dicen",
            "dijo",
            "un"
        ],
        "hint": "Irregular j-stem preterite for 3rd person plural (ending -eron, not -ieron).",
        "syntaxBreakdown": "[Subject: Ellos] + [Pretérito irregular: dijeron] + [Direct Object: la verdad sobre el retraso del vuelo]"
    },
    {
        "spanish": "Yo puse los boletos de tren encima del escritorio",
        "english": "I put the train tickets on top of the desk",
        "distractors": [
            "pongo",
            "puso",
            "las"
        ],
        "hint": "Irregular preterite stem pus- for 1st person singular (-e).",
        "syntaxBreakdown": "[Subject: Yo] + [Pretérito irregular: puse] + [Direct Object: los boletos de tren] + [Location: encima del escritorio]"
    },
    {
        "spanish": "El recepcionista nos dio la llave de la habitación doble",
        "english": "The receptionist gave us the key to the double room",
        "distractors": [
            "da",
            "les",
            "un"
        ],
        "hint": "Irregular preterite of dar for 3rd person singular.",
        "syntaxBreakdown": "[Subject: El recepcionista] + [IOP Pronoun: nos] + [Pretérito irregular: dio] + [Direct Object: la llave de la habitación doble]"
    },
    {
        "spanish": "El botones llevó las maletas pesadas en el ascensor",
        "english": "The bellhop carried the heavy suitcases in the elevator",
        "distractors": [
            "lleva",
            "pesado",
            "los"
        ],
        "hint": "Preterite regular -ar verb ending for 3rd person singular (-ó).",
        "syntaxBreakdown": "[Subject: El botones] + [Preterite Verb: llevó] + [Direct Object: las maletas pesadas] + [Location: en el ascensor]"
    },
    {
        "spanish": "La agente de viajes nos recomendó un hotel cómodo cerca de la playa",
        "english": "The travel agent recommended a comfortable hotel near the beach to us",
        "distractors": ["les", "recomienda", "una"],
        "hint": "Indirect object pronoun 'nos' precedes the 3rd person singular preterite verb.",
        "syntaxBreakdown": "[Subject: La agente de viajes] + [IOP + Preterite: nos recomendó] + [Direct Object: un hotel cómodo] + [Location: cerca de la playa]"
    },
    {
        "spanish": "El pasajero perdió su pasaporte y se puso muy nervioso en la aduana",
        "english": "The passenger lost his passport and got very nervous at customs",
        "distractors": ["pusieron", "nerviosa", "los"],
        "hint": "Sudden emotional shift uses the reflexive irregular preterite of ponerse.",
        "syntaxBreakdown": "[Subject: El pasajero] + [Preterite 1: perdió su pasaporte] + [Conjunction: y] + [Reflexive Preterite 2: se puso muy nervioso] + [Location: en la aduana]"
    },
    {
        "spanish": "Después de estudiar medicina por seis años ella se hizo doctora",
        "english": "After studying medicine for six years she became a doctor",
        "distractors": ["puso", "volvió", "el"],
        "hint": "Becoming a profession through time and effort uses the reflexive preterite of hacerse without an article.",
        "syntaxBreakdown": "[Time Phrase: Después de estudiar medicina por seis años] + [Subject: ella] + [Reflexive Preterite: se hizo doctora]"
    },
    {
        "spanish": "El turista se dio cuenta de que dejó la cámara en el taxi",
        "english": "The tourist realized that he left the camera in the taxi",
        "distractors": ["realizó", "dejaron", "los"],
        "hint": "Mentally realizing something uses 'darse cuenta de' (never 'realizar').",
        "syntaxBreakdown": "[Subject: El turista] + [Idiom: se dio cuenta de que] + [Preterite: dejó la cámara en el taxi]"
    },
    {
        "spanish": "La directora realizó un proyecto importante para el museo nacional",
        "english": "The director carried out an important project for the national museum",
        "distractors": ["dio", "una", "por"],
        "hint": "'Realizar' means to fulfill or carry out a project, followed by 'para' for purpose.",
        "syntaxBreakdown": "[Subject: La directora] + [Preterite: realizó] + [Direct Object: un proyecto importante] + [Recipient: para el museo nacional]"
    },
    {
        "spanish": "Mis padres me compraron un boleto de ida y vuelta y me lo dieron",
        "english": "My parents bought me a round-trip ticket and gave it to me",
        "distractors": ["se", "los", "dieronme"],
        "hint": "Double object pronouns place the indirect pronoun before the direct pronoun ('me lo') before the irregular preterite.",
        "syntaxBreakdown": "[Subject: Mis padres] + [IOP + Preterite: me compraron un boleto de ida y vuelta] + [Conjunction: y] + [IOP + DOP + Preterite: me lo dieron]"
    },
    {
        "spanish": "El recepcionista le explicó las reglas al huésped y se las mostró",
        "english": "The receptionist explained the rules to the guest and showed them to him",
        "distractors": ["les", "los", "mostróse"],
        "hint": "When 'le' precedes 'las', the indirect pronoun changes to 'se' to avoid 'le las'.",
        "syntaxBreakdown": "[Subject: El recepcionista] + [IOP + Preterite: le explicó las reglas al huésped] + [Conjunction: y] + [Double Object + Preterite: se las mostró]"
    },
    {
        "spanish": "Nosotros estuvimos en la sala de espera por dos horas antes del vuelo",
        "english": "We were in the waiting room for two hours before the flight",
        "distractors": ["estuvieron", "para", "un"],
        "hint": "Irregular u-stem preterite of estar for 'nosotros' paired with 'por' for duration.",
        "syntaxBreakdown": "[Subject: Nosotros] + [Irregular Preterite: estuvimos] + [Location: en la sala de espera] + [Duration: por dos horas] + [Time: antes del vuelo]"
    },
    {
        "spanish": "Ellos tuvieron que facturar su equipaje antes de pasar por seguridad",
        "english": "They had to check their luggage before going through security",
        "distractors": ["tuvimos", "para", "sus"],
        "hint": "Irregular u-stem preterite of tener for 3rd person plural; 'por' expresses movement through a checkpoint.",
        "syntaxBreakdown": "[Subject: Ellos] + [Irregular Preterite Modal: tuvieron que facturar su equipaje] + [Time: antes de pasar por seguridad]"
    },
    {
        "spanish": "Yo traje mi tarjeta de embarque y mi identificación al aeropuerto",
        "english": "I brought my boarding pass and my identification to the airport",
        "distractors": ["trajo", "trajiste", "la"],
        "hint": "Irregular j-stem preterite of traer for 1st person singular.",
        "syntaxBreakdown": "[Subject: Yo] + [J-Stem Preterite: traje] + [Direct Object: mi tarjeta de embarque y mi identificación] + [Destination: al aeropuerto]"
    },
    {
        "spanish": "Los viajeros dijeron que el tren salió puntual de la estación central",
        "english": "The travelers said that the train left on time from the central station",
        "distractors": ["dijieron", "salieron", "las"],
        "hint": "J-stem preterite of decir drops the 'i' in 3rd person plural (-eron).",
        "syntaxBreakdown": "[Subject: Los viajeros] + [J-Stem Preterite: dijeron] + [Clause: que el tren salió puntual de la estación central]"
    },
    {
        "spanish": "Tú hiciste una reservación para una habitación doble con vista al mar",
        "english": "You made a reservation for a double room with an ocean view",
        "distractors": ["hizo", "hice", "un"],
        "hint": "Irregular i-stem preterite of hacer for 2nd person singular ('tú').",
        "syntaxBreakdown": "[Subject: Tú] + [I-Stem Preterite: hiciste] + [Direct Object: una reservación] + [Details: para una habitación doble con vista al mar]"
    },
    {
        "spanish": "El avión aterrizó suavemente y los pasajeros aplaudieron con alegría",
        "english": "The plane landed smoothly and the passengers applauded with joy",
        "distractors": ["aterrizaron", "aplaudió", "las"],
        "hint": "Regular 3rd person singular (-ó) and plural (-ieron) preterite endings.",
        "syntaxBreakdown": "[Subject 1: El avión] + [Preterite 1: aterrizó suavemente] + [Conjunction: y] + [Subject 2: los pasajeros] + [Preterite 2: aplaudieron con alegría]"
    },
    {
        "spanish": "Después del viaje largo el estudiante llegó a ser guía turístico",
        "english": "After the long trip the student eventually became a tour guide",
        "distractors": ["puso", "hizo", "una"],
        "hint": "Gradual culmination of a long-term ambition uses 'llegar a ser'.",
        "syntaxBreakdown": "[Time: Después del viaje largo] + [Subject: el estudiante] + [Preterite Phrase: llegó a ser guía turístico]"
    },
    {
        "spanish": "El taxi nos llevó directamente desde el aeropuerto hasta el hostal",
        "english": "The taxi took us directly from the airport to the hostel",
        "distractors": ["les", "llevaron", "la"],
        "hint": "Indirect/direct object pronoun 'nos' precedes the 3rd person singular preterite.",
        "syntaxBreakdown": "[Subject: El taxi] + [Pronoun + Preterite: nos llevó directamente] + [Origin: desde el aeropuerto] + [Destination: hasta el hostal]"
    }
  ],
  5: [
  {
    "spanish": "Mi hermano mira los dibujos animados en el televisor",
    "english": "My brother watches cartoons on the television set",
    "distractors": [
      "miran",
      "la",
      "animado"
    ],
    "hint": "Subject and verb agreement for third person singular with direct object noun phrase.",
    "syntaxBreakdown": "[Subject: Mi hermano] + [Verb: mira] + [Direct Object: los dibujos animados] + [Location: en el televisor]"
  },
  {
    "spanish": "Nosotros descargamos aplicaciones nuevas en el portátil",
    "english": "We download new applications on the laptop",
    "distractors": [
      "descarga",
      "nuevo",
      "la"
    ],
    "hint": "First person plural nosotros verb ending in present tense and feminine plural adjective agreement.",
    "syntaxBreakdown": "[Subject: Nosotros] + [Verb: descargamos] + [Direct Object (fem. pl.): aplicaciones nuevas] + [Location: en el portátil]"
  },
  {
    "spanish": "Ella prefiere ver una película romántica en el cine",
    "english": "She prefers to watch a romantic movie at the movie theater",
    "distractors": [
      "prefiero",
      "un",
      "romántico"
    ],
    "hint": "Stem-changing modal verb followed directly by an infinitive verb.",
    "syntaxBreakdown": "[Subject: Ella] + [Stem-Changing Verb: prefiere] + [Infinitive: ver] + [Direct Object: una película romántica] + [Location: en el cine]"
  },
  {
    "spanish": "Los estudiantes buscan información en los sitios web",
    "english": "The students search for information on websites",
    "distractors": [
      "busca",
      "el",
      "sitio"
    ],
    "hint": "Third person plural verb ending with plural prepositional phrase.",
    "syntaxBreakdown": "[Subject: Los estudiantes] + [Verb: buscan] + [Direct Object: información] + [Prepositional Phrase: en los sitios web]"
  },
  {
    "spanish": "Mi papá escucha el noticiero en la radio por la mañana",
    "english": "My dad listens to the news on the radio in the morning",
    "distractors": [
      "escucho",
      "un",
      "los"
    ],
    "hint": "Third person singular verb with feminine radio signal and time expression.",
    "syntaxBreakdown": "[Subject: Mi papá] + [Verb: escucha] + [Direct Object: el noticiero] + [Location: en la radio] + [Time: por la mañana]"
  },
  {
    "spanish": "Yo leo novelas interesantes en mi libro electrónico",
    "english": "I read interesting novels on my e-book reader",
    "distractors": [
      "lee",
      "interesante",
      "el"
    ],
    "hint": "First person yo form with plural adjective modifying novelas.",
    "syntaxBreakdown": "[Subject: Yo] + [Verb: leo] + [Direct Object: novelas interesantes] + [Location: en mi libro electrónico]"
  },
  {
    "spanish": "Nosotros disfrutamos de videos divertidos en la tableta",
    "english": "We enjoy fun videos on the tablet",
    "distractors": [
      "disfruto",
      "divertido",
      "el"
    ],
    "hint": "Verb disfrutar followed by preposition de and masculine plural adjective agreement.",
    "syntaxBreakdown": "[Subject: Nosotros] + [Verb Phrase: disfrutamos de] + [Direct Object: videos divertidos] + [Location: en la tableta]"
  },
  {
    "spanish": "Ella chatea con sus amigas por las redes sociales",
    "english": "She chats with her friends through social networks",
    "distractors": [
      "chateo",
      "su",
      "los"
    ],
    "hint": "Third person singular verb with plural possessive and medium preposition.",
    "syntaxBreakdown": "[Subject: Ella] + [Verb: chatea] + [Prepositional Phrase: con sus amigas] + [Means (por): por las redes sociales]"
  },
  {
    "spanish": "Cuando era niña yo siempre veía los dibujos animados",
    "english": "When I was a little girl I always used to watch cartoons",
    "distractors": [
      "fui",
      "vi",
      "el"
    ],
    "hint": "Imperfect tense of ser and ver for ongoing background descriptions and childhood routines.",
    "syntaxBreakdown": "[Time Clause: Cuando era niña] + [Subject: yo] + [Frequency: siempre] + [Imperfect Verb: veía] + [Direct Object: los dibujos animados]"
  },
  {
    "spanish": "En aquellos tiempos la gente alquilaba películas en la tienda",
    "english": "In those days people used to rent movies at the store",
    "distractors": [
      "alquiló",
      "el",
      "tiendas"
    ],
    "hint": "Time expression indicating past era paired with imperfect verb for collective singular noun.",
    "syntaxBreakdown": "[Time Phrase: En aquellos tiempos] + [Subject: la gente] + [Imperfect Verb (-aba): alquilaba] + [Direct Object: películas] + [Location: en la tienda]"
  },
  {
    "spanish": "Mi abuelo no usaba ni computadora ni teléfono móvil",
    "english": "My grandfather used neither a computer nor a cell phone",
    "distractors": [
      "usó",
      "o",
      "un"
    ],
    "hint": "Correlative negative conjunction paired with pre-verbal negative adverb and imperfect verb.",
    "syntaxBreakdown": "[Subject: Mi abuelo] + [Negative + Imperfect: no usaba] + [Correlative Negatives: ni computadora ni teléfono móvil]"
  },
  {
    "spanish": "Mi familia siempre pasaba las vacaciones de verano en la playa",
    "english": "My family always spent summer vacation at the beach",
    "distractors": [
      "pasó",
      "el",
      "veranos"
    ],
    "hint": "Imperfect past tense for recurring annual family vacations.",
    "syntaxBreakdown": "[Subject: Mi familia] + [Frequency: siempre] + [Imperfect Verb: pasaba] + [Direct Object: las vacaciones de verano] + [Location: en la playa]"
  },
  {
    "spanish": "Yo chateaba por internet mientras mi hermano montaba en bicicleta",
    "english": "I was chatting online while my brother was riding a bicycle",
    "distractors": [
      "chateé",
      "montó",
      "un"
    ],
    "hint": "Two simultaneous ongoing past actions connected by the conjunction mientras.",
    "syntaxBreakdown": "[Clause 1: Yo chateaba por internet] + [Conjunction: mientras] + [Clause 2: mi hermano montaba en bicicleta]"
  },
  {
    "spanish": "Cuando éramos pequeños nosotros jugábamos videojuegos en el Atari",
    "english": "When we were little we used to play video games on the Atari",
    "distractors": [
      "fuimos",
      "jugamos",
      "los"
    ],
    "hint": "Written accent mark on the nosotros imperfect forms for both ser and jugar.",
    "syntaxBreakdown": "[Time Clause: Cuando éramos pequeños] + [Subject: nosotros] + [Imperfect Verb: jugábamos] + [Direct Object: videojuegos] + [Location: en el Atari]"
  },
  {
    "spanish": "Antes del internet los estudiantes tenían que ir a la biblioteca",
    "english": "Before the internet students had to go to the library",
    "distractors": [
      "tuvieron",
      "el",
      "bibliotecas"
    ],
    "hint": "Imperfect form of tener que expressing past routine obligation.",
    "syntaxBreakdown": "[Time Phrase: Antes del internet] + [Subject: los estudiantes] + [Imperfect Obligation: tenían que ir] + [Destination: a la biblioteca]"
  },
  {
    "spanish": "En aquellos años no había teléfonos móviles con pantalla táctil",
    "english": "In those years there were no mobile phones with touch screens",
    "distractors": [
      "hubo",
      "el",
      "pantallas"
    ],
    "hint": "Impersonal imperfect haber describes ongoing past existence and takes singular form.",
    "syntaxBreakdown": "[Time Phrase: En aquellos años] + [Imperfect Haber: no había] + [Noun Phrase: teléfonos móviles] + [Prepositional Modifier: con pantalla táctil]"
  },
  {
    "spanish": "Nadie compra libros impresos en la tienda hoy en día",
    "english": "Nobody buys printed books in the store nowadays",
    "distractors": [
      "alguien",
      "compran",
      "el"
    ],
    "hint": "Negative subject preceding the verb takes singular third person agreement without no.",
    "syntaxBreakdown": "[Negative Subject: Nadie] + [Verb (sing.): compra] + [Direct Object: libros impresos] + [Location: en la tienda] + [Time: hoy en día]"
  },
  {
    "spanish": "Yo no tengo ningún libro electrónico en mi tableta",
    "english": "I do not have any e-book on my tablet",
    "distractors": [
      "ninguno",
      "tienen",
      "una"
    ],
    "hint": "Apocopation of negative adjective before a masculine singular noun.",
    "syntaxBreakdown": "[Subject: Yo] + [Negative Verb: no tengo] + [Apocopated Adjective: ningún libro electrónico] + [Location: en mi tableta]"
  },
  {
    "spanish": "Mi hermano no quiere ver nada en la televisión",
    "english": "My brother does not want to watch anything on television",
    "distractors": [
      "algo",
      "quieren",
      "un"
    ],
    "hint": "Double negative construction with negative pronoun placed after the infinitive verb.",
    "syntaxBreakdown": "[Subject: Mi hermano] + [Negative Modal: no quiere] + [Infinitive: ver] + [Negative Pronoun: nada] + [Location: en la televisión]"
  },
  {
    "spanish": "Nosotros no tenemos ni computadora portátil ni tableta",
    "english": "We have neither a laptop nor a tablet",
    "distractors": [
      "o",
      "tenéis",
      "un"
    ],
    "hint": "Correlative negative conjunction joins two coordinated noun objects.",
    "syntaxBreakdown": "[Subject: Nosotros] + [Negative Verb: no tenemos] + [Correlative Conjunctions: ni computadora portátil ni tableta]"
  },
  {
    "spanish": "No conozco a nadie en esta clase de tecnología",
    "english": "I do not know anyone in this technology class",
    "distractors": [
      "alguien",
      "conoce",
      "este"
    ],
    "hint": "Personal a precedes the negative personal pronoun when functioning as a direct object.",
    "syntaxBreakdown": "[Negative Verb: No conozco] + [Personal a + Direct Object: a nadie] + [Location: en esta clase de tecnología]"
  },
  {
    "spanish": "Ella no escucha la radio y yo no la escucho tampoco",
    "english": "She does not listen to the radio and I do not listen to it either",
    "distractors": [
      "también",
      "lo",
      "escuchas"
    ],
    "hint": "Negative adverb agrees with a preceding negative clause and uses direct object pronoun.",
    "syntaxBreakdown": "[Clause 1: Ella no escucha la radio] + [Connector: y] + [Clause 2: yo no la escucho tampoco]"
  },
  {
    "spanish": "Alguien llamó por teléfono pero nadie contestó la llamada",
    "english": "Someone called by phone but nobody answered the call",
    "distractors": [
      "ninguno",
      "llamaron",
      "el"
    ],
    "hint": "Contrast between affirmative personal pronoun and negative personal pronoun in preterite.",
    "syntaxBreakdown": "[Clause 1: Alguien llamó por teléfono] + [Connector: pero] + [Clause 2: nadie contestó la llamada]"
  },
  {
    "spanish": "El abuelo nunca usa las aplicaciones de mensajería instantánea",
    "english": "Grandfather never uses instant messaging applications",
    "distractors": [
      "siempre",
      "usó",
      "los"
    ],
    "hint": "Negative time adverb precedes the verb as a pre-verbal modifier.",
    "syntaxBreakdown": "[Subject: El abuelo] + [Negative Adverb: nunca] + [Verb: usa] + [Direct Object: las aplicaciones de mensajería instantánea]"
  },
  {
    "spanish": "Un enfermero es tan importante como un médico",
    "english": "A nurse is as important as a doctor",
    "distractors": [
      "tanto",
      "más",
      "el"
    ],
    "hint": "Comparison of equality with an adjective uses invariant comparative before como.",
    "syntaxBreakdown": "[Subject: Un enfermero] + [Copula: es] + [Comparative Equality: tan importante como] + [Reference: un médico]"
  },
  {
    "spanish": "El músico tiene tantos instrumentos como el cantante",
    "english": "The musician has as many instruments as the singer",
    "distractors": [
      "tan",
      "tanta",
      "que"
    ],
    "hint": "Comparative adjective matches masculine plural noun in gender and number before como.",
    "syntaxBreakdown": "[Subject: El músico] + [Verb: tiene] + [Comparative Noun: tantos instrumentos como] + [Reference: el cantante]"
  },
  {
    "spanish": "La trabajadora social tiene tanta paciencia como el psicólogo",
    "english": "The social worker has as much patience as the psychologist",
    "distractors": [
      "tanto",
      "tan",
      "que"
    ],
    "hint": "Comparative adjective matches feminine singular noun in gender and number.",
    "syntaxBreakdown": "[Subject: La trabajadora social] + [Verb: tiene] + [Comparative Noun: tanta paciencia como] + [Reference: el psicólogo]"
  },
  {
    "spanish": "Yo corro tanto como un deportista profesional",
    "english": "I run as much as a professional athlete",
    "distractors": [
      "tan",
      "más",
      "el"
    ],
    "hint": "Comparative equality directly following a verb uses fixed comparative phrase.",
    "syntaxBreakdown": "[Subject: Yo] + [Verb: corro] + [Verb Comparative: tanto como] + [Reference: un deportista profesional]"
  },
  {
    "spanish": "Rita Moreno tiene más premios que otras actrices",
    "english": "Rita Moreno has more awards than other actresses",
    "distractors": [
      "como",
      "menos",
      "el"
    ],
    "hint": "Comparative of inequality with a noun uses comparative word paired with que.",
    "syntaxBreakdown": "[Subject: Rita Moreno] + [Verb: tiene] + [Comparative Inequality: más premios que] + [Reference: otras actrices]"
  },
  {
    "spanish": "La enfermera estudia menos años que la médica especialista",
    "english": "The nurse studies fewer years than the specialist physician",
    "distractors": [
      "como",
      "poco",
      "el"
    ],
    "hint": "Comparative of inequality expressing fewer units uses comparative word paired with que.",
    "syntaxBreakdown": "[Subject: La enfermera] + [Verb: estudia] + [Comparative Inequality: menos años que] + [Reference: la médica especialista]"
  },
  {
    "spanish": "Ese portátil moderno cuesta más de quinientos dólares",
    "english": "That modern laptop costs more than five hundred dollars",
    "distractors": [
      "que",
      "como",
      "el"
    ],
    "hint": "Comparative of inequality modifying a numerical quantity requires preposition de instead of que.",
    "syntaxBreakdown": "[Subject: Ese portátil moderno] + [Verb: cuesta] + [Comparative with Number: más de quinientos dólares]"
  },
  {
    "spanish": "Esta nueva aplicación funciona mucho mejor que la versión anterior",
    "english": "This new application works much better than the previous version",
    "distractors": [
      "bien",
      "como",
      "el"
    ],
    "hint": "Irregular comparative form of bien is used with adverbial modifier and que.",
    "syntaxBreakdown": "[Subject: Esta nueva aplicación] + [Verb: funciona] + [Irregular Comparative: mucho mejor que] + [Reference: la versión anterior]"
  },
  {
    "spanish": "El usuario crea una contraseña segura para desbloquear su cuenta",
    "english": "The user creates a secure password to unlock their account",
    "distractors": ["bloquear", "seguro", "la"],
    "hint": "Third person singular verb with feminine direct object and purpose clause.",
    "syntaxBreakdown": "[Subject: El usuario] + [Verb: crea] + [Direct Object: una contraseña segura] + [Purpose: para desbloquear su cuenta]"
  },
  {
    "spanish": "Los jóvenes graban videos divertidos y los suben a internet",
    "english": "The youth record fun videos and upload them to the internet",
    "distractors": ["graba", "las", "un"],
    "hint": "Coordinated third person plural clauses with direct object pronoun replacement.",
    "syntaxBreakdown": "[Subject: Los jóvenes] + [Verb 1: graban] + [Direct Object: videos divertidos] + [Conjunction: y] + [Direct Object Pronoun: los] + [Verb 2: suben] + [Destination: a internet]"
  },
  {
    "spanish": "Mi prima ve el documental completo en su pantalla táctil",
    "english": "My cousin watches the full documentary on her touch screen",
    "distractors": ["ven", "un", "los"],
    "hint": "Singular subject pronoun agreement with masculine documentary object and location phrase.",
    "syntaxBreakdown": "[Subject: Mi prima] + [Verb: ve] + [Direct Object: el documental completo] + [Location: en su pantalla táctil]"
  },
  {
    "spanish": "Nosotros apagamos el televisor antes de ir a dormir",
    "english": "We turn off the television set before going to sleep",
    "distractors": ["apaga", "la", "un"],
    "hint": "First person plural present verb with direct object device and temporal prepositional infinitive.",
    "syntaxBreakdown": "[Subject: Nosotros] + [Verb: apagamos] + [Direct Object: el televisor] + [Time: antes de ir a dormir]"
  },
  {
    "spanish": "Cuando hacía frío en invierno nosotros nos quedábamos en casa",
    "english": "When it was cold in winter we used to stay at home",
    "distractors": ["hizo", "quedamos", "el"],
    "hint": "Imperfect weather expression with hacer paired with reflexive imperfect habitual verb.",
    "syntaxBreakdown": "[Time Clause: Cuando hacía frío en invierno] + [Subject: nosotros] + [Reflexive Verb: nos quedábamos] + [Location: en casa]"
  },
  {
    "spanish": "De niña mi hermana pequeña siempre tenía miedo de la oscuridad",
    "english": "As a little girl my little sister was always afraid of the dark",
    "distractors": ["tuvo", "tienen", "el"],
    "hint": "Idiomatic expression of physical or emotional sensation in the past with tener.",
    "syntaxBreakdown": "[Time Phrase: De niña] + [Subject: mi hermana pequeña] + [Adverb: siempre] + [Imperfect Verb: tenía] + [Object: miedo de la oscuridad]"
  },
  {
    "spanish": "El tren salía a las tres mientras los pasajeros esperaban",
    "english": "The train was departing at three while the passengers were waiting",
    "distractors": ["salió", "esperó", "un"],
    "hint": "Two simultaneous ongoing background actions in the past joined by the conjunction mientras.",
    "syntaxBreakdown": "[Subject 1: El tren] + [Imperfect Verb 1: salía] + [Time: a las tres] + [Conjunction: mientras] + [Subject 2: los pasajeros] + [Imperfect Verb 2: esperaban]"
  },
  {
    "spanish": "Mi abuela era muy generosa y siempre nos contaba historias",
    "english": "My grandmother was very generous and always used to tell us stories",
    "distractors": ["fue", "contó", "los"],
    "hint": "Descriptive character trait with imperfect ser paired with indirect object pronoun and habitual past telling.",
    "syntaxBreakdown": "[Subject: Mi abuela] + [Imperfect Copula: era] + [Predicate Adjective: muy generosa] + [Conjunction: y] + [Adverb: siempre] + [Indirect Pronoun: nos] + [Imperfect Verb: contaba] + [Direct Object: historias]"
  },
  {
    "spanish": "Nosotros no encontramos ninguna información útil en ese sitio web",
    "english": "We did not find any useful information on that website",
    "distractors": ["ningún", "alguna", "el"],
    "hint": "Negative adjective agrees with feminine singular noun información following a negated verb.",
    "syntaxBreakdown": "[Subject: Nosotros] + [Negation: no] + [Verb: encontramos] + [Direct Object (fem.): ninguna información útil] + [Location: en ese sitio web]"
  },
  {
    "spanish": "Nadie contestó el teléfono durante toda la tarde",
    "english": "Nobody answered the phone during the whole afternoon",
    "distractors": ["alguien", "contestaron", "un"],
    "hint": "Negative personal pronoun functions as pre-verbal subject and takes singular agreement without no.",
    "syntaxBreakdown": "[Subject: Nadie] + [Preterite Verb: contestó] + [Direct Object: el teléfono] + [Time: durante toda la tarde]"
  },
  {
    "spanish": "Mi hermano no quiere comer nada ni beber nada",
    "english": "My brother does not want to eat anything nor drink anything",
    "distractors": ["algo", "o", "un"],
    "hint": "Double negative construction coordinating two negated infinitives with the conjunction ni.",
    "syntaxBreakdown": "[Subject: Mi hermano] + [Negation: no] + [Verb: quiere] + [Infinitive 1: comer nada] + [Conjunction: ni] + [Infinitive 2: beber nada]"
  },
  {
    "spanish": "Viste algún mensaje nuevo en tu correo electrónico",
    "english": "You saw some new message in your email",
    "distractors": ["alguno", "ningún", "una"],
    "hint": "Affirmative statement before a masculine singular noun uses shortened apocopated adjective with written accent.",
    "syntaxBreakdown": "[Verb: Viste] + [Direct Object (masc. sing.): algún mensaje nuevo] + [Location: en tu correo electrónico]"
  },
  {
    "spanish": "El cocinero prepara tanta comida como la pastelera del restaurante",
    "english": "The cook prepares as much food as the restaurant pastry chef",
    "distractors": ["tanto", "tan", "que"],
    "hint": "Comparative adjective matches feminine singular noun comida in gender and number before como.",
    "syntaxBreakdown": "[Subject: El cocinero] + [Verb: prepara] + [Comparative Noun (fem. sing.): tanta comida como] + [Reference: la pastelera del restaurante]"
  },
  {
    "spanish": "Los bomberos son tan valientes como los policías de la ciudad",
    "english": "The firefighters are as brave as the city police officers",
    "distractors": ["tantos", "más", "el"],
    "hint": "Comparison of equality modifying a plural adjective uses invariant comparative word before como.",
    "syntaxBreakdown": "[Subject: Los bomberos] + [Copula: son] + [Comparative Adjective: tan valientes como] + [Reference: los policías de la ciudad]"
  },
  {
    "spanish": "Mi abuelo es mayor que mi padre por veinticinco años",
    "english": "My grandfather is older than my father by twenty-five years",
    "distractors": ["viejo", "como", "el"],
    "hint": "Irregular comparative adjective of age followed by comparative conjunction que and prepositional difference.",
    "syntaxBreakdown": "[Subject: Mi abuelo] + [Copula: es] + [Irregular Comparative: mayor que] + [Reference: mi padre] + [Difference: por veinticinco años]"
  },
  {
    "spanish": "El veterinario atiende a más de veinte animales cada día",
    "english": "The veterinarian cares for more than twenty animals every day",
    "distractors": ["que", "como", "un"],
    "hint": "Comparative expression of inequality directly modifying a numerical quantity requires preposition de.",
    "syntaxBreakdown": "[Subject: El veterinario] + [Verb: atiende] + [Comparative Quantity: a más de veinte animales] + [Frequency: cada día]"
  }
],
  6: [
  {
    "spanish": "Mis padres celebraron su aniversario de plata con muchos invitados",
    "english": "My parents celebrated their silver anniversary with many guests",
    "distractors": ["celebraban", "el", "invitado"],
    "hint": "Completed past event with plural subject and prepositional phrase.",
    "syntaxBreakdown": "[Subject: Mis padres] + [Preterite Verb: celebraron] + [Direct Object: su aniversario de plata] + [Prepositional Phrase: con muchos invitados]"
  },
  {
    "spanish": "Yo hice un brindis con champán para los novios",
    "english": "I made a toast with champagne for the bride and groom",
    "distractors": ["hacía", "una", "la"],
    "hint": "Irregular preterite first-person singular verb for a single celebration moment.",
    "syntaxBreakdown": "[Subject: Yo] + [Irregular Preterite: hice] + [Direct Object: un brindis] + [Material: con champán] + [Beneficiary: para los novios]"
  },
  {
    "spanish": "Nosotros decoramos el salón de fiestas con velas y globos",
    "english": "We decorated the banquet hall with candles and balloons",
    "distractors": ["decoraron", "la", "vela"],
    "hint": "First-person plural verb followed by venue and plural decorations.",
    "syntaxBreakdown": "[Subject: Nosotros] + [Verb: decoramos] + [Direct Object: el salón de fiestas] + [Instruments: con velas y globos]"
  },
  {
    "spanish": "Los niños rompieron la piñata y recogieron los dulces",
    "english": "The children broke the piñata and picked up the candies",
    "distractors": ["rompían", "el", "dulce"],
    "hint": "Two sequential completed actions in the preterite tense.",
    "syntaxBreakdown": "[Subject: Los niños] + [Preterite 1: rompieron la piñata] + [Conjunction: y] + [Preterite 2: recogieron los dulces]"
  },
  {
    "spanish": "La quinceañera escogió un vestido blanco para su fiesta",
    "english": "The quinceañera chose a white dress for her party",
    "distractors": ["escogía", "una", "blanca"],
    "hint": "Third-person singular preterite with masculine singular noun and adjective.",
    "syntaxBreakdown": "[Subject: La quinceañera] + [Preterite Verb: escogió] + [Direct Object: un vestido blanco] + [Purpose: para su fiesta]"
  },
  {
    "spanish": "Todos los invitados trajeron regalos bonitos para la boda",
    "english": "All the guests brought nice gifts for the wedding",
    "distractors": ["traían", "bonito", "el"],
    "hint": "Irregular j-stem preterite in third-person plural.",
    "syntaxBreakdown": "[Subject: Todos los invitados] + [Irregular Preterite: trajeron] + [Direct Object: regalos bonitos] + [Purpose: para la boda]"
  },
  {
    "spanish": "La casa de mi niñez era azul con una puerta verde",
    "english": "My childhood house was blue with a green door",
    "distractors": ["fue", "un", "verdes"],
    "hint": "Descriptive imperfect verb for a past physical characteristic.",
    "syntaxBreakdown": "[Subject: La casa de mi niñez] + [Imperfect Description: era] + [Adjective: azul] + [Detail: con una puerta verde]"
  },
  {
    "spanish": "Cuando éramos jóvenes siempre nos divertíamos en las fiestas",
    "english": "When we were young we always used to have fun at parties",
    "distractors": ["fuimos", "divertimos", "la"],
    "hint": "Habitual past actions paired with reflexive imperfect verb.",
    "syntaxBreakdown": "[Time Clause: Cuando éramos jóvenes] + [Frequency: siempre] + [Reflexive Imperfect: nos divertíamos] + [Location: en las fiestas]"
  },
  {
    "spanish": "Nuestra prima bailaba con mi hermano cuando su novio llegó",
    "english": "Our cousin was dancing with my brother when her boyfriend arrived",
    "distractors": ["bailó", "llegaba", "el"],
    "hint": "Ongoing background action in imperfect interrupted by a preterite arrival.",
    "syntaxBreakdown": "[Ongoing Imperfect: Nuestra prima bailaba con mi hermano] + [Trigger: cuando] + [Interrupting Preterite: su novio llegó]"
  },
  {
    "spanish": "La banda tocaba música tradicional y mis tíos se sentían nostálgicos",
    "english": "The band was playing traditional music and my aunt and uncle were feeling nostalgic",
    "distractors": ["tocó", "sintieron", "las"],
    "hint": "Two simultaneous ongoing states in the imperfect joined by a conjunction.",
    "syntaxBreakdown": "[Imperfect 1: La banda tocaba música tradicional] + [Conjunction: y] + [Imperfect 2: mis tíos se sentían nostálgicos]"
  },
  {
    "spanish": "Mis hermanos tomaban refrescos mientras los adultos bebían champán",
    "english": "My siblings were drinking sodas while the adults were drinking champagne",
    "distractors": ["tomaron", "bebieron", "las"],
    "hint": "Parallel ongoing actions connected by the simultaneous conjunction.",
    "syntaxBreakdown": "[Imperfect 1: Mis hermanos tomaban refrescos] + [Simultaneous Cue: mientras] + [Imperfect 2: los adultos bebían champán]"
  },
  {
    "spanish": "Primero llegamos a la fiesta y luego cortamos el pastel",
    "english": "First we arrived at the party and then we cut the cake",
    "distractors": ["llegábamos", "cortábamos", "las"],
    "hint": "Chronological sequence of completed actions using time-order adverbs.",
    "syntaxBreakdown": "[Sequence 1: Primero llegamos a la fiesta] + [Conjunction: y] + [Sequence 2: luego cortamos el pastel]"
  },
  {
    "spanish": "Esa mañana hacía buen tiempo pero de repente empezó a llover",
    "english": "That morning the weather was nice but suddenly it started to rain",
    "distractors": ["hizo", "empezaba", "este"],
    "hint": "Background weather in imperfect contrasted with sudden onset in preterite.",
    "syntaxBreakdown": "[Background Weather: Esa mañana hacía buen tiempo] + [Contrast: pero] + [Sudden Preterite: de repente empezó a llover]"
  },
  {
    "spanish": "Cuando mis padres se casaron ellos tenían veintiséis años",
    "english": "When my parents got married they were twenty-six years old",
    "distractors": ["casaban", "tuvieron", "el"],
    "hint": "Completed milestone verb paired with imperfect verb for past age.",
    "syntaxBreakdown": "[Preterite Event: Cuando mis padres se casaron] + [Background Age (Imperfect): ellos tenían veintiséis años]"
  },
  {
    "spanish": "Eran las diez de la mañana cuando comenzó la graduación",
    "english": "It was ten in the morning when the graduation began",
    "distractors": ["Fueron", "comenzaba", "el"],
    "hint": "Imperfect time expression paired with preterite starting event.",
    "syntaxBreakdown": "[Past Time (Imperfect): Eran las diez de la mañana] + [Trigger: cuando] + [Preterite Event: comenzó la graduación]"
  },
  {
    "spanish": "Mi tío la salvó y la levantó antes de tocar el piso",
    "english": "My uncle caught her and lifted her up before touching the floor",
    "distractors": ["salvaba", "levantaba", "las"],
    "hint": "Sequential completed preterite actions with direct object pronoun before each verb.",
    "syntaxBreakdown": "[Subject: Mi tío] + [Preterite 1: la salvó] + [Conjunction: y] + [Preterite 2: la levantó] + [Time: antes de tocar el piso]"
  },
  {
    "spanish": "El año pasado nosotros celebramos la graduación de mi hermana",
    "english": "Last year we celebrated my sister's graduation",
    "distractors": ["celebrábamos", "los", "su"],
    "hint": "Specific completed past time marker with first-person plural preterite.",
    "syntaxBreakdown": "[Time Marker: El año pasado] + [Subject: nosotros] + [Preterite: celebramos] + [Direct Object: la graduación de mi hermana]"
  },
  {
    "spanish": "De pronto los melones se cayeron al suelo en la tienda",
    "english": "All of a sudden the melons fell to the floor in the store",
    "distractors": ["caían", "el", "las"],
    "hint": "Sudden interrupting event using reflexive preterite with spelling change.",
    "syntaxBreakdown": "[Sudden Cue: De pronto] + [Subject: los melones] + [Reflexive Preterite: se cayeron] + [Location: al suelo en la tienda]"
  },
  {
    "spanish": "El novio se estaba poniendo celoso hasta que yo le expliqué",
    "english": "The groom was getting jealous until I explained to him",
    "distractors": ["estuvo", "explicaba", "la"],
    "hint": "Imperfect progressive state interrupted by a completed first-person explanation.",
    "syntaxBreakdown": "[Ongoing State: El novio se estaba poniendo celoso] + [Limit: hasta que] + [Preterite: yo le expliqué]"
  },
  {
    "spanish": "Todos mirábamos los fuegos artificiales en la plaza esa noche",
    "english": "Everyone was watching the fireworks in the plaza that night",
    "distractors": ["miramos", "el", "las"],
    "hint": "Ongoing background scene in first-person plural imperfect.",
    "syntaxBreakdown": "[Subject: Todos] + [Imperfect: mirábamos] + [Direct Object: los fuegos artificiales] + [Location: en la plaza] + [Time: esa noche]"
  },
  {
    "spanish": "Los novios se besaron después del brindis en el festejo",
    "english": "The bride and groom kissed after the toast at the celebration",
    "distractors": ["besaban", "la", "las"],
    "hint": "Reciprocal preterite action following a prepositional time phrase.",
    "syntaxBreakdown": "[Subject: Los novios] + [Reciprocal Preterite: se besaron] + [Time: después del brindis] + [Location: en el festejo]"
  },
  {
    "spanish": "Cuando llegué a la casa inmediatamente me fijé en las velas",
    "english": "When I arrived at the house I immediately noticed the candles",
    "distractors": ["llegaba", "fijaba", "los"],
    "hint": "Two consecutive first-person preterite actions with -gar spelling change.",
    "syntaxBreakdown": "[Preterite 1: Cuando llegué a la casa] + [Adverb: inmediatamente] + [Preterite 2: me fijé en las velas]"
  },
  {
    "spanish": "Mis padres me hicieron una fiesta sorpresa cuando cumplí quince años",
    "english": "My parents threw me a surprise party when I turned fifteen",
    "distractors": ["hacían", "cumplía", "un"],
    "hint": "Indirect object pronoun with irregular preterite and completed birthday milestone.",
    "syntaxBreakdown": "[Subject: Mis padres] + [IOP + Preterite: me hicieron] + [Direct Object: una fiesta sorpresa] + [Time: cuando cumplí quince años]"
  },
  {
    "spanish": "Mientras Rebeca se vestía de blanco los invitados llegaban",
    "english": "While Rebeca was getting dressed in white the guests were arriving",
    "distractors": ["vistió", "llegaron", "el"],
    "hint": "Simultaneous ongoing actions in the imperfect tense.",
    "syntaxBreakdown": "[Imperfect 1: Mientras Rebeca se vestía de blanco] + [Imperfect 2: los invitados llegaban]"
  },
  {
    "spanish": "Los invitados comían bocadillos deliciosos mientras escuchaban música alegre",
    "english": "The guests were eating delicious appetizers while listening to cheerful music",
    "distractors": ["comieron", "escucharon", "unos"],
    "hint": "Two simultaneous ongoing background actions joined by 'mientras' take the imperfect.",
    "syntaxBreakdown": "[Subject: Los invitados] + [Imperfect 1: comían bocadillos deliciosos] + [Conjunction: mientras] + [Imperfect 2: escuchaban música alegre]"
  },
  {
    "spanish": "Yo envié cada invitación elegante antes de la fiesta sorpresa",
    "english": "I sent every elegant invitation before the surprise party",
    "distractors": ["enviaba", "elegantes", "el"],
    "hint": "Completed past action in 1st person singular preterite with a feminine singular noun.",
    "syntaxBreakdown": "[Subject: Yo] + [Preterite: envié] + [Direct Object: cada invitación elegante] + [Time: antes de la fiesta sorpresa]"
  },
  {
    "spanish": "Toda la familia celebró el bautizo en la iglesia del pueblo",
    "english": "The whole family celebrated the baptism at the town church",
    "distractors": ["celebraba", "celebraron", "un"],
    "hint": "Collective singular subject 'toda la familia' takes 3rd person singular preterite for a completed event.",
    "syntaxBreakdown": "[Subject: Toda la familia] + [Preterite: celebró] + [Direct Object: el bautizo] + [Location: en la iglesia del pueblo]"
  },
  {
    "spanish": "Nos divertimos muchísimo bailando salsa durante el aniversario de oro",
    "english": "We had a great time dancing salsa during the golden anniversary",
    "distractors": ["divertíamos", "se", "un"],
    "hint": "Reflexive -ir verb in 1st person plural preterite shares the same form as present; context specifies the completed event.",
    "syntaxBreakdown": "[Reflexive Preterite: Nos divertimos muchísimo] + [Gerund Phrase: bailando salsa] + [Time: durante el aniversario de oro]"
  },
  {
    "spanish": "De repente el pastel se cayó al suelo y todos gritaron",
    "english": "Suddenly the cake fell to the floor and everyone shouted",
    "distractors": ["caía", "gritaban", "un"],
    "hint": "Sudden trigger 'de repente' pairs with preterite events; caerse uses an intervocalic 'y' in 3rd person.",
    "syntaxBreakdown": "[Trigger: De repente] + [Subject: el pastel] + [Reflexive Preterite: se cayó al suelo] + [Conjunction: y] + [Preterite: todos gritaron]"
  },
  {
    "spanish": "La quinceañera giró lentamente mientras sus amigos aplaudían con entusiasmo",
    "english": "The quinceañera twirled slowly while her friends were applauding enthusiastically",
    "distractors": ["giraba", "aplaudieron", "su"],
    "hint": "Completed single spin in the preterite contrasted with ongoing applause in the imperfect.",
    "syntaxBreakdown": "[Subject: La quinceañera] + [Preterite: giró lentamente] + [Conjunction: mientras] + [Imperfect: sus amigos aplaudían con entusiasmo]"
  },
  {
    "spanish": "El teléfono sonó de pronto cuando estábamos cortando el pastel",
    "english": "The phone rang all of a sudden when we were cutting the cake",
    "distractors": ["sonaba", "estuvimos", "una"],
    "hint": "Interrupting event uses the preterite; ongoing background progress uses the imperfect.",
    "syntaxBreakdown": "[Subject: El teléfono] + [Interrupting Preterite: sonó de pronto] + [Background: cuando estábamos cortando el pastel]"
  },
  {
    "spanish": "El testigo vio al ladrón corriendo cerca del salón de fiestas",
    "english": "The witness saw the thief running near the banquet hall",
    "distractors": ["veía", "la", "lejos"],
    "hint": "Completed observation uses the irregular 3rd person preterite of ver; specific person takes personal 'a' (al).",
    "syntaxBreakdown": "[Subject: El testigo] + [Preterite: vio] + [Personal 'a' + Object: al ladrón] + [Participle + Location: corriendo cerca del salón de fiestas]"
  },
  {
    "spanish": "Primero brindamos con refrescos fríos y luego abrimos los regalos",
    "english": "First we toasted with cold sodas and then we opened the gifts",
    "distractors": ["brindábamos", "abríamos", "unas"],
    "hint": "Sequential markers 'primero' and 'luego' narrate completed steps in the preterite.",
    "syntaxBreakdown": "[Sequence 1: Primero] + [Preterite 1: brindamos con refrescos fríos] + [Sequence 2: y luego] + [Preterite 2: abrimos los regalos]"
  },
  {
    "spanish": "Mi tío salvó la piñata antes de que cayera al agua",
    "english": "My uncle saved the piñata before it fell into the water",
    "distractors": ["salvaba", "el", "sobre"],
    "hint": "Completed rescue in 3rd person singular preterite.",
    "syntaxBreakdown": "[Subject: Mi tío] + [Preterite: salvó] + [Direct Object: la piñata] + [Time Clause: antes de que cayera al agua]"
  },
  {
    "spanish": "Los músicos levantaron sus instrumentos y tocaron nuestra canción favorita",
    "english": "The musicians lifted their instruments and played our favorite song",
    "distractors": ["levantaban", "tocaban", "nuestro"],
    "hint": "Two consecutive completed actions in 3rd person plural preterite.",
    "syntaxBreakdown": "[Subject: Los músicos] + [Preterite 1: levantaron sus instrumentos] + [Conjunction: y] + [Preterite 2: tocaron nuestra canción favorita]"
  },
  {
    "spanish": "El novio se puso celoso cuando vio al otro invitado bailar",
    "english": "The groom became jealous when he saw the other guest dance",
    "distractors": ["ponía", "veía", "otra"],
    "hint": "Sudden emotional shift uses the reflexive preterite of ponerse (irregular stem).",
    "syntaxBreakdown": "[Subject: El novio] + [Reflexive Preterite: se puso celoso] + [Trigger: cuando vio al otro invitado bailar]"
  },
  {
    "spanish": "Celebramos el día de tu santo con una cena familiar",
    "english": "We celebrated your saint's day with a family dinner",
    "distractors": ["celebrábamos", "un", "familiares"],
    "hint": "Completed 1st person plural preterite action for a special personal celebration.",
    "syntaxBreakdown": "[Preterite: Celebramos] + [Direct Object: el día de tu santo] + [Manner: con una cena familiar]"
  },
  {
    "spanish": "Los novios se besaron delante de la iglesia al terminar la ceremonia",
    "english": "The bride and groom kissed in front of the church at the end of the ceremony",
    "distractors": ["besaban", "el", "empezar"],
    "hint": "Reciprocal completed action in the preterite with a feminine singular location.",
    "syntaxBreakdown": "[Subject: Los novios] + [Reciprocal Preterite: se besaron] + [Location: delante de la iglesia] + [Time: al terminar la ceremonia]"
  },
  {
    "spanish": "Elena y Marcos se casaron en junio porque hacía muy buen tiempo",
    "english": "Elena and Marcos got married in June because the weather was very nice",
    "distractors": ["casaban", "hizo", "mal"],
    "hint": "Main wedding event uses preterite; background weather description uses imperfect.",
    "syntaxBreakdown": "[Subject: Elena y Marcos] + [Reflexive Preterite: se casaron en junio] + [Reason/Background: porque hacía muy buen tiempo]"
  },
  {
    "spanish": "Eran las diez de la noche cuando empezaron los fuegos artificiales",
    "english": "It was ten o'clock at night when the fireworks started",
    "distractors": ["Fueron", "empezaban", "el"],
    "hint": "Telling time in the past always uses the imperfect; the sudden start of fireworks uses preterite.",
    "syntaxBreakdown": "[Time Background: Eran las diez de la noche] + [Interrupting Event: cuando empezaron los fuegos artificiales]"
  },
  {
    "spanish": "Al mismo tiempo que yo decoraba la mesa tú preparabas los refrescos",
    "english": "At the same time that I was decorating the table you were preparing the sodas",
    "distractors": ["decoré", "preparaste", "las"],
    "hint": "Simultaneous parallel tasks in the past use imperfect verbs in both clauses.",
    "syntaxBreakdown": "[Time Marker: Al mismo tiempo que] + [Imperfect 1: yo decoraba la mesa] + [Imperfect 2: tú preparabas los refrescos]"
  },
  {
    "spanish": "La ladrona escapó rápidamente entonces la policía llegó al salón",
    "english": "The thief escaped quickly so the police arrived at the hall",
    "distractors": ["escapaba", "llegaba", "el"],
    "hint": "Sequential cause-and-effect actions in the preterite linked by 'entonces'.",
    "syntaxBreakdown": "[Subject: La ladrona] + [Preterite 1: escapó rápidamente] + [Connector: entonces] + [Preterite 2: la policía llegó al salón]"
  },
  {
    "spanish": "Yo tenía dieciocho años cuando asistí a la boda de mi prima",
    "english": "I was eighteen years old when I attended my cousin's wedding",
    "distractors": ["tuve", "asistía", "el"],
    "hint": "Age in the past uses the imperfect; attending a specific event uses the preterite.",
    "syntaxBreakdown": "[Age Background: Yo tenía dieciocho años] + [Specific Event: cuando asistí a la boda de mi prima]"
  },
  {
    "spanish": "De pronto alguien apagó las luces y gritó sorpresa",
    "english": "All of a sudden someone turned off the lights and shouted surprise",
    "distractors": ["apagaba", "gritaba", "nadie"],
    "hint": "Indefinite subject 'alguien' with two sudden preterite actions.",
    "syntaxBreakdown": "[Trigger: De pronto] + [Subject: alguien] + [Preterite 1: apagó las luces] + [Conjunction: y] + [Preterite 2: gritó sorpresa]"
  },
  {
    "spanish": "Nosotros siempre nos divertíamos mucho en los cumpleaños de la abuela",
    "english": "We always used to have a lot of fun at grandma's birthdays",
    "distractors": ["divertimos", "nunca", "las"],
    "hint": "Habitual cue 'siempre' triggers the 1st person plural imperfect of the reflexive verb.",
    "syntaxBreakdown": "[Subject: Nosotros] + [Habitual Adverb: siempre] + [Imperfect Reflexive: nos divertíamos mucho] + [Location: en los cumpleaños de la abuela]"
  },
  {
    "spanish": "Primero recogí todos los globos rotos y luego limpié la mesa",
    "english": "First I picked up all the broken balloons and then I cleaned the table",
    "distractors": ["recogía", "limpiaba", "el"],
    "hint": "Use 1st person singular preterite for sequential cleanup steps.",
    "syntaxBreakdown": "[Sequence 1: Primero recogí todos los globos rotos] + [Sequence 2: y luego limpié la mesa]"
  },
  {
    "spanish": "Mientras la banda tocaba música moderna los niños rompían la piñata",
    "english": "While the band was playing modern music the children were breaking the piñata",
    "distractors": ["tocó", "rompieron", "moderno"],
    "hint": "Simultaneous ongoing party scenes joined by 'mientras' use imperfect in both clauses.",
    "syntaxBreakdown": "[Background 1: Mientras la banda tocaba música moderna] + [Background 2: los niños rompían la piñata]"
  },
  {
    "spanish": "Los abuelos celebraron su aniversario de oro con toda la familia",
    "english": "The grandparents celebrated their golden anniversary with the whole family",
    "distractors": ["celebraban", "todo", "el"],
    "hint": "Completed milestone celebration in 3rd person plural preterite.",
    "syntaxBreakdown": "[Subject: Los abuelos] + [Preterite: celebraron] + [Direct Object: su aniversario de oro] + [Accompaniment: con toda la familia]"
  }
],
  7: [
  {
    "spanish": "Nuestros antepasados nos dejaron una herencia cultural muy rica",
    "english": "Our ancestors left us a very rich cultural heritage",
    "distractors": ["dejaban", "un", "rico"],
    "hint": "Plural subject with indirect object pronoun and completed preterite verb.",
    "syntaxBreakdown": "[Subject: Nuestros antepasados] + [IOP + Preterite: nos dejaron] + [Direct Object: una herencia cultural muy rica]"
  },
  {
    "spanish": "En el Año Nuevo nosotros comimos las doce uvas a medianoche",
    "english": "On New Year's we ate the twelve grapes at midnight",
    "distractors": ["comíamos", "los", "una"],
    "hint": "Specific holiday event with first-person plural preterite verb.",
    "syntaxBreakdown": "[Time: En el Año Nuevo] + [Subject: nosotros] + [Preterite: comimos] + [Direct Object: las doce uvas] + [Time: a medianoche]"
  },
  {
    "spanish": "La gente se disfraza para celebrar la Noche de las Brujas",
    "english": "People wear costumes to celebrate Halloween",
    "distractors": ["disfrazó", "el", "los"],
    "hint": "Singular collective noun with reflexive present-tense verb and purpose infinitive.",
    "syntaxBreakdown": "[Subject: La gente] + [Reflexive Verb: se disfraza] + [Purpose: para celebrar la Noche de las Brujas]"
  },
  {
    "spanish": "El pueblo conmemora sus tradiciones con un desfile en la calle",
    "english": "The town commemorates its traditions with a parade in the street",
    "distractors": ["conmemoran", "una", "los"],
    "hint": "Third-person singular verb with possessive adjective and prepositional phrases.",
    "syntaxBreakdown": "[Subject: El pueblo] + [Verb: conmemora] + [Direct Object: sus tradiciones] + [Instrument: con un desfile] + [Location: en la calle]"
  },
  {
    "spanish": "Nosotros heredamos estas costumbres y creencias de nuestros abuelos",
    "english": "We inherited these customs and beliefs from our grandparents",
    "distractors": ["heredábamos", "estos", "el"],
    "hint": "First-person plural verb with feminine plural demonstrative adjective.",
    "syntaxBreakdown": "[Subject: Nosotros] + [Verb: heredamos] + [Direct Object: estas costumbres y creencias] + [Source: de nuestros abuelos]"
  },
  {
    "spanish": "El Día de los Muertos recuerda a las personas que ya fallecieron",
    "english": "Day of the Dead remembers the people who have already passed away",
    "distractors": ["recuerdan", "uno", "la"],
    "hint": "Holiday subject with stem-changing verb and personal prepositional phrase.",
    "syntaxBreakdown": "[Subject: El Día de los Muertos] + [Verb: recuerda] + [Personal Object: a las personas que ya fallecieron]"
  },
  {
    "spanish": "El abuelo se sintió mareado en su fiesta de cumpleaños",
    "english": "Grandfather got dizzy at his birthday party",
    "distractors": ["sentía", "mareada", "la"],
    "hint": "Onset of a physical condition uses reflexive preterite with stem change.",
    "syntaxBreakdown": "[Subject: El abuelo] + [Reflexive Preterite: se sintió] + [Condition: mareado] + [Location: en su fiesta de cumpleaños]"
  },
  {
    "spanish": "Mamá estuvo enojada cuando le dimos una fiesta sorpresa",
    "english": "Mom got angry when we gave her a surprise party",
    "distractors": ["estaba", "dábamos", "enojado"],
    "hint": "Preterite of estar expresses the onset of an emotion triggered by an event.",
    "syntaxBreakdown": "[Subject: Mamá] + [Preterite Onset: estuvo enojada] + [Time Clause: cuando le dimos una fiesta sorpresa]"
  },
  {
    "spanish": "Ella se puso nerviosa antes de invitar al chico a bailar",
    "english": "She got nervous before inviting the boy to dance",
    "distractors": ["ponía", "nervioso", "el"],
    "hint": "One-time emotional shift expressed with irregular reflexive preterite.",
    "syntaxBreakdown": "[Subject: Ella] + [Reflexive Preterite: se puso] + [Adjective: nerviosa] + [Time: antes de invitar al chico a bailar]"
  },
  {
    "spanish": "Mi amigo se ponía emocionado cada Día de San Patricio",
    "english": "My friend would get excited every St. Patrick's Day",
    "distractors": ["puso", "emocionada", "todos"],
    "hint": "Repeated annual emotional reaction requires the imperfect tense.",
    "syntaxBreakdown": "[Subject: Mi amigo] + [Reflexive Imperfect: se ponía] + [Adjective: emocionado] + [Frequency: cada Día de San Patricio]"
  },
  {
    "spanish": "Él siempre se aburría en las fiestas sin música ni baile",
    "english": "He was always bored at parties without music or dancing",
    "distractors": ["aburrió", "el", "o"],
    "hint": "Habitual past emotional state paired with negative conjunction.",
    "syntaxBreakdown": "[Subject: Él] + [Frequency: siempre] + [Reflexive Imperfect: se aburría] + [Location: en las fiestas sin música ni baile]"
  },
  {
    "spanish": "Cuando vimos la cena de Navidad de pronto tuvimos mucha hambre",
    "english": "When we saw the Christmas dinner suddenly we got very hungry",
    "distractors": ["veíamos", "teníamos", "mucho"],
    "hint": "Sudden onset of hunger uses irregular preterite of tener with feminine noun.",
    "syntaxBreakdown": "[Time Clause: Cuando vimos la cena de Navidad] + [Cue: de pronto] + [Preterite Condition: tuvimos mucha hambre]"
  },
  {
    "spanish": "Teníamos calor porque vivíamos en Centroamérica durante la Navidad",
    "english": "We were hot because we were living in Central America during Christmas",
    "distractors": ["Tuvimos", "vivimos", "el"],
    "hint": "Ongoing physical condition and background residence both use the imperfect.",
    "syntaxBreakdown": "[Imperfect State: Teníamos calor] + [Reason: porque] + [Imperfect Background: vivíamos en Centroamérica durante la Navidad]"
  },
  {
    "spanish": "Yo ya conocía a muchas personas pero conocí a una empleada nueva",
    "english": "I already knew many people but I met a new employee",
    "distractors": ["conozco", "conoció", "un"],
    "hint": "Imperfect expresses prior acquaintance while preterite expresses meeting for the first time.",
    "syntaxBreakdown": "[Imperfect Acquaintance: Yo ya conocía a muchas personas] + [Contrast: pero] + [Preterite First Meeting: conocí a una empleada nueva]"
  },
  {
    "spanish": "Yo no lo sabía antes pero lo supe ayer por la noche",
    "english": "I did not know it before but I found out last night",
    "distractors": ["sé", "supo", "las"],
    "hint": "Imperfect expresses prior knowledge while preterite expresses discovering a fact.",
    "syntaxBreakdown": "[Imperfect Knowledge: Yo no lo sabía antes] + [Contrast: pero] + [Preterite Discovery: lo supe ayer por la noche]"
  },
  {
    "spanish": "No había luces en la calle y por eso hubo un accidente",
    "english": "There were no lights on the street and that is why there was an accident",
    "distractors": ["hay", "habrá", "una"],
    "hint": "Background existence uses imperfect haber while the resulting incident uses preterite.",
    "syntaxBreakdown": "[Background: No había luces en la calle] + [Result: y por eso] + [Incident: hubo un accidente]"
  },
  {
    "spanish": "La niña quería asistir a la fiesta pero no quiso bailar",
    "english": "The girl wanted to attend the party but refused to dance",
    "distractors": ["quiere", "querrá", "el"],
    "hint": "Imperfect expresses ongoing desire while negative preterite expresses refusal.",
    "syntaxBreakdown": "[Imperfect Desire: La niña quería asistir a la fiesta] + [Contrast: pero] + [Preterite Refusal: no quiso bailar]"
  },
  {
    "spanish": "Después de practicar mucho ella por fin pudo bailar toda la noche",
    "english": "After practicing a lot she finally managed to dance all night",
    "distractors": ["podía", "puede", "todo"],
    "hint": "Accomplishing an action after effort uses irregular preterite of poder.",
    "syntaxBreakdown": "[Preparation: Después de practicar mucho] + [Subject: ella] + [Cue: por fin] + [Preterite Accomplishment: pudo bailar toda la noche]"
  },
  {
    "spanish": "Hacía frío durante los inviernos cuando yo era joven",
    "english": "It used to be cold during the winters when I was young",
    "distractors": ["Hizo", "fui", "el"],
    "hint": "Habitual past weather and childhood age both take the imperfect.",
    "syntaxBreakdown": "[Imperfect Weather: Hacía frío durante los inviernos] + [Time Clause: cuando yo era joven]"
  },
  {
    "spanish": "El verano pasado hizo tanto calor en el desfile de Independencia",
    "english": "Last summer it was so hot at the Independence parade",
    "distractors": ["hacía", "tanta", "la"],
    "hint": "Weather during a specific bounded past event uses preterite.",
    "syntaxBreakdown": "[Specific Time: El verano pasado] + [Preterite Weather: hizo tanto calor] + [Location: en el desfile de Independencia]"
  },
  {
    "spanish": "Las artesanías y el folclor reflejan la identidad de nuestro pueblo",
    "english": "Handicrafts and folklore reflect the identity of our people",
    "distractors": ["refleja", "nuestra", "los"],
    "hint": "Compound plural subject with present-tense verb and possessive.",
    "syntaxBreakdown": "[Compound Subject: Las artesanías y el folclor] + [Verb: reflejan] + [Direct Object: la identidad de nuestro pueblo]"
  },
  {
    "spanish": "Siempre que iba al desfile sentía frío porque olvidaba mi suéter",
    "english": "Whenever I went to the parade I felt cold because I forgot my sweater",
    "distractors": ["sintió", "olvidé", "fui"],
    "hint": "Repeated past habit chain using three imperfect verbs.",
    "syntaxBreakdown": "[Habitual Time: Siempre que iba al desfile] + [Imperfect Feeling: sentía frío] + [Reason: porque olvidaba mi suéter]"
  },
  {
    "spanish": "Mis padres se sorprendieron cuando escucharon la música del carnaval",
    "english": "My parents were surprised when they heard the carnival music",
    "distractors": ["sorprendían", "escuchaban", "las"],
    "hint": "Sudden emotional reaction triggered by a completed sensory event.",
    "syntaxBreakdown": "[Subject: Mis padres] + [Reflexive Preterite: se sorprendieron] + [Trigger: cuando escucharon la música del carnaval]"
  },
  {
    "spanish": "La familia festejó la Pascua con mucha alegría y comida tradicional",
    "english": "The family celebrated Easter with much joy and traditional food",
    "distractors": ["festejaba", "mucho", "el"],
    "hint": "Singular collective subject with completed preterite verb and feminine nouns.",
    "syntaxBreakdown": "[Subject: La familia] + [Preterite: festejó] + [Direct Object: la Pascua] + [Manner: con mucha alegría y comida tradicional]"
  },
  {
    "spanish": "La cocina mexicana refleja la identidad y los valores del pueblo",
    "english": "Mexican cuisine reflects the identity and values of the people",
    "distractors": ["el", "reflejó", "pueblos"],
    "hint": "Present-tense cultural statement with feminine singular 'cocina' and plural 'valores'.",
    "syntaxBreakdown": "[Subject: La cocina mexicana] + [Verb: refleja] + [Direct Object: la identidad y los valores del pueblo]"
  },
  {
    "spanish": "El Día de Independencia es un día feriado lleno de nacionalismo",
    "english": "Independence Day is a holiday full of nationalism",
    "distractors": ["una", "estuvo", "llena"],
    "hint": "Use 'ser' for defining an official holiday and masculine singular agreement.",
    "syntaxBreakdown": "[Subject: El Día de Independencia] + [Verb: es] + [Predicate: un día feriado lleno de nacionalismo]"
  },
  {
    "spanish": "Mi abuela siempre recordaba las viejas leyendas del folclor local",
    "english": "My grandmother always used to remember the old legends of local folklore",
    "distractors": ["recordó", "viejos", "la"],
    "hint": "Habitual cue 'siempre' triggers the imperfect tense of recordar.",
    "syntaxBreakdown": "[Subject: Mi abuela] + [Habitual Adverb: siempre] + [Imperfect: recordaba] + [Direct Object: las viejas leyendas del folclor local]"
  },
  {
    "spanish": "Durante el Janucá encendimos las velas y celebramos una práctica antigua",
    "english": "During Hanukkah we lit the candles and celebrated an ancient practice",
    "distractors": ["encendíamos", "celebrábamos", "antiguo"],
    "hint": "Completed holiday actions in 1st person plural preterite.",
    "syntaxBreakdown": "[Time: Durante el Janucá] + [Preterite 1: encendimos las velas] + [Conjunction: y] + [Preterite 2: celebramos una práctica antigua]"
  },
  {
    "spanish": "El valioso legado de nuestros abuelos fortalece las relaciones familiares",
    "english": "The valuable legacy of our grandparents strengthens family relationships",
    "distractors": ["la", "fortaleció", "valiosa"],
    "hint": "Masculine singular noun 'legado' pairs with 'valioso' and singular verb.",
    "syntaxBreakdown": "[Subject: El valioso legado de nuestros abuelos] + [Verb: fortalece] + [Direct Object: las relaciones familiares]"
  },
  {
    "spanish": "Muchos turistas compraron artesanías bonitas durante el carnaval de verano",
    "english": "Many tourists bought pretty handicrafts during the summer carnival",
    "distractors": ["compraban", "bonitos", "la"],
    "hint": "Completed purchase in 3rd person plural preterite with feminine plural adjective.",
    "syntaxBreakdown": "[Subject: Muchos turistas] + [Preterite: compraron] + [Direct Object: artesanías bonitas] + [Time: durante el carnaval de verano]"
  },
  {
    "spanish": "Por hábito nosotros siempre nos disfrazábamos para el desfile anual",
    "english": "Out of habit we always used to dress up for the annual parade",
    "distractors": ["disfrazamos", "se", "la"],
    "hint": "Habitual past routine uses 1st person plural imperfect with the reflexive pronoun.",
    "syntaxBreakdown": "[Manner: Por hábito] + [Subject: nosotros] + [Adverb: siempre] + [Imperfect Reflexive: nos disfrazábamos] + [Purpose: para el desfile anual]"
  },
  {
    "spanish": "El niño se aburrió mucho durante el discurso tan largo",
    "english": "The boy became very bored during the very long speech",
    "distractors": ["aburrían", "aburrida", "la"],
    "hint": "Onset of boredom during a bounded event uses the 3rd person singular reflexive preterite.",
    "syntaxBreakdown": "[Subject: El niño] + [Reflexive Preterite: se aburrió mucho] + [Time: durante el discurso tan largo]"
  },
  {
    "spanish": "Mis hermanas se alegraron muchísimo cuando vieron las doce uvas",
    "english": "My sisters became very happy when they saw the twelve grapes",
    "distractors": ["alegraban", "veían", "los"],
    "hint": "Sudden emotional joy at seeing something uses the preterite in both clauses.",
    "syntaxBreakdown": "[Subject: Mis hermanas] + [Reflexive Preterite: se alegraron muchísimo] + [Trigger: cuando vieron las doce uvas]"
  },
  {
    "spanish": "El director se enojó bastante porque nadie llegó a tiempo",
    "english": "The director became quite angry because nobody arrived on time",
    "distractors": ["enojaba", "alguien", "llegaba"],
    "hint": "Onset of anger in the past uses reflexive preterite; double negative uses 'nadie'.",
    "syntaxBreakdown": "[Subject: El director] + [Reflexive Preterite: se enojó bastante] + [Reason: porque nadie llegó a tiempo]"
  },
  {
    "spanish": "Yo me frustré un poco cuando olvidé las palabras del poema",
    "english": "I got a little frustrated when I forgot the words of the poem",
    "distractors": ["frustraba", "olvidaba", "los"],
    "hint": "Onset of frustration in 1st person singular reflexive preterite.",
    "syntaxBreakdown": "[Subject: Yo] + [Reflexive Preterite: me frustré un poco] + [Trigger: cuando olvidé las palabras del poema]"
  },
  {
    "spanish": "El gato se asustó de repente cuando escuchó el ruido fuerte",
    "english": "The cat got scared suddenly when it heard the loud noise",
    "distractors": ["asustaba", "escuchaba", "la"],
    "hint": "Sudden fright triggered by 'de repente' requires the preterite.",
    "syntaxBreakdown": "[Subject: El gato] + [Reflexive Preterite: se asustó de repente] + [Trigger: cuando escuchó el ruido fuerte]"
  },
  {
    "spanish": "La estudiante estaba cohibida al principio pero después se sintió tranquila",
    "english": "The student was shy at first but afterwards she felt calm",
    "distractors": ["cohibido", "sentía", "tranquilo"],
    "hint": "Background emotional state uses imperfect 'estaba'; shift to feeling calm uses sandal preterite.",
    "syntaxBreakdown": "[Background: La estudiante estaba cohibida al principio] + [Contrast: pero después] + [Shift: se sintió tranquila]"
  },
  {
    "spanish": "Después de caminar tanto nosotros tuvimos mucha sed y mucho calor",
    "english": "After walking so much we got very thirsty and very hot",
    "distractors": ["teníamos", "tuviste", "hambre"],
    "hint": "Onset of physical states uses irregular preterite of tener with 'mucha/mucho'.",
    "syntaxBreakdown": "[Time: Después de caminar tanto] + [Subject: nosotros] + [Preterite: tuvimos mucha sed y mucho calor]"
  },
  {
    "spanish": "Los niños tenían mucho sueño pero querían esperar hasta la medianoche",
    "english": "The children were very sleepy but they wanted to wait until midnight",
    "distractors": ["tuvieron", "quisieron", "el"],
    "hint": "Ongoing physical tiredness and ongoing desire in the background use the imperfect.",
    "syntaxBreakdown": "[Background 1: Los niños tenían mucho sueño] + [Contrast: pero] + [Background 2: querían esperar hasta la medianoche]"
  },
  {
    "spanish": "Tú tuviste mucha suerte porque hacía muy buen tiempo ayer",
    "english": "You were very lucky because the weather was very nice yesterday",
    "distractors": ["tenías", "hizo", "mal"],
    "hint": "Specific stroke of luck uses irregular preterite of tener; background weather uses imperfect.",
    "syntaxBreakdown": "[Subject: Tú] + [Preterite: tuviste mucha suerte] + [Background Weather: porque hacía muy buen tiempo ayer]"
  },
  {
    "spanish": "El niño tuvo miedo cuando vio el disfraz oscuro en la esquina",
    "english": "The boy got scared when he saw the dark costume in the corner",
    "distractors": ["tenía", "veía", "oscura"],
    "hint": "Onset of fear triggered by a sudden sight uses the preterite of tener.",
    "syntaxBreakdown": "[Subject: El niño] + [Preterite: tuvo miedo] + [Trigger: cuando vio el disfraz oscuro en la esquina]"
  },
  {
    "spanish": "Ayer por la noche supe la verdad sobre esa leyenda antigua",
    "english": "Last night I found out the truth about that ancient legend",
    "distractors": ["sabía", "supo", "antiguo"],
    "hint": "In the preterite, 'saber' means 'found out' or 'discovered'; irregular u-stem in 1st person.",
    "syntaxBreakdown": "[Time: Ayer por la noche] + [Preterite: supe] + [Direct Object: la verdad sobre esa leyenda antigua]"
  },
  {
    "spanish": "Yo conocía esa ciudad pero ayer conocí al alcalde por primera vez",
    "english": "I was familiar with that city but yesterday I met the mayor for the first time",
    "distractors": ["conozco", "conoció", "la"],
    "hint": "Use imperfect for prior familiarity with a place, and preterite for meeting a person for the first time.",
    "syntaxBreakdown": "[Imperfect: Yo conocía esa ciudad] + [Contrast: pero] + [Preterite: ayer conocí al alcalde por primera vez]"
  },
  {
    "spanish": "Había mucha gente en la plaza cuando hubo un desfile espectacular",
    "english": "There were many people in the plaza when a spectacular parade took place",
    "distractors": ["hay", "hubieron", "mucho"],
    "hint": "Background existence uses imperfect 'había'; an event taking place uses preterite 'hubo'.",
    "syntaxBreakdown": "[Background: Había mucha gente en la plaza] + [Event: cuando hubo un desfile espectacular]"
  },
  {
    "spanish": "Ellos intentaron abrir la puerta pero al final no pudieron entrar",
    "english": "They tried to open the door but in the end they failed to get in",
    "distractors": ["podían", "intentaban", "salir"],
    "hint": "In the negative preterite, 'no poder' expresses failing to accomplish something after trying.",
    "syntaxBreakdown": "[Preterite 1: Ellos intentaron abrir la puerta] + [Contrast: pero al final] + [Preterite 2: no pudieron entrar]"
  },
  {
    "spanish": "Ella intentó convencer a su hermano pero él no quiso escuchar",
    "english": "She tried to convince her brother but he refused to listen",
    "distractors": ["quería", "intentaba", "hablar"],
    "hint": "In the negative preterite, 'no querer' means 'refused' rather than 'didn't want'.",
    "syntaxBreakdown": "[Preterite 1: Ella intentó convencer a su hermano] + [Contrast: pero] + [Refusal Preterite: él no quiso escuchar]"
  },
  {
    "spanish": "Me puse nervioso al principio pero finalmente logré terminar la narración completa",
    "english": "I got nervous at first but finally I managed to finish the complete narration",
    "distractors": ["ponía", "nerviosa", "completo"],
    "hint": "Sudden emotional shift uses reflexive preterite of ponerse; completed achievement uses preterite.",
    "syntaxBreakdown": "[Shift: Me puse nervioso al principio] + [Contrast: pero finalmente] + [Achievement: logré terminar la narración completa]"
  },
  {
    "spanish": "Nosotros conmemoramos nuestras tradiciones familiares con música y comida tradicional",
    "english": "We commemorate our family traditions with music and traditional food",
    "distractors": ["conmemoraron", "nuestro", "el"],
    "hint": "Present-tense 1st person plural verb with feminine plural possessive and noun.",
    "syntaxBreakdown": "[Subject: Nosotros] + [Verb: conmemoramos] + [Direct Object: nuestras tradiciones familiares] + [Manner: con música y comida tradicional]"
  }
],
  8: [
  {
    "spanish": "Ayer me probé un traje elegante pero no lo compré porque era muy caro",
    "english": "Yesterday I tried on an elegant suit but I did not buy it because it was very expensive",
    "distractors": ["probó", "la", "fue"],
    "hint": "Combines reflexive preterite, direct object pronoun, and imperfect background description of price.",
    "syntaxBreakdown": "[Time: Ayer] + [Reflexive Preterite: me probé un traje elegante] + [Contrast: pero no lo compré] + [Reason: porque era muy caro]"
  },
  {
    "spanish": "Mientras nosotros preparábamos las maletas mi hermano buscó su pasaporte por toda la casa",
    "english": "While we were packing the suitcases my brother looked for his passport all over the house",
    "distractors": ["preparamos", "buscaba", "para"],
    "hint": "Ongoing background preparation in the imperfect paired with a completed search in the preterite and 'por' for movement throughout.",
    "syntaxBreakdown": "[Background: Mientras nosotros preparábamos las maletas] + [Subject: mi hermano] + [Preterite: buscó su pasaporte] + [Route: por toda la casa]"
  },
  {
    "spanish": "El recepcionista nos dio la llave y nosotros la llevamos a la habitación",
    "english": "The receptionist gave us the key and we carried it to the room",
    "distractors": ["les", "lo", "llevábamos"],
    "hint": "Combines indirect object pronoun 'nos' with irregular preterite 'dio' and feminine direct object pronoun 'la'.",
    "syntaxBreakdown": "[Subject 1: El recepcionista] + [IOP + Preterite: nos dio la llave] + [Conjunction: y] + [Subject 2: nosotros] + [DOP + Preterite: la llevamos a la habitación]"
  },
  {
    "spanish": "Cuando llegué al aeropuerto me di cuenta de que no tenía ningún boleto",
    "english": "When I arrived at the airport I realized that I did not have any ticket",
    "distractors": ["realicé", "algún", "tuve"],
    "hint": "Uses -gar spelling-change preterite, 'darse cuenta de', imperfect background possession, and apocopated negative 'ningún'.",
    "syntaxBreakdown": "[Time: Cuando llegué al aeropuerto] + [Idiom: me di cuenta de que] + [Double Negative: no tenía ningún boleto]"
  },
  {
    "spanish": "Mis abuelos se conocieron en una fiesta tradicional y se casaron dos años después",
    "english": "My grandparents met each other at a traditional party and got married two years later",
    "distractors": ["conocían", "casaban", "antes"],
    "hint": "Reciprocal preterite of conocer ('met for the first time') paired with reciprocal preterite of casarse.",
    "syntaxBreakdown": "[Subject: Mis abuelos] + [Reciprocal Preterite 1: se conocieron en una fiesta tradicional] + [Conjunction: y] + [Reciprocal Preterite 2: se casaron dos años después]"
  },
  {
    "spanish": "Aunque hacía mucho frío afuera los invitados se divirtieron muchísimo en el desfile",
    "english": "Although it was very cold outside the guests had a lot of fun at the parade",
    "distractors": ["hizo", "divertían", "poco"],
    "hint": "Imperfect weather background contrasted with a completed event in the 3rd person plural sandal preterite.",
    "syntaxBreakdown": "[Background Weather: Aunque hacía mucho frío afuera] + [Subject: los invitados] + [Sandal Preterite: se divirtieron muchísimo en el desfile]"
  },
  {
    "spanish": "Mi hermana se vistió de blanco porque quería celebrar su aniversario con estilo",
    "english": "My sister dressed in white because she wanted to celebrate her anniversary in style",
    "distractors": ["vestió", "quiso", "por"],
    "hint": "Sandal e->i reflexive preterite combined with ongoing desire in the imperfect.",
    "syntaxBreakdown": "[Subject: Mi hermana] + [Reflexive Preterite: se vistió de blanco] + [Reason: porque quería celebrar su aniversario con estilo]"
  },
  {
    "spanish": "Nadie sabía la verdad hasta que el testigo explicó lo que vio ayer",
    "english": "Nobody knew the truth until the witness explained what he saw yesterday",
    "distractors": ["alguien", "supo", "veía"],
    "hint": "Negative subject 'nadie' without 'no', ongoing knowledge in imperfect, and completed explanation/sighting in preterite.",
    "syntaxBreakdown": "[Subject: Nadie] + [Imperfect: sabía la verdad] + [Time: hasta que el testigo explicó] + [Object: lo que vio ayer]"
  },
  {
    "spanish": "Este restaurante moderno es mucho mejor que el café viejo del centro",
    "english": "This modern restaurant is much better than the old café downtown",
    "distractors": ["bueno", "como", "moderna"],
    "hint": "Uses irregular comparative 'mejor que' (never 'más bueno') with masculine singular agreement.",
    "syntaxBreakdown": "[Subject: Este restaurante moderno] + [Verb: es] + [Comparative: mucho mejor que] + [Noun Phrase: el café viejo del centro]"
  },
  {
    "spanish": "Los estudiantes compraron tantos libros como pudieron para estudiar las tradiciones antiguas",
    "english": "The students bought as many books as they could to study ancient traditions",
    "distractors": ["tan", "podían", "por"],
    "hint": "Comparative of equality 'tantos... como' matching masculine plural 'libros', irregular preterite 'pudieron', and 'para' for purpose.",
    "syntaxBreakdown": "[Subject: Los estudiantes] + [Preterite: compraron] + [Equality: tantos libros como pudieron] + [Purpose: para estudiar las tradiciones antiguas]"
  },
  {
    "spanish": "Cuando era niño siempre me acostaba temprano pero anoche me dormí a medianoche",
    "english": "When I was a child I always used to go to bed early but last night I fell asleep at midnight",
    "distractors": ["fui", "dormía", "tarde"],
    "hint": "Contrasts habitual childhood routine (imperfect) with a specific single-night event (preterite).",
    "syntaxBreakdown": "[Childhood Habit: Cuando era niño siempre me acostaba temprano] + [Contrast: pero anoche] + [Preterite: me dormí a medianoche]"
  },
  {
    "spanish": "Yo le pedí un descuento al empleado pero él no me lo pudo dar",
    "english": "I asked the employee for a discount but he could not give it to me",
    "distractors": ["pidió", "se", "podía"],
    "hint": "Combines 1st person preterite, indirect pronoun, and double object pronouns ('me lo') before negative preterite 'pudo'.",
    "syntaxBreakdown": "[Preterite 1: Yo le pedí un descuento al empleado] + [Contrast: pero] + [Double Object + Preterite 2: él no me lo pudo dar]"
  },
  {
    "spanish": "Después de trabajar por diez años en el hospital ella llegó a ser directora",
    "english": "After working for ten years at the hospital she eventually became director",
    "distractors": ["para", "puso", "hizo"],
    "hint": "Duration uses 'por', and long-term career culmination uses 'llegar a ser'.",
    "syntaxBreakdown": "[Time/Duration: Después de trabajar por diez años en el hospital] + [Subject: ella] + [Preterite: llegó a ser directora]"
  },
  {
    "spanish": "Mientras la música sonaba en el salón los novios se abrazaron con alegría",
    "english": "While the music was playing in the hall the bride and groom hugged happily",
    "distractors": ["sonó", "abrazaban", "tristeza"],
    "hint": "Background music in the imperfect paired with a completed reciprocal hug in the preterite.",
    "syntaxBreakdown": "[Background: Mientras la música sonaba en el salón] + [Reciprocal Preterite: los novios se abrazaron con alegría]"
  },
  {
    "spanish": "No encontré a nadie en la tienda porque todos fueron al desfile del pueblo",
    "english": "I did not find anyone at the store because everyone went to the town parade",
    "distractors": ["alguien", "iban", "por"],
    "hint": "Double negative with personal 'a' ('no... a nadie') and irregular preterite of ir.",
    "syntaxBreakdown": "[Double Negative + Personal 'a': No encontré a nadie en la tienda] + [Reason: porque todos fueron al desfile del pueblo]"
  },
  {
    "spanish": "El cliente pagó más de cien dólares por una chaqueta de cuero muy cómoda",
    "english": "The customer paid more than one hundred dollars for a very comfortable leather jacket",
    "distractors": ["que", "para", "pagué"],
    "hint": "Numerical comparisons use 'más de' (not 'más que'), and price exchange uses 'por'.",
    "syntaxBreakdown": "[Subject: El cliente] + [Preterite: pagó] + [Quantity: más de cien dólares] + [Exchange: por una chaqueta de cuero muy cómoda]"
  },
  {
    "spanish": "Mi padre me compró una computadora nueva y se la mostró a toda la familia",
    "english": "My father bought me a new computer and showed it to the whole family",
    "distractors": ["le", "lo", "mostraba"],
    "hint": "Notice 'se la' replaces 'le la' when showing the feminine item ('la computadora') to the family.",
    "syntaxBreakdown": "[Preterite 1: Mi padre me compró una computadora nueva] + [Conjunction: y] + [Double Object + Preterite 2: se la mostró a toda la familia]"
  },
  {
    "spanish": "Hubo una tormenta fuerte anoche pero por suerte nadie tuvo miedo en casa",
    "english": "There was a strong storm last night but luckily nobody was afraid at home",
    "distractors": ["Había", "alguien", "tenía"],
    "hint": "An event occurring uses 'hubo'; negative subject 'nadie' pairs with preterite 'tuvo miedo'.",
    "syntaxBreakdown": "[Event: Hubo una tormenta fuerte anoche] + [Contrast: pero por suerte] + [Preterite: nadie tuvo miedo en casa]"
  },
  {
    "spanish": "Ella intentó abrir la ventana pero estaba cerrada y no pudo hacerlo",
    "english": "She tried to open the window but it was closed and she could not do it",
    "distractors": ["intentaba", "era", "podía"],
    "hint": "State of being closed uses imperfect 'estaba'; failing to succeed uses negative preterite 'no pudo'.",
    "syntaxBreakdown": "[Preterite 1: Ella intentó abrir la ventana] + [State: pero estaba cerrada] + [Failure Preterite: y no pudo hacerlo]"
  },
  {
    "spanish": "Nosotros siempre íbamos a la playa en julio porque hacía muy buen tiempo",
    "english": "We always used to go to the beach in July because the weather was very nice",
    "distractors": ["fuimos", "hizo", "nunca"],
    "hint": "Habitual past travel and background weather both use the imperfect ('íbamos', 'hacía').",
    "syntaxBreakdown": "[Subject: Nosotros] + [Habitual Imperfect: siempre íbamos a la playa en julio] + [Weather Background: porque hacía muy buen tiempo]"
  },
  {
    "spanish": "Ayer saqué la basura y lavé los platos antes de salir con mis amigos",
    "english": "Yesterday I took out the trash and washed the dishes before going out with my friends",
    "distractors": ["sacó", "lavo", "salgo"],
    "hint": "1st person singular preterite (-car spelling change 'saqué') followed by regular -ar preterite and infinitive after 'antes de'.",
    "syntaxBreakdown": "[Time: Ayer] + [Preterite 1: saqué la basura] + [Preterite 2: y lavé los platos] + [Infinitive Phrase: antes de salir con mis amigos]"
  },
  {
    "spanish": "Los turistas se pusieron muy contentos cuando supieron que el vuelo llegó a tiempo",
    "english": "The tourists became very happy when they found out that the flight arrived on time",
    "distractors": ["ponían", "sabían", "llegaba"],
    "hint": "Emotional shift ('se pusieron'), discovering news ('supieron'), and completed arrival ('llegó') all take preterite.",
    "syntaxBreakdown": "[Shift: Los turistas se pusieron muy contentos] + [Discovery: cuando supieron] + [Event: que el vuelo llegó a tiempo]"
  },
  {
    "spanish": "Esta película de ciencia ficción es tan interesante como la serie que vimos anoche",
    "english": "This science fiction movie is as interesting as the series that we watched last night",
    "distractors": ["tanto", "veíamos", "este"],
    "hint": "Equality with an adjective uses 'tan + adj + como'; completed viewing last night uses preterite 'vimos'.",
    "syntaxBreakdown": "[Subject: Esta película de ciencia ficción] + [Equality: es tan interesante como la serie] + [Relative Clause: que vimos anoche]"
  },
  {
    "spanish": "El guía turístico nos explicó las costumbres antiguas que heredamos de nuestros antepasados",
    "english": "The tour guide explained to us the ancient customs that we inherited from our ancestors",
    "distractors": ["explicaba", "heredábamos", "nuestro"],
    "hint": "Completed explanation and inheritance in the preterite with indirect pronoun 'nos'.",
    "syntaxBreakdown": "[Subject: El guía turístico] + [IOP + Preterite: nos explicó las costumbres antiguas] + [Relative Clause: que heredamos de nuestros antepasados]"
  },
  {
    "spanish": "De repente empezó a llover y todos corrieron hacia el salón de fiestas",
    "english": "Suddenly it started to rain and everyone ran toward the banquet hall",
    "distractors": ["empezaba", "corrían", "sobre"],
    "hint": "Sudden trigger 'de repente' pairs with preterite verbs for both starting and running.",
    "syntaxBreakdown": "[Trigger: De repente] + [Preterite 1: empezó a llover] + [Conjunction: y] + [Preterite 2: todos corrieron hacia el salón de fiestas]"
  },
  {
    "spanish": "Mi hermana menor es más alta que yo pero yo soy mayor que ella",
    "english": "My younger sister is taller than I am but I am older than she is",
    "distractors": ["vieja", "de", "estoy"],
    "hint": "Uses 'ser' for height/age, 'más alta que', and irregular comparative 'mayor que' for age.",
    "syntaxBreakdown": "[Clause 1: Mi hermana menor es más alta que yo] + [Contrast: pero] + [Clause 2: yo soy mayor que ella]"
  },
  {
    "spanish": "Tú no trajiste ninguna bolsa reciclable al supermercado ni compraste los refrescos fríos",
    "english": "You did not bring any reusable bag to the supermarket nor did you buy the cold sodas",
    "distractors": ["alguna", "trajo", "o"],
    "hint": "J-stem preterite of traer for 'tú', feminine negative adjective 'ninguna', and correlative 'ni'.",
    "syntaxBreakdown": "[Subject: Tú] + [Negative Preterite 1: no trajiste ninguna bolsa reciclable al supermercado] + [Correlative: ni compraste los refrescos fríos]"
  },
  {
    "spanish": "Cuando el profesor entró al aula todos los estudiantes estaban estudiando en silencio",
    "english": "When the professor entered the classroom all the students were studying in silence",
    "distractors": ["entraba", "estuvieron", "ruido"],
    "hint": "Interrupting entry uses preterite 'entró'; ongoing progressive background uses imperfect 'estaban estudiando'.",
    "syntaxBreakdown": "[Interrupting Preterite: Cuando el profesor entró al aula] + [Background Progressive: todos los estudiantes estaban estudiando en silencio]"
  },
  {
    "spanish": "El cliente devolvió los pantalones apretados porque necesitaba una talla más grande",
    "english": "The customer returned the tight pants because he needed a larger size",
    "distractors": ["volvió", "necesitó", "apretadas"],
    "hint": "Returning merchandise uses 'devolver'; ongoing past need uses imperfect 'necesitaba'.",
    "syntaxBreakdown": "[Preterite: El cliente devolvió los pantalones apretados] + [Background Need: porque necesitaba una talla más grande]"
  },
  {
    "spanish": "Yo conocía esa librería desde niño pero ayer conocí a la nueva dueña",
    "english": "I knew that bookstore since childhood but yesterday I met the new owner",
    "distractors": ["conozco", "conoció", "el"],
    "hint": "Familiarity with a place uses imperfect 'conocía'; meeting a person for the first time uses preterite 'conocí' + personal 'a'.",
    "syntaxBreakdown": "[Imperfect: Yo conocía esa librería desde niño] + [Contrast: pero ayer] + [Preterite + Personal 'a': conocí a la nueva dueña]"
  },
  {
    "spanish": "Ellos tuvieron mucha suerte porque encontraron un hotel barato cerca de la estación",
    "english": "They were very lucky because they found a cheap hotel near the station",
    "distractors": ["tenían", "encontraban", "lejos"],
    "hint": "Specific stroke of luck ('tuvieron suerte') and finding the hotel both use completed preterite.",
    "syntaxBreakdown": "[Preterite 1: Ellos tuvieron mucha suerte] + [Reason: porque encontraron un hotel barato cerca de la estación]"
  },
  {
    "spanish": "A mi madre le encantan las artesanías locales y siempre las compra en el mercado",
    "english": "My mother loves local handicrafts and always buys them at the market",
    "distractors": ["encanta", "les", "compró"],
    "hint": "Verb like gustar agrees with plural 'las artesanías' ('encantan'); habitual present uses feminine plural DOP 'las'.",
    "syntaxBreakdown": "[IOP + Gustar-type Verb: A mi madre le encantan las artesanías locales] + [Routine: y siempre las compra en el mercado]"
  },
  {
    "spanish": "La banda tocó música alegre durante la boda y todos bailaron hasta la medianoche",
    "english": "The band played cheerful music during the wedding and everyone danced until midnight",
    "distractors": ["tocaba", "bailaban", "desde"],
    "hint": "Completed event summary for both playing music and dancing uses the preterite.",
    "syntaxBreakdown": "[Preterite 1: La banda tocó música alegre durante la boda] + [Preterite 2: y todos bailaron hasta la medianoche]"
  },
  {
    "spanish": "No pude enviar el mensaje porque se apagó la batería de mi teléfono",
    "english": "I could not send the message because my phone battery died",
    "distractors": ["podía", "apagaba", "para"],
    "hint": "Failing to send a message uses negative preterite 'no pude'; sudden shutoff uses reflexive preterite.",
    "syntaxBreakdown": "[Failure Preterite: No pude enviar el mensaje] + [Cause: porque se apagó la batería de mi teléfono]"
  },
  {
    "spanish": "El camarero nos sirvió una comida deliciosa y nosotros le dimos una buena propina",
    "english": "The waiter served us a delicious meal and we gave him a good tip",
    "distractors": ["servió", "damos", "los"],
    "hint": "Sandal e->i preterite 'sirvió' combined with indirect pronoun 'le' and irregular preterite 'dimos'.",
    "syntaxBreakdown": "[Sandal Preterite: El camarero nos sirvió una comida deliciosa] + [Preterite: y nosotros le dimos una buena propina]"
  },
  {
    "spanish": "Mi abuelo se volvió muy serio cuando escuchó las noticias en la radio",
    "english": "My grandfather became very serious when he heard the news on the radio",
    "distractors": ["volvía", "escuchaba", "seria"],
    "hint": "Deep shift in demeanor uses 'volverse' in the preterite, triggered by hearing the news.",
    "syntaxBreakdown": "[Reflexive Preterite: Mi abuelo se volvió muy serio] + [Trigger: cuando escuchó las noticias en la radio]"
  },
  {
    "spanish": "Todos los domingos comíamos en casa de mis tíos y hablábamos por horas",
    "english": "Every Sunday we used to eat at my aunt and uncle's house and talk for hours",
    "distractors": ["comimos", "hablamos", "para"],
    "hint": "Habitual cue 'todos los domingos' triggers imperfect in both verbs; duration uses 'por'.",
    "syntaxBreakdown": "[Habitual Time: Todos los domingos] + [Imperfect 1: comíamos en casa de mis tíos] + [Imperfect 2: y hablábamos por horas]"
  },
  {
    "spanish": "La estudiante entregó su ensayo a tiempo para recibir una nota excelente",
    "english": "The student turned in her essay on time in order to receive an excellent grade",
    "distractors": ["entregué", "por", "recibió"],
    "hint": "3rd person singular preterite keeps 'g' ('entregó'), and purpose before an infinitive uses 'para'.",
    "syntaxBreakdown": "[Subject: La estudiante] + [Preterite: entregó su ensayo a tiempo] + [Purpose: para recibir una nota excelente]"
  },
  {
    "spanish": "Invitamos a nuestros primos al carnaval pero ellos no quisieron disfrazarse",
    "english": "We invited our cousins to Carnival but they refused to wear costumes",
    "distractors": ["invitábamos", "querían", "vestirse"],
    "hint": "Specific humans take personal 'a'; 'no quisieron' in preterite expresses refusal.",
    "syntaxBreakdown": "[Preterite + Personal 'a': Invitamos a nuestros primos al carnaval] + [Refusal: pero ellos no quisieron disfrazarse]"
  },
  {
    "spanish": "En aquel festival había tantos globos coloridos que el cielo parecía un arcoíris",
    "english": "At that festival there were so many colorful balloons that the sky looked like a rainbow",
    "distractors": ["hubo", "tan", "pareció"],
    "hint": "Background existence uses imperfect 'había'; equality/result with plural noun uses 'tantos'; background description uses imperfect 'parecía'.",
    "syntaxBreakdown": "[Background: En aquel festival había tantos globos coloridos] + [Result: que el cielo parecía un arcoíris]"
  }
]
};

/**
 * Splits a sentence into word tokens, preserving clean casing.
 */
export function tokenizeSentence(sentenceStr) {
  if (!sentenceStr) return [];
  // Clean special punctuation attached to words for tile bank
  return sentenceStr
    .trim()
    .split(/\s+/)
    .map(w => w.replace(/[¿?¡!.,;:"]/g, ''))
    .filter(Boolean);
}

/**
 * Generates a sentence construction question for a target unit or from a specific item.
 * Supports:
 * - Spanish sentence construction from an English prompt (default)
 * - English sentence construction from a Spanish prompt
 */
export function generateSentenceBuilderQuestion(options = {}) {
  const unit = options.unit || 1;
  const pool = SENTENCE_POOLS[unit] || SENTENCE_POOLS[1];
  
  // Pick random sentence from the selected unit pool
  const chosen = options.sentenceItem || pool[Math.floor(Math.random() * pool.length)];
  
  // Target direction: "es" (construct Spanish) or "en" (construct English)
  // For placement test and standard exercises, building Spanish is primary
  const targetLanguage = options.targetLanguage || "es";
  
  const isTargetSpanish = targetLanguage === "es";
  const sourcePrompt = isTargetSpanish ? chosen.english : chosen.spanish;
  const fullSolution = isTargetSpanish ? chosen.spanish : chosen.english;
  
  const targetWords = tokenizeSentence(fullSolution);
  
  // Distractors
  const rawDistractors = isTargetSpanish 
    ? (chosen.distractors || ["el", "la", "un"]) 
    : ["the", "a", "is", "they"];
  
  // Build token objects with unique IDs for rock-solid React state management
  let tokenId = 0;
  const targetTokens = targetWords.map(word => ({
    id: `target-${tokenId++}-${word}`,
    text: word,
    isDistractor: false
  }));

  const distractorTokens = rawDistractors.slice(0, 3).map(word => ({
    id: `dist-${tokenId++}-${word}`,
    text: word,
    isDistractor: true
  }));

  // Combine and shuffle the word bank
  const allBankTokens = [...targetTokens, ...distractorTokens].sort(() => Math.random() - 0.5);

  return {
    isSentenceBuilder: true,
    unit,
    prompt: sourcePrompt,
    promptLanguage: isTargetSpanish ? "en" : "es",
    targetLanguage,
    targetSentence: fullSolution,
    targetWords,
    targetTokens,
    bankTokens: allBankTokens,
    distractors: rawDistractors,
    meaning: isTargetSpanish ? chosen.english : chosen.spanish,
    hint: chosen.hint || "Arrange the words in the correct grammatical order.",
    syntaxBreakdown: chosen.syntaxBreakdown || null
  };
}

/**
 * Validates whether the user's placed words match the target sentence.
 */
export function checkSentenceConstruction(placedTokens, targetWords) {
  if (!placedTokens || !targetWords) return false;
  if (placedTokens.length !== targetWords.length) return false;

  for (let i = 0; i < targetWords.length; i++) {
    const placedWord = (placedTokens[i]?.text || placedTokens[i] || "").trim().toLowerCase();
    const targetWord = (targetWords[i] || "").trim().toLowerCase();
    if (placedWord !== targetWord) return false;
  }

  return true;
}
