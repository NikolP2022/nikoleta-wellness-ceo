import { LocalNotifications } from 'https://esm.sh/@capacitor/local-notifications@8.0.0';
import { Capacitor } from 'https://esm.sh/@capacitor/core@8.0.0';

function stableId(value) {
  let hash = 2166136261;
  for (const char of String(value)) {
    hash ^= char.charCodeAt(0);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0) % 2147483647 || 1;
}

export async function initNwNativeNotifications() {
  if (!Capacitor.isNativePlatform() || Capacitor.getPlatform() !== 'android') {
    return { native: false };
  }

  const CHANNEL_ID = 'nwceo-reminders';
  async function ensureChannel() {
    try {
      await LocalNotifications.createChannel({
        id: CHANNEL_ID,
        name: 'Υπενθυμίσεις Nikoleta Wellness CEO',
        description: 'Προσωπικές υπενθυμίσεις και ραντεβού',
        importance: 5,
        visibility: 1,
        vibration: true,
        sound: 'herbalife_bounce'
      });
    } catch (e) { console.warn('Notification channel setup', e); }
  }

  await ensureChannel();

  async function ensurePermission(prompt = false) {
    let permission = await LocalNotifications.checkPermissions();
    if (permission.display !== 'granted' && prompt) {
      permission = await LocalNotifications.requestPermissions();
    }
    return permission.display === 'granted';
  }

  async function schedule(items) {
    if (!(await ensurePermission(false))) return { scheduled: 0, permission: false };
    const now = Date.now();
    const notifications = (items || [])
      .filter(item => item && item.id && item.notify_at && new Date(item.notify_at).getTime() > now)
      .map(item => ({
        id: stableId(item.id),
        title: item.title || 'Nikoleta Wellness CEO',
        body: item.body || 'Έχεις μια υπενθύμιση.',
        channelId: CHANNEL_ID,
        schedule: { at: new Date(item.notify_at), allowWhileIdle: true },
        extra: { scheduledNotificationId: item.id }
      }));
    if (notifications.length) await LocalNotifications.schedule({ notifications });
    return { scheduled: notifications.length, permission: true };
  }

  window.NWNativeNotifications = {
    requestPermission: () => ensurePermission(true),
    schedule,
    cancel: async ids => {
      if (!ids?.length) return;
      await LocalNotifications.cancel({ notifications: ids.map(id => ({ id: stableId(id) })) });
    },
    test: async () => {
      if (!(await ensurePermission(true))) return false;
      await LocalNotifications.schedule({ notifications: [{
        id: 2147483000,
        title: 'Nikoleta Wellness CEO',
        body: 'Δοκιμαστική ηχητική ειδοποίηση.',
        channelId: CHANNEL_ID,
        schedule: { at: new Date(Date.now() + 5000), allowWhileIdle: true }
      }] });
      return true;
    }
  };
  return { native: true };
}
