/* New questions for the personal mastery game: articles, subject-verb agreement, le/la/de/des/de l', memorising the verb forms (and how they sound),
   dining, and reading passages. Rows are [topic, difficulty, stem, correct, [wrong], why, source]; each also carries its lesson note [English, why, trick]. */
window.FR_ROWS = window.FR_ROWS || [];
window.FR_NOTE_BY_KEY = window.FR_NOTE_BY_KEY || {};
(function (R, NB) {
  const TIP = {
    art: "Three steps: (1) masculine or feminine, singular or plural? (2) vowel or silent h in front? then l'. (3) specific thing = le/la/les, any = un/une/des, an amount = du/de la/de l'/des.",
    sva: "Find the SUBJECT first (who does the verb?), count it (one person or several?), then pick the verb ending from the table. 'et' joins two subjects into a plural. 'Mes amis et moi' = nous.",
    de: "Ask what the sentence means: a SPECIFIC thing (le/la/les), an AMOUNT of something (du/de la/de l'/des), or after pas / a quantity word → just de (d').",
    conj: "Memorise by rows: je, tu, il/elle, nous, vous, ils/elles. Say each row aloud. Silent endings: -e, -es, -ent are not pronounced; liaison turns s/x/n before a vowel into a link sound.",
    dine: "In a restaurant: Je voudrais… (I would like) to order, L'addition, s'il vous plaît to pay, and the order of a meal is entrée → plat principal → fromage → dessert → café.",
    read: "Vrai = the text says it. Faux = the text says the opposite. On ne peut pas savoir = the text is silent. Always find the exact words in the passage before you answer."
  };
  const N = (t, d, stem, c, w, en, why, tip) => { R.push([t, d, stem, c, w, why, "My list"]); NB[stem + "|" + c] = [en, why, tip || TIP[t]]; };
  const P = (window.FR_PASSAGES = window.FR_PASSAGES || []);

  /* ================= 1 · ARTICLES ================= */
  N("art", 1, "____ livre est sur la table.", "Le", ["La", "L'", "Les"], "The book is on the table.", "Livre is masculine singular and starts with a consonant, so the definite article is le.");
  N("art", 1, "____ fenêtre est ouverte.", "La", ["Le", "L'", "Les"], "The window is open.", "Fenêtre is feminine singular: la.");
  N("art", 1, "____ école est fermée.", "L'", ["La", "Le", "Les"], "The school is closed.", "École is feminine but starts with a vowel, so la becomes l'.");
  N("art", 2, "____ hôpital est grand.", "L'", ["Le", "La", "Les"], "The hospital is big.", "The h in hôpital is silent, so it behaves like a vowel: l'.");
  N("art", 1, "____ amis de Paul arrivent.", "Les", ["Le", "La", "L'"], "Paul's friends are arriving.", "Amis is plural: les (the definite plural for both genders).");
  N("art", 1, "J'ai ____ frère à Kumasi.", "un", ["une", "des", "le"], "I have a brother in Kumasi.", "Frère is masculine singular and not specific: un.");
  N("art", 1, "J'ai ____ sœur à Accra.", "une", ["un", "des", "la"], "I have a sister in Accra.", "Sœur is feminine singular and not specific: une.");
  N("art", 1, "Elle a ____ amis à Takoradi.", "des", ["un", "une", "les"], "She has friends in Takoradi.", "Amis is plural and not specific: des.");
  N("art", 2, "C'est ____ homme sympa.", "un", ["une", "le", "des"], "He is a nice man.", "Homme is masculine singular: un (the h is silent but un does not change).");
  N("art", 2, "____ eau est froide.", "L'", ["La", "Le", "Les"], "The water is cold.", "Eau is feminine but starts with a vowel: l'eau (not la eau).");
  N("art", 2, "____ problème est difficile.", "Le", ["La", "L'", "Les"], "The problem is difficult.", "Problème ends in -e but is masculine: le problème.");
  N("art", 2, "____ voiture de mon père est rouge.", "La", ["Le", "L'", "Les"], "My father's car is red.", "Voiture is feminine singular: la voiture.");
  N("art", 2, "Quel est le pluriel de « la maison » ?", "les maisons", ["des maison", "la maisons", "les maison"], "What is the plural of 'la maison'?", "la → les and add -s to the noun: les maisons.");
  N("art", 2, "Quel est le pluriel de « un étudiant » ?", "des étudiants", ["les étudiant", "un étudiants", "des étudiant"], "What is the plural of 'un étudiant'?", "un/une → des, and the noun takes an -s: des étudiants.");
  N("art", 2, "« L' » remplace « le » ou « la » devant…", "une voyelle ou un h muet", ["un nom pluriel", "un nom féminin seulement", "toutes les consonnes"], "'L'' replaces le or la in front of…", "Elision: le/la become l' before a vowel or a silent h (l'ami, l'école, l'hôtel).");
  N("art", 1, "Quel est l'article indéfini pluriel ?", "des", ["les", "un", "du"], "What is the plural indefinite article?", "un/une have one plural: des. Les is the DEFINITE plural.");
  N("art", 2, "Dans « J'ai un chat », « un » est un article…", "indéfini", ["défini", "partitif", "contracté"], "In 'I have a cat', 'un' is an … article.", "un/une/des are indefinite: a cat, no specific cat.");
  N("art", 2, "Dans « Le chat dort », « le » est un article…", "défini", ["indéfini", "partitif", "contracté"], "In 'The cat sleeps', 'le' is a … article.", "le/la/l'/les are definite: a specific cat.");
  N("art", 2, "Dans « Je bois du thé », « du » est un article…", "partitif", ["défini", "indéfini", "possessif"], "In 'I drink tea', 'du' is a … article.", "du/de la/de l'/des give an unspecified amount of something you cannot count: partitive.");
  N("art", 3, "« Au » est la contraction de…", "à + le", ["à + la", "à + les", "de + le"], "'Au' is the contraction of…", "à + le = au; à + les = aux; à la and à l' stay as they are.");
  N("art", 3, "« Du » est la contraction de…", "de + le", ["de + la", "à + le", "de + les"], "'Du' is the contraction of…", "de + le = du; de + les = des; de la and de l' stay as they are.");
  N("art", 2, "Elle porte ____ chemise blanche.", "une", ["un", "des", "le"], "She is wearing a white shirt.", "Chemise is feminine singular: une chemise.");
  N("art", 2, "Il a mal à ____ tête.", "la", ["le", "l'", "les"], "He has a headache.", "Tête is feminine singular: la tête (avoir mal à la tête).");
  N("art", 2, "Tu as mal ____ dos ?", "au", ["à la", "aux", "à l'"], "Does your back hurt?", "Dos is masculine: à + le = au (avoir mal au dos).");
  N("art", 3, "Les parents de ____ amie de Ruth sont ici.", "l'", ["la", "le", "les"], "The parents of Ruth's friend are here.", "Amie is feminine but starts with a vowel: l'amie.");
  N("art", 3, "Je ne mange pas ____ viande.", "de", ["la", "de la", "une"], "I don't eat meat.", "After a negation (ne … pas) the partitive becomes de: pas de viande.");
  N("art", 3, "Je ne veux pas ____ chocolat.", "de", ["du", "le", "un"], "I don't want any chocolate.", "Negation with the amount: pas de chocolat.");
  N("art", 3, "J'aime ____ chocolat.", "le", ["du", "de", "un"], "I like chocolate.", "After verbs of liking (aimer, adorer, détester) use the DEFINITE article: j'aime le chocolat.");
  N("art", 3, "Pour chaque nom : « cheveux » est masculin pluriel. Quel article ?", "les", ["la", "le", "l'"], "'Cheveux' is masculine plural. Which article?", "Les cheveux: the plural article is the same for both genders.");
  N("art", 3, "Quel groupe est correct (masculin / féminin / voyelle / pluriel) ?", "le, la, l', les", ["le, la, les, l'", "un, une, des, l'", "le, un, la, les"], "Which group lists the definite articles in order?", "Definite: le (m.), la (f.), l' (vowel), les (plural).");
  N("art", 3, "Dans « Les enfants mangent des bananes », « des » signifie…", "some (plural)", ["of the", "the", "a"], "In 'Les enfants mangent des bananes', 'des' means…", "des = some (indefinite plural). Do not confuse it with de + les (of the).");

  /* ================= 5 · SUBJECT-VERB AGREEMENT ================= */
  N("sva", 1, "Les enfants ____ à l'école. (aller)", "vont", ["va", "allons", "allez"], "The children are going to school.", "Les enfants = ils, plural third person: ils vont.");
  N("sva", 1, "Mon frère et moi ____ étudiants.", "sommes", ["sont", "êtes", "est"], "My brother and I are students.", "'Mon frère et moi' = nous: nous sommes.");
  N("sva", 1, "Kofi et Ama ____ ghanéens.", "sont", ["est", "sommes", "êtes"], "Kofi and Ama are Ghanaian.", "Two people = ils: ils sont.");
  N("sva", 1, "Ma sœur ____ professeur.", "est", ["sont", "es", "suis"], "My sister is a teacher.", "One person (elle): elle est.");
  N("sva", 1, "Mes parents ____ très riches.", "sont", ["est", "ont", "sommes"], "My parents are very rich.", "Mes parents = ils: ils sont. (ont = have.)");
  N("sva", 1, "Ma mère ____ une voiture.", "a", ["ont", "est", "as"], "My mother has a car.", "One person (elle) + avoir: elle a.");
  N("sva", 2, "Les étudiants ____ un examen demain.", "ont", ["sont", "a", "avons"], "The students have an exam tomorrow.", "Les étudiants = ils + avoir: ils ont.");
  N("sva", 2, "Vous ____ de la chance !", "avez", ["avons", "ont", "êtes"], "You are lucky!", "Vous + avoir: vous avez (avoir de la chance = to be lucky).");
  N("sva", 1, "Nous ____ au marché le samedi.", "allons", ["allez", "vont", "va"], "We go to the market on Saturdays.", "Nous + aller: nous allons.");
  N("sva", 2, "Mes amis et moi ____ au cinéma ce soir.", "allons", ["vont", "allez", "vais"], "My friends and I are going to the cinema tonight.", "'Mes amis et moi' includes me, so the subject is nous: nous allons.");
  N("sva", 1, "Elle ____ à Kumasi. (habiter)", "habite", ["habitent", "habitons", "habites"], "She lives in Kumasi.", "elle + -er verb: -e (habite).");
  N("sva", 2, "Elles ____ à Kumasi. (habiter)", "habitent", ["habite", "habitons", "habitez"], "They live in Kumasi.", "elles + -er verb: -ent (habitent), but the -ent is silent.");
  N("sva", 1, "Nous ____ à Kumasi. (habiter)", "habitons", ["habitent", "habite", "habitez"], "We live in Kumasi.", "nous + -er verb: -ons.");
  N("sva", 2, "Ma sœur est ____.", "grande", ["grand", "grands", "grandes"], "My sister is tall.", "The adjective agrees with the subject: sœur is feminine singular, so grande.");
  N("sva", 2, "Mes amis sont ____.", "contents", ["content", "contente", "contentes"], "My friends are happy.", "Amis is masculine plural: contents.");
  N("sva", 2, "Elles sont ____.", "intelligentes", ["intelligent", "intelligents", "intelligente"], "They are intelligent.", "Elles is feminine plural: add -es (intelligentes).");
  N("sva", 2, "Les étudiants ____ français. (parler)", "parlent", ["parle", "parlons", "parlez"], "The students speak French.", "ils/elles + -er verb: -ent (parlent).");
  N("sva", 2, "Mon père et ma mère ____ professeurs.", "sont", ["est", "êtes", "sommes"], "My father and mother are teachers.", "Two subjects joined by et: plural (ils sont).");
  N("sva", 2, "Toi et moi, nous ____ amis.", "sommes", ["êtes", "sont", "es"], "You and I, we are friends.", "'Toi et moi' = nous: nous sommes.");
  N("sva", 2, "Toi et Ama, vous ____ amies.", "êtes", ["sommes", "sont", "es"], "You and Ama, you are friends.", "'Toi et Ama' = vous: vous êtes.");
  N("sva", 2, "Le professeur et les étudiants ____ ici.", "sont", ["est", "êtes", "sommes"], "The teacher and the students are here.", "Two subjects with et: plural (ils sont).");
  N("sva", 2, "Kofi ____ un frère.", "a", ["ont", "as", "avons"], "Kofi has a brother.", "One subject (il): il a.");
  N("sva", 2, "Kofi et Yaw ____ un frère.", "ont", ["a", "as", "avez"], "Kofi and Yaw have a brother.", "Two subjects: ils ont.");
  N("sva", 2, "Les filles ____ à la banque.", "vont", ["va", "vas", "allons"], "The girls are going to the bank.", "Les filles = elles: elles vont.");
  N("sva", 2, "Paul et Marie sont ____. (content)", "contents", ["content", "contente", "contentes"], "Paul and Marie are happy.", "A mixed group (masculine + feminine) takes the masculine plural: contents.");
  N("sva", 2, "Mes sœurs ____ étudiantes.", "sont", ["est", "es", "êtes"], "My sisters are students.", "Mes sœurs = elles: elles sont; étudiantes agrees (feminine plural).");
  N("sva", 3, "Quelle phrase est correcte ?", "Elle est grande et ses frères sont petits.", ["Elle est grand et ses frères sont petit.", "Elle sont grande et ses frères est petits.", "Elle est grandes et ses frères sont petite."], "Which sentence is correct?", "The verb agrees with the subject (elle est / frères sont) and each adjective agrees with its noun (grande / petits).");
  N("sva", 3, "Quelle phrase est correcte ?", "Mes amis et moi, nous sommes en classe.", ["Mes amis et moi, ils sont en classe.", "Mes amis et moi, vous êtes en classe.", "Mes amis et moi, je suis en classe."], "Which sentence is correct?", "'Moi' is part of the subject, so the pronoun is nous: nous sommes.");
  N("sva", 3, "Quelle phrase est correcte ?", "Ils ont vingt ans.", ["Ils sont vingt ans.", "Ils a vingt ans.", "Ils avons vingt ans."], "Which sentence is correct?", "Age uses avoir, and ils takes ont: ils ont vingt ans.");

  /* ================= 6 · LE / LA / DE / DES / DE L' ================= */
  N("de", 2, "Alex boit une tasse ____ café.", "de", ["du", "de la", "des"], "Alex drinks a cup of coffee.", "After a container or quantity (une tasse, une bouteille, un kilo) use plain de: une tasse de café.");
  N("de", 2, "Pour faire un gâteau, il faut ____ farine.", "de la", ["du", "des", "de"], "To make a cake you need flour.", "Farine is feminine and uncountable: de la farine.");
  N("de", 2, "Nous mangeons toujours ____ viande au restaurant.", "de la", ["du", "des", "de"], "We always eat meat at the restaurant.", "Viande is feminine singular and an amount: de la viande.");
  N("de", 2, "Michel n'a pas ____ pain. Il faut lui en donner.", "de", ["du", "de la", "des"], "Michel has no bread. We must give him some.", "After pas the partitive becomes de: pas de pain.");
  N("de", 3, "____ eau, s'il vous plaît.", "De l'", ["De la", "Du", "D'"], "Some water, please.", "Eau is feminine but starts with a vowel: de l'eau.");
  N("de", 2, "Comme entrée, je veux ____ salade.", "de la", ["du", "des", "de"], "As a starter I want some salad.", "Salade is feminine: de la salade.");
  N("de", 2, "Daniel n'aime pas beaucoup ____ glace.", "la", ["de la", "du", "de"], "Daniel doesn't like ice cream much.", "After aimer (even in the negative) use the definite article: la glace.");
  N("de", 2, "Je voudrais un kilo ____ bœuf.", "de", ["du", "de la", "des"], "I would like a kilo of beef.", "A quantity word (un kilo) is followed by de: un kilo de bœuf.");
  N("de", 2, "Elle boit ____ lait le matin.", "du", ["de la", "des", "le"], "She drinks milk in the morning.", "Lait is masculine: du lait (de + le).");
  N("de", 2, "Il mange ____ poisson au déjeuner.", "du", ["de la", "des", "le"], "He eats fish at lunch.", "Poisson is masculine: du poisson.");
  N("de", 2, "Nous prenons ____ soupe.", "de la", ["du", "des", "de"], "We are having soup.", "Soupe is feminine: de la soupe.");
  N("de", 2, "Ils achètent ____ œufs.", "des", ["du", "de la", "de"], "They are buying eggs.", "Plural and unspecified: des œufs.");
  N("de", 2, "Elle mange ____ oranges.", "des", ["du", "de la", "de l'"], "She eats oranges.", "Plural: des oranges.");
  N("de", 2, "J'adore ____ musique africaine.", "la", ["de la", "du", "des"], "I love African music.", "After adorer use the definite article: la musique.");
  N("de", 3, "Il fait ____ sport tous les jours.", "du", ["de la", "des", "le"], "He does sport every day.", "faire + masculine activity = du: faire du sport.");
  N("de", 3, "Elle fait ____ musique.", "de la", ["du", "des", "la"], "She plays/does music.", "faire + feminine activity = de la: faire de la musique.");
  N("de", 2, "Elle a beaucoup ____ amis.", "d'", ["des", "de", "du"], "She has a lot of friends.", "After beaucoup always use de; before a vowel it becomes d': beaucoup d'amis.");
  N("de", 2, "Il y a trop ____ monde.", "de", ["du", "des", "de la"], "There are too many people.", "trop de + noun (no article).");
  N("de", 2, "Je voudrais un peu ____ sucre.", "de", ["du", "de la", "le"], "I would like a little sugar.", "un peu de + noun.");
  N("de", 2, "Une bouteille ____ eau minérale, s'il vous plaît.", "d'", ["de l'", "de la", "du"], "A bottle of mineral water, please.", "bouteille de + eau, with elision: d'eau minérale.");
  N("de", 2, "Un verre ____ lait, s'il vous plaît.", "de", ["du", "de la", "des"], "A glass of milk, please.", "un verre de + noun.");
  N("de", 3, "Je reviens ____ marché.", "du", ["de la", "des", "au"], "I'm coming back from the market.", "revenir de + le marché = du marché.");
  N("de", 3, "Elle vient ____ boulangerie.", "de la", ["du", "des", "à la"], "She comes from the bakery.", "venir de + la boulangerie = de la boulangerie.");
  N("de", 3, "Il parle ____ enfants.", "des", ["du", "de la", "aux"], "He is talking about the children.", "parler de + les enfants = des enfants.");
  N("de", 3, "Je viens ____ école.", "de l'", ["de la", "du", "des"], "I come from school.", "venir de + l'école = de l'école.");
  N("de", 2, "Je vais ____ marché.", "au", ["du", "à la", "aux"], "I'm going to the market.", "aller à + le = au: au marché.");
  N("de", 3, "Nous parlons ____ professeur.", "du", ["au", "de la", "aux"], "We are talking about the teacher.", "parler de + le professeur = du professeur.");
  N("de", 3, "Je n'ai pas ____ argent.", "d'", ["de l'", "de", "du"], "I have no money.", "After pas the partitive becomes de, and before a vowel d': pas d'argent.");
  N("de", 3, "Nous n'avons pas ____ voiture.", "de", ["une", "la", "de la"], "We don't have a car.", "After a negation un/une/des also become de: pas de voiture.");
  N("de", 3, "Quelle phrase est correcte ?", "Je mange du pain, mais je n'aime pas le pain blanc.", ["Je mange le pain, mais je n'aime pas du pain blanc.", "Je mange de pain, mais je n'aime pas le pain blanc.", "Je mange du pain, mais je n'aime pas de pain blanc."], "Which sentence is correct?", "Du pain = some bread (amount); le pain blanc = a specific, general thing I (dis)like.");
  N("de", 3, "Elle boit ____ eau.", "de l'", ["du", "de la", "des"], "She drinks water.", "Eau starts with a vowel: de l'eau.");

  /* ================= 4 · FORMS OF AVOIR, ÊTRE, ALLER, POUVOIR … AND HOW THEY SOUND ================= */
  N("conj", 1, "Nous ____ étudiants. (être)", "sommes", ["êtes", "sont", "suis"], "We are students.", "être: je suis, tu es, il est, nous sommes, vous êtes, ils sont.");
  N("conj", 1, "Vous ____ ghanéens. (être)", "êtes", ["sommes", "sont", "est"], "You are Ghanaian.", "vous êtes (with the circumflex).");
  N("conj", 1, "J'____ vingt ans. (avoir)", "ai", ["as", "a", "suis"], "I am twenty.", "avoir: j'ai, tu as, il a, nous avons, vous avez, ils ont.");
  N("conj", 1, "Il ____ un chien. (avoir)", "a", ["as", "ai", "ont"], "He has a dog.", "il/elle a (no s).");
  N("conj", 1, "Vous ____ faim ? (avoir)", "avez", ["avons", "ont", "êtes"], "Are you hungry?", "vous avez.");
  N("conj", 1, "Ils ____ deux enfants. (avoir)", "ont", ["sont", "a", "avons"], "They have two children.", "ils ont.");
  N("conj", 1, "Je ____ à Accra demain. (aller)", "vais", ["vas", "va", "vont"], "I am going to Accra tomorrow.", "aller: je vais, tu vas, il va, nous allons, vous allez, ils vont.");
  N("conj", 1, "Où ____-tu ? (aller)", "vas", ["vais", "va", "allez"], "Where are you going?", "tu vas.");
  N("conj", 1, "Elle ____ à l'école. (aller)", "va", ["vas", "vais", "vont"], "She goes to school.", "il/elle va.");
  N("conj", 1, "Ils ____ au marché. (aller)", "vont", ["va", "allons", "allez"], "They go to the market.", "ils vont (irregular!).");
  N("conj", 2, "Je ____ venir ce soir. (pouvoir)", "peux", ["peut", "peuvent", "pouvons"], "I can come tonight.", "pouvoir: je peux, tu peux, il peut, nous pouvons, vous pouvez, ils peuvent.");
  N("conj", 2, "Elle ____ parler anglais. (pouvoir)", "peut", ["peux", "peuvent", "pouvez"], "She can speak English.", "il/elle peut.");
  N("conj", 2, "Nous ne ____ pas rester. (pouvoir)", "pouvons", ["pouvez", "peuvent", "peux"], "We cannot stay.", "nous pouvons.");
  N("conj", 2, "Elles ne ____ pas venir. (pouvoir)", "peuvent", ["peut", "peux", "pouvez"], "They cannot come.", "elles peuvent.");
  N("conj", 2, "Qu'est-ce que vous ____ ? (faire)", "faites", ["faisons", "font", "fait"], "What are you doing?", "faire: je fais, tu fais, il fait, nous faisons, vous faites, ils font.");
  N("conj", 2, "Ils ____ du sport. (faire)", "font", ["fait", "faites", "faisons"], "They do sport.", "ils font.");
  N("conj", 2, "Je ____ un café. (vouloir)", "veux", ["veut", "voulons", "veulent"], "I want a coffee.", "vouloir: je veux, tu veux, il veut, nous voulons, vous voulez, ils veulent.");
  N("conj", 2, "Nous ____ partir. (vouloir)", "voulons", ["voulez", "veulent", "veux"], "We want to leave.", "nous voulons.");
  N("conj", 2, "Dans quelle phrase prononce-t-on le « s » de « ils » comme un [z] ?", "Ils ont faim.", ["Ils sont grands.", "Ils vont à Accra.", "Ils parlent français."], "In which sentence is the 's' of 'ils' pronounced [z]?", "Liaison: the s of ils/vous/nous links to a following vowel sound (ils ont = [il-z-on]). Before a consonant it is silent (ils sont, ils vont).");
  N("conj", 3, "Dans « vous allez », on entend…", "un [z] de liaison entre « vous » et « allez »", ["le t final de « vous »", "aucun lien entre les mots", "un [k] entre les mots"], "In 'vous allez' you hear…", "The s of vous becomes [z] before the vowel of allez: vous_allez.");
  N("conj", 3, "Comment prononce-t-on « ils parlent » ?", "comme « ils parle » (le -ent est muet)", ["« ils parlent » avec un [t]", "« ils parlant »", "« ils parlon »"], "How is 'ils parlent' pronounced?", "The ending -ent of a verb in the plural is silent: parlent sounds like parle.");
  N("conj", 3, "Quelle forme se prononce comme « je peux » ?", "tu peux", ["il peut", "ils peuvent", "nous pouvons"], "Which form sounds like 'je peux'?", "je peux and tu peux are written alike and sound the same; il peut sounds like peux too, but the spelling differs.");
  N("conj", 2, "Elle ____ un frère. (« a » ou « à » ?)", "a", ["à", "as", "ont"], "She has a brother.", "a (no accent) = the verb avoir; à (accent) = the preposition (to, at).");
  N("conj", 2, "Il va ____ marché. (« à » ou « a » ?)", "au", ["a", "à la", "du"], "He is going to the market.", "à + le = au. The preposition has an accent; the verb a does not.");
  N("conj", 2, "Il est étudiant ____ elle est professeur.", "et", ["est", "ai", "a"], "He is a student and she is a teacher.", "et = and; est = is. Both sound the same, so check the meaning.");
  N("conj", 2, "Ils ____ ghanéens. (être)", "sont", ["ont", "est", "sommes"], "They are Ghanaian.", "sont = être (are); ont = avoir (have). The first sound differs: [s] vs a vowel.");

  /* ================= 7 · DINING ================= */
  N("dine", 1, "Pour demander la carte au restaurant, on dit :", "Je peux avoir la carte, s'il vous plaît ?", ["Je peux avoir l'addition, s'il vous plaît ?", "Je peux avoir la clé, s'il vous plaît ?", "Je peux avoir un lit, s'il vous plaît ?"], "To ask for the menu at the restaurant, you say: May I have the menu, please?", "La carte (or le menu) is the list of dishes.");
  N("dine", 1, "Pour payer, on dit :", "L'addition, s'il vous plaît.", ["La carte, s'il vous plaît.", "Une table pour deux.", "Bon appétit !"], "To pay you say: The bill, please.", "L'addition = the bill.");
  N("dine", 1, "« Je voudrais une table pour deux personnes » signifie…", "I would like a table for two people", ["I want two tables", "I have a table for two", "We are two waiters"], "Translation.", "Je voudrais = I would like (polite); pour deux personnes = for two people.");
  N("dine", 1, "Dans un repas français, le plat principal vient après…", "l'entrée", ["le dessert", "le café", "le fromage"], "In a French meal the main course comes after the starter.", "Order: entrée → plat principal → fromage → dessert → café.");
  N("dine", 1, "Le dessert vient…", "à la fin du repas", ["avant l'entrée", "avant le plat principal", "au petit déjeuner seulement"], "Dessert comes at the end of the meal.", "Dessert is the last course (before coffee).");
  N("dine", 2, "« Bon appétit ! » On répond :", "Merci, vous aussi !", ["De rien, monsieur.", "Je suis désolé.", "Au revoir !"], "'Enjoy your meal!' You answer: Thank you, you too!", "Merci, vous aussi (or toi aussi) is the usual reply.");
  N("dine", 1, "Le serveur demande : « Qu'est-ce que vous désirez comme boisson ? » Vous répondez :", "Une eau minérale, s'il vous plaît.", ["Une chambre double, s'il vous plaît.", "Un billet pour Paris.", "La première rue à gauche."], "The waiter asks what you would like to drink. You answer: A mineral water, please.", "Boisson = drink. Answer with a drink.");
  N("dine", 2, "« Un petit déjeuner » est…", "le premier repas du jour", ["le dernier repas du soir", "un repas de midi", "un dessert"], "A 'petit déjeuner' is the first meal of the day.", "petit déjeuner = breakfast, déjeuner = lunch, dîner = dinner.");
  N("dine", 2, "On mange le « dîner »…", "le soir", ["le matin", "à midi", "à minuit seulement"], "You eat 'dîner' in the evening.", "dîner = dinner (evening).");
  N("dine", 2, "Je suis végétarien : je ne mange pas ____ viande.", "de", ["de la", "du", "la"], "I am vegetarian: I don't eat meat.", "After ne … pas the partitive becomes de: pas de viande.");
  N("dine", 2, "Dans « Je prends le menu à quinze euros », « prendre » signifie…", "to have / to take", ["to bring", "to cook", "to pay"], "In 'Je prends le menu à quinze euros', 'prendre' means…", "In a restaurant prendre = to have (Je prends = I'll have).");
  N("dine", 2, "« C'est délicieux ! » signifie…", "It is delicious!", ["It is expensive!", "It is cold!", "It is closed!"], "Translation.", "délicieux = delicious.");
  N("dine", 2, "Le client dit : « Je voudrais réserver une table pour ce soir. » Il…", "réserve une table", ["paie l'addition", "commande un dessert", "demande la monnaie"], "The customer says he would like to book a table for tonight. He…", "réserver = to book.");
  N("dine", 3, "Quelle phrase est polie ?", "Je voudrais un café, s'il vous plaît.", ["Donne-moi un café.", "Je veux un café maintenant.", "Un café !"], "Which sentence is polite?", "Je voudrais … s'il vous plaît is the polite way to order.");
  N("dine", 2, "« Qu'est-ce que vous prenez ? » veut dire…", "What will you have?", ["What do you cook?", "Where do you eat?", "How much is it?"], "Translation.", "Qu'est-ce que vous prenez ? = What will you have?");
  N("dine", 2, "« Une carafe d'eau » est…", "a jug of water", ["a bottle of juice", "a glass of wine", "a cup of tea"], "A 'carafe d'eau' is a jug of water.", "carafe = jug, usually free tap water.");
  N("dine", 3, "Dans le dialogue : « Ça fait combien ? – 30 euros. » On parle…", "du prix", ["de l'heure", "de la météo", "du menu du jour"], "In the dialogue 'How much is it? – 30 euros.' they are talking about…", "Ça fait combien ? asks for the total price.");
  N("dine", 3, "Le serveur dit : « Voilà l'addition ! » Que fait le client ?", "Il paie.", ["Il commande l'entrée.", "Il réserve une table.", "Il demande la carte."], "The waiter says 'Here is the bill!' What does the customer do?", "After the bill, the customer pays.");
  N("dine", 3, "Pour manger du fromage et du dessert, on dit : « Qu'est-ce que vous avez comme… ? »", "desserts", ["entrées chaudes", "chambres", "billets"], "To ask what desserts there are, you say: What do you have as desserts?", "avoir comme + course: what do you have for…");
  N("dine", 2, "« Je suis allergique aux arachides » signifie…", "I am allergic to peanuts", ["I love peanuts", "I am hungry for peanuts", "I don't have peanuts"], "Translation.", "allergique à + noun = allergic to.");

  /* ================= 8 · READING PASSAGES ================= */
  const rd = (pass, items) => items.forEach(it => {
    const stem = pass + "\n\n" + it[0];
    R.push(["reading", it[2] || 2, stem, it[1], ["Vrai", "Faux", "On ne peut pas savoir"].filter(x => x !== it[1]), it[3], "My list"]);
    NB[stem + "|" + it[1]] = [it[4], it[3], TIP.read];
  });
  const P1 = "Aya et Kofi mangent au restaurant « Chez Mamie » samedi soir. Aya prend une salade en entrée, puis du poulet avec du riz. Kofi n'aime pas la viande : il commande du poisson et des légumes. Comme boisson, ils prennent de l'eau minérale. Le dîner coûte soixante cedis. Aya paie l'addition.";
  P.push([P1.slice(0, 40), "Aya and Kofi eat at the restaurant 'Chez Mamie' on Saturday evening. Aya has a salad as a starter, then chicken with rice. Kofi doesn't like meat: he orders fish and vegetables. For drinks they have mineral water. Dinner costs sixty cedis. Aya pays the bill."]);
  rd(P1, [
    ["Kofi aime la viande.", "Faux", 1, "The text says « Kofi n'aime pas la viande ». The statement says the opposite.", "Kofi likes meat."],
    ["Aya mange du poulet.", "Vrai", 1, "« du poulet avec du riz » is in the text.", "Aya eats chicken."],
    ["Ils boivent du jus d'orange.", "Faux", 2, "They have « de l'eau minérale », not juice.", "They drink orange juice."],
    ["Le restaurant est fermé le dimanche.", "On ne peut pas savoir", 2, "The text never mentions when the restaurant is closed.", "The restaurant is closed on Sundays."],
    ["Kofi paie l'addition.", "Faux", 2, "« Aya paie l'addition », not Kofi.", "Kofi pays the bill."],
    ["Ils prennent un dessert.", "On ne peut pas savoir", 2, "A dessert is not mentioned at all.", "They have a dessert."],
    ["Le dîner coûte soixante cedis.", "Vrai", 1, "« Le dîner coûte soixante cedis » is in the text.", "Dinner costs sixty cedis."],
  ]);
  const P2 = "Je m'appelle Ama, j'ai vingt ans. J'étudie le droit à l'université de Kumasi. Mon père est médecin et ma mère est commerçante au marché. J'ai un frère, Kwame, qui a quinze ans. Nous habitons à Kumasi, dans une grande maison. Le week-end, je vais à l'église et j'aide ma mère au marché.";
  P.push([P2.slice(0, 40), "My name is Ama, I am twenty. I study law at the university of Kumasi. My father is a doctor and my mother is a trader at the market. I have a brother, Kwame, who is fifteen. We live in Kumasi, in a big house. At the weekend I go to church and I help my mother at the market."]);
  rd(P2, [
    ["Ama est étudiante.", "Vrai", 1, "« J'étudie le droit à l'université » = she is a student.", "Ama is a student."],
    ["Le père d'Ama est commerçant.", "Faux", 1, "« Mon père est médecin ». The mother is the trader.", "Ama's father is a trader."],
    ["Ama a une sœur.", "Faux", 2, "She has a brother (« un frère, Kwame »), the text says nothing about a sister.", "Ama has a sister."],
    ["Ama habite à Accra.", "Faux", 1, "« Nous habitons à Kumasi ».", "Ama lives in Accra."],
    ["Kwame a quinze ans.", "Vrai", 1, "« un frère, Kwame, qui a quinze ans ».", "Kwame is fifteen."],
    ["La maison est petite.", "Faux", 2, "« une grande maison » = a big house.", "The house is small."],
    ["Ama aime le football.", "On ne peut pas savoir", 2, "Football is never mentioned.", "Ama likes football."],
    ["Le week-end, Ama aide sa mère.", "Vrai", 2, "« Le week-end … j'aide ma mère au marché ».", "At weekends Ama helps her mother."],
  ]);
  const P3 = "Demain, c'est samedi. Mes amis et moi, nous allons au cinéma à quinze heures. Après le film, nous allons manger dans un restaurant près de la gare. Mon ami Paul ne vient pas : il va rendre visite à ses grands-parents à Takoradi.";
  P.push([P3.slice(0, 40), "Tomorrow is Saturday. My friends and I are going to the cinema at three o'clock (15:00). After the film we are going to eat at a restaurant near the station. My friend Paul isn't coming: he is going to visit his grandparents in Takoradi."]);
  rd(P3, [
    ["Ils vont au cinéma demain.", "Vrai", 1, "« Demain, c'est samedi … nous allons au cinéma ».", "They are going to the cinema tomorrow."],
    ["Le film commence à dix-sept heures.", "Faux", 2, "The text says « à quinze heures ».", "The film starts at 17:00."],
    ["Paul va au restaurant avec les amis.", "Faux", 2, "« Paul ne vient pas ».", "Paul goes to the restaurant with the friends."],
    ["Les grands-parents de Paul habitent à Takoradi.", "Vrai", 2, "« ses grands-parents à Takoradi ».", "Paul's grandparents live in Takoradi."],
    ["Le restaurant est loin de la gare.", "Faux", 2, "« près de la gare » = near the station.", "The restaurant is far from the station."],
    ["Ils prennent le bus pour aller au cinéma.", "On ne peut pas savoir", 2, "Transport is not mentioned.", "They take the bus to the cinema."],
  ]);
  const P4 = "Pour aller à la poste, prenez la première rue à gauche, puis continuez tout droit. La poste est en face de la banque, à côté du supermarché.";
  P.push([P4.slice(0, 40), "To get to the post office, take the first street on the left, then keep going straight. The post office is opposite the bank, next to the supermarket."]);
  rd(P4, [
    ["La poste est à côté du supermarché.", "Vrai", 1, "« à côté du supermarché ».", "The post office is next to the supermarket."],
    ["Il faut tourner à droite.", "Faux", 1, "« la première rue à gauche » = left.", "You must turn right."],
    ["La banque est derrière la poste.", "Faux", 2, "« en face de la banque » = opposite.", "The bank is behind the post office."],
    ["La poste est fermée le dimanche.", "On ne peut pas savoir", 2, "Opening days are never mentioned.", "The post office is closed on Sundays."],
    ["Après la première rue, on continue tout droit.", "Vrai", 1, "« puis continuez tout droit ».", "After the first street you go straight on."],
  ]);
})(window.FR_ROWS, window.FR_NOTE_BY_KEY);
