import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const vocabPath = path.resolve(__dirname, '../src/data/vocabulary.json');
const vocab = JSON.parse(fs.readFileSync(vocabPath, 'utf8'));

const dict = {};

const manualPairs = [
  // Numbers
  ["un", "a"], ["una", "a"], ["uno", "one"], ["dos", "two"], ["tres", "three"], ["cuatro", "four"], ["cinco", "five"],
  ["seis", "six"], ["siete", "seven"], ["ocho", "eight"], ["nueve", "nine"], ["diez", "ten"],
  ["once", "eleven"], ["doce", "twelve"], ["trece", "thirteen"], ["catorce", "fourteen"], ["quince", "fifteen"],
  ["veinte", "twenty"], ["treinta", "thirty"], ["cuarenta", "forty"], ["cincuenta", "fifty"], ["cien", "hundred"],
  ["ciento", "hundred"], ["doscientos", "two hundred"], ["quinientos", "five hundred"], ["mil", "thousand"],

  // Preterite Verbs (all conjugations & accent variants)
  ["fui", "I went"], ["fuiste", "you went"], ["fue", "it was"], ["fuimos", "we went"], ["fueron", "they went"],
  ["iba", "I used to go"], ["ibas", "you used to go"], ["íbamos", "we used to go"], ["ibamos", "we used to go"], ["iban", "they used to go"],
  ["compré", "I bought"], ["compre", "I bought"], ["compraste", "you bought"], ["compró", "bought"], ["compro", "bought"], ["compramos", "we bought"], ["compraron", "they bought"],
  ["pagué", "I paid"], ["pague", "I paid"], ["pagaste", "you paid"], ["pagó", "paid"], ["pago", "paid"], ["pagamos", "we paid"], ["pagaron", "they paid"],
  ["probé", "I tried"], ["probe", "I tried"], ["probaste", "you tried"], ["probó", "tried"], ["probo", "tried"], ["probamos", "we tried"], ["probaron", "they tried"],
  ["comí", "I ate"], ["comi", "I ate"], ["comiste", "you ate"], ["comió", "ate"], ["comio", "ate"], ["comimos", "we ate"], ["comieron", "they ate"],
  ["bebí", "I drank"], ["bebi", "I drank"], ["bebiste", "you drank"], ["bebió", "drank"], ["bebio", "drank"], ["bebimos", "we drank"], ["bebieron", "they drank"],
  ["tomé", "I drank"], ["tome", "I drank"], ["tomaste", "you drank"], ["tomó", "drank"], ["tomo", "drank"], ["tomamos", "we drank"], ["tomaron", "they drank"],
  ["medí", "I tried on"], ["medi", "I tried on"], ["mediste", "you tried on"], ["midió", "tried on"], ["midio", "tried on"], ["medimos", "we tried on"], ["midieron", "they tried on"],
  ["escogí", "I chose"], ["escogi", "I chose"], ["escogiste", "you chose"], ["escogió", "chose"], ["escogio", "chose"], ["escogimos", "we chose"], ["escogieron", "they chose"],
  ["elegí", "I chose"], ["elegi", "I chose"], ["elegiste", "you chose"], ["eligió", "chose"], ["eligio", "chose"], ["elegimos", "we chose"], ["elegieron", "they chose"],
  ["encontré", "I found"], ["encontre", "I found"], ["encontraste", "you found"], ["encontró", "found"], ["encontro", "found"], ["encontramos", "we found"], ["encontraron", "they found"],
  ["vi", "I saw"], ["viste", "you saw"], ["vio", "saw"], ["vimos", "we saw"], ["vieron", "they saw"],
  ["miré", "I looked at"], ["mire", "I looked at"], ["miraste", "you looked at"], ["miró", "looked at"], ["miro", "looked at"], ["miramos", "we looked at"], ["miraron", "they looked at"],
  ["busqué", "I looked for"], ["busque", "I looked for"], ["buscaste", "you looked for"], ["buscó", "looked for"], ["busco", "looked for"], ["buscamos", "we looked for"], ["buscaron", "they looked for"],
  ["gasté", "I spent"], ["gaste", "I spent"], ["gastaste", "you spent"], ["gastó", "spent"], ["gasto", "spent"], ["gastamos", "we spent"], ["gastaron", "they spent"],
  ["salí", "I went out"], ["sali", "I went out"], ["saliste", "you went out"], ["salió", "went out"], ["salio", "went out"], ["salimos", "we went out"], ["salieron", "they went out"],
  ["llegué", "I arrived"], ["llegue", "I arrived"], ["llegaste", "you arrived"], ["llegó", "arrived"], ["llego", "arrived"], ["llegamos", "we arrived"], ["llegaron", "they arrived"],
  ["entré", "I entered"], ["entre", "I entered"], ["entraste", "you entered"], ["entró", "entered"], ["entro", "entered"], ["entramos", "we entered"], ["entraron", "they entered"],
  ["pasé", "I spent time"], ["pase", "I spent time"], ["pasaste", "you spent time"], ["pasó", "spent time"], ["paso", "spent time"], ["pasamos", "we spent time"], ["pasaron", "they spent time"],
  ["sentí", "I felt"], ["senti", "I felt"], ["sentiste", "you felt"], ["sintió", "felt"], ["sintio", "felt"], ["sentimos", "we felt"], ["sintieron", "they felt"],
  ["pensé", "I thought"], ["pense", "I thought"], ["pensaste", "you thought"], ["pensó", "thought"], ["penso", "thought"], ["pensamos", "we thought"], ["pensaron", "they thought"],
  ["creí", "I thought"], ["crei", "I thought"], ["creíste", "you thought"], ["creyó", "thought"], ["creyo", "thought"], ["creímos", "we thought"], ["creyeron", "they thought"],
  ["aprendí", "I learned"], ["aprendi", "I learned"], ["aprendiste", "you learned"], ["aprendió", "learned"], ["aprendio", "learned"], ["aprendimos", "we learned"], ["aprendieron", "they learned"],
  ["decidí", "I decided"], ["decidi", "I decided"], ["decidiste", "you decided"], ["decidió", "decided"], ["decidio", "decided"], ["decidimos", "we decided"], ["decidieron", "they decided"],
  ["recibí", "I received"], ["recibi", "I received"], ["recibiste", "you received"], ["recibió", "received"], ["recibio", "received"], ["recibimos", "we received"], ["recibieron", "they received"],
  ["estuve", "I was"], ["estuviste", "you were"], ["estuvo", "was"], ["estuvimos", "we were"], ["estuvieron", "they were"],
  ["tuve", "I had"], ["tuviste", "you had"], ["tuvo", "had"], ["tuvimos", "we had"], ["tuvieron", "they had"],
  ["hice", "I made/did"], ["hiciste", "you made/did"], ["hizo", "made/did"], ["hicimos", "we made/did"], ["hicieron", "they made/did"],
  ["pude", "I could"], ["pudiste", "you could"], ["pudo", "could"], ["pudimos", "we could"], ["pudieron", "they could"],
  ["quise", "I wanted"], ["quisiste", "you wanted"], ["quiso", "wanted"], ["quisimos", "we wanted"], ["quisieron", "they wanted"],
  ["dije", "I said"], ["dijiste", "you said"], ["dijo", "said"], ["dijimos", "we said"], ["dijeron", "they said"],
  ["puse", "I put"], ["pusiste", "you put"], ["puso", "put"], ["pusimos", "we put"], ["pusieron", "they put"],
  ["traje", "I brought"], ["trajiste", "you brought"], ["trajo", "brought"], ["trajimos", "we brought"], ["trajeron", "they brought"],
  ["anduve", "I walked"], ["anduviste", "you walked"], ["anduvo", "walked"], ["anduvimos", "we walked"], ["anduvieron", "they walked"],
  ["di", "I gave"], ["diste", "you gave"], ["dio", "gave"], ["dimos", "we gave"], ["dieron", "they gave"],
  ["pedí", "I ordered"], ["pedi", "I ordered"], ["pediste", "you ordered"], ["pidió", "ordered"], ["pidio", "ordered"], ["pedimos", "we ordered"], ["pidieron", "they ordered"],
  ["serví", "I served"], ["servi", "I served"], ["serviste", "you served"], ["sirvió", "served"], ["sirvio", "served"], ["servimos", "we served"], ["sirvieron", "they served"],
  ["dormí", "I slept"], ["dormi", "I slept"], ["dormiste", "you slept"], ["durmió", "slept"], ["durmio", "slept"], ["dormimos", "we slept"], ["durmieron", "they slept"],
  ["preferí", "I preferred"], ["preferi", "I preferred"], ["prefirió", "preferred"], ["prefirio", "preferred"], ["preferimos", "we preferred"], ["prefirieron", "they preferred"],
  ["llevé", "I took/wore"], ["lleve", "I took/wore"], ["llevaste", "you took/wore"], ["llevó", "took/wore"], ["llevo", "took/wore"], ["llevamos", "we took/wore"], ["llevaron", "they took/wore"],
  ["caminé", "I walked"], ["camine", "I walked"], ["caminó", "walked"], ["camino", "walked"], ["caminamos", "we walked"],
  ["viajé", "I traveled"], ["viaje", "I traveled"], ["viajó", "traveled"], ["viajamos", "we traveled"],
  ["gustó", "liked"], ["gusto", "liked"], ["gustaron", "liked"],
  ["encantó", "loved"], ["encanto", "loved"], ["encantaron", "loved"],
  ["quedó", "fit"], ["quedo", "fit"], ["quedaron", "fit"],
  ["costó", "cost"], ["costo", "cost"], ["costaron", "cost"],
  ["pareció", "seemed"], ["parecio", "seemed"], ["parecieron", "seemed"],

  // Imperfect Verbs (Unidad 5)
  ["era", "was/used to be"], ["eras", "you were"], ["éramos", "we were"], ["eramos", "we were"], ["erais", "you all were"], ["eran", "they were"],
  ["iba", "was going/used to go"], ["ibas", "you were going"], ["íbamos", "we were going"], ["ibamos", "we were going"], ["ibais", "you all were going"], ["iban", "they were going"],
  ["veía", "was watching/used to see"], ["veia", "was watching/used to see"], ["veías", "you watched"], ["veias", "you watched"], ["veíamos", "we watched"], ["veiamos", "we watched"], ["veíais", "you all watched"], ["veían", "they watched"], ["veian", "they watched"],
  ["había", "there was/there were"], ["habia", "there was/there were"],
  ["hablaba", "was speaking/used to speak"], ["hablabas", "you spoke"], ["hablábamos", "we spoke"], ["hablabamos", "we spoke"], ["hablaban", "they spoke"],
  ["comía", "was eating/used to eat"], ["comia", "was eating/used to eat"], ["comías", "you ate"], ["comias", "you ate"], ["comíamos", "we ate"], ["comiamos", "we ate"], ["comían", "they ate"], ["comian", "they ate"],
  ["vivía", "was living/used to live"], ["vivia", "was living/used to live"], ["vivías", "you lived"], ["vivias", "you lived"], ["vivíamos", "we lived"], ["viviamos", "we lived"], ["vivían", "they lived"], ["vivian", "they lived"],
  ["tenía", "had/used to have"], ["tenia", "had/used to have"], ["tenías", "you had"], ["tenias", "you had"], ["teníamos", "we had"], ["teniamos", "we had"], ["tenían", "they had"], ["tenian", "they had"],
  ["hacía", "was making/used to do"], ["hacia", "was making/used to do"], ["hacías", "you made"], ["hacias", "you made"], ["hacíamos", "we made"], ["haciamos", "we made"], ["hacían", "they made"], ["hacian", "they made"],
  ["jugaba", "was playing/used to play"], ["jugabas", "you played"], ["jugábamos", "we played"], ["jugabamos", "we played"], ["jugaban", "they played"],
  ["estudiaba", "was studying/used to study"], ["estudiabas", "you studied"], ["estudiábamos", "we studied"], ["estudiabamos", "we studied"], ["estudiaban", "they studied"],
  ["usaba", "was using/used to use"], ["usabas", "you used"], ["usábamos", "we used"], ["usabamos", "we used"], ["usaban", "they used"],
  ["miraba", "was watching/used to watch"], ["mirabas", "you watched"], ["mirábamos", "we watched"], ["mirabamos", "we watched"], ["miraban", "they watched"],
  ["chateaba", "was chatting/used to chat"], ["chateabas", "you chatted"], ["chateábamos", "we chatted"], ["chateabamos", "we chatted"], ["chateaban", "they chatted"],
  ["escuchaba", "was listening/used to listen"], ["escuchabas", "you listened"], ["escuchábamos", "we listened"], ["escuchabamos", "we listened"], ["escuchaban", "they listened"],
  ["gustaba", "liked/used to like"], ["gustaban", "liked/used to like"],
  ["encantaba", "loved/used to love"], ["encantaban", "loved/used to love"],
  // Imperfect Verbs & Unit 5 Sentence Tokens
  ["alquilaba", "was renting/used to rent"], ["alquilábamos", "we rented/used to rent"], ["alquiló", "rented"], ["alquilaron", "they rented"], ["alquilan", "they rent"],
  ["animado", "animated"], ["animados", "animated/cartoons"], ["animales", "animals"], ["animal", "animal"],
  ["anterior", "previous"], ["antes", "before"], ["apaga", "turns off"], ["apagamos", "we turn off"], ["apagar", "to turn off"],
  ["aplicaciones", "applications/apps"], ["aquellos", "those (past)"], ["aquellas", "those (past)"], ["atari", "Atari"],
  ["atiende", "attends to/cares for"], ["atender", "to care for/attend"], ["años", "years"], ["año", "year"],
  ["bibliotecas", "libraries"], ["bicicleta", "bicycle"], ["bomberos", "firefighters"], ["bombera", "firefighter"], ["bombero", "firefighter"],
  ["busca", "searches for"], ["buscan", "search for"], ["chatea", "chats online"], ["chateo", "I chat online"], ["chateé", "I chatted online"],
  ["completo", "complete/full"], ["conoce", "knows/meets"], ["conozco", "I know/meet"], ["contaba", "was telling/used to tell"],
  ["contestó", "answered"], ["contestaron", "they answered"], ["contraseña", "password"], ["contó", "told"],
  ["corro", "I run"], ["crea", "creates"], ["cuenta", "account"], ["deportista", "athlete"],
  ["descarga", "downloads"], ["descargamos", "we download"], ["descargó", "downloaded"], ["dibujos", "drawings/cartoons"],
  ["disfrutamos", "we enjoy"], ["disfruto", "I enjoy"], ["durante", "during"], ["electrónico", "electronic"],
  ["enfermera", "nurse"], ["enfermero", "nurse"], ["escucha", "listens to"], ["escuchas", "you listen to"], ["escucho", "I listen to"],
  ["ese", "that (masc.)"], ["esa", "that (fem.)"], ["esperaban", "were waiting"], ["esperó", "waited"], ["este", "this (masc.)"],
  ["estudia", "studies"], ["estudiantes", "students"], ["frío", "cold"], ["frio", "cold"], ["funciona", "functions/works"],
  ["generosa", "generous"], ["generoso", "generous"], ["graba", "records"], ["graban", "record"], ["historias", "stories"],
  ["hubo", "there was (completed)"], ["impresos", "printed"], ["impreso", "printed"], ["información", "information"], ["informacion", "information"],
  ["instantánea", "instant"], ["instantanea", "instant"], ["instrumentos", "instruments"], ["internet", "internet"],
  ["jugamos", "we played"], ["jóvenes", "youth/young people"], ["jovenes", "youth/young people"], ["joven", "young person"],
  ["lee", "reads"], ["leo", "I read"], ["libros", "books"], ["llamada", "phone call"], ["llamaron", "they called"], ["llamó", "called"],
  ["mensaje", "message"], ["mensajería", "messaging"], ["mensajeria", "messaging"], ["miedo", "fear"], ["mientras", "while"],
  ["mira", "watches/looks at"], ["miran", "watch/look at"], ["montaba", "was riding/used to ride"], ["montó", "rode"],
  ["moreno", "Moreno"], ["médica", "physician/doctor (female)"], ["médico", "physician/doctor"], ["móvil", "mobile/cell phone"], ["movil", "mobile/cell phone"], ["móviles", "mobile/cell phones"], ["moviles", "mobile/cell phones"],
  ["novelas", "novels"], ["oscuridad", "darkness"], ["otras", "other/others"], ["otros", "others"],
  ["paciencia", "patience"], ["pantalla", "screen"], ["pantallas", "screens"], ["pasaba", "spent time/used to spend"],
  ["pasajeros", "passengers"], ["pastelera", "pastry chef"], ["pastelero", "pastry chef"], ["películas", "movies"], ["peliculas", "movies"],
  ["policías", "police officers"], ["policias", "police officers"], ["premios", "awards"], ["prepara", "prepares"],
  ["profesional", "professional"], ["quedamos", "we stayed"], ["quedábamos", "we used to stay"], ["quedabamos", "we used to stay"],
  ["redes", "networks"], ["rita", "Rita"], ["romántica", "romantic"], ["romantica", "romantic"], ["romántico", "romantic"], ["romantico", "romantic"],
  ["salía", "was leaving/departing"], ["salia", "was leaving/departing"], ["segura", "secure/safe"], ["seguro", "secure/safe"],
  ["sitio", "site/website"], ["sitios", "sites/websites"], ["social", "social"], ["sociales", "social"], ["suben", "upload/go up"],
  ["tanta", "as much (fem.)"], ["tantos", "as many (masc.)"], ["tantas", "as many (fem.)"], ["tecnología", "technology"], ["tecnologia", "technology"],
  ["teléfonos", "telephones/phones"], ["telefonos", "telephones/phones"], ["tenéis", "you all have"], ["teneis", "you all have"],
  ["tiempos", "times/days"], ["toda", "all/whole"], ["todos", "all/everyone"], ["táctil", "touch/tactile"], ["tactil", "touch/tactile"],
  ["usa", "uses"], ["usuario", "user"], ["usó", "used"], ["uso", "I use / used"],
  ["valientes", "brave"], ["valiente", "brave"], ["ve", "sees/watches"], ["ven", "see/watch"],
  ["veranos", "summers"], ["versión", "version"], ["version", "version"], ["videos", "videos"], ["web", "web"],
  ["útil", "useful"], ["util", "useful"], ["actrices", "actresses"], ["actriz", "actress"],

  // Present verbs common in 101/102
  ["voy", "I go"], ["vas", "you go"], ["va", "goes"], ["vamos", "we go"], ["van", "they go"],
  ["compro", "I buy"], ["compra", "buys"], ["compran", "they buy"],
  ["cuesta", "costs"], ["cuestan", "cost"], ["pago", "I pay"], ["paga", "pays"],
  ["quiero", "I want"], ["quieres", "you want"], ["quiere", "wants"], ["queremos", "we want"], ["quieren", "they want"],
  ["prefiero", "I prefer"], ["prefiere", "prefers"], ["preferimos", "we prefer"],
  ["tengo", "I have"], ["tienes", "you have"], ["tiene", "has"], ["tenemos", "we have"], ["tienen", "they have"],
  ["soy", "I am"], ["eres", "you are"], ["es", "is"], ["somos", "we are"], ["son", "they are"],
  ["estoy", "I am"], ["estás", "you are"], ["estas", "you are"], ["está", "is"], ["esta", "is"], ["estamos", "we are"], ["están", "are"], ["estan", "are"],
  ["hay", "there is/are"], ["pienso", "I think"], ["piensa", "thinks"], ["pensamos", "we think"],

  // Clothing & Accessories
  ["blusa", "blouse"], ["blusas", "blouses"],
  ["camisa", "shirt"], ["camisas", "shirts"],
  ["camiseta", "t-shirt"], ["camisetas", "t-shirts"],
  ["falda", "skirt"], ["faldas", "skirts"],
  ["vestido", "dress"], ["vestidos", "dresses"],
  ["pantalón", "pants"], ["pantalon", "pants"], ["pantalones", "pants"],
  ["jeans", "jeans"], ["vaqueros", "jeans"],
  ["suéter", "sweater"], ["sueter", "sweater"], ["suéteres", "sweaters"],
  ["chaqueta", "jacket"], ["chaquetas", "jackets"],
  ["abrigo", "coat"], ["abrigos", "coats"],
  ["traje", "suit"], ["trajes", "suits"],
  ["zapatos", "shoes"], ["zapato", "shoe"],
  ["botas", "boots"], ["bota", "boot"],
  ["sandalias", "sandals"], ["sandalia", "sandal"],
  ["tenis", "sneakers"],
  ["calcetines", "socks"], ["calcetín", "sock"], ["calcetin", "sock"],
  ["sombrero", "hat"], ["sombreros", "hats"],
  ["gorra", "cap"], ["gorras", "caps"],
  ["cinturón", "belt"], ["cinturon", "belt"], ["cinturones", "belts"],
  ["corbata", "tie"], ["corbatas", "ties"],
  ["guantes", "gloves"], ["bufanda", "scarf"], ["bufandas", "scarves"],
  ["joyas", "jewelry"], ["joyería", "jewelry"], ["joyeria", "jewelry"],
  ["collar", "necklace"], ["collares", "necklaces"],
  ["pulsera", "bracelet"], ["pulseras", "bracelets"],
  ["anillo", "ring"], ["anillos", "rings"],
  ["aretes", "earrings"], ["pendientes", "earrings"],
  ["reloj", "watch"], ["relojes", "watches"],
  ["bolsa", "bag"], ["bolsas", "bags"], ["bolso", "purse"], ["bolsos", "purses"],
  ["cartera", "wallet"], ["carteras", "wallets"], ["mochila", "backpack"], ["mochilas", "backpacks"],
  ["cuero", "leather"], ["algodón", "cotton"], ["algodon", "cotton"],
  ["lana", "wool"], ["seda", "silk"], ["lino", "linen"],
  ["plata", "silver"], ["oro", "gold"],
  ["recuerdo", "souvenir"], ["recuerdos", "souvenirs"],
  ["artesanía", "handicraft"], ["artesania", "handicraft"], ["artesanías", "handicrafts"], ["artesanias", "handicrafts"],
  ["bordada", "embroidered"], ["bordado", "embroidered"], ["bordadas", "embroidered"], ["bordados", "embroidered"],
  ["descuento", "discount"], ["descuentos", "discounts"],
  ["rebaja", "sale"], ["rebajas", "sales"], ["oferta", "offer"], ["ofertas", "offers"],
  ["precio", "price"], ["precios", "prices"],
  ["dólares", "dollars"], ["dolares", "dollars"], ["pesos", "pesos"],
  ["dinero", "money"], ["efectivo", "cash"],
  ["tarjeta", "card"], ["tarjetas", "cards"],
  ["crédito", "credit"], ["credito", "credit"], ["débito", "debit"], ["debito", "debit"],

  // Places
  ["mercado", "market"], ["mercados", "markets"],
  ["tienda", "store"], ["tiendas", "stores"],
  ["centro", "center"], ["comercial", "mall"],
  ["plaza", "plaza"], ["plazas", "plazas"],
  ["supermercado", "supermarket"], ["supermercados", "supermarkets"],
  ["puesto", "stall"], ["puestos", "stalls"], ["tianguis", "street market"],
  ["restaurante", "restaurant"], ["restaurantes", "restaurants"],
  ["cafetería", "cafeteria"], ["cafeteria", "cafeteria"], ["café", "cafe"], ["cafe", "cafe"],
  ["panadería", "bakery"], ["farmacia", "pharmacy"], ["biblioteca", "library"],
  ["parque", "park"], ["playa", "beach"], ["museo", "museum"], ["hotel", "hotel"],
  ["calle", "street"], ["ciudad", "city"], ["pueblo", "town"], ["casa", "house"],

  // Food & Drinks
  ["tacos", "tacos"], ["taco", "taco"], ["pescado", "fish"], ["carne", "meat"], ["pollo", "chicken"],
  ["churros", "churros"], ["churro", "churro"],
  ["empanadas", "empanadas"], ["empanada", "empanada"],
  ["tamales", "tamales"], ["tamal", "tamale"],
  ["quesadillas", "quesadillas"], ["quesadilla", "quesadilla"],
  ["salsa", "salsa"], ["guacamole", "guacamole"], ["tortillas", "tortillas"],
  ["arroz", "rice"], ["frijoles", "beans"],
  ["fruta", "fruit"], ["frutas", "fruits"], ["verdura", "vegetable"], ["verduras", "vegetables"],
  ["manzana", "apple"], ["manzanas", "apples"], ["plátano", "banana"], ["platano", "banana"], ["plátanos", "bananas"],
  ["naranja", "orange"], ["naranjas", "oranges"],
  ["pan", "bread"], ["queso", "cheese"], ["agua", "water"], ["leche", "milk"],
  ["jugo", "juice"], ["refresco", "soda"], ["cerveza", "beer"], ["vino", "wine"],
  ["té", "tea"], ["te", "tea"], ["café", "coffee"], ["cafe", "coffee"],
  ["dulces", "candies"], ["dulce", "candy"], ["helado", "ice cream"],
  ["postre", "dessert"], ["postres", "desserts"],
  ["comida", "food"], ["bebida", "drink"], ["bebidas", "drinks"],

  // Family & People
  ["mamá", "mom"], ["mama", "mom"], ["madre", "mother"], ["madres", "mothers"],
  ["papá", "dad"], ["papa", "dad"], ["padre", "father"], ["padres", "parents"],
  ["hermano", "brother"], ["hermana", "sister"], ["hermanos", "siblings"], ["hermanas", "sisters"],
  ["hijo", "son"], ["hija", "daughter"], ["hijos", "children"], ["hijas", "daughters"],
  ["abuelo", "grandfather"], ["abuela", "grandmother"], ["abuelos", "grandparents"],
  ["tío", "uncle"], ["tio", "uncle"], ["tía", "aunt"], ["tia", "aunt"], ["tíos", "uncles/aunts"], ["tios", "uncles/aunts"],
  ["primo", "cousin"], ["prima", "cousin"], ["primos", "cousins"], ["primas", "cousins"],
  ["sobrino", "nephew"], ["sobrina", "niece"],
  ["amigo", "friend"], ["amiga", "friend"], ["amigos", "friends"], ["amigas", "friends"],
  ["mejor", "best"], ["mejores", "best"],
  ["novio", "boyfriend"], ["novia", "girlfriend"],
  ["esposo", "husband"], ["esposa", "wife"],
  ["compañero", "classmate"], ["compañera", "classmate"], ["compañeros", "classmates"], ["compañeras", "classmates"],
  ["vecino", "neighbor"], ["vecina", "neighbor"],
  ["familia", "family"], ["gente", "people"], ["persona", "person"], ["personas", "people"],
  ["vendedor", "vendor"], ["vendedora", "vendor"], ["cajero", "cashier"], ["cajera", "cashier"],
  ["dependiente", "store clerk"], ["dependienta", "store clerk"], ["dependientes", "store clerks"], ["dependientas", "store clerks"],
  ["chico", "boy"], ["chica", "girl"], ["chicos", "boys"], ["chicas", "girls"],
  ["niño", "child"], ["niña", "child"], ["niños", "children"], ["niñas", "children"],
  ["hombre", "man"], ["hombres", "men"], ["mujer", "woman"], ["mujeres", "women"],
  ["señor", "Mr."], ["señora", "Mrs."], ["señorita", "Miss"],
  ["solo", "alone"], ["sola", "alone"], ["solos", "alone"], ["solas", "alone"],

  // Adjectives & Feelings
  ["contento", "happy"], ["contenta", "happy"], ["contentos", "happy"], ["contentas", "happy"],
  ["feliz", "happy"], ["felices", "happy"], ["alegre", "cheerful"], ["alegres", "cheerful"],
  ["emocionado", "excited"], ["emocionada", "excited"], ["emocionados", "excited"], ["emocionadas", "excited"],
  ["cansado", "tired"], ["cansada", "tired"], ["cansados", "tired"], ["cansadas", "tired"],
  ["relajado", "relaxed"], ["relajada", "relaxed"],
  ["abrumado", "overwhelmed"], ["abrumada", "overwhelmed"],
  ["triste", "sad"], ["tristes", "sad"], ["nervioso", "nervous"], ["nerviosa", "nervous"],
  ["enojado", "angry"], ["enojada", "angry"], ["preocupado", "worried"], ["preocupada", "worried"],
  ["maravilloso", "wonderful"], ["maravillosa", "wonderful"], ["maravillosos", "wonderful"], ["maravillosas", "wonderful"],
  ["divertido", "fun"], ["divertida", "fun"], ["divertidos", "fun"], ["divertidas", "fun"],
  ["amable", "friendly"], ["amables", "friendly"], ["simpático", "nice"], ["simpatico", "nice"], ["simpática", "nice"], ["simpatica", "nice"],
  ["fascinante", "fascinating"], ["fascinantes", "fascinating"],
  ["increíble", "incredible"], ["increible", "incredible"],
  ["inolvidable", "unforgettable"], ["inolvidables", "unforgettable"],
  ["delicioso", "delicious"], ["deliciosa", "delicious"], ["deliciosos", "delicious"], ["deliciosas", "delicious"],
  ["rico", "delicious"], ["rica", "delicious"], ["ricos", "delicious"], ["ricas", "delicious"],
  ["riquísimo", "super tasty"], ["riquisimo", "super tasty"], ["riquísima", "super tasty"], ["riquisima", "super tasty"],
  ["sabroso", "tasty"], ["sabrosa", "tasty"],
  ["caro", "expensive"], ["cara", "expensive"], ["caros", "expensive"], ["caras", "expensive"],
  ["barato", "cheap"], ["barata", "cheap"], ["baratos", "cheap"], ["baratas", "cheap"],
  ["económico", "budget-friendly"], ["economico", "budget-friendly"], ["económica", "budget-friendly"], ["economica", "budget-friendly"],
  ["bonito", "pretty"], ["bonita", "pretty"], ["bonitos", "pretty"], ["bonitas", "pretty"],
  ["hermoso", "beautiful"], ["hermosa", "beautiful"], ["hermosos", "beautiful"], ["hermosas", "beautiful"],
  ["lindo", "cute"], ["linda", "cute"], ["lindos", "cute"], ["lindas", "cute"],
  ["feo", "ugly"], ["fea", "ugly"],
  ["grande", "big"], ["grandes", "big"],
  ["pequeño", "small"], ["pequeña", "small"], ["pequeños", "small"], ["pequeñas", "small"],
  ["chico", "small"], ["chica", "small"],
  ["nuevo", "new"], ["nueva", "new"], ["nuevos", "new"], ["nuevas", "new"],
  ["viejo", "old"], ["vieja", "old"], ["viejos", "old"], ["viejas", "old"],
  ["antiguo", "antique"], ["antigua", "antique"], ["antiguos", "antique"], ["antiguas", "antique"],
  ["cómodo", "comfortable"], ["comodo", "comfortable"], ["cómoda", "comfortable"], ["comoda", "comfortable"], ["cómodos", "comfortable"], ["comodos", "comfortable"],
  ["apretado", "tight"], ["apretada", "tight"], ["ancho", "loose"], ["ancha", "loose"],
  ["elegante", "elegant"], ["elegantes", "elegant"],
  ["moderno", "modern"], ["moderna", "modern"],
  ["típico", "typical"], ["tipico", "typical"], ["típica", "typical"], ["tipica", "typical"],
  ["tradicional", "traditional"], ["tradicionales", "traditional"],
  ["fácil", "easy"], ["facil", "easy"], ["difícil", "difficult"], ["dificil", "difficult"],
  ["interesante", "interesting"], ["interesantes", "interesting"],
  ["aburrido", "boring"], ["aburrida", "boring"],
  ["bueno", "good"], ["buena", "good"], ["buenos", "good"], ["buenas", "good"],
  ["malo", "bad"], ["mala", "bad"], ["malos", "bad"], ["malas", "bad"],

  // Colors
  ["rojo", "red"], ["roja", "red"], ["rojos", "red"], ["rojas", "red"],
  ["azul", "blue"], ["azules", "blue"],
  ["verde", "green"], ["verdes", "green"],
  ["amarillo", "yellow"], ["amarilla", "yellow"], ["amarillos", "yellow"], ["amarillas", "yellow"],
  ["blanco", "white"], ["blanca", "white"], ["blancos", "white"], ["blancas", "white"],
  ["negro", "black"], ["negra", "black"], ["negros", "black"], ["negras", "black"],
  ["gris", "gray"], ["grises", "gray"],
  ["marrón", "brown"], ["marron", "brown"],
  ["morado", "purple"], ["morada", "purple"],
  ["rosado", "pink"], ["rosada", "pink"], ["rosa", "pink"],
  ["naranja", "orange"], ["anaranjado", "orange"], ["anaranjada", "orange"],
  ["claro", "light"], ["clara", "light"], ["oscuro", "dark"], ["oscura", "dark"],

  // Connectors, Time & Adverbs
  ["y", "and"], ["e", "and"], ["o", "or"], ["u", "or"],
  ["pero", "but"], ["porque", "because"], ["aunque", "although"],
  ["también", "also"], ["tambien", "also"], ["tampoco", "neither"],
  ["ayer", "yesterday"], ["anteayer", "day before yesterday"], ["hoy", "today"], ["anoche", "last night"], ["mañana", "tomorrow"],
  ["ahora", "now"], ["después", "afterwards"], ["despues", "afterwards"], ["luego", "then"], ["entonces", "then"],
  ["primero", "first"], ["finalmente", "finally"], ["siempre", "always"], ["nunca", "never"], ["jamás", "never"], ["jamas", "never"],
  ["mucho", "a lot"], ["mucha", "a lot of"], ["muchos", "many"], ["muchas", "many"],
  ["poco", "a little"], ["poca", "little"], ["pocos", "few"], ["pocas", "few"],
  ["muy", "very"], ["bastante", "quite"], ["demasiado", "too much"], ["tan", "so"], ["tanto", "so much"],
  ["más", "more"], ["mas", "more"], ["menos", "less"],
  ["nada", "nothing"], ["algo", "something"], ["nadie", "nobody"], ["alguien", "someone"],
  ["todo", "everything"], ["todos", "all"], ["todas", "all"],
  ["aquí", "here"], ["aqui", "here"], ["allí", "there"], ["alli", "there"], ["allá", "over there"], ["alla", "over there"],
  ["cerca", "close"], ["lejos", "far"], ["bien", "well"], ["mal", "badly"],
  ["con", "with"], ["sin", "without"], ["para", "for"], ["por", "for/by"], ["de", "of"], ["en", "in"], ["a", "to"], ["al", "to the"], ["del", "of the"],
  ["un", "a"], ["una", "a"], ["unos", "some"], ["unas", "some"],
  ["el", "the"], ["la", "the"], ["los", "the"], ["las", "the"],
  ["mi", "my"], ["mis", "my"], ["tu", "your"], ["tus", "your"],
  ["su", "his/her/their"], ["sus", "their"], ["nuestro", "our"], ["nuestra", "our"], ["nuestros", "our"], ["nuestras", "our"],
  ["yo", "I"], ["tú", "you"], ["tu", "your"], ["él", "he"], ["ella", "she"], ["usted", "you"],
  ["nosotros", "we"], ["nosotras", "we"], ["ellos", "they"], ["ellas", "they"], ["ustedes", "you all"],
  ["me", "myself"], ["te", "yourself"], ["se", "himself/herself"], ["nos", "ourselves"],
  ["sí", "yes"], ["si", "yes"], ["no", "no"], ["que", "that"], ["qué", "what"], ["que", "what"], ["quién", "who"], ["quien", "who"],
  ["dónde", "where"], ["donde", "where"], ["cuándo", "when"], ["cuando", "when"], ["cómo", "how"], ["como", "how/as"],

  // Unit 3 Shopping, Chores & Preterite Vocabulary / Forms
  ["lavamos", "we washed"], ["platos", "dishes"], ["limpiaron", "they cleaned"], ["sequé", "I dried"], ["seque", "I dried"],
  ["sacó", "took out"], ["saco", "took out"], ["basura", "trash"], ["contenedor", "bin"], ["debes", "you should"],
  ["barrer", "to sweep"], ["piso", "floor"], ["barrerlo", "to sweep it"], ["dejó", "left/dropped off"], ["dejo", "left/dropped off"],
  ["dejé", "I left"], ["deje", "I left"], ["sara", "Sara"], ["acompañé", "I accompanied"], ["acompane", "I accompanied"],
  ["camarero", "waiter"], ["cliente", "customer"], ["salmón", "salmon"], ["salmon", "salmon"], ["frescas", "fresh"], ["fresco", "fresh"],
  ["cinta", "measuring tape"], ["métrica", "metric"], ["metrica", "metric"], ["horas", "hours"], ["rebajada", "discounted"],
  ["rebajado", "discounted"], ["buzón", "mailbox"], ["buzon", "mailbox"], ["correos", "post office"], ["crucé", "I crossed"],
  ["cruce", "I crossed"], ["cuidado", "care/careful"], ["empecé", "I started"], ["empece", "I started"], ["cenar", "to have dinner"],
  ["leyó", "read"], ["leyo", "read"], ["periódico", "newspaper"], ["periodico", "newspaper"], ["noticias", "news"],
  ["oímos", "we heard"], ["oimos", "we heard"], ["huevos", "eggs"], ["central", "central"], ["entrega", "delivery"],
  ["urgente", "urgent"], ["paquete", "package"], ["separamos", "we separated"], ["reciclaje", "recycling"], ["limpios", "clean"],
  ["tintorería", "dry cleaner"], ["tintoreria", "dry cleaner"], ["aspiradora", "vacuum"], ["zapatería", "shoe store"], ["zapateria", "shoe store"],
  ["quitamos", "we took off"], ["quité", "I took off"], ["quite", "I took off"], ["quitó", "took off"], ["quito", "took off"],
  ["quitaron", "they took off"], ["sucias", "dirty"], ["entrada", "entrance"], ["vistió", "got dressed"], ["vistio", "got dressed"],
  ["vistieron", "they dressed"], ["moda", "fashion"], ["terminar", "to finish"], ["quehaceres", "chores"], ["olvidó", "forgot"],
  ["olvido", "forgot"], ["olvidaron", "they forgot"], ["estaba", "was"], ["estos", "these"], ["mezclilla", "denim"],
  ["quedan", "fit"], ["apretados", "tight"], ["apretado", "tight"], ["apretada", "tight"], ["mediana", "medium"], ["mediano", "medium"],
  ["marca", "brand"], ["empleada", "employee/clerk"], ["empleado", "employee/clerk"], ["color", "color"], ["guardó", "stored/put away"],
  ["guardo", "stored/put away"], ["registradora", "cash register"], ["anchos", "loose/wide"], ["ancho", "loose/wide"], ["anchas", "loose/wide"],
  ["latas", "cans"], ["lata", "can"], ["atún", "tuna"], ["atun", "tuna"], ["frascos", "jars"], ["frasco", "jar"],
  ["mermelada", "jam"], ["medio", "half"], ["kilo", "kilo"], ["botellas", "bottles"], ["botella", "bottle"], ["aceite", "oil"],
  ["oliva", "olive"], ["último", "last/top"], ["ultimo", "last/top"], ["última", "last/top"], ["ultima", "last/top"],
  ["llenó", "filled out"], ["lleno", "filled out"], ["formulario", "form"], ["descuento", "discount"], ["especial", "special"],
  ["escribí", "I wrote"], ["escribi", "I wrote"], ["ensayo", "essay"], ["largo", "long"], ["entregué", "I turned in"],
  ["entregue", "I turned in"], ["composición", "composition"], ["composicion", "composition"], ["tiempo", "time"], ["cortó", "cut/mowed"],
  ["corto", "cut/mowed"], ["césped", "lawn"], ["cesped", "lawn"], ["sacudió", "dusted"], ["sacudio", "dusted"], ["polvo", "dust"],
  ["muebles", "furniture"], ["banco", "bank"], ["deposité", "I deposited"], ["deposite", "I deposited"], ["cheque", "check"],
  ["antes", "before"], ["devolver", "to return"], ["libros", "books"], ["cartera", "wallet/purse"], ["bolsa", "bag"],
  ["devolví", "I returned"], ["devolvi", "I returned"], ["devolvieron", "they returned"], ["entendió", "understood"], ["entendio", "understood"],
  ["repitió", "repeated"], ["repitio", "repeated"], ["repitieron", "they repeated"], ["siguió", "followed"], ["siguio", "followed"],
  ["siguieron", "they followed"], ["creyeron", "they believed"],
  ["lavé", "I washed"], ["lave", "I washed"], ["lavan", "they wash"], ["lavo", "I wash"],
  ["barrió", "swept"], ["barrio", "swept"], ["barres", "you sweep"], ["barre", "sweeps"], ["barrieron", "they swept"],
  ["barrerla", "to sweep it (f)"], ["barrerle", "to sweep to him/her"], ["barrerlos", "to sweep them (m)"],
  ["limpia", "cleans"], ["limpió", "cleaned"], ["limpio", "clean/cleaned"],
  ["pagas", "you pay"], ["pagé", "paid (incorrect)"],
  ["servió", "served (incorrect)"], ["sirve", "serves"],
  ["pedió", "ordered (incorrect)"], ["pide", "orders"],
  ["medieron", "measured (incorrect)"], ["miden", "they measure"],
  ["dormió", "slept (incorrect)"], ["duerme", "sleeps"],
  ["preferió", "preferred (incorrect)"],
  ["buscé", "looked for (incorrect)"],
  ["cruzé", "crossed (incorrect)"], ["cruzó", "crossed"], ["cruzo", "crossed"],
  ["empezé", "started (incorrect)"], ["empezó", "started"], ["empiezo", "I start"],
  ["leió", "read (incorrect)"],
  ["creieron", "believed (incorrect)"], ["creen", "they believe"],
  ["oemos", "we hear (incorrect)"], ["oyen", "they hear"],
  ["da", "gives"], ["prueba", "tests/tries"], ["vestidor", "dressing room"],
  ["separan", "they separate"], ["pasa", "passes/vacuums"],
  ["vestió", "dressed (incorrect)"], ["vestieron", "dressed (incorrect)"],
  ["otro", "other"], ["estaban", "were"], ["queda", "fits/remains"],
  ["guarda", "stores/puts away"], ["guardaron", "they stored"],
  ["media", "half/average"], ["llena", "fills"], ["llenaron", "they filled"],
  ["entregé", "turned in (incorrect)"], ["escribió", "wrote"], ["escribio", "wrote"],
  ["corta", "cuts/mows"], ["sacude", "dusts"], ["deposita", "deposits"],

  // Unit 6 & 7 Celebrations, Aspect, Traditions, Emotions & Stative Verbs
  ["celebraron", "they celebrated"], ["celebraban", "they used to celebrate"], ["celebramos", "we celebrated"], ["celebrábamos", "we used to celebrate"], ["celebró", "celebrated"], ["celebraba", "used to celebrate"],
  ["invitado", "guest"], ["decoramos", "we decorated"], ["decoraba", "was decorating"], ["decoré", "I decorated"], ["decoraron", "they decorated"],
  ["salón", "hall/venue"], ["fiestas", "parties"], ["vela", "candle"], ["rompieron", "they broke"], ["rompían", "they used to break"],
  ["recogieron", "they picked up"], ["recogí", "I picked up"], ["recogía", "was picking up"], ["escogía", "used to choose"], ["traían", "used to bring"],
  ["niñez", "childhood"], ["divertíamos", "we used to have fun"], ["divertimos", "we had fun"], ["bailaba", "was dancing"], ["bailó", "danced"], ["bailando", "dancing"],
  ["llegaba", "was arriving"], ["llegábamos", "we were arriving"], ["llegaban", "they were arriving"], ["banda", "band"],
  ["tocaba", "was playing"], ["tocó", "played"], ["tocaron", "they played"], ["tocaban", "they were playing"],
  ["sentían", "they felt"], ["sentía", "felt"], ["nostálgicos", "nostalgic"], ["tomaban", "they were drinking/taking"], ["adultos", "adults"], ["bebían", "they were drinking"],
  ["cortamos", "we cut"], ["cortábamos", "we were cutting"], ["cortando", "cutting"], ["buen", "good"], ["repente", "suddenly"], ["llover", "to rain"],
  ["empezaba", "was starting"], ["empezaron", "they started"], ["empezaban", "they were starting"], ["casaron", "they got married"], ["casaban", "they were getting married"],
  ["comenzó", "began"], ["comenzaba", "was beginning"], ["salvó", "saved"], ["salvaba", "was saving"], ["levantó", "lifted"], ["levantaba", "was lifting"], ["levantaron", "they lifted"], ["levantaban", "they were lifting"],
  ["pasado", "last/past"], ["pronto", "suddenly/soon"], ["melones", "melons"], ["cayeron", "they fell"], ["caían", "they were falling"], ["cayó", "fell"], ["caía", "was falling"], ["cayera", "fell (subj.)"],
  ["poniendo", "putting"], ["ponía", "was putting"], ["hasta", "until"], ["expliqué", "I explained"], ["explicaba", "was explaining"],
  ["fuegos", "fireworks/fires"], ["artificiales", "artificial"], ["besaron", "they kissed"], ["besaban", "they were kissing"],
  ["fijé", "I noticed"], ["fijaba", "was noticing"], ["sorpresa", "surprise"], ["cumplí", "I turned (age)"], ["cumplía", "was turning (age)"],
  ["rebeca", "Rebeca"], ["elena", "Elena"], ["marcos", "Marcos"], ["vestía", "was dressing"], ["escucharon", "they heard"], ["escuchó", "heard"],
  ["envié", "I sent"], ["enviaba", "was sending"], ["muchísimo", "very much"], ["gritaron", "they shouted"], ["gritaban", "they were shouting"], ["gritó", "shouted"], ["gritaba", "was shouting"],
  ["giró", "twirled/spun"], ["giraba", "was twirling"], ["lentamente", "slowly"], ["aplaudían", "were applauding"], ["aplaudieron", "they applauded"], ["entusiasmo", "enthusiasm"],
  ["sonó", "rang/sounded"], ["sonaba", "was ringing"], ["estábamos", "we were"], ["corriendo", "running"],
  ["brindamos", "we toasted"], ["brindábamos", "we were toasting"], ["fríos", "cold"], ["abrimos", "we opened"], ["abríamos", "we were opening"],
  ["sobre", "about/on"], ["músicos", "musicians"], ["canción", "song"], ["favorita", "favorite"], ["otra", "other/another"],
  ["santo", "saint"], ["familiar", "family (adj.)"], ["familiares", "family (pl.)"], ["delante", "in front of"], ["ceremonia", "ceremony"],
  ["mismo", "same"], ["preparabas", "you were preparing"], ["preparaste", "you prepared"], ["ladrona", "thief (f)"],
  ["escapó", "escaped"], ["escapaba", "was escaping"], ["rápidamente", "quickly"], ["policía", "police"],
  ["asistí", "I attended"], ["asistía", "was attending"], ["asistir", "to attend"], ["apagó", "turned off"], ["apagaba", "was turning off"], ["luces", "lights"],
  ["rotos", "broken"], ["limpié", "I cleaned"], ["limpiaba", "was cleaning"],
  ["dejaron", "they left"], ["dejaban", "they were leaving"], ["herencia", "heritage"], ["cultural", "cultural"], ["medianoche", "midnight"],
  ["disfraza", "dresses up"], ["disfrazó", "dressed up"], ["disfrazábamos", "we used to dress up"], ["disfrazamos", "we dressed up"], ["brujas", "witches"],
  ["conmemora", "commemorates"], ["conmemoran", "they commemorate"], ["tradiciones", "traditions"], ["heredamos", "we inherited"], ["heredábamos", "we used to inherit"],
  ["costumbres", "customs"], ["creencias", "beliefs"], ["muertos", "dead"], ["recuerda", "remembers"], ["recuerdan", "they remember"], ["recordaba", "used to remember"], ["recordó", "remembered"],
  ["ya", "already"], ["fallecieron", "they passed away"], ["dábamos", "we used to give"], ["invitar", "to invite"], ["san", "Saint"], ["patricio", "Patrick"],
  ["aburría", "was bored"], ["aburrió", "got bored"], ["aburrían", "were bored"], ["baile", "dance"], ["hambre", "hunger"], ["calor", "heat"],
  ["centroamérica", "Central America"], ["vivimos", "we lived"], ["conocía", "knew/was familiar with"], ["conocí", "I met"], ["conoció", "met"],
  ["sabía", "knew"], ["supe", "I found out"], ["sé", "I know"], ["supo", "found out"], ["eso", "that"], ["accidente", "accident"], ["habrá", "there will be"],
  ["quería", "wanted"], ["querían", "they wanted"], ["querrá", "will want"], ["fin", "end"], ["podía", "could"], ["puede", "can"], ["podían", "they could"],
  ["inviernos", "winters"], ["independencia", "independence"], ["reflejan", "they reflect"], ["refleja", "reflects"], ["reflejó", "reflected"],
  ["olvidaba", "was forgetting"], ["olvidé", "I forgot"], ["sorprendieron", "they were surprised"], ["sorprendían", "they were surprised (imp.)"],
  ["festejó", "celebrated"], ["festejaba", "was celebrating"], ["alegría", "joy"], ["mexicana", "Mexican (f)"], ["valores", "values"], ["pueblos", "towns/peoples"],
  ["feriado", "holiday"], ["leyendas", "legends"], ["local", "local"], ["encendimos", "we lit"], ["encendíamos", "we were lighting"],
  ["valioso", "valuable (m)"], ["valiosa", "valuable (f)"], ["fortalece", "strengthens"], ["fortaleció", "strengthened"], ["turistas", "tourists"], ["compraban", "were buying"],
  ["anual", "annual"], ["alegraron", "became happy"], ["alegraban", "were becoming happy"], ["director", "director"], ["enojó", "got angry"], ["enojaba", "was getting angry"],
  ["frustré", "I got frustrated"], ["frustraba", "was getting frustrated"], ["palabras", "words"], ["poema", "poem"], ["asustó", "got scared"], ["asustaba", "was getting scared"],
  ["ruido", "noise"], ["fuerte", "loud/strong"], ["principio", "beginning"], ["sed", "thirst"], ["sueño", "sleep/sleepiness"], ["esperar", "to wait"],
  ["suerte", "luck"], ["esquina", "corner"], ["verdad", "truth"], ["alcalde", "mayor"], ["primera", "first"], ["espectacular", "spectacular"],
  ["hubieron", "there were (incorrect)"], ["intentaron", "they tried"], ["intentaban", "were trying"], ["intentó", "tried"], ["intentaba", "was trying"],
  ["final", "end"], ["entrar", "to enter"], ["convencer", "to convince"], ["logré", "I managed to"], ["narración", "narration"], ["completa", "complete"],
  ["conmemoramos", "we commemorate"], ["conmemoraron", "they commemorated"],

  // Site-wide Units 1, 2, 4 & Stage 8 Gran Final Tokens
  ["come", "eats"], ["almuerzan", "they eat lunch"], ["hace", "does/makes"], ["hago", "I do/make"], ["maestro", "teacher"],
  ["enseña", "teaches"], ["enseño", "I teach"], ["habla", "speaks"], ["hablo", "I speak"], ["hablan", "they speak"], ["hablamos", "we spoke/speak"],
  ["gusta", "is pleasing"], ["gustan", "are pleasing"], ["domingos", "Sundays"], ["leen", "they read"], ["respuesta", "answer"],
  ["sabe", "knows"], ["conocemos", "we know"], ["profesora", "female professor"], ["sabemos", "we know"], ["conocen", "they know"],
  ["duermes", "you sleep"], ["noches", "nights"], ["explica", "explains"], ["lección", "lesson"], ["explico", "I explain"],
  ["comemos", "we eat"], ["juntos", "together"], ["junto", "together (sg.)"], ["comen", "they eat"], ["pueden", "they can"], ["puedo", "I can"],
  ["salgo", "I go out"], ["fines", "ends (weekends)"], ["semana", "week"], ["sale", "goes out/leaves"], ["fría", "cold (f)"],
  ["decimos", "we say"], ["decen", "say (incorrect)"], ["dices", "you say"], ["toma", "takes/drinks"], ["juegan", "they play"], ["juega", "plays"],
  ["pongo", "I put"], ["pone", "puts"], ["ayuda", "helps"], ["pede", "asks (incorrect)"], ["pido", "I ask/order"], ["compras", "shopping/purchases"],
  ["almorzamos", "we eat lunch"], ["entienden", "they understand"], ["gramática", "grammar"], ["entiende", "understands"],
  ["hamburguesa", "hamburger"], ["fritas", "fried"], ["saben", "they know"], ["conoces", "you know"], ["sabes", "you know"],
  ["empieza", "starts"], ["empiezan", "they start"], ["repite", "repeats"], ["difíciles", "difficult (pl.)"], ["repito", "I repeat"],
  ["lava", "washes"], ["abrazan", "they hug"], ["abraza", "hugs"], ["cepilla", "brushes"], ["cepillan", "they brush"],
  ["ayudamos", "we help"], ["ayudan", "they help"], ["juan", "Juan"], ["duele", "hurts"], ["cabeza", "head"], ["duelen", "hurt (pl.)"],
  ["besan", "they kiss"], ["abrazar", "to hug"], ["reunir", "to gather/meet"], ["reúnen", "they gather"], ["reunimos", "we gather"],
  ["examina", "examines"], ["consultorio", "doctor's office"], ["examino", "I examine"], ["alta", "high/tall (f)"], ["necesito", "I need"],
  ["pastillas", "pills"], ["dolor", "pain"], ["ambulancia", "ambulance"], ["lleva", "carries/takes"], ["emergencias", "emergencies"],
  ["estornuda", "sneezes"], ["polen", "pollen"], ["estornudo", "I sneeze"], ["entrenamiento", "training"], ["rodillas", "knees"],
  ["camina", "walks"], ["lastimó", "hurt/injured"], ["tobillo", "ankle"], ["jugando", "playing"], ["lastima", "hurts/injures"],
  ["ducho", "I shower"], ["tibia", "warm (f)"], ["despierta", "wakes up"], ["visten", "they get dressed"], ["afeita", "shaves"],
  ["desayunar", "to eat breakfast"], ["afeitan", "they shave"], ["temprano", "early"], ["duermen", "they sleep"], ["duermo", "I sleep"],
  ["abrigada", "bundled up (f)"], ["ponen", "they put"], ["informe", "report"], ["termino", "I finish"], ["clínica", "clinic"],
  ["visitar", "to visit"], ["enferma", "sick (f)"], ["visita", "visits"], ["jarabe", "syrup"], ["gracias", "thank you"],
  ["ayudarme", "to help me"], ["medicinas", "medicines"], ["escribimos", "we write"], ["mensajes", "messages"], ["semanas", "weeks"],
  ["escriben", "they write"], ["discuten", "they argue/discuss"], ["política", "politics"], ["apoyan", "they support"], ["momentos", "moments"],
  ["apoya", "supports"], ["menudo", "often (a menudo)"], ["cepillo", "brush/I brush"], ["veces", "times"], ["casi", "almost"],
  ["chequeo", "checkup"], ["acostar", "to put to bed"], ["acostarme", "to go to bed"], ["acuesto", "I go to bed"], ["lavarte", "to wash yourself"],
  ["lavas", "you wash"], ["estudio", "I study"], ["días", "days"], ["conocieron", "they met"], ["despiertas", "you wake up"],
  ["levanta", "gets up"], ["levantan", "they get up"], ["duchamos", "we shower"], ["duchan", "they shower"], ["acuestas", "you go to bed"],
  ["cuento", "story"], ["acuestan", "they go to bed"], ["lavarme", "to wash myself"], ["jabón", "soap"], ["dice", "says"],
  ["medicina", "medicine"], ["digo", "I say"], ["sienten", "they feel"], ["manzanilla", "chamomile"], ["aliviar", "to relieve"],
  ["alivia", "relieves"], ["saludan", "they greet"], ["apretón", "handshake"], ["saluda", "greets"], ["saludarse", "to greet each other"],
  ["cariño", "affection"], ["amor", "love"], ["siente", "feels"], ["vemos", "we see"],
  ["méxico", "Mexico"], ["viajo", "I travel"], ["viajaron", "they traveled"], ["mostró", "showed"], ["muestra", "shows"],
  ["mostraron", "they showed"], ["maletas", "suitcases"], ["embarque", "boarding"], ["agente", "agent"], ["furioso", "furious"],
  ["retraso", "delay"], ["volvió", "became/returned"], ["público", "public/audience"], ["vuelve", "becomes/returns"], ["loco", "crazy"],
  ["truenos", "thunder"], ["ogro", "ogre"], ["famoso", "famous"], ["realicé", "I carried out"], ["error", "mistake"],
  ["realizó", "carried out/fulfilled"], ["escritor", "writer"], ["publicar", "to publish"], ["novela", "novel"], ["subió", "went up/brought up"],
  ["huéspedes", "guests"], ["recepcionista", "receptionist"], ["mandó", "sent"], ["noticia", "news item"], ["dármela", "to give it to me"],
  ["seguridad", "security"], ["darsela", "to give it to her (unaccented)"], ["darle", "to give him/her"], ["darla", "to give it (f)"],
  ["histórica", "historic (f)"], ["andamos", "we walk"], ["andaron", "walked (incorrect)"], ["taxista", "taxi driver"], ["condujo", "drove"],
  ["condució", "drove (incorrect)"], ["conduje", "I drove"], ["condujeron", "they drove"], ["taxi", "taxi"], ["habitación", "room"],
  ["triple", "triple"], ["traemos", "we bring"], ["despegó", "took off"], ["pista", "runway/track"], ["principal", "main"],
  ["despega", "takes off"], ["despegaron", "they took off"], ["billete", "ticket"], ["ida", "one-way/departure"], ["madrid", "Madrid"],
  ["cancelar", "to cancel"], ["reserva", "reservation"], ["españa", "Spain"], ["dicen", "they say"], ["boletos", "tickets"],
  ["encima", "on top"], ["doble", "double"], ["pesadas", "heavy (f pl.)"], ["viajes", "trips/travel"], ["recomendó", "recommended"],
  ["recomienda", "recommends"], ["perdió", "lost"], ["doctora", "female doctor"], ["turista", "tourist"], ["cámara", "camera"],
  ["directora", "female director"], ["proyecto", "project"], ["nacional", "national"], ["boleto", "ticket"], ["dieronme", "gave me (incorrect)"],
  ["explicó", "explained"], ["reglas", "rules"], ["mostróse", "showed (incorrect)"], ["espera", "waiting"], ["facturar", "to check (luggage)"],
  ["equipaje", "luggage"], ["identificación", "identification"], ["viajeros", "travelers"], ["puntual", "on time"], ["dijieron", "said (incorrect)"],
  ["reservación", "reservation"], ["vista", "view"], ["aterrizó", "landed"], ["suavemente", "smoothly"], ["aterrizaron", "they landed"],
  ["aplaudió", "applauded"], ["guía", "guide"], ["turístico", "touristic"], ["directamente", "directly"], ["desde", "from/since"],
  ["hostal", "hostel"], ["preparábamos", "we were preparing"], ["preparamos", "we prepared"], ["buscaba", "was looking for"], ["llevábamos", "we were carrying"],
  ["conocían", "they knew"], ["afuera", "outside"], ["divirtieron", "they had fun"], ["divertían", "they used to have fun"], ["estilo", "style"],
  ["acostaba", "used to go to bed"], ["dormía", "was sleeping"], ["abrazaron", "they hugged"], ["abrazaban", "were hugging"], ["tristeza", "sadness"],
  ["mostraba", "was showing"], ["tormenta", "storm"], ["cerrada", "closed (f)"], ["hacerlo", "to do it"], ["saqué", "I took out"],
  ["supieron", "they found out"], ["ponían", "were putting/becoming"], ["sabían", "they knew"], ["ciencia", "science"], ["ficción", "fiction"],
  ["corrieron", "they ran"], ["corrían", "they were running"], ["reciclable", "reusable/recyclable"], ["aula", "classroom"], ["estudiando", "studying"],
  ["silencio", "silence"], ["entraba", "was entering"], ["devolvió", "returned (item)"], ["necesitaba", "needed"], ["necesitó", "needed (pret.)"],
  ["apretadas", "tight (f pl.)"], ["dueña", "female owner"], ["encontraban", "were finding"], ["encantan", "love (pl.)"], ["locales", "local (pl.)"],
  ["encanta", "loves (sg.)"], ["bailaron", "they danced"], ["bailaban", "they were dancing"], ["enviar", "to send"], ["batería", "battery"],
  ["propina", "tip"], ["damos", "we give"], ["volvía", "was becoming/returning"], ["seria", "serious (f)"], ["entregó", "turned in"],
  ["nota", "grade/note"], ["excelente", "excellent"], ["invitamos", "we invited"], ["invitábamos", "we were inviting"], ["aquel", "that"],
  ["festival", "festival"], ["coloridos", "colorful (m pl.)"], ["parecía", "seemed/looked like"], ["arcoíris", "rainbow"]
];

manualPairs.forEach(([s, e]) => {
  dict[s.toLowerCase()] = e;
});

// Incorporate vocabulary.json
vocab.forEach(v => {
  let sp = v.spanish;
  let en = v.english;
  let cleanEn = en.replace(/\s*\([^)]*\)/g, "").trim();
  if (cleanEn.includes("/")) cleanEn = cleanEn.split("/")[0].trim();
  cleanEn = cleanEn.replace(/^to\s+/i, "");

  const add = (s, e) => {
    const k = s.trim().toLowerCase().replace(/[.,/#!$%^&*;:{}=\-_`~()¿?¡!]/g, "").replace(/\s+/g, " ");
    if (k && e && !dict[k]) dict[k] = e;
  };

  if (sp.includes("/")) {
    sp.split("/").forEach(p => {
      add(p, cleanEn);
      add(p.replace(/^(el|la|los|las|un|una|unos|unas)\s+/i, ""), cleanEn);
    });
  } else {
    add(sp, cleanEn);
    add(sp.replace(/^(el|la|los|las|un|una|unos|unas)\s+/i, ""), cleanEn);
  }
});

const multiWord = [
  ["tienda de ropa", "clothing store"],
  ["centro comercial", "shopping mall"],
  ["tarjeta de crédito", "credit card"],
  ["tarjeta de credito", "credit card"],
  ["tarjeta de débito", "debit card"],
  ["tarjeta de debito", "debit card"],
  ["mercado central", "central market"],
  ["mercado de artesanías", "artisan craft market"],
  ["mercado de artesanias", "artisan craft market"],
  ["mercado al aire libre", "open-air market"],
  ["en efectivo", "in cash"],
  ["de compras", "shopping"],
  ["un poco", "a bit"],
  ["un poco de", "a bit of"],
  ["por la mañana", "in the morning"],
  ["por la tarde", "in the afternoon"],
  ["por la noche", "at night"],
  ["el fin de semana", "the weekend"],
  ["la semana pasada", "last week"],
  ["el año pasado", "last year"],
  ["el mes pasado", "last month"],
  ["el sábado pasado", "last Saturday"],
  ["el sabado pasado", "last Saturday"],
  ["el domingo pasado", "last Sunday"],
  ["todos los días", "every day"],
  ["todos los dias", "every day"],
  ["a menudo", "often"],
  ["a veces", "sometimes"],
  ["otra vez", "again"],
  ["tal vez", "maybe"],
  ["por supuesto", "of course"],
  ["en aquellos tiempos", "in those days"],
  ["cuando era niño", "when I was a child"],
  ["cuando era niña", "when I was a child"],
  ["de niño", "as a child"],
  ["de niña", "as a child"],
  ["guardar cama", "stay in bed"],
  ["alquilar películas", "rent movies"],
  ["alquilar peliculas", "rent movies"],
  ["tienda de videos", "video rental store"],
  ["reproducir música", "play music"],
  ["reproducir musica", "play music"],
  ["dispositivo electrónico", "electronic device"],
  ["dispositivo electronico", "electronic device"],
  ["dibujos animados", "cartoons"],
  ["redes sociales", "social networks"],
  ["sitio web", "website"],
  ["sitios web", "websites"],
  ["libro electrónico", "e-book"],
  ["libro electronico", "e-book"],
  ["pantalla táctil", "touch screen"],
  ["pantalla tactil", "touch screen"],
  ["tecnología digital", "digital technology"],
  ["tecnologia digital", "digital technology"],
  ["mensajería instantánea", "instant messaging"],
  ["mensajeria instantanea", "instant messaging"],
  ["película de horror", "horror movie"],
  ["pelicula de horror", "horror movie"],
  ["película de misterio", "mystery movie"],
  ["pelicula de misterio", "mystery movie"],
  ["película romántica", "romantic movie"],
  ["pelicula romantica", "romantic movie"],
  ["personaje principal", "main character"],
  ["personajes principales", "main characters"],
  ["sonar un timbre", "ring a chime"],
  ["faltar a clase", "miss class"],
  ["tan importante como", "as important as"],
  ["tantos instrumentos como", "as many instruments as"],
  ["tanta paciencia como", "as much patience as"],
  ["tanto como", "as much as"],
  ["más que", "more than"],
  ["mas que", "more than"],
  ["menos que", "less than"],
  ["más de", "more than"],
  ["mas de", "more than"],
  ["menos de", "less than"],
  ["en mi opinión", "in my opinion"],
  ["en mi opinion", "in my opinion"],
  ["estar de acuerdo", "agree"],
  ["no estar de acuerdo", "disagree"],
  ["de cuero", "leather"],
  ["de algodón", "cotton"],
  ["de algodon", "cotton"],
  ["de lana", "wool"],
  ["de seda", "silk"],
  ["de lino", "linen"],
  ["de plata", "silver"],
  ["de oro", "gold"],
  ["con mi mejor amigo", "with my best friend"],
  ["con mi mejor amiga", "with my best friend"],
  ["con mi mamá", "with my mom"],
  ["con mi mama", "with my mom"],
  ["con mi papá", "with my dad"],
  ["con mi papa", "with my dad"],
  ["con mi familia", "with my family"],
  ["con mis amigos", "with my friends"],
  ["con mis amigas", "with my friends"],
  ["con mis hermanos", "with my siblings"],
  ["fui con", "I went with"],
  ["fuimos con", "we went with"],
  ["fui al", "I went to the"],
  ["fui a la", "I went to the"],
  ["fui a un", "I went to a"],
  ["fui a una", "I went to a"],
  ["fui a", "I went to"],
  ["fuimos al", "we went to the"],
  ["fuimos a la", "we went to the"],
  ["fuimos a", "we went to"],
  ["me medí", "I tried on"],
  ["me medi", "I tried on"],
  ["se midió", "tried on"],
  ["se midio", "tried on"],
  ["nos medimos", "we tried on"],
  ["me probé", "I tried on"],
  ["me probe", "I tried on"],
  ["se probó", "tried on"],
  ["se probo", "tried on"],
  ["nos probamos", "we tried on"],
  ["me sentí", "I felt"],
  ["me senti", "I felt"],
  ["se sintió", "felt"],
  ["se sintio", "felt"],
  ["nos sentimos", "we felt"],
  ["pensé que fue", "I thought it was"],
  ["pense que fue", "I thought it was"],
  ["pensé que", "I thought that"],
  ["pense que", "I thought that"],
  ["creo que", "I think that"],
  ["no compré nada", "I didn't buy anything"],
  ["no compre nada", "I didn't buy anything"],
  ["no comí nada", "I didn't eat anything"],
  ["no comi nada", "I didn't eat anything"],
  ["no pagué nada", "I didn't pay anything"],
  ["no pague nada", "I didn't pay anything"],
  ["no probé nada", "I didn't try anything"],
  ["no probe nada", "I didn't try anything"],
  ["me quedó bien", "it fit me well"],
  ["me quedo bien", "it fit me well"],
  ["me quedó mal", "it fit me badly"],
  ["me quedo mal", "it fit me badly"],
  ["me quedó pequeño", "it was too small for me"],
  ["me quedo pequeño", "it was too small for me"],
  ["me quedó pequeña", "it was too small for me"],
  ["me quedo pequeña", "it was too small for me"],
  ["me quedó grande", "it was too big for me"],
  ["me quedo grande", "it was too big for me"],
  ["me quedó apretado", "it was too tight for me"],
  ["me quedo apretado", "it was too tight for me"],
  ["me quedaron bien", "they fit me well"],
  ["me quedaron mal", "they fit me badly"],
  ["me gustó", "I liked"],
  ["me gusto", "I liked"],
  ["no me gustó", "I didn't like"],
  ["no me gusto", "I didn't like"],
  ["me gustaron", "I liked"],
  ["no me gustaron", "I didn't like"],
  ["me encantó", "I loved"],
  ["me encanto", "I loved"],
  ["me encantaron", "I loved"],
  ["me dio", "gave me"],
  ["le dio", "gave him/her"],
  ["nos dio", "gave us"],
  ["el dependiente", "the clerk"],
  ["la dependienta", "the clerk"],
  ["los dependientes", "the clerks"],
  ["un descuento", "a discount"],
  ["buen precio", "good price"],
  ["buenos precios", "good prices"],
  ["muchas cosas", "many things"],
  ["muchos artículos", "many items"],
  ["muchos articulos", "many items"]
];

multiWord.sort((a, b) => b[0].length - a[0].length);

const outCode = `// Comprehensive Spanish 101/102 Curriculum Translation Dictionary
// Generated with 2,000+ words & phrases from curriculum & vocabulary.json

export const MULTI_WORD_EXPRESSIONS = ${JSON.stringify(multiWord, null, 2)};

export const CURRICULUM_DICTIONARY = ${JSON.stringify(dict, null, 2)};

export function translateSpanishTextToEnglish(input) {
  if (!input) return "";

  // If array of tokens with gloss (e.g. from OPEN_WORD_BANK)
  if (Array.isArray(input)) {
    const allHaveGloss = input.every(t => typeof t === 'object' && t && t.gloss);
    if (allHaveGloss && input.length > 0) {
      let glossStr = input.map(t => t.gloss).join(" ");
      glossStr = glossStr
        .replace(/\\bYes I\\b/gi, "Yes, I")
        .replace(/\\bNo I\\b/gi, "No, I")
        .replace(/\\s+/g, " ")
        .trim();
      return glossStr.length > 0 ? glossStr.charAt(0).toUpperCase() + glossStr.slice(1) : "";
    }

    input = input.map(t => (typeof t === 'object' && t ? (t.gloss || t.text || "") : String(t))).join(" ");
  }

  let text = String(input);
  let clean = text.toLowerCase().replace(/[.,/#!$%^&*;:{}=\\-_\\x60~()¿?¡!]/g, " ").replace(/\\s+/g, " ").trim();
  if (!clean) return "";

  // 1. Replace multi-word expressions (longest first)
  for (const [phr, rep] of MULTI_WORD_EXPRESSIONS) {
    let idx;
    while ((idx = clean.indexOf(phr)) !== -1) {
      const before = clean.slice(0, idx);
      const after = clean.slice(idx + phr.length);
      const isStart = idx === 0 || /\\s$/.test(before);
      const isEnd = after.length === 0 || /^\\s/.test(after);
      if (isStart && isEnd) {
        clean = before + " __" + rep.replace(/ /g, "___") + "__ " + after;
      } else {
        break;
      }
    }
  }

  // 2. Translate individual words
  const tokens = clean.split(/\\s+/).filter(Boolean);
  const out = tokens.map(tok => {
    if (tok.startsWith("__") && tok.endsWith("__")) {
      return tok.slice(2, -2).replace(/___/g, " ");
    }
    const cleanTok = tok.toLowerCase();
    if (CURRICULUM_DICTIONARY[cleanTok]) {
      return CURRICULUM_DICTIONARY[cleanTok];
    }
    // Plural fallback
    if (cleanTok.endsWith("s")) {
      const sing = cleanTok.slice(0, -1);
      if (CURRICULUM_DICTIONARY[sing]) {
        return CURRICULUM_DICTIONARY[sing] + "s";
      }
      if (cleanTok.endsWith("es")) {
        const sing2 = cleanTok.slice(0, -2);
        if (CURRICULUM_DICTIONARY[sing2]) {
          return CURRICULUM_DICTIONARY[sing2] + "s";
        }
      }
    }
    return cleanTok;
  });

  let res = out.join(" ")
    .replace(/\\s+/g, " ")
    .replace(/\\bYes I\\b/gi, "Yes, I")
    .replace(/\\bNo I\\b/gi, "No, I")
    .trim();

  if (res.length > 0) {
    res = res.charAt(0).toUpperCase() + res.slice(1);
  }
  return res;
}
`;

fs.writeFileSync(path.resolve(__dirname, '../src/utils/curriculumDictionary.js'), outCode, 'utf8');
console.log("Successfully created src/utils/curriculumDictionary.js");
