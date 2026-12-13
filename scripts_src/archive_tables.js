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
var s = [{
  link: "law/statutory/nomination/", name: "Nomination and Election of Officials Act", date: "2024-12-04", authors: "[nation]Orbital Tonnerre[/nation], [nation]Hjem System[/nation], and [nation]Zerph[/nation]",
  _children: [
    { link: "law/statutory/expedience/", name: "Electoral Expedience Act", date: "2025-06-04", authors: "[nation]Cessarea[/nation]" },
    { link: "law/statutory/nomination_amend/", name: "Nomination and Election of Officials Act Amendment", date: "2026-05-24", authors: "[nation]Alainian Federation[/nation]" },
    { link: "law/statutory/horizon/", name: "Horizon Representation Act", date: "2026-10-01", authors: "[nation]Idinist[/nation]"}
    ]
  }];

// repeal table data
var r = [{
  link: "law/statutory/repeal/holiday/", name: "Regional Holidays Act", date: "2025-01-06", authors: "[nation]Spaceship Earth[/nation]",
  _children: [
    { link: "law/statutory/repeal/holiday_repeal/", name: "Repeal: \"Regional Holidays Act\"", date: "2026-04-09", authors: "[nation]Alainian Federation[/nation] and [nation]Imantica[/nation]" },
  ]}];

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
        dataTreeStartExpanded:false,
        columns: [
          { title: "Name", field: "name", visible: false, variableHeight: true, headerWordWrap: true },
          { title: "Law", field: "link", sorter: "string", width: 375, responsive: 0, formatter: "link", formatterParams: { labelField: "name", urlPrefix: "../" }, variableHeight: true, headerWordWrap: true },
          { title: "Date Passed", field: "date", sorter: "date", width: 150, responsive: 1, variableHeight: true, headerWordWrap: true },
          { title: "Author(s)", field: "authors", sorter: "string", width: 175, responsive: 2, formatter:nationFormatter, variableHeight: true, headerWordWrap: true }
        ],
    });
  };

  if (document.getElementById("statutory-table") !== null) {
    new Tabulator("#statutory-table", {
        responsiveLayout: "hide",
        layout:"fitDataStretch",
        data:s,
        dataTree:true,
        dataTreeStartExpanded:false,
        columns: [
          { title: "Name", field: "name", visible: false, variableHeight: true, headerWordWrap: true },
          { title: "Law", field: "link", sorter: "string", width: 300, responsive: 0, formatter: "link", formatterParams: { labelField: "name", urlPrefix: "../" }, variableHeight: true, headerWordWrap: true },
          { title: "Date Passed", field: "date", sorter: "date", width: 150, responsive: 1, variableHeight: true, headerWordWrap: true },
          { title: "Author(s)", field: "authors", sorter: "string", width: 200, responsive: 2, formatter:nationFormatter, variableHeight: true, headerWordWrap: true }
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
        dataTreeStartExpanded:true,
        columns: [
          { title: "Name", field: "name", visible: false, variableHeight: true, headerWordWrap: true },
          { title: "Law", field: "link", sorter: "string", width: 300, responsive: 0, formatter: "link", formatterParams: { labelField: "name", urlPrefix: "../" }, variableHeight: true, headerWordWrap: true },
          { title: "Date Passed", field: "date", sorter: "date", width: 150, responsive: 1, variableHeight: true, headerWordWrap: true },
          { title: "Author(s)", field: "authors", sorter: "string", width: 200, responsive: 2, formatter:nationFormatter, variableHeight: true, headerWordWrap: true }
        ],
    });
  }
})
