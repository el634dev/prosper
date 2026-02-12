import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import {
  BookOpen,
  Lock,
  TrendingUp,
  PiggyBank,
  Target,
  BarChart3,
} from "lucide-react-native";
import { useState } from "react";
import useInAppPurchase from "@/utils/useInAppPurchase";

export default function InvestScreen() {
  const insets = useSafeAreaInsets();
  const [showPaywall, setShowPaywall] = useState(false);
  const { isSubscribed } = useInAppPurchase();

  const freeLessons = [
    {
      id: 1,
      title: "What is Investing?",
      duration: "5 min read",
      icon: BookOpen,
      description:
        "Learn the basics of how investing works and why it matters for your future.",
      completed: false,
    },
    {
      id: 2,
      title: "Starting Small",
      duration: "4 min read",
      icon: PiggyBank,
      description:
        "You don't need thousands to start. Discover how to begin with just $10.",
      completed: false,
    },
    {
      id: 3,
      title: "Understanding Risk",
      duration: "6 min read",
      icon: Target,
      description:
        "Simple explanations of risk vs. reward without the confusing jargon.",
      completed: false,
    },
  ];

  const premiumLessons = [
    {
      id: 4,
      title: "Building Your Portfolio",
      duration: "12 min read",
      icon: BarChart3,
      description:
        "Advanced strategies for diversification and long-term growth.",
      premium: true,
    },
    {
      id: 5,
      title: "Tax-Advantaged Accounts",
      duration: "10 min read",
      icon: TrendingUp,
      description:
        "Maximize returns with IRAs, 401(k)s, and other tax-smart strategies.",
      premium: true,
    },
    {
      id: 6,
      title: "Personalized Coaching",
      duration: "Ongoing",
      icon: BookOpen,
      description:
        "Get 1-on-1 guidance tailored to your financial goals and situation.",
      premium: true,
    },
  ];

  const handlePremiumLesson = () => {
    if (!isSubscribed) {
      setShowPaywall(true);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#F9FAFB", paddingTop: insets.top }}>
      <StatusBar style="dark" />
      {/* ------------------------- */}
      {/* Header */}
      <View style={{ padding: 20, backgroundColor: "#fff", borderBottomWidth: 1, borderBottomColor: "#E5E7EB" }}>
        <Text style={{ fontSize: 28, fontWeight: "bold", color: "#111827", marginBottom: 4 }} >
            Learn to Invest
        </Text>
        {/* ------------------------- */}
        <Text style={{ fontSize: 16, color: "#6B7280" }}>
          Grow your money without the overwhelm
        </Text>
      </View>
      {/* ------------------------- */}
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 16, paddingBottom: insets.bottom + 16 }} showsVerticalScrollIndicator={false}>
        {/* ------------------------- */}
        {/* Free Lessons */}
        <Text style={{ fontSize: 20, fontWeight: "700", color: "#111827", marginBottom: 12}}>
          Getting Started (Free)
        </Text>
        {/* ------------------------- */}
        <View style={{ gap: 12, marginBottom: 24 }}>
          {freeLessons.map((lesson) => {
            const Icon = lesson.icon;
            return (
              <TouchableOpacity
                key={lesson.id}
                style={{
                  backgroundColor: "#fff",
                  borderRadius: 16,
                  padding: 16,
                  borderWidth: 1,
                  borderColor: "#E5E7EB",
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 1 },
                  shadowOpacity: 0.05,
                  shadowRadius: 2,
                  elevation: 1,
                }}
              >
              <View style={{ flexDirection: "row", alignItems: "flex-start", gap: 12 }}>
              <View
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 12,
                  backgroundColor: "#DBEAFE",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
              <Icon size={24} color="#3B82F6" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 18, fontWeight: "600", color: "#111827", marginBottom: 4}} >
                  {lesson.title}
                </Text>
                {/* ------------------------- */}
                {/* Lesson Duration */}
                <Text
                  style={{
                    fontSize: 13,
                    color: "#6B7280",
                    marginBottom: 6,
                  }}
                >
                {lesson.duration}
              </Text>
              {/* ------------------------- */}
              {/* Lesson Description */}
              <Text style={{ fontSize: 15, color: "#6B7280", lineHeight: 22 }}>
                {lesson.description}
              </Text>
            </View>
          </View>
        </TouchableOpacity>
            );
          })}
        </View>
        {/* ------------------------- */}
        {/* Premium Lessons */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 12,
          }}
        >
          <Text style={{ fontSize: 20, fontWeight: "700", color: "#111827" }}>
            Advanced Course
          </Text>
          {isSubscribed && (
            <View
              style={{
                backgroundColor: "#10B981",
                paddingHorizontal: 12,
                paddingVertical: 4,
                borderRadius: 12,
              }}
            >
              <Text style={{ fontSize: 12, fontWeight: "700", color: "#fff" }}>
                UNLOCKED
              </Text>
            </View>
          )}
        </View>
        {/* ------------------------- */}
        <View style={{ gap: 12 }}>
          {premiumLessons.map((lesson) => {
            const Icon = lesson.icon;
            return (
              <TouchableOpacity
                key={lesson.id}
                onPress={handlePremiumLesson}
                style={{
                  backgroundColor: "#fff",
                  borderRadius: 16,
                  padding: 16,
                  borderWidth: 1,
                  borderColor: isSubscribed ? "#10B981" : "#E5E7EB",
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 1 },
                  shadowOpacity: 0.05,
                  shadowRadius: 2,
                  elevation: 1,
                  opacity: isSubscribed ? 1 : 0.7,
                }}
              >
              <View style={{ flexDirection: "row", alignItems: "flex-start", gap: 12}}>
              {/* ------------------------- */}
              <View
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 12,
                  backgroundColor: isSubscribed ? "#D1FAE5" : "#F3F4F6",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
              {isSubscribed ? (
                <Icon size={24} color="#10B981" />
              ) : (
                <Lock size={24} color="#9CA3AF" />
              )}
            </View>
            <View style={{ flex: 1 }}>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 8,
                  marginBottom: 4,
                }}
              >
              {/* ------------------------- */}
              {/* Lesson Title */}
              <Text
                style={{
                  fontSize: 18,
                  fontWeight: "600",
                  color: "#111827",
                }}
              >
                {lesson.title}
              </Text>
              {/* ------------------------- */}
              {!isSubscribed && (
                <View style={{ backgroundColor: "#8B5CF6", paddingHorizontal: 8, paddingVertical: 2, borderRadius: 8,}}>
                {/* ------------------------- */}
                { /* Pro */}  
                <Text
                  style={{
                    fontSize: 11,
                    fontWeight: "700",
                    color: "#fff",
                  }}
                >
                  PRO
                </Text>
              </View>
            )}
          </View>
          {/* ------------------------- */}
          {/* Lesson Duration */}
          <Text
            style={{
              fontSize: 13,
              color: "#6B7280",
              marginBottom: 6,
            }}
          >
            {lesson.duration}
          </Text>
          {/* ------------------------- */}
          {/* Lesson Description */}
          <Text
            style={{ fontSize: 15, color: "#6B7280", lineHeight: 22 }}
          >
            {lesson.description}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
            );
          })}
        </View>
        {/* ------------------------- */}
        {/* Upgrade CTA */}
        {!isSubscribed && (
          <TouchableOpacity
            onPress={() => setShowPaywall(true)}
            style={{
              marginTop: 24,
              backgroundColor: "#8B5CF6",
              borderRadius: 16,
              padding: 20,
              alignItems: "center",
            }}
          >
            <Text
              style={{
                fontSize: 18,
                fontWeight: "700",
                color: "#fff",
                marginBottom: 4,
              }}
            >
              Unlock Advanced Course
            </Text>
            <Text style={{ fontSize: 15, color: "#E9D5FF" }}>
              Get personalized coaching + advanced lessons
            </Text>
          </TouchableOpacity>
        )}
      </ScrollView>
      {/* ------------------------- */}
      {/* Paywall Modal */}
      {showPaywall && <PaywallModal onClose={() => setShowPaywall(false)} />}
    </View>
  );
}

// --------------------------
// Paywall Modal
function PaywallModal({ onClose }) {
  const insets = useSafeAreaInsets();
  const { getAvailableSubscriptions, startSubscription, isPurchasing, isReady } = useInAppPurchase();
  const [selectedPlan, setSelectedPlan] = useState(null);

  const handlePurchase = async () => {
    if (!selectedPlan) return;

    const success = await startSubscription({ subscription: selectedPlan });
    if (success) {
      onClose();
    }
  };

  let subscriptions = [];
  try {
    if (isReady) {
      subscriptions = getAvailableSubscriptions();
    }
  } catch (error) {
    console.log("No subscriptions available yet");
  }

  // --------------------------------
  return (
    <View
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0,0,0,0.5)",
      }}
    >
      <View
        style={{
          flex: 1,
          backgroundColor: "#fff",
          marginTop: insets.top + 60,
          borderTopLeftRadius: 24,
          borderTopRightRadius: 24,
          padding: 24,
        }}
      >
        <TouchableOpacity onPress={onClose} style={{ alignSelf: "flex-end", padding: 8 }}>
          <Text style={{ fontSize: 16, color: "#6B7280" }}>✕</Text>
        </TouchableOpacity>
        {/* ------------------------ */}
        <Text style={{ fontSize: 28, fontWeight: "bold", color: "#111827", marginBottom: 8 }}>
          Unlock Your Financial Future
        </Text>
        {/* ------------------------ */}
        <Text style={{ fontSize: 16, color: "#6B7280", marginBottom: 24 }}>
          Get access to advanced investing courses and personalized coaching
        </Text>
        {/* ------------------------ */}
        {/* Benefits */}
        <View style={{ gap: 16, marginBottom: 32 }}>
          {[
            "Advanced investing strategies",
            "Personalized 1-on-1 coaching",
            "Tax optimization guidance",
            "Portfolio building tools",
            "Unlimited access to all content",
          ].map((benefit, index) => (
            <View
              key={index}
              style={{ flexDirection: "row", alignItems: "center", gap: 12 }}
            >
            <View
              style={{
                width: 24,
                height: 24,
                borderRadius: 12,
                backgroundColor: "#10B981",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text style={{ color: "#fff", fontSize: 14, fontWeight: "bold" }}></Text>
            </View>
             {/* ------------------------ */}
            <Text style={{ fontSize: 16, color: "#111827" }}>{benefit}</Text>
            </View>
          ))}
        </View>
        {/* ------------------------ */}
        {/* Subscription Plans */}
        {subscriptions.length > 0 ? (
          <View style={{ gap: 12, marginBottom: 24 }}>
            {subscriptions.map((pkg) => (
              <TouchableOpacity
                key={pkg.identifier}
                onPress={() => setSelectedPlan(pkg)}
                style={{
                  borderWidth: 2,
                  borderColor:
                    selectedPlan?.identifier === pkg.identifier
                      ? "#8B5CF6"
                      : "#E5E7EB",
                  borderRadius: 12,
                  padding: 16,
                  backgroundColor:
                    selectedPlan?.identifier === pkg.identifier
                      ? "#F5F3FF"
                      : "#fff",
                }}
              >
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <View>
                    <Text
                      style={{
                        fontSize: 18,
                        fontWeight: "600",
                        color: "#111827",
                      }}
                    >
                      {pkg.product.title}
                    </Text>
                  {/* ------------------------ */}
                  {/* Product Description */}
                    <Text
                      style={{ fontSize: 14, color: "#6B7280", marginTop: 2 }}
                    >
                      {pkg.product.description}
                    </Text>
                  </View>
                  {/* ------------------------ */}
                  {/* Product Price */}
                  <Text
                    style={{
                      fontSize: 20,
                      fontWeight: "700",
                      color: "#8B5CF6",
                    }}
                  >
                    {pkg.product.priceString}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        ) : (
          <View
            style={{
              padding: 20,
              backgroundColor: "#FEF3C7",
              borderRadius: 12,
              marginBottom: 24,
            }}
          >
            {/* ------------------------ */}
            <Text style={{ fontSize: 15, color: "#92400E", textAlign: "center" }}>
              Subscription plans will appear here once RevenueCat is configured
            </Text>
          </View>
        )}
{/* ------------------------ */}
        <TouchableOpacity
          onPress={handlePurchase}
          disabled={!selectedPlan || isPurchasing}
          style={{
            backgroundColor:
              selectedPlan && !isPurchasing ? "#8B5CF6" : "#D1D5DB",
            borderRadius: 12,
            padding: 16,
            alignItems: "center",
          }}
        >
        {/* ------------------------ */}
          <Text style={{ fontSize: 18, fontWeight: "700", color: "#fff" }}>
            {isPurchasing ? "Processing..." : "Start Subscription"}
          </Text>
        </TouchableOpacity>
{/* ------------------------ */}
        <Text
          style={{
            fontSize: 12,
            color: "#9CA3AF",
            textAlign: "center",
            marginTop: 16,
          }}
        >
          Cancel anytime. Subscription renews automatically.
        </Text>
      </View>
    </View>
  );
}