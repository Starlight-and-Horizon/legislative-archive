// expand and collapse elements
const eE = '<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#ffc105" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-square-plus preview-icon"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M8 12h8"/><path d="M12 8v8"/></svg>';
const cE = '<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#ffc105" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-square-minus preview-icon"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M8 12h8"/></svg>';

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
      dataTreeExpandElement: eE,
      dataTreeCollapseElement: cE,
      columns: [
        { title: "ID", field: "id", sorter: "string", width: 100, responsive: 0, variableHeight: true, headerWordWrap: true },
        { title: "Name", field: "name", visible: false, variableHeight: true, headerWordWrap: true },
        { title: "Law", field: "link", sorter: "string", width: 300, responsive: 0, formatter: "link", formatterParams: { labelField: "name", urlPrefix: "../" }, variableHeight: true, headerWordWrap: true },
        { title: "Date Passed", field: "date", sorter: "date", width: 105, responsive: 1, variableHeight: true, headerWordWrap: true },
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
      dataTreeExpandElement: eE,
      dataTreeCollapseElement: cE,
      columns: [
        { title: "ID", field: "id", sorter: "string", width: 100, responsive: 0, variableHeight: true, headerWordWrap: true },
        { title: "Name", field: "name", visible: false, variableHeight: true, headerWordWrap: true },
        { title: "Law", field: "link", sorter: "string", width: 325, responsive: 0, formatter: "link", formatterParams: { labelField: "name", urlPrefix: "../" }, variableHeight: true, headerWordWrap: true },
        { title: "Date Passed", field: "date", sorter: "date", width: 105, responsive: 1, variableHeight: true, headerWordWrap: true },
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
      dataTreeExpandElement: eE,
      dataTreeCollapseElement: cE,
      columns: [
        { title: "ID", field: "id", sorter: "string", width: 100, responsive: 0, variableHeight: true, headerWordWrap: true },
        { title: "Name", field: "name", visible: false, variableHeight: true, headerWordWrap: true },
        { title: "Law", field: "link", sorter: "string", width: 305, responsive: 0, formatter: "link", formatterParams: { labelField: "name", urlPrefix: "../" }, variableHeight: true, headerWordWrap: true },
        { title: "Date Passed", field: "date", sorter: "date", width: 105, responsive: 1, variableHeight: true, headerWordWrap: true },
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
      dataTreeExpandElement: eE,
      dataTreeCollapseElement: cE,
      columns: [
        { title: "ID", field: "id", sorter: "string", width: 90, responsive: 0, variableHeight: true, headerWordWrap: true },
        { title: "Name", field: "name", visible: false, variableHeight: true, headerWordWrap: true },
        { title: "Law", field: "link", sorter: "string", width: 500, responsive: 0, formatter: "link", formatterParams: { labelField: "name", urlPrefix: "../" }, variableHeight: true, headerWordWrap: true },
        { title: "Date Passed", field: "date", sorter: "date", width: 130, responsive: 1, variableHeight: true, headerWordWrap: true }
      ],
    });
  };

  if (document.getElementById("policy-table") !== null) {
    new Tabulator("#policy-table", {
      rowFormatter: function (row) {
        if (row.getData().link.match(/https:\/\//) !== null) {
        row.getElement().classList.add("warning");
        } else if (Object.hasOwn(row.getData(), "_children")) { // if the object has children it must be a repealed bill
        row.getElement().classList.add("error");
        }
      },
      responsiveLayout: "hide",
      layout:"fitDataStretch",
      data:p,
      dataTree:true,
      dataTreeStartExpanded: true,
      dataTreeExpandElement: eE,
      dataTreeCollapseElement: cE,
      columns: [
        { title: "Name", field: "name", visible: false, variableHeight: true, headerWordWrap: true },
        { title: "Policy", field: "link", sorter: "string", width: 190, responsive: 0, formatter: "link", formatterParams: { labelField: "name", urlPrefix: "" }, variableHeight: true, headerWordWrap: true },
        { title: "Date Passed", field: "date", sorter: "date", width: 130, responsive: 1, variableHeight: true, headerWordWrap: true },
        { title: "Author(s)", field: "authors", sorter: "string", width: 225, responsive: 2, formatter:nationFormatter, variableHeight: true, headerWordWrap: true }
      ],
    });
  };

  if (document.getElementById("oom-table") !== null) {
    new Tabulator("#oom-table", {
      responsiveLayout: "hide",
      layout:"fitDataStretch",
      data:o,
      dataTree:true,
      dataTreeStartExpanded: false,
      dataTreeExpandElement: eE,
      dataTreeCollapseElement: cE,
      columns: [
        { title: "Order of Merit", field: "order", sorter: "string", visible: false, variableHeight: true, headerWordWrap: true },
        { title: "Order of Merit", field: "link", sorter: "string", width: 190, responsive: 0, formatter: "link", formatterParams: { labelField: "order", urlPrefix: "../" }, variableHeight: true, headerWordWrap: true },
        { title: "Rank", field: "rank", sorter: "string", width: 175, responsive: 1, variableHeight: true, headerWordWrap: true },
        { title: "Recipient", field: "recipient", sorter: "string", width: 175, responsive: 1, formatter:nationFormatter, variableHeight: true, headerWordWrap: true },
        { title: "Date Ratified", field: "date", sorter: "date", width: 105, responsive: 2, variableHeight: true, headerWordWrap: true },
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
      dataTreeExpandElement: eE,
      dataTreeCollapseElement: cE,
      columns: [
        { title: "Honorary Title", field: "title", sorter: "string", visible: false, variableHeight: true, headerWordWrap: true },
        { title: "Honorary Title", field: "link", sorter: "string", width: 250, responsive: 0, formatter: "link", formatterParams: { labelField: "title", urlPrefix: "../" }, variableHeight: true, headerWordWrap: true },
        { title: "Recipient", field: "recipient", sorter: "string", width: 175, responsive: 1, formatter:nationFormatter, variableHeight: true, headerWordWrap: true },
        { title: "Date Ratified", field: "date", sorter: "date", width: 105, responsive: 2, variableHeight: true, headerWordWrap: true },
        { title: "Sponsor(s)", field: "authors", sorter: "string", width: 225, responsive: 2, formatter:nationFormatter, variableHeight: true, headerWordWrap: true },
      ],
    });
  };
})
