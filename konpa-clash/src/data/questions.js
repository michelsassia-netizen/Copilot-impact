// The 6 verified questions from the spec (Phase 1 seed set).
// Verified against konpa.info / Wikipedia / Haitian Times per the bank.
// Never seed unverified questions here.

export const VERIFIED_QUESTIONS = [
  {
    id: 'q1',
    category: 'Klasik',
    question: 'Kiyès yo konsidere kòm papa konpa a?',
    hint: 'Fondatè son an, 1955.',
    options: ['Nemours Jean-Baptiste', 'Webert Sicot', 'Coupé Cloué', 'Tabou Combo'],
    correctIndex: 0,
  },
  {
    id: 'q2',
    category: 'Ane',
    question: 'Nan ki ane konpa dirèk te kreye?',
    hint: 'Yon dat istorik.',
    options: ['1945', '1955', '1962', '1971'],
    correctIndex: 1,
  },
  {
    id: 'q3',
    category: 'Old-School',
    question: 'Nan ki vil Carimi te fòme?',
    hint: 'Pa Ayiti…',
    options: ['Pòtoprens', 'New York City', 'Mayami', 'Monreyal'],
    correctIndex: 1,
  },
  {
    id: 'q4',
    category: 'Atis',
    question: "Non 'Carimi' soti nan premye lèt ki twa non?",
    hint: 'Ca-Ri-Mi.',
    options: ['Carl, Rico, Miki', 'Carlo, Richard, Mickael', 'Carlos, Rita, Max', 'Carla, Ricky, Milo'],
    correctIndex: 1,
  },
  {
    id: 'q5',
    category: 'Difisil',
    question: "Nan ki ane Carimi te lanse albòm 'Buzz' la?",
    hint: 'Pa konfonn ak Nasty Biznis (2004).',
    options: ['2004', '2006', '2009', '2013'],
    correctIndex: 2,
  },
  {
    id: 'q6',
    category: 'Nouvo Jenerasyon',
    question: 'Apre Carimi, ki gwoup Richard Cavé te fonde?',
    hint: 'Dènye vag la.',
    options: ['Nu Look', 'Kaï', '5lan', 'Harmonik'],
    correctIndex: 1,
  },
  // ---- Added Tier-1 verified from the question bank ----
  {
    id: 'q7',
    category: 'Klasik',
    question: 'Ki gwo saksofonis ki te rival Nemours e ki te kreye stil "cadence rampa" la?',
    hint: 'Rivalite yo te fini ak yon match foutbòl 1–1.',
    options: ['Coupé Cloué', 'Webert Sicot', 'Ti Manno', 'Shleu Shleu'],
    correctIndex: 1,
  },
  {
    id: 'q8',
    category: 'Old-School',
    question: 'Ki premye albòm Carimi ki te fè yo popilè?',
    hint: 'Lanse mwa Jiyè 2001.',
    options: ['Ayiti Bang Bang', 'Buzz', 'Invasion', 'Nasty Biznis'],
    correctIndex: 0,
  },
  {
    id: 'q9',
    category: 'Old-School',
    question: 'Nan ki ane Carimi te ofisyèlman fini kòm yon gwoup?',
    hint: 'Mickael Guirand te kite gwoup la.',
    options: ['2013', '2016', '2018', '2020'],
    correctIndex: 1,
  },
  {
    id: 'q10',
    category: 'Klasik',
    question: 'Ki non premye òkès Nemours ak Sicot te fòme ansanm an 1955?',
    hint: 'Anvan rivalite a te kòmanse.',
    options: ['Ensemble Nemours', 'Conjunto International', 'Tropicana', 'Septentrional'],
    correctIndex: 1,
  },
  {
    id: 'q11',
    category: 'Rasin',
    question: 'Ki gwoup rasin ki te fè albòm "Vodou Adjae" (1991) e ki te nominé pou yon Grammy?',
    hint: 'Yon bann depi Pòtoprens.',
    options: ['Boukman Eksperyans', 'RAM', 'Boukan Ginen', 'Racine Mapou'],
    correctIndex: 0,
  },
  {
    id: 'q12',
    category: 'Rasin',
    question: 'Ki gwoup rasin te fè "Kalfou Danjere" (1992), yon albòm yo te bane an Ayiti?',
    hint: 'Menm gwoup "Vodou Adjae".',
    options: ['Boukman Eksperyans', 'RAM', 'Foula', 'Boukan Ginen'],
    correctIndex: 0,
  },
  // ---- Added from the 200-question research doc ----
  // Fondatè · Istwa
  {
    id: 'q13',
    category: 'Fondatè',
    question: 'Ki non òkès Nemours ki te devlope Konpa Dirèk la?',
    hint: 'Òkès li te mete sou pye apre 1955.',
    options: ['Ensemble Aux Calebasses', 'Jazz des Jeunes', 'Tabou Combo', 'Les Shleu-Shleu'],
    correctIndex: 0,
  },
  {
    id: 'q14',
    category: 'Etimoloji',
    question: 'Nan ki lang mo "Compás" la soti?',
    hint: 'Yon lang Ewopeyen.',
    options: ['Fransè', 'Panyòl', 'Anglè', 'Italyen'],
    correctIndex: 1,
  },
  {
    id: 'q15',
    category: 'Etimoloji',
    question: 'Kisa mo "Compás" vle di nan lang panyòl?',
    hint: 'Yon tèm mizik.',
    options: ['Lanmou', 'Dans', 'Mezi oswa ritm', 'Chante'],
    correctIndex: 2,
  },
  {
    id: 'q16',
    category: 'Istwa',
    question: 'Nan ki vil ann Ayiti Konpa Dirèk te pran nesans?',
    hint: 'Kapital peyi a.',
    options: ['Okap', 'Jakmèl', 'Pòtoprens', 'Okay'],
    correctIndex: 2,
  },
  {
    id: 'q17',
    category: 'Istwa',
    question: 'Ki mouvman mizikal ki te vin popilè nan ane 1960 yo ak ti gwoup mizisyen?',
    hint: 'Ti gwoup ak gita elektrik.',
    options: ['Mini-Jazz', 'Rasin', 'Twoubadou', 'Rap Kreyòl'],
    correctIndex: 0,
  },
  {
    id: 'q18',
    category: 'Enstriman',
    question: 'Ki enstriman Nemours te konn jwe?',
    hint: 'Yon enstriman van.',
    options: ['Saksofòn', 'Pyano', 'Gita', 'Vyolon'],
    correctIndex: 0,
  },
  {
    id: 'q19',
    category: 'Atis',
    question: 'Ki vre non Coupé Cloué?',
    hint: 'Yon lejand konpa twoubadou.',
    options: ['Jean Gesner Henry', 'Dadou Pasquet', 'Roger Eugène', 'Robert Martino'],
    correctIndex: 0,
  },
  // Tabou Combo
  {
    id: 'q20',
    category: 'Old-School',
    question: 'Ki vre non chantè Tabou Combo yo rele "Shoubou"?',
    hint: 'Vwa ikonik gwoup la.',
    options: ['Roger Eugène', 'Yvon André', 'Herman Nau', 'Adolphe Chancy'],
    correctIndex: 0,
  },
  {
    id: 'q21',
    category: 'Old-School',
    question: 'Nan ki ane Tabou Combo te lanse albòm "8th Sacrement"?',
    hint: 'Mitan ane 1970 yo.',
    options: ['1972', '1974', '1978', '1981'],
    correctIndex: 1,
  },
  {
    id: 'q22',
    category: 'Old-School',
    question: 'Ki chante Tabou Combo ki te vin yon klasik entènasyonal, soti sou "8th Sacrement"?',
    hint: 'Non yon gwo vil.',
    options: ['New York City', 'Mabouya', 'Anba Dra', 'Boléro'],
    correctIndex: 0,
  },
  // Magnum Band
  {
    id: 'q23',
    category: 'Old-School',
    question: 'Ki gwoup Dadou Pasquet te kite an 1976 pou l te fonde Magnum Band?',
    hint: 'Yon gwoup ki te deja nan New York.',
    options: ['Skah-Shah', 'Tabou Combo', 'Les Shleu-Shleu', 'D.P. Express'],
    correctIndex: 1,
  },
  {
    id: 'q24',
    category: 'Atis',
    question: 'Ki enstriman Dadou Pasquet te renome pou li?',
    hint: 'Enstriman akòd.',
    options: ['Gita', 'Saksofòn', 'Twonpèt', 'Pyano'],
    correctIndex: 0,
  },
  // System Band
  {
    id: 'q25',
    category: 'Old-School',
    question: 'Nan ki vil System Band te fonde an 1981?',
    hint: 'Dyaspora ayisyen.',
    options: ['Miami', 'Pòtoprens', 'New York', 'Boston'],
    correctIndex: 2,
  },
  {
    id: 'q26',
    category: 'Old-School',
    question: 'Ki de ansyen manm Les Frères Déjean ki te lanse System Band an 1981?',
    hint: 'De vwa ikonik.',
    options: ['Isnard Douby ak Harold Joseph', 'Dadou ak Claude Pasquet', 'Nemours ak Sicot', 'Roberto ak Reynaldo Martino'],
    correctIndex: 0,
  },
  // Nu-Look / dISIP
  {
    id: 'q27',
    category: 'Nouvo Jenerasyon',
    question: 'Anvan Arly Larivière te fonde Nu-Look, nan ki gwoup li te chante?',
    hint: 'Yon gwoup dyaspora.',
    options: ['D\'Zine', 'Carimi', 'Tabou Combo', 'K-Dans'],
    correctIndex: 0,
  },
  {
    id: 'q28',
    category: 'Nouvo Jenerasyon',
    question: 'Ki moun ki te mete Nu-Look sou pye ansanm ak Arly Larivière an 2000?',
    hint: 'Pita li te fonde dISIP.',
    options: ['Pipo', 'Gazzman Couleur', 'Richie', 'Mickael Guirand'],
    correctIndex: 1,
  },
  {
    id: 'q29',
    category: 'Nouvo Jenerasyon',
    question: 'Nan ki vil Nu-Look te pran nesans?',
    hint: 'Kapital konpa Florid la.',
    options: ['New York', 'Miami', 'Boston', 'Pòtoprens'],
    correctIndex: 1,
  },
  {
    id: 'q30',
    category: 'Nouvo Jenerasyon',
    question: 'Ki gwoup Gazzman Couleur te fonde apre li te kite Nu-Look?',
    hint: 'Konsòn "d" minuskil.',
    options: ['dISIP', 'KAI', 'Vayb', 'EKIP'],
    correctIndex: 0,
  },
  {
    id: 'q31',
    category: 'Nouvo Jenerasyon',
    question: 'Nan ki ane Gazzman te kite Nu-Look pou l te fonde dISIP?',
    hint: 'Mitan ane 2010 yo kòmanse.',
    options: ['2005', '2008', '2010', '2013'],
    correctIndex: 2,
  },
  // Carimi (deepening)
  {
    id: 'q32',
    category: 'Atis',
    question: 'Nan ki ansyen gwoup twa fondatè Carimi yo te deja jwe ansanm an Ayiti?',
    hint: 'Yon gwoup jèn moun.',
    options: ['K-Dans', 'D\'Zine', 'System Band', 'Magnum Band'],
    correctIndex: 0,
  },
  {
    id: 'q33',
    category: 'Nouvo Jenerasyon',
    question: 'Ki gwoup Mickael Guirand te fonde apre separasyon Carimi an 2016?',
    hint: 'Vibs yo.',
    options: ['Vayb', 'KAI', 'Klass', 'Nu-Look'],
    correctIndex: 0,
  },
  // T-Vice
  {
    id: 'q34',
    category: 'Atis',
    question: 'Ki de frè ki te fonde T-Vice?',
    hint: 'Fanmi Martino.',
    options: ['Roberto ak Reynaldo Martino', 'Robert ak Dadou Pasquet', 'Carlo ak Richard Cavé', 'Gazzman ak Arly'],
    correctIndex: 0,
  },
  {
    id: 'q35',
    category: 'Atis',
    question: 'Kiyès ki te papa Roberto ak Reynaldo Martino?',
    hint: 'Yon mizisyen Scorpio.',
    options: ['Nemours Jean-Baptiste', 'Robert Martino', 'Dadou Pasquet', 'Wébert Sicot'],
    correctIndex: 1,
  },
  {
    id: 'q36',
    category: 'Etimoloji',
    question: 'Kisa non "T-Vice" vle di?',
    hint: 'Ti bagay.',
    options: ['Ti Vice', 'Total Vice', 'Tropical Vice', 'The Vice'],
    correctIndex: 0,
  },
  {
    id: 'q37',
    category: 'Old-School',
    question: 'Nan ki ane T-Vice te fòme?',
    hint: 'Kòmansman ane 90 yo.',
    options: ['1988', '1990', '1992', '1995'],
    correctIndex: 2,
  },
  {
    id: 'q38',
    category: 'Old-School',
    question: 'Non kanaval yo konn bay T-Vice pou enèji li nan kanaval?',
    hint: 'Yon tit wayalite.',
    options: ['King of Love', 'Mèt Beton', 'King of Zouk', 'Wa Mini-Jazz'],
    correctIndex: 1,
  },
  // Djakout
  {
    id: 'q39',
    category: 'Old-School',
    question: 'Nan ki ane Djakout Mizik te kòmanse aktivite li?',
    hint: 'Mitan ane 80 yo.',
    options: ['1980', '1986', '1990', '1995'],
    correctIndex: 1,
  },
  {
    id: 'q40',
    category: 'Nouvo Jenerasyon',
    question: 'Nan ki ane divizyon Djakout Mizik te bay nesans ak Djakout #1?',
    hint: 'Kòmansman dènye deseni.',
    options: ['2006', '2008', '2010', '2014'],
    correctIndex: 2,
  },
  // Klass
  {
    id: 'q41',
    category: 'Nouvo Jenerasyon',
    question: 'Ki de moun ki te nan sant fondasyon gwoup Klass?',
    hint: 'De vwa prensipal li.',
    options: ['Richie ak Pipo', 'Arly ak Gazzman', 'Carlo ak Richard', 'Shabba ak Pouchon'],
    correctIndex: 0,
  },
  {
    id: 'q42',
    category: 'Nouvo Jenerasyon',
    question: 'Nan ki ane Klass te fonde?',
    hint: 'Kòmansman ane 2010 yo.',
    options: ['2008', '2010', '2012', '2015'],
    correctIndex: 2,
  },
  {
    id: 'q43',
    category: 'Atis',
    question: 'Ki vre non Richie, youn nan fondatè Klass?',
    hint: 'Non komèt ak non premye ki kòmanse ak R.',
    options: ['Jean Hérard Richard', 'Jean Richard Pierre', 'Richard Cavé', 'Richard Martino'],
    correctIndex: 0,
  },
  // Sicot
  {
    id: 'q44',
    category: 'Klasik',
    question: 'Ki gwoup Wébert Sicot te fonde apre separasyon li ak Nemours?',
    hint: 'Non li parèt nan non gwoup la.',
    options: ['Ensemble Wébert Sicot', 'Tabou Combo', 'Les Shleu-Shleu', 'D.P. Express'],
    correctIndex: 0,
  },
  // Rasin
  {
    id: 'q45',
    category: 'Rasin',
    question: 'Ki non yo bay mouvman mizikal ki mete ritm tradisyonèl ak tanbou Vodou ansanm ak mizik modèn?',
    hint: 'Mo sa a vle di "orijin."',
    options: ['Rasin', 'Zouk', 'Salsa', 'Reggaeton'],
    correctIndex: 0,
  },
  {
    id: 'q46',
    category: 'Rasin',
    question: 'Ki gwoup rasin ki te vin popilè ak chante "Ke m Pa Sote"?',
    hint: 'Menm fanmi "Vodou Adjae."',
    options: ['Boukman Eksperyans', 'Carimi', 'Klass', 'Nu-Look'],
    correctIndex: 0,
  },
  {
    id: 'q47',
    category: 'Rasin',
    question: 'Ki gwoup rasin yo asosye ak chantè Azor?',
    hint: 'Non gwoup la gen Azor ladan li.',
    options: ['Rasin Mapou de Azor', 'Boukman Eksperyans', 'RAM', 'Foula'],
    correctIndex: 0,
  },
  // Konpa Love Era
  {
    id: 'q48',
    category: 'Konpa Love',
    question: 'Ki gwoup Fabrice Rouzier ak Kéké Bélizaire te fonde an 1986?',
    hint: 'Non li se repete menm mo a.',
    options: ['Mizik Mizik', 'Carimi', 'Nu-Look', 'Harmonik'],
    correctIndex: 0,
  },
  // Geography
  {
    id: 'q49',
    category: 'Kilti',
    question: 'Ki peyi ki pataje zile Ispayola ak Ayiti?',
    hint: 'Vwazen imedya nou.',
    options: ['Kiba', 'Jamayik', 'Repiblik Dominikèn', 'Pòtoriko'],
    correctIndex: 2,
  },
  // Rivalry (summary)
  {
    id: 'q50',
    category: 'Istwa',
    question: 'Ki de lidè mizikal ki te nan gwo rivalite istorik nan kòmansman konpa?',
    hint: 'De saksofonis.',
    options: ['Nemours Jean-Baptiste ak Wébert Sicot', 'Dadou Pasquet ak Shoubou', 'Carlo Vieux ak Richard Cavé', 'Isnard Douby ak Robert Martino'],
    correctIndex: 0,
  },
  // Carimi founders
  {
    id: 'q51',
    category: 'Atis',
    question: 'Ki twa chantè/mizisyen ki te fòme nwayo fondatè Carimi?',
    hint: 'Tout twa soti nan menm gwoup K-Dans.',
    options: [
      'Carlo Vieux, Richard Cavé, Mickael Guirand',
      'Carlo Vieux, Richie, Pipo',
      'Richard Cavé, Gazzman, Arly',
      'Mickael Guirand, Shabba, Steeve Khé',
    ],
    correctIndex: 0,
  },
  // Djakout #1 deepening (1)
  {
    id: 'q52',
    category: 'Nouvo Jenerasyon',
    question: 'Ki vre non chantè Djakout #1 yo rele Shabba?',
    hint: 'Non ki kòmanse ak H.',
    options: ['Hervé Anténor', 'Auguste Duverger', 'Yves Valbrun', 'Réginald Bastien'],
    correctIndex: 0,
  },
  // ---- Added Dec 2026, verified via Wikipedia + konpa.info ----
  // Tabou Combo
  {
    id: 'q53',
    category: 'Fondatè',
    question: 'Nan ki ane Tabou Combo te fòme?',
    hint: 'Lè Mini-Jazz la t ap toupe.',
    options: ['1965', '1968', '1972', '1975'],
    correctIndex: 1,
  },
  {
    id: 'q54',
    category: 'Old-School',
    question: 'Kiyès ki te ko-fondatè Tabou Combo ansanm ak Herman Nau an 1968?',
    hint: 'Yon gitaris.',
    options: ['Albert Chancy Jr.', 'Shoubou', 'Dadou Pasquet', 'Fanfan Yves Joseph'],
    correctIndex: 0,
  },
  // Carimi
  {
    id: 'q55',
    category: 'Atis',
    question: 'Nan ki ane Carimi te lanse albòm "Nasty Biznis"?',
    hint: 'Youn apre "Poze Aki".',
    options: ['2003', '2004', '2005', '2006'],
    correctIndex: 1,
  },
  {
    id: 'q56',
    category: 'Atis',
    question: 'Nan ki ane Carimi te lanse albòm "Are U Ready?"?',
    hint: 'Twa ane apre "Nasty Biznis".',
    options: ['2004', '2006', '2008', '2010'],
    correctIndex: 1,
  },
  {
    id: 'q57',
    category: 'Atis',
    question: 'Nan ki ane Carimi te lanse albòm "Invasion"?',
    hint: 'Twazyèm pwochèn apre "Buzz".',
    options: ['2010', '2011', '2013', '2015'],
    correctIndex: 2,
  },
  {
    id: 'q58',
    category: 'Nouvo Jenerasyon',
    question: 'Ki gwoup Carlo Vieux te rantre ladan apre separasyon Carimi?',
    hint: 'Yon chif + mo "lan".',
    options: ['Kaï', 'Vayb', '5lan', 'Harmonik'],
    correctIndex: 2,
  },
  // T-Vice (deepening with konpa.info-verified dates)
  {
    id: 'q59',
    category: 'Atis',
    question: 'Nan ki gwoup papa frè Martino yo (Robert Martino) te jwe anvan T-Vice te egziste?',
    hint: 'Non ki kòmanse ak "Top".',
    options: ['Top Vice', 'Tabou Combo', 'Magnum Band', 'System Band'],
    correctIndex: 0,
  },
  {
    id: 'q60',
    category: 'Old-School',
    question: 'Nan ki ane T-Vice te lanse premye albòm yo "Kompa Kontak"?',
    hint: 'Mitan ane 90 yo.',
    options: ['1992', '1994', '1996', '1998'],
    correctIndex: 1,
  },
  {
    id: 'q61',
    category: 'Old-School',
    question: 'Nan ki ane T-Vice te lanse albòm "Ban\'m T-Vice Mwen"?',
    hint: 'Twazyèm albòm estidyo.',
    options: ['1996', '1998', '2000', '2002'],
    correctIndex: 1,
  },
  {
    id: 'q62',
    category: 'Old-School',
    question: 'Nan ki ane T-Vice te lanse albòm "Di\'m Sa\'w We"?',
    hint: 'Kòmansman nouvo milenè a.',
    options: ['2000', '2001', '2003', '2005'],
    correctIndex: 1,
  },
  // Nu-Look (konpa.info-verified dates)
  {
    id: 'q63',
    category: 'Nouvo Jenerasyon',
    question: 'Nan ki ane Nu-Look te lanse albòm "Abò"?',
    hint: 'Avan Gazzman te kite gwoup la.',
    options: ['2005', '2007', '2009', '2011'],
    correctIndex: 1,
  },
  {
    id: 'q64',
    category: 'Nouvo Jenerasyon',
    question: 'Nan ki ane Nu-Look te lanse albòm "Confirmation"?',
    hint: 'Yon lane apre Gazzman te pati.',
    options: ['2009', '2011', '2013', '2015'],
    correctIndex: 1,
  },
  {
    id: 'q65',
    category: 'Nouvo Jenerasyon',
    question: 'Nan ki ane Nu-Look te lanse albòm "I Got This"?',
    hint: 'Yon nimewo ki mache.',
    options: ['2011', '2013', '2015', '2017'],
    correctIndex: 1,
  },
  {
    id: 'q66',
    category: 'Nouvo Jenerasyon',
    question: 'Nan ki ane Nu-Look te lanse albòm "My Time"?',
    hint: 'Mwatye ane 2010 yo.',
    options: ['2014', '2016', '2018', '2020'],
    correctIndex: 1,
  },
  // Djakout Mizik (konpa.info-verified dates)
  {
    id: 'q67',
    category: 'Old-School',
    question: 'Nan ki ane Djakout Mizik te lanse "Dedouble"?',
    hint: 'Mitan ane 90 yo.',
    options: ['1993', '1995', '1997', '1999'],
    correctIndex: 1,
  },
  {
    id: 'q68',
    category: 'Old-School',
    question: 'Nan ki ane Djakout Mizik te lanse "Moso Lanmou"?',
    hint: 'Twa ane apre "Dedouble".',
    options: ['1996', '1998', '2000', '2002'],
    correctIndex: 1,
  },
  {
    id: 'q69',
    category: 'Old-School',
    question: 'Nan ki ane Djakout Mizik te lanse "La Familia"?',
    hint: 'Kòmansman ane 2000 yo.',
    options: ['1999', '2001', '2003', '2005'],
    correctIndex: 1,
  },
  {
    id: 'q70',
    category: 'Old-School',
    question: 'Nan ki ane Djakout Mizik te lanse "Mannigueta"?',
    hint: 'Twa ane apre "La Familia".',
    options: ['2001', '2003', '2005', '2007'],
    correctIndex: 1,
  },
  {
    id: 'q71',
    category: 'Old-School',
    question: 'Nan ki ane Djakout Mizik te lanse "Jistis"?',
    hint: 'Twa ane apre "Mannigueta".',
    options: ['2004', '2006', '2008', '2010'],
    correctIndex: 1,
  },
  {
    id: 'q72',
    category: 'Nouvo Jenerasyon',
    question: 'Ki premye albòm Djakout #1 te pibliye an 2010?',
    hint: 'Non li vle di "benefisye".',
    options: ['Pwofité', 'Lòd Nan Dezòd', 'Jistis', 'Mannigueta'],
    correctIndex: 0,
  },
  {
    id: 'q73',
    category: 'Nouvo Jenerasyon',
    question: 'Nan ki ane Djakout #1 te pibliye "Lòd Nan Dezòd"?',
    hint: 'Mitan ane 2010 yo.',
    options: ['2012', '2014', '2016', '2018'],
    correctIndex: 1,
  },
  {
    id: 'q74',
    category: 'Atis',
    question: 'Ki vre non manm Djakout yo rele "Pouchon"?',
    hint: 'Yon non klasik.',
    options: ['Auguste Duverger', 'Hervé Anténor', 'Yves Valbrun', 'Réginald Bastien'],
    correctIndex: 0,
  },
  {
    id: 'q75',
    category: 'Atis',
    question: 'Ki vre non chantè yo rele "Ti Régi"?',
    hint: 'Yon non ki kòmanse ak R.',
    options: ['Réginald Bastien', 'Richard Cavé', 'Reginald Benjamin', 'Ronald Smith'],
    correctIndex: 0,
  },
  // Klass (konpa.info-verified)
  {
    id: 'q76',
    category: 'Nouvo Jenerasyon',
    question: 'Nan ki ane Klass te lanse albòm "Fè\'l Ak Tout Kè\'w"?',
    hint: 'Twa ane apre premye albòm yo.',
    options: ['2014', '2015', '2016', '2017'],
    correctIndex: 2,
  },
  // Magnum Band (Wikipedia-verified)
  {
    id: 'q77',
    category: 'Old-School',
    question: 'Nan ki vil Magnum Band te fonde an 1976?',
    hint: 'Yon gwo vil Florid.',
    options: ['New York', 'Miami', 'Pòtoprens', 'Boston'],
    correctIndex: 1,
  },
  {
    id: 'q78',
    category: 'Atis',
    question: 'Ki vre non Dadou Pasquet, fondatè Magnum Band?',
    hint: 'Non ki kòmanse ak A.',
    options: ['André Pasquet', 'Adolphe Pasquet', 'Alain Pasquet', 'Antoine Pasquet'],
    correctIndex: 0,
  },
  {
    id: 'q79',
    category: 'Old-School',
    question: 'Ki gwoup ki asosye ak klasik "Adoration" (1990)?',
    hint: 'Yon gwoup Dadou Pasquet te fonde.',
    options: ['Magnum Band', 'Tabou Combo', 'System Band', 'Carimi'],
    correctIndex: 0,
  },
  // Boukman Eksperyans (Wikipedia-verified)
  {
    id: 'q80',
    category: 'Rasin',
    question: 'Nan ki ane Boukman Eksperyans te fonde?',
    hint: 'Fen ane 1970 yo.',
    options: ['1972', '1975', '1978', '1982'],
    correctIndex: 2,
  },
  {
    id: 'q81',
    category: 'Rasin',
    question: 'Ki vre non lidè (lead singer) Boukman Eksperyans yo rele "Lòlò"?',
    hint: 'Pitit yon aktè komedyen pi gran.',
    options: ['Theodore Beaubrun Jr.', 'Daniel Beaubrun', 'Hans Dominique', 'Gary Seney'],
    correctIndex: 0,
  },
  // Arly Larivière (Wikipedia-verified)
  {
    id: 'q82',
    category: 'Atis',
    question: 'Nan ki vil Arly Larivière te fèt?',
    hint: 'Yon vil nan nò Ayiti.',
    options: ['Pòtoprens', 'Jakmèl', 'Cap-Haïtien', 'Okay'],
    correctIndex: 2,
  },
];

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Build a 10-question match from the 6 verified questions by shuffling and
// looping. Consecutive appearances of the same question are avoided so it
// doesn't feel repetitive.
export function buildMatchQuestions(count = 10) {
  const pool = shuffle(VERIFIED_QUESTIONS);
  const out = [];
  let lastId = null;
  let idx = 0;
  while (out.length < count) {
    let candidate = pool[idx % pool.length];
    if (candidate.id === lastId) {
      candidate = pool[(idx + 1) % pool.length];
      idx += 1;
    }
    out.push({ ...candidate, id: `${candidate.id}-${out.length}` });
    lastId = candidate.id.split('-')[0];
    idx += 1;
    if (idx % pool.length === 0) {
      // reshuffle each full pass so the second/third loops feel fresh
      pool.push(...shuffle(pool.splice(0, pool.length)));
    }
  }
  return out;
}
