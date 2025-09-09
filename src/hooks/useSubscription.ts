import { useState, useEffect } from 'react';
import { useAuth } from './useAuth';
import { SubscriptionService } from '../services/subscriptionService';
import { firebaseReady } from '../config/firebase';
import { Subscription } from '../types';

export const useSubscription = () => {
  const { user } = useAuth();
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [loading, setLoading] = useState(true);
  const [hasActiveSubscription, setHasActiveSubscription] = useState(false);

  useEffect(() => {
    const checkSubscription = async () => {
      if (!user) {
        setLoading(false);
        return;
      }

      try {
        if (firebaseReady) {
          const result = await SubscriptionService.getUserActiveSubscription(user.uid);
          if (result.success) {
            setSubscription(result.subscription ?? null);
            setHasActiveSubscription(!!result.subscription);
            if (result.subscription) return;
          }
        }

        const key = `subscription_user_${user.uid}`;
        const raw = localStorage.getItem(key);
        if (raw) {
          const parsed = JSON.parse(raw);
          const endDate = new Date(parsed.endDate);
          const isActive = endDate > new Date() && parsed.status === 'active';
          setSubscription(parsed);
          setHasActiveSubscription(isActive);
        }
      } catch (error) {
        console.error('Error checking subscription:', error);
      } finally {
        setLoading(false);
      }
    };

    checkSubscription();
  }, [user]);

  const refreshSubscription = async () => {
    if (!user) return;

    setLoading(true);
    try {
      if (firebaseReady) {
        const result = await SubscriptionService.getUserActiveSubscription(user.uid);
        if (result.success) {
          setSubscription(result.subscription ?? null);
          setHasActiveSubscription(!!result.subscription);
          if (result.subscription) return;
        }
      }

      const key = `subscription_user_${user.uid}`;
      const raw = localStorage.getItem(key);
      if (raw) {
        const parsed = JSON.parse(raw);
        const endDate = new Date(parsed.endDate);
        const isActive = endDate > new Date() && parsed.status === 'active';
        setSubscription(parsed);
        setHasActiveSubscription(isActive);
      }
    } catch (error) {
      console.error('Error refreshing subscription:', error);
    } finally {
      setLoading(false);
    }
  };

  return {
    subscription,
    hasActiveSubscription,
    loading,
    refreshSubscription
  };
};
