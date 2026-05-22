// ── Apps Script Web App ──
// วางไฟล์นี้ใน Apps Script แล้ว Deploy เป็น Web App

function doGet(e) {
  var page = e.parameter.page || 'menu';
  var template;
  if      (page === 'w1') template = HtmlService.createHtmlOutputFromFile('W1');
  else if (page === 'w2') template = HtmlService.createHtmlOutputFromFile('W2');
  else if (page === 'w3') template = HtmlService.createHtmlOutputFromFile('W3');
  else                    template = HtmlService.createHtmlOutputFromFile('Menu');
  return template
    .setTitle('สอน ป.1 วิทยาการคำนวณ')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
    .addMetaTag('viewport','width=device-width, initial-scale=1.0, user-scalable=no');
}
