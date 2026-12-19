// constitutional table data
var c = [{
  id: "HC", link: "law/constitutional/constitution/", name: "Constitution", date: "2024-11-26", authors: "Lysaris and [nation]Lumeris[/nation] (aka [nation]Oseao[/nation])",
  _children: [
    { id: "HCA#1", link: "law/constitutional/judicial/", name: "Judicial Review Constitutional Amendment", date: "2025-06-25", authors: "[nation]Cessarea[/nation]" },
    { id: "HCA#2", link: "law/constitutional/territories/", name: "Territories and Possessions Constitutional Amendment", date: "2025-09-17", authors: "[nation]Cessarea[/nation]" },
    { id: "HCA#3", link: "law/constitutional/horizon/", name: "Horizon and Command Constitutional Amendment", date: "2026-03-27", authors: "[nation]Untecna[/nation]" },
    { id: "HCA#4", link: "law/constitutional/citizenship/", name: "Citizenship Reform Constitutional Amendment", date: "2026-03-30", authors: "[nation]Merethin[/nation]" },
    { id: "HCA#5", link: "law/constitutional/flamin/", name: "Flamin' Hot Constitutional Amendment", date: "2026-04-21", authors: "[nation]Untecna[/nation]" },
    { id: "HCA#6", link: "law/constitutional/delegation/", name: "Flamewarden Powers Delegation Constitutional Amendment", date: "2026-06-17", authors: "[nation]Idinist[/nation]" },
    { id: "HCA#7", link: "law/constitutional/voting/", name: "Voting Period Constitutional Amendment", date: "2026-07-03", authors: "[nation]Idinist[/nation]" },
    { id: "HCA#8", link: "law/constitutional/clarification/", name: "Legal Clarification Constitutional Amendment", date: "2026-07-18", authors: "[nation]Idinist[/nation]" },
    { id: "HCA#9", link: "law/constitutional/skyweaver/", name: "The Skyweaver Amendment", date: "2026-08-20", authors: "[nation]Alainian Federation[/nation] and [nation]Oseao[/nation]" },
    { id: "HCA#10", link: "law/constitutional/procedure/", name: "Solari Procedure Constitutional Amendment", date: "2026-12-01", authors: "[nation]Idinist[/nation], [nation]Cessarea[/nation], and [nation]Kaidan[/nation]" },
    ]
}];

// statutory table data
var s = [
  {
    id: "HoS#1", link: "law/statutory/nomination/", name: "Nomination and Election of Officials Act", date: "2024-12-04", authors: "[nation]Orbital Tonnerre[/nation], [nation]Hjem System[/nation], and [nation]Zerph[/nation]",
    _children: [
      { id: "HoS#8", link: "law/statutory/amendment/expedience/", name: "Electoral Expedience Act", date: "2025-06-04", authors: "[nation]Cessarea[/nation]" },
      { id: "HoS#17", link: "law/statutory/amendment/nomination_amend/", name: "Nomination and Election of Officials Act Amendment", date: "2026-05-24", authors: "[nation]Alainian Federation[/nation]" },
      { id: "HoS#23", link: "law/statutory/amendment/horizon/", name: "Horizon Representation Act", date: "2026-10-01", authors: "[nation]Idinist[/nation]" },
    ]
  },
  {
    id: "HoS#3", link: "law/statutory/honorary/", name: "The Honorary Titles Act", date: "2025-02-11", authors: "[nation]Spaceship Earth[/nation] and [nation]Irenae[/nation]",
    _children: [
      { id: "HoS#5", link: "law/statutory/amendment/merit/", name: "Orders of Merit Act", date: "2025-02-26", authors: "[nation]Cessarea[/nation]" },
      { id: "HoS#13", link: "law/statutory/amendment/honorary_amend/", name: "The Honorary Titles Act Amendment", date: "2026-01-19", authors: "[nation]Oseao[/nation]" },
      { id: "HoS#23", link: "law/statutory/amendment/horizon/", name: "Horizon Representation Act", date: "2026-10-01", authors: "[nation]Idinist[/nation]" },
    ]
  },
  {
    id: "HoS#6", link: "law/statutory/procedures/", name: "The Procedures of the Halls of Solaris Act", date: "2025-04-05", authors: "[nation]Kaidan[/nation]",
    _children: [
      { id: "HCA#7", link: "law/constitutional/voting/", name: "Voting Period Constitutional Amendment", date: "2026-07-03", authors: "[nation]Idinist[/nation]" },
      { id: "HoS#23", link: "law/statutory/amendment/horizon/", name: "Horizon Representation Act", date: "2026-10-01", authors: "[nation]Idinist[/nation]" },
      { id: "HoS#27", link: "law/statutory/amendment/flexible_framework/", name: "Flexible Solari Framework Act", date: "2026-11-30", authors: "[nation]Idinist[/nation], [nation]Cessarea[/nation], and [nation]Kaidan[/nation]" },
    ]
  },
  {
    id: "HoS#9", link: "law/statutory/judicial/", name: "Judicial Review Act", date: "2025-07-01", authors: "[nation]Cessarea[/nation] and [nation]Zerph[/nation]",
    _children: [
      { id: "HoS#23", link: "law/statutory/amendment/horizon/", name: "Horizon Representation Act", date: "2026-10-01", authors: "[nation]Idinist[/nation]" },
    ]
  },
  {
    id: "HoS#10", link: "law/statutory/sanctions/", name: "Starlight Sanctions Standards Act", date: "2025-08-15", authors: "[nation]Alainian Federation[/nation]",
    _children: [
      { id: "HoS#23", link: "law/statutory/amendment/horizon/", name: "Horizon Representation Act", date: "2026-10-01", authors: "[nation]Idinist[/nation]" },
    ]
  },
  {
    id: "HoS#11", link: "law/statutory/penal/", name: "Penal Code", date: "2025-12-14", authors: "[nation]Cessarea[/nation]",
    _children: [
      { id: "HoS#23", link: "law/statutory/amendment/horizon/", name: "Horizon Representation Act", date: "2026-10-01", authors: "[nation]Idinist[/nation]" },
      { id: "HoS#24", link: "law/statutory/amendment/misrepresentation/", name: "Government Misrepresentation Act", date: "2026-10-12", authors: "[nation]Idinist[/nation]" },
    ]
  },
  {
    id: "HoS#15", link: "law/statutory/governance/", name: "The Flexible & Standardized Governance Act", date: "2026-01-30", authors: "[nation]Oseao[/nation] and [nation]Alainian Federation[/nation]",
    _children: [
      { id: "HCA#9", link: "law/constitutional/skyweaver/", name: "The Skyweaver Amendment", date: "2026-08-20", authors: "[nation]Alainian Federation[/nation] and [nation]Oseao[/nation]" },
      { id: "HoS#23", link: "law/statutory/amendment/horizon/", name: "Horizon Representation Act", date: "2026-10-01", authors: "[nation]Idinist[/nation]" },
    ]
  },
  {
    id: "HoS#19", link: "law/statutory/draconian/", name: "The Draconian Act", date: "2026-07-22", authors: "[nation]Cessarea[/nation]"
  },
  {
    id: "HoS#20", link: "law/statutory/holiday/", name: "The Holiday Creation Act", date: "2026-07-25", authors: "[nation]Untecna[/nation]",
    _children: [
      { id: "HoS#26", link: "law/statutory/amendment/holiday_amend/", name: "The Holiday Improvement Act", date: "2026-11-07", authors: "[nation]Untecna[/nation]" },
    ]
  },
  {
    id: "HoS#21", link: "law/statutory/human/", name: "The Human Creativity Act", date: "2026-08-31", authors: "[nation]Stevist Guam[/nation], [nation]RKD[/nation], and [nation]Nova Angleterre[/nation]"
  },
  {
    id: "HoS#22", link: "law/statutory/mandate/", name: "The Mandate of the Stars Act", date: "2026-09-19", authors: "[nation]Oseao[/nation], [nation]Imantica[/nation], [nation]Stevist Guam[/nation], and [nation]Idinist[/nation]"
  },
];

// repeal table data
var r = [
  {
    id: "HoS#2", link: "law/statutory/repeal/holiday/", name: "Regional Holidays Act", date: "2025-01-06", authors: "[nation]Spaceship Earth[/nation]",
    _children: [
      { id: "HoS#16", link: "law/statutory/repeal/holiday_repeal/", name: "Repeal: \"Regional Holidays Act\"", date: "2026-04-09", authors: "[nation]Alainian Federation[/nation] and [nation]Imantica[/nation]" },
    ]
  },
  {
    id: "HoS#4", link: "law/statutory/repeal/deputy/", name: "The Deputy Ministerial Act", date: "2025-02-12", authors: "[nation]Eastern Arba Fir[/nation] and [nation]Missouria[/nation]",
    _children: [
      { id: "HoS#14", link: "law/statutory/repeal/deputy_repeal/", name: "Repeal: \"The Deputy Ministerial Act\"", date: "2026-01-22", authors: "[nation]Alainian Federation[/nation], [nation]Dogeland[/nation], and [nation]Untecna[/nation]" },
    ]
  },
  {
    id: "HoS#12", link: "law/statutory/repeal/penal_procedure/", name: "Penal Procedure Code", date: "2025-12-14", authors: "[nation]Cessarea[/nation]",
    _children: [
      { id: "HoS#18", link: "law/statutory/repeal/penal_procedure_repeal/", name: "Repeal: \"Penal Procedure Code\"", date: "2026-07-22", authors: "[nation]Oseao[/nation], [nation]Kadaizee[/nation], and [nation]Dogeland[/nation]" },
    ]
  },
  {
    id: "HoS#7", link: "law/statutory/repeal/wavp/", name: "World Assembly Voting Policy Act", date: "2025-04-09", authors: "[nation]Cessarea[/nation]",
    _children: [
      { id: "HoS#23", link: "law/statutory/amendment/horizon/", name: "Horizon Representation Act", date: "2026-10-01", authors: "[nation]Idinist[/nation]" },
      { id: "HoS#25", link: "law/statutory/repeal/wavp_repeal/", name: "Repeal: \"World Assembly Voting Policy Act\"", date: "2026-10-22", authors: "[nation]Alainian Federation[/nation] and [nation]Centennium[/nation]" },
    ]
  },
];

// decree table data
var d = [
  { id: "DEC#1", link: "law/decree/starborn/", name: "Starborn Standards Decree", date: "2025-04-21" },
  { id: "DEC#2", link: "law/decree/continuity/", name: "Continuity of Governance Decree", date: "2025-06-21" },
  { id: "DEC#3", link: "law/decree/sentinels/", name: "Celestial Sentinels Decree", date: "2025-09-21" },
  { id: "DEC#4", link: "law/decree/horizon/", name: "Stars on the Horizon Decree", date: "2025-10-19" },
  { id: "DEC#5", link: "law/decree/opsec/", name: "Operational Security Decree", date: "2026-05-12" },
];

// policy table data
var p = [
  { link: "https://www.nationstates.net/page=dispatch/id=2585442", name: "Starlight RMB Guidelines", date: "2024-11-26", authors: "[nation]Irenae[/nation]" },
  { link: "https://www.nationstates.net/page=dispatch/id=2599372", name: "Foreign Affairs Policy", date: "2024-12-xx", authors: "[nation]Irenae[/nation] (and modified by subsequent authorities)" },
  { link: "https://www.nationstates.net/page=dispatch/id=2601993", name: "Hyperion Guards", date: "2025-01-xx", authors: "[nation]Kaidan[/nation], [nation]Irenae[/nation], and [nation]Lumeris[/nation] (aka [nation]Oseao[/nation])" },
  {
    link: "https://www.nationstates.net/page=dispatch/id=2681115", name: "Legislative Guide", date: "2025-07-12", authors: "[nation]Kaidan[/nation] (and modified by subsequent Flamewardens)", _children: [
      { link: "../law/policy/legislative_v2/", name: "Legislative Guide 2.0", date: "2026-08-30", authors: "[nation]Idinist[/nation] (and modified by subsequent Flamewarden)" }
    ]
  },
  { link: "../law/policy/sanctions/", name: "Sanctioned Regions List", date: "2025-10-14", authors: "[nation]Lumeris[/nation] (aka [nation]Oseao[/nation]) (and modified by subsequent authorities)" },
  { link: "https://www.nationstates.net/page=dispatch/id=2714008", name: "Horizon RMB Rules", date: "2025-10-20", authors: "[nation]Oseao[/nation]" },
  { link: "https://www.nationstates.net/page=dispatch/id=2746080", name: "Horizon Endorsement Cap", date: "2026-01-24", authors: "[nation]Merethin[/nation], [nation]Oseao[/nation], and [nation]Irenae[/nation]" },
];

// order of merit table data
var o = [
  { link: "law/oom/lumeris/", order: "Order of Lysaris", rank: "Grand Luminary", recipient: "[nation]Lumeris[/nation] (aka [nation]Oseao[/nation])", date: "2025-07-03" },
  { link: "law/oom/lumeris/", order: "Order of the Triarchy", rank: "Grand Luminary", recipient: "[nation]Lumeris[/nation] (aka [nation]Oseao[/nation])", date: "2025-07-03" },
  { link: "law/oom/eltran_fenda/", order: "Order of the Fenda Moth", rank: "Medallion", recipient: "[nation]Eltran Space Force[/nation]", date: "2025-07-20" },
  { link: "law/oom/missouria_fenda/", order: "Order of the Fenda Moth", rank: "Supreme Defender", recipient: "[nation]Missouria[/nation]", date: "2025-07-22" },
  { link: "law/oom/irenae/", order: "Order of Lysaris", rank: "Grand Luminary", recipient: "[nation]Irenae[/nation]", date: "2025-08-16" },
  { link: "law/oom/irenae/", order: "Order of the Triarchy", rank: "Grand Luminary", recipient: "[nation]Irenae[/nation]", date: "2025-08-16" },
  { link: "law/oom/dogeland_fenda/", order: "Order of the Fenda Moth", rank: "Grand Defender", recipient: "[nation]Dogeland[/nation]", date: "2026-03-16" },
  { link: "law/oom/cessarea_triarchy/", order: "Order of the Triarchy", rank: "Luminary", recipient: "[nation]Cessarea[/nation]", date: "2026-03-22" },
  { link: "law/oom/merethin_triarchy/", order: "Order of the Triarchy", rank: "Luminary", recipient: "[nation]Merethin[/nation]", date: "2026-03-22" },
  { link: "law/oom/kaidan/", order: "Order of Lysaris", rank: "Luminary", recipient: "[nation]Kaidan[/nation]", date: "2026-07-12" },
  { link: "law/oom/kaidan/", order: "Order of the Triarchy", rank: "Luminary", recipient: "[nation]Kaidan[/nation]", date: "2026-07-12" },
  { link: "law/oom/kadaizee_fenda/", order: "Order of the Fenda Moth", rank: "Star-Medallion", recipient: "[nation]Kadaizee[/nation]", date: "2026-08-20" },
  { link: "law/oom/celia_triarchy/", order: "Order of the Triarchy", rank: "Luminary", recipient: "[nation]Alainian Federation[/nation]", date: "2026-10-28" },
];

// honorary title table data
var h = [
  { link: "law/honorary/lysaris/", title: "Luminarch Emerita", recipient: "Lysaris", date: "2025-02-24", authors: "[nation]Spaceship Earth[/nation]" },
  { link: "law/honorary/lysaris/", title: "Honorary Founder", recipient: "Lysaris", date: "2025-02-24", authors: "[nation]Spaceship Earth[/nation]" },
  { link: "law/honorary/kaidan_solari/", title: "Solari Extraordinaire", recipient: "[nation]Kaidan[/nation]", date: "2025-04-29", authors: "[nation]Nova Centaurus[/nation]" },
  { link: "law/honorary/hjem_roleplayer/", title: "Roleplayer Extraordinaire", recipient: "[nation]Hjem System[/nation]", date: "2025-12-28", authors: "[nation]Oseao[/nation]" },
  { link: "law/honorary/foixla_roleplayer/", title: "Roleplayer Extraordinaire", recipient: "[nation]Foixla[/nation]", date: "2026-01-16", authors: "[nation]Oseao[/nation] and [nation]Stevist Guam[/nation]" },
  { link: "law/honorary/irenae_founder/", title: "Honorary Founder", recipient: "[nation]Irenae[/nation]", date: "2026-04-26", authors: "[nation]Alainian Federation[/nation] and [nation]Oseao[/nation]" },
  { link: "law/honorary/imantica_roleplayer/", title: "Roleplayer Extraordinaire", recipient: "[nation]Imantica[/nation]", date: "2026-07-17", authors: "[nation]Oseao[/nation] and [nation]Alainian Federation[/nation]" },
  { link: "law/honorary/kitteh_roleplayer/", title: "Roleplayer Extraordinaire", recipient: "[nation]Stevist Guam[/nation]", date: "2026-07-21", authors: "[nation]Oseao[/nation], [nation]Cuchimilco[/nation], and [nation]Tristaea[/nation]" },
  { link: "law/honorary/celia_roleplayer/", title: "Roleplayer Extraordinaire", recipient: "[nation]Alainian Federation[/nation]", date: "2026-08-17", authors: "[nation]Oseao[/nation], [nation]Centennium[/nation], and [nation]Foixla[/nation]" },
  { link: "law/honorary/idinist_solari/", title: "Solari Extraordinaire", recipient: "[nation]Idinist[/nation]", date: "2026-11-27", authors: "[nation]Alainian Federation[/nation]" },
];
