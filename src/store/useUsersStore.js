import { create } from "zustand";
import { db } from "../services/firebaseConfig";
import {
  collection,
  addDoc,
  doc,
  getDocs,
  updateDoc,
  query,
  where,
} from "firebase/firestore";

const useUsersStore = create((set, get) => ({
  users: [],

  // Fetch all active (non-deleted) users
  fetchUsers: async () => {
    try {
      const q = query(collection(db, "users"), where("isDeleted", "==", false));
      const snapshot = await getDocs(q);

      const usersData = snapshot.docs.map((docSnap) => ({
        id: docSnap.id,
        ...docSnap.data(),
      }));

      set({ users: usersData });
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  },

  // Add a new user
  addNewUser: async (newUser) => {
    try {
      const userWithFlag = { ...newUser, isDeleted: false };
      const docRef = await addDoc(collection(db, "users"), userWithFlag);

      set({ users: [...get().users, { id: docRef.id, ...userWithFlag }] });
    } catch (error) {
      console.error("Error adding user:", error);
    }
  },

  // Edit user
  editUser: async (userId, newDetails) => {
    try {
      await updateDoc(doc(db, "users", userId), newDetails);

      set((state) => ({
        users: state.users.map((user) =>
          user.id === userId ? { ...user, ...newDetails } : user
        ),
      }));
    } catch (error) {
      console.error("Error editing user:", error);
    }
  },

  // Soft delete user
  deleteUser: async (userId) => {
    try {
      await updateDoc(doc(db, "users", userId), { isDeleted: true });

      set((state) => ({
        users: state.users.filter((user) => user.id !== userId),
      }));
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  },
}));

export default useUsersStore;
