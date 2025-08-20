// const fs = require('fs');
// const path = require('path');

// class EnvManager {
//   constructor(envPath = '.env') {
//     this.envPath = path.resolve(envPath);
//   }

//   /**
//    * 讀取 .env 檔案並解析為物件
//    * @returns {Object} 環境變數物件
//    */
//   read() {
//     try {
//       if (!fs.existsSync(this.envPath)) {
//         console.warn(`警告: ${this.envPath} 檔案不存在，將返回空物件`);
//         return {};
//       }

//       const content = fs.readFileSync(this.envPath, 'utf8');
//       return this.parseEnvContent(content);
//     } catch (error) {
//       console.error('讀取 .env 檔案時發生錯誤:', error.message);
//       return {};
//     }
//   }

//   /**
//    * 將環境變數物件寫入 .env 檔案
//    * @param {Object} envVars - 環境變數物件
//    */
//   write(envVars) {
//     try {
//       const content = this.stringifyEnvVars(envVars);
//       fs.writeFileSync(this.envPath, content, 'utf8');
//       console.log(`成功寫入 ${this.envPath} 檔案`);
//     } catch (error) {
//       console.error('寫入 .env 檔案時發生錯誤:', error.message);
//       throw error;
//     }
//   }

//   /**
//    * 更新環境變數（覆蓋既有值，新增不存在的值）
//    * @param {Object} newVars - 要更新的環境變數物件
//    */
//   update(newVars) {
//     const currentVars = this.read();
//     const updatedVars = { ...currentVars, ...newVars };
//     this.write(updatedVars);
    
//     // 輸出變更資訊
//     const addedKeys = Object.keys(newVars).filter(key => !(key in currentVars));
//     const updatedKeys = Object.keys(newVars).filter(key => key in currentVars);
    
//     if (addedKeys.length > 0) {
//       console.log('新增的環境變數:', addedKeys.join(', '));
//     }
//     if (updatedKeys.length > 0) {
//       console.log('更新的環境變數:', updatedKeys.join(', '));
//     }
//   }

//   /**
//    * 設定單個環境變數
//    * @param {string} key - 變數名稱
//    * @param {string} value - 變數值
//    */
//   set(key, value) {
//     this.update({ [key]: value });
//   }

//   /**
//    * 取得單個環境變數
//    * @param {string} key - 變數名稱
//    * @param {string} defaultValue - 預設值（可選）
//    * @returns {string|null} 環境變數值
//    */
//   get(key, defaultValue = null) {
//     const envVars = this.read();
//     return envVars[key] || defaultValue;
//   }

//   /**
//    * 刪除環境變數
//    * @param {string|Array<string>} keys - 要刪除的變數名稱（可以是字串或陣列）
//    */
//   delete(keys) {
//     const envVars = this.read();
//     const keysToDelete = Array.isArray(keys) ? keys : [keys];
    
//     keysToDelete.forEach(key => {
//       if (key in envVars) {
//         delete envVars[key];
//         console.log(`已刪除環境變數: ${key}`);
//       } else {
//         console.warn(`環境變數不存在: ${key}`);
//       }
//     });
    
//     this.write(envVars);
//   }

//   /**
//    * 檢查環境變數是否存在
//    * @param {string} key - 變數名稱
//    * @returns {boolean} 是否存在
//    */
//   has(key) {
//     const envVars = this.read();
//     return key in envVars;
//   }

//   /**
//    * 列出所有環境變數
//    * @param {boolean} showValues - 是否顯示變數值（預設為 false，出於安全考量）
//    * @returns {Object} 環境變數列表
//    */
//   list(showValues = false) {
//     const envVars = this.read();
    
//     if (showValues) {
//       return envVars;
//     } else {
//       const keys = Object.keys(envVars);
//       const maskedVars = {};
//       keys.forEach(key => {
//         maskedVars[key] = '***';
//       });
//       return maskedVars;
//     }
//   }

//   /**
//    * 解析 .env 檔案內容
//    * @param {string} content - 檔案內容
//    * @returns {Object} 解析後的環境變數物件
//    */
//   parseEnvContent(content) {
//     const envVars = {};
//     const lines = content.split('\n');

//     lines.forEach((line, index) => {
//       // 忽略空行和註解行
//       const trimmedLine = line.trim();
//       if (!trimmedLine || trimmedLine.startsWith('#')) {
//         return;
//       }

//       // 尋找第一個等號
//       const equalIndex = trimmedLine.indexOf('=');
//       if (equalIndex === -1) {
//         console.warn(`第 ${index + 1} 行格式不正確，已跳過: ${line}`);
//         return;
//       }

//       const key = trimmedLine.substring(0, equalIndex).trim();
//       let value = trimmedLine.substring(equalIndex + 1).trim();

//       // 移除值兩邊的引號
//       if ((value.startsWith('"') && value.endsWith('"')) ||
//           (value.startsWith("'") && value.endsWith("'"))) {
//         value = value.slice(1, -1);
//       }

//       if (key) {
//         envVars[key] = value;
//       }
//     });

//     return envVars;
//   }

//   /**
//    * 將環境變數物件轉換為 .env 格式字串
//    * @param {Object} envVars - 環境變數物件
//    * @returns {string} .env 格式字串
//    */
//   stringifyEnvVars(envVars) {
//     const lines = [];
    
//     Object.entries(envVars).forEach(([key, value]) => {
//       // 如果值包含空格或特殊字符，使用引號包圍
//       if (typeof value === 'string' && (
//         value.includes(' ') || 
//         value.includes('\n') || 
//         value.includes('\r') || 
//         value.includes('\t') ||
//         value.includes('#')
//       )) {
//         lines.push(`${key}="${value}"`);
//       } else {
//         lines.push(`${key}=${value}`);
//       }
//     });
    
//     return lines.join('\n') + '\n';
//   }

//   /**
//    * 備份當前的 .env 檔案
//    * @param {string} backupPath - 備份檔案路徑（可選）
//    * @returns {string} 備份檔案路徑
//    */
//   backup(backupPath) {
//     const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
//     const defaultBackupPath = `${this.envPath}.backup.${timestamp}`;
//     const finalBackupPath = backupPath || defaultBackupPath;

//     try {
//       if (fs.existsSync(this.envPath)) {
//         fs.copyFileSync(this.envPath, finalBackupPath);
//         console.log(`已備份 .env 檔案至: ${finalBackupPath}`);
//         return finalBackupPath;
//       } else {
//         console.warn('.env 檔案不存在，無法備份');
//         return null;
//       }
//     } catch (error) {
//       console.error('備份檔案時發生錯誤:', error.message);
//       throw error;
//     }
//   }
// }

// // 導出類別和便利函數
// module.exports = {
//   EnvManager,
  
//   // 便利函數，使用預設 .env 檔案
//   read: () => new EnvManager().read(),
//   write: (envVars) => new EnvManager().write(envVars),
//   update: (newVars) => new EnvManager().update(newVars),
//   set: (key, value) => new EnvManager().set(key, value),
//   get: (key, defaultValue) => new EnvManager().get(key, defaultValue),
//   delete: (keys) => new EnvManager().delete(keys),
//   has: (key) => new EnvManager().has(key),
//   list: (showValues) => new EnvManager().list(showValues),
//   backup: (backupPath) => new EnvManager().backup(backupPath),
  
//   // 工廠函數
//   create: (envPath) => new EnvManager(envPath)
// };


// V9
// const fs = require('fs');
// const path = require('path');

// class EnvManager {
//   constructor(envPath = '.env') {
//     this.envPath = path.resolve(envPath);
//   }

//   /**
//    * 讀取 .env 檔案並解析為物件
//    * @returns {Object} 環境變數物件
//    */
//   read() {
//     try {
//       if (!fs.existsSync(this.envPath)) {
//         console.warn(`警告: ${this.envPath} 檔案不存在，將返回空物件`);
//         return {};
//       }

//       const content = fs.readFileSync(this.envPath, 'utf8');
//       return this.parseEnvContent(content);
//     } catch (error) {
//       console.error('讀取 .env 檔案時發生錯誤:', error.message);
//       return {};
//     }
//   }

//   /**
//    * 將環境變數物件寫入 .env 檔案
//    * @param {Object} envVars - 環境變數物件
//    * @param {boolean} preserveStructure - 是否保留註解和檔案結構（預設為 true）
//    */
//   write(envVars, preserveStructure = true) {
//     try {
//       const content = this.stringifyEnvVars(envVars, preserveStructure);
//       fs.writeFileSync(this.envPath, content, 'utf8');
//       console.log(`成功寫入 ${this.envPath} 檔案`);
//     } catch (error) {
//       console.error('寫入 .env 檔案時發生錯誤:', error.message);
//       throw error;
//     }
//   }

//   /**
//    * 更新環境變數（覆蓋既有值，新增不存在的值）
//    * @param {Object} newVars - 要更新的環境變數物件
//    * @param {boolean} preserveStructure - 是否保留註解和檔案結構（預設為 true）
//    */
//   update(newVars, preserveStructure = true) {
//     const currentVars = this.read();
//     const updatedVars = { ...currentVars, ...newVars };
//     this.write(updatedVars, preserveStructure);
    
//     // 輸出變更資訊
//     const addedKeys = Object.keys(newVars).filter(key => !(key in currentVars));
//     const updatedKeys = Object.keys(newVars).filter(key => key in currentVars);
    
//     if (addedKeys.length > 0) {
//       console.log('新增的環境變數:', addedKeys.join(', '));
//     }
//     if (updatedKeys.length > 0) {
//       console.log('更新的環境變數:', updatedKeys.join(', '));
//     }
//   }

//   /**
//    * 設定單個環境變數
//    * @param {string} key - 變數名稱
//    * @param {string} value - 變數值
//    * @param {boolean} preserveStructure - 是否保留註解和檔案結構（預設為 true）
//    */
//   set(key, value, preserveStructure = true) {
//     this.update({ [key]: value }, preserveStructure);
//   }

//   /**
//    * 取得單個環境變數
//    * @param {string} key - 變數名稱
//    * @param {string} defaultValue - 預設值（可選）
//    * @returns {string|null} 環境變數值
//    */
//   get(key, defaultValue = null) {
//     const envVars = this.read();
//     return envVars[key] || defaultValue;
//   }

//   /**
//    * 刪除環境變數
//    * @param {string|Array<string>} keys - 要刪除的變數名稱（可以是字串或陣列）
//    * @param {boolean} preserveStructure - 是否保留註解和檔案結構（預設為 true）
//    */
//   delete(keys, preserveStructure = true) {
//     const envVars = this.read();
//     const keysToDelete = Array.isArray(keys) ? keys : [keys];
    
//     keysToDelete.forEach(key => {
//       if (key in envVars) {
//         delete envVars[key];
//         console.log(`已刪除環境變數: ${key}`);
//       } else {
//         console.warn(`環境變數不存在: ${key}`);
//       }
//     });
    
//     this.write(envVars, preserveStructure);
//   }

//   /**
//    * 檢查環境變數是否存在
//    * @param {string} key - 變數名稱
//    * @returns {boolean} 是否存在
//    */
//   has(key) {
//     const envVars = this.read();
//     return key in envVars;
//   }

//   /**
//    * 列出所有環境變數
//    * @param {boolean} showValues - 是否顯示變數值（預設為 false，出於安全考量）
//    * @returns {Object} 環境變數列表
//    */
//   list(showValues = false) {
//     const envVars = this.read();
    
//     if (showValues) {
//       return envVars;
//     } else {
//       const keys = Object.keys(envVars);
//       const maskedVars = {};
//       keys.forEach(key => {
//         maskedVars[key] = '***';
//       });
//       return maskedVars;
//     }
//   }

//   /**
//    * 解析 .env 檔案內容（保留行結構）
//    * @param {string} content - 檔案內容
//    * @returns {Object} 解析結果，包含變數和行結構
//    */
//   parseEnvContent(content) {
//     const envVars = {};
//     const lines = content.split('\n');
//     const lineStructure = [];

//     lines.forEach((line, index) => {
//       const trimmedLine = line.trim();
      
//       // 處理空行
//       if (!trimmedLine) {
//         lineStructure.push({ type: 'empty', content: line });
//         return;
//       }

//       // 處理註解行
//       if (trimmedLine.startsWith('#')) {
//         lineStructure.push({ type: 'comment', content: line });
//         return;
//       }

//       // 尋找第一個等號
//       const equalIndex = trimmedLine.indexOf('=');
//       if (equalIndex === -1) {
//         console.warn(`第 ${index + 1} 行格式不正確，已跳過: ${line}`);
//         lineStructure.push({ type: 'invalid', content: line });
//         return;
//       }

//       const key = trimmedLine.substring(0, equalIndex).trim();
//       let value = trimmedLine.substring(equalIndex + 1).trim();

//       // 移除值兩邊的引號
//       if ((value.startsWith('"') && value.endsWith('"')) ||
//           (value.startsWith("'") && value.endsWith("'"))) {
//         value = value.slice(1, -1);
//       }

//       if (key) {
//         envVars[key] = value;
//         lineStructure.push({ 
//           type: 'variable', 
//           key: key, 
//           value: value,
//           content: line,
//           originalIndentation: line.match(/^\s*/)[0] // 保留原始縮排
//         });
//       }
//     });

//     // 將行結構儲存為實例屬性，供後續使用
//     this._lineStructure = lineStructure;
//     return envVars;
//   }

//   /**
//    * 將環境變數物件轉換為 .env 格式字串（保留註解和結構）
//    * @param {Object} envVars - 環境變數物件
//    * @param {boolean} preserveStructure - 是否保留原始檔案結構
//    * @returns {string} .env 格式字串
//    */
//   stringifyEnvVars(envVars, preserveStructure = true) {
//     // 如果沒有行結構資訊或不需要保留結構，使用簡單模式
//     if (!preserveStructure || !this._lineStructure) {
//       return this.stringifyEnvVarsSimple(envVars);
//     }

//     const lines = [];
//     const processedKeys = new Set();

//     // 重建原始檔案結構
//     this._lineStructure.forEach(lineInfo => {
//       switch (lineInfo.type) {
//         case 'empty':
//         case 'comment':
//         case 'invalid':
//           // 保留註解、空行和無效行
//           lines.push(lineInfo.content);
//           break;
          
//         case 'variable':
//           const key = lineInfo.key;
//           if (key in envVars) {
//             // 更新現有變數，保留縮排
//             const newValue = envVars[key];
//             const formattedValue = this.formatValue(newValue);
//             lines.push(`${lineInfo.originalIndentation}${key}=${formattedValue}`);
//             processedKeys.add(key);
//           } else {
//             // 變數已被刪除，跳過
//           }
//           break;
//       }
//     });

//     // 新增新的環境變數到檔案末尾
//     Object.entries(envVars).forEach(([key, value]) => {
//       if (!processedKeys.has(key)) {
//         const formattedValue = this.formatValue(value);
//         lines.push(`${key}=${formattedValue}`);
//       }
//     });

//     return lines.join('\n') + '\n';
//   }

//   /**
//    * 簡單的環境變數字串化（不保留結構）
//    * @param {Object} envVars - 環境變數物件
//    * @returns {string} .env 格式字串
//    */
//   stringifyEnvVarsSimple(envVars) {
//     const lines = [];
    
//     Object.entries(envVars).forEach(([key, value]) => {
//       const formattedValue = this.formatValue(value);
//       lines.push(`${key}=${formattedValue}`);
//     });
    
//     return lines.join('\n') + '\n';
//   }

//   /**
//    * 格式化環境變數值
//    * @param {string} value - 原始值
//    * @returns {string} 格式化後的值
//    */
//   formatValue(value) {
//     // 如果值包含空格或特殊字符，使用引號包圍
//     if (typeof value === 'string' && (
//       value.includes(' ') || 
//       value.includes('\n') || 
//       value.includes('\r') || 
//       value.includes('\t') ||
//       value.includes('#')
//     )) {
//       return `"${value}"`;
//     }
//     return value;
//   }

//   /**
//    * 備份當前的 .env 檔案
//    * @param {string} backupPath - 備份檔案路徑（可選）
//    * @returns {string} 備份檔案路徑
//    */
//   backup(backupPath) {
//     const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
//     const defaultBackupPath = `${this.envPath}.backup.${timestamp}`;
//     const finalBackupPath = backupPath || defaultBackupPath;

//     try {
//       if (fs.existsSync(this.envPath)) {
//         fs.copyFileSync(this.envPath, finalBackupPath);
//         console.log(`已備份 .env 檔案至: ${finalBackupPath}`);
//         return finalBackupPath;
//       } else {
//         console.warn('.env 檔案不存在，無法備份');
//         return null;
//       }
//     } catch (error) {
//       console.error('備份檔案時發生錯誤:', error.message);
//       throw error;
//     }
//   }
// }

// // 導出類別和便利函數
// module.exports = {
//   EnvManager,
  
//   // 便利函數，使用預設 .env 檔案
//   read: () => new EnvManager().read(),
//   write: (envVars, preserveStructure = true) => new EnvManager().write(envVars, preserveStructure),
//   update: (newVars, preserveStructure = true) => new EnvManager().update(newVars, preserveStructure),
//   set: (key, value, preserveStructure = true) => new EnvManager().set(key, value, preserveStructure),
//   get: (key, defaultValue) => new EnvManager().get(key, defaultValue),
//   delete: (keys, preserveStructure = true) => new EnvManager().delete(keys, preserveStructure),
//   has: (key) => new EnvManager().has(key),
//   list: (showValues) => new EnvManager().list(showValues),
//   backup: (backupPath) => new EnvManager().backup(backupPath),
  
//   // 工廠函數
//   create: (envPath) => new EnvManager(envPath)
// };


// V10
// const fs = require('fs');
// const path = require('path');

// class EnvManager {
//   constructor(envPath = '.env') {
//     this.envPath = path.resolve(envPath);
//   }

//   /**
//    * 讀取 .env 檔案並解析為物件
//    * @returns {Object} 環境變數物件
//    */
//   read() {
//     try {
//       if (!fs.existsSync(this.envPath)) {
//         console.warn(`警告: ${this.envPath} 檔案不存在，將返回空物件`);
//         return {};
//       }

//       const content = fs.readFileSync(this.envPath, 'utf8');
      
//       // 記錄原始檔案是否以換行符結尾
//       this._originalFileEndsWithNewline = content.endsWith('\n');
      
//       return this.parseEnvContent(content);
//     } catch (error) {
//       console.error('讀取 .env 檔案時發生錯誤:', error.message);
//       return {};
//     }
//   }

//   /**
//    * 將環境變數物件寫入 .env 檔案
//    * @param {Object} envVars - 環境變數物件
//    * @param {boolean} preserveStructure - 是否保留註解和檔案結構（預設為 true）
//    */
//   write(envVars, preserveStructure = true) {
//     try {
//       const content = this.stringifyEnvVars(envVars, preserveStructure);
//       fs.writeFileSync(this.envPath, content, 'utf8');
//       console.log(`成功寫入 ${this.envPath} 檔案`);
//     } catch (error) {
//       console.error('寫入 .env 檔案時發生錯誤:', error.message);
//       throw error;
//     }
//   }

//   /**
//    * 更新環境變數（覆蓋既有值，新增不存在的值）
//    * @param {Object} newVars - 要更新的環境變數物件
//    * @param {boolean} preserveStructure - 是否保留註解和檔案結構（預設為 true）
//    */
//   update(newVars, preserveStructure = true) {
//     const currentVars = this.read();
//     const updatedVars = { ...currentVars, ...newVars };
//     this.write(updatedVars, preserveStructure);
    
//     // 輸出變更資訊
//     const addedKeys = Object.keys(newVars).filter(key => !(key in currentVars));
//     const updatedKeys = Object.keys(newVars).filter(key => key in currentVars);
    
//     if (addedKeys.length > 0) {
//       console.log('新增的環境變數:', addedKeys.join(', '));
//     }
//     if (updatedKeys.length > 0) {
//       console.log('更新的環境變數:', updatedKeys.join(', '));
//     }
//   }

//   /**
//    * 設定單個環境變數
//    * @param {string} key - 變數名稱
//    * @param {string} value - 變數值
//    * @param {boolean} preserveStructure - 是否保留註解和檔案結構（預設為 true）
//    */
//   set(key, value, preserveStructure = true) {
//     this.update({ [key]: value }, preserveStructure);
//   }

//   /**
//    * 取得單個環境變數
//    * @param {string} key - 變數名稱
//    * @param {string} defaultValue - 預設值（可選）
//    * @returns {string|null} 環境變數值
//    */
//   get(key, defaultValue = null) {
//     const envVars = this.read();
//     return envVars[key] || defaultValue;
//   }

//   /**
//    * 刪除環境變數
//    * @param {string|Array<string>} keys - 要刪除的變數名稱（可以是字串或陣列）
//    * @param {boolean} preserveStructure - 是否保留註解和檔案結構（預設為 true）
//    */
//   delete(keys, preserveStructure = true) {
//     const envVars = this.read();
//     const keysToDelete = Array.isArray(keys) ? keys : [keys];
    
//     keysToDelete.forEach(key => {
//       if (key in envVars) {
//         delete envVars[key];
//         console.log(`已刪除環境變數: ${key}`);
//       } else {
//         console.warn(`環境變數不存在: ${key}`);
//       }
//     });
    
//     this.write(envVars, preserveStructure);
//   }

//   /**
//    * 檢查環境變數是否存在
//    * @param {string} key - 變數名稱
//    * @returns {boolean} 是否存在
//    */
//   has(key) {
//     const envVars = this.read();
//     return key in envVars;
//   }

//   /**
//    * 列出所有環境變數
//    * @param {boolean} showValues - 是否顯示變數值（預設為 false，出於安全考量）
//    * @returns {Object} 環境變數列表
//    */
//   list(showValues = false) {
//     const envVars = this.read();
    
//     if (showValues) {
//       return envVars;
//     } else {
//       const keys = Object.keys(envVars);
//       const maskedVars = {};
//       keys.forEach(key => {
//         maskedVars[key] = '***';
//       });
//       return maskedVars;
//     }
//   }

//   /**
//    * 解析 .env 檔案內容（保留行結構）
//    * @param {string} content - 檔案內容
//    * @returns {Object} 解析結果，包含變數和行結構
//    */
//   parseEnvContent(content) {
//     const envVars = {};
//     const lines = content.split('\n');
//     const lineStructure = [];

//     lines.forEach((line, index) => {
//       const trimmedLine = line.trim();
      
//       // 處理空行
//       if (!trimmedLine) {
//         lineStructure.push({ type: 'empty', content: line });
//         return;
//       }

//       // 處理註解行
//       if (trimmedLine.startsWith('#')) {
//         lineStructure.push({ type: 'comment', content: line });
//         return;
//       }

//       // 尋找第一個等號
//       const equalIndex = trimmedLine.indexOf('=');
//       if (equalIndex === -1) {
//         console.warn(`第 ${index + 1} 行格式不正確，已跳過: ${line}`);
//         lineStructure.push({ type: 'invalid', content: line });
//         return;
//       }

//       const key = trimmedLine.substring(0, equalIndex).trim();
//       let value = trimmedLine.substring(equalIndex + 1).trim();

//       // 移除值兩邊的引號
//       if ((value.startsWith('"') && value.endsWith('"')) ||
//           (value.startsWith("'") && value.endsWith("'"))) {
//         value = value.slice(1, -1);
//       }

//       if (key) {
//         envVars[key] = value;
//         lineStructure.push({ 
//           type: 'variable', 
//           key: key, 
//           value: value,
//           content: line,
//           originalIndentation: line.match(/^\s*/)[0] // 保留原始縮排
//         });
//       }
//     });

//     // 將行結構儲存為實例屬性，供後續使用
//     this._lineStructure = lineStructure;
//     return envVars;
//   }

//   /**
//    * 將環境變數物件轉換為 .env 格式字串（保留註解和結構）
//    * @param {Object} envVars - 環境變數物件
//    * @param {boolean} preserveStructure - 是否保留原始檔案結構
//    * @returns {string} .env 格式字串
//    */
//   stringifyEnvVars(envVars, preserveStructure = true) {
//     // 如果沒有行結構資訊或不需要保留結構，使用簡單模式
//     if (!preserveStructure || !this._lineStructure) {
//       return this.stringifyEnvVarsSimple(envVars);
//     }

//     const lines = [];
//     const processedKeys = new Set();

//     // 重建原始檔案結構
//     this._lineStructure.forEach(lineInfo => {
//       switch (lineInfo.type) {
//         case 'empty':
//         case 'comment':
//         case 'invalid':
//           // 保留註解、空行和無效行
//           lines.push(lineInfo.content);
//           break;
          
//         case 'variable':
//           const key = lineInfo.key;
//           if (key in envVars) {
//             // 更新現有變數，保留縮排
//             const newValue = envVars[key];
//             const formattedValue = this.formatValue(newValue);
//             lines.push(`${lineInfo.originalIndentation}${key}=${formattedValue}`);
//             processedKeys.add(key);
//           } else {
//             // 變數已被刪除，跳過
//           }
//           break;
//       }
//     });

//     // 新增新的環境變數到檔案末尾
//     Object.entries(envVars).forEach(([key, value]) => {
//       if (!processedKeys.has(key)) {
//         const formattedValue = this.formatValue(value);
//         lines.push(`${key}=${formattedValue}`);
//       }
//     });

//     // 檢查原始檔案是否以換行符結尾，決定是否需要添加
//     const result = lines.join('\n');
    
//     // 如果原始檔案有內容且以換行符結尾，或者是新檔案，則添加換行符
//     // 否則不添加，避免累積空行
//     if (this._originalFileEndsWithNewline === undefined) {
//       // 新檔案或第一次寫入，添加換行符
//       return result + '\n';
//     } else if (this._originalFileEndsWithNewline) {
//       // 原始檔案以換行符結尾，保持這個格式
//       return result + '\n';
//     } else {
//       // 原始檔案不以換行符結尾，保持這個格式
//       return result;
//     }
//   }

//   /**
//    * 簡單的環境變數字串化（不保留結構）
//    * @param {Object} envVars - 環境變數物件
//    * @returns {string} .env 格式字串
//    */
//   stringifyEnvVarsSimple(envVars) {
//     const lines = [];
    
//     Object.entries(envVars).forEach(([key, value]) => {
//       const formattedValue = this.formatValue(value);
//       lines.push(`${key}=${formattedValue}`);
//     });
    
//     // 簡單模式：如果有內容就以換行符結尾，空檔案則不添加
//     const result = lines.join('\n');
//     return lines.length > 0 ? result + '\n' : result;
//   }

//   /**
//    * 格式化環境變數值
//    * @param {string} value - 原始值
//    * @returns {string} 格式化後的值
//    */
//   formatValue(value) {
//     // 如果值包含空格或特殊字符，使用引號包圍
//     if (typeof value === 'string' && (
//       value.includes(' ') || 
//       value.includes('\n') || 
//       value.includes('\r') || 
//       value.includes('\t') ||
//       value.includes('#')
//     )) {
//       return `"${value}"`;
//     }
//     return value;
//   }

//   /**
//    * 備份當前的 .env 檔案
//    * @param {string} backupPath - 備份檔案路徑（可選）
//    * @returns {string} 備份檔案路徑
//    */
//   backup(backupPath) {
//     const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
//     const defaultBackupPath = `${this.envPath}.backup.${timestamp}`;
//     const finalBackupPath = backupPath || defaultBackupPath;

//     try {
//       if (fs.existsSync(this.envPath)) {
//         fs.copyFileSync(this.envPath, finalBackupPath);
//         console.log(`已備份 .env 檔案至: ${finalBackupPath}`);
//         return finalBackupPath;
//       } else {
//         console.warn('.env 檔案不存在，無法備份');
//         return null;
//       }
//     } catch (error) {
//       console.error('備份檔案時發生錯誤:', error.message);
//       throw error;
//     }
//   }
// }

// // 導出類別和便利函數
// module.exports = {
//   EnvManager,
  
//   // 便利函數，使用預設 .env 檔案
//   read: () => new EnvManager().read(),
//   write: (envVars, preserveStructure = true) => new EnvManager().write(envVars, preserveStructure),
//   update: (newVars, preserveStructure = true) => new EnvManager().update(newVars, preserveStructure),
//   set: (key, value, preserveStructure = true) => new EnvManager().set(key, value, preserveStructure),
//   get: (key, defaultValue) => new EnvManager().get(key, defaultValue),
//   delete: (keys, preserveStructure = true) => new EnvManager().delete(keys, preserveStructure),
//   has: (key) => new EnvManager().has(key),
//   list: (showValues) => new EnvManager().list(showValues),
//   backup: (backupPath) => new EnvManager().backup(backupPath),
  
//   // 工廠函數
//   create: (envPath) => new EnvManager(envPath)
// };


// V12
const fs = require('fs');
const path = require('path');

class EnvManager {
  constructor(envPath = '.env') {
    this.envPath = path.resolve(envPath);
  }

  /**
   * 讀取 .env 檔案並解析為物件
   * @returns {Object} 環境變數物件
   */
  read() {
    try {
      if (!fs.existsSync(this.envPath)) {
        console.warn(`警告: ${this.envPath} 檔案不存在，將返回空物件`);
        this._originalFileEndsWithNewline = false;
        this._lineStructure = [];
        return {};
      }

      const content = fs.readFileSync(this.envPath, 'utf8');
      
      // 記錄原始檔案是否以換行符結尾
      this._originalFileEndsWithNewline = content.endsWith('\n');
      // 記錄原始檔案的完整內容（用於保持精確格式）
      this._originalContent = content;
      
      return this.parseEnvContent(content);
    } catch (error) {
      console.error('讀取 .env 檔案時發生錯誤:', error.message);
      return {};
    }
  }

  /**
   * 將環境變數物件寫入 .env 檔案
   * @param {Object} envVars - 環境變數物件
   * @param {boolean} preserveStructure - 是否保留註解和檔案結構（預設為 true）
   */
  write(envVars, preserveStructure = true) {
    try {
      const content = this.stringifyEnvVars(envVars, preserveStructure);
      fs.writeFileSync(this.envPath, content, 'utf8');
      console.log(`成功寫入 ${this.envPath} 檔案`);
    } catch (error) {
      console.error('寫入 .env 檔案時發生錯誤:', error.message);
      throw error;
    }
  }

  /**
   * 更新環境變數（覆蓋既有值，新增不存在的值）
   * @param {Object} newVars - 要更新的環境變數物件
   * @param {boolean} preserveStructure - 是否保留註解和檔案結構（預設為 true）
   */
  update(newVars, preserveStructure = true) {
    const currentVars = this.read();
    const updatedVars = { ...currentVars, ...newVars };
    this.write(updatedVars, preserveStructure);
    
    // 輸出變更資訊
    const addedKeys = Object.keys(newVars).filter(key => !(key in currentVars));
    const updatedKeys = Object.keys(newVars).filter(key => key in currentVars);
    
    if (addedKeys.length > 0) {
      console.log('新增的環境變數:', addedKeys.join(', '));
    }
    if (updatedKeys.length > 0) {
      console.log('更新的環境變數:', updatedKeys.join(', '));
    }
  }

  /**
   * 設定單個環境變數
   * @param {string} key - 變數名稱
   * @param {string} value - 變數值
   * @param {boolean} preserveStructure - 是否保留註解和檔案結構（預設為 true）
   */
  set(key, value, preserveStructure = true) {
    this.update({ [key]: value }, preserveStructure);
  }

  /**
   * 取得單個環境變數
   * @param {string} key - 變數名稱
   * @param {string} defaultValue - 預設值（可選）
   * @returns {string|null} 環境變數值
   */
  get(key, defaultValue = null) {
    const envVars = this.read();
    return envVars[key] || defaultValue;
  }

  /**
   * 刪除環境變數
   * @param {string|Array<string>} keys - 要刪除的變數名稱（可以是字串或陣列）
   * @param {boolean} preserveStructure - 是否保留註解和檔案結構（預設為 true）
   */
  delete(keys, preserveStructure = true) {
    const envVars = this.read();
    const keysToDelete = Array.isArray(keys) ? keys : [keys];
    
    keysToDelete.forEach(key => {
      if (key in envVars) {
        delete envVars[key];
        console.log(`已刪除環境變數: ${key}`);
      } else {
        console.warn(`環境變數不存在: ${key}`);
      }
    });
    
    this.write(envVars, preserveStructure);
  }

  /**
   * 檢查環境變數是否存在
   * @param {string} key - 變數名稱
   * @returns {boolean} 是否存在
   */
  has(key) {
    const envVars = this.read();
    return key in envVars;
  }

  /**
   * 列出所有環境變數
   * @param {boolean} showValues - 是否顯示變數值（預設為 false，出於安全考量）
   * @returns {Object} 環境變數列表
   */
  list(showValues = false) {
    const envVars = this.read();
    
    if (showValues) {
      return envVars;
    } else {
      const keys = Object.keys(envVars);
      const maskedVars = {};
      keys.forEach(key => {
        maskedVars[key] = '***';
      });
      return maskedVars;
    }
  }

  /**
   * 解析 .env 檔案內容（保留行結構）
   * @param {string} content - 檔案內容
   * @returns {Object} 解析結果，包含變數和行結構
   */
  parseEnvContent(content) {
    const envVars = {};
    const lines = content.split('\n');
    const lineStructure = [];

    lines.forEach((line, index) => {
      const trimmedLine = line.trim();
      
      // 處理空行
      if (!trimmedLine) {
        lineStructure.push({ type: 'empty', content: line });
        return;
      }

      // 處理註解行
      if (trimmedLine.startsWith('#')) {
        lineStructure.push({ type: 'comment', content: line });
        return;
      }

      // 尋找第一個等號
      const equalIndex = trimmedLine.indexOf('=');
      if (equalIndex === -1) {
        console.warn(`第 ${index + 1} 行格式不正確，已跳過: ${line}`);
        lineStructure.push({ type: 'invalid', content: line });
        return;
      }

      const key = trimmedLine.substring(0, equalIndex).trim();
      let value = trimmedLine.substring(equalIndex + 1).trim();

      // 移除值兩邊的引號
      if ((value.startsWith('"') && value.endsWith('"')) ||
          (value.startsWith("'") && value.endsWith("'"))) {
        value = value.slice(1, -1);
      }

      if (key) {
        envVars[key] = value;
        lineStructure.push({ 
          type: 'variable', 
          key: key, 
          value: value,
          content: line,
          originalIndentation: line.match(/^\s*/)[0] // 保留原始縮排
        });
      }
    });

    // 將行結構儲存為實例屬性，供後續使用
    this._lineStructure = lineStructure;
    return envVars;
  }

  /**
   * 將環境變數物件轉換為 .env 格式字串（保留註解和結構）
   * @param {Object} envVars - 環境變數物件
   * @param {boolean} preserveStructure - 是否保留原始檔案結構
   * @returns {string} .env 格式字串
   */
  stringifyEnvVars(envVars, preserveStructure = true) {
    // 如果沒有行結構資訊或不需要保留結構，使用簡單模式
    if (!preserveStructure || !this._lineStructure) {
      return this.stringifyEnvVarsSimple(envVars);
    }

    const lines = [];
    const processedKeys = new Set();
    let hasNewVariables = false;

    // 重建原始檔案結構，完全按照原來的行順序
    this._lineStructure.forEach((lineInfo, index) => {
      switch (lineInfo.type) {
        case 'empty':
        case 'comment':
        case 'invalid':
          // 完全保留註解、空行和無效行的原始內容
          lines.push(lineInfo.content);
          break;
          
        case 'variable':
          const key = lineInfo.key;
          if (key in envVars) {
            // 更新現有變數，保留原始格式和縮排
            const newValue = envVars[key];
            const formattedValue = this.formatValue(newValue);
            lines.push(`${lineInfo.originalIndentation}${key}=${formattedValue}`);
            processedKeys.add(key);
          } else {
            // 變數已被刪除，跳過這一行
            // 不添加任何內容，讓這一行消失
          }
          break;
      }
    });

    // 檢查是否有新的環境變數需要添加
    const newVariables = Object.entries(envVars).filter(([key]) => !processedKeys.has(key));
    
    if (newVariables.length > 0) {
      hasNewVariables = true;
      
      // 如果原始檔案最後一行不是空行，且檔案不是以換行符結尾，
      // 並且最後一行有內容，則需要先添加換行
      const lastLine = this._lineStructure[this._lineStructure.length - 1];
      const needSeparator = lastLine && 
                           lastLine.type !== 'empty' && 
                           !this._originalFileEndsWithNewline;
      
      if (needSeparator) {
        // 在新變數前添加換行，但這不會改變原有結構
      }
      
      // 添加新的環境變數
      newVariables.forEach(([key, value]) => {
        const formattedValue = this.formatValue(value);
        lines.push(`${key}=${formattedValue}`);
      });
    }

    // 重組檔案內容
    let result = lines.join('\n');
    
    // 精確控制檔案結尾：
    // 1. 如果沒有新增變數，完全保持原始檔案的結尾格式
    // 2. 如果有新增變數，則根據原始檔案是否以換行符結尾來決定
    if (!hasNewVariables) {
      // 沒有新增變數，完全保持原始格式
      if (this._originalFileEndsWithNewline && !result.endsWith('\n')) {
        result += '\n';
      } else if (!this._originalFileEndsWithNewline && result.endsWith('\n')) {
        result = result.slice(0, -1);
      }
    } else {
      // 有新增變數，保持原始檔案的換行符習慣
      if (this._originalFileEndsWithNewline && !result.endsWith('\n')) {
        result += '\n';
      } else if (!this._originalFileEndsWithNewline && result.endsWith('\n')) {
        result = result.slice(0, -1);
      }
    }
    
    return result;
  }

  /**
   * 簡單的環境變數字串化（不保留結構）
   * @param {Object} envVars - 環境變數物件
   * @returns {string} .env 格式字串
   */
  stringifyEnvVarsSimple(envVars) {
    const lines = [];
    
    Object.entries(envVars).forEach(([key, value]) => {
      const formattedValue = this.formatValue(value);
      lines.push(`${key}=${formattedValue}`);
    });
    
    // 簡單模式：如果有內容就以換行符結尾，空檔案則不添加
    const result = lines.join('\n');
    return lines.length > 0 ? result + '\n' : result;
  }

  /**
   * 格式化環境變數值
   * @param {string} value - 原始值
   * @returns {string} 格式化後的值
   */
  formatValue(value) {
    // 如果值包含空格或特殊字符，使用引號包圍
    if (typeof value === 'string' && (
      value.includes(' ') || 
      value.includes('\n') || 
      value.includes('\r') || 
      value.includes('\t') ||
      value.includes('#')
    )) {
      return `"${value}"`;
    }
    return value;
  }

  /**
   * 備份當前的 .env 檔案
   * @param {string} backupPath - 備份檔案路徑（可選）
   * @returns {string} 備份檔案路徑
   */
  backup(backupPath) {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const defaultBackupPath = `${this.envPath}.backup.${timestamp}`;
    const finalBackupPath = backupPath || defaultBackupPath;

    try {
      if (fs.existsSync(this.envPath)) {
        fs.copyFileSync(this.envPath, finalBackupPath);
        console.log(`已備份 .env 檔案至: ${finalBackupPath}`);
        return finalBackupPath;
      } else {
        console.warn('.env 檔案不存在，無法備份');
        return null;
      }
    } catch (error) {
      console.error('備份檔案時發生錯誤:', error.message);
      throw error;
    }
  }
}

// 導出類別和便利函數
module.exports = {
  EnvManager,
  
  // 便利函數，使用預設 .env 檔案
  read: () => new EnvManager().read(),
  write: (envVars, preserveStructure = true) => new EnvManager().write(envVars, preserveStructure),
  update: (newVars, preserveStructure = true) => new EnvManager().update(newVars, preserveStructure),
  set: (key, value, preserveStructure = true) => new EnvManager().set(key, value, preserveStructure),
  get: (key, defaultValue) => new EnvManager().get(key, defaultValue),
  delete: (keys, preserveStructure = true) => new EnvManager().delete(keys, preserveStructure),
  has: (key) => new EnvManager().has(key),
  list: (showValues) => new EnvManager().list(showValues),
  backup: (backupPath) => new EnvManager().backup(backupPath),
  
  // 工廠函數
  create: (envPath) => new EnvManager(envPath)
};