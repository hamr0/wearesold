"use strict";

var BROKER_DOMAINS = {
  // ── Consumer Data Brokers ──
  "acxiom.com": { name: "Acxiom", type: "Consumer Data Broker", desc: "Aggregates and sells consumer profiles" },
  "liveramp.com": { name: "LiveRamp", type: "Identity Resolution", desc: "Cross-device identity matching and data onboarding" },
  "rlcdn.com": { name: "LiveRamp", type: "Identity Resolution", desc: "Cross-device identity matching and data onboarding" },
  "pippio.com": { name: "LiveRamp", type: "Identity Resolution", desc: "Cross-device identity matching and data onboarding" },
  "experian.com": { name: "Experian", type: "Consumer Data Broker", desc: "Credit bureau that also sells marketing data" },
  "experianmarketingservices.digital": { name: "Experian Marketing", type: "Consumer Data Broker", desc: "Sells consumer marketing segments" },
  "transunion.com": { name: "TransUnion", type: "Consumer Data Broker", desc: "Credit bureau that also sells marketing data" },
  "signal.co": { name: "TransUnion Signal", type: "Identity Resolution", desc: "Real-time identity resolution and data onboarding" },
  "equifax.com": { name: "Equifax", type: "Consumer Data Broker", desc: "Credit bureau that also sells consumer data segments" },
  "lexisnexis.com": { name: "LexisNexis", type: "Consumer Data Broker", desc: "Aggregates public records and consumer data" },
  "lexisnexisrisk.com": { name: "LexisNexis Risk", type: "Consumer Data Broker", desc: "Risk and identity data solutions" },
  "spokeo.com": { name: "Spokeo", type: "Consumer Data Broker", desc: "People search engine selling personal profiles" },
  "beenverified.com": { name: "BeenVerified", type: "Consumer Data Broker", desc: "People search and background check data" },
  "whitepages.com": { name: "Whitepages", type: "Consumer Data Broker", desc: "People search and contact data broker" },
  "peoplefinder.com": { name: "PeopleFinder", type: "Consumer Data Broker", desc: "People search and public records data" },
  "intelius.com": { name: "Intelius", type: "Consumer Data Broker", desc: "People search and background check data" },
  "towerdata.com": { name: "TowerData", type: "Consumer Data Broker", desc: "Email-based identity and demographic data" },
  "fullcontact.com": { name: "FullContact", type: "Consumer Data Broker", desc: "Identity resolution and person-level data enrichment" },
  "epsilon.com": { name: "Epsilon", type: "Consumer Data Broker", desc: "Consumer data and marketing platform" },
  "corelogic.com": { name: "CoreLogic", type: "Consumer Data Broker", desc: "Property and consumer data aggregator" },
  "datalogix.com": { name: "Oracle DataLogix", type: "Consumer Data Broker", desc: "Offline purchase data linked to online profiles" },
  "peoplesmart.com": { name: "PeopleSmart", type: "Consumer Data Broker", desc: "People search and data broker" },
  "instantcheckmate.com": { name: "Instant Checkmate", type: "Consumer Data Broker", desc: "Background check and people search" },
  "truthfinder.com": { name: "TruthFinder", type: "Consumer Data Broker", desc: "People search and background check" },
  "pipl.com": { name: "Pipl", type: "Consumer Data Broker", desc: "Identity search and person data API" },
  "zoominfo.com": { name: "ZoomInfo", type: "Consumer Data Broker", desc: "Business contact and company data broker" },
  "clearbit.com": { name: "Clearbit", type: "Consumer Data Broker", desc: "Business identity and enrichment data" },

  // ── Data Marketplaces ──
  "bluekai.com": { name: "Oracle BlueKai", type: "Data Marketplace", desc: "Data marketplace for buying/selling audience segments" },
  "bkrtx.com": { name: "Oracle BlueKai", type: "Data Marketplace", desc: "Data marketplace for buying/selling audience segments" },
  "addthis.com": { name: "Oracle AddThis", type: "Data Marketplace", desc: "Web tracking feeding Oracle data marketplace" },
  "lotame.com": { name: "Lotame", type: "Data Marketplace", desc: "Data exchange and audience platform" },
  "crwdcntrl.net": { name: "Lotame", type: "Data Marketplace", desc: "Data exchange and audience platform" },
  "eyeota.net": { name: "Eyeota", type: "Data Marketplace", desc: "Audience data marketplace" },
  "eyeota.com": { name: "Eyeota", type: "Data Marketplace", desc: "Audience data marketplace" },
  "bombora.com": { name: "Bombora", type: "Data Marketplace", desc: "B2B intent data marketplace" },
  "ml314.com": { name: "Bombora", type: "Data Marketplace", desc: "B2B intent data marketplace" },
  "zeotap.com": { name: "Zeotap", type: "Data Marketplace", desc: "Customer data platform and data marketplace" },
  "intentiq.com": { name: "Intent IQ", type: "Data Marketplace", desc: "Identity-based data monetization" },
  "nielsen.com": { name: "Nielsen", type: "Data Marketplace", desc: "Audience measurement and data marketplace" },
  "imrworldwide.com": { name: "Nielsen", type: "Data Marketplace", desc: "Audience measurement and data marketplace" },
  "exelator.com": { name: "Nielsen eXelate", type: "Data Marketplace", desc: "Data exchange for buying/selling audience data" },
  "neustar.biz": { name: "Neustar/TransUnion", type: "Data Marketplace", desc: "Identity and marketing data services" },
  "agkn.com": { name: "Neustar/TransUnion", type: "Data Marketplace", desc: "Identity and marketing data services" },
  "owneriq.net": { name: "Inmar/OwnerIQ", type: "Data Marketplace", desc: "Commerce data marketplace" },
  "dataexchangegroup.com": { name: "Data Exchange Group", type: "Data Marketplace", desc: "Third-party data marketplace" },

  // ── Identity Resolution ──
  "tapad.com": { name: "Tapad", type: "Identity Resolution", desc: "Cross-device identity graph" },
  "id5-sync.com": { name: "ID5", type: "Identity Resolution", desc: "Shared identity infrastructure for ad tech" },
  "adsrvr.org": { name: "The Trade Desk", type: "Identity Resolution", desc: "Unified ID 2.0 identity framework" },
  "thetradedesk.com": { name: "The Trade Desk", type: "Identity Resolution", desc: "Unified ID 2.0 identity framework" },
  "sharedid.org": { name: "SharedID", type: "Identity Resolution", desc: "Prebid shared identity module" },
  "criteo.com": { name: "Criteo", type: "Identity Resolution", desc: "Cross-device identity and retargeting" },
  "criteo.net": { name: "Criteo", type: "Identity Resolution", desc: "Cross-device identity and retargeting" },
  "drawbridge.com": { name: "Drawbridge/LinkedIn", type: "Identity Resolution", desc: "Cross-device identity graph" },
  "liadm.com": { name: "LiveIntent", type: "Identity Resolution", desc: "Email-based identity resolution" },
  "intentmedia.net": { name: "Intent Media", type: "Identity Resolution", desc: "Identity and commerce data" },
  "britepool.com": { name: "BritePool", type: "Identity Resolution", desc: "Authenticated identity resolution" },
  "idx.lat": { name: "IDx", type: "Identity Resolution", desc: "Identity resolution for Latin America" },
  "merkle.com": { name: "Merkle", type: "Identity Resolution", desc: "People-based identity resolution" },
  "merkleinc.com": { name: "Merkle", type: "Identity Resolution", desc: "People-based identity resolution" },
  "zetaglobal.com": { name: "Zeta Global", type: "Identity Resolution", desc: "Identity data cloud and marketing" },

  // ── Audience Data ──
  "demdex.net": { name: "Adobe Audience Manager", type: "Audience Data", desc: "Audience segmentation and data sales" },
  "omtrdc.net": { name: "Adobe Audience Manager", type: "Audience Data", desc: "Audience segmentation and data sales" },
  "krxd.net": { name: "Salesforce DMP/Krux", type: "Audience Data", desc: "Audience data platform" },
  "salesforceliveagent.com": { name: "Salesforce", type: "Audience Data", desc: "Customer data platform" },
  "permutive.com": { name: "Permutive", type: "Audience Data", desc: "Publisher audience data platform" },
  "permutive.app": { name: "Permutive", type: "Audience Data", desc: "Publisher audience data platform" },
  "oracleinfinity.io": { name: "Oracle Data Cloud", type: "Audience Data", desc: "Audience data segments for sale" },
  "grapeshot.co.uk": { name: "Oracle Grapeshot", type: "Audience Data", desc: "Contextual and audience intelligence" },
  "moatads.com": { name: "Oracle Moat", type: "Audience Data", desc: "Attention analytics feeding audience data" },
  "1rx.io": { name: "Wunderman/RocketFuel", type: "Audience Data", desc: "Predictive audience data" },
  "kochava.com": { name: "Kochava", type: "Audience Data", desc: "Mobile audience data and attribution" },
  "adsymptotic.com": { name: "AdSymptotic", type: "Audience Data", desc: "Audience data enrichment" },
  "narrativ.com": { name: "Narrativ", type: "Audience Data", desc: "Commerce audience data" },
  "webtrekk.net": { name: "Webtrekk/Mapp", type: "Audience Data", desc: "Customer intelligence and audience data" },
  "mxptint.net": { name: "Mapp Digital", type: "Audience Data", desc: "Customer data platform" },
  "blueconic.net": { name: "BlueConic", type: "Audience Data", desc: "Customer data platform" },
  "treasuredata.com": { name: "Treasure Data", type: "Audience Data", desc: "Enterprise customer data platform" },
  "segment.io": { name: "Twilio Segment", type: "Audience Data", desc: "Customer data infrastructure" },
  "segment.com": { name: "Twilio Segment", type: "Audience Data", desc: "Customer data infrastructure" },
  "tealiumiq.com": { name: "Tealium", type: "Audience Data", desc: "Customer data platform and audience hub" },
  "tiqcdn.com": { name: "Tealium", type: "Audience Data", desc: "Customer data platform and audience hub" }
};

function tabKey(tabId) {
  return "tab:" + tabId;
}

function getRootDomain(hostname) {
  var parts = hostname.split(".");
  if (parts.length <= 2) return hostname;
  return parts.slice(-2).join(".");
}

function matchBroker(hostname) {
  if (BROKER_DOMAINS[hostname]) return { domain: hostname, broker: BROKER_DOMAINS[hostname] };
  var root = getRootDomain(hostname);
  if (BROKER_DOMAINS[root]) return { domain: root, broker: BROKER_DOMAINS[root] };
  return null;
}

chrome.webRequest.onBeforeRequest.addListener(
  function (details) {
    if (details.tabId < 0) return;

    // Reset on main frame navigation
    if (details.type === "main_frame") {
      var obj = {};
      obj[tabKey(details.tabId)] = { brokers: {}, total: 0, domain: "" };
      chrome.storage.session.set(obj);
      updateBadge(details.tabId, 0);
      return;
    }

    // Check for broker domains
    try {
      var url = new URL(details.url);
      var match = matchBroker(url.hostname);
      if (!match) return;

      var key = tabKey(details.tabId);
      chrome.storage.session.get(key, function (result) {
        var data = result[key] || { brokers: {}, total: 0, domain: "" };

        if (data.brokers[match.domain]) {
          data.brokers[match.domain].count++;
        } else {
          data.brokers[match.domain] = {
            name: match.broker.name,
            type: match.broker.type,
            desc: match.broker.desc,
            count: 1,
            firstSeen: Date.now()
          };
        }

        // Count unique company names for badge
        var companies = {};
        var doms = Object.keys(data.brokers);
        for (var i = 0; i < doms.length; i++) {
          companies[data.brokers[doms[i]].name] = true;
        }
        data.total = Object.keys(companies).length;

        var obj = {};
        obj[key] = data;
        chrome.storage.session.set(obj);
        updateBadge(details.tabId, data.total);
      });
    } catch (e) {
      // Ignore malformed URLs
    }
  },
  { urls: ["<all_urls>"] }
);

chrome.runtime.onMessage.addListener(function (message, sender, sendResponse) {
  if (message.type === "getResults") {
    chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
      if (tabs.length === 0) {
        sendResponse(null);
        return;
      }
      var tab = tabs[0];
      var tabId = tab.id;
      var domain = "Unknown";
      try {
        domain = new URL(tab.url).hostname;
      } catch (e) {}

      chrome.storage.session.get(tabKey(tabId), function (result) {
        var data = result[tabKey(tabId)] || null;
        sendResponse({
          domain: domain,
          brokers: data ? data.brokers : {},
          total: data ? data.total : 0
        });
      });
    });
    return true;
  }
});

function updateBadge(tabId, count) {
  var text = count > 0 ? String(count) : "0";
  chrome.action.setBadgeText({ text: text, tabId: tabId });
  chrome.action.setBadgeBackgroundColor({
    color: count > 0 ? "#e74c3c" : "#555555",
    tabId: tabId
  });
}

chrome.tabs.onRemoved.addListener(function (tabId) {
  chrome.storage.session.remove(tabKey(tabId));
});

chrome.tabs.onActivated.addListener(function (activeInfo) {
  chrome.storage.session.get(tabKey(activeInfo.tabId), function (result) {
    var data = result[tabKey(activeInfo.tabId)];
    if (data) {
      updateBadge(activeInfo.tabId, data.total);
    }
  });
});

