import {initializeApp} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {getFirestore,collection,addDoc,serverTimestamp} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
const app=initializeApp({
  apiKey: "AIzaSyAeVi1y8Yxd2ULum2o6OP3zc98LeaSypfg",
  authDomain: "step-english-ec52b.firebaseapp.com",
  projectId: "step-english-ec52b",
  storageBucket: "step-english-ec52b.firebasestorage.app",
  messagingSenderId: "343410596973",
  appId: "1:343410596973:web:4ed8bf9396ee7d4280b364"
});
const db=getFirestore(app);
window.saveResult=async rec=>{
  try{await addDoc(collection(db,"results"),{...rec,ts:serverTimestamp(),v:1});return true}
  catch(e){
    console.error(e);
    const b=document.createElement("div");
    b.textContent="خطأ الحفظ: "+(e.code||e.message);
    b.style="position:fixed;bottom:0;left:0;right:0;background:#c93a3a;color:#fff;padding:10px;z-index:9;direction:ltr;font:14px sans-serif";
    document.body.appendChild(b);
    return false}
};
