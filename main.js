const envManager = require('./envManager');

console.log('=== EnvManager 使用範例 ===\n');

// 方法一：使用便利函數（適合簡單操作）
console.log('1. 使用便利函數:');

// 讀取現有的環境變數
console.log('目前的環境變數:', envManager.list(true));

// // 新增或更新環境變數
// envManager.update({
//   DATABASE_URL: 'mongodb://localhost:27017/myapp',
//   API_KEY: 'your-secret-api-key',
//   DEBUG: 'true',
//   PORT: '3000'
// });

// 設定單個環境變數
envManager.set('NODE_ENV', 'development');

// 取得環境變數
console.log('DATABASE_URL:', envManager.get('DATABASE_URL'));
EMAIL_SERVICE = envManager.get('EMAIL_SERVICE', 'default-email-service');
console.log('EMAIL_SERVICE:', EMAIL_SERVICE);

console.log('不存在的變數 (有預設值):', envManager.get('NON_EXISTENT', 'default-value'));

// 檢查環境變數是否存在
console.log('是否存在 API_KEY:', envManager.has('API_KEY'));

console.log('\n' + '='.repeat(50) + '\n');

console.log('\n=== 範例結束 ===');
