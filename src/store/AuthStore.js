// import { create } from "zustand";
// import {auth} from "../firebaseConfig"
// import {
//   getAuth,
//   createUserWithEmailAndPassword,
//   signInWithEmailAndPassword,
//   signOut,updateProfile,
//   onAuthStateChanged
// } from "firebase/auth";

// const useAuthStore =create((set)=>({
// // current state
// user:null,
// isAuthenticated :false,
// isLoading:false,
// error:null,
// initializing:true, //for firebase to initialize the auth state


// initialize :()=>{
//     const unsubscribe =onAuthStateChanged(auth,(user)=>{

//         if(user){
//             const usersData=(
//                 id: user.uid,
//                 email:user.email,
//                 name: user.displayName || user.email?.split("@")[0],
//                 emailVerified:user.emailVerified,
//                 createdAt : user.metadata.creationTime
//             )
//         };
//         set({})
//     })
// }


// }))
import { create } from "zustand";
import { auth } from "../services/firebaseConfig";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  onAuthStateChanged,
} from "firebase/auth";

const useAuthStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
  initializing: true,

  // 🔑 Initialize Firebase Auth Listener
  initialize: () => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        const userData = {
          id: user.uid,
          email: user.email,
          name: user.displayName || user.email?.split("@")[0],
          emailVerified: user.emailVerified,
          createdAt: user.metadata.creationTime,
        };

        set({
          user: userData,
          isAuthenticated: true,
          initializing: false,
        });
      } else {
        set({
          user: null,
          isAuthenticated: false,
          initializing: false,
        });
      }
    });

    return unsubscribe;
  },

  // 🔑 Register new user
  register: async (email, password, name) => {
    set({ isLoading: true, error: null });
    try {
      const { user } = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      if (name) {
        await updateProfile(user, { displayName: name });
      }

      set({
        user: {
          id: user.uid,
          email: user.email,
          name: name || user.email?.split("@")[0],
          emailVerified: user.emailVerified,
          createdAt: user.metadata.creationTime,
        },
        isAuthenticated: true,
        isLoading: false,
      });
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },

  // 🔑 Login
  login: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      const { user } = await signInWithEmailAndPassword(auth, email, password);

      set({
        user: {
          id: user.uid,
          email: user.email,
          name: user.displayName || user.email?.split("@")[0],
          emailVerified: user.emailVerified,
          createdAt: user.metadata.creationTime,
        },
        isAuthenticated: true,
        isLoading: false,
      });
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },

  // 🔑 Logout
  logout: async () => {
    await signOut(auth);
    set({ user: null, isAuthenticated: false });
  },
}));

export default useAuthStore;
