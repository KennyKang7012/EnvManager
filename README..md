# envManager

一個簡單易用的 Node.js `.env` 檔案管理工具，支援讀取、寫入、更新、刪除、備份等常見環境變數操作。

## 特色
- 以物件導向方式管理 `.env` 檔案
- 便利函數快速操作（無需手動 new 物件）
- 支援備份、遮蔽顯示、格式自動處理
- 完整註解，易於維護與擴充

## 安裝
將 `envManager.js` 複製到你的專案目錄下。

## 使用方式

### 1. 匯入模組
```js
const envManager = require('./envManager');
```

### 2. 便利函數操作
```js
// 讀取所有環境變數（遮蔽值）
console.log(envManager.list());

// 設定單一變數
envManager.set('NODE_ENV', 'production');

// 取得變數（可設定預設值）
const db = envManager.get('DATABASE_URL', 'mongodb://localhost');

// 更新多個變數
envManager.update({ API_KEY: 'xxx', DEBUG: 'true' });

// 刪除變數
envManager.delete('DEBUG');

// 備份 .env 檔案
envManager.backup();
```

### 3. 類別方式
```js
const { EnvManager } = require('./envManager');
const manager = new EnvManager('.env.test');
manager.set('FOO', 'bar');
```

## API 說明
- `read()`：讀取並回傳所有環境變數物件
- `write(obj)`：將物件寫入 .env 檔
- `update(obj)`：合併更新環境變數
- `set(key, value)`：設定單一變數
- `get(key, default)`：取得變數值
- `delete(key)`：刪除變數
- `has(key)`：檢查變數是否存在
- `list(showValues)`：列出所有變數（可選擇是否顯示值）
- `backup(path)`：備份 .env 檔

## 範例
```js
const envManager = require('./envManager');

// 讀取現有的環境變數
console.log(envManager.list(true));

// 設定單個環境變數
envManager.set('NODE_ENV', 'development');

// 取得環境變數
console.log('DATABASE_URL:', envManager.get('DATABASE_URL'));

// 檢查環境變數是否存在
console.log('是否存在 API_KEY:', envManager.has('API_KEY'));
```

## 授權
MIT License
