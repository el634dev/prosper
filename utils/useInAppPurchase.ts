import Purchases, { LOG_LEVEL, PRODUCT_CATEGORY } from "react-native-purchases";
import { Platform } from "react-native";
import { create } from "zustand";
import { useCallback, useState, useEffect } from "react";

const useInAppPurchaseStore = create((set) => ({
  isReady: false,
  offerings: null,
  isSubscribed: false,
  setIsSubscribed: (isSubscribed) => set({ isSubscribed }),
  setOfferings: (offerings) => set({ offerings }),
  setIsReady: (isReady) => set({ isReady }),
}));

function useInAppPurchase() {
  const {
    isReady,
    offerings,
    setOfferings,
    setIsSubscribed,
    isSubscribed,
    setIsReady,
  } = useInAppPurchaseStore();
  const [isPurchasing, setIsPurchasing] = useState(false);

  const getRevenueCatAPIKey = useCallback(() => {
    if (process.env.EXPO_PUBLIC_CREATE_ENV === "DEVELOPMENT") {
      return process.env.EXPO_PUBLIC_REVENUE_CAT_TEST_STORE_API_KEY;
    }
    if (Platform.OS === "ios") {
      return process.env.EXPO_PUBLIC_REVENUE_CAT_APP_STORE_API_KEY;
    }
    if (Platform.OS === "android") {
      return process.env.EXPO_PUBLIC_REVENUE_CAT_PLAY_STORE_API_KEY;
    }
    console.warn(
      "Running on unknown platform, defaulting to Test Store RevenueCat API key",
    );
    return process.env.EXPO_PUBLIC_REVENUE_CAT_TEST_STORE_API_KEY;
  }, []);

  const fetchSubscriptionStatus = useCallback(async () => {
    try {
      const customerInfo = await Purchases.getCustomerInfo();
      const hasActiveSubscription =
        Object.keys(customerInfo.entitlements.active).length > 0;
      setIsSubscribed(hasActiveSubscription);
    } catch (error) {
      console.error("Error fetching subscription status:", error);
      setIsSubscribed(false);
    }
  }, [setIsSubscribed]);

  const initiateInAppPurchase = useCallback(async () => {
    try {
      Purchases.setLogLevel(LOG_LEVEL.INFO);

      const apiKey = getRevenueCatAPIKey();
      if (apiKey) {
        Purchases.configure({
          apiKey: apiKey,
        });

        Promise.allSettled([
          Purchases.getOfferings().then(setOfferings),
          fetchSubscriptionStatus(),
        ]);
      }
    } catch (error) {
      console.warn("Failed to initialize RevenueCat:", error);
    } finally {
      setIsReady(true);
    }
  }, [getRevenueCatAPIKey, setIsReady, setOfferings, fetchSubscriptionStatus]);

  const getAvailableSubscriptions = useCallback(() => {
    const offering = offerings?.current;

    if (!offering) {
      throw new Error("No offering found");
    }
    return offering.availablePackages.filter(
      (pkg) => pkg.product.productCategory === PRODUCT_CATEGORY.SUBSCRIPTION,
    );
  }, [offerings]);

  const startSubscription = useCallback(
    async ({ subscription }) => {
      try {
        setIsPurchasing(true);
        const { customerInfo } = await Purchases.purchasePackage(subscription);
        const hasActiveSubscription =
          Object.keys(customerInfo.entitlements.active).length > 0;
        setIsSubscribed(hasActiveSubscription);
        return true;
      } catch (error) {
        if (error.userCancelled) {
          console.log("User cancelled purchase");
        } else {
          console.error("Failed to start subscription:", error);
        }
        return false;
      } finally {
        setIsPurchasing(false);
      }
    },
    [setIsPurchasing, setIsSubscribed],
  );

  useEffect(() => {
    initiateInAppPurchase();
  }, [initiateInAppPurchase]);

  return {
    isReady,
    initiateInAppPurchase,
    getAvailableSubscriptions,
    startSubscription,
    isSubscribed,
    isPurchasing,
  };
}

export default useInAppPurchase;
