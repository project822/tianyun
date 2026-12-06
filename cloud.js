import {initializeApp} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js';
import {getAuth,onAuthStateChanged,signInAnonymously,signInWithEmailAndPassword,signOut} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js';
import {getFirestore,doc,getDoc,setDoc,serverTimestamp,runTransaction,collection,getDocs,collectionGroup} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js';
const app=initializeApp({apiKey:"AIzaSyBdul2ULRGNI5rihna8gcGdyHS_EWhNUe4",authDomain:"tianyun-9f56b.firebaseapp.com",projectId:"tianyun-9f56b",storageBucket:"tianyun-9f56b.firebasestorage.app",messagingSenderId:"54316682761",appId:"1:54316682761:web:8745cf20fe9be6fdfef2d8"});
const auth=getAuth(app),db=getFirestore(app),admin='YTQjlGbc9AhAASsToEwFcv4mzn12';
const ready=new Promise((resolve,reject)=>{const off=onAuthStateChanged(auth,u=>{off();resolve(u)},reject)});
const day=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Taipei',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const profile=u=>doc(db,'users',u.uid);
const ref=(u,d)=>doc(db,'users',u.uid,'fortunes',d);
const convert=x=>({date:x.date,topic:x.topic,index:x.fortuneId-1});
const fail=e=>{console.error(e);const s=document.getElementById('status')||document.getElementById('cloudStatus');if(s)s.textContent='操作失敗：'+(e.code||e.message)+'，請重試或確認 Firebase 設定。';};
async function user(){let u=await ready;if(!u){location.replace('index.html');return null}if(u.uid===admin){location.replace('admin.html');return null}const s=await getDoc(profile(u));if(!s.exists()){location.replace('index.html');return null}await setDoc(profile(u),{lastActive:serverTimestamp()},{merge:true});return u;}
window.cloud={ready,auth,db,admin,day,user,ref,convert,fail,profile,getDoc,setDoc,serverTimestamp,runTransaction,collection,getDocs,collectionGroup,signInAnonymously,signInWithEmailAndPassword,signOut};

ready.then(async u=>{if(!u||u.uid===admin)return;const s=await getDoc(profile(u));if(s.exists())document.querySelectorAll("[data-member]").forEach(a=>a.hidden=false);}).catch(fail);
