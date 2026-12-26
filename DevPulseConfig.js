import { NativeModules, Platform } from 'react-native';
import { createDevToolsClient } from '@devpulse-tools/client';

// Simulator uses `localhost`; physical devices auto-use your machine's LAN IP from Metro.
const resolvePackagerHost = () => {
  const scriptURL = NativeModules.SourceCode?.scriptURL;
  if (typeof scriptURL === 'string') {
    const match = scriptURL.match(/^https?:\/\/([^:/?#]+)/i);
    if (match && match[1]) return match[1];
  }
  return 'localhost';
};

// Optional: uses `react-native-device-info` if already installed in your project.
const resolveDeviceName = () => {
  try {
    const DeviceInfo = require('react-native-device-info');
    const model = DeviceInfo.getModel?.() ?? DeviceInfo.default?.getModel?.();
    if (model) return model;
  } catch {
    // Fallback when react-native-device-info is not installed.
  }
  return Platform.OS === 'ios' ? 'iOS Device' : 'Android Device';
};

export const devtools = createDevToolsClient({
  appName: 'MyApp',
  deviceName: resolveDeviceName(),
  platform: Platform.OS,
  osVersion: String(Platform.Version ?? ''),
  host: resolvePackagerHost(),
  port: 9091,
  ignoreUrls: [/:8081\/(symbolicate|logs|status|message|hot)/i],
});

devtools.start();
