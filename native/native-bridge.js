import { initNwNativeNotifications } from './native-notifications.js';
window.NWNativeReady = initNwNativeNotifications().catch(error => {
  console.warn('Native notifications bridge unavailable', error);
  return { native: false, error: String(error) };
});
