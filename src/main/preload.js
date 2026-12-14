const { contextBridge } = require('electron');

contextBridge.exposeInMainWorld('bbb', {
  platform: process.platform,
  versions: {
    node: process.versions.node,
    chrome: process.versions.chrome,
    electron: process.versions.electron,
  },
});
