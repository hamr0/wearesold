"use strict";

var TYPE_ORDER = ["Consumer Data Broker", "Identity Resolution", "Audience Data", "Data Marketplace"];

document.addEventListener("DOMContentLoaded", function () {
  browser.runtime.sendMessage({ type: "getResults" }).then(function (data) {
    render(data);
  });
});

function render(data) {
  var verdictEl = document.getElementById("verdict");
  var breakdownEl = document.getElementById("breakdown");
  var emptyEl = document.getElementById("empty");

  if (!data || Object.keys(data.brokers).length === 0) {
    verdictEl.appendChild(buildVerdict(data ? data.domain : "Unknown", 0, 0));
    emptyEl.classList.remove("hidden");
    return;
  }

  // Count unique companies and total requests (domains merge by company name)
  var totalRequests = 0;
  var uniqueCompanies = {};
  var domains = Object.keys(data.brokers);
  for (var i = 0; i < domains.length; i++) {
    totalRequests += data.brokers[domains[i]].count;
    uniqueCompanies[data.brokers[domains[i]].name] = true;
  }
  var companyCount = Object.keys(uniqueCompanies).length;

  verdictEl.appendChild(buildVerdict(data.domain, companyCount, totalRequests));
  breakdownEl.classList.remove("hidden");
  buildBreakdown(breakdownEl, data.brokers);
}

function buildVerdict(domain, total, requests) {
  var level = "clean";
  var message = "No data broker connections found.";
  if (total > 0 && total <= 3) {
    level = "warn";
    message = total + " broker" + (total !== 1 ? "s" : "") + " \u00b7 " + requests + " request" + (requests !== 1 ? "s" : "");
  } else if (total > 3) {
    level = "bad";
    message = total + " brokers \u00b7 " + requests + " requests";
  }

  var wrap = el("div", "verdict verdict-" + level);

  var domainEl = el("div", "verdict-domain");
  domainEl.textContent = domain;
  wrap.appendChild(domainEl);

  var countEl = el("div", "verdict-count");
  var num = el("span", "verdict-flagged");
  num.textContent = total;
  countEl.appendChild(num);
  wrap.appendChild(countEl);

  var msg = el("div", "verdict-message");
  msg.textContent = message;
  wrap.appendChild(msg);

  return wrap;
}

function buildBreakdown(container, brokers) {
  // Group brokers by type, merging entries with the same company name
  var types = {};
  var domains = Object.keys(brokers);
  for (var i = 0; i < domains.length; i++) {
    var broker = brokers[domains[i]];
    var type = broker.type || "Other";
    if (!types[type]) types[type] = {};
    var name = broker.name;
    if (types[type][name]) {
      types[type][name].count += broker.count;
    } else {
      types[type][name] = { name: name, desc: broker.desc, count: broker.count };
    }
  }

  // Convert type objects to sorted arrays (by count, descending)
  function typeToList(obj) {
    var names = Object.keys(obj);
    var list = [];
    for (var n = 0; n < names.length; n++) list.push(obj[names[n]]);
    list.sort(function (a, b) { return b.count - a.count; });
    return list;
  }

  // Sort by defined order, collect unknowns
  var sortedTypes = [];
  for (var t = 0; t < TYPE_ORDER.length; t++) {
    if (types[TYPE_ORDER[t]]) {
      sortedTypes.push(TYPE_ORDER[t]);
    }
  }
  var hasOther = false;
  var typeKeys = Object.keys(types);
  for (var k = 0; k < typeKeys.length; k++) {
    if (TYPE_ORDER.indexOf(typeKeys[k]) === -1) {
      hasOther = true;
      break;
    }
  }

  var label = el("div", "section-label");
  label.textContent = "Who's selling your data";
  container.appendChild(label);

  var bd = el("div", "breakdown-list");

  for (var s = 0; s < sortedTypes.length; s++) {
    var type = sortedTypes[s];
    var brokerList = typeToList(types[type]);

    // Type header row
    var row = el("div", "breakdown-row");
    var catEl = el("span", "breakdown-category");
    catEl.textContent = type;
    row.appendChild(catEl);
    bd.appendChild(row);

    // Broker list under this type
    var list = el("div", "domain-list");
    for (var d = 0; d < brokerList.length; d++) {
      var brokerRow = el("div", "domain-row");
      var nameEl = el("span", "domain-name");
      nameEl.textContent = brokerList[d].name;
      var descEl = el("span", "domain-desc");
      descEl.textContent = brokerList[d].desc;
      brokerRow.appendChild(nameEl);
      brokerRow.appendChild(descEl);
      list.appendChild(brokerRow);
    }
    bd.appendChild(list);
  }

  // "Other" section
  if (hasOther) {
    var otherRow = el("div", "breakdown-row breakdown-other");
    var otherCat = el("span", "breakdown-category");
    otherCat.textContent = "Other";
    otherRow.appendChild(otherCat);
    bd.appendChild(otherRow);
  }

  container.appendChild(bd);
}

function el(tag, className) {
  var node = document.createElement(tag);
  if (className) node.className = className;
  return node;
}
