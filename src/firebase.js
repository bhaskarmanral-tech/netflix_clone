// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut
} from "firebase/auth";
import {
  getFirestore,
  addDoc,
  collection
} from "firebase/firestore";
import { toast } from "react-toastify";

const firebaseConfig = {
  apiKey: "AIzaSyD7FyhkeXRIuv2HmG1R8dKAkoIglytLs2w",
  authDomain: "netflixclone-a0c61.firebaseapp.com",
  projectId: "netflixclone-a0c61",
  storageBucket: "netflixclone-a0c61.firebasestorage.app",
  messagingSenderId: "698937429721",
  appId: "1:698937429721:web:613b312cf1e3d6c4d2b8c8"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db=getFirestore(app);

const signup=async(email,password)=>{
    try{
        const res=await createUserWithEmailAndPassword(auth,email,password);
        const user=res.user;
        await addDoc(collection(db,"users"),{
            uid:user.uid,
            authProvider:"local",
            email,
        })
    }
    catch(error){
        console.log(error);
        toast.error(error.code.split("/")[1].split("-").join(" "));
    }
}

const login=async(email,password)=>{
        try{
            await signInWithEmailAndPassword(auth,email,password);
                
        }catch(error){
            console.log(error);
            toast.error(error.code.split("/")[1].split("-").join(" "))
        }
    }

const logout=()=>{
        signOut(auth);
    }

export {auth,db,login,signup,logout};