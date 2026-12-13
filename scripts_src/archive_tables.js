document$.subscribe(function () {
  function nationFormatter(cell, formatterParams, onRendered) {
    return cell.getValue().replaceAll(/\[nation\](?<nation>.*?)\[\/nation\]/g, '<a href="https://nationstates.net/nation=$<nation>">$<nation></a>');
  };
  if (document.getElementById("constitutional-table") !== null) {
    var tableDataNested = [{
        link: "law/constitutional/constitution/", name: "Constitution", date: "2024-11-26", authors: "Lysaris and [nation]Lumeris[/nation] (aka [nation]Oseao[/nation])", _children: [
          { link: "law/constitutional/judicial/", name: "Judicial Review Constitutional Amendment", date: "2025-06-25", authors: "[nation]Cessarea[/nation]" }
        ]
      }];
    new Tabulator("#constitutional-table", {
        responsiveLayout: "hide",
        layout:"fitDataStretch",
        data:tableDataNested,
        dataTree:true,
        dataTreeStartExpanded:true,
        columns: [
          { title: "Name", field: "name", visible: false, variableHeight: true, headerWordWrap: true },
          { title: "Law", field: "link", sorter: "string", width: 300, responsive: 0, formatter: "link", formatterParams: { labelField: "name", urlPrefix: "../" }, variableHeight: true, headerWordWrap: true },
          { title: "Date Passed", field: "date", sorter: "date", width: 150, responsive: 1, variableHeight: true, headerWordWrap: true },
          { title: "Author(s)", field: "authors", sorter: "string", width: 200, responsive: 2, formatter:nationFormatter, variableHeight: true, headerWordWrap: true }
        ],
    });
  };
  if (document.getElementById("statutory-table") !== null) {
    var tableDataNested = [{
        link: "law/statutory/nomination/", name: "Nomination and Election of Officials Act", date: "2024-12-04", authors: "[nation]Orbital Tonnerre[/nation], [nation]Hjem System[/nation], and [nation]Zerph[/nation]"
      }];
    new Tabulator("#statutory-table", {
        responsiveLayout: "hide",
        layout:"fitDataStretch",
        data:tableDataNested,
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
