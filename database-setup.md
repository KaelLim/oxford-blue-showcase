# Supabase 資料庫設置指南

## 步驟 1：執行基礎結構

前往你的 Supabase Dashboard：
https://supabase.com/dashboard/project/ljlrpgayuijivplmjuge

點擊左側選單 **"SQL Editor"**，建立新查詢，貼上並執行 `supabase-schema.sql` 的內容。

## 步驟 2：執行活動結構

在 SQL Editor 中建立另一個新查詢，貼上並執行 `supabase-events-schema.sql` 的內容。

## 步驟 3：獲取正確的 API Keys

在 **Settings > API** 中：
- 複製 **anon/public** key（用於前端客戶端）
- 將 `.env` 檔案中的 key 更新為 anon key（目前使用的是 service_role key，應該用於後端）

## 步驟 4：測試資料庫連接

執行完 SQL 後，你的網站活動部分應該能：
- 從資料庫載入活動資料
- 處理活動報名
- 儲存聯絡表單
- 記錄網站分析

## 預設範例資料

資料庫會自動插入兩個範例活動：
1. 慈濟人文與社會實踐專題講座
2. 利他經濟學國際研討會

## 檢查資料

執行 SQL 後，在 **Table Editor** 中檢查這些表格：
- `events` - 活動資料
- `event_registrations` - 報名資料
- `contacts` - 聯絡表單
- `analytics` - 網站統計

## 安全性設置

所有表格都已啟用 Row Level Security (RLS)：
- 公開資料：可讀取
- 敏感資料：僅限授權存取
- 使用者提交：允許插入

如需要修改權限，可在 **Authentication > Policies** 中調整。