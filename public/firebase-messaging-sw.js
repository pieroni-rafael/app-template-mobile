// This file is used by Firebase Messaging to handle background notifications
importScripts('https://www.gstatic.com/firebasejs/9.0.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.0.0/firebase-messaging-compat.js');

// Firebase configuration - will be replaced with actual values at build time
const firebaseConfig = {
  apiKey: self.FIREBASE_API_KEY || "placeholder-api-key",
  authDomain: self.FIREBASE_AUTH_DOMAIN || "placeholder-auth-domain",
  projectId: self.FIREBASE_PROJECT_ID || "placeholder-project-id",
  storageBucket: self.FIREBASE_STORAGE_BUCKET || "placeholder-storage-bucket",
  messagingSenderId: self.FIREBASE_MESSAGING_SENDER_ID || "placeholder-messaging-sender-id",
  appId: self.FIREBASE_APP_ID || "placeholder-app-id"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const messaging = firebase.messaging();

// Handle background messages
messaging.onBackgroundMessage((payload) => {
  console.log('[firebase-messaging-sw.js] Received background message ', payload);
  
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: '/pwa-192x192.png',
    badge: '/badge-128x128.png',
    data: payload.data,
    vibrate: [200, 100, 200]
  };
  
  self.registration.showNotification(notificationTitle, notificationOptions);
});

// Handle notification click
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  
  // This looks to see if the current is already open and focuses if it is
  event.waitUntil(
    clients.matchAll({
      type: "window"
    })
    .then((clientList) => {
      for (const client of clientList) {
        if (client.url === '/' && 'focus' in client)
          return client.focus();
      }
      if (clients.openWindow)
        return clients.openWindow('/');
    })
  );
});
