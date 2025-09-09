import { 
  collection, 
  doc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  getDoc, 
  getDocs, 
  query, 
  where, 
  orderBy,
  serverTimestamp 
} from 'firebase/firestore';
import { db, firebaseReady } from '../config/firebase';
import { StreamSource } from '../types';

export class StreamService {
  // Get all streams
  static async getAllStreams(): Promise<StreamSource[]> {
    try {
      if (!firebaseReady) {
        return [];
      }
      const querySnapshot = await getDocs(
        query(collection(db, 'streams'), orderBy('createdAt', 'desc'))
      );
      
      const streams: StreamSource[] = [];
      querySnapshot.forEach((doc) => {
        streams.push({ id: doc.id, ...doc.data() } as StreamSource);
      });
      
      return streams;
    } catch (error) {
      console.error('Error fetching streams:', error);
      return [];
    }
  }

  // Get active streams
  static async getActiveStreams(): Promise<StreamSource[]> {
    try {
      if (!firebaseReady) {
        return [];
      }
      const q = query(
        collection(db, 'streams'),
        where('isActive', '==', true),
        orderBy('createdAt', 'desc')
      );
      
      const querySnapshot = await getDocs(q);
      const streams: StreamSource[] = [];
      
      querySnapshot.forEach((doc) => {
        streams.push({ id: doc.id, ...doc.data() } as StreamSource);
      });
      
      return streams;
    } catch (error) {
      console.error('Error fetching active streams:', error);
      return [];
    }
  }

  // Get stream by ID
  static async getStreamById(streamId: string): Promise<StreamSource | null> {
    try {
      if (!firebaseReady) {
        return null;
      }
      const docRef = doc(db, 'streams', streamId);
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        return { id: docSnap.id, ...docSnap.data() } as StreamSource;
      } else {
        return null;
      }
    } catch (error) {
      console.error('Error fetching stream:', error);
      return null;
    }
  }

  // Create new stream
  static async createStream(stream: Omit<StreamSource, 'id' | 'createdAt' | 'updatedAt'>) {
    try {
      if (!firebaseReady) {
        return { success: false, error: 'Firebase not configured' };
      }
      const docRef = await addDoc(collection(db, 'streams'), {
        ...stream,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      
      return { success: true, id: docRef.id };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  }

  // Update stream
  static async updateStream(streamId: string, updates: Partial<StreamSource>) {
    try {
      if (!firebaseReady) {
        return { success: false, error: 'Firebase not configured' };
      }
      const docRef = doc(db, 'streams', streamId);
      await updateDoc(docRef, {
        ...updates,
        updatedAt: serverTimestamp()
      });
      
      return { success: true };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  }

  // Delete stream
  static async deleteStream(streamId: string) {
    try {
      if (!firebaseReady) {
        return { success: false, error: 'Firebase not configured' };
      }
      await deleteDoc(doc(db, 'streams', streamId));
      return { success: true };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  }

  // Toggle stream status
  static async toggleStreamStatus(streamId: string, isActive: boolean) {
    try {
      if (!firebaseReady) {
        return { success: false, error: 'Firebase not configured' };
      }
      const docRef = doc(db, 'streams', streamId);
      await updateDoc(docRef, {
        isActive,
        updatedAt: serverTimestamp()
      });
      
      return { success: true };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  }

  // Validate stream URL
  static validateStreamUrl(url: string, platform: 'youtube' | 'facebook'): boolean {
    if (platform === 'youtube') {
      const youtubeRegex = /^(https?:\/\/)?(www\.)?(youtube\.com\/watch\?v=|youtu\.be\/)[\w-]+/;
      return youtubeRegex.test(url);
    } else if (platform === 'facebook') {
      const facebookRegex = /^(https?:\/\/)?(www\.)?facebook\.com\/watch\/live/;
      return facebookRegex.test(url);
    }
    return false;
  }

  // Extract video ID from YouTube URL
  static extractYouTubeVideoId(url: string): string | null {
    const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/);
    return match ? match[1] : null;
  }

  // Extract video ID from Facebook URL
  static extractFacebookVideoId(url: string): string | null {
    const match = url.match(/videos\/(\d+)/);
    return match ? match[1] : null;
  }
}
