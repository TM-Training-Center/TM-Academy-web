import { initializeApp } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-app.js";
      import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-analytics.js";

      const firebaseConfig = {
        apiKey: "AIzaSyCftF6eqUrsUzEV7LjF4V1ropN4P2RAzaE",
        authDomain: "tm-academy-35313.firebaseapp.com",
        projectId: "tm-academy-35313",
        storageBucket: "tm-academy-35313.firebasestorage.app",
        messagingSenderId: "905132453010",
        appId: "1:905132453010:web:90d0bf5f2663c063d64a4b",
        measurementId: "G-LRNT2WDWGG"
      };

      const app = initializeApp(firebaseConfig);
      const analytics = getAnalytics(app);
