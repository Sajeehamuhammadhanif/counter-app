// Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
  import { getDatabase, ref, set, onValue } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-database.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyCd2K5B5SDIGmCqelNBRqWQuicU1ydWcvs",
    authDomain: "cart-9562d.firebaseapp.com",
    databaseURL: "https://cart-9562d-default-rtdb.firebaseio.com",
    projectId: "cart-9562d",
    storageBucket: "cart-9562d.firebasestorage.app",
    messagingSenderId: "115504815697",
    appId: "1:115504815697:web:83a417baef2caafd5be270",
    measurementId: "G-57ZKSPBF5P"
  };
  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const db = getDatabase(app);
  const counterRef = ref(db, "counter");

  function updateCounter(value){
    set(counterRef, value);
  }
  document.getElementById('increment').addEventListener('click',()=>{
    let counter = Number(document.getElementById('counter').innerHTML);
    updateCounter(counter + 1);
  })
  document.getElementById('decrement').addEventListener('click',()=>{
    let counter = Number(document.getElementById('counter').innerHTML);
    updateCounter(counter - 1);
  })
  onValue(counterRef,function(snapshot){
    document.getElementById('counter').innerText=snapshot.val();
  });


