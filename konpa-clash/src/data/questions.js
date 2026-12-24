// Trilingual verified question pool (Kreyòl / Français / English).
// Game content: `question` and `hint` each carry {kw, fr, en}. Options
// stay as a single array — nearly all are proper nouns (band names,
// years, artist names) that read the same in every language.
// `category` is a key resolved through the i18n dictionary.

const CATEGORY_LABELS = {
  klasik:      { kw: 'Klasik',           fr: 'Classique',          en: 'Classic' },
  ane:         { kw: 'Ane',              fr: 'Année',              en: 'Year' },
  old_school:  { kw: 'Old-School',       fr: 'Old-School',         en: 'Old-School' },
  atis:        { kw: 'Atis',             fr: 'Artiste',            en: 'Artist' },
  difisil:     { kw: 'Difisil',          fr: 'Difficile',          en: 'Hard' },
  nouvo:       { kw: 'Nouvo Jenerasyon', fr: 'Nouvelle Génération', en: 'New Generation' },
  fondate:     { kw: 'Fondatè',          fr: 'Fondateurs',         en: 'Founders' },
  istwa:       { kw: 'Istwa',            fr: 'Histoire',           en: 'History' },
  etimoloji:   { kw: 'Etimoloji',        fr: 'Étymologie',         en: 'Etymology' },
  enstriman:   { kw: 'Enstriman',        fr: 'Instrument',         en: 'Instrument' },
  konpa_love:  { kw: 'Konpa Love',       fr: 'Konpa Love',         en: 'Konpa Love' },
  rasin:       { kw: 'Rasin',            fr: 'Racine',             en: 'Roots' },
  kilti:       { kw: 'Kilti',            fr: 'Culture',            en: 'Culture' },
};

export function categoryLabel(key, lang) {
  return CATEGORY_LABELS[key]?.[lang] || CATEGORY_LABELS[key]?.kw || key;
}

// Four "card types" — the deck archetypes from the physical game, mapped
// onto the digital question pool so both versions share one source of
// truth. Each question auto-derives its card type from its category key:
//   - fondate, difisil, etimoloji → LEGEND (hardest / historic moments)
//   - everything else → KNOWLEDGE (standard trivia)
// NAME_THAT_SONG and CLASH stay reserved for future game modes that need
// audio or a live opponent — they're surfaced in the UI as the 4-card
// badge set, but no regular questions live under them yet.
export const CARD_TYPES = {
  knowledge:       { emoji: '🃏', labelKw: 'Konesans',     labelFr: 'Connaissance',     labelEn: 'Knowledge' },
  name_that_song:  { emoji: '🎵', labelKw: 'Non Chante a', labelFr: 'Nomme la Chanson', labelEn: 'Name That Song' },
  clash:           { emoji: '⚔️', labelKw: 'Clash',        labelFr: 'Clash',            labelEn: 'Clash' },
  legend:          { emoji: '👑', labelKw: 'Lejand',       labelFr: 'Légende',          labelEn: 'Legend' },
};

const LEGEND_CATEGORIES = new Set(['fondate', 'difisil', 'etimoloji']);

function deriveCardType(q) {
  if (q.cardType) return q.cardType;
  if (LEGEND_CATEGORIES.has(q.category)) return 'legend';
  // Specific curated Legend moments — historic rivalries, founding dates,
  // presidential facts, Grammy nominations.
  if (['q10', 'q50', 'q88', 'q99', 'q107'].includes(q.id)) return 'legend';
  return 'knowledge';
}

export function cardTypeLabel(type, lang) {
  const t = CARD_TYPES[type] || CARD_TYPES.knowledge;
  return lang === 'fr' ? t.labelFr : lang === 'en' ? t.labelEn : t.labelKw;
}

export function cardTypeEmoji(type) {
  return (CARD_TYPES[type] || CARD_TYPES.knowledge).emoji;
}

// Short helper so the data below stays readable.
const T = (kw, fr, en) => ({ kw, fr, en });

export const VERIFIED_QUESTIONS = [
  { id:'q1', category:'klasik',
    question: T('Kiyès yo konsidere kòm papa konpa a?',
                'Qui est considéré comme le père du konpa?',
                'Who is considered the father of konpa?'),
    hint: T('Fondatè son an, 1955.', 'Fondateur du son, 1955.', 'Founder of the sound, 1955.'),
    options: ['Nemours Jean-Baptiste', 'Webert Sicot', 'Coupé Cloué', 'Tabou Combo'],
    correctIndex: 0 },

  { id:'q2', category:'ane',
    question: T('Nan ki ane konpa dirèk te kreye?',
                'En quelle année le konpa direct a-t-il été créé?',
                'In what year was konpa direct created?'),
    hint: T('Yon dat istorik.', 'Une date historique.', 'A historic date.'),
    options: ['1945', '1955', '1962', '1971'],
    correctIndex: 1 },

  { id:'q3', category:'old_school',
    question: T('Nan ki vil Carimi te fòme?',
                'Dans quelle ville Carimi a-t-il été formé?',
                'In which city was Carimi formed?'),
    hint: T('Pa Ayiti…', 'Pas en Haïti…', 'Not in Haiti…'),
    options: ['Pòtoprens', 'New York City', 'Mayami', 'Monreyal'],
    correctIndex: 1 },

  { id:'q4', category:'atis',
    question: T("Non 'Carimi' soti nan premye lèt ki twa non?",
                "Le nom 'Carimi' vient des premières lettres de quels trois prénoms?",
                "The name 'Carimi' comes from the first letters of which three names?"),
    hint: T('Ca-Ri-Mi.', 'Ca-Ri-Mi.', 'Ca-Ri-Mi.'),
    options: ['Carl, Rico, Miki', 'Carlo, Richard, Mickael', 'Carlos, Rita, Max', 'Carla, Ricky, Milo'],
    correctIndex: 1 },

  { id:'q5', category:'difisil',
    question: T("Nan ki ane Carimi te lanse albòm 'Buzz' la?",
                "En quelle année Carimi a-t-il sorti l'album 'Buzz'?",
                "In what year did Carimi release the album 'Buzz'?"),
    hint: T('Pa konfonn ak Nasty Biznis (2004).', 'À ne pas confondre avec Nasty Biznis (2004).', "Don't confuse it with Nasty Biznis (2004)."),
    options: ['2004', '2006', '2009', '2013'],
    correctIndex: 2 },

  { id:'q6', category:'nouvo',
    question: T('Apre Carimi, ki gwoup Richard Cavé te fonde?',
                'Après Carimi, quel groupe Richard Cavé a-t-il fondé?',
                'After Carimi, which group did Richard Cavé found?'),
    hint: T('Dènye vag la.', 'La dernière vague.', 'The newest wave.'),
    options: ['Nu Look', 'Kaï', '5lan', 'Harmonik'],
    correctIndex: 1 },

  { id:'q7', category:'klasik',
    question: T('Ki gwo saksofonis ki te rival Nemours e ki te kreye stil "cadence rampa" la?',
                'Quel grand saxophoniste, rival de Nemours, a créé le style "cadence rampa"?',
                'Which great saxophonist, Nemours\'s rival, created the "cadence rampa" style?'),
    hint: T('Rivalite yo te fini ak yon match foutbòl 1–1.',
            'Leur rivalité s\'est terminée par un match de foot 1–1.',
            'Their rivalry ended with a 1–1 soccer match.'),
    options: ['Coupé Cloué', 'Webert Sicot', 'Ti Manno', 'Shleu Shleu'],
    correctIndex: 1 },

  { id:'q8', category:'old_school',
    question: T('Ki premye albòm Carimi ki te fè yo popilè?',
                'Quel est le premier album qui a rendu Carimi célèbre?',
                "What was Carimi's debut album that made them famous?"),
    hint: T('Lanse mwa Jiyè 2001.', 'Sorti en juillet 2001.', 'Released in July 2001.'),
    options: ['Ayiti Bang Bang', 'Buzz', 'Invasion', 'Nasty Biznis'],
    correctIndex: 0 },

  { id:'q9', category:'old_school',
    question: T('Nan ki ane Carimi te ofisyèlman fini kòm yon gwoup?',
                'En quelle année Carimi s\'est-il officiellement séparé?',
                'In what year did Carimi officially end?'),
    hint: T('Mickael Guirand te kite gwoup la.', 'Mickael Guirand a quitté le groupe.', 'Mickael Guirand left the group.'),
    options: ['2013', '2016', '2018', '2020'],
    correctIndex: 1 },

  { id:'q10', category:'klasik',
    question: T('Ki non premye òkès Nemours ak Sicot te fòme ansanm an 1955?',
                'Quel est le nom du premier orchestre que Nemours et Sicot ont formé ensemble en 1955?',
                'What was the name of the first band Nemours and Sicot formed together in 1955?'),
    hint: T('Anvan rivalite a te kòmanse.', 'Avant le début de la rivalité.', 'Before the rivalry started.'),
    options: ['Ensemble Nemours', 'Conjunto International', 'Tropicana', 'Septentrional'],
    correctIndex: 1 },

  { id:'q11', category:'rasin',
    question: T('Ki gwoup rasin ki te fè albòm "Vodou Adjae" (1991) e ki te nominé pou yon Grammy?',
                'Quel groupe rasin a sorti l\'album "Vodou Adjae" (1991) et a été nominé aux Grammy?',
                'Which rasin group released "Vodou Adjae" (1991) and was Grammy-nominated?'),
    hint: T('Yon bann depi Pòtoprens.', 'Un groupe de Port-au-Prince.', 'A band from Port-au-Prince.'),
    options: ['Boukman Eksperyans', 'RAM', 'Boukan Ginen', 'Racine Mapou'],
    correctIndex: 0 },

  { id:'q12', category:'rasin',
    question: T('Ki gwoup rasin te fè "Kalfou Danjere" (1992), yon albòm yo te bane an Ayiti?',
                'Quel groupe rasin a sorti "Kalfou Danjere" (1992), un album banni en Haïti?',
                'Which rasin group released "Kalfou Danjere" (1992), an album banned in Haiti?'),
    hint: T('Menm gwoup "Vodou Adjae".', 'Même groupe que "Vodou Adjae".', 'Same group as "Vodou Adjae".'),
    options: ['Boukman Eksperyans', 'RAM', 'Foula', 'Boukan Ginen'],
    correctIndex: 0 },

  { id:'q13', category:'fondate',
    question: T('Ki non òkès Nemours ki te devlope Konpa Dirèk la?',
                'Quel est le nom de l\'orchestre de Nemours qui a développé le Konpa Direct?',
                "What was the name of Nemours's band that developed Konpa Direct?"),
    hint: T('Òkès li te mete sou pye apre 1955.', 'L\'orchestre qu\'il a fondé après 1955.', 'The band he founded after 1955.'),
    options: ['Ensemble Aux Calebasses', 'Jazz des Jeunes', 'Tabou Combo', 'Les Shleu-Shleu'],
    correctIndex: 0 },

  { id:'q14', category:'etimoloji',
    question: T('Nan ki lang mo "Compás" la soti?',
                'De quelle langue vient le mot "Compás"?',
                'What language does the word "Compás" come from?'),
    hint: T('Yon lang Ewopeyen.', 'Une langue européenne.', 'A European language.'),
    options: ['Fransè', 'Panyòl', 'Anglè', 'Italyen'],
    correctIndex: 1 },

  { id:'q15', category:'etimoloji',
    question: T('Kisa mo "Compás" vle di nan lang panyòl?',
                'Que signifie le mot "Compás" en espagnol?',
                'What does "Compás" mean in Spanish?'),
    hint: T('Yon tèm mizik.', 'Un terme musical.', 'A musical term.'),
    options: ['Lanmou', 'Dans', 'Mezi oswa ritm', 'Chante'],
    correctIndex: 2 },

  { id:'q16', category:'istwa',
    question: T('Nan ki vil ann Ayiti Konpa Dirèk te pran nesans?',
                'Dans quelle ville d\'Haïti le Konpa Direct est-il né?',
                'In which Haitian city was Konpa Direct born?'),
    hint: T('Kapital peyi a.', 'La capitale du pays.', 'The capital of the country.'),
    options: ['Okap', 'Jakmèl', 'Pòtoprens', 'Okay'],
    correctIndex: 2 },

  { id:'q17', category:'istwa',
    question: T('Ki mouvman mizikal ki te vin popilè nan ane 1960 yo ak ti gwoup mizisyen?',
                'Quel mouvement musical est devenu populaire dans les années 1960 avec de petits groupes?',
                'Which musical movement became popular in the 1960s with small bands?'),
    hint: T('Ti gwoup ak gita elektrik.', 'Petits groupes avec guitares électriques.', 'Small bands with electric guitars.'),
    options: ['Mini-Jazz', 'Rasin', 'Twoubadou', 'Rap Kreyòl'],
    correctIndex: 0 },

  { id:'q18', category:'enstriman',
    question: T('Ki enstriman Nemours te konn jwe?',
                'De quel instrument jouait Nemours?',
                'What instrument did Nemours play?'),
    hint: T('Yon enstriman van.', 'Un instrument à vent.', 'A wind instrument.'),
    options: ['Saksofòn', 'Pyano', 'Gita', 'Vyolon'],
    correctIndex: 0 },

  { id:'q19', category:'atis',
    question: T('Ki vre non Coupé Cloué?',
                'Quel est le vrai nom de Coupé Cloué?',
                "What is Coupé Cloué's real name?"),
    hint: T('Yon lejand konpa twoubadou.', 'Une légende du konpa troubadou.', 'A legend of troubadou konpa.'),
    options: ['Jean Gesner Henry', 'Dadou Pasquet', 'Roger Eugène', 'Robert Martino'],
    correctIndex: 0 },

  { id:'q20', category:'old_school',
    question: T('Ki vre non chantè Tabou Combo yo rele "Shoubou"?',
                'Quel est le vrai nom du chanteur de Tabou Combo surnommé "Shoubou"?',
                "What is the real name of the Tabou Combo singer known as 'Shoubou'?"),
    hint: T('Vwa ikonik gwoup la.', 'La voix emblématique du groupe.', "The band's iconic voice."),
    options: ['Roger Eugène', 'Yvon André', 'Herman Nau', 'Adolphe Chancy'],
    correctIndex: 0 },

  { id:'q21', category:'old_school',
    question: T('Nan ki ane Tabou Combo te lanse albòm "8th Sacrement"?',
                'En quelle année Tabou Combo a-t-il sorti l\'album "8th Sacrement"?',
                'In what year did Tabou Combo release the album "8th Sacrement"?'),
    hint: T('Mitan ane 1970 yo.', 'Milieu des années 1970.', 'Mid-1970s.'),
    options: ['1972', '1974', '1978', '1981'],
    correctIndex: 1 },

  { id:'q22', category:'old_school',
    question: T('Ki chante Tabou Combo ki te vin yon klasik entènasyonal, soti sou "8th Sacrement"?',
                'Quelle chanson de Tabou Combo, tirée de "8th Sacrement", est devenue un classique international?',
                'Which Tabou Combo song from "8th Sacrement" became an international classic?'),
    hint: T('Non yon gwo vil.', 'Le nom d\'une grande ville.', 'The name of a major city.'),
    options: ['New York City', 'Mabouya', 'Anba Dra', 'Boléro'],
    correctIndex: 0 },

  { id:'q23', category:'old_school',
    question: T('Ki gwoup Dadou Pasquet te kite an 1976 pou l te fonde Magnum Band?',
                'Quel groupe Dadou Pasquet a-t-il quitté en 1976 pour fonder Magnum Band?',
                'Which group did Dadou Pasquet leave in 1976 to found Magnum Band?'),
    hint: T('Yon gwoup ki te deja nan New York.', 'Un groupe déjà installé à New York.', 'A group already based in New York.'),
    options: ['Skah-Shah', 'Tabou Combo', 'Les Shleu-Shleu', 'D.P. Express'],
    correctIndex: 1 },

  { id:'q24', category:'atis',
    question: T('Ki enstriman Dadou Pasquet te renome pou li?',
                'De quel instrument Dadou Pasquet était-il réputé?',
                'Which instrument was Dadou Pasquet famous for?'),
    hint: T('Enstriman akòd.', 'Un instrument à cordes.', 'A string instrument.'),
    options: ['Gita', 'Saksofòn', 'Twonpèt', 'Pyano'],
    correctIndex: 0 },

  { id:'q25', category:'old_school',
    question: T('Nan ki vil System Band te fonde an 1981?',
                'Dans quelle ville System Band a-t-il été fondé en 1981?',
                'In which city was System Band founded in 1981?'),
    hint: T('Dyaspora ayisyen.', 'La diaspora haïtienne.', 'The Haitian diaspora.'),
    options: ['Miami', 'Pòtoprens', 'New York', 'Boston'],
    correctIndex: 2 },

  { id:'q26', category:'old_school',
    question: T('Ki de ansyen manm Les Frères Déjean ki te lanse System Band an 1981?',
                'Quels deux anciens membres de Les Frères Déjean ont lancé System Band en 1981?',
                'Which two former Les Frères Déjean members launched System Band in 1981?'),
    hint: T('De vwa ikonik.', 'Deux voix emblématiques.', 'Two iconic voices.'),
    options: ['Isnard Douby ak Harold Joseph', 'Dadou ak Claude Pasquet', 'Nemours ak Sicot', 'Roberto ak Reynaldo Martino'],
    correctIndex: 0 },

  { id:'q27', category:'nouvo',
    question: T('Anvan Arly Larivière te fonde Nu-Look, nan ki gwoup li te chante?',
                'Avant de fonder Nu-Look, dans quel groupe Arly Larivière chantait-il?',
                'Before founding Nu-Look, which group did Arly Larivière sing in?'),
    hint: T('Yon gwoup dyaspora.', 'Un groupe de la diaspora.', 'A diaspora group.'),
    options: ["D'Zine", 'Carimi', 'Tabou Combo', 'K-Dans'],
    correctIndex: 0 },

  { id:'q28', category:'nouvo',
    question: T('Ki moun ki te mete Nu-Look sou pye ansanm ak Arly Larivière an 2000?',
                'Qui a cofondé Nu-Look avec Arly Larivière en 2000?',
                'Who co-founded Nu-Look with Arly Larivière in 2000?'),
    hint: T('Pita li te fonde dISIP.', 'Il a plus tard fondé dISIP.', 'He later founded dISIP.'),
    options: ['Pipo', 'Gazzman Couleur', 'Richie', 'Mickael Guirand'],
    correctIndex: 1 },

  { id:'q29', category:'nouvo',
    question: T('Nan ki vil Nu-Look te pran nesans?',
                'Dans quelle ville Nu-Look est-il né?',
                'In which city was Nu-Look born?'),
    hint: T('Kapital konpa Florid la.', 'La capitale konpa de Floride.', 'The Florida capital of konpa.'),
    options: ['New York', 'Miami', 'Boston', 'Pòtoprens'],
    correctIndex: 1 },

  { id:'q30', category:'nouvo',
    question: T('Ki gwoup Gazzman Couleur te fonde apre li te kite Nu-Look?',
                'Quel groupe Gazzman Couleur a-t-il fondé après avoir quitté Nu-Look?',
                'Which group did Gazzman Couleur found after leaving Nu-Look?'),
    hint: T('Konsòn "d" minuskil.', 'Un "d" minuscule en initiale.', 'Starts with a lowercase "d".'),
    options: ['dISIP', 'KAI', 'Vayb', 'EKIP'],
    correctIndex: 0 },

  { id:'q31', category:'nouvo',
    question: T('Nan ki ane Gazzman te kite Nu-Look pou l te fonde dISIP?',
                'En quelle année Gazzman a-t-il quitté Nu-Look pour fonder dISIP?',
                'In what year did Gazzman leave Nu-Look to found dISIP?'),
    hint: T('Mitan ane 2010 yo kòmanse.', 'Début des années 2010.', 'Start of the 2010s.'),
    options: ['2005', '2008', '2010', '2013'],
    correctIndex: 2 },

  { id:'q32', category:'atis',
    question: T('Nan ki ansyen gwoup twa fondatè Carimi yo te deja jwe ansanm an Ayiti?',
                'Dans quel groupe les trois fondateurs de Carimi avaient-ils déjà joué ensemble en Haïti?',
                "In which earlier group had Carimi's three founders already played together in Haiti?"),
    hint: T('Yon gwoup jèn moun.', 'Un groupe de jeunes.', 'A young-people band.'),
    options: ['K-Dans', "D'Zine", 'System Band', 'Magnum Band'],
    correctIndex: 0 },

  { id:'q33', category:'nouvo',
    question: T('Ki gwoup Mickael Guirand te fonde apre separasyon Carimi an 2016?',
                'Quel groupe Mickael Guirand a-t-il fondé après la séparation de Carimi en 2016?',
                "Which group did Mickael Guirand found after Carimi's 2016 split?"),
    hint: T('Vibs yo.', 'Les vibes.', 'The vibes.'),
    options: ['Vayb', 'KAI', 'Klass', 'Nu-Look'],
    correctIndex: 0 },

  { id:'q34', category:'atis',
    question: T('Ki de frè ki te fonde T-Vice?',
                'Quels deux frères ont fondé T-Vice?',
                'Which two brothers founded T-Vice?'),
    hint: T('Fanmi Martino.', 'La famille Martino.', 'The Martino family.'),
    options: ['Roberto ak Reynaldo Martino', 'Robert ak Dadou Pasquet', 'Carlo ak Richard Cavé', 'Gazzman ak Arly'],
    correctIndex: 0 },

  { id:'q35', category:'atis',
    question: T('Kiyès ki te papa Roberto ak Reynaldo Martino?',
                'Qui est le père de Roberto et Reynaldo Martino?',
                'Who is the father of Roberto and Reynaldo Martino?'),
    hint: T('Yon mizisyen Scorpio.', 'Un musicien de Scorpio.', 'A Scorpio musician.'),
    options: ['Nemours Jean-Baptiste', 'Robert Martino', 'Dadou Pasquet', 'Webert Sicot'],
    correctIndex: 1 },

  { id:'q36', category:'etimoloji',
    question: T('Kisa non "T-Vice" vle di?',
                'Que signifie le nom "T-Vice"?',
                'What does the name "T-Vice" mean?'),
    hint: T('Ti bagay.', 'Petite chose.', 'Something small.'),
    options: ['Ti Vice', 'Total Vice', 'Tropical Vice', 'The Vice'],
    correctIndex: 0 },

  { id:'q37', category:'old_school',
    question: T('Nan ki ane T-Vice te fòme?',
                'En quelle année T-Vice a-t-il été formé?',
                'In what year was T-Vice formed?'),
    hint: T('Kòmansman ane 90 yo.', 'Début des années 90.', 'Start of the 90s.'),
    options: ['1988', '1990', '1992', '1995'],
    correctIndex: 2 },

  { id:'q38', category:'old_school',
    question: T('Non kanaval yo konn bay T-Vice pou enèji li nan kanaval?',
                'Quel surnom carnaval donne-t-on à T-Vice pour son énergie?',
                'What carnival nickname does T-Vice have for its energy?'),
    hint: T('Yon tit wayalite.', 'Un titre de royauté.', 'A royal title.'),
    options: ['King of Love', 'Mèt Beton', 'King of Zouk', 'Wa Mini-Jazz'],
    correctIndex: 1 },

  { id:'q39', category:'old_school',
    question: T('Nan ki ane Djakout Mizik te kòmanse aktivite li?',
                'En quelle année Djakout Mizik a-t-il commencé son activité?',
                'In what year did Djakout Mizik begin?'),
    hint: T('Mitan ane 80 yo.', 'Milieu des années 80.', 'Mid-80s.'),
    options: ['1980', '1986', '1990', '1995'],
    correctIndex: 1 },

  { id:'q40', category:'nouvo',
    question: T('Nan ki ane divizyon Djakout Mizik te bay nesans ak Djakout #1?',
                'En quelle année la scission de Djakout Mizik a-t-elle donné naissance à Djakout #1?',
                'In what year did the Djakout Mizik split give birth to Djakout #1?'),
    hint: T('Kòmansman dènye deseni.', 'Début de la dernière décennie.', 'Start of the last decade.'),
    options: ['2006', '2008', '2010', '2014'],
    correctIndex: 2 },

  { id:'q41', category:'nouvo',
    question: T('Ki de moun ki te nan sant fondasyon gwoup Klass?',
                'Quels deux hommes étaient au cœur de la fondation de Klass?',
                "Which two men were at the heart of Klass's founding?"),
    hint: T('De vwa prensipal li.', 'Ses deux voix principales.', 'Its two main voices.'),
    options: ['Richie ak Pipo', 'Arly ak Gazzman', 'Carlo ak Richard', 'Shabba ak Pouchon'],
    correctIndex: 0 },

  { id:'q42', category:'nouvo',
    question: T('Nan ki ane Klass te fonde?',
                'En quelle année Klass a-t-il été fondé?',
                'In what year was Klass founded?'),
    hint: T('Kòmansman ane 2010 yo.', 'Début des années 2010.', 'Start of the 2010s.'),
    options: ['2008', '2010', '2012', '2015'],
    correctIndex: 2 },

  { id:'q43', category:'atis',
    question: T('Ki vre non Richie, youn nan fondatè Klass?',
                'Quel est le vrai nom de Richie, cofondateur de Klass?',
                "What is the real name of Richie, Klass's co-founder?"),
    hint: T('Non komèt ak non premye ki kòmanse ak R.', 'Prénom qui commence par R.', 'A given name starting with R.'),
    options: ['Jean Hérard Richard', 'Jean Richard Pierre', 'Richard Cavé', 'Richard Martino'],
    correctIndex: 0 },

  { id:'q44', category:'klasik',
    question: T('Ki gwoup Webert Sicot te fonde apre separasyon li ak Nemours?',
                'Quel groupe Webert Sicot a-t-il fondé après sa séparation d\'avec Nemours?',
                'Which group did Webert Sicot found after splitting from Nemours?'),
    hint: T('Non li parèt nan non gwoup la.', 'Son nom apparaît dans le nom du groupe.', 'His name appears in the band name.'),
    options: ['Ensemble Webert Sicot', 'Tabou Combo', 'Les Shleu-Shleu', 'D.P. Express'],
    correctIndex: 0 },

  { id:'q45', category:'rasin',
    question: T('Ki non yo bay mouvman mizikal ki mete ritm tradisyonèl ak tanbou Vodou ansanm ak mizik modèn?',
                'Quel nom donne-t-on au mouvement musical qui mêle rythmes traditionnels, tambour Vodou et musique moderne?',
                'What is the name of the movement blending traditional rhythms, Vodou drums, and modern music?'),
    hint: T('Mo sa a vle di "orijin."', 'Ce mot signifie "racine".', 'This word means "root".'),
    options: ['Rasin', 'Zouk', 'Salsa', 'Reggaeton'],
    correctIndex: 0 },

  { id:'q46', category:'rasin',
    question: T('Ki gwoup rasin ki te vin popilè ak chante "Ke m Pa Sote"?',
                'Quel groupe rasin est devenu populaire avec "Ke m Pa Sote"?',
                'Which rasin group became famous with "Ke m Pa Sote"?'),
    hint: T('Menm fanmi "Vodou Adjae."', 'Même famille que "Vodou Adjae".', 'Same family as "Vodou Adjae".'),
    options: ['Boukman Eksperyans', 'Carimi', 'Klass', 'Nu-Look'],
    correctIndex: 0 },

  { id:'q47', category:'rasin',
    question: T('Ki gwoup rasin yo asosye ak chantè Azor?',
                'Quel groupe rasin est associé au chanteur Azor?',
                'Which rasin group is associated with the singer Azor?'),
    hint: T('Non gwoup la gen Azor ladan li.', 'Le nom contient "Azor".', 'The name contains "Azor".'),
    options: ['Rasin Mapou de Azor', 'Boukman Eksperyans', 'RAM', 'Foula'],
    correctIndex: 0 },

  { id:'q48', category:'konpa_love',
    question: T('Ki gwoup Fabrice Rouzier ak Kéké Bélizaire te fonde an 1986?',
                'Quel groupe Fabrice Rouzier et Kéké Bélizaire ont-ils fondé en 1986?',
                'Which group did Fabrice Rouzier and Kéké Bélizaire found in 1986?'),
    hint: T('Non li se repete menm mo a.', 'Un nom qui répète le même mot.', 'A name that repeats the same word.'),
    options: ['Mizik Mizik', 'Carimi', 'Nu-Look', 'Harmonik'],
    correctIndex: 0 },

  { id:'q49', category:'kilti',
    question: T('Ki peyi ki pataje zile Ispayola ak Ayiti?',
                'Quel pays partage l\'île d\'Hispaniola avec Haïti?',
                'Which country shares the island of Hispaniola with Haiti?'),
    hint: T('Vwazen imedya nou.', 'Notre voisin immédiat.', 'Our immediate neighbor.'),
    options: ['Kiba', 'Jamayik', 'Repiblik Dominikèn', 'Pòtoriko'],
    correctIndex: 2 },

  { id:'q50', category:'istwa',
    question: T('Ki de lidè mizikal ki te nan gwo rivalite istorik nan kòmansman konpa?',
                'Quels deux leaders musicaux ont eu la grande rivalité historique des débuts du konpa?',
                'Which two musical leaders had the historic rivalry at the start of konpa?'),
    hint: T('De saksofonis.', 'Deux saxophonistes.', 'Two saxophonists.'),
    options: ['Nemours Jean-Baptiste ak Webert Sicot', 'Dadou Pasquet ak Shoubou', 'Carlo Vieux ak Richard Cavé', 'Isnard Douby ak Robert Martino'],
    correctIndex: 0 },

  { id:'q51', category:'atis',
    question: T('Ki twa chantè/mizisyen ki te fòme nwayo fondatè Carimi?',
                'Quels trois chanteurs/musiciens ont formé le noyau fondateur de Carimi?',
                "Which three singers/musicians formed Carimi's founding core?"),
    hint: T('Tout twa soti nan menm gwoup K-Dans.', 'Tous trois issus de K-Dans.', 'All three came from K-Dans.'),
    options: ['Carlo Vieux, Richard Cavé, Mickael Guirand', 'Carlo Vieux, Richie, Pipo', 'Richard Cavé, Gazzman, Arly', 'Mickael Guirand, Shabba, Steeve Khé'],
    correctIndex: 0 },

  { id:'q52', category:'nouvo',
    question: T('Ki vre non chantè Djakout #1 yo rele Shabba?',
                'Quel est le vrai nom du chanteur de Djakout #1 surnommé Shabba?',
                "What is the real name of Djakout #1's singer Shabba?"),
    hint: T('Non ki kòmanse ak H.', 'Un prénom qui commence par H.', 'A name starting with H.'),
    options: ['Hervé Anténor', 'Auguste Duverger', 'Yves Valbrun', 'Réginald Bastien'],
    correctIndex: 0 },

  { id:'q53', category:'fondate',
    question: T('Nan ki ane Tabou Combo te fòme?',
                'En quelle année Tabou Combo a-t-il été formé?',
                'In what year was Tabou Combo formed?'),
    hint: T("Lè Mini-Jazz la t ap toupe.", 'À l\'époque du Mini-Jazz.', 'During the Mini-Jazz era.'),
    options: ['1965', '1968', '1972', '1975'],
    correctIndex: 1 },

  { id:'q54', category:'old_school',
    question: T('Kiyès ki te ko-fondatè Tabou Combo ansanm ak Herman Nau an 1968?',
                'Qui a cofondé Tabou Combo avec Herman Nau en 1968?',
                'Who co-founded Tabou Combo with Herman Nau in 1968?'),
    hint: T('Yon gitaris.', 'Un guitariste.', 'A guitarist.'),
    options: ['Albert Chancy Jr.', 'Shoubou', 'Dadou Pasquet', 'Fanfan Yves Joseph'],
    correctIndex: 0 },

  { id:'q55', category:'atis',
    question: T('Nan ki ane Carimi te lanse albòm "Nasty Biznis"?',
                'En quelle année Carimi a-t-il sorti "Nasty Biznis"?',
                'In what year did Carimi release "Nasty Biznis"?'),
    hint: T('Youn apre "Poze Aki".', 'Juste après "Poze Aki".', 'Right after "Poze Aki".'),
    options: ['2003', '2004', '2005', '2006'],
    correctIndex: 1 },

  { id:'q56', category:'atis',
    question: T('Nan ki ane Carimi te lanse albòm "Are U Ready?"?',
                'En quelle année Carimi a-t-il sorti "Are U Ready?"?',
                'In what year did Carimi release "Are U Ready?"?'),
    hint: T('Twa ane apre "Nasty Biznis".', 'Trois ans après "Nasty Biznis".', 'Three years after "Nasty Biznis".'),
    options: ['2004', '2006', '2008', '2010'],
    correctIndex: 1 },

  { id:'q57', category:'atis',
    question: T('Nan ki ane Carimi te lanse albòm "Invasion"?',
                'En quelle année Carimi a-t-il sorti "Invasion"?',
                'In what year did Carimi release "Invasion"?'),
    hint: T('Twazyèm pwochèn apre "Buzz".', 'Deux albums après "Buzz".', 'Two albums after "Buzz".'),
    options: ['2010', '2011', '2013', '2015'],
    correctIndex: 2 },

  { id:'q58', category:'nouvo',
    question: T('Ki gwoup Carlo Vieux te rantre ladan apre separasyon Carimi?',
                'Quel groupe Carlo Vieux a-t-il rejoint après la séparation de Carimi?',
                "Which group did Carlo Vieux join after Carimi's split?"),
    hint: T('Yon chif + mo "lan".', 'Un chiffre + "lan".', 'A number + "lan".'),
    options: ['Kaï', 'Vayb', '5lan', 'Harmonik'],
    correctIndex: 2 },

  { id:'q59', category:'atis',
    question: T('Nan ki gwoup papa frè Martino yo (Robert Martino) te jwe anvan T-Vice te egziste?',
                'Dans quel groupe le père des Martino (Robert Martino) jouait-il avant T-Vice?',
                'Which group did the Martino brothers\' father (Robert Martino) play in before T-Vice?'),
    hint: T('Non ki kòmanse ak "Top".', 'Un nom qui commence par "Top".', 'A name starting with "Top".'),
    options: ['Top Vice', 'Tabou Combo', 'Magnum Band', 'System Band'],
    correctIndex: 0 },

  { id:'q60', category:'old_school',
    question: T('Nan ki ane T-Vice te lanse premye albòm yo "Kompa Kontak"?',
                'En quelle année T-Vice a-t-il sorti son premier album "Kompa Kontak"?',
                'In what year did T-Vice release their debut album "Kompa Kontak"?'),
    hint: T('Mitan ane 90 yo.', 'Milieu des années 90.', 'Mid-90s.'),
    options: ['1992', '1994', '1996', '1998'],
    correctIndex: 1 },

  { id:'q61', category:'old_school',
    question: T('Nan ki ane T-Vice te lanse albòm "Ban\'m T-Vice Mwen"?',
                'En quelle année T-Vice a-t-il sorti "Ban\'m T-Vice Mwen"?',
                'In what year did T-Vice release "Ban\'m T-Vice Mwen"?'),
    hint: T('Twazyèm albòm estidyo.', 'Troisième album studio.', 'Third studio album.'),
    options: ['1996', '1998', '2000', '2002'],
    correctIndex: 1 },

  { id:'q62', category:'old_school',
    question: T('Nan ki ane T-Vice te lanse albòm "Di\'m Sa\'w We"?',
                'En quelle année T-Vice a-t-il sorti "Di\'m Sa\'w We"?',
                'In what year did T-Vice release "Di\'m Sa\'w We"?'),
    hint: T('Kòmansman nouvo milenè a.', 'Début du nouveau millénaire.', 'Start of the new millennium.'),
    options: ['2000', '2001', '2003', '2005'],
    correctIndex: 1 },

  { id:'q63', category:'nouvo',
    question: T('Nan ki ane Nu-Look te lanse albòm "Abò"?',
                'En quelle année Nu-Look a-t-il sorti "Abò"?',
                'In what year did Nu-Look release "Abò"?'),
    hint: T('Avan Gazzman te kite gwoup la.', 'Avant le départ de Gazzman.', "Before Gazzman left."),
    options: ['2005', '2007', '2009', '2011'],
    correctIndex: 1 },

  { id:'q64', category:'nouvo',
    question: T('Nan ki ane Nu-Look te lanse albòm "Confirmation"?',
                'En quelle année Nu-Look a-t-il sorti "Confirmation"?',
                'In what year did Nu-Look release "Confirmation"?'),
    hint: T('Yon lane apre Gazzman te pati.', 'Un an après le départ de Gazzman.', 'A year after Gazzman left.'),
    options: ['2009', '2011', '2013', '2015'],
    correctIndex: 1 },

  { id:'q65', category:'nouvo',
    question: T('Nan ki ane Nu-Look te lanse albòm "I Got This"?',
                'En quelle année Nu-Look a-t-il sorti "I Got This"?',
                'In what year did Nu-Look release "I Got This"?'),
    hint: T('Yon nimewo ki mache.', 'Un numéro qui marche.', 'A notable number.'),
    options: ['2011', '2013', '2015', '2017'],
    correctIndex: 1 },

  { id:'q66', category:'nouvo',
    question: T('Nan ki ane Nu-Look te lanse albòm "My Time"?',
                'En quelle année Nu-Look a-t-il sorti "My Time"?',
                'In what year did Nu-Look release "My Time"?'),
    hint: T('Mwatye ane 2010 yo.', 'Milieu des années 2010.', 'Mid-2010s.'),
    options: ['2014', '2016', '2018', '2020'],
    correctIndex: 1 },

  { id:'q67', category:'old_school',
    question: T('Nan ki ane Djakout Mizik te lanse "Dedouble"?',
                'En quelle année Djakout Mizik a-t-il sorti "Dedouble"?',
                'In what year did Djakout Mizik release "Dedouble"?'),
    hint: T('Mitan ane 90 yo.', 'Milieu des années 90.', 'Mid-90s.'),
    options: ['1993', '1995', '1997', '1999'],
    correctIndex: 1 },

  { id:'q68', category:'old_school',
    question: T('Nan ki ane Djakout Mizik te lanse "Moso Lanmou"?',
                'En quelle année Djakout Mizik a-t-il sorti "Moso Lanmou"?',
                'In what year did Djakout Mizik release "Moso Lanmou"?'),
    hint: T('Twa ane apre "Dedouble".', 'Trois ans après "Dedouble".', 'Three years after "Dedouble".'),
    options: ['1996', '1998', '2000', '2002'],
    correctIndex: 1 },

  { id:'q69', category:'old_school',
    question: T('Nan ki ane Djakout Mizik te lanse "La Familia"?',
                'En quelle année Djakout Mizik a-t-il sorti "La Familia"?',
                'In what year did Djakout Mizik release "La Familia"?'),
    hint: T('Kòmansman ane 2000 yo.', 'Début des années 2000.', 'Start of the 2000s.'),
    options: ['1999', '2001', '2003', '2005'],
    correctIndex: 1 },

  { id:'q70', category:'old_school',
    question: T('Nan ki ane Djakout Mizik te lanse "Mannigueta"?',
                'En quelle année Djakout Mizik a-t-il sorti "Mannigueta"?',
                'In what year did Djakout Mizik release "Mannigueta"?'),
    hint: T('Twa ane apre "La Familia".', 'Trois ans après "La Familia".', 'Three years after "La Familia".'),
    options: ['2001', '2003', '2005', '2007'],
    correctIndex: 1 },

  { id:'q71', category:'old_school',
    question: T('Nan ki ane Djakout Mizik te lanse "Jistis"?',
                'En quelle année Djakout Mizik a-t-il sorti "Jistis"?',
                'In what year did Djakout Mizik release "Jistis"?'),
    hint: T('Twa ane apre "Mannigueta".', 'Trois ans après "Mannigueta".', 'Three years after "Mannigueta".'),
    options: ['2004', '2006', '2008', '2010'],
    correctIndex: 1 },

  { id:'q72', category:'nouvo',
    question: T('Ki premye albòm Djakout #1 te pibliye an 2010?',
                'Quel est le premier album de Djakout #1, sorti en 2010?',
                "What was Djakout #1's first album, released in 2010?"),
    hint: T('Non li vle di "benefisye".', 'Le nom signifie "profiter".', 'The name means "to profit".'),
    options: ['Pwofité', 'Lòd Nan Dezòd', 'Jistis', 'Mannigueta'],
    correctIndex: 0 },

  { id:'q73', category:'nouvo',
    question: T('Nan ki ane Djakout #1 te pibliye "Lòd Nan Dezòd"?',
                'En quelle année Djakout #1 a-t-il sorti "Lòd Nan Dezòd"?',
                'In what year did Djakout #1 release "Lòd Nan Dezòd"?'),
    hint: T('Mitan ane 2010 yo.', 'Milieu des années 2010.', 'Mid-2010s.'),
    options: ['2012', '2014', '2016', '2018'],
    correctIndex: 1 },

  { id:'q74', category:'atis',
    question: T('Ki vre non manm Djakout yo rele "Pouchon"?',
                'Quel est le vrai nom du membre de Djakout surnommé "Pouchon"?',
                "What is the real name of the Djakout member called 'Pouchon'?"),
    hint: T('Yon non klasik.', 'Un prénom classique.', 'A classic name.'),
    options: ['Auguste Duverger', 'Hervé Anténor', 'Yves Valbrun', 'Réginald Bastien'],
    correctIndex: 0 },

  { id:'q75', category:'atis',
    question: T('Ki vre non chantè yo rele "Ti Régi"?',
                'Quel est le vrai nom du chanteur surnommé "Ti Régi"?',
                "What is the real name of the singer known as 'Ti Régi'?"),
    hint: T('Yon non ki kòmanse ak R.', 'Un prénom qui commence par R.', 'A name starting with R.'),
    options: ['Réginald Bastien', 'Richard Cavé', 'Reginald Benjamin', 'Ronald Smith'],
    correctIndex: 0 },

  { id:'q76', category:'nouvo',
    question: T('Nan ki ane Klass te lanse albòm "Fè\'l Ak Tout Kè\'w"?',
                'En quelle année Klass a-t-il sorti "Fè\'l Ak Tout Kè\'w"?',
                'In what year did Klass release "Fè\'l Ak Tout Kè\'w"?'),
    hint: T('Twa ane apre premye albòm yo.', 'Trois ans après leur premier album.', 'Three years after their debut.'),
    options: ['2014', '2015', '2016', '2017'],
    correctIndex: 2 },

  { id:'q77', category:'old_school',
    question: T('Nan ki vil Magnum Band te fonde an 1976?',
                'Dans quelle ville Magnum Band a-t-il été fondé en 1976?',
                'In which city was Magnum Band founded in 1976?'),
    hint: T('Yon gwo vil Florid.', 'Une grande ville de Floride.', 'A major Florida city.'),
    options: ['New York', 'Miami', 'Pòtoprens', 'Boston'],
    correctIndex: 1 },

  { id:'q78', category:'atis',
    question: T('Ki vre non Dadou Pasquet, fondatè Magnum Band?',
                'Quel est le vrai nom de Dadou Pasquet, fondateur de Magnum Band?',
                "What is the real name of Dadou Pasquet, founder of Magnum Band?"),
    hint: T('Non ki kòmanse ak A.', 'Un prénom qui commence par A.', 'A name starting with A.'),
    options: ['André Pasquet', 'Adolphe Pasquet', 'Alain Pasquet', 'Antoine Pasquet'],
    correctIndex: 0 },

  { id:'q79', category:'old_school',
    question: T('Ki gwoup ki asosye ak klasik "Adoration" (1990)?',
                'Quel groupe est associé au classique "Adoration" (1990)?',
                'Which group is associated with the 1990 classic "Adoration"?'),
    hint: T('Yon gwoup Dadou Pasquet te fonde.', 'Un groupe fondé par Dadou Pasquet.', 'A group founded by Dadou Pasquet.'),
    options: ['Magnum Band', 'Tabou Combo', 'System Band', 'Carimi'],
    correctIndex: 0 },

  { id:'q80', category:'rasin',
    question: T('Nan ki ane Boukman Eksperyans te fonde?',
                'En quelle année Boukman Eksperyans a-t-il été fondé?',
                'In what year was Boukman Eksperyans founded?'),
    hint: T('Fen ane 1970 yo.', 'Fin des années 1970.', 'Late 1970s.'),
    options: ['1972', '1975', '1978', '1982'],
    correctIndex: 2 },

  { id:'q81', category:'rasin',
    question: T('Ki vre non lidè (lead singer) Boukman Eksperyans yo rele "Lòlò"?',
                'Quel est le vrai nom du leader de Boukman Eksperyans surnommé "Lòlò"?',
                "What is the real name of Boukman Eksperyans's lead singer 'Lòlò'?"),
    hint: T('Pitit yon aktè komedyen pi gran.', 'Fils d\'un acteur comique célèbre.', 'Son of a famous comedic actor.'),
    options: ['Theodore Beaubrun Jr.', 'Daniel Beaubrun', 'Hans Dominique', 'Gary Seney'],
    correctIndex: 0 },

  { id:'q82', category:'atis',
    question: T('Nan ki vil Arly Larivière te fèt?',
                'Dans quelle ville Arly Larivière est-il né?',
                'In which city was Arly Larivière born?'),
    hint: T('Yon vil nan nò Ayiti.', 'Une ville du nord d\'Haïti.', 'A city in northern Haiti.'),
    options: ['Pòtoprens', 'Jakmèl', 'Cap-Haïtien', 'Okay'],
    correctIndex: 2 },

  { id:'q83', category:'fondate',
    question: T('Nan ki ane Nemours Jean-Baptiste te fèt?',
                'En quelle année Nemours Jean-Baptiste est-il né?',
                'In what year was Nemours Jean-Baptiste born?'),
    hint: T('Kòmansman 20yèm syèk.', 'Début du 20e siècle.', 'Early 20th century.'),
    options: ['1905', '1918', '1925', '1932'],
    correctIndex: 1 },

  { id:'q84', category:'fondate',
    question: T('Ki non yo bay Nemours Jean-Baptiste tankou mèt?',
                'Quel surnom respectueux donne-t-on à Nemours Jean-Baptiste?',
                'What respectful nickname is given to Nemours Jean-Baptiste?'),
    hint: T('Yon tit ki soti lang italyen.', 'Un titre venu de l\'italien.', 'A title from Italian.'),
    options: ['Maestro', 'Gran Chèf', 'Mèt Dansè', 'Papa Konpa'],
    correctIndex: 0 },

  { id:'q85', category:'klasik',
    question: T('Nan ki ane klasik Nemours "Ti Carole" te soti?',
                'En quelle année le classique de Nemours "Ti Carole" est-il sorti?',
                "In what year was Nemours's classic 'Ti Carole' released?"),
    hint: T('Fen ane 1960 yo.', 'Fin des années 1960.', 'Late 1960s.'),
    options: ['1962', '1965', '1967', '1971'],
    correctIndex: 2 },

  { id:'q86', category:'klasik',
    question: T('Ki saksofonis ki te konpoze chante "Ti Carole"?',
                'Quel saxophoniste a composé la chanson "Ti Carole"?',
                "Which saxophonist composed the song 'Ti Carole'?"),
    hint: T('Papa konpa a.', 'Le père du konpa.', 'The father of konpa.'),
    options: ['Nemours Jean-Baptiste', 'Webert Sicot', 'Coupé Cloué', 'Tabou Combo'],
    correctIndex: 0 },

  { id:'q87', category:'klasik',
    question: T('Nan ki ane Webert Sicot te kite Nemours pou kreye "cadence rampa"?',
                'En quelle année Webert Sicot a-t-il quitté Nemours pour créer la "cadence rampa"?',
                'In what year did Webert Sicot leave Nemours to create "cadence rampa"?'),
    hint: T('Yon lane kòmansman ane 60 yo.', 'Au début des années 60.', 'Early 60s.'),
    options: ['1958', '1960', '1962', '1965'],
    correctIndex: 2 },

  { id:'q88', category:'istwa',
    question: T('Ki tip evenman ki te mete fen nan rivalite Nemours ak Sicot la?',
                'Quel type d\'événement a mis fin à la rivalité Nemours–Sicot?',
                'What kind of event ended the Nemours vs. Sicot rivalry?'),
    hint: T('Yon match sou teren.', 'Un match sur le terrain.', 'A match on a field.'),
    options: ['Yon konkou chante', 'Yon match foutbòl 1-1', 'Yon maryaj', 'Yon konferans radyo'],
    correctIndex: 1 },

  { id:'q89', category:'atis',
    question: T('Ki pwofesyon Coupé Cloué te genyen anvan li te vin mizisyen?',
                'Quelle profession Coupé Cloué avait-il avant d\'être musicien?',
                'What profession did Coupé Cloué have before becoming a musician?'),
    hint: T('Sou teren foutbòl.', 'Sur un terrain de foot.', 'On a soccer field.'),
    options: ['Pwofesè lekòl', 'Jwè foutbòl', 'Doktè', 'Avoka'],
    correctIndex: 1 },

  { id:'q90', category:'atis',
    question: T('Pou ki ekip Pòtoprens Coupé Cloué te jwe foutbòl?',
                'Pour quelle équipe de Port-au-Prince Coupé Cloué jouait-il au foot?',
                'Which Port-au-Prince team did Coupé Cloué play soccer for?'),
    hint: T('Yon zwazo nwa.', 'Un oiseau noir.', 'A black bird.'),
    options: ['Aigles Noirs', 'Violette', 'Racing', 'Victory'],
    correctIndex: 0 },

  { id:'q91', category:'klasik',
    question: T('Nan ki ane Coupé Cloué te fonde Trio Crystal (ki pita vin Trio Select)?',
                'En quelle année Coupé Cloué a-t-il fondé Trio Crystal (devenu Trio Select)?',
                'In what year did Coupé Cloué found Trio Crystal (later renamed Trio Select)?'),
    hint: T('Fen ane 1950 yo.', 'Fin des années 1950.', 'Late 1950s.'),
    options: ['1951', '1957', '1962', '1968'],
    correctIndex: 1 },

  { id:'q92', category:'klasik',
    question: T('Ki gwoup Coupé Cloué te dirije ki pita te rele "Roi Coupé" pou siksè li an Afrik?',
                'Quel groupe Coupé Cloué dirigeait-il, lui ayant valu le surnom "Roi Coupé" en Afrique?',
                'Which group did Coupé Cloué lead, earning him the nickname "Roi Coupé" in Africa?'),
    hint: T('Non ki vle di "chwazi".', 'Nom qui veut dire "choisir".', 'Name meaning "to choose".'),
    options: ['Trio Select', 'Septentrional', 'Jazz des Jeunes', 'Shleu-Shleu'],
    correctIndex: 0 },

  { id:'q93', category:'old_school',
    question: T('Nan ki ane gwoup Les Frères Déjean te fonde?',
                'En quelle année Les Frères Déjean ont-ils été fondés?',
                'In what year were Les Frères Déjean founded?'),
    hint: T('Anvan konpa te al nan dyaspora a.', 'Avant que le konpa parte en diaspora.', 'Before konpa went to the diaspora.'),
    options: ['1958', '1963', '1968', '1971'],
    correctIndex: 1 },

  { id:'q94', category:'old_school',
    question: T('Kiyès ki te Maestro ak fondatè Les Frères Déjean?',
                'Qui était le Maestro et fondateur de Les Frères Déjean?',
                'Who was the Maestro and founder of Les Frères Déjean?'),
    hint: T('Non fanmi li gen nan non gwoup la.', 'Son nom de famille est dans le nom du groupe.', 'His surname is in the band name.'),
    options: ['Lyonel Déjean', 'Harold Joseph', 'Isnard Douby', 'Dadou Pasquet'],
    correctIndex: 0 },

  { id:'q95', category:'old_school',
    question: T('Ki gwoup ki asosye ak chante "Bouki ak Malice" (1977)?',
                'Quel groupe est associé à la chanson "Bouki ak Malice" (1977)?',
                'Which group is associated with the 1977 song "Bouki ak Malice"?'),
    hint: T('Gwoup fanmi Déjean.', 'Le groupe de la famille Déjean.', "The Déjean family's group."),
    options: ['Les Frères Déjean', 'Tabou Combo', 'Nemours Jean-Baptiste', 'Shleu-Shleu'],
    correctIndex: 0 },

  { id:'q96', category:'atis',
    question: T('Ki kouzen Richard Cavé ki te chante nan gwoup Zin?',
                'Quel cousin de Richard Cavé a chanté dans le groupe Zin?',
                "Which cousin of Richard Cavé sang in the group Zin?"),
    hint: T('Yo pataje non fanmi Cavé.', 'Ils partagent le nom Cavé.', 'They share the Cavé surname.'),
    options: ['Alan Cavé', 'Carlo Cavé', 'Robert Cavé', 'Mickael Cavé'],
    correctIndex: 0 },

  { id:'q97', category:'atis',
    question: T('Anvan Carimi, nan ki gwoup Richard Cavé te chante tankou manm?',
                'Avant Carimi, dans quel groupe Richard Cavé chantait-il comme membre?',
                'Before Carimi, which group did Richard Cavé sing in as a member?'),
    hint: T('Non ki enkli mo "Posse".', 'Un nom avec "Posse".', 'A name including "Posse".'),
    options: ['King Posse', 'Nu-Look', 'Harmonik', 'Klass'],
    correctIndex: 0 },

  // ---- Third verification pass: Sweet Micky + Alan Cavé Wikipedia pages ----
  { id:'q98', category:'atis',
    question: T('Ki vre non chantè konpa yo rele "Sweet Micky"?',
                'Quel est le vrai nom du chanteur konpa surnommé "Sweet Micky"?',
                "What is the real name of the konpa singer 'Sweet Micky'?"),
    hint: T('Li te vin Prezidan Ayiti an 2011.', 'Il est devenu Président d\'Haïti en 2011.', 'He became President of Haiti in 2011.'),
    options: ['Michel Martelly', 'Wyclef Jean', 'Alan Cavé', 'Roody Roodboy'],
    correctIndex: 0 },

  { id:'q99', category:'atis',
    question: T('Nan ki ane Sweet Micky (Michel Martelly) te vin Prezidan Ayiti?',
                'En quelle année Sweet Micky (Michel Martelly) est-il devenu Président d\'Haïti?',
                'In what year did Sweet Micky (Michel Martelly) become President of Haiti?'),
    hint: T('Apre gwo tranblemandetè a.', 'Après le grand tremblement de terre.', 'After the major earthquake.'),
    options: ['2008', '2010', '2011', '2013'],
    correctIndex: 2 },

  { id:'q100', category:'atis',
    question: T('Nan ki ane Michel Martelly te fèt?',
                'En quelle année Michel Martelly est-il né?',
                'In what year was Michel Martelly born?'),
    hint: T('Kòmansman ane 1960 yo.', 'Début des années 1960.', 'Early 1960s.'),
    options: ['1958', '1961', '1965', '1968'],
    correctIndex: 1 },

  { id:'q101', category:'atis',
    question: T('Ki vre non chantè Zin yo rele "Alan Cavé"?',
                'Quel est le vrai nom du chanteur de Zin surnommé "Alan Cavé"?',
                "What is the real name of Zin's singer known as 'Alan Cavé'?"),
    hint: T('Premye non li se Georges.', 'Son prénom est Georges.', 'His first name is Georges.'),
    options: ['Georges Alan Cavé', 'Alain Cavé', 'Alex Cavé', 'Alain Henry'],
    correctIndex: 0 },

  { id:'q102', category:'atis',
    question: T('Nan ki vil Alan Cavé te fèt?',
                'Dans quelle ville Alan Cavé est-il né?',
                'In which city was Alan Cavé born?'),
    hint: T('Vil ki pa Ayiti men nan dyaspora a.', 'Une ville hors d\'Haïti, en diaspora.', 'A city outside Haiti, in the diaspora.'),
    options: ['New York City', 'Miami', 'Boston', 'Monreyal'],
    correctIndex: 0 },

  { id:'q103', category:'atis',
    question: T('Ki non papa Alan Cavé ki se yon powèt ak ekriven?',
                'Quel est le nom du père d\'Alan Cavé, poète et écrivain?',
                "What is the name of Alan Cavé's father, a poet and writer?"),
    hint: T('Menm non fanmi Cavé.', 'Même nom de famille Cavé.', 'Same Cavé surname.'),
    options: ['Syto Cavé', 'Robert Cavé', 'Richard Cavé', 'Daniel Cavé'],
    correctIndex: 0 },

  { id:'q104', category:'old_school',
    question: T('Nan ki ane gwoup Zin te lanse premye albòm yo "O Pa"?',
                'En quelle année Zin a-t-il sorti son premier album "O Pa"?',
                'In what year did Zin release their debut album "O Pa"?'),
    hint: T('Fen ane 1980 yo.', 'Fin des années 1980.', 'Late 1980s.'),
    options: ['1986', '1989', '1992', '1995'],
    correctIndex: 1 },

  { id:'q105', category:'atis',
    question: T('Nan ki ane Alan Cavé te lanse premye albòm solo li "Se Pa Pou Dat"?',
                'En quelle année Alan Cavé a-t-il sorti son premier album solo "Se Pa Pou Dat"?',
                'In what year did Alan Cavé release his debut solo album "Se Pa Pou Dat"?'),
    hint: T('Kòmansman nouvo milenè a.', 'Début du nouveau millénaire.', 'Start of the new millennium.'),
    options: ['1998', '2001', '2004', '2007'],
    correctIndex: 1 },

  // ---- High-confidence training knowledge (confidence: H) ----
  // Facts I know from training but weren't verified via live fetch in this
  // session. Flagging here so Sassia can promote to verified after a
  // specialist check if desired.
  { id:'q106', category:'atis', // confidence: H (The Fugees is extremely well-documented)
    question: T('Ki atis ayisyen-ameriken ki te genyen plizyè Grammy e ki te nan gwoup Fugees?',
                'Quel artiste haïtiano-américain, membre des Fugees, a remporté plusieurs Grammy?',
                'Which Haitian-American artist, a member of The Fugees, won multiple Grammys?'),
    hint: T('Non li kòmanse ak W.', 'Son nom commence par W.', 'His name starts with W.'),
    options: ['Wyclef Jean', 'Pras Michel', 'Jason Derulo', 'Jean Grae'],
    correctIndex: 0 },

  { id:'q107', category:'kilti', // confidence: H (basic Haiti independence history)
    question: T('Nan ki ane Ayiti te pwoklame endepandans li?',
                'En quelle année Haïti a-t-elle proclamé son indépendance?',
                'In what year did Haiti declare its independence?'),
    hint: T('Premye peyi nwa endepandan nan mond lan.', 'Première nation noire indépendante au monde.', 'First independent Black nation in the world.'),
    options: ['1791', '1804', '1820', '1844'],
    correctIndex: 1 },

  // ===== UNVERIFIED BLOCK (verified:false) =====
  // The questions below come from Sassia's 200-question research doc but
  // I could NOT cross-check them against Wikipedia or konpa.info in this
  // session. They're plausible — most are song attributions and
  // inner-band transfers — but need her (or a Haitian-music specialist)
  // to confirm before shipping to real players. The UI shows a small
  // "⚠ Pou verifye" badge during play so she knows which ones to check.

  // Tabou Combo attributions
  { id:'u001', verified:false, category:'old_school',
    question: T('Ki gwoup ki chante klasik "Anba Dra"?',
                'Quel groupe a interprété le classique "Anba Dra"?',
                'Which group performed the classic "Anba Dra"?'),
    hint: T('Gwoup entènasyonal.', 'Groupe international.', 'International band.'),
    options: ['Tabou Combo', 'Carimi', 'Klass', 'T-Vice'], correctIndex: 0 },

  { id:'u002', verified:false, category:'old_school',
    question: T('Ki gwoup ki chante "Dame La Plata"?',
                'Quel groupe a interprété "Dame La Plata"?',
                'Which group performed "Dame La Plata"?'),
    hint: T('Vwa Shoubou.', 'La voix de Shoubou.', "Shoubou's voice."),
    options: ['Tabou Combo', 'Carimi', 'T-Vice', 'Harmonik'], correctIndex: 0 },

  // Les Frères Déjean / Old-school songs
  { id:'u003', verified:false, category:'old_school',
    question: T('Ki gwoup ki asosye ak chante "Arette"?',
                'Quel groupe est associé à la chanson "Arette"?',
                'Which group is associated with "Arette"?'),
    hint: T('Gwoup fanmi Déjean.', 'Groupe de la famille Déjean.', 'Déjean family group.'),
    options: ['Les Frères Déjean', 'Tabou Combo', 'Harmonik', 'Djakout #1'], correctIndex: 0 },

  // D.P. Express
  { id:'u004', verified:false, category:'old_school',
    question: T('Ki gwoup ki asosye ak chante "David" nan ane 1980?',
                "Quel groupe est associé à la chanson 'David' des années 1980?",
                "Which group is linked to the 1980s song 'David'?"),
    hint: T('Soti nan Les Gypsies.', 'Sortis des Gypsies.', 'Grew out of Les Gypsies.'),
    options: ['D.P. Express', 'Nu-Look', 'KAI', 'Harmonik'], correctIndex: 0 },

  { id:'u005', verified:false, category:'old_school',
    question: T('Ki gwoup ki te soti nan transfòmasyon Les Gypsies yo?',
                'Quel groupe est issu de la transformation des Gypsies?',
                "Which group emerged from Les Gypsies's transformation?"),
    hint: T('Dezyèm non "Express".', "Un nom avec 'Express'.", "A name with 'Express'."),
    options: ['D.P. Express', 'Carimi', 'Zenglen', 'Klass'], correctIndex: 0 },

  { id:'u006', verified:false, category:'old_school',
    question: T('Ki gwoup ki asosye ak chante "Ensem\' Ensem\'"?',
                'Quel groupe est associé à la chanson "Ensem\' Ensem\'"?',
                "Which group is associated with 'Ensem' Ensem''?"),
    hint: T('Soti nan Les Gypsies.', 'Du même groupe D.P.', 'Same D.P. group.'),
    options: ['D.P. Express', 'Nu-Look', 'Klass', 'KAI'], correctIndex: 0 },

  // Nemours songs
  { id:'u007', verified:false, category:'klasik',
    question: T('Ki konpozitè klasik "Compas Mondial"?',
                'Qui a composé le classique "Compas Mondial"?',
                "Who composed the classic 'Compas Mondial'?"),
    hint: T('Papa konpa.', 'Le père du konpa.', 'The father of konpa.'),
    options: ['Nemours Jean-Baptiste', 'Tabou Combo', 'Djakout #1', 'Nu-Look'], correctIndex: 0 },

  // Henri-Pierre Noël
  { id:'u008', verified:false, category:'atis',
    question: T('Ki atis ki chante "Back Home… Sweet Home"?',
                'Quel artiste a chanté "Back Home… Sweet Home"?',
                "Which artist sang 'Back Home… Sweet Home'?"),
    hint: T('Non enterrupt ak Noël.', 'Son nom finit par Noël.', 'His surname is Noël.'),
    options: ['Henri-Pierre Noël', 'Coupé Cloué', 'Webert Sicot', 'Shoubou'], correctIndex: 0 },

  // Skah-Shah
  { id:'u009', verified:false, category:'old_school',
    question: T('Ki gwoup ki asosye ak chante "Amba Rozo"?',
                'Quel groupe est associé à "Amba Rozo"?',
                "Which group is linked to 'Amba Rozo'?"),
    hint: T('Gwoup ak "Shah" nan non li.', "Groupe avec 'Shah' dans son nom.", "Group with 'Shah' in its name."),
    options: ['Skah-Shah #1', 'System Band', 'Tabou Combo', 'Klass'], correctIndex: 0 },

  // Volo Volo
  { id:'u010', verified:false, category:'old_school',
    question: T('Ki gwoup ki asosye ak chante "Bagay La Dominem"?',
                'Quel groupe est associé à "Bagay La Dominem"?',
                "Which group is linked to 'Bagay La Dominem'?"),
    hint: T('Soti Boston.', 'Vient de Boston.', 'From Boston.'),
    options: ['Volo Volo', 'Carimi', 'Nu-Look', 'KAI'], correctIndex: 0 },

  { id:'u011', verified:false, category:'old_school',
    question: T('Ki gwoup ki asosye ak non "Volo Volo de Boston"?',
                'Quel groupe est associé au nom "Volo Volo de Boston"?',
                "Which group is called 'Volo Volo de Boston'?"),
    hint: T('Menm non repete.', 'Nom qui se répète.', 'Repeated name.'),
    options: ['Volo Volo', 'Tabou Combo', 'System Band', 'KAI'], correctIndex: 0 },

  // Les Fantaisistes de Carrefour
  { id:'u012', verified:false, category:'old_school',
    question: T('Ki gwoup ki asosye ak chante "Désordre Musical"?',
                'Quel groupe est associé à "Désordre Musical"?',
                "Which group is linked to 'Désordre Musical'?"),
    hint: T('Gwoup Carrefour.', 'Groupe de Carrefour.', 'Carrefour group.'),
    options: ['Les Fantaisistes de Carrefour', 'Carimi', 'Klass', 'Nu-Look'], correctIndex: 0 },

  { id:'u013', verified:false, category:'old_school',
    question: T('Ki gwoup ki te gen chantè Ricot Mazarin kòm youn nan gwo vwa li yo?',
                'Quel groupe comptait Ricot Mazarin parmi ses grandes voix?',
                'Which group had Ricot Mazarin as one of its major voices?'),
    hint: T('Gwoup Carrefour.', 'Groupe de Carrefour.', 'Carrefour group.'),
    options: ['Les Fantaisistes de Carrefour', 'Tabou Combo', 'Magnum Band', 'D.P. Express'], correctIndex: 0 },

  // Nickenson Prud'Homme
  { id:'u014', verified:false, category:'nouvo',
    question: T('Ki atis ki chante "Deception" an 2005?',
                'Quel artiste a chanté "Deception" en 2005?',
                "Which artist sang 'Deception' in 2005?"),
    hint: T('Non ki kòmanse ak Nick.', "Un prénom qui commence par Nick.", 'A name starting with Nick.'),
    options: ["Nickenson Prud'Homme", 'Alan Cavé', 'Gazzman Couleur', 'Shoubou'], correctIndex: 0 },

  // Les Shleu-Shleu + Mini-Jazz
  { id:'u015', verified:false, category:'klasik',
    question: T('Ki gwoup ki te gen gwo enfliyans nan mouvman Mini-Jazz la?',
                'Quel groupe a eu une grande influence dans le mouvement Mini-Jazz?',
                'Which group was very influential in the Mini-Jazz movement?'),
    hint: T('Non ki kòmanse ak Les Shleu.', "Nom qui commence par 'Les Shleu'.", "Name starting with 'Les Shleu'."),
    options: ['Les Shleu-Shleu', 'Klass', 'Carimi', 'T-Vice'], correctIndex: 0 },

  { id:'u016', verified:false, category:'klasik',
    question: T('Ki gwoup ki asosye ak chante "Carnaval Devinez"?',
                'Quel groupe est associé à "Carnaval Devinez"?',
                "Which group is linked to 'Carnaval Devinez'?"),
    hint: T('Gwoup Mini-Jazz klasik.', 'Groupe classique du Mini-Jazz.', 'Classic Mini-Jazz group.'),
    options: ['Les Shleu-Shleu', 'Carimi', 'Harmonik', 'T-Vice'], correctIndex: 0 },

  { id:'u017', verified:false, category:'klasik',
    question: T('Ki gwoup ki asosye ak chante "Dada\'s 4-3"?',
                "Quel groupe est associé à 'Dada's 4-3'?",
                "Which group is linked to 'Dada's 4-3'?"),
    hint: T('Gwoup Mini-Jazz.', 'Groupe Mini-Jazz.', 'Mini-Jazz group.'),
    options: ['Les Shleu-Shleu', 'Magnum Band', 'System Band', 'T-Vice'], correctIndex: 0 },

  { id:'u018', verified:false, category:'klasik',
    question: T('Ki gwoup ki te vin popilè ak klasik diaspora "New York City" (atribi menmman Tabou Combo)?',
                'Quel groupe a popularisé le classique diaspora "New York City"?',
                "Which group popularized the diaspora classic 'New York City'?"),
    hint: T('Gwoup kondi an 1968.', 'Groupe formé en 1968.', 'Group formed in 1968.'),
    options: ['Tabou Combo', 'Skah Shah', 'Les Shleu Shleu', 'D-Zine'], correctIndex: 0 },

  // Coupé Cloué / Trio Select connections
  { id:'u019', verified:false, category:'klasik',
    question: T('Ki gwoup Coupé Cloué te dirije, li te rele "Roi Coupé" nan Afrik?',
                'Quel groupe Coupé Cloué dirigeait-il, lui ayant valu le surnom "Roi Coupé"?',
                'Which group did Coupé Cloué lead, earning him the "Roi Coupé" nickname?'),
    hint: T('Non ki vle di "chwazi".', "Nom qui veut dire 'choisir'.", "Name meaning 'to choose'."),
    options: ['Trio Select', 'Septentrional', 'Tropicana', 'Skah Shah'], correctIndex: 0 },

  // Scorpio
  { id:'u020', verified:false, category:'old_school',
    question: T('Ki gwoup ki asosye ak Robert Martino ak son gita li?',
                'Quel groupe est associé à Robert Martino et à son son de guitare?',
                "Which group is associated with Robert Martino and his guitar sound?"),
    hint: T('Non siy astwolojik.', 'Nom de signe astrologique.', 'Astrological sign name.'),
    options: ['Scorpio', 'Carimi', 'Djakout #1', 'Klass'], correctIndex: 0 },

  // T-Vice extras
  { id:'u021', verified:false, category:'old_school',
    question: T('Ki de gwoup ki te nan gwo rivalite kanaval pandan plizyè ane?',
                'Quels deux groupes ont eu une grande rivalité carnaval pendant des années?',
                'Which two groups had a long-running carnival rivalry?'),
    hint: T('Gouyad vs. enèji.', 'Gouyad vs. énergie.', 'Gouyad vs. energy.'),
    options: ['T-Vice ak Djakout Mizik', 'Carimi ak Tabou Combo', 'Magnum Band ak System Band', 'Nu-Look ak Klass'], correctIndex: 0 },

  { id:'u022', verified:false, category:'atis',
    question: T('Ki lòt atis T-Vice te gen rivalite mizikal ak li nan epòk kanaval la?',
                'Avec quel autre artiste T-Vice a-t-il eu une rivalité carnaval?',
                "Which other artist did T-Vice have a carnival rivalry with?"),
    hint: T('Pita li te vin Prezidan.', 'Devenu plus tard Président.', 'Later became President.'),
    options: ['Sweet Micky', 'Nemours', 'Coupé Cloué', 'Martha Jean-Claude'], correctIndex: 0 },

  // Les Shleu-Shleu members / Carimi / various
  { id:'u023', verified:false, category:'old_school',
    question: T('Ki gwoup ki te popilarize chante "Ayiti (Bang Bang)"?',
                'Quel groupe a popularisé "Ayiti (Bang Bang)"?',
                "Which group popularized 'Ayiti (Bang Bang)'?"),
    hint: T('Fondatè yo soti K-Dans.', 'Fondateurs issus de K-Dans.', 'Founders from K-Dans.'),
    options: ['Carimi', 'Klass', 'Nu-Look', 'Harmonik'], correctIndex: 0 },

  // Richie / Klass / Pipo
  { id:'u024', verified:false, category:'nouvo',
    question: T('Ki vre non Pipo, kochantè Klass?',
                'Quel est le vrai nom de Pipo, cochanteur de Klass?',
                "What is the real name of Pipo, Klass's co-singer?"),
    hint: T('Non ki kòmanse ak E.', 'Prénom qui commence par E.', 'Name starting with E.'),
    options: ['Edersse Stanis', 'Edner Stanis', 'Pierre Stanis', 'Eddy Stanis'], correctIndex: 0 },

  { id:'u025', verified:false, category:'nouvo',
    question: T('Anvan Klass, nan ki gwoup Pipo te chante?',
                'Avant Klass, dans quel groupe Pipo chantait-il?',
                'Before Klass, which group did Pipo sing in?'),
    hint: T('Gwoup Monreyal.', 'Groupe de Montréal.', 'Montreal group.'),
    options: ['Passion', 'Carimi', 'Tabou Combo', 'Magnum Band'], correctIndex: 0 },

  { id:'u026', verified:false, category:'nouvo',
    question: T('Ki lòt gwoup Pipo te chante ladan l anvan Klass?',
                'Dans quel autre groupe Pipo a-t-il chanté avant Klass?',
                'Which other group did Pipo sing in before Klass?'),
    hint: T('Non ki fini ak "out".', "Nom qui finit par 'out'.", "Name ending in 'out'."),
    options: ['Hangout', 'T-Vice', 'Djakout #1', 'System Band'], correctIndex: 0 },

  // Alan Cavé Zin follow-ups
  { id:'u027', verified:false, category:'atis',
    question: T('Nan ki gwoup Alan Cavé te chante anvan karyè solo li?',
                'Dans quel groupe Alan Cavé chantait-il avant sa carrière solo?',
                'Which group did Alan Cavé sing in before his solo career?'),
    hint: T('Twa lèt.', 'Trois lettres.', 'Three letters.'),
    options: ['Zin', 'Zenglen', 'Carimi', 'Nu-Look'], correctIndex: 0 },

  // T-Vice Martino family
  { id:'u028', verified:false, category:'atis',
    question: T('Ki fanmi twa frè T-Vice soti (Roberto, Reynaldo…)?',
                'De quelle famille sont les frères T-Vice (Roberto, Reynaldo…)?',
                "Which family do the T-Vice brothers (Roberto, Reynaldo…) come from?"),
    hint: T('Fanmi gitaris rekonèt.', 'Famille de guitariste renommé.', 'Famous guitarist family.'),
    options: ['Famni Martino', 'Famni Guirand', 'Famni Cavé', 'Famni Vieux'], correctIndex: 0 },

  // System Band deep
  { id:'u029', verified:false, category:'old_school',
    question: T('Ki konpozitè chante "César" System Band te fè popilè an 1990?',
                'Qui a composé la chanson "César" popularisée par System Band en 1990?',
                "Who composed the 1990 System Band hit 'César'?"),
    hint: T('Non komèt ak "Michel-Ange".', "Prénom commence par Michel-Ange.", "Name starts with Michel-Ange."),
    options: ['Michel-Ange Bazile', 'Dadou Pasquet', 'Isnard Douby', 'Robert Martino'], correctIndex: 0 },

  { id:'u030', verified:false, category:'old_school',
    question: T('Nan ki ane System Band te pibliye albòm "Se Nou\'k Kon\'n Fè\'l"?',
                'En quelle année System Band a-t-il sorti "Se Nou\'k Kon\'n Fè\'l"?',
                "In what year did System Band release 'Se Nou'k Kon'n Fè'l'?"),
    hint: T('Kòmansman ane 2010 yo.', 'Début des années 2010.', 'Start of 2010s.'),
    options: ['2006', '2009', '2011', '2015'], correctIndex: 2 },

  // Sweet Micky deep
  { id:'u031', verified:false, category:'atis',
    question: T('Ki vre non "Sweet Micky" an plis ak non komèt ki konn enterese?',
                'Quel est le vrai prénom de "Sweet Micky"?',
                "What is 'Sweet Micky's' real first name?"),
    hint: T('Pwononsyasyon fransè.', 'Prononciation française.', 'French pronunciation.'),
    options: ['Michel', 'Mickael', 'Michael', 'Micky'], correctIndex: 0 },

  // Djakout extras
  { id:'u032', verified:false, category:'nouvo',
    question: T('Ki chantè ki te fè pati Djakout Mizik anvan li te vin yon gwo non nan politik?',
                'Quel chanteur était dans Djakout Mizik avant de devenir une figure politique?',
                'Which singer was in Djakout Mizik before becoming a political figure?'),
    hint: T('Non ki sanble ak Gracia.', 'Prénom qui ressemble à Gracia.', 'Name like Gracia.'),
    options: ['Gracia Delva', 'Arly Larivière', 'Gazzman Couleur', 'Roberto Martino'], correctIndex: 0 },

  // Rutshelle / modern pop
  { id:'u033', verified:false, category:'nouvo',
    question: T('Ki chantè fanm konpa/pop ki popilè ak chante "Kite\'m Vole"?',
                'Quelle chanteuse konpa/pop est connue pour "Kite\'m Vole"?',
                "Which konpa/pop female singer is known for 'Kite'm Vole'?"),
    hint: T('Non ki kòmanse ak R.', 'Prénom qui commence par R.', 'Name starting with R.'),
    options: ['Rutshelle Guillaume', 'Vanessa Désir', 'Darline Desca', 'Phyllisia Ross'], correctIndex: 0 },

  // Gazzman real name
  { id:'u034', verified:false, category:'atis',
    question: T('Ki non konplè Gazzman Couleur?',
                'Quel est le nom complet de Gazzman Couleur?',
                "What is Gazzman Couleur's full name?"),
    hint: T('Siyati ki kòmanse ak P.', "Nom qui commence par P.", "Surname starting with P."),
    options: ['Gazzman Pierre', 'Gazzman Jean', 'Gazzman Charles', 'Gazzman Joseph'], correctIndex: 0 },

  // T-Vice albums per spec
  { id:'u035', verified:false, category:'old_school',
    question: T('Ki premye albòm T-Vice te pibliye an 1994?',
                'Quel est le premier album de T-Vice sorti en 1994?',
                "What was T-Vice's debut album, released in 1994?"),
    hint: T('De mo, premye li "Kompa".', 'Deux mots, commence par "Kompa".', 'Two words, starts with "Kompa".'),
    options: ['Kompa Kontak', 'In the House', "Ban m T-Vice mwen", 'Majestic'], correctIndex: 0 },

  { id:'u036', verified:false, category:'old_school',
    question: T('Ki albòm T-Vice te pibliye an 1998 ki te konfime popilarite gwoup la?',
                'Quel album de T-Vice sorti en 1998 a confirmé leur popularité?',
                "Which 1998 T-Vice album confirmed their popularity?"),
    hint: T('Komanse ak "Ban\'m".', "Commence par 'Ban'm'.", "Starts with 'Ban'm'."),
    options: ["Ban m T-Vice mwen", 'Kompa Kontak', "Di'm Sa'w We", 'Majestic'], correctIndex: 0 },

  // Nu-Look / Arly songs
  { id:'u037', verified:false, category:'nouvo',
    question: T('Ki chante sou albòm "Abò" Nu-Look ki te vin youn nan gwo siksè Arly Larivière?',
                'Quelle chanson sur l\'album "Abò" de Nu-Look est un grand succès d\'Arly Larivière?',
                "Which song on Nu-Look's 'Abò' became a big Arly Larivière hit?"),
    hint: T('Kesyon vèsyon anglè.', "Question en version anglaise.", "A question-style English title."),
    options: ['Is It Real?', 'Ayiti Bang Bang', 'Tu me touches', 'Nasty Biznis'], correctIndex: 0 },

  { id:'u038', verified:false, category:'nouvo',
    question: T('Ki lòt chante Nu-Look ki sou albòm "Abò"?',
                'Quelle autre chanson figure sur l\'album "Abò" de Nu-Look?',
                "Which other song is on Nu-Look's 'Abò'?"),
    hint: T('Mo fransè pou "match".', 'Mot français pour "match".', 'French for "match".'),
    options: ['Compétition', 'Anba Dra', 'Nasty Biznis', 'New York City'], correctIndex: 0 },

  // King of Zouk-ish / Carimi albums
  { id:'u039', verified:false, category:'atis',
    question: T('Ki moun ki te chante prensipalman sou albòm Nasty Biznis Carimi?',
                'Qui a principalement chanté sur l\'album Nasty Biznis de Carimi?',
                "Who was the main vocalist on Carimi's Nasty Biznis?"),
    hint: T('Fondatè ki te kite 2016.', 'Fondateur parti en 2016.', 'Founder who left in 2016.'),
    options: ['Mickael Guirand', 'Carlo Vieux', 'Richard Cavé', 'Glenny Benoit'], correctIndex: 0 },

  // Instrumentation / terminology
  { id:'u040', verified:false, category:'enstriman',
    question: T('Ki enstriman ki bay son metalik regilye nan seksyon pèkisyon konpa?',
                'Quel instrument donne le son métallique régulier dans la section percussion konpa?',
                "Which instrument gives the regular metallic sound in konpa percussion?"),
    hint: T('Son "ting ting".', 'Son "ting ting".', 'The "ting ting" sound.'),
    options: ['Kloch', 'Vyolon', 'Akòdeyon', 'Gita elektrik'], correctIndex: 0 },

  { id:'u041', verified:false, category:'enstriman',
    question: T('Ki enstriman ki bay son "tchik-tchik" lè mizisyen souke li?',
                'Quel instrument produit le son "tchik-tchik" quand on le secoue?',
                'Which instrument makes the "tchik-tchik" sound when shaken?'),
    hint: T('Non menm mo repete.', 'Mot qui se répète.', 'Repeated word.'),
    options: ['Tchatcha', 'Saksofòn', 'Bas', 'Twonpèt'], correctIndex: 0 },

  { id:'u042', verified:false, category:'enstriman',
    question: T('Ki yon enstriman "graj" ye nan konpa?',
                'Qu\'est-ce que le "graj" dans le konpa?',
                'What is the "graj" in konpa?'),
    hint: T('Yo grate li.', 'On le gratte.', "It's scraped."),
    options: ['Yon enstriman ki grate pou bay ritm', 'Yon kalite gita', 'Yon tanbou bas', 'Yon pyano elektrik'], correctIndex: 0 },

  { id:'u043', verified:false, category:'enstriman',
    question: T('Ki enstriman ki pataje avèk kiltirèlman ak Dominika pou "cadence-lypso"?',
                'Quel style partage son héritage avec la Dominique sous le nom "cadence-lypso"?',
                'Which style shares heritage with Dominica as "cadence-lypso"?'),
    hint: T('Yon mo sanble "cadence".', 'Un mot proche de "cadence".', 'A word close to "cadence".'),
    options: ['Kadans', 'Zouk', 'Salsa', 'Reggae'], correctIndex: 0 },

  // General konpa knowledge
  { id:'u044', verified:false, category:'istwa',
    question: T('Ki lòt estil mizik ayisyen ki te egziste anvan konpa?',
                'Quel autre style musical haïtien existait avant le konpa?',
                'Which other Haitian musical style existed before konpa?'),
    hint: T('Chante popilè ak gita.', 'Chansons populaires à la guitare.', 'Popular guitar songs.'),
    options: ['Twoubadou', 'Reggaeton', 'Hip-hop', 'Dancehall'], correctIndex: 0 },

  { id:'u045', verified:false, category:'istwa',
    question: T('Ki diferans prensipal Mini-Jazz te pote nan konpa?',
                'Quelle est la différence principale apportée par le Mini-Jazz au konpa?',
                'What was the main change Mini-Jazz brought to konpa?'),
    hint: T('Gita elektrik ak ti gwoup.', 'Guitares électriques et petits groupes.', 'Electric guitars and small bands.'),
    options: ['Ti gwoup ak gita elektrik plis devan', 'Sèlman tanbou', 'Elimine bas la', 'Sèvi sèlman ak vwa'], correctIndex: 0 },

  { id:'u046', verified:false, category:'istwa',
    question: T('Kisa "Konpa Dirèk" vle di literalman?',
                'Que signifie littéralement "Konpa Dirèk"?',
                'What does "Konpa Dirèk" literally mean?'),
    hint: T('Ritm dwat.', 'Rythme droit.', 'Straight rhythm.'),
    options: ['Yon ritm ki mache dwat, san anpil konplikasyon', 'Yon mizik ki pa gen bat', 'Yon mizik ki pa gen bas', 'Yon mizik pou mache sèlman'], correctIndex: 0 },

  // KAI / Richard Cavé
  { id:'u047', verified:false, category:'nouvo',
    question: T('Ki gwoup Richard Cavé te fonde apre separasyon Carimi an 2016?',
                'Quel groupe Richard Cavé a-t-il fondé après la séparation de Carimi?',
                "Which group did Richard Cavé found after Carimi's split?"),
    hint: T('Twa lèt, siyay mounday.', 'Trois lettres.', 'Three letters.'),
    options: ['Kaï', 'Vayb', '5lan', 'Harmonik'], correctIndex: 0 },

  // Boukman / Lolo deep
  { id:'u048', verified:false, category:'rasin',
    question: T('Ki de lèt yo trouve nan non "Boukman Eksperyans" ki soti nan Jimi Hendrix?',
                'Quel mot dans "Boukman Eksperyans" vient de Jimi Hendrix?',
                "Which word in 'Boukman Eksperyans' comes from Jimi Hendrix?"),
    hint: T('Vèsyon kreyòl mo anglè.', 'Version créole d\'un mot anglais.', 'Kreyòl version of an English word.'),
    options: ['Eksperyans', 'Boukman', 'Lolo', 'Vodou'], correctIndex: 0 },

  { id:'u049', verified:false, category:'rasin',
    question: T('Ki moun Dutty Boukman te ye nan istwa Ayiti?',
                'Qui était Dutty Boukman dans l\'histoire d\'Haïti?',
                'Who was Dutty Boukman in Haitian history?'),
    hint: T('Seremoni 1791.', 'Cérémonie de 1791.', '1791 ceremony.'),
    options: ['Prèt vodou revolisyon an', 'Prezidan', 'Mizisyen klasik', 'Jwè foutbòl'], correctIndex: 0 },

  // Modern pop / various
  { id:'u050', verified:false, category:'nouvo',
    question: T('Ki chantè fanm ki popilè ak Konpa Love (Darline, Phyllisia, Vanessa)?',
                'Quelle chanteuse femme est populaire en Konpa Love?',
                'Which female singer is popular in Konpa Love?'),
    hint: T('Twa non popilè.', 'Trois noms populaires.', 'Three popular names.'),
    options: ['Darline Desca', 'Pipo', 'Richie', 'Shabba'], correctIndex: 0 },

  // Richard Cavé family deep
  { id:'u051', verified:false, category:'atis',
    question: T('Ki moun ki se pitit konpozitè Daniel Larivière?',
                'Qui est le fils du compositeur Daniel Larivière?',
                "Who is the composer Daniel Larivière's son?"),
    hint: T('Fondatè Nu-Look.', 'Fondateur de Nu-Look.', "Nu-Look's founder."),
    options: ['Arly Larivière', 'Gazzman Couleur', 'Pipo', 'Dadou Pasquet'], correctIndex: 0 },

  // Nemours birthplace etc
  { id:'u052', verified:false, category:'fondate',
    question: T('Nan ki vil Nemours Jean-Baptiste te fèt?',
                'Dans quelle ville Nemours Jean-Baptiste est-il né?',
                'In which city was Nemours Jean-Baptiste born?'),
    hint: T('Kapital peyi a.', 'Capitale du pays.', 'Capital of the country.'),
    options: ['Pòtoprens', 'Okap', 'Jakmèl', 'Gonayiv'], correctIndex: 0 },

  { id:'u053', verified:false, category:'klasik',
    question: T('Ki de enstriman Webert Sicot te konn jwe (prensipal ak sekondè)?',
                'Quels instruments Webert Sicot jouait-il?',
                'Which instruments did Webert Sicot play?'),
    hint: T('Saks + plis.', 'Sax + plus.', 'Sax + more.'),
    options: ['Saksofòn ak plizyè lòt', 'Pyano sèlman', 'Vyolon sèlman', 'Gita sèlman'], correctIndex: 0 },

  // Sicot Caribbean influence
  { id:'u054', verified:false, category:'klasik',
    question: T('Kibò kadans Sicot te vin popilè pami lòt peyi Karayib?',
                'Où la cadence de Sicot est-elle devenue populaire dans les Caraïbes?',
                "Where in the Caribbean did Sicot's cadence become popular?"),
    hint: T('Dominika + Antiy fransè.', 'Dominique + Antilles françaises.', 'Dominica + French Antilles.'),
    options: ['Dominik, Gwadloup, Matinik', 'Jamayik', 'Kiba', 'Pòtoriko'], correctIndex: 0 },

  // Djakout extras
  { id:'u055', verified:false, category:'nouvo',
    question: T('Ki chante asosye ak gwo peryòd albòm Djakout Mizik "Débouble"?',
                'Quelle chanson est associée à l\'album Djakout "Débouble"?',
                "Which song is linked to Djakout's 'Débouble' album?"),
    hint: T('Menm tit ak albòm nan.', 'Même titre que l\'album.', 'Same title as the album.'),
    options: ['Débouble', 'Abò', 'New York City', 'Nasty Biznis'], correctIndex: 0 },

  // Richard Cavé vs. KAI naming
  { id:'u056', verified:false, category:'nouvo',
    question: T('Ki gwoup ki asosye ak chante "Demisyone"?',
                'Quel groupe est associé à "Demisyone"?',
                "Which group is linked to 'Demisyone'?"),
    hint: T('Gwoup Richard Cavé post-Carimi.', 'Groupe de Richard Cavé après Carimi.', "Richard Cavé's post-Carimi group."),
    options: ['Kaï', 'Carimi', 'Tabou Combo', 'Harmonik'], correctIndex: 0 },

  // Djakout Mizik transform
  { id:'u057', verified:false, category:'nouvo',
    question: T('Nan ki ane Djakout #1 te pibliye albòm "Nou Pap Domi Deyo"?',
                'En quelle année Djakout #1 a-t-il sorti "Nou Pap Domi Deyo"?',
                "In what year did Djakout #1 release 'Nou Pap Domi Deyo'?"),
    hint: T('Twa ane apre "Lòd Nan Dezòd".', 'Trois ans après "Lòd Nan Dezòd".', 'Three years after "Lòd Nan Dezòd".'),
    options: ['2015', '2017', '2019', '2021'], correctIndex: 1 },

  { id:'u058', verified:false, category:'nouvo',
    question: T('Ki twa ansyen manm Djakout #1 ki te mete tèt ansanm pou kreye EKIP?',
                'Quels trois anciens de Djakout #1 ont fondé EKIP?',
                'Which three former Djakout #1 members founded EKIP?'),
    hint: T('Shabba + 2 lòt.', 'Shabba + 2 autres.', 'Shabba + 2 others.'),
    options: ['Shabba, Steeve Khé ak Ti Régi', 'Pouchon, Roro ak Mamane', 'Richie, Pipo ak Carlo', 'Arly, Gazzman ak Pipo'], correctIndex: 0 },

  // Nu-Look / Arly extras
  { id:'u059', verified:false, category:'nouvo',
    question: T('Nan ki ane Arly Larivière te fèt?',
                'En quelle année Arly Larivière est-il né?',
                'In what year was Arly Larivière born?'),
    hint: T('Kòmansman ane 70 yo.', 'Début des années 70.', 'Early 70s.'),
    options: ['1968', '1970', '1972', '1975'], correctIndex: 2 },

  // Nu-Look album years
  { id:'u060', verified:false, category:'nouvo',
    question: T('Nan ki ane Nu-Look te lanse albòm "Big Mistake"?',
                'En quelle année Nu-Look a-t-il sorti "Big Mistake"?',
                "In what year did Nu-Look release 'Big Mistake'?"),
    hint: T('Premye albòm.', 'Premier album.', 'Debut album.'),
    options: ['2000', '2002', '2004', '2006'], correctIndex: 1 },

  { id:'u061', verified:false, category:'nouvo',
    question: T('Nan ki ane Nu-Look te lanse albòm "Still News"?',
                'En quelle année Nu-Look a-t-il sorti "Still News"?',
                "In what year did Nu-Look release 'Still News'?"),
    hint: T('De ane apre "Big Mistake".', 'Deux ans après "Big Mistake".', 'Two years after "Big Mistake".'),
    options: ['2003', '2004', '2005', '2007'], correctIndex: 2 },

  { id:'u062', verified:false, category:'nouvo',
    question: T('Nan ki ane Nu-Look te lanse albòm "No Stress"?',
                'En quelle année Nu-Look a-t-il sorti "No Stress"?',
                "In what year did Nu-Look release 'No Stress'?"),
    hint: T('Twa ane apre "My Time".', 'Trois ans après "My Time".', 'Three years after "My Time".'),
    options: ['2017', '2018', '2019', '2020'], correctIndex: 2 },

  // Djakout album years
  { id:'u063', verified:false, category:'nouvo',
    question: T('Nan ki ane Djakout #1 te pibliye "Vin\'n Bat Mwen"?',
                'En quelle année Djakout #1 a-t-il sorti "Vin\'n Bat Mwen"?',
                "In what year did Djakout #1 release 'Vin'n Bat Mwen'?"),
    hint: T('Tri ak "Nou Pap Domi Deyo" ak "Ou Pa Kontan".', 'Avec deux autres sorties.', 'With two other releases.'),
    options: ['2015', '2017', '2019', '2021'], correctIndex: 1 },

  // T-Vice extra
  { id:'u064', verified:false, category:'old_school',
    question: T('Ki frè ki prensipalman responsab vokal, gita ak konpozisyon T-Vice?',
                'Quel frère est principalement responsable du chant, de la guitare et de la composition?',
                'Which brother is primarily responsible for vocals, guitar, and composition?'),
    hint: T('Roberto oswa Reynaldo.', 'Roberto ou Reynaldo.', 'Roberto or Reynaldo.'),
    options: ['Roberto Martino', 'Reynaldo Martino', 'Robert Martino', 'James Cardozo'], correctIndex: 0 },

  { id:'u065', verified:false, category:'old_school',
    question: T('Ki frè ki se mayestwo ak klavyeris T-Vice?',
                'Quel frère est le maestro et claviériste de T-Vice?',
                "Which brother is T-Vice's maestro and keyboardist?"),
    hint: T('Pa chante prensipalman.', 'Chante peu.', 'Sings less.'),
    options: ['Reynaldo Martino', 'Roberto Martino', 'James Cardozo', 'Gérald Kébreau'], correctIndex: 0 },

  // Klass motto
  { id:'u066', verified:false, category:'nouvo',
    question: T('Ki eslogan ki te parèt sou prezantasyon albòm Klass "Fè\'l Ak Tout Kè\'w"?',
                "Quel slogan accompagnait le lancement de l'album Klass?",
                "What slogan accompanied Klass's album launch?"),
    hint: T('Fraz ak "Tan Pa\'n".', "Phrase avec 'Tan Pa'n'.", "Phrase with 'Tan Pa'n'."),
    options: ["Se tan pa'n, moman pa'n", "Nou pap janm sispann", 'Konpa pou tout lavi', 'Nou se wa beton'], correctIndex: 0 },

  // Carimi further
  { id:'u067', verified:false, category:'atis',
    question: T('Ki manm Carimi ki te prensipal chantè sou albòm "Nasty Biznis"?',
                'Quel membre de Carimi était chanteur principal sur "Nasty Biznis"?',
                "Who was Carimi's lead vocalist on 'Nasty Biznis'?"),
    hint: T('Fondatè ki te kite 2016.', 'Fondateur parti en 2016.', 'Founder who left in 2016.'),
    options: ['Mickael Guirand', 'Carlo Vieux', 'Richard Cavé', 'Glenny Benoit'], correctIndex: 0 },

  // Djakout brand
  { id:'u068', verified:false, category:'nouvo',
    question: T('Ki moun yo rele "Pouchon", "Ti-Regi" nan Djakout?',
                'Qui sont "Pouchon" et "Ti-Régi" dans Djakout?',
                "Who are 'Pouchon' and 'Ti-Régi' in Djakout?"),
    hint: T('De manm Djakout.', 'Deux membres.', 'Two members.'),
    options: ['De chantè', 'De mesye', 'Yo pa egziste', 'De pwodiktè'], correctIndex: 0 },

  // Rasin extra
  { id:'u069', verified:false, category:'rasin',
    question: T('Ki enstriman tradisyonèl ki enpòtan nan mizik rasin?',
                'Quel instrument traditionnel est central dans le rasin?',
                'Which traditional instrument is central to rasin?'),
    hint: T('Enstriman Vodou.', 'Instrument vodou.', 'Vodou instrument.'),
    options: ['Tanbou', 'Saksofòn', 'Pyano', 'Twonpèt'], correctIndex: 0 },

  // General
  { id:'u070', verified:false, category:'kilti',
    question: T('Ki lang ofisyèl Ayiti?',
                "Quelles sont les langues officielles d'Haïti?",
                "What are Haiti's official languages?"),
    hint: T('De lang.', 'Deux langues.', 'Two languages.'),
    options: ['Kreyòl ak Fransè', 'Kreyòl sèlman', 'Fransè sèlman', 'Panyòl ak Kreyòl'], correctIndex: 0 },

  // Carnival / Kanaval
  { id:'u071', verified:false, category:'kilti',
    question: T('Nan ki vil Kanaval ayisyen pi gran chak ane?',
                'Dans quelle ville le Carnaval haïtien est-il le plus grand chaque année?',
                'Which city has the largest Haitian carnival each year?'),
    hint: T('Kapital.', 'La capitale.', 'The capital.'),
    options: ['Pòtoprens', 'Jakmèl', 'Okap', 'Les Cayes'], correctIndex: 0 },

  // Boukman Eksperyans + "Vodou Adjae" extra context
  { id:'u072', verified:false, category:'rasin',
    question: T('Konbyen manm ki te fonde Boukman Eksperyans an 1978 (fanmi Beaubrun yo)?',
                "Combien de membres ont fondé Boukman Eksperyans en 1978?",
                "How many members founded Boukman Eksperyans in 1978?"),
    hint: T('Plis pase 3.', 'Plus de 3.', 'More than 3.'),
    options: ['4+ nan fanmi Beaubrun', '2', 'Yon sèl', '10+'], correctIndex: 0 },

  // Alan Cavé songs
  { id:'u073', verified:false, category:'nouvo',
    question: T('Nan ki ane Alan Cavé te lanse "Collabo"?',
                'En quelle année Alan Cavé a-t-il sorti "Collabo"?',
                "In what year did Alan Cavé release 'Collabo'?"),
    hint: T('Twa ane apre "Se Pa Pou Dat".', 'Trois ans après "Se Pa Pou Dat".', 'Three years after "Se Pa Pou Dat".'),
    options: ['2003', '2004', '2006', '2008'], correctIndex: 1 },

  { id:'u074', verified:false, category:'nouvo',
    question: T('Nan ki ane Alan Cavé te lanse "De La Tête Aux Pieds"?',
                'En quelle année Alan Cavé a-t-il sorti "De La Tête Aux Pieds"?',
                "In what year did Alan Cavé release 'De La Tête Aux Pieds'?"),
    hint: T('Twa ane apre "Collabo".', 'Trois ans après "Collabo".', 'Three years after "Collabo".'),
    options: ['2006', '2007', '2008', '2010'], correctIndex: 1 },

  // Sweet Micky bio
  { id:'u075', verified:false, category:'atis',
    question: T('Nan ki vil Michel Martelly (Sweet Micky) te fèt?',
                'Dans quelle ville est né Michel Martelly?',
                'In which city was Michel Martelly born?'),
    hint: T('Vil sou lanmè nan sidès.', 'Ville côtière au sud-est.', 'Southeastern coastal town.'),
    options: ['Côtes-de-Fer', 'Pòtoprens', 'Jakmèl', 'Okay'], correctIndex: 0 },

  { id:'u076', verified:false, category:'atis',
    question: T('Nan ki Eta ameriken Sweet Micky rete plis lè li vwayaje nan USA?',
                'Dans quel État américain Sweet Micky réside-t-il le plus souvent?',
                'In which US state does Sweet Micky mostly reside when traveling?'),
    hint: T('Lwa Mayami.', "L'État de Miami.", "Miami's state."),
    options: ['Florid', 'New York', 'Georgia', 'Texas'], correctIndex: 0 },

  // Carimi brand
  { id:'u077', verified:false, category:'atis',
    question: T('Ki de non moun sanble Carlo Vieux, Richard Cavé, Mickael Guirand nan abreviation "CaRiMi"?',
                'Comment forme-t-on "CaRiMi" à partir des prénoms?',
                "How is 'CaRiMi' formed from the first names?"),
    hint: T('Premye 2 lèt chak moun.', 'Premières 2 lettres de chacun.', 'First 2 letters of each.'),
    options: ['Ca-Ri-Mi (Carlo, Richard, Mickael)', 'Ca-Ri-Mi (3 ki pa kapab di yon moun)', 'Non siyati yo', 'Ca-Ri-Mi se randomize'], correctIndex: 0 },

  // Les Frères Déjean previous name
  { id:'u078', verified:false, category:'old_school',
    question: T('Ki ansyen non Les Frères Déjean te genyen anvan yo chanje a?',
                'Quel ancien nom Les Frères Déjean portaient-ils?',
                "What was Les Frères Déjean's earlier name?"),
    hint: T('Vil Pétion-Ville.', 'Ville de Pétion-Ville.', 'Pétion-Ville.'),
    options: ['Les Frères de Pétion Ville', 'Les Frères Kreyòl', 'Les Frères Pòtoprens', 'Les Frères Dyaspora'], correctIndex: 0 },

  // Ensemble Aux Calebasses -> Nemours
  { id:'u079', verified:false, category:'fondate',
    question: T('Ki moun ki te papa pwòp Ensemble Aux Calebasses?',
                "Qui a fondé l'Ensemble Aux Calebasses?",
                'Who founded the Ensemble Aux Calebasses?'),
    hint: T('Papa konpa.', 'Père du konpa.', 'Father of konpa.'),
    options: ['Nemours Jean-Baptiste', 'Webert Sicot', 'Coupé Cloué', 'Dadou Pasquet'], correctIndex: 0 },

  // Nemours/Sicot shared band
  { id:'u080', verified:false, category:'klasik',
    question: T('Ki moun ki te jwe ansanm nan Conjunto International an 1955?',
                "Qui jouait ensemble dans le Conjunto International en 1955?",
                'Who played together in Conjunto International in 1955?'),
    hint: T('Fondatè konpa + rival li.', 'Fondateur du konpa + son rival.', "Konpa's founder + his rival."),
    options: ['Nemours Jean-Baptiste ak Webert Sicot', 'Dadou Pasquet ak Shoubou', 'Robert Martino ak Nemours', 'Carlo Vieux ak Richard Cavé'], correctIndex: 0 },

  // Boukman Lolo + wife
  { id:'u081', verified:false, category:'rasin',
    question: T('Ki moun ki madanm Lolo nan Boukman Eksperyans ki chante tou?',
                'Qui est l\'épouse de Lolo, également chanteuse dans Boukman Eksperyans?',
                "Who is Lolo's wife, also a singer in Boukman Eksperyans?"),
    hint: T('Non "Manzè".', 'Surnommée "Manzè".', "Nicknamed 'Manzè'."),
    options: ['Mimerose Beaubrun', 'Marjorie Beaubrun', 'Johanne Dejean', 'Natacha Massillon'], correctIndex: 0 },

  // Instruments of klasik konpa
  { id:'u082', verified:false, category:'enstriman',
    question: T('Ki enstriman ki jwe yon wòl enpòtan nan ansyen aranjman konpa?',
                'Quel instrument joue un rôle important dans les anciens arrangements konpa?',
                'Which instrument plays a key role in older konpa arrangements?'),
    hint: T('Enstriman ak klavye.', 'Instrument à clavier.', 'Keyboard instrument.'),
    options: ['Akòdeyon', 'Vyolon elektrik sèlman', 'Flit', 'Gita klasik sèlman'], correctIndex: 0 },

  // Djakout extras
  { id:'u083', verified:false, category:'nouvo',
    question: T('Djakout Mizik enspire kiyès?',
                "Djakout Mizik s'est inspiré de qui?",
                'Who inspired Djakout Mizik?'),
    hint: T('De gwo gwoup klasik.', 'Deux grands classiques.', 'Two classic groups.'),
    options: ['Tabou Combo ak System Band', 'Carimi ak T-Vice', 'Klass ak Nu-Look', 'Les Frères Déjean ak Magnum'], correctIndex: 0 },

  // T-Vice influences
  { id:'u084', verified:false, category:'old_school',
    question: T('Ki enfliyans mizik T-Vice ki enkli tou (diferan ak konpa)?',
                "Quelles influences musicales T-Vice inclut-il?",
                "Which musical influences does T-Vice draw on?"),
    hint: T('Reggae + meringue + rock.', 'Reggae + merengue + rock.', 'Reggae + merengue + rock.'),
    options: ['Reggae, merengue, flamenco, rock', 'Sèlman konpa', 'Jazz sèlman', 'Classical sèlman'], correctIndex: 0 },

  // Tabou Combo additional
  { id:'u085', verified:false, category:'old_school',
    question: T('Ki vil Pòtoprens Tabou Combo te kòmanse (banlye)?',
                'Dans quelle banlieue de Port-au-Prince Tabou Combo a-t-il commencé?',
                'In which Port-au-Prince suburb did Tabou Combo start?'),
    hint: T('Vil ki genyen Carimi anvan.', 'Ville connue des fans.', 'A well-known town.'),
    options: ['Pétion-Ville', 'Delmas', 'Carrefour', 'Thomassin'], correctIndex: 0 },

  { id:'u086', verified:false, category:'old_school',
    question: T('Ki premye non Tabou Combo lè yo te kòmanse an 1968?',
                "Quel était le premier nom de Tabou Combo en 1968?",
                "What was Tabou Combo's first name in 1968?"),
    hint: T('Mo panyòl pou "enkoni".', 'Mot espagnol pour "inconnus".', "Spanish for 'unknowns'."),
    options: ['Los Incognitos', 'Jazz des Jeunes', 'Shleu-Shleu', 'Volo Volo'], correctIndex: 0 },

  // Musical style Tabou Combo
  { id:'u087', verified:false, category:'old_school',
    question: T('Ki mizik Tabou Combo melanje yo an ajan prensipal (plis konpa)?',
                "Quels styles Tabou Combo mélange-t-il avec le konpa?",
                "What styles does Tabou Combo blend with konpa?"),
    hint: T('Funk, soukous, rara.', 'Funk, soukous, rara.', 'Funk, soukous, rara.'),
    options: ['Funk, soukous, rara + kontradans', 'Reggaeton + salsa sèlman', 'Classical sèlman', 'Jazz san mizik lòt'], correctIndex: 0 },

  // Gazzman fondasyon
  { id:'u088', verified:false, category:'nouvo',
    question: T('Ki de fondatè Nu-Look te vin ko-lèg (collaborators) an 2000?',
                "Qui sont les deux cofondateurs de Nu-Look en 2000?",
                'Who are the two Nu-Look co-founders in 2000?'),
    hint: T('Arly + Gazzman.', 'Arly + Gazzman.', 'Arly + Gazzman.'),
    options: ['Arly Larivière ak Gazzman Couleur', 'Arly ak Pipo', 'Gazzman ak Richie', 'Arly ak Richard Cavé'], correctIndex: 0 },

  // Klass connection
  { id:'u089', verified:false, category:'nouvo',
    question: T('Ki gwoup Pipo te ale jwe apre Nu-Look?',
                "Dans quel groupe Pipo a-t-il joué après Nu-Look?",
                'Which group did Pipo join after Nu-Look?'),
    hint: T('Twa lèt.', 'Trois lettres.', 'Three letters.'),
    options: ['Klass', 'T-Vice', 'Carimi', 'Tabou Combo'], correctIndex: 0 },

  // Henri-Pierre + more
  { id:'u090', verified:false, category:'klasik',
    question: T('Ki moun ki chante klasik "Back Home... Sweet Home" nan dyaspora?',
                'Qui a chanté "Back Home... Sweet Home" dans la diaspora?',
                "Who sang the diaspora classic 'Back Home... Sweet Home'?"),
    hint: T('Non enterrupt Noël.', "Nom finit par Noël.", 'Surname Noël.'),
    options: ['Henri-Pierre Noël', 'Coupé Cloué', 'Shoubou', 'Webert Sicot'], correctIndex: 0 },

  // Kompa Love
  { id:'u091', verified:false, category:'konpa_love',
    question: T('Kisa Konpa Love mete an avan nan pawòl chante yo?',
                'Que met en avant le Konpa Love dans ses paroles?',
                'What does Konpa Love highlight in its lyrics?'),
    hint: T('Santiman ak koup.', 'Sentiments et couples.', 'Feelings and couples.'),
    options: ['Lanmou ak relasyon', 'Lagè ak zam', 'Espò', 'Syans'], correctIndex: 0 },

  // Dances
  { id:'u092', verified:false, category:'kilti',
    question: T('Ki sa yo rele yon "bal konpa"?',
                'Que signifie un "bal konpa"?',
                "What is a 'bal konpa'?"),
    hint: T('Fèt dans.', 'Soirée dansante.', 'Dance party.'),
    options: ['Yon fèt kote moun rasanble pou danse sou konpa', 'Yon konkou foutbòl', 'Yon seremoni relijye', 'Yon konferans mizik'], correctIndex: 0 },

  // Nemours sax background
  { id:'u093', verified:false, category:'fondate',
    question: T('Ki tèm Nemours te konpoze sou "Ti Carole" (dedikasyon)?',
                'À qui "Ti Carole" était-elle dédiée?',
                "Who was 'Ti Carole' dedicated to?"),
    hint: T('Yon fan ki rele Kouri.', 'Une fan nommée Kouri.', "A fan named Kouri."),
    options: ['Yon fan Kouri', 'Pwòp pitit Nemours', 'Madanm li', 'Yon amizik'], correctIndex: 0 },

  // Sicot death
  { id:'u094', verified:false, category:'klasik',
    question: T('Nan ki ane Webert Sicot te mouri?',
                'En quelle année Webert Sicot est-il décédé?',
                'In what year did Webert Sicot die?'),
    hint: T('Menm ane Nemours.', 'Même année que Nemours.', 'Same year as Nemours.'),
    options: ['1982', '1985', '1988', '1991'], correctIndex: 1 },

  // Coupé Cloué death
  { id:'u095', verified:false, category:'klasik',
    question: T('Nan ki ane Coupé Cloué te mouri?',
                'En quelle année Coupé Cloué est-il décédé?',
                'In what year did Coupé Cloué die?'),
    hint: T('Ane 1998.', '1998.', '1998.'),
    options: ['1995', '1998', '2001', '2005'], correctIndex: 1 },
];

// Resolve a question into a single language (lang: 'kw' | 'fr' | 'en').
// Shuffle/build logic can then treat questions as plain strings.
// Carries through the `verified` flag so the UI can tag unverified ones.
export function localizeQuestion(q, lang) {
  return {
    id: q.id,
    category: categoryLabel(q.category, lang),
    cardType: deriveCardType(q),
    question: q.question[lang] || q.question.kw,
    hint: q.hint[lang] || q.hint.kw,
    options: q.options,
    correctIndex: q.correctIndex,
    verified: q.verified !== false,
  };
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// localStorage key for the "seen question IDs" set — lets us hand each
// player fresh questions until they've been through the whole pool.
const SEEN_KEY = 'konpa_clash_seen_qs';

function loadSeenIds() {
  try {
    if (typeof window === 'undefined') return new Set();
    const raw = localStorage.getItem(SEEN_KEY);
    if (!raw) return new Set();
    return new Set(JSON.parse(raw));
  } catch { return new Set(); }
}

function saveSeenIds(set) {
  try {
    if (typeof window === 'undefined') return;
    localStorage.setItem(SEEN_KEY, JSON.stringify([...set]));
  } catch { /* storage full or disabled — the game still works */ }
}

export function markQuestionsSeen(ids) {
  const seen = loadSeenIds();
  for (const id of ids) seen.add(id);
  saveSeenIds(seen);
}

export function resetSeenQuestions() {
  try {
    if (typeof window !== 'undefined') localStorage.removeItem(SEEN_KEY);
  } catch { /* ignore */ }
}

// localStorage key for the "flagged" question IDs — players tap a 🚩
// button on the reward screen when a question looks wrong. Sassia can
// review the list in the Profile screen (or via the browser console) and
// have us fix / verify / remove flagged ones in bulk.
const FLAG_KEY = 'konpa_clash_flagged_qs';

function loadFlaggedMap() {
  try {
    if (typeof window === 'undefined') return {};
    const raw = localStorage.getItem(FLAG_KEY);
    if (!raw) return {};
    return JSON.parse(raw) || {};
  } catch { return {}; }
}

function saveFlaggedMap(map) {
  try {
    if (typeof window === 'undefined') return;
    localStorage.setItem(FLAG_KEY, JSON.stringify(map));
  } catch { /* ignore */ }
}

export function flagQuestion(sourceId, note = '') {
  if (!sourceId) return;
  const map = loadFlaggedMap();
  map[sourceId] = { at: new Date().toISOString(), note: String(note).slice(0, 200) };
  saveFlaggedMap(map);
}

export function unflagQuestion(sourceId) {
  const map = loadFlaggedMap();
  delete map[sourceId];
  saveFlaggedMap(map);
}

export function isQuestionFlagged(sourceId) {
  if (!sourceId) return false;
  const map = loadFlaggedMap();
  return !!map[sourceId];
}

export function getFlaggedQuestions() {
  return loadFlaggedMap();
}

export function clearFlaggedQuestions() {
  try {
    if (typeof window !== 'undefined') localStorage.removeItem(FLAG_KEY);
  } catch { /* ignore */ }
}

// Expose on window.konpa for easy inspection from the browser console —
// Sassia can paste `JSON.stringify(konpa.flagged())` in DevTools and send
// the list back to me.
if (typeof window !== 'undefined') {
  window.konpa = window.konpa || {};
  window.konpa.flagged = getFlaggedQuestions;
  window.konpa.clearFlags = clearFlaggedQuestions;
}

// Build a match of `count` questions already localized to the current
// language. Prefers UNSEEN questions so consecutive matches don't repeat
// facts the player just answered. Once the whole pool has been seen, the
// seen-set auto-resets and the cycle starts again.
export function buildMatchQuestions(count = 10, lang = 'kw') {
  const target = Math.min(count, VERIFIED_QUESTIONS.length);
  let seen = loadSeenIds();

  // Split the pool into unseen vs seen buckets, shuffle each independently
  // so we don't bias toward either half's ordering.
  let unseen = VERIFIED_QUESTIONS.filter(q => !seen.has(q.id));
  let seenBucket = VERIFIED_QUESTIONS.filter(q => seen.has(q.id));

  // If the whole pool has been seen, wipe and start fresh.
  if (unseen.length === 0) {
    resetSeenQuestions();
    seen = new Set();
    unseen = [...VERIFIED_QUESTIONS];
    seenBucket = [];
  }

  // If unseen < target, pad from the seen bucket so the match still has
  // its full length — the unseen ones come first either way.
  const picked = [
    ...shuffle(unseen).slice(0, target),
    ...shuffle(seenBucket).slice(0, Math.max(0, target - unseen.length)),
  ].slice(0, target);

  // Avoid a back-to-back repeat in the rare case picked[0].id === picked[1].id
  // (can't really happen since picks are from a dedup'd list, but keep the guard).
  const out = picked.map((candidate, i) => ({
    ...localizeQuestion(candidate, lang),
    id: `${candidate.id}-${i}`,
    _sourceId: candidate.id,
  }));

  // Record the IDs we just served so the next match avoids them.
  markQuestionsSeen(out.map(q => q._sourceId));

  return out;
}
