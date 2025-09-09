import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  updateProfile,
  User as FirebaseUser,
  onAuthStateChanged
} from 'firebase/auth';
import { doc, setDoc, getDoc, updateDoc } from 'firebase/firestore';
import { auth, db } from '../config/firebase';
import { User } from '../types';

export class AuthService {
  private static LOCAL_USER_KEY = 'app_mock_user';
  private static createMockUser(email: string, displayName?: string): User {
    return {
      uid: `mock_${Math.random().toString(36).slice(2)}`,
      email,
      displayName,
      role: 'user',
      createdAt: new Date()
    };
  }
  private static saveMockUser(user: User) {
    try { localStorage.setItem(this.LOCAL_USER_KEY, JSON.stringify(user)); } catch {}
  }
  private static readMockUser(): User | null {
    try {
      const raw = localStorage.getItem(this.LOCAL_USER_KEY);
      return raw ? (JSON.parse(raw) as User) : null;
    } catch {
      return null;
    }
  }
  private static clearMockUser() {
    try { localStorage.removeItem(this.LOCAL_USER_KEY); } catch {}
  }
  private static isFirebaseReady(): boolean {
    return Boolean(auth && db);
  }
  // Register new user
  static async register(email: string, password: string, displayName: string) {
    try {
      if (!this.isFirebaseReady()) {
        const mock = this.createMockUser(email, displayName);
        this.saveMockUser(mock);
        return { success: true, user: mock };
      }
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Update display name
      await updateProfile(user, { displayName });

      // Create user document in Firestore
      const userData: User = {
        uid: user.uid,
        email: user.email!,
        displayName,
        role: 'user',
        createdAt: new Date()
      };

      await setDoc(doc(db, 'users', user.uid), userData);
      
      return { success: true, user: userData };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  }

  // Sign in user
  static async signIn(email: string, password: string) {
    try {
      if (!this.isFirebaseReady()) {
        // Accept any email/password in mock mode
        const existing = this.readMockUser();
        if (existing && existing.email === email) {
          return { success: true, user: existing };
        }
        const mock = this.createMockUser(email);
        this.saveMockUser(mock);
        return { success: true, user: mock };
      }
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Get user data from Firestore
      const userDoc = await getDoc(doc(db, 'users', user.uid));
      const userData = userDoc.data() as User;

      return { success: true, user: userData };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  }

  // Sign out user
  static async signOut() {
    try {
      if (!this.isFirebaseReady()) {
        this.clearMockUser();
        return { success: true };
      }
      await signOut(auth);
      return { success: true };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  }

  // Reset password
  static async resetPassword(email: string) {
    try {
      if (!this.isFirebaseReady()) {
        // Not supported in mock mode
        return { success: true };
      }
      await sendPasswordResetEmail(auth, email);
      return { success: true };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  }

  // Get current user
  static getCurrentUser(): Promise<User | null> {
    return new Promise((resolve) => {
      if (!this.isFirebaseReady()) {
        resolve(this.readMockUser());
        return;
      }
      const unsubscribe = onAuthStateChanged(auth, async (firebaseUser: FirebaseUser | null) => {
        if (firebaseUser) {
          try {
            const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
            const userData = userDoc.data() as User;
            resolve(userData);
          } catch (error) {
            resolve(null);
          }
        } else {
          resolve(null);
        }
        unsubscribe();
      });
    });
  }

  // Update user profile
  static async updateProfile(uid: string, updates: Partial<User>) {
    try {
      if (!this.isFirebaseReady()) {
        return { success: false, error: 'Firebase not configured' };
      }
      await updateDoc(doc(db, 'users', uid), updates);
      return { success: true };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  }
}
