// Tagesaktuelle politische Entscheidungen, Abstimmungen & Beschlüsse (November – Dezember 2026)
// Stand: 9. Dezember 2026 · Redaktionell aufbereitet aus öffentlichen Primärquellen

export const AKTUELLES_META = {
  asOfDate: '9. Dezember 2026',
  subtitle: 'Die aktuellsten Beschlüsse aus Bundestag, Bundesrat, Bundeskabinett und Landesparlamenten',
};

export const UPCOMING_DATES = [
  {
    date: '11. Dez 2026',
    body: 'Deutscher Bundestag',
    title: 'Namentliche Abstimmung zum Pflegeneuordnungsgesetz',
    desc: 'Entscheidung über den Regierungsentwurf zur umfassenden Neuordnung und Finanzierung der Pflegeversicherung.',
    source: 'bundestag.de',
    sourceUrl: 'https://www.bundestag.de/',
  },
  {
    date: '18. Dez 2026',
    body: 'Bundesrat (1071. Sitzung)',
    title: 'Abschlussberatung Bundeshaushalt 2027 & Steuerpakete',
    desc: 'Letzte Plenarsitzung des Jahres mit rund 46 Tagesordnungspunkten, darunter Bundeshaushalt 2027, Strom-/Zuckersteuer und Fahrschulreform.',
    source: 'bundesrat.de',
    sourceUrl: 'https://www.bundesrat.de/',
  },
  {
    date: 'Mitte Jan 2027',
    body: 'SPD-Bundesparteitag (Bremen)',
    title: 'Neuwahl der SPD-Parteispitze',
    desc: 'Nach dem Rücktritt von Bärbel Bas (Okt 2026) wählt die SPD eine neue Doppelspitze; u. a. kandidieren Manuela Schwesig und Hubertus Heil.',
    source: 'zdfheute.de',
    sourceUrl: 'https://www.zdf.de/nachrichten',
  },
];

export const AKTUELLES_ITEMS = [
  {
    id: 'akt-organspende-2026-12-09',
    date: '9. Dez 2026',
    isoDate: '2026-12-09',
    period: 'dec',
    featured: true,
    scope: 'BUND',
    institution: 'Deutscher Bundestag',
    category: 'Gesundheit & Ethik',
    status: 'Beschlossen',
    title: 'Bundestag beschließt Einführung der Widerspruchslösung bei der Organspende',
    summary:
      'In einer namentlichen Abstimmung ohne Fraktionszwang stimmte eine Mehrheit des Bundestages am 9. Dezember 2026 für die Einführung der Widerspruchslösung. Künftig gilt jede volljährige Person grundsätzlich als mögliche Organspenderin bzw. möglicher Organspender, sofern zu Lebzeiten kein ausdrücklicher Widerspruch erklärt oder von Angehörigen dokumentiert wurde.',
    impact:
      'Ziel der Reform ist es, die Zahl der Organspenden dauerhaft zu erhöhen und Angehörige in akuten Notfallsituationen rechtlich und emotional zu entlasten.',
    voteResult: {
      yes: 354,
      no: 212,
      abstain: 14,
      label: 'Namentliche Abstimmung (Fraktionsübergreifender Antrag)',
    },
    parties: ['CDU', 'SPD', 'GRUENE', 'LINKE'],
    sources: [
      { label: 'Deutscher Bundestag (Plenarprotokoll & DIP)', url: 'https://www.bundestag.de/' },
      { label: 'Tagesschau.de', url: 'https://www.tagesschau.de/' },
    ],
  },
  {
    id: 'akt-kabinett68-2026-12-09',
    date: '9. Dez 2026',
    isoDate: '2026-12-09',
    period: 'dec',
    scope: 'BUND',
    institution: 'Bundeskabinett (68. Sitzung)',
    category: 'Verwaltung',
    status: 'Kabinettsbeschluss',
    title: 'Genehmigungsfiktion im Verwaltungsverfahrensgesetz & Zivile Krisenprävention',
    summary:
      'Das Bundeskabinett verabschiedete den Gesetzentwurf zur Fortentwicklung des Verwaltungsverfahrensgesetzes nach dem Leitprinzip „Schneller zum Bescheid – im Zweifel gilt der Antrag nach Fristablauf als genehmigt“. Zudem beschloss das Kabinett ein verlässliches Engagement deutscher Polizeikräfte in internationalen EU- und VN-Missionen.',
    impact:
      'Verwaltungsverfahren für Bürgerinnen, Bürger und Unternehmen sollen deutlich beschleunigt und digitalisiert werden.',
    parties: ['CDU', 'CSU', 'SPD'],
    sources: [
      { label: 'Bundesregierung (Kabinettsitzungen)', url: 'https://www.bundesregierung.de/' },
    ],
  },
  {
    id: 'akt-st-siegmund-2026-12-08',
    date: '8. Dez 2026',
    isoDate: '2026-12-08',
    period: 'dec',
    scope: 'DE-ST',
    institution: 'Landtag von Sachsen-Anhalt',
    category: 'Parlament',
    status: 'Beschlossen',
    title: 'Sachsen-Anhalt: Landtag wählt Ulrich Siegmund (AfD) zum Ministerpräsidenten',
    summary:
      'Nach dem Ergebnis der Landtagswahl vom 6. September 2026 (AfD 43,8 %, 39 Sitze) wählte der Landtag in Magdeburg am 8. Dezember 2026 Ulrich Siegmund im zweiten Wahlgang zum Ministerpräsidenten einer Minderheitsregierung. Damit steht erstmals ein AfD-Politiker an der Spitze einer deutschen Landesregierung.',
    impact:
      'Für Gesetze und Haushaltsbeschlüsse verfügt die Minderheitsregierung über keine eigene Parlamentsmehrheit; Sachsen-Anhalt hält 4 Stimmen im Bundesrat.',
    parties: ['AFD'],
    sources: [
      { label: 'Landtag von Sachsen-Anhalt', url: 'https://www.landtag.sachsen-anhalt.de/' },
      { label: 'Die Bundeswahlleiterin', url: 'https://www.bundeswahlleiterin.de/' },
    ],
  },
  {
    id: 'akt-nrw-verfgh-2026-12',
    date: 'Dez 2026',
    isoDate: '2026-12-05',
    period: 'dec',
    scope: 'DE-NW',
    institution: 'Verfassungsgerichtshof NRW',
    category: 'Soziales',
    status: 'Urteil / Auftrag',
    title: 'Verfassungsgerichtshof NRW verlangt Nachbesserung beim Bundesteilhabegesetz',
    summary:
      'Der Verfassungsgerichtshof Nordrhein-Westfalen entschied, dass Teile des Landes-Ausführungsgesetzes zum Bundesteilhabegesetz (AG-BTHG) wegen fehlender Kostenfolgenabschätzung das kommunale Selbstverwaltungsrecht verletzen.',
    impact:
      'Die schwarz-grüne Landesregierung muss die Finanzierung gegenüber den Kommunen neu regeln; laufende Leistungen für Menschen mit Behinderungen bleiben gesichert.',
    parties: ['CDU', 'GRUENE'],
    sources: [
      { label: 'Verfassungsgerichtshof NRW (land.nrw)', url: 'https://www.land.nrw/' },
    ],
  },
  {
    id: 'akt-hh-imk-2026-12',
    date: 'Dez 2026',
    isoDate: '2026-12-04',
    period: 'dec',
    scope: 'DE-HH',
    institution: 'Innenministerkonferenz (Hamburg)',
    category: 'Sicherheit',
    status: 'Beschlossen',
    title: 'Innenministerkonferenz beschließt Paket zu Bevölkerungsschutz & Cybersicherheit',
    summary:
      'Unter Hamburger Vorsitz verständigten sich die Innenminister von Bund und Ländern auf engere Abstimmungen beim Zivil- und Bevölkerungsschutz, strengere Maßnahmen gegen Cyberangriffe auf kritische Infrastrukturen sowie Strategien gegen Gewaltkriminalität.',
    impact:
      'Die Beschlüsse dienen als gemeinsame Arbeitsgrundlage für Polizei- und Katastrophenschutzgesetze in allen 16 Bundesländern.',
    parties: ['SPD', 'GRUENE', 'CDU', 'CSU'],
    sources: [
      { label: 'Freie und Hansestadt Hamburg', url: 'https://www.hamburg.de/' },
      { label: 'Bundesministerium des Innern', url: 'https://www.bmi.bund.de/' },
    ],
  },
  {
    id: 'akt-kabinett67-2026-12-02',
    date: '2. Dez 2026',
    isoDate: '2026-12-02',
    period: 'dec',
    scope: 'BUND',
    institution: 'Bundeskabinett (67. Sitzung)',
    category: 'Wirtschaft',
    status: 'Kabinettsbeschluss',
    title: 'Drittes Entlastungskabinett: Bürokratieabbau & einheitlichere Datenschutzaufsicht',
    summary:
      'Die Bundesregierung beschloss weitere Entlastungspakete für Unternehmen und Verwaltung (u. a. Streichung nicht begründeter staatlicher Berichtspflichten) sowie Eckpunkte für eine einheitlichere, koordinierte Datenschutzaufsicht zwischen Bund und Ländern.',
    impact:
      'Unternehmen sollen vom föderalen Flickenteppich bei Datenschutzprüfungen entlastet werden; das Gesetzgebungsverfahren folgt Anfang 2027.',
    parties: ['CDU', 'CSU', 'SPD'],
    sources: [
      { label: 'Bundesregierung (bundesregierung.de)', url: 'https://www.bundesregierung.de/' },
    ],
  },
  {
    id: 'akt-be-rrg-2026-12',
    date: 'Dez 2026',
    isoDate: '2026-12-01',
    period: 'dec',
    scope: 'DE-BE',
    institution: 'Abgeordnetenhaus von Berlin',
    category: 'Haushalt',
    status: 'In Beratung',
    title: 'Berlin: Rot-Grün-Rot verhandelt Koalitionsvertrag unter strengem Sparkurs',
    summary:
      'Nach dem Wahlsieg der Linken (25,7 %) im September 2026 führen Die Linke, Bündnis 90/Die Grünen und SPD im Dezember 2026 intensive Koalitionsverhandlungen über die Bildung eines neuen Senats – im Zentrum stehen drohende Haushaltsengpässe.',
    impact:
      'Bis zur Wahl eines neuen Regierenden Bürgermeisters bleibt der bisherige schwarz-rote Senat unter Kai Wegner geschäftsführend im Amt.',
    parties: ['LINKE', 'GRUENE', 'SPD'],
    sources: [
      { label: 'Landesportal Berlin', url: 'https://www.berlin.de/' },
      { label: 'taz.de', url: 'https://taz.de/' },
    ],
  },
  {
    id: 'akt-br1070-eudi-2026-11-20',
    date: '20. Nov 2026',
    isoDate: '2026-11-20',
    period: 'nov',
    scope: 'BUND',
    institution: 'Bundesrat (1070. Sitzung)',
    category: 'Verwaltung',
    status: 'Beschlossen',
    title: 'Bundesrat stimmt einstimmig für europäische digitale Brieftasche (EUDI-Wallet)',
    summary:
      'In der 1070. Plenarsitzung unter dem neuen Bundesratspräsidenten Hendrik Wüst (NRW) passierte das Digitale-Identitäten-Gesetz einstimmig die Länderkammer. Bürgerinnen und Bürger können damit künftig Ausweis, Führerschein und Nachweise digital auf dem Smartphone verwalten.',
    impact:
      'Verbindlicher Startschuss für die bundesweite Integration digitaler Behördennachweise in den kommenden zwei Jahren.',
    parties: ['CDU', 'CSU', 'SPD', 'GRUENE'],
    sources: [
      { label: 'BundesratKOMPAKT (1070. Sitzung)', url: 'https://www.bundesrat.de/' },
    ],
  },
  {
    id: 'akt-br1070-rente-notfall-2026-11-20',
    date: '20. Nov 2026',
    isoDate: '2026-11-20',
    period: 'nov',
    scope: 'BUND',
    institution: 'Bundesrat (1070. Sitzung)',
    category: 'Soziales',
    status: 'Beschlossen',
    title: 'Grünes Licht für Frühstartrente & Reform der Notfallversorgung',
    summary:
      'Der Bundesrat billigte die staatlich geförderte, kapitalgedeckte Frühstartrente für Kinder ab dem 6. Lebensjahr sowie eine Reform der medizinischen Notfallversorgung zur besseren Steuerung zwischen Rettungsdienst, Notaufnahmen und kassenärztlichem Notdienst.',
    impact:
      'Beim Startchancen-Gesetz zur Bildungsförderung rief die Länderkammer hingegen den Vermittlungsausschuss an.',
    parties: ['CDU', 'CSU', 'SPD'],
    sources: [
      { label: 'Bundesrat (bundesrat.de)', url: 'https://www.bundesrat.de/' },
      { label: 'Bayerische Staatsregierung', url: 'https://www.bayern.de/' },
    ],
  },
  {
    id: 'akt-bt-bnd-zoll-2026-11-13',
    date: '13. Nov 2026',
    isoDate: '2026-11-13',
    period: 'nov',
    scope: 'BUND',
    institution: 'Deutscher Bundestag',
    category: 'Sicherheit',
    status: 'Beschlossen',
    title: 'Reform des Nachrichtendienstrechts (BND/BfV), Zoll-Stärkung & EU-Mercosur',
    summary:
      'In einer intensiven Sitzungswoche verabschiedete der Bundestag rund 17 Gesetze – darunter die umfassende Modernisierung der Befugnisse von BND und Verfassungsschutz, eine schärfere Bekämpfung von Geldwäsche und Finanzkriminalität beim Zoll sowie die Zustimmung zum EU-Mercosur-Handelsabkommen.',
    impact:
      'Die Reform der Nachrichtendienste gilt als weitreichendste Neuordnung seit Jahrzehnten und wurde von der Opposition teils scharf wegen Grundrechtseingriffen kritisiert.',
    parties: ['CDU', 'CSU', 'SPD'],
    sources: [
      { label: 'Deutscher Bundestag (bundestag.de)', url: 'https://www.bundestag.de/' },
      { label: 'Bundesregierung (bundesregierung.de)', url: 'https://www.bundesregierung.de/' },
    ],
  },
  {
    id: 'akt-mv-koalition-2026-11',
    date: 'Nov 2026',
    isoDate: '2026-11-10',
    period: 'nov',
    scope: 'DE-MV',
    institution: 'Landtag Mecklenburg-Vorpommern',
    category: 'Parlament',
    status: 'Beschlossen',
    title: 'Mecklenburg-Vorpommern: Neues Bündnis aus SPD, Linke und Grünen vereidigt',
    summary:
      'Nach der Landtagswahl vom 20. September 2026 (bei der die AfD stärkste Kraft wurde und die CDU erstmals an der 5-%-Hürde scheiterte) bildete Ministerpräsidentin Manuela Schwesig im November 2026 eine neue Dreierkoalition aus SPD, Linke und Grünen.',
    impact:
      'Sichert eine parlamentarische Mehrheit im Schweriner Landtag sowie die 3 Bundesratsstimmen Mecklenburg-Vorpommerns.',
    parties: ['SPD', 'LINKE', 'GRUENE'],
    sources: [
      { label: 'Landtag Mecklenburg-Vorpommern', url: 'https://www.landtag-mv.de/' },
      { label: 'Landesregierung MV', url: 'https://www.regierung-mv.de/' },
    ],
  },
];
