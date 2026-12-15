// constitutional table data
var c = [{
  link: "law/constitutional/constitution/", name: "Constitution", date: "2024-11-26", authors: "Lysaris and [nation]Lumeris[/nation] (aka [nation]Oseao[/nation])",
  _children: [
    { link: "law/constitutional/judicial/", name: "Judicial Review Constitutional Amendment", date: "2025-06-25", authors: "[nation]Cessarea[/nation]" },
    { link: "law/constitutional/territories/", name: "Territories and Possessions Constitutional Amendment", date: "2025-09-17", authors: "[nation]Cessarea[/nation]" },
    { link: "law/constitutional/horizon/", name: "Horizon and Command Constitutional Amendment", date: "2026-03-27", authors: "[nation]Untecna[/nation]" },
    { link: "law/constitutional/citizenship/", name: "Citizenship Reform Constitutional Amendment", date: "2026-03-30", authors: "[nation]Merethin[/nation]" },
    { link: "law/constitutional/flamin/", name: "Flamin' Hot Constitutional Amendment", date: "2026-04-21", authors: "[nation]Untecna[/nation]" },
    { link: "law/constitutional/delegation/", name: "Flamewarden Powers Delegation Constitutional Amendment", date: "2026-06-17", authors: "[nation]Idinist[/nation]" },
    { link: "law/constitutional/voting/", name: "Voting Period Constitutional Amendment", date: "2026-07-03", authors: "[nation]Idinist[/nation]" },
    { link: "law/constitutional/clarification/", name: "Legal Clarification Constitutional Amendment", date: "2026-07-18", authors: "[nation]Idinist[/nation]" },
    { link: "law/constitutional/skyweaver/", name: "The Skyweaver Amendment", date: "2026-08-20", authors: "[nation]Alainian Federation[/nation] and [nation]Oseao[/nation]" },
    { link: "law/constitutional/procedure/", name: "Solari Procedure Constitutional Amendment", date: "2026-12-01", authors: "[nation]Idinist[/nation], [nation]Cessarea[/nation], and [nation]Kaidan[/nation]" },
    ]
}];

// statutory table data
var s = [
  {
    link: "law/statutory/nomination/", name: "Nomination and Election of Officials Act", date: "2024-12-04", authors: "[nation]Orbital Tonnerre[/nation], [nation]Hjem System[/nation], and [nation]Zerph[/nation]",
    _children: [
      { link: "law/statutory/amendment/expedience/", name: "Electoral Expedience Act", date: "2025-06-04", authors: "[nation]Cessarea[/nation]" },
      { link: "law/statutory/amendment/nomination_amend/", name: "Nomination and Election of Officials Act Amendment", date: "2026-05-24", authors: "[nation]Alainian Federation[/nation]" },
      { link: "law/statutory/amendment/horizon/", name: "Horizon Representation Act", date: "2026-10-01", authors: "[nation]Idinist[/nation]" },
    ]
  },
  {
    link: "law/statutory/honorary/", name: "The Honorary Titles Act", date: "2025-02-11", authors: "[nation]Spaceship Earth[/nation] and [nation]Irenae[/nation]",
    _children: [
      { link: "law/statutory/amendment/merit/", name: "Orders of Merit Act", date: "2025-02-26", authors: "[nation]Cessarea[/nation]" },
      { link: "law/statutory/amendment/honorary_amend/", name: "The Honorary Titles Act Amendment", date: "2026-01-19", authors: "[nation]Oseao[/nation]" },
      { link: "law/statutory/amendment/horizon/", name: "Horizon Representation Act", date: "2026-10-01", authors: "[nation]Idinist[/nation]" },
    ]
  },
  {
    link: "law/statutory/procedures/", name: "The Procedures of the Halls of Solaris Act", date: "2025-04-05", authors: "[nation]Kaidan[/nation]",
    _children: [
      { link: "law/constitutional/voting/", name: "Voting Period Constitutional Amendment", date: "2026-07-03", authors: "[nation]Idinist[/nation]" },
      { link: "law/statutory/amendment/horizon/", name: "Horizon Representation Act", date: "2026-10-01", authors: "[nation]Idinist[/nation]" },
      { link: "law/statutory/amendment/flexible_framework/", name: "Flexible Solari Framework Act", date: "2026-11-30", authors: "[nation]Idinist[/nation], [nation]Cessarea[/nation], and [nation]Kaidan[/nation]" },
    ]
  },
  {
    link: "law/statutory/judicial/", name: "Judicial Review Act", date: "2025-07-01", authors: "[nation]Cessarea[/nation] and [nation]Zerph[/nation]",
    _children: [
      { link: "law/statutory/amendment/horizon/", name: "Horizon Representation Act", date: "2026-10-01", authors: "[nation]Idinist[/nation]" },
    ]
  },
  {
    link: "law/statutory/sanctions/", name: "Starlight Sanctions Standards Act", date: "2025-08-15", authors: "[nation]Alainian Federation[/nation]",
    _children: [
      { link: "law/statutory/amendment/horizon/", name: "Horizon Representation Act", date: "2026-10-01", authors: "[nation]Idinist[/nation]" },
    ]
  },
  {
    link: "law/statutory/penal/", name: "Penal Code", date: "2025-12-14", authors: "[nation]Cessarea[/nation]",
    _children: [
      { link: "law/statutory/amendment/horizon/", name: "Horizon Representation Act", date: "2026-10-01", authors: "[nation]Idinist[/nation]" },
      { link: "law/statutory/amendment/misrepresentation/", name: "Government Misrepresentation Act", date: "2026-10-12", authors: "[nation]Idinist[/nation]" },
    ]
  },
  {
    link: "law/statutory/governance/", name: "The Flexible & Standardized Governance Act", date: "2026-01-30", authors: "[nation]Oseao[/nation] and [nation]Alainian Federation[/nation]",
    _children: [
      { link: "law/constitutional/skyweaver/", name: "The Skyweaver Amendment", date: "2026-08-20", authors: "[nation]Alainian Federation[/nation] and [nation]Oseao[/nation]" },
      { link: "law/statutory/amendment/horizon/", name: "Horizon Representation Act", date: "2026-10-01", authors: "[nation]Idinist[/nation]" },
    ]
  },
  {
    link: "law/statutory/draconian/", name: "The Draconian Act", date: "2026-07-22", authors: "[nation]Cessarea[/nation]"
  },
  {
    link: "law/statutory/holiday/", name: "The Holiday Creation Act", date: "2026-07-25", authors: "[nation]Untecna[/nation]",
    _children: [
      { link: "law/statutory/amendment/holiday_amend/", name: "The Holiday Improvement Act", date: "2026-11-07", authors: "[nation]Untecna[/nation]" },
    ]
  },
  {
    link: "law/statutory/human/", name: "The Human Creativity Act", date: "2026-08-31", authors: "[nation]Stevist Guam[/nation], [nation]RKD[/nation], and [nation]Nova Angleterre[/nation]"
  },
  {
    link: "law/statutory/mandate/", name: "The Mandate of the Stars Act", date: "2026-09-19", authors: "[nation]Oseao[/nation], [nation]Imantica[/nation], [nation]Stevist Guam[/nation], and [nation]Idinist[/nation]"
  },
];

// repeal table data
var r = [
  {
    link: "law/statutory/repeal/holiday/", name: "Regional Holidays Act", date: "2025-01-06", authors: "[nation]Spaceship Earth[/nation]",
    _children: [
      { link: "law/statutory/repeal/holiday_repeal/", name: "Repeal: \"Regional Holidays Act\"", date: "2026-04-09", authors: "[nation]Alainian Federation[/nation] and [nation]Imantica[/nation]" },
    ]
  },
  {
    link: "law/statutory/repeal/deputy/", name: "The Deputy Ministerial Act", date: "2025-02-12", authors: "[nation]Eastern Arba Fir[/nation] and [nation]Missouria[/nation]",
    _children: [
      { link: "law/statutory/repeal/deputy_repeal/", name: "Repeal: \"The Deputy Ministerial Act\"", date: "2026-01-22", authors: "[nation]Alainian Federation[/nation], [nation]Dogeland[/nation], and [nation]Untecna[/nation]" },
    ]
  },
  {
    link: "law/statutory/repeal/penal_procedure/", name: "Penal Procedure Code", date: "2025-12-14", authors: "[nation]Cessarea[/nation]",
    _children: [
      { link: "law/statutory/repeal/penal_procedure_repeal/", name: "Repeal: \"Penal Procedure Code\"", date: "2026-07-22", authors: "[nation]Oseao[/nation], [nation]Kadaizee[/nation], and [nation]Dogeland[/nation]" },
    ]
  },
  {
    link: "law/statutory/repeal/wavp/", name: "World Assembly Voting Policy Act", date: "2025-04-09", authors: "[nation]Cessarea[/nation]",
    _children: [
      { link: "law/statutory/amendment/horizon/", name: "Horizon Representation Act", date: "2026-10-01", authors: "[nation]Idinist[/nation]" },
      { link: "law/statutory/repeal/wavp_repeal/", name: "Repeal: \"World Assembly Voting Policy Act\"", date: "2026-10-22", authors: "[nation]Alainian Federation[/nation] and [nation]Centennium[/nation]" },
    ]
  },
];

// decree table data
var d = [
  { link: "law/decree/starborn/", name: "Starborn Standards Decree", date: "2025-04-21" },
  { link: "law/decree/continuity/", name: "Continuity of Governance Decree", date: "2025-06-21" },
  { link: "law/decree/sentinels/", name: "Celestial Sentinels Decree", date: "2025-09-21" },
  { link: "law/decree/horizon/", name: "Stars on the Horizon Decree", date: "2025-10-19" },
  { link: "law/decree/opsec/", name: "Operational Security Decree", date: "2026-05-12" },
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

const expandElement = '<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#ffc105" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-square-plus preview-icon"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M8 12h8"/><path d="M12 8v8"/></svg>';
const collapseElement = '<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#ffc105" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-square-minus preview-icon"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M8 12h8"/></svg>';

// render tables when pages load
document$.subscribe(function () {
  // define the formatter for [nation] links
  function nationFormatter(cell, formatterParams, onRendered) {
    return cell.getValue().replaceAll(/\[nation\](?<nation>.*?)\[\/nation\]/g, '<a href="https://nationstates.net/nation=$<nation>">$<nation></a>');
  };

  if (document.getElementById("constitutional-table") !== null) {
    new Tabulator("#constitutional-table", {
      responsiveLayout: "hide",
      layout:"fitDataStretch",
      data:c,
      dataTree:true,
      dataTreeStartExpanded: false,
      dataTreeExpandElement: expandElement,
      dataTreeCollapseElement: collapseElement,
      columns: [
        { title: "Name", field: "name", visible: false, variableHeight: true, headerWordWrap: true },
        { title: "Law", field: "link", sorter: "string", width: 350, responsive: 0, formatter: "link", formatterParams: { labelField: "name", urlPrefix: "../" }, variableHeight: true, headerWordWrap: true },
        { title: "Date Passed", field: "date", sorter: "date", width: 130, responsive: 1, variableHeight: true, headerWordWrap: true },
        { title: "Author(s)", field: "authors", sorter: "string", width: 225, responsive: 2, formatter:nationFormatter, variableHeight: true, headerWordWrap: true }
      ],
    });
  };

  if (document.getElementById("statutory-table") !== null) {
    new Tabulator("#statutory-table", {
      responsiveLayout: "hide",
      layout:"fitDataStretch",
      data:s,
      dataTree:true,
      dataTreeStartExpanded: false,
      dataTreeExpandElement: expandElement,
      dataTreeCollapseElement: collapseElement,
      columns: [
        { title: "Name", field: "name", visible: false, variableHeight: true, headerWordWrap: true },
        { title: "Law", field: "link", sorter: "string", width: 325, responsive: 0, formatter: "link", formatterParams: { labelField: "name", urlPrefix: "../" }, variableHeight: true, headerWordWrap: true },
        { title: "Date Passed", field: "date", sorter: "date", width: 130, responsive: 1, variableHeight: true, headerWordWrap: true },
        { title: "Author(s)", field: "authors", sorter: "string", width: 225, responsive: 2, formatter:nationFormatter, variableHeight: true, headerWordWrap: true }
      ],
    });
  };

  if (document.getElementById("repeal-table") !== null) {
    new Tabulator("#repeal-table", {
      rowFormatter: function (row) {
        if (Object.hasOwn(row.getData(), "_children")) { // if the object has children it must be a repealed bill
        row.getElement().classList.add("error");
        }
      },
      responsiveLayout: "hide",
      layout:"fitDataStretch",
      data:r,
      dataTree:true,
      dataTreeStartExpanded: true,
      dataTreeExpandElement: expandElement,
      dataTreeCollapseElement: collapseElement,
      columns: [
        { title: "Name", field: "name", visible: false, variableHeight: true, headerWordWrap: true },
        { title: "Law", field: "link", sorter: "string", width: 325, responsive: 0, formatter: "link", formatterParams: { labelField: "name", urlPrefix: "../" }, variableHeight: true, headerWordWrap: true },
        { title: "Date Passed", field: "date", sorter: "date", width: 130, responsive: 1, variableHeight: true, headerWordWrap: true },
        { title: "Author(s)", field: "authors", sorter: "string", width: 225, responsive: 2, formatter:nationFormatter, variableHeight: true, headerWordWrap: true }
      ],
    });
  };

  if (document.getElementById("decree-table") !== null) {
    new Tabulator("#decree-table", {
      responsiveLayout: "hide",
      layout:"fitDataStretch",
      data:d,
      dataTree:true,
      dataTreeStartExpanded: false,
      dataTreeExpandElement: expandElement,
      dataTreeCollapseElement: collapseElement,
      columns: [
        { title: "Name", field: "name", visible: false, variableHeight: true, headerWordWrap: true },
        { title: "Law", field: "link", sorter: "string", width: 500, responsive: 0, formatter: "link", formatterParams: { labelField: "name", urlPrefix: "../" }, variableHeight: true, headerWordWrap: true },
        { title: "Date Passed", field: "date", sorter: "date", width: 130, responsive: 1, variableHeight: true, headerWordWrap: true }
      ],
    });
  };

  if (document.getElementById("honorary-table") !== null) {
    new Tabulator("#honorary-table", {
      responsiveLayout: "hide",
      layout:"fitDataStretch",
      data:h,
      dataTree:true,
      dataTreeStartExpanded: false,
      dataTreeExpandElement: expandElement,
      dataTreeCollapseElement: collapseElement,
      columns: [
        { title: "Honorary Title", field: "title", sorter: "string", visible: false, variableHeight: true, headerWordWrap: true },
        { title: "Honorary Title", field: "link", sorter: "string", width: 250, responsive: 0, formatter: "link", formatterParams: { labelField: "title", urlPrefix: "../" }, variableHeight: true, headerWordWrap: true },
        { title: "Recipient", field: "recipient", sorter: "string", width: 175, responsive: 1, formatter:nationFormatter, variableHeight: true, headerWordWrap: true },
        { title: "Date Ratified", field: "date", sorter: "date", width: 140, responsive: 2, variableHeight: true, headerWordWrap: true },
        { title: "Sponsor(s)", field: "authors", sorter: "string", width: 225, responsive: 2, formatter:nationFormatter, variableHeight: true, headerWordWrap: true },
      ],
    });
  };
})
