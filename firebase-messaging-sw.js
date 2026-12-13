importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyDOAL7wHJ7okNuk_Pc5ER7M76DYfiziq98",
  authDomain: "chat-moderador.firebaseapp.com",
  databaseURL: "https://chat-moderador-default-rtdb.firebaseio.com",
  projectId: "chat-moderador",
  storageBucket: "chat-moderador.firebasestorage.app",
  messagingSenderId: "1029669158427",
  appId: "1:1029669158427:web:7db2a9933c6cda025842be"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  self.registration.showNotification(payload.notification.title, {
    body: payload.notification.body,
    icon: "icon-512.png"
  });
});