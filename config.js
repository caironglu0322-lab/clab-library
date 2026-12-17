// C-LAB 圖書館網站設定
window.LIBRARY_CONFIG = {
  // Google 試算表「C-LAB 圖書館館藏總表（網站資料）」的「館藏總表」分頁發布為 CSV 的網址。
  // 試算表要先「發布到網路」這個網址才有效；讀不到時網站會自動改用同資料夾的 data.json。
  sheetCsvUrl: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTBaQhy9zgNY-QklerASQdq6s_Ehr0KrhtaK64Gd3A4Zh0HSRf4qZCZ1VVt0HQMwSDbnGBFFS33RMsT/pub?gid=396035424&single=true&output=csv',
  // Google Books API 金鑰（免費申請）。沒有金鑰時，Google 常常拒絕查詢，封面會變少。
  googleBooksApiKey: '',
  // 借閱系統（Google Apps Script 網頁應用程式）的網址，結尾是 /exec。留空時網站不顯示借閱功能。
  borrowApiUrl: 'https://script.google.com/macros/s/AKfycbwqcZc7DigdzGdu4-Vk_nNxQ-2jr3K1cwsgpiar485jec7W2rDMxf-bhJIIBIMItVTJEQ/exec'
};
