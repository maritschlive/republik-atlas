// Öffentlich dokumentierte politische Entscheidungen, Gesetze & Beschlüsse (2025–Dezember 2026)
// Quellen: Deutscher Bundestag (bundestag.de), Bundesregierung (bundesregierung.de),
// Bundesrat (bundesrat.de), Landesregierungen, Landesparlamente, Verfassungsgerichte

export const DECISION_CATEGORIES = [
  'Wirtschaft',
  'Soziales',
  'Haushalt',
  'Sicherheit',
  'Klima & Energie',
  'Bildung',
  'Verwaltung',
  'Migration',
  'Verkehr',
  'Parlament',
];

export const DECISIONS = [
  // =========================================================================
  // BUNDESEBENE (Kabinett Merz / 21. Deutscher Bundestag / Bundesrat 2025–2026)
  // =========================================================================
  {
    id: 'bund-svikg-2025',
    scope: 'BUND',
    title: 'Sondervermögen „Infrastruktur und Klimaneutralität“ (500 Mrd. €)',
    date: 'Herbst 2025',
    category: 'Haushalt',
    status: 'Beschlossen',
    parties: ['CDU', 'CSU', 'SPD'],
    summary:
      'Der Bundestag beschloss ein bis zu 500 Milliarden Euro schweres Sondervermögen für Infrastruktur und Klimaneutralität bis 2045. Davon fließen 100 Mrd. € direkt als Investitionshilfen an die Bundesländer sowie jährlich 10 Mrd. € in den Klima- und Transformationsfonds.',
    source: 'Deutscher Bundestag (bundestag.de)',
    sourceUrl: 'https://www.bundestag.de/',
  },
  {
    id: 'bund-grundsicherung-2026',
    scope: 'BUND',
    title: 'Reform der Grundsicherung: „Grundsicherungsgeld“ löst Bürgergeld ab',
    date: 'Juli 2026',
    category: 'Soziales',
    status: 'In Kraft',
    parties: ['CDU', 'CSU', 'SPD'],
    summary:
      'Zum 1. Juli 2026 trat die Reform des Bürgergelds zum neuen „Grundsicherungsgeld“ in Kraft. Der Vermittlungsvorrang in Arbeit und Ausbildung wurde wiederhergestellt und die Mitwirkungspflichten verschärft; der Regelbedarf blieb bei 563 Euro stabil.',
    source: 'Bundesregierung & Bundestag',
    sourceUrl: 'https://www.bundesregierung.de/',
  },
  {
    id: 'bund-geas-2026',
    scope: 'BUND',
    title: 'Umsetzung des Gemeinsamen Europäischen Asylsystems (GEAS)',
    date: 'Sommer 2026',
    category: 'Migration',
    status: 'In Kraft',
    parties: ['CDU', 'CSU', 'SPD'],
    summary:
      'Mit den GEAS-Anpassungsgesetzen setzte der Bundestag die EU-Asylreform in nationales Recht um. Vorgesehen sind beschleunigte Grenz- und Prüfverfahren, schnellere Einstufungen sicherer Herkunftsstaaten per Rechtsverordnung sowie Anpassungen im Aufenthaltsrecht.',
    source: 'Deutscher Bundestag (bundestag.de)',
    sourceUrl: 'https://www.bundestag.de/',
  },
  {
    id: 'bund-dticket-2026',
    scope: 'BUND',
    title: 'Deutschlandticket bis 2030 gesichert – Preis bei 63 Euro',
    date: 'Jan 2026',
    category: 'Verkehr',
    status: 'In Kraft',
    parties: ['CDU', 'CSU', 'SPD'],
    summary:
      'Über die Änderung des Regionalisierungsgesetzes sicherte der Bundestag die Finanzierung des Deutschlandtickets bis 2030 mit jährlich 1,5 Mrd. € Bundesmitteln (ergänzt durch 1,5 Mrd. € der Länder). Zum Januar 2026 stieg der reguläre Monatspreis auf 63 Euro.',
    source: 'Deutscher Bundestag & Bundesregierung',
    sourceUrl: 'https://www.bundestag.de/',
  },
  {
    id: 'bund-vwvfg-2026',
    scope: 'BUND',
    title: 'Genehmigungsfiktion im Verwaltungsverfahrensgesetz',
    date: 'Dez 2026',
    category: 'Verwaltung',
    status: 'Beschlossen',
    parties: ['CDU', 'CSU', 'SPD'],
    summary:
      'Das Kabinett Merz brachte im Dezember 2026 die Fortentwicklung des Verwaltungsverfahrensgesetzes auf den Weg: Nach dem Prinzip „Schneller zum Bescheid“ sollen Anträge nach Fristablauf künftig im Zweifel als genehmigt gelten.',
    source: 'Bundesregierung (bundesregierung.de)',
    sourceUrl: 'https://www.bundesregierung.de/',
  },
  {
    id: 'bund-entlastungskabinett-2026',
    scope: 'BUND',
    title: 'Drittes Entlastungskabinett & Reform der Datenschutzaufsicht',
    date: 'Ende 2026',
    category: 'Wirtschaft',
    status: 'Beschlossen',
    parties: ['CDU', 'CSU', 'SPD'],
    summary:
      'Im Rahmen des dritten Entlastungskabinetts wurden umfangreiche Pakete zum Bürokratieabbau (Streichung nicht begründeter staatlicher Berichtspflichten) sowie Eckpunkte für eine einheitlichere Datenschutzaufsicht zwischen Bund und Ländern beschlossen.',
    source: 'Bundesregierung (bundesregierung.de)',
    sourceUrl: 'https://www.bundesregierung.de/',
  },
  {
    id: 'bund-energie-gas-2026',
    scope: 'BUND',
    title: 'Wasserstoffbeschleunigungsgesetz, Stromsteuer & Gasreserve',
    date: '2025 / 2026',
    category: 'Klima & Energie',
    status: 'Beschlossen',
    parties: ['CDU', 'CSU', 'SPD'],
    summary:
      'Zur Senkung der Industriestrompreise wurden niedrigere Stromsteuern für produzierendes Gewerbe und Landwirtschaft sowie Bundeszuschüsse zu den Netzentgelten fortgeführt. Ergänzt wird dies durch das Wasserstoffbeschleunigungsgesetz und Entwürfe für eine strategische Gasreserve.',
    source: 'Bundesregierung & Bundestag',
    sourceUrl: 'https://www.bundesregierung.de/',
  },
  {
    id: 'bund-rente-2026',
    scope: 'BUND',
    title: 'Aktivrente, Betriebsrenten-Stärkung & Gesamtpaket Rentenreform',
    date: 'Ende 2026',
    category: 'Soziales',
    status: 'In Beratung',
    parties: ['CDU', 'CSU', 'SPD'],
    summary:
      'Nach dem Start von Aktivrente und Zweitem Betriebsrentenstärkungsgesetz verständigte sich die Koalition Ende 2026 darauf, die große Rentenreform inklusive der für 2028 geplanten Kapitalrente als geschlossenes Gesamtpaket zu verabschieden.',
    source: 'Bundesregierung / Koalitionsbeschluss',
    sourceUrl: 'https://www.bundesregierung.de/',
  },
  {
    id: 'bund-verteidigung-2026',
    scope: 'BUND',
    title: 'Erhöhung der Verteidigungsausgaben & Modernisierung Bundespolizei',
    date: '2025 / 2026',
    category: 'Sicherheit',
    status: 'Beschlossen',
    parties: ['CDU', 'CSU', 'SPD'],
    summary:
      'Der Bundestag hob die Verteidigungsausgaben im Bundeshaushalt deutlich an, flankiert von finanzverfassungsrechtlichen Spielräumen für die äußere Sicherheit. Parallel wurde ein modernisiertes Bundespolizeigesetz zur Stärkung der inneren Sicherheit auf den Weg gebracht.',
    source: 'Deutscher Bundestag (bundestag.de)',
    sourceUrl: 'https://www.bundestag.de/',
  },
  {
    id: 'bund-ganztag-2026',
    scope: 'BUND',
    title: 'Start des Rechtsanspruchs auf Ganztagsbetreuung in der 1. Klasse',
    date: 'Aug 2026',
    category: 'Bildung',
    status: 'In Kraft',
    parties: ['SPD', 'CDU', 'CSU', 'GRUENE'],
    summary:
      'Zum Schuljahr 2026/2027 trat bundesweit der stufenweise gesetzliche Anspruch auf Ganztagsbetreuung für Erstklässler in Kraft. Bund, Länder und Kommunen investieren gemeinsam Milliarden in Schulräume und Personal.',
    source: 'Bundesregierung (bundesregierung.de)',
    sourceUrl: 'https://www.bundesregierung.de/',
  },
  {
    id: 'bund-organspende-2026',
    scope: 'BUND',
    title: 'Fraktionsübergreifende Debatte zur Widerspruchslösung bei Organspende',
    date: 'Dez 2026',
    category: 'Parlament',
    status: 'In Beratung',
    parties: ['CDU', 'SPD', 'GRUENE', 'LINKE'],
    summary:
      'Im Dezember 2026 berät der Deutsche Bundestag erneut ohne Fraktionszwang über die Einführung einer Widerspruchslösung bei der Organspende, um die Zahl der Spenderorgane dauerhaft zu erhöhen.',
    source: 'Deutscher Bundestag (bundestag.de)',
    sourceUrl: 'https://www.bundestag.de/',
  },

  // =========================================================================
  // BADEN-WÜRTTEMBERG (DE-BW)
  // =========================================================================
  {
    id: 'bw-koalition-2026',
    scope: 'DE-BW',
    title: 'Grün-schwarzer Koalitionsvertrag & Wahl von Cem Özdemir',
    date: 'Mai 2026',
    category: 'Parlament',
    status: 'Beschlossen',
    parties: ['GRUENE', 'CDU'],
    summary:
      'Nach dem knappen Wahlausgang im März 2026 (Grüne 30,2 %, CDU 29,7 %, je 56 Sitze) bildeten Grüne und CDU unter Cem Özdemir eine neue grün-schwarze Landesregierung mit Schwerpunkten auf Industrietransformation, Bildung und Bürokratieabbau.',
    source: 'Staatsministerium Baden-Württemberg',
    sourceUrl: 'https://www.baden-wuerttemberg.de/',
  },
  {
    id: 'bw-besoldung-2026',
    scope: 'DE-BW',
    title: 'Dienst- und Versorgungsanpassungsgesetz 2026–2028',
    date: '2026',
    category: 'Verwaltung',
    status: 'In Beratung',
    parties: ['GRUENE', 'CDU'],
    summary:
      'Die Landesregierung brachte die Übertragung des TV-L-Tarifergebnisses auf Beamtinnen und Beamte ein (erste Stufe +2,82 % ab 2026, weitere Schritte 2027/2028) samt flankierender OZG-Verwaltungsdigitalisierung.',
    source: 'Landtag von Baden-Württemberg',
    sourceUrl: 'https://www.landtag-bw.de/',
  },

  // =========================================================================
  // BAYERN (DE-BY)
  // =========================================================================
  {
    id: 'by-modg4-2026',
    scope: 'DE-BY',
    title: 'Viertes Modernisierungsgesetz Bayern (Entbürokratisierung)',
    date: 'März 2026',
    category: 'Verwaltung',
    status: 'Beschlossen',
    parties: ['CSU', 'FW'],
    summary:
      'Mit dem Vierten Modernisierungsgesetz straffte der Bayerische Landtag Zuständigkeiten in der Gesundheits-, Infektionsschutz- und Schulverwaltung und baute Genehmigungs- und Dokumentationspflichten ab.',
    source: 'Bayerisches Gesetz- und Verordnungsblatt',
    sourceUrl: 'https://www.verkuendung-bayern.de/',
  },
  {
    id: 'by-besoldung-2026',
    scope: 'DE-BY',
    title: 'Bayerisches Besoldungs- und Versorgungsanpassungsgesetz 2026–2028',
    date: 'Herbst 2026',
    category: 'Haushalt',
    status: 'In Kraft',
    parties: ['CSU', 'FW'],
    summary:
      'Verkündung der gestaffelten linearen Anpassung der Beamten- und Anwärterbezüge in Bayern (erste Stufe ab Oktober 2026) zur langfristigen Sicherung der amtsangemessenen Alimentation.',
    source: 'Bayerisches Staatsministerium der Finanzen',
    sourceUrl: 'https://www.bayern.de/',
  },

  // =========================================================================
  // BERLIN (DE-BE)
  // =========================================================================
  {
    id: 'be-gastg-2026',
    scope: 'DE-BE',
    title: 'Neues Berliner Gaststättengesetz (BlnGastG)',
    date: 'Sommer 2026',
    category: 'Wirtschaft',
    status: 'Beschlossen',
    parties: ['CDU', 'SPD'],
    summary:
      'Das Abgeordnetenhaus beschloss eine grundlegende Reform des Berliner Gaststättenrechts mit deutlich einfacheren Anzeigeverfahren statt langwieriger Konzessionsprüfungen (Wirksamkeit ab Anfang 2027).',
    source: 'Abgeordnetenhaus von Berlin / IHK Berlin',
    sourceUrl: 'https://www.berlin.de/',
  },
  {
    id: 'be-koalition-2026',
    scope: 'DE-BE',
    title: 'Koalitionsverhandlungen Rot-Grün-Rot & Haushaltskonsolidierung',
    date: 'Dez 2026',
    category: 'Haushalt',
    status: 'In Beratung',
    parties: ['LINKE', 'GRUENE', 'SPD'],
    summary:
      'Nach dem Wahlsieg der Linken (25,7 %) im September 2026 verhandeln Linke, Grüne und SPD im Dezember 2026 über einen neuen rot-grün-roten Senat unter dem Druck eines strengen Sparkurses im Berliner Landeshaushalt.',
    source: 'Landeswahlleiter Berlin / taz',
    sourceUrl: 'https://www.berlin.de/',
  },

  // =========================================================================
  // BRANDENBURG (DE-BB)
  // =========================================================================
  {
    id: 'bb-schulgesetz-2026',
    scope: 'DE-BB',
    title: 'Schulgesetz-Reform & Lehrkräfte-Entlastungspaket',
    date: 'Feb 2026',
    category: 'Bildung',
    status: 'In Kraft',
    parties: ['SPD', 'CDU'],
    summary:
      'Brandenburg erweiterte die direkten Handlungsspielräume von Schulleitungen bei Erziehungs- und Ordnungsmaßnahmen und passte ab Februar 2026 die Unterrichtsverpflichtung flankiert von Entlastungspaketen an.',
    source: 'Landesregierung Brandenburg (brandenburg.de)',
    sourceUrl: 'https://www.brandenburg.de/',
  },
  {
    id: 'bb-staatsmod-2026',
    scope: 'DE-BB',
    title: 'Gesetz zum Bürokratieabbau und zur Staatsmodernisierung',
    date: 'Ende 2026',
    category: 'Verwaltung',
    status: 'Beschlossen',
    parties: ['SPD', 'CDU'],
    summary:
      'Das rot-schwarze Minderheitskabinett Woidke V brachte ein umfassendes Gesetz zur Beschleunigung von Planungs- und Verwaltungsverfahren sowie zur Digitalisierung der Landesbehörden durch den Landtag.',
    source: 'Landesregierung Brandenburg (brandenburg.de)',
    sourceUrl: 'https://www.brandenburg.de/',
  },

  // =========================================================================
  // BREMEN (DE-HB)
  // =========================================================================
  {
    id: 'hb-verfassungsschutz-2026',
    scope: 'DE-HB',
    title: 'Reformiertes Bremisches Verfassungsschutzgesetz',
    date: 'Mitte 2026',
    category: 'Sicherheit',
    status: 'Beschlossen',
    parties: ['SPD', 'GRUENE', 'LINKE'],
    summary:
      'Der rot-grün-rote Senat verabschiedete ein grundlegend reformiertes Verfassungsschutzgesetz mit strengerer richterlicher Vorabkontrolle bei grundrechtssensiblen nachrichtendienstlichen Mitteln.',
    source: 'Bremische Bürgerschaft (bremen.de)',
    sourceUrl: 'https://www.bremen.de/',
  },
  {
    id: 'hb-vergabe-klima-2026',
    scope: 'DE-HB',
    title: 'Reform Unterschwellenvergaberecht & Klimaanpassungsgesetz',
    date: 'Herbst 2026',
    category: 'Wirtschaft',
    status: 'In Kraft',
    parties: ['SPD', 'GRUENE', 'LINKE'],
    summary:
      'Bremen hob die Wertgrenzen für Direktaufträge im Bau- und Dienstleistungsbereich (bis 500.000 € im Bau) spürbar an und verankerte parallel das Bremische Klimaanpassungs- sowie ein Gewalthilfegesetz.',
    source: 'Gesetzblatt der Freien Hansestadt Bremen',
    sourceUrl: 'https://www.bremen.de/',
  },

  // =========================================================================
  // HAMBURG (DE-HH)
  // =========================================================================
  {
    id: 'hh-bauordnung-2026',
    scope: 'DE-HH',
    title: 'Modernisierte Hamburger Bauordnung für schnelleren Wohnungsbau',
    date: '2025 / 2026',
    category: 'Wirtschaft',
    status: 'In Kraft',
    parties: ['SPD', 'GRUENE'],
    summary:
      'Der rot-grüne Senat reformierte die Hamburgische Bauordnung, um Genehmigungsprozesse zu verkürzen, serielles Bauen zu erleichtern und den Wohnungsbau in der Hansestadt anzukurbeln.',
    source: 'Senat der Freien und Hansestadt Hamburg',
    sourceUrl: 'https://www.hamburg.de/',
  },
  {
    id: 'hh-imk-haushalt-2026',
    scope: 'DE-HH',
    title: 'Innenministerkonferenz-Beschlüsse & Haushaltssparkurs',
    date: 'Dez 2026',
    category: 'Sicherheit',
    status: 'Beschlossen',
    parties: ['SPD', 'GRUENE'],
    summary:
      'Als Gastgeberin der Innenministerkonferenz im Dezember 2026 initiierte Hamburg bundesweite Beschlüsse zu Bevölkerungsschutz und Cybersicherheit; landespolitisch prägten harte Sparbeschlüsse bei Hochschulen und Verwaltung die Debatte.',
    source: 'Freie und Hansestadt Hamburg (hamburg.de)',
    sourceUrl: 'https://www.hamburg.de/',
  },

  // =========================================================================
  // HESSEN (DE-HE)
  // =========================================================================
  {
    id: 'he-justiz-2026',
    scope: 'DE-HE',
    title: 'Justizdigitalisierung & höhere Streitwertgrenze an Amtsgerichten',
    date: 'Jan 2026',
    category: 'Verwaltung',
    status: 'In Kraft',
    parties: ['CDU', 'SPD'],
    summary:
      'Hessen treibt die flächendeckende Digitalisierung der Gerichte und Online-Zivilverfahren voran; seit Januar 2026 greift zudem die erhöhte Streitwertgrenze von 10.000 Euro an den Amtsgerichten zur Entlastung der Landgerichte.',
    source: 'Hessisches Ministerium der Justiz',
    sourceUrl: 'https://www.hessen.de/',
  },
  {
    id: 'he-haushalt-2026',
    scope: 'DE-HE',
    title: 'Haushaltskonsolidierung & Besoldungsanpassung Hessen',
    date: '2026',
    category: 'Haushalt',
    status: 'Beschlossen',
    parties: ['CDU', 'SPD'],
    summary:
      'Die schwarz-rote Landesregierung setzt 2026 einen strikten Konsolidierungskurs im Landeshaushalt um und verbindet diesen mit der Anpassung der Beamtenbesoldung an die verfassungsrechtlichen Vorgaben.',
    source: 'Hessische Landesregierung (hessen.de)',
    sourceUrl: 'https://www.hessen.de/',
  },

  // =========================================================================
  // MECKLENBURG-VORPOMMERN (DE-MV)
  // =========================================================================
  {
    id: 'mv-haushalt-2026',
    scope: 'DE-MV',
    title: 'Doppelhaushalt 2026/2027 & Justizstärkung',
    date: 'Dez 2025',
    category: 'Haushalt',
    status: 'Beschlossen',
    parties: ['SPD', 'LINKE'],
    summary:
      'Trotz über 1 Mrd. € Mindereinnahmen durch Zensus und Konjunktur verabschiedete der Landtag den Doppelhaushalt 2026/2027 mit gezielter Aufstockung von Stellen bei Proberichtern, Justizwachtmeistern und Sicherheit.',
    source: 'Landesregierung MV (regierung-mv.de)',
    sourceUrl: 'https://www.regierung-mv.de/',
  },
  {
    id: 'mv-sozialreform-2026',
    scope: 'DE-MV',
    title: 'Task Force Sozialreform, FAG-Anpassung & neues Rot-Rot-Grün-Bündnis',
    date: 'Nov 2026',
    category: 'Soziales',
    status: 'Beschlossen',
    parties: ['SPD', 'LINKE', 'GRUENE'],
    summary:
      'Zur Entlastung der Kommunen bei Sozial- und Kita-Kosten reformierte MV das Finanzausgleichsgesetz (FAG). Im November 2026 einigten sich SPD, Linke und Grüne nach der Landtagswahl auf ein neues Regierungsbündnis unter Manuela Schwesig.',
    source: 'Landtag Mecklenburg-Vorpommern',
    sourceUrl: 'https://www.landtag-mv.de/',
  },

  // =========================================================================
  // NIEDERSACHSEN (DE-NI)
  // =========================================================================
  {
    id: 'ni-ganztag-2026',
    scope: 'DE-NI',
    title: 'Umsetzung Rechtsanspruch Ganztagsbetreuung & Schulausbau',
    date: 'Aug 2026',
    category: 'Bildung',
    status: 'In Kraft',
    parties: ['SPD', 'GRUENE'],
    summary:
      'Zum Start des bundesweiten Ganztagsanspruchs für Erstklässler im August 2026 stellte Niedersachsen umfassende Förderprogramme für Grundschul-Infrastruktur und zusätzliches pädagogisches Personal bereit.',
    source: 'Niedersächsisches Kultusministerium',
    sourceUrl: 'https://www.niedersachsen.de/',
  },
  {
    id: 'ni-alimentation-2026',
    scope: 'DE-NI',
    title: 'Neuregelung der amtsangemessenen Alimentation 2025–2028',
    date: '2026',
    category: 'Verwaltung',
    status: 'In Beratung',
    parties: ['SPD', 'GRUENE'],
    summary:
      'Die rot-grüne Landesregierung unter Olaf Lies brachte ein mehrstufiges Besoldungsgesetz auf den Weg, um die verfassungskonforme Bezahlung von Landesbeamten und Lehrkräften langfristig abzusichern.',
    source: 'Niedersächsische Landesregierung',
    sourceUrl: 'https://www.niedersachsen.de/',
  },

  // =========================================================================
  // NORDRHEIN-WESTFALEN (DE-NW)
  // =========================================================================
  {
    id: 'nw-klima-2026',
    scope: 'DE-NW',
    title: 'Verschärfung des NRW-Klimaanpassungsgesetzes („grün-blaue Infrastruktur“)',
    date: 'Okt 2026',
    category: 'Klima & Energie',
    status: 'Beschlossen',
    parties: ['CDU', 'GRUENE'],
    summary:
      'Nordrhein-Westfalen verschärfte sein Klimaanpassungsgesetz: Kommunen erhalten klarere Vorgaben und Unterstützung für Hitzeschutz, Starkregenvorsorge und den Ausbau grün-blauer Infrastruktur.',
    source: 'Landesregierung NRW (land.nrw)',
    sourceUrl: 'https://www.land.nrw/',
  },
  {
    id: 'nw-verfgh-bthg-2026',
    scope: 'DE-NW',
    title: 'Verfassungsgerichtshof-Urteil zum Ausführungsgesetz Bundesteilhabegesetz',
    date: 'Dez 2026',
    category: 'Soziales',
    status: 'Urteil / Auftrag',
    parties: ['CDU', 'GRUENE'],
    summary:
      'Der Verfassungsgerichtshof NRW entschied im Dezember 2026, dass Teile des AG-BTHG mangels Kostenfolgenabschätzung das kommunale Selbstverwaltungsrecht verletzen. Das Land muss nachbessern; Leistungen für Betroffene laufen weiter.',
    source: 'Verfassungsgerichtshof NRW (land.nrw)',
    sourceUrl: 'https://www.land.nrw/',
  },

  // =========================================================================
  // RHEINLAND-PFALZ (DE-RP)
  // =========================================================================
  {
    id: 'rp-groko-2026',
    scope: 'DE-RP',
    title: 'Erste Große Koalition in Rheinland-Pfalz & Regierungsprogramm',
    date: 'Mai 2026',
    category: 'Parlament',
    status: 'Beschlossen',
    parties: ['CDU', 'SPD'],
    summary:
      'Nach dem CDU-Wahlsieg im März 2026 vereinbarten CDU und SPD unter Gordon Schnieder erstmals eine schwarz-rote Landesregierung mit Fokus auf kommunale Entlastung, Infrastruktur-Investitionen und Tariftreue.',
    source: 'Staatskanzlei Rheinland-Pfalz (rlp.de)',
    sourceUrl: 'https://www.rlp.de/',
  },
  {
    id: 'rp-vergabe-2026',
    scope: 'DE-RP',
    title: 'Stärkung der Kommunalfinanzen & Vereinfachung der Vergaberegeln',
    date: '2026',
    category: 'Wirtschaft',
    status: 'Beschlossen',
    parties: ['CDU', 'SPD'],
    summary:
      'Zur Beschleunigung kommunaler Bau- und Sanierungsprojekte passte Rheinland-Pfalz die Vergabe-Wertgrenzen im Unterschwellenbereich an und verankerte die zeitgleiche Tarifübertragung für Landesbeamte.',
    source: 'Landesregierung Rheinland-Pfalz',
    sourceUrl: 'https://www.rlp.de/',
  },

  // =========================================================================
  // SAARLAND (DE-SL)
  // =========================================================================
  {
    id: 'sl-sicherheit-2026',
    scope: 'DE-SL',
    title: 'Sicherheits-Doppelpack: Polizeirecht (PRÄNG II) & Bevölkerungsschutzgesetz',
    date: '2026',
    category: 'Sicherheit',
    status: 'Beschlossen',
    parties: ['SPD'],
    summary:
      'Das Saarland baute seine Sicherheitsarchitektur mit dem Zweiten Polizeirechtsänderungsgesetz und dem neuen Saarländischen Bevölkerungsschutzgesetz (SBSG) aus, um Polizei, Katastrophenschutz und KRITIS-Schutz enger zu verzahnen.',
    source: 'Saarländischer Landtag (saarland.de)',
    sourceUrl: 'https://www.saarland.de/',
  },
  {
    id: 'sl-integration-2026',
    scope: 'DE-SL',
    title: 'Erstes Saarländisches Integrations- und Teilhabegesetz',
    date: 'Mitte 2026',
    category: 'Soziales',
    status: 'Beschlossen',
    parties: ['SPD'],
    summary:
      'Erstmals verankerte das Saarland verbindliche gesetzliche Ansprüche und Strukturen für die gesellschaftliche, wirtschaftliche und politische Teilhabe von Menschen mit Migrationsgeschichte.',
    source: 'Landesregierung Saarland (saarland.de)',
    sourceUrl: 'https://www.saarland.de/',
  },
  {
    id: 'sl-beihilfe-2026',
    scope: 'DE-SL',
    title: 'Einführung pauschale Beihilfe & Alimentationsreform',
    date: 'Ende 2026',
    category: 'Verwaltung',
    status: 'Beschlossen',
    parties: ['SPD'],
    summary:
      'Der Landtag beschloss die Einführung einer pauschalen Beihilfe, die Senkung der Kostendämpfungspauschale und höhere Beamtenbezüge, womit das Saarland im Ländervergleich deutlich aufholte.',
    source: 'Landtag des Saarlandes / DGB',
    sourceUrl: 'https://www.saarland.de/',
  },

  // =========================================================================
  // SACHSEN (DE-SN)
  // =========================================================================
  {
    id: 'sn-haushalt-2025',
    scope: 'DE-SN',
    title: 'Doppelhaushalt 2025/2026 (50 Mrd. €) & 10,6 Mrd. € Bildungsschwerpunkt',
    date: 'Juni 2025',
    category: 'Haushalt',
    status: 'Beschlossen',
    parties: ['CDU', 'SPD', 'GRUENE', 'LINKE'],
    summary:
      'Per parteiübergreifendem Kompromiss beschloss der Sächsische Landtag einen 50-Milliarden-Doppelhaushalt mit 10,6 Mrd. € für Bildung, Verlängerung von Schulassistenten-Verträgen und struktureller Personal-Konsolidierung.',
    source: 'Freistaat Sachsen (sachsen.de)',
    sourceUrl: 'https://www.sachsen.de/',
  },
  {
    id: 'sn-sachsenfonds-2026',
    scope: 'DE-SN',
    title: 'Sachsenfonds für Infrastruktur & Entwurf Doppelhaushalt 2027/2028',
    date: 'Herbst 2026',
    category: 'Wirtschaft',
    status: 'In Beratung',
    parties: ['CDU', 'SPD'],
    summary:
      'Sachsen schuf die rechtliche Grundlage für den „Sachsenfonds“ zur gezielten Bündelung von Bundes-Infrastrukturmitteln und brachte im Spätsommer 2026 den Sparkurs-Entwurf für den Doppelhaushalt 2027/2028 ein.',
    source: 'Sächsisches Staatsministerium der Finanzen',
    sourceUrl: 'https://www.sachsen.de/',
  },

  // =========================================================================
  // SACHSEN-ANHALT (DE-ST)
  // =========================================================================
  {
    id: 'st-parlamentsreform-2026',
    scope: 'DE-ST',
    title: 'Parlamentsreform & Novelle Landesverfassungsgerichtsgesetz',
    date: 'Frühjahr 2026',
    category: 'Parlament',
    status: 'Beschlossen',
    parties: ['CDU', 'SPD', 'FDP'],
    summary:
      'Noch vor der Landtagswahl beschloss der Landtag von Sachsen-Anhalt im Frühjahr 2026 eine Reform der Geschäftsordnung und des Landesverfassungsgerichtsgesetzes zur Stärkung der Funktionsfähigkeit des Parlaments.',
    source: 'Landtag von Sachsen-Anhalt',
    sourceUrl: 'https://www.landtag.sachsen-anhalt.de/',
  },
  {
    id: 'st-regierungsbildung-2026',
    scope: 'DE-ST',
    title: 'Wahl von Ulrich Siegmund (AfD) zum Ministerpräsidenten',
    date: 'Dez 2026',
    category: 'Parlament',
    status: 'Beschlossen',
    parties: ['AFD'],
    summary:
      'Nach dem Wahlergebnis vom 6. September 2026 (AfD 43,8 %, 39 Sitze) wählte der Landtag am 8. Dezember 2026 im zweiten Wahlgang erstmals einen AfD-Politiker an die Spitze einer Landesregierung (Minderheitsregierung).',
    source: 'Landtag von Sachsen-Anhalt / Bundeswahlleiterin',
    sourceUrl: 'https://www.sachsen-anhalt.de/',
  },

  // =========================================================================
  // SCHLESWIG-HOLSTEIN (DE-SH)
  // =========================================================================
  {
    id: 'sh-polizeirecht-2026',
    scope: 'DE-SH',
    title: 'Novelle des Polizeirechts & Maßnahmen zur öffentlichen Sicherheit',
    date: '2025 / 2026',
    category: 'Sicherheit',
    status: 'In Beratung',
    parties: ['CDU', 'GRUENE'],
    summary:
      'Die schwarz-grüne Landesregierung brachte ein Paket zur Fortentwicklung polizeirechtlicher Befugnisse (u. a. für Verbotszonen und datengestützte Analyseinstrumente) ein, das intensiv von Datenschützern diskutiert wird.',
    source: 'Landesregierung Schleswig-Holstein',
    sourceUrl: 'https://www.schleswig-holstein.de/',
  },
  {
    id: 'sh-krankenhaus-2026',
    scope: 'DE-SH',
    title: 'Novelle Landeskrankenhausgesetz & Besoldungs-Nachzahlungen',
    date: 'Ende 2026',
    category: 'Soziales',
    status: 'Beschlossen',
    parties: ['CDU', 'GRUENE'],
    summary:
      'Kliniken in Schleswig-Holstein werden per neuem Krankenhausgesetz zu verbindlicher pharmazeutischer Beratung für höhere Arzneimittelsicherheit verpflichtet; zugleich setzte das Land die Besoldungsanpassung samt Nachzahlungen um.',
    source: 'Landesregierung Schleswig-Holstein',
    sourceUrl: 'https://www.schleswig-holstein.de/',
  },

  // =========================================================================
  // THÜRINGEN (DE-TH)
  // =========================================================================
  {
    id: 'th-gemeinde-2026',
    scope: 'DE-TH',
    title: 'Zweites Thüringer Gemeindeneugliederungsgesetz (13 Mio. € Förderung)',
    date: '2026',
    category: 'Verwaltung',
    status: 'Beschlossen',
    parties: ['CDU', 'SPD'],
    summary:
      'Der Thüringer Landtag beschloss das zweite Gesetz zur freiwilligen Neugliederung kreisangehöriger Gemeinden und stellt über 13 Millionen Euro Fördermittel für leistungsfähigere kommunale Strukturen bereit.',
    source: 'Thüringer Landtag (thueringer-landtag.de)',
    sourceUrl: 'https://www.thueringer-landtag.de/',
  },
  {
    id: 'th-umbildung-2026',
    scope: 'DE-TH',
    title: 'Fortführung als Minderheitsregierung nach BSW-Bruch',
    date: 'Herbst 2026',
    category: 'Parlament',
    status: 'Beschlossen',
    parties: ['CDU', 'SPD', 'SONST'],
    summary:
      'Nach dem Austritt der bisherigen Thüringer BSW-Spitze und der Gründung von „Thüringen gerecht“ setzt Ministerpräsident Mario Voigt (CDU) die Regierungsarbeit mit SPD und „Thüringen gerecht“ als Minderheitsregierung fort.',
    source: 'Thüringer Staatskanzlei / Landtag',
    sourceUrl: 'https://www.thueringen.de/',
  },
];
