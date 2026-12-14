// ตั้งค่า Firebase ที่ใช้ร่วมกันทั้ง index.html (หน้าล็อกอิน) และ app.html (แอปติว)
//
// 1) วางค่า firebaseConfig ของโปรเจกต์คุณ
//    (Firebase Console → Project settings → Your apps → Web app → Config)
// 2) เวอร์ชัน SDK ด้านล่างคือ 13.1.0 ถ้าสนิปเป็ตในคอนโซลของคุณระบุเลขใหม่กว่า
//    ให้ค้นหา 13.1.0 ในไฟล์นี้แล้วแทนที่ทุกจุดด้วยเลขเดียวกัน

import { initializeApp } from "https://www.gstatic.com/firebasejs/13.1.0/firebase-app.js";
import {
  getAuth, onAuthStateChanged, signOut, GoogleAuthProvider, signInWithPopup,
  signInWithEmailAndPassword, createUserWithEmailAndPassword, sendPasswordResetEmail
} from "https://www.gstatic.com/firebasejs/13.1.0/firebase-auth.js";
import { getFirestore, doc, getDoc, setDoc } from "https://www.gstatic.com/firebasejs/13.1.0/firebase-firestore.js";

export const firebaseConfig = {
  apiKey: "AIzaSyCKvP2o97urbnmintOOfHy1BL5uePJKg2M",
  authDomain: "chuaykruduay-d74b5.firebaseapp.com",
  projectId: "chuaykruduay-d74b5",
  appId: "1:234527092042:web:362a5e3e85b691316f25b3"
};

// ยังไม่ได้ใส่ค่าจริง → หน้าล็อกอินจะแจ้งเตือน และแอปจะทำงานแบบแขกไปก่อน
export const configured = !/^YOUR_/.test(firebaseConfig.apiKey);

const app = configured ? initializeApp(firebaseConfig) : null;
export const auth = app ? getAuth(app) : null;
export const db = app ? getFirestore(app) : null;

export {
  onAuthStateChanged, signOut, GoogleAuthProvider, signInWithPopup,
  signInWithEmailAndPassword, createUserWithEmailAndPassword, sendPasswordResetEmail,
  doc, getDoc, setDoc
};
