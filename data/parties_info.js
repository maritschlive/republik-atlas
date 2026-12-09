// Sachlich-neutrale Partei-Dossiers für Deutschland (Stand: Dezember 2026)
// Quellen: Bundeszentrale für politische Bildung (bpb.de), Deutscher Bundestag (bundestag.de),
// Bundeswahlleiterin (bundeswahlleiterin.de), Parteienforschung Oskar Niedermayer / dpa

export const PARTY_DOSSIERS = {
  CDU: {
    id: 'CDU',
    leaderPhotos: [{"name":"Friedrich Merz","photo":"assets/portraits/friedrich-merz.jpg"}],
    founded: '1945',
    orientation: 'Christdemokratisch · Bürgerlich-konservativ · Pro-europäisch',
    leadership: 'Friedrich Merz (Vorsitzender, wiedergewählt Feb 2026 mit 91,2 %)',
    members: 'ca. 356.800',
    memberTrend: '−2,0 % ggü. Vorjahr · Platz 1 nach Mitgliedern',
    bundestag2025: {
      percent: '22,6 % (Union gesamt: 28,6 %)',
      seats: '164 Sitze (Union: 208 / 630)',
      role: 'Regierungspartei (stellt den Bundeskanzler)',
    },
    profile:
      'Die Christlich Demokratische Union ist die größte deutsche Volkspartei und stellt seit Mai 2025 mit Friedrich Merz den Bundeskanzler. Sie verbindet soziale Marktwirtschaft, wertkonservative Gesellschaftspolitik und klare West- und Europabindung. In Bayern tritt sie nicht an, sondern bildet im Bundestag eine Fraktionsgemeinschaft mit der CSU.',
    positions: [
      {
        topic: 'Wirtschaft & Finanzen',
        text: 'Stärkung der Wettbewerbsfähigkeit durch Bürokratieabbau („Entlastungskabinette“), Senkung von Unternehmens- und Stromsteuern, Genehmigungsbeschleunigung und Festhalten an soliden Haushaltsregeln.',
      },
      {
        topic: 'Soziales & Rente',
        text: 'Leistungsprinzip in der Grundsicherung (Ablösung des Bürgergelds durch Grundsicherungsgeld mit Vermittlungsvorrang), Ausbau von Aktivrente, Betriebsrenten und Kapitaldeckung.',
      },
      {
        topic: 'Energie & Klima',
        text: 'Technologieoffene Klimapolitik über CO₂-Bepreisung und Innovation statt ordnungsrechtlicher Verbote; Ausbau von Netzen, Wasserstoffinfrastruktur und Versorgungssicherheit.',
      },
      {
        topic: 'Migration & Sicherheit',
        text: 'Konsequente Begrenzung irregulärer Migration, schnelle Umsetzung von GEAS-Grenzverfahren, Ausweitung sicherer Herkunftsstaaten und Stärkung von Polizei und Bundeswehr.',
      },
      {
        topic: 'Europa & Außenpolitik',
        text: 'Starke Rolle Deutschlands in EU und NATO, höhere Verteidigungsfähigkeit und Unterstützung demokratischer Partner in Europa.',
      },
    ],
    recentInitiatives: [
      'Drittes Entlastungskabinett & Genehmigungsfiktion im Verwaltungsverfahrensgesetz (Dez 2026)',
      'Sondervermögen Infrastruktur & Klimaneutralität (500 Mrd. €) gemeinsam mit CSU & SPD',
      'Regierungswechsel in Rheinland-Pfalz (Mai 2026): erste schwarz-rote Landesregierung in Mainz',
    ],
    sources: ['bpb.de', 'bundestag.de', 'bundeswahlleiterin.de', 'Niedermayer / dpa (2026)'],
  },

  CSU: {
    id: 'CSU',
    leaderPhotos: [{"name":"Markus Söder","photo":"assets/portraits/markus-soeder.jpg"}],
    founded: '1945',
    orientation: 'Christlich-sozial · Konservativ · Bayerisch-regional',
    leadership: 'Markus Söder (Parteivorsitzender & Ministerpräsident Bayerns)',
    members: 'ca. 132.000',
    memberTrend: '+1,5 % ggü. Vorjahr · einzige klassische Volkspartei im Plus',
    bundestag2025: {
      percent: '6,0 % bundesweit (Union gesamt: 28,6 %)',
      seats: '44 Sitze (in Fraktion mit CDU: 208)',
      role: 'Regierungspartei im Bund & Bayern',
    },
    profile:
      'Die Christlich-Soziale Union tritt ausschließlich in Bayern an, spielt aber über die gemeinsame Unionsfraktion im Bundestag und als bayerische Regierungspartei eine bundespolitische Schlüsselrolle. Sie verbindet wirtschafts- und technologiefreundliche Standortpolitik mit bayerischer Traditionspflege.',
    positions: [
      {
        topic: 'Wirtschaft & Finanzen',
        text: 'Entlastung von Mittelstand, Handwerk und Landwirtschaft, Senkung von Energie- und Bürokratiekosten sowie gezielte Förderung von Hochtechnologie (KI, Luft- und Raumfahrt).',
      },
      {
        topic: 'Soziales & Rente',
        text: 'Stärkung von Familienleistungen (z. B. Mütterrente), klare Anreize für Mehrarbeit und strikte Mitwirkungspflichten im Grundsicherungsgeld.',
      },
      {
        topic: 'Energie & Klima',
        text: 'Fokus auf bezahlbare Grundlast, Wasserkraft, Wasserstoff, Forschung an neuen Energietechnologien und Kritik an einseitigen Verboten im Verkehrssektor.',
      },
      {
        topic: 'Migration & Sicherheit',
        text: 'Sehr restriktive Migrations- und Grenzpolitik, schnelle Rückführungen und starker Ausbau von Polizei, Katastrophenschutz und Bundeswehr.',
      },
      {
        topic: 'Europa & Außenpolitik',
        text: 'Starkes Europa der Regionen mit Subsidiaritätsprinzip, transatlantischer Sicherheitsbindung und Schutz der EU-Außengrenzen.',
      },
    ],
    recentInitiatives: [
      'Viertes Modernisierungsgesetz Bayern zum Bürokratieabbau (März 2026)',
      'Mitgestaltung der Stromsteuer-Entlastung und GEAS-Umsetzung im Kabinett Merz',
      'Stabile Fortführung der Bayern-Koalition mit den Freien Wählern',
    ],
    sources: ['bpb.de', 'bundestag.de', 'bundeswahlleiterin.de', 'verkuendung-bayern.de'],
  },

  SPD: {
    id: 'SPD',
    leaderPhotos: [{"name":"Lars Klingbeil","photo":"assets/portraits/lars-klingbeil.jpg"}],
    founded: '1863 (älteste Partei Deutschlands)',
    orientation: 'Sozialdemokratisch · Mitte-links · Arbeitnehmerorientiert',
    leadership: 'Lars Klingbeil (amtierend; Parteitags-Neuwahl Jan 2027 nach Rücktritt von Bärbel Bas)',
    members: 'ca. 348.500',
    memberTrend: '−2,4 % ggü. Vorjahr · Platz 2 nach Mitgliedern',
    bundestag2025: {
      percent: '16,4 %',
      seats: '120 / 630 Sitze',
      role: 'Regierungspartei (Koalitionspartner der Union im Bund)',
    },
    profile:
      'Die Sozialdemokratische Partei Deutschlands ist die traditionsreichste Partei der Bundesrepublik. Im Bund regiert sie seit Mai 2025 als Juniorpartner im Kabinett Merz (mit Vizekanzler und Finanzminister Lars Klingbeil). In den Ländern ist sie mit 11 Regierungsbeteiligungen weiterhin die am häufigsten mitregierende Partei.',
    positions: [
      {
        topic: 'Wirtschaft & Finanzen',
        text: 'Aktive Industriepolitik, große öffentliche Investitionen in Infrastruktur und Transformation (Sondervermögen), Stärkung von Tarifbindung und Mitbestimmung.',
      },
      {
        topic: 'Soziales & Rente',
        text: 'Sicherung eines stabilen gesetzlichen Rentenniveaus, starke Arbeitnehmerrechte, bezahlbarer Wohnraum und Ausbau der Ganztagsbetreuung für Kinder.',
      },
      {
        topic: 'Energie & Klima',
        text: 'Sozial abgefedertes Vorantreiben von Wind-, Solar- und Wasserstoffausbau sowie bezahlbare Strompreise für Industrie und Haushalte.',
      },
      {
        topic: 'Migration & Sicherheit',
        text: 'Verbindung von geordneter Steuerung und europäischer Asylreform (GEAS) mit gezielter Fachkräfteeinwanderung und Stärkung des Katastrophen- und Zivilschutzes.',
      },
      {
        topic: 'Europa & Außenpolitik',
        text: 'Tiefe europäische Integration, verlässliche NATO-Partnerschaft und internationale Diplomatie.',
      },
    ],
    recentInitiatives: [
      'Durchsetzung des 500-Mrd.-€-Sondervermögens für Infrastruktur und Klimaneutralität',
      'Sicherung der Bundesfinanzierung des Deutschlandtickets bis 2030',
      'Neuaufstellung der Parteispitze für den Bremer Parteitag im Januar 2027 (u. a. Kandidatur Manuela Schwesig)',
    ],
    sources: ['bpb.de', 'bundestag.de', 'bundeswahlleiterin.de', 'Niedermayer / dpa (2026)'],
  },

  GRUENE: {
    id: 'GRUENE',
    leaderPhotos: [{"name":"Franziska Brantner","photo":"assets/portraits/franziska-brantner.jpg"},{"name":"Felix Banaszak","photo":"assets/portraits/felix-banaszak.jpg"}],
    founded: '1980 (1993 Zusammenschluss mit Bündnis 90)',
    orientation: 'Ökologisch · Gesellschaftsliberal · Pro-europäisch',
    leadership: 'Franziska Brantner & Felix Banaszak (Bundesvorsitzende)',
    members: 'ca. 183.800',
    memberTrend: '+18,3 % ggü. Vorjahr · starkes Wachstum',
    bundestag2025: {
      percent: '11,6 %',
      seats: '85 / 630 Sitze',
      role: 'Opposition im Bundestag · in 7 Landesregierungen beteiligt',
    },
    profile:
      'Bündnis 90/Die Grünen verbinden konsequenten Klimaschutz mit Bürgerrechten, Gleichstellung und sozial-ökologischer Marktwirtschaft. Im Bundestag bilden sie seit 2025 eine zentrale Oppositionsfraktion, während sie in Baden-Württemberg seit Mai 2026 mit Cem Özdemir weiterhin den einzigen grünen Ministerpräsidenten stellen.',
    positions: [
      {
        topic: 'Wirtschaft & Finanzen',
        text: 'Klimaneutrale Modernisierung der Industrie, gezielte Investitionen in grüne Technologien, Schiene und Stromnetze sowie Reform der Schuldenbremse für Zukunftsinvestitionen.',
      },
      {
        topic: 'Soziales & Rente',
        text: 'Bekämpfung von Kinderarmut, sozialer Klimageld-Ausgleich, bezahlbare Mieten und Vereinbarkeit von Familie und Beruf.',
      },
      {
        topic: 'Energie & Klima',
        text: 'Beschleunigter Ausbau erneuerbarer Energien, Wärmewende, Naturschutz, Klimaanpassung in Städten und rascher Ausstieg aus fossilen Energien.',
      },
      {
        topic: 'Migration & Sicherheit',
        text: 'Wahrung individueller Asyl- und Menschenrechte, Erleichterung von Arbeitsmarktintegration und Schutz von Bürgerrechten gegen übermäßige Überwachung.',
      },
      {
        topic: 'Europa & Außenpolitik',
        text: 'Wertegeleitete europäische Außenpolitik, konsequente Unterstützung der Ukraine und Stärkung europäischer Handlungsfähigkeit.',
      },
    ],
    recentInitiatives: [
      'Wahlsieg in Baden-Württemberg (März 2026, 30,2 %) und Regierungsübernahme durch Cem Özdemir',
      'Verschärfung des Klimaanpassungsgesetzes in NRW (Okt 2026)',
      'Koalitionsverhandlungen über ein rot-grün-rotes Bündnis in Berlin (Dez 2026)',
    ],
    sources: ['bpb.de', 'bundestag.de', 'baden-wuerttemberg.de', 'Niedermayer / dpa (2026)'],
  },

  AFD: {
    id: 'AFD',
    leaderPhotos: [{"name":"Alice Weidel","photo":"assets/portraits/alice-weidel.jpg"},{"name":"Tino Chrupalla","photo":"assets/portraits/tino-chrupalla.jpg"}],
    founded: '2013',
    orientation: 'Rechtspopulistisch bis rechtsextrem (Teile vom Verfassungsschutz eingestuft)',
    leadership: 'Alice Weidel & Tino Chrupalla (Bundessprecher, bestätigt Juli 2026)',
    members: 'ca. 73.100',
    memberTrend: '+40 %+ ggü. Vorjahr · deutlicher Zuwachs',
    bundestag2025: {
      percent: '20,8 %',
      seats: '152 / 630 Sitze',
      role: 'Größte Oppositionsfraktion im Bundestag · Minderheitsregierung in Sachsen-Anhalt',
    },
    profile:
      'Die Alternative für Deutschland entstand 2013 als eurokritische Partei und entwickelte sich seither deutlich nach rechts. Bei der Bundestagswahl 2025 wurde sie mit 20,8 % zweitstärkste Kraft. Am 8. Dezember 2026 stellte sie mit Ulrich Siegmund in Sachsen-Anhalt erstmals einen Ministerpräsidenten (Minderheitsregierung). Mehrere Landesverbände und die Bundespartei sind Gegenstand verfassungsschutzrechtlicher Einstufungen und Gerichtsverfahren.',
    positions: [
      {
        topic: 'Wirtschaft & Finanzen',
        text: 'Ablehnung von Klimasubventionen und CO₂-Abgaben, Steuersenkungen, Deregulierung sowie Kritik an der EU-Währungs- und Finanzarchitektur.',
      },
      {
        topic: 'Soziales & Rente',
        text: 'Betonung nationaler Sozialstaatlichkeit, strengere Bedingungen für Sozialleistungen an Nicht-Staatsbürger und traditionelles Familienbild.',
      },
      {
        topic: 'Energie & Klima',
        text: 'Ablehnung der aktuellen Energiewende und Klimaziele; Forderung nach Rückkehr zur Kernkraft, weiterem Einsatz fossiler Energieträger und günstigerem Gasimport.',
      },
      {
        topic: 'Migration & Sicherheit',
        text: 'Zentrales Kernthema: drastische Begrenzung von Zuwanderung, dauerhafte Grenzkontrollen, Zurückweisungen an den Grenzen und umfassende Rückführungen.',
      },
      {
        topic: 'Europa & Außenpolitik',
        text: 'Grundlegende Ablehnung einer vertieften EU („Europa der Vaterländer“), Kritik an Sanktionspolitik und Forderung nach Neuausrichtung der Außenbeziehungen.',
      },
    ],
    recentInitiatives: [
      '43,8 % bei der Landtagswahl Sachsen-Anhalt (Sept 2026) & Wahl Ulrich Siegmunds (Dez 2026)',
      'Stärkste Kraft bei der Landtagswahl Mecklenburg-Vorpommern (Sept 2026, 38,2 %)',
      'Oppositionsführung im 21. Deutschen Bundestag mit 152 Abgeordneten',
    ],
    sources: ['bpb.de', 'bundestag.de', 'bundeswahlleiterin.de', 'Verfassungsschutzberichte'],
  },

  LINKE: {
    id: 'LINKE',
    leaderPhotos: [{"name":"Ines Schwerdtner","photo":"assets/portraits/ines-schwerdtner.jpg"}],
    founded: '2007 (Zusammenschluss von Linkspartei.PDS und WASG)',
    orientation: 'Demokratisch-sozialistisch · Links · Sozial-umverteilend',
    leadership: 'Ines Schwerdtner & Luigi Pantisano (gewählt Juni 2026)',
    members: 'ca. 123.600',
    memberTrend: 'über +110 % binnen zwei Jahren · historischer Mitgliederboom',
    bundestag2025: {
      percent: '8,8 %',
      seats: '64 / 630 Sitze',
      role: 'Opposition im Bundestag · mitregierend in Bremen & MV',
    },
    profile:
      'Nach einer schweren Krise durch die BSW-Abspaltung erlebte Die Linke 2025/2026 ein starkes Comeback mit über 123.000 Mitgliedern, 8,8 % bei der Bundestagswahl 2025 und dem überraschenden 1. Platz bei der Berliner Abgeordnetenhauswahl im September 2026 (25,7 %).',
    positions: [
      {
        topic: 'Wirtschaft & Finanzen',
        text: 'Wiedereinführung einer Vermögensteuer, höhere Besteuerung großer Erbschaften und Konzerngewinne, Abschaffung der Schuldenbremse und Vergesellschaftung zentraler Daseinsvorsorge.',
      },
      {
        topic: 'Soziales & Rente',
        text: 'Bundesweiter Mietendeckel, deutliche Erhöhung des Mindestlohns, sanktionsfreie Grundsicherung und eine solidarische Erwerbstätigenversicherung für die Rente.',
      },
      {
        topic: 'Energie & Klima',
        text: 'Verbindung von Klimaschutz mit sozialem Ausgleich: günstiger/kostenfreier ÖPNV, bezahlbare Energiepreise und Investitionen in öffentliche Infrastruktur.',
      },
      {
        topic: 'Migration & Sicherheit',
        text: 'Verteidigung des individuellen Asylrechts, Ablehnung von GEAS-Haftlagern, Fokus auf Integration und strenge Begrenzung von Überwachungsbefugnissen.',
      },
      {
        topic: 'Europa & Außenpolitik',
        text: 'Friedens- und Abrüstungspolitik, Kritik an stark steigenden Rüstungsausgaben und Einsatz für ein soziales Europa.',
      },
    ],
    recentInitiatives: [
      'Historischer Wahlsieg in Berlin (Sept 2026, 25,7 %) & Führung in Rot-Grün-Rot-Verhandlungen',
      'Regierungsbeteiligung im neuen rot-rot-grünen Bündnis in Mecklenburg-Vorpommern (Nov 2026)',
      'Anträge im Bundestag für günstigeres Deutschlandticket und bundesweiten Mietendeckel',
    ],
    sources: ['bpb.de', 'bundestag.de', 'berlin.de', 'Niedermayer / dpa (2026)'],
  },

  BSW: {
    id: 'BSW',
    leaderPhotos: [{"name":"Fabio De Masi","photo":"assets/portraits/fabio-de-masi.jpg"}],
    founded: 'Januar 2024',
    orientation: 'Links-konservativ · Wirtschaftspolitisch sozial · Außenpolitisch russland-/NATO-kritisch',
    leadership: 'Fabio De Masi & Amira Mohamed Ali (Sahra Wagenknecht: Grundwertekommission)',
    members: 'ca. 12.000',
    memberTrend: 'Aufbauphase · Ende 2026 durch Austritte (u. a. in Thüringen) geschwächt',
    bundestag2025: {
      percent: '4,98 % (knapp unter 5-%-Hürde)',
      seats: '0 / 630 Sitze',
      role: 'Außerparlamentarisch im Bund · in einzelnen Landtagen vertreten',
    },
    profile:
      'Das Bündnis Sahra Wagenknecht kombiniert eine klassisch linke Sozial- und Rentenpolitik mit konservativen Positionen in der Migrations-, Kultur- und Energiepolitik. Bei der Bundestagswahl 2025 scheiterte es mit 4,981 % denkbar knapp an der Fünf-Prozent-Hürde; 2026 brachen zudem die ersten Regierungsbeteiligungen in Brandenburg und Thüringen auseinander.',
    positions: [
      {
        topic: 'Wirtschaft & Finanzen',
        text: 'Schutz der heimischen Industrie, günstigere Energiepreise, mehr öffentliche Investitionen und stärkere Besteuerung sehr großer Vermögen.',
      },
      {
        topic: 'Soziales & Rente',
        text: 'Deutlich höhere gesetzliche Renten (Vorbild Österreich), höherer Mindestlohn und Entlastung kleiner und mittlerer Einkommen.',
      },
      {
        topic: 'Energie & Klima',
        text: 'Kritik an CO₂-Preisen und Verbrenner-Aus; Fokus auf Versorgungssicherheit und bezahlbare Energie für Industrie und Privathaushalte.',
      },
      {
        topic: 'Migration & Sicherheit',
        text: 'Deutliche Begrenzung von Asylmigration und Entlastung der Kommunen bei gleichzeitiger Betonung sozialer Sicherheit.',
      },
      {
        topic: 'Europa & Außenpolitik',
        text: 'Ablehnung von Waffenlieferungen und US-Mittelstreckenraketen in Deutschland; Forderung nach diplomatischen Verhandlungen und eigenständiger europäischer Außenpolitik.',
      },
    ],
    recentInitiatives: [
      'Einzug in den Landtag von Sachsen-Anhalt (Sept 2026, 5,3 % / 5 Sitze)',
      'Knappes Scheitern an der 5-%-Hürde in Berlin (Sept 2026, 4,7 %)',
      'Interne Neuaufstellung nach dem Koalitionsbruch in Brandenburg & der Abspaltung in Thüringen (2026)',
    ],
    sources: ['bpb.de', 'bundeswahlleiterin.de', 'bsw-vg.de', 'Wikipedia (2026)'],
  },

  FDP: {
    id: 'FDP',
    leaderPhotos: [{"name":"Wolfgang Kubicki","photo":"assets/portraits/wolfgang-kubicki.jpg"}],
    founded: '1948',
    orientation: 'Wirtschafts- und gesellschaftsliberal · Marktwirtschaftlich',
    leadership: 'Wolfgang Kubicki (Bundesvorsitzender, gewählt 2026)',
    members: 'ca. 63.000',
    memberTrend: 'Rückläufig nach dem Ausscheiden aus dem Bundestag 2025',
    bundestag2025: {
      percent: '4,3 %',
      seats: '0 / 630 Sitze',
      role: 'Außerparlamentarische Opposition im Bund',
    },
    profile:
      'Die Freie Demokratische Partei steht traditionell für individuelle Freiheit, Marktwirtschaft, niedrige Steuern und Bürgerrechte. Nach dem Ende der Ampelkoalition schied sie 2025 mit 4,3 % aus dem Bundestag aus und verfehlte 2026 auch in Baden-Württemberg (erstmals) und Rheinland-Pfalz den Wiedereinzug in die Landtage.',
    positions: [
      {
        topic: 'Wirtschaft & Finanzen',
        text: 'Strikte Einhaltung der Schuldenbremse, deutliche Steuer- und Abgabensenkungen, radikaler Bürokratieabbau und Stärkung privater Investitionen.',
      },
      {
        topic: 'Soziales & Rente',
        text: 'Ausbau der kapitalgedeckten Altersvorsorge (Aktienrente), Leistungsgerechtigkeit und gezieltere Treffsicherheit bei Sozialleistungen.',
      },
      {
        topic: 'Energie & Klima',
        text: 'Klimaschutz allein über den europäischen Emissionshandel (ETS) und Technologieoffenheit (z. B. E-Fuels, Forschung) statt staatlicher Verbote.',
      },
      {
        topic: 'Migration & Sicherheit',
        text: 'Klare Trennung von humanitärem Asyl und moderner Fachkräfteeinwanderung; Schutz digitaler Freiheitsrechte gegen anlasslose Datenspeicherung.',
      },
      {
        topic: 'Europa & Außenpolitik',
        text: 'Vertiefung des europäischen Binnenmarkts, Freihandelsabkommen und klare Verankerung in EU und NATO.',
      },
    ],
    recentInitiatives: [
      'Neuaufstellung unter dem neuen Bundesvorsitzenden Wolfgang Kubicki (2026)',
      'Fokus auf die Landtagswahlen 2027 (u. a. NRW, Schleswig-Holstein, Niedersachsen)',
      'Programmatische Kampagne gegen neue Schulden und höhere Sozialabgaben',
    ],
    sources: ['bpb.de', 'bundeswahlleiterin.de', 'Wikipedia (2026)'],
  },

  FW: {
    id: 'FW',
    leaderPhotos: [],
    founded: '2009 (Bundesvereinigung; kommunale Wurzeln seit Nachkriegszeit)',
    orientation: 'Bürgerlich-konservativ · Kommunal-pragmatisch · Mittelstandsnah',
    leadership: 'Vakant / Übergangsführung (nach Tod von Hubert Aiwanger am 4. Nov 2026)',
    members: 'ca. 8.700',
    memberTrend: 'Bundesvereinigung (zuzüglich zahlreicher kommunaler Wählergruppen)',
    bundestag2025: {
      percent: '< 5 % (1,5 %)',
      seats: '0 / 630 Sitze',
      role: 'Regierungspartner in Bayern · im Europaparlament vertreten',
    },
    profile:
      'Die Freien Wähler verstehen sich als pragmatische, ideologiefreie Kraft aus den Kommunen. Ihre Hochburg ist Bayern, wo sie seit 2018 gemeinsam mit der CSU regieren. Nach dem plötzlichen Tod ihres langjährigen Vorsitzenden Hubert Aiwanger im November 2026 befindet sich die Partei in einer personellen Neuordnung.',
    positions: [
      {
        topic: 'Wirtschaft & Finanzen',
        text: 'Entlastung des Mittelstands, Abschaffung von Straßenausbaubeiträgen, solide Kommunalfinanzen und weniger Regulierungen für Handwerk und Landwirtschaft.',
      },
      {
        topic: 'Soziales & Rente',
        text: 'Stärkung des ländlichen Raums, wohnortnahe medizinische Versorgung, Ehrenamtsförderung und praxisnahe Bildung.',
      },
      {
        topic: 'Energie & Klima',
        text: 'Dezentrale, bürgernahe Energiewende (Biomasse, Wasserkraft, Photovoltaik, Wasserstoff) ohne Überforderung von Hausbesitzern und Pendlern.',
      },
      {
        topic: 'Migration & Sicherheit',
        text: 'Begrenzung der Zuwanderung zur Entlastung von Städten und Gemeinden sowie starke kommunale Sicherheits- und Rettungsstrukturen.',
      },
      {
        topic: 'Europa & Außenpolitik',
        text: 'Stärkung der Regionen in der EU, Abbau von EU-Bürokratie (Mitglied der Renew-Europe-Fraktion im Europaparlament).',
      },
    ],
    recentInitiatives: [
      'Mitgestaltung des Vierten Modernisierungsgesetzes in Bayern (März 2026)',
      'Ausscheiden aus dem Landtag in Rheinland-Pfalz (März 2026, 4,2 %)',
      'Personelle Neuaufstellung nach dem Tod von Hubert Aiwanger (Nov 2026)',
    ],
    sources: ['bpb.de', 'bundeswahlleiterin.de', 'freiewaehler.eu', 'Wikipedia (2026)'],
  },
};

export const PARTY_DOSSIER_ORDER = ['CDU', 'CSU', 'SPD', 'GRUENE', 'AFD', 'LINKE', 'BSW', 'FDP', 'FW'];
