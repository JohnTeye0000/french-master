/* PASCO past paper (B2B with Kwamina): FC 181 Dec 2018 (Q50-60) and FC 182 March 2019 (Section A-G), plus telling the time.
   Answers were worked out from the paper (no key supplied). Picture questions are described in words in [brackets]; ones I could not read with certainty are left out. */
window.FR_ROWS = window.FR_ROWS || [];
window.FR_NOTE_BY_KEY = window.FR_NOTE_BY_KEY || {};
(function (R, NB) {
  const TIPS = {
    pasco: "Read the whole sentence first. Spot the key word (a quantity word, a place, a subject) and eliminate options that break a rule before you choose.",
    time: "Il est + hour + heure(s). Half past = et demie, quarter past = et quart, quarter to = moins le quart, minus = moins. Midi / minuit for 12:00."
  };
  const Q = (src, no, d, stem, c, w, en, why, tip) => {
    const full = no + " · " + stem;
    R.push(["pasco", d, full, c, w, why, src]); NB[full + "|" + c] = [en, why, tip || TIPS.pasco];
  };
  const A = "FC181 Dec 2018", B = "FC182 Mar 2019";

  /* FC181 Q50-60 */
  Q(A, "Q50", 1, "Comment allez-vous ?", "How are you?", ["Do you speak French?", "I don't know", "Leave me alone"], "Comment allez-vous ?", "Comment allez-vous ? is the formal way to ask how someone is.");
  Q(A, "Q51", 1, "Très bien, merci.", "Very well, thanks", ["Excuse me", "How are you?", "Leave me alone"], "Très bien, merci.", "Très bien = very well; merci = thanks.");
  Q(A, "Q52", 2, "Nous aimons les jeux vidéos.", "We like video games", ["You like video games", "They love video games", "You like videos"], "Nous aimons les jeux vidéos.", "nous aimons = we like (not they / you).");
  Q(A, "Q53", 2, "Les enfants écoutent de la musique deux fois par jour.", "The children listen to music twice a day", ["The children count music two folds a day", "The children have two music lessons a day", "The children love two kinds of music"], "Les enfants écoutent de la musique deux fois par jour.", "écouter = to listen; deux fois par jour = twice a day.");
  Q(A, "Q54", 2, "Moi, je déteste la natation.", "For me, I don't like swimming", ["Me, I detest the nation", "As for me, I dislike the nation", "As for me, like swimming"], "As for me, I hate swimming.", "natation = swimming (false friend: not 'nation'); détester = to hate.");
  const sp = (no, stem, c, w, word, en) => Q(A, no, 1, "Quelle lettre manque ? " + stem, c, w, word + " (" + en + ")", word + " is spelled with " + c + ".", "Accents: é = 'ay', è = 'eh', ê = roof; ç only before a, o, u to keep the soft s sound.");
  sp("Q55", "Pr__senter", "é", ["e", "a", "i"], "Présenter", "to introduce");
  sp("Q56", "__tre", "ê", ["é", "è", "e"], "Être", "to be");
  sp("Q57", "Fran__ais", "ç", ["c", "t", "g"], "Français", "French");
  sp("Q58", "T__te", "ê", ["é", "è", "e"], "Tête", "head");
  sp("Q59", "Co__sin", "u", ["i", "r", "n"], "Cousin", "cousin");
  sp("Q60", "Secr__taire", "é", ["è", "ê", "e"], "Secrétaire", "secretary");

  /* FC182 Section A: prepositions (pictures described) */
  const pr = (no, scene, stem, c, w, en, why) => Q(B, no, 2, "[" + scene + "] " + stem, c, w, en, why, "Place words: dans = in · sur = on · sous = under · devant = in front of · derrière = behind · entre = between · à côté de = next to · en face de = opposite.");
  pr("A2", "Robert is inside the box", "Il est ____ la boîte.", "dans", ["avant", "sous", "près de"], "He is in the box.", "Inside a container = dans.");
  pr("A5", "Robert stands between two boxes", "Il est ____ les boîtes.", "entre", ["devant", "à gauche de", "à côté de"], "He is between the boxes.", "Between two things = entre.");
  pr("A6", "The lion is underneath the table", "Il est ____ la table.", "Sous", ["Sûr", "Sur", "dans"], "It is under the table.", "Sous = under. Sur (no accent) = on; sûr = sure.");
  pr("A7", "The lion is on top of the table", "Il est ____ la table.", "Sur", ["Sûr", "Sous", "dans"], "It is on the table.", "Sur = on (no accent). Do not mix it with sûr (sure).");

  /* Section B: partitive */
  Q(B, "B8", 2, "Où est le fromage ? – C'est dans le frigo. J'ai acheté assez ____ fromage hier.", "de", ["le", "du", "de la"], "Where is the cheese? It's in the fridge. I bought enough cheese yesterday.", "assez + de + noun (a quantity word takes plain de).");
  Q(B, "B9", 2, "Alex boit une tasse ____ café. Il est content.", "de", ["de la", "du", "des"], "Alex drinks a cup of coffee.", "une tasse de + noun.");
  Q(B, "B10", 2, "Pour faire un gâteau, il faut ____ farine.", "de la", ["du", "des", "de"], "To make a cake you need flour.", "Farine is feminine: de la farine.");
  Q(B, "B11", 2, "Nous mangeons toujours ____ viande au restaurant Mardot.", "de la", ["du", "des", "de"], "We always eat meat at the restaurant Mardot.", "Viande is feminine: de la viande.");
  Q(B, "B12", 2, "Michel n'a pas ____ pain. Il faut lui en donner.", "de", ["des", "du", "de la"], "Michel has no bread. We must give him some.", "ne … pas de.");
  Q(B, "B13", 3, "____ eau, s'il vous plaît.", "De l'", ["D'", "De", "De la"], "Some water, please.", "Eau starts with a vowel: de l'eau.");
  Q(B, "B14", 2, "Comme entrée, je veux ____ salade.", "de la", ["de", "du", "des"], "As a starter I want some salad.", "Salade is feminine: de la salade.");
  Q(B, "B15", 2, "Daniel n'aime pas beaucoup ____ glace.", "la", ["de la", "de", "du"], "Daniel doesn't like ice cream much.", "After aimer use the definite article: la glace.");
  Q(B, "B16", 2, "Je voudrais un kilo ____ bœuf.", "de", ["du", "des", "de la"], "I would like a kilo of beef.", "un kilo de + noun.");
  Q(B, "B17", 1, "Ces pommes coûtent ____ ? – 30 cedis, s'il vous plaît.", "combien", ["comment", "qui", "quelles"], "How much do these apples cost? 30 cedis.", "combien = how much. The answer is a price.");

  /* Section C: quantities */
  Q(B, "C18", 2, "J'achète ____ gâteau.", "un morceau de", ["une plaquette de", "un litre de", "une boîte de"], "I'm buying a piece of cake.", "A cake is cut into pieces: un morceau de gâteau.");
  Q(B, "C19", 2, "Donne-moi ____ vin rouge.", "une bouteille de", ["une plaquette de", "un morceau de", "une boîte de"], "Give me a bottle of red wine.", "Wine comes in a bottle: une bouteille de vin.");
  Q(B, "C20", 2, "Avez-vous ____ confiture ?", "un pot de", ["une bouteille de", "un litre de", "une tablette de"], "Do you have a jar of jam?", "Jam comes in a jar: un pot de confiture.");
  Q(B, "C21", 2, "Nous voulons ____ œufs.", "une douzaine d'", ["une plaquette d'", "un pot d'", "une tablette d'"], "We want a dozen eggs.", "Eggs are counted by the dozen: une douzaine d'œufs.");
  Q(B, "C22", 2, "Voici ____ biscuits.", "un paquet de", ["une tube de", "un litre de", "un pot de"], "Here is a packet of biscuits.", "Biscuits come in a packet: un paquet de biscuits.");

  /* Section D: places */
  const pl = (no, stem, c, w, en, why) => Q(B, no, 2, stem, c, w, en, why, "à + le = au · à + la = à la · à + l' = à l'. Learn each place with its article: la banque, la gare, le parc, l'hôpital, la mairie…");
  pl("D23", "Pour retirer de l'argent, on va ____.", "à la banque", ["au cinéma", "à la mairie", "au café"], "To withdraw money you go to the bank.", "Money → la banque.");
  pl("D24", "Pour aller se couper les cheveux, va ____.", "au salon de coiffure", ["au salon", "à la boutique", "au bureau de change"], "To get a haircut, go to the hairdresser's.", "Salon de coiffure = hairdressing salon.");
  pl("D25", "Pour prendre le train, on va ____.", "à la gare", ["à la station-service", "au jardin public", "au stade"], "To take the train you go to the station.", "Train → la gare.");
  pl("D26", "Pour se faire soigner, les malades vont ____.", "à l'hôpital", ["au collège", "à la discothèque", "au parc"], "To get treatment the sick go to the hospital.", "Hôpital starts with a silent h: à l'hôpital.");
  pl("D27", "Pour se marier, on va ____.", "à la mairie", ["à l'office du tourisme", "au bureau de change", "à la bibliothèque"], "To get married you go to the town hall.", "Mairie = town hall.");
  pl("D28", "On peut acheter son pain ____.", "à la boulangerie", ["à la boucherie", "à la charcuterie", "à la place"], "You can buy your bread at the bakery.", "Pain → la boulangerie.");
  pl("D29", "On peut se promener, se reposer, voir un peu la nature ____.", "au parc", ["au gymnase", "à la piscine", "à l'hôtel"], "You can walk, rest and see some nature in the park.", "Nature → le parc.");
  pl("D30", "Pour nager, il faut aller ____.", "à la piscine", ["au parc", "au gymnase", "à l'hôtel"], "To swim you must go to the swimming pool.", "Swim → la piscine.");
  pl("D31", "Pour réserver une chambre, on va ____.", "à l'hôtel", ["au restaurant", "à la pâtisserie", "au garage"], "To book a room you go to the hotel.", "Room → l'hôtel.");
  pl("D32", "Pour acheter des livres, je vais ____.", "à la librairie", ["au restaurant", "à la bibliothèque", "au garage"], "To buy books I go to the bookshop.", "Librairie = bookshop; bibliothèque = library (you borrow, not buy).");

  /* Section E: translation */
  const tr = (no, stem, c, w, why) => Q(B, no, 2, stem, c, w, stem, why, "Translate chunk by chunk: greeting / time / request. Watch false friends (the options differ by one word).");
  tr("E33", "Bonsoir, j'ai besoin d'une chambre s'il vous plaît ?", "Good evening, I need a room please.", ["Good morning, I need a room please.", "Good evening please, I want a room.", "Good evening, I want a room please"], "Bonsoir = good evening; j'ai besoin de = I need.");
  tr("E34", "Avez-vous une chambre de libre, pour cette nuit, avec petit déjeuner ?", "Do you have a free room for tonight with breakfast?", ["Will you take breakfast in your room?", "Do you have a room for this night breakfast?", "Do you have a free breakfast with a room this night?"], "avec petit déjeuner = with breakfast.");
  tr("E36", "À partir de quelle heure servez-vous le petit-déjeuner ?", "From what time do you serve breakfast?", ["When do you serve breakfast?", "Within which period do you serve breakfast?", "Do you want to serve breakfast?"], "À partir de = from.");
  tr("E37", "Bien sûr Madame, au dernier étage, avec vue sur la Tour Eiffel.", "Of course Madam, top floor with a view of the Eiffel Tower.", ["Sure Madam, last floor, with view over the Eiffel Tower.", "On course Madam, last floor with the Eiffel Tower.", "Of course Madam, top floor, Eiffel Tower included."], "bien sûr = of course; vue sur = view of.");
  tr("E38", "D'accord, pouvez-vous monter mes bagages ?", "Ok, can you take my luggage up?", ["I agree that you take my luggage up?", "Ok, is my luggage going up?", "I agree. My luggage is going up?"], "pouvez-vous = can you; monter = to take up.");
  tr("E39", "C'est vrai, c'est trop bruyant.", "It is true, it is too noisy.", ["It is true, it is too beautiful.", "It is true, it is too brilliant.", "It is true, it is too dark."], "bruyant = noisy (bruit = noise).");
  tr("E40", "Oui, nous partons à sept heures.", "Yes, we are leaving at 7 am.", ["Yes, we are parting at 7 am.", "Yes, we are coming at 7 am.", "Yes, we are starting at 7 am."], "partir = to leave.");

  /* Section F: signs (pictures described) */
  const sg = (no, scene, c, w, en) => Q(B, no, 2, "[" + scene + "] Quelle phrase décrit l'image ?", c, w, en, "Match the picture to the verb: tournez = turn · continuez tout droit = go straight on · montez / descendez = go up / down · la première rue = the first street.", "Directions: à droite = right, à gauche = left, tout droit = straight on, rond-point = roundabout, feux = traffic lights.");
  sg("F41", "an arrow pointing straight up", "Continuez tout droit", ["Prenez la première rue à droite", "Tournez à droite", "Tournez à gauche"], "Go straight on.");
  sg("F42", "a street plan: an arrow takes the first side street on the left", "Prenez la première rue à gauche", ["Prenez la première rue à droite", "Tournez à droite", "Tournez à gauche"], "Take the first street on the left.");
  sg("F43", "a street plan: an arrow takes the second side street on the right", "Prenez la deuxième à droite", ["Prenez la deuxième à gauche", "Tournez à droite", "Tournez à gauche"], "Take the second on the right.");
  sg("F44", "a set of traffic lights", "Je t'attends aux feux de signalisation", ["Je t'attends au carrefour", "Je t'attends au pont", "Je t'attends au rond-point"], "I'll wait for you at the traffic lights.");
  sg("F45", "a road sign: arrow bending to the left", "Tournez à gauche", ["Prenez la première à droite", "Prenez la première à gauche", "Tournez à droite"], "Turn left.");
  sg("F46", "a road sign: arrow bending to the right", "Tournez à droite", ["Prenez la première à droite", "Prenez la première à gauche", "Tournez à gauche"], "Turn right.");
  sg("F47", "a person climbing steps", "Montez les escaliers", ["Descendez les escaliers", "Traversez au rond-point", "Tournez à gauche"], "Go up the stairs.");
  sg("F49", "a triangular sign with arrows circling", "Vous voyez le rond-point là-bas ?", ["Vous voyez le feu rouge là-bas ?", "Vous voyez le carrefour là-bas ?", "Vous voyez le pont là-bas ?"], "Do you see the roundabout over there?");
  Q(B, "F52", 1, "Cet hôtel a ____, nous allons donc prendre le petit déjeuner le matin. [pictogram: fork and plate]", "un restaurant", ["une salle de nourriture", "une cuisine", "des chambres"], "This hotel has a restaurant, so we'll have breakfast in the morning.", "Fork-and-plate sign = restaurant.");

  /* Section G: aller */
  const gl = (no, stem, c, w, en, why) => Q(B, no, 1, stem, c, w, en, why, "aller: je vais · tu vas · il va · nous allons · vous allez · ils vont. Find the subject, then match it.");
  gl("G53", "Demain, mes amis ____ étudier pour les examens.", "vont", ["allez", "allons", "vas"], "Tomorrow my friends are going to study for exams.", "Mes amis = ils: ils vont + infinitive (near future).");
  gl("G54", "Pendant les vacances, je ____ aller au Burkina Faso.", "vais", ["vont", "vais", "suis", "vas"].filter(x => x !== "vais").concat(["va"]), "During the holidays I'm going to go to Burkina Faso.", "je + aller: je vais.");
  gl("G55", "Qu'est-ce que tu ____ faire la semaine prochaine ?", "vas", ["vont", "vais", "as"], "What are you going to do next week?", "tu + aller: tu vas.");
  gl("G56", "Nous ____ manger au restaurant dimanche.", "allons", ["allez", "avons", "avez"], "We are going to eat at the restaurant on Sunday.", "nous + aller: nous allons.");
  gl("G57", "Vous ____ partir en France bientôt.", "allez", ["allons", "avez", "avons"], "You are going to leave for France soon.", "vous + aller: vous allez.");

  /* Section F (geography) */
  const ge = (no, stem, c, w, en, why) => Q(B, no, 2, stem, c, w, en, why, "Ghana's neighbours: Côte d'Ivoire (west), Burkina Faso (north), Togo (east), Gulf of Guinea (south).");
  ge("H58", "Quel pays se trouve au nord du Ghana ?", "Le Burkina Faso", ["Le Togo", "La Côte d'Ivoire", "Le Nigeria"], "Which country is north of Ghana?", "Burkina Faso lies directly north of Ghana.");
  ge("H59", "Le Ghana est à l'ouest ____.", "du Togo", ["de la Côte d'Ivoire", "du Nigeria", "du Burkina Faso"], "Ghana is to the west of …", "Togo is EAST of Ghana, so Ghana is west of Togo: à l'ouest du Togo (de + le = du). Côte d'Ivoire is west of Ghana, not east.");

  /* TELLING THE TIME */
  const tm = (d, stem, c, w, en, why) => { R.push(["time", d, stem, c, w, why, "My list"]); NB[stem + "|" + c] = [en, why, TIPS.time]; };
  tm(1, "Il est 8 h 00. Comment dit-on l'heure ?", "Il est huit heures.", ["Il est huit et demie.", "Il est huit heure.", "Il est huit moins le quart."], "It is eight o'clock.", "On the hour: Il est + number + heures.");
  tm(1, "Il est 8 h 30. Comment dit-on l'heure ?", "Il est huit heures et demie.", ["Il est huit heures et quart.", "Il est neuf heures moins le quart.", "Il est huit heures moins dix."], "It is half past eight.", "30 minutes = et demie.");
  tm(1, "Il est 8 h 15. Comment dit-on l'heure ?", "Il est huit heures et quart.", ["Il est huit heures et demie.", "Il est huit heures moins le quart.", "Il est neuf heures et quart."], "It is a quarter past eight.", "15 minutes = et quart.");
  tm(2, "Il est 8 h 45. Comment dit-on l'heure ?", "Il est neuf heures moins le quart.", ["Il est huit heures et quart.", "Il est huit heures et demie.", "Il est neuf heures et quart."], "It is a quarter to nine.", "45 minutes = the next hour moins le quart.");
  tm(2, "Il est 3 h 10. Comment dit-on l'heure ?", "Il est trois heures dix.", ["Il est trois heures moins dix.", "Il est dix heures trois.", "Il est trois et dix."], "It is ten past three.", "Up to 30 minutes: hour + minutes.");
  tm(2, "Il est 3 h 50. Comment dit-on l'heure ?", "Il est quatre heures moins dix.", ["Il est trois heures moins dix.", "Il est quatre heures dix.", "Il est trois heures et demie."], "It is ten to four.", "After 30 minutes: next hour + moins + minutes left.");
  tm(1, "Il est 12 h 00 (le jour). Comment dit-on l'heure ?", "Il est midi.", ["Il est minuit.", "Il est douze heure.", "Il est midi heures."], "It is noon.", "Midi = 12:00 in the day; minuit = 12:00 at night.");
  tm(1, "Il est 0 h 00 (la nuit). Comment dit-on l'heure ?", "Il est minuit.", ["Il est midi.", "Il est zéro heures et demie.", "Il est une heure."], "It is midnight.", "Minuit = midnight.");
  tm(2, "Il est 1 h 00. Comment dit-on l'heure ?", "Il est une heure.", ["Il est un heures.", "Il est une heures.", "Il est un heure."], "It is one o'clock.", "One o'clock is singular: une heure (feminine, no s).");
  tm(2, "Il est 2 h 30. Comment dit-on l'heure ?", "Il est deux heures et demie.", ["Il est deux heures et demi.", "Il est deux et heures demie.", "Il est trois heures et demie."], "It is half past two.", "Heures is feminine, so demie takes -e (but midi et demi, minuit et demi).");
  tm(2, "« À quelle heure ? » signifie…", "At what time?", ["What time is it?", "How much is it?", "How old are you?"], "'À quelle heure ?' means…", "Quelle heure est-il ? = What time is it? À quelle heure ? = At what time?");
  tm(2, "Quelle heure est-il ?", "What time is it?", ["At what time?", "How long?", "How are you?"], "'Quelle heure est-il ?' means…", "Il est + hour is the answer.");
  tm(3, "Le cours commence à 15 h. En heures de 12 h, c'est…", "trois heures de l'après-midi", ["trois heures du matin", "cinq heures de l'après-midi", "trois heures du soir tôt"], "The class starts at 15:00 = three in the afternoon.", "24-hour clock: subtract 12 after 12:00.");
  tm(3, "Je me lève à six heures du matin. Quelle heure est-ce en chiffres ?", "6 h 00", ["16 h 00", "18 h 00", "6 h 30"], "I get up at six in the morning.", "du matin = a.m.; de l'après-midi / du soir = p.m.");
})(window.FR_ROWS, window.FR_NOTE_BY_KEY);
