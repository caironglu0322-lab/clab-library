// C-LAB 圖書館網站設定
window.LIBRARY_CONFIG = {
  // Google 試算表「C-LAB 圖書館館藏總表（網站資料）」的「館藏總表」分頁發布為 CSV 的網址。
  // 試算表要先「發布到網路」這個網址才有效；讀不到時網站會自動改用同資料夾的 data.json。
  sheetCsvUrl: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSABZdEtmM69ROmKSnjum0vi-i71ftIglwX81iYdaytk2Ctc0SjIx6n2dwjDEbSgJ1g8UZpbBKjttmb/pub?gid=396035424&single=true&output=csv',
  // Google Books API 金鑰（免費申請）。沒有金鑰時，Google 常常拒絕查詢，封面會變少。
  googleBooksApiKey: '',
  // 借閱系統（Google Apps Script 網頁應用程式）的網址，結尾是 /exec。留空時網站不顯示借閱功能。
  borrowApiUrl: 'https://script.google.com/macros/s/AKfycbwi8nLyn8JXu0dfzV9XtXVoN3MiJmd2OYm9Ys0PfI-JLQfXoQ82s1wF0eB9y5y2EzY0XA/exec'
};
