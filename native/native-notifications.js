import { LocalNotifications } from '@capacitor/local-notifications';
import { Capacitor } from '@capacitor/core';

const CHANNELS = {
  default: 'nwceo-reminders-default',
  herbalife: 'nwceo-reminders-herbalife'
};

function stableId(value) {
  let hash = 2166136261;
  for (const char of String(value)) { hash ^= char.charCodeAt(0); hash = Math.imul(hash, 16777619); }
  return (hash >>> 0) % 2147483647 || 1;
}

export async function initNwNativeNotifications() {
  if (!Capacitor.isNativePlatform() || Capacitor.getPlatform() !== 'android') return { native: false };

  async function createChannels() {
    await LocalNotifications.createChannel({
      id: CHANNELS.default, name: 'Υπενθυμίσεις',
      description: 'Υπενθυμίσεις και ραντεβού Nikoleta Wellness CEO',
      importance: 5, visibility: 1, vibration: true
    });
    // The MP3 must exist at android/app/src/main/res/raw/herbalife_bounce.mp3.
    // Android locks a channel's sound after its first creation; use a distinct channel.
    try {
      await LocalNotifications.createChannel({
        id: CHANNELS.herbalife, name: 'Υπενθυμίσεις Herbalife Bounce',
        description: 'Προσωπικός ήχος ειδοποιήσεων',
        importance: 5, visibility: 1, vibration: true,
        sound: 'herbalife_bounce'
      });
      return true;
    } catch (error) {
      console.warn('Herbalife Bounce channel unavailable; using default sound.', error);
      return false;
    }
  }

  const customSoundAvailable = await createChannels().catch(error => {
    console.warn('Notification channels unavailable', error);
    return false;
  });

  async function ensurePermission(prompt = false) {
    let permission = await LocalNotifications.checkPermissions();
    if (permission.display !== 'granted' && prompt) permission = await LocalNotifications.requestPermissions();
    return permission.display === 'granted';
  }

  async function schedule(items, options = {}) {
    if (!(await ensurePermission(false))) return { scheduled: 0, permission: false };
    const now = Date.now();
    const channelId = (options.sound !== 'default' && customSoundAvailable) ? CHANNELS.herbalife : CHANNELS.default;
    const notifications = (items || [])
      .filter(item => item && item.id && item.notify_at && new Date(item.notify_at).getTime() > now)
      .map(item => ({
        id: stableId(item.id), title: item.title || 'Nikoleta Wellness CEO',
        body: item.body || 'Έχεις μια υπενθύμιση.', channelId,
        schedule: { at: new Date(item.notify_at), allowWhileIdle: true },
        extra: { scheduledNotificationId: item.id }
      }));
    if (notifications.length) await LocalNotifications.schedule({ notifications });
    return { scheduled: notifications.length, permission: true, customSoundAvailable };
  }

  window.NWNativeNotifications = {
    requestPermission: () => ensurePermission(true),
    schedule,
    cancel: async ids => {
      if (ids?.length) await LocalNotifications.cancel({ notifications: ids.map(id => ({ id: stableId(id) })) });
    },
    test: async (sound = 'herbalife') => {
      if (!(await ensurePermission(true))) return false;
      const channelId = sound !== 'default' && customSoundAvailable ? CHANNELS.herbalife : CHANNELS.default;
      await LocalNotifications.schedule({ notifications: [{
        id: 2147483000, title: 'Nikoleta Wellness CEO',
        body: sound === 'herbalife' ? 'Δοκιμή Herbalife Bounce.' : 'Δοκιμαστική ηχητική ειδοποίηση.',
        channelId, schedule: { at: new Date(Date.now() + 5000), allowWhileIdle: true }
      }] });
      return { scheduled: true, customSoundAvailable };
    },
    getSoundOptions: () => ({ default: true, herbalife: customSoundAvailable })
  };
  return { native: true, customSoundAvailable };
}
