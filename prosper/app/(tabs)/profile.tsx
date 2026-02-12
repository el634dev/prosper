import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import {
  Crown,
  Settings,
  HelpCircle,
  FileText,
  LogOut,
} from "lucide-react-native";
import useInAppPurchase from "@/utils/useInAppPurchase";

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const { isSubscribed } = useInAppPurchase();

  const menuItems = [
    {
      id: "subscription",
      title: "Subscription",
      icon: Crown,
      subtitle: isSubscribed ? "Pro Member" : "Free Plan",
    },
    {
      id: "settings",
      title: "Settings",
      icon: Settings,
      subtitle: "Preferences & notifications",
    },
    {
      id: "help",
      title: "Help & Support",
      icon: HelpCircle,
      subtitle: "Get assistance",
    },
    {
      id: "terms",
      title: "Terms & Privacy",
      icon: FileText,
      subtitle: "Legal information",
    },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: "#F9FAFB", paddingTop: insets.top }} >
        <StatusBar style="dark" />
{/* ------------------------------- */}
      {/* Header */}
      <View style={{ padding: 20, backgroundColor: "#fff", borderBottomWidth: 1, borderBottomColor: "#E5E7EB",}}>
        <Text
          style={{
            fontSize: 28,
            fontWeight: "bold",
            color: "#111827",
            marginBottom: 4,
          }}
        >
          Profile
        </Text>
        <Text style={{ fontSize: 16, color: "#6B7280" }}>
            Manage your account and preferences
        </Text>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          padding: 16,
          paddingBottom: insets.bottom + 16,
        }}
        showsVerticalScrollIndicator={false}
      >
    {/* ------------------------------- */}
        {/* Subscription Status Card */}
        {isSubscribed ? (
          <View
            style={{
              backgroundColor: "#8B5CF6",
              borderRadius: 16,
              padding: 20,
              marginBottom: 24,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 12,
                marginBottom: 8,
              }}
            >
              <Crown size={28} color="#fff" />
              <Text style={{ fontSize: 24, fontWeight: "bold", color: "#fff" }}>
                Pro Member
              </Text>
            </View>
            {/* ------------------------------- */}
            <Text style={{ fontSize: 15, color: "#E9D5FF", marginBottom: 16 }}>
              You have full access to advanced courses and personalized coaching
            </Text>
            <TouchableOpacity
              style={{
                backgroundColor: "rgba(255,255,255,0.2)",
                borderRadius: 12,
                padding: 12,
                alignItems: "center",
              }}
            >
              <Text style={{ fontSize: 15, fontWeight: "600", color: "#fff" }}>
                Manage Subscription
              </Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View
            style={{
              backgroundColor: "#fff",
              borderRadius: 16,
              padding: 20,
              marginBottom: 24,
              borderWidth: 1,
              borderColor: "#E5E7EB",
            }}
          >
            <Text
              style={{
                fontSize: 20,
                fontWeight: "bold",
                color: "#111827",
                marginBottom: 8,
              }}
            >
              Upgrade to Pro
            </Text>
            <Text style={{ fontSize: 15, color: "#6B7280", marginBottom: 16 }}>
              Unlock advanced investing courses and get personalized coaching
            </Text>
            <TouchableOpacity
              style={{
                backgroundColor: "#8B5CF6",
                borderRadius: 12,
                padding: 12,
                alignItems: "center",
              }}
            >
              <Text style={{ fontSize: 15, fontWeight: "600", color: "#fff" }}>
                See Plans
              </Text>
            </TouchableOpacity>
          </View>
        )}
{/* ------------------------------- */}
        {/* Menu Items */}
        <View style={{ gap: 12 }}>
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <TouchableOpacity
                key={item.id}
                style={{
                  backgroundColor: "#fff",
                  borderRadius: 16,
                  padding: 16,
                  borderWidth: 1,
                  borderColor: "#E5E7EB",
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                <View
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    backgroundColor: "#F3F4F6",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Icon size={22} color="#6B7280" />
                </View>
                <View style={{ flex: 1 }}>
                  <Text
                    style={{
                      fontSize: 16,
                      fontWeight: "600",
                      color: "#111827",
                      marginBottom: 2,
                    }}
                  >
                    {item.title}
                  </Text>
                  <Text style={{ fontSize: 14, color: "#6B7280" }}>
                    {item.subtitle}
                  </Text>
                </View>
                <Text style={{ fontSize: 18, color: "#D1D5DB" }}>›</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Sign Out */}
        <TouchableOpacity
          style={{
            marginTop: 24,
            backgroundColor: "#fff",
            borderRadius: 16,
            padding: 16,
            borderWidth: 1,
            borderColor: "#FEE2E2",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
          }}
        >
          <LogOut size={20} color="#EF4444" />
          <Text style={{ fontSize: 16, fontWeight: "600", color: "#EF4444" }}>
            Sign Out
          </Text>
        </TouchableOpacity>
{/* ------------------------------- */}
        <Text
          style={{
            fontSize: 13,
            color: "#9CA3AF",
            textAlign: "center",
            marginTop: 24,
          }}
        >
          Version 1.0.0
        </Text>
      </ScrollView>
    </View>
  );
}
