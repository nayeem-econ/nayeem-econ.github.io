/**
 * Research pipeline: Google Doc -> portfolio numbers
 * ---------------------------------------------------------------------------
 * Counts the manuscripts in the research-pipeline Google Doc and shares ONLY the
 * numbers and the "Last updated" date as a small web address. The portfolio
 * reads that address each time it opens, so the numbers in the
 * "Under review & ongoing" tab follow the doc. Titles and names are never shared.
 *
 * One-time setup (about 5 minutes):
 *  1. Open the Google Doc. Menu: Extensions -> Apps Script.
 *  2. Delete everything in the editor, paste this whole file, press Save.
 *  3. At the top, choose the function "setup" and press Run.
 *     Google asks for permission: choose your account -> Advanced -> Go to project -> Allow.
 *  4. Deploy -> New deployment -> gear icon -> Web app.
 *     Execute as: Me.   Who has access: Anyone.   Press Deploy.
 *  5. Copy the "Web app" URL (ends in /exec) and put it in data.js:
 *     manuscriptDoc.countsUrl: "https://script.google.com/macros/s/.../exec"
 *
 * How the doc must look (the formatted doc already does):
 *  - Each section starts with a numbered title: "1. Under review", "2. Ready to submit",
 *    "3. In progress: ...", "4. PhD research ...".
 *  - Under each title, a table: first row = column headings, then ONE ROW PER MANUSCRIPT.
 *    To add a paper, add a row to the right table. Empty rows and a
 *    "No manuscripts in this stage" row are not counted.
 *
 * In the doc, menu "Research pipeline -> Refresh numbers and date" updates the four
 * number boxes and the "Last updated" date at the top of the doc. The portfolio picks up
 * changes within about 5 minutes. Editing this script later? Deploy -> Manage deployments
 * -> edit -> Version: New version, so the same web address keeps working.
 */

var SECTIONS = [
  { key: "underReview", re: /^\s*\d+\.\s*under review/i },
  { key: "ready", re: /^\s*\d+\.\s*ready to submit/i },
  { key: "coauthored", re: /^\s*\d+\.\s*in progress/i },
  { key: "phd", re: /^\s*\d+\.\s*phd/i }
];

/* Run once from the editor: remembers this doc and fills in the numbers. */
function setup() {
  var doc = DocumentApp.getActiveDocument();
  PropertiesService.getScriptProperties().setProperty("DOC_ID", doc.getId());
  refreshDoc_(doc);
  Logger.log(JSON.stringify(countDoc_(doc)));
}

function onOpen() {
  DocumentApp.getUi().createMenu("Research pipeline")
    .addItem("Refresh numbers and date", "refreshNow")
    .addToUi();
}

function refreshNow() {
  var doc = DocumentApp.getActiveDocument();
  PropertiesService.getScriptProperties().setProperty("DOC_ID", doc.getId());
  var c = refreshDoc_(doc);
  CacheService.getScriptCache().remove("counts");
  DocumentApp.getUi().alert("Updated: " + c.underReview + " under review, " + c.ready +
    " ready to submit, " + c.inProgress + " in progress.");
}

/* The web address the portfolio reads. Numbers and date only. */
function doGet() {
  var cache = CacheService.getScriptCache();
  var out = cache.get("counts");
  if (!out) {
    out = JSON.stringify(countDoc_(getDoc_()));
    cache.put("counts", out, 300);
  }
  return ContentService.createTextOutput(out).setMimeType(ContentService.MimeType.JSON);
}

function getDoc_() {
  var doc = null;
  try { doc = DocumentApp.getActiveDocument(); } catch (e) { doc = null; }
  if (doc) return doc;
  var id = PropertiesService.getScriptProperties().getProperty("DOC_ID");
  if (!id) throw new Error("Run setup once from the Apps Script editor first.");
  return DocumentApp.openById(id);
}

function textOf_(el) {
  var T = DocumentApp.ElementType, type = el.getType();
  if (type === T.PARAGRAPH) return el.asParagraph().getText();
  if (type === T.LIST_ITEM) return el.asListItem().getText();
  return "";
}

function countDoc_(doc) {
  var body = doc.getBody();
  var c = { underReview: 0, ready: 0, coauthored: 0, phd: 0 };
  var cur = null;
  for (var i = 0; i < body.getNumChildren(); i++) {
    var el = body.getChild(i);
    if (el.getType() === DocumentApp.ElementType.TABLE) {
      if (!cur) continue;
      var tb = el.asTable();
      for (var r = 1; r < tb.getNumRows(); r++) {
        var row = tb.getRow(r), filled = false;
        for (var k = 1; k < row.getNumCells(); k++) {
          var txt = row.getCell(k).getText().trim();
          /* a dash or "No manuscripts in this stage" is a placeholder, not a paper */
          if (txt && !/^[-–—]+$/.test(txt) && !/^no manuscripts?\b/i.test(txt)) { filled = true; break; }
        }
        if (filled) c[cur]++;
      }
    } else {
      var t = textOf_(el);
      for (var s = 0; s < SECTIONS.length; s++) {
        if (SECTIONS[s].re.test(t)) { cur = SECTIONS[s].key; break; }
      }
    }
  }
  var m = body.getText().match(/Last updated:\s*(\d{1,2} [A-Za-z]+ \d{4})/);
  return {
    updated: m ? m[1] : "",
    underReview: c.underReview,
    ready: c.ready,
    inProgress: c.coauthored + c.phd,
    coauthored: c.coauthored,
    phd: c.phd
  };
}

/* Writes the counts into the boxes at the top of the doc and sets today's date. */
function refreshDoc_(doc) {
  var body = doc.getBody(), c = countDoc_(doc);
  var today = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "d MMMM yyyy");
  body.replaceText("Last updated: \\d{1,2} [A-Za-z]+ \\d{4}", "Last updated: " + today);
  body.replaceText("\\d+ co-authored · \\d+ PhD papers", c.coauthored + " co-authored · " + c.phd + " PhD papers");
  var tables = body.getTables(), sum = null;
  for (var i = 0; i < tables.length; i++) {
    if (tables[i].getNumRows() === 1 && tables[i].getText().indexOf("Ready to submit") >= 0) { sum = tables[i]; break; }
  }
  if (sum) {
    var row = sum.getRow(0);
    var pairs = [["Under review", c.underReview], ["Ready to submit", c.ready], ["Co-authored", c.coauthored], ["PhD papers", c.phd]];
    for (var k = 0; k < row.getNumCells(); k++) {
      var cell = row.getCell(k);
      for (var p = 0; p < pairs.length; p++) {
        if (cell.getText().indexOf(pairs[p][0]) >= 0 && cell.getNumChildren() > 0) {
          cell.getChild(0).asParagraph().replaceText("\\d+", String(pairs[p][1]));
        }
      }
    }
  }
  c.updated = today;
  return c;
}
