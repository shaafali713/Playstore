// Import the Firebase scripts
importScripts('https://www.gstatic.com/firebasejs/9.6.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.6.0/firebase-messaging-compat.js');

// Initialize the Firebase app in the service worker
firebase.initializeApp({
    apiKey: "AIzaSyBNcZOPVPQolZUBSP_UV7-xHinQU4Ru134",
    authDomain: "playstore2-f3514.firebaseapp.com",
    projectId: "playstore2-f3514",
    storageBucket: "playstore2-f3514.appspot.com",
    messagingSenderId: "910304162340",
    appId: "1:910304162340:web:a1c4a438964639e2e71eb1",
    measurementId: "G-FTG2BLPE5L"
});

// Retrieve Firebase Messaging instance
const messaging = firebase.messaging();

// Handle background messages
messaging.onBackgroundMessage((payload) => {
    console.log('[firebase-messaging-sw.js] Received background message ', payload);
    
    // Customize notification here
    const notificationTitle = payload.notification.title || "New Message from Edirear";
    const notificationOptions = {
        body: payload.notification.body || "You have a new message from Edirear",
        icon: payload.notification.icon || "https://www.gstatic.com/android/market_images/web/play_prism_hlock_2x.png",
        data: payload.data || { url: "https://shaafali713.github.io/Edirear" }
    };

    self.registration.showNotification(notificationTitle, notificationOptions);
});

// Handle notification clicks
self.addEventListener('notificationclick', function(event) {
    console.log('Notification clicked');
    event.notification.close();
    
    // This looks to see if the current is already open and focuses if it is
    event.waitUntil(
        clients.matchAll({
            type: "window"
        }).then(function(clientList) {
            for (let i = 0; i < clientList.length; i++) {
                const client = clientList[i];
                if (client.url === event.notification.data.url && 'focus' in client) {
                    return client.focus();
                }
            }
            if (clients.openWindow) {
                return clients.openWindow(event.notification.data.url);
            }
        })
    );
});