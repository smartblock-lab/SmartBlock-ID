/* SmartBlock 1.4.1 – scoped FCM worker; no session or finance cache. */
'use strict';
importScripts('https://www.gstatic.com/firebasejs/12.9.0/firebase-app-compat.js','https://www.gstatic.com/firebasejs/12.9.0/firebase-messaging-compat.js');
firebase.initializeApp({"apiKey":"AIzaSyBtWIsUHB9nK63cgJVjb-mnHT7_8AoTWh4","authDomain":"smartblock-id.firebaseapp.com","projectId":"smartblock-id","storageBucket":"smartblock-id.firebasestorage.app","messagingSenderId":"557729819513","appId":"1:557729819513:web:152c10d7b9fd49e1c05da8"});
firebase.messaging();
// Notifications contain a fixed server-provided HTTPS link. The FCM SDK handles
// background display & notificationclick; no separate showNotification call
// (would duplicate the notification). No fetch/offline cache or user data here.
