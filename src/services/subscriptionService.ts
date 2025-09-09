import { 
  collection, 
  doc, 
  addDoc, 
  updateDoc, 
  getDoc, 
  getDocs, 
  query, 
  where, 
  orderBy,
  serverTimestamp 
} from 'firebase/firestore';
import { db, firebaseReady } from '../config/firebase';
import { Subscription, SubscriptionPlan } from '../types';

export class SubscriptionService {
  // Create new subscription
  static async createSubscription(subscription: Omit<Subscription, 'id'>) {
    try {
      if (!firebaseReady) {
        return { success: false, error: 'Firebase not configured' };
      }
      const docRef = await addDoc(collection(db, 'subscriptions'), {
        ...subscription,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      
      return { success: true, id: docRef.id };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  }

  // Get user's active subscription
  static async getUserActiveSubscription(userId: string) {
    try {
      if (!firebaseReady) {
        return { success: true, subscription: null };
      }
      const q = query(
        collection(db, 'subscriptions'),
        where('userId', '==', userId),
        where('status', '==', 'active'),
        orderBy('endDate', 'desc')
      );
      
      const querySnapshot = await getDocs(q);
      
      if (querySnapshot.empty) {
        return { success: true, subscription: null };
      }
      
      const subscription = querySnapshot.docs[0].data() as Subscription;
      return { success: true, subscription };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  }

  // Update subscription status
  static async updateSubscriptionStatus(subscriptionId: string, status: Subscription['status']) {
    try {
      if (!firebaseReady) {
        return { success: false, error: 'Firebase not configured' };
      }
      await updateDoc(doc(db, 'subscriptions', subscriptionId), {
        status,
        updatedAt: serverTimestamp()
      });
      
      return { success: true };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  }

  // Check if subscription is valid
  static async isSubscriptionValid(userId: string): Promise<boolean> {
    try {
      const result = await this.getUserActiveSubscription(userId);
      
      if (!result.success || !result.subscription) {
        return false;
      }
      
      const now = new Date();
      const rawEnd = (result.subscription as any).endDate;
      const endDate: Date = rawEnd instanceof Date
        ? rawEnd
        : (typeof rawEnd?.toDate === 'function' ? rawEnd.toDate() : new Date(rawEnd));
      
      return endDate > now;
    } catch (error) {
      return false;
    }
  }

  // Get subscription plans
  static async getSubscriptionPlans(): Promise<SubscriptionPlan[]> {
    try {
      if (!firebaseReady) {
        return [];
      }
      const querySnapshot = await getDocs(collection(db, 'subscriptionPlans'));
      const plans: SubscriptionPlan[] = [];
      
      querySnapshot.forEach((doc) => {
        plans.push({ id: doc.id, ...doc.data() } as SubscriptionPlan);
      });
      
      return plans;
    } catch (error) {
      return [];
    }
  }

  // Create default subscription plans
  static async createDefaultPlans() {
    const defaultPlans: Omit<SubscriptionPlan, 'id'>[] = [
      {
        name: 'الخطة الشهرية',
        price: 50,
        duration: 30,
        features: [
          'مشاهدة البث المباشر',
          'دعم فني 24/7',
          'جودة عالية'
        ],
        isPopular: true
      },
      {
        name: 'الخطة الربع سنوية',
        price: 120,
        duration: 90,
        features: [
          'مشاهدة البث المباشر',
          'دعم فني 24/7',
          'جودة عالية',
          'خصم 20%'
        ]
      },
      {
        name: 'الخطة السنوية',
        price: 400,
        duration: 365,
        features: [
          'مشاهدة البث المباشر',
          'دعم فني 24/7',
          'جودة عالية',
          'خصم 33%',
          'ميزات حصرية'
        ]
      }
    ];

    try {
      for (const plan of defaultPlans) {
        await addDoc(collection(db, 'subscriptionPlans'), plan);
      }
      return { success: true };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  }
}
