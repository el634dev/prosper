// Save Money Screen - Money saving tips and swaps
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import {
  ShoppingCart,
  ChefHat,
  DollarSign,
  Home,
  ArrowRight,
} from "lucide-react-native";
import { useState } from "react";

export default function SaveMoneyScreen() {
  const insets = useSafeAreaInsets();
  const [selectedCategory, setSelectedCategory] = useState("shopping");

  const categories = [
    {
      id: "shopping",
      name: "Shopping Swaps",
      icon: ShoppingCart,
      color: "#10B981",
    },
    { id: "cooking", name: "Batch Cooking", icon: ChefHat, color: "#F59E0B" },
    {
      id: "compare",
      name: "Cost Comparisons",
      icon: DollarSign,
      color: "#3B82F6",
    },
    { id: "reno", name: "Home Reno", icon: Home, color: "#8B5CF6" },
  ];

  const tips = {
    shopping: [
      {
        title: "Store Brand Swap",
        savings: "$15/week",
        description:
          "Switch to store brands for pantry staples like pasta, rice, and canned goods.",
      },
      {
        title: "Buy in Bulk",
        savings: "$20/month",
        description:
          "Purchase non-perishables in bulk at warehouse stores for better unit prices.",
      },
      {
        title: "Seasonal Produce",
        savings: "$10/week",
        description:
          "Buy fruits and vegetables that are in season for the best prices.",
      },
      {
        title: "Loyalty Programs",
        savings: "$8/week",
        description:
          "Use store loyalty cards and apps to access exclusive discounts and cashback.",
      },
    ],
    cooking: [
      {
        title: "Meal Prep Sundays",
        savings: "$40/week",
        description:
          "Cook large batches on Sunday to avoid expensive takeout during the week.",
      },
      {
        title: "Freeze Leftovers",
        savings: "$15/week",
        description:
          "Portion and freeze extra servings to prevent food waste and save time.",
      },
      {
        title: "One-Pot Meals",
        savings: "$12/week",
        description:
          "Make soups, stews, and casseroles that stretch ingredients further.",
      },
      {
        title: "Use Your Freezer",
        savings: "$18/week",
        description:
          "Buy meat and bread on sale, freeze immediately for later use.",
      },
    ],
    compare: [
      {
        title: "Insurance Shopping",
        savings: "$300/year",
        description:
          "Compare car and home insurance quotes annually to find better rates.",
      },
      {
        title: "Phone Plans",
        savings: "$25/month",
        description:
          "Switch to budget carriers like Mint Mobile or Visible for similar coverage.",
      },
      {
        title: "Streaming Services",
        savings: "$15/month",
        description:
          "Rotate subscriptions monthly instead of keeping all active year-round.",
      },
      {
        title: "Energy Providers",
        savings: "$20/month",
        description:
          "Compare electricity and gas providers in deregulated markets.",
      },
    ],
    reno: [
      {
        title: "DIY Painting",
        savings: "$500/room",
        description:
          "Paint rooms yourself instead of hiring professionals - it's easier than you think!",
      },
      {
        title: "Refurbish vs Replace",
        savings: "$200+",
        description: "Refinish cabinets and furniture instead of buying new.",
      },
      {
        title: "Shop Habitat ReStore",
        savings: "$100s",
        description:
          "Find gently used building materials, appliances, and fixtures at huge discounts.",
      },
      {
        title: "Off-Season Purchases",
        savings: "$150+",
        description:
          "Buy materials and hire contractors during their slow season for better deals.",
      },
      {
        title: "Basic Home Repair Course",
        savings: "$2000+/year",
        description:
          "Community college courses teach drywall patching, door repairs, and fixture installation for under $100.",
      },
      {
        title: "Basic Home Plumbing Course",
        savings: "$500+/repair",
        description:
          "Learn to fix leaks, replace faucets, and unclog drains through affordable community college classes.",
      },
    ],
  };

  const CategoryIcon =
    categories.find((c) => c.id === selectedCategory)?.icon || ShoppingCart;
  const categoryColor =
    categories.find((c) => c.id === selectedCategory)?.color || "#10B981";

  return (
    <View
      style={{ flex: 1, backgroundColor: "#F9FAFB", paddingTop: insets.top }}
    >
      <StatusBar style="dark" />

      {/* Header */}
      <View
        style={{
          padding: 20,
          backgroundColor: "#fff",
          borderBottomWidth: 1,
          borderBottomColor: "#E5E7EB",
        }}
      >
        <Text
          style={{
            fontSize: 28,
            fontWeight: "bold",
            color: "#111827",
            marginBottom: 4,
          }}
        >
          Save Money
        </Text>
        <Text style={{ fontSize: 16, color: "#6B7280" }}>
          Simple swaps that add up to big savings
        </Text>
      </View>

      {/* Category Pills */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{
          flexGrow: 0,
          backgroundColor: "#fff",
          borderBottomWidth: 1,
          borderBottomColor: "#E5E7EB",
        }}
        contentContainerStyle={{ padding: 16, gap: 8 }}
      >
        {categories.map((category) => {
          const Icon = category.icon;
          const isSelected = selectedCategory === category.id;
          return (
            <TouchableOpacity
              key={category.id}
              onPress={() => setSelectedCategory(category.id)}
              style={{
                flexDirection: "row",
                alignItems: "center",
                paddingHorizontal: 16,
                paddingVertical: 10,
                borderRadius: 20,
                backgroundColor: isSelected ? category.color : "#F3F4F6",
                gap: 6,
              }}
            >
              <Icon size={18} color={isSelected ? "#fff" : "#6B7280"} />
              <Text
                style={{
                  fontSize: 14,
                  fontWeight: "600",
                  color: isSelected ? "#fff" : "#6B7280",
                }}
              >
                {category.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Tips List */}
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          padding: 16,
          paddingBottom: insets.bottom + 16,
          gap: 12,
        }}
        showsVerticalScrollIndicator={false}
      >
        {tips[selectedCategory]?.map((tip, index) => (
          <TouchableOpacity
            key={index}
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
            <View
              style={{
                flexDirection: "row",
                alignItems: "flex-start",
                justifyContent: "space-between",
                marginBottom: 8,
              }}
            >
              <View style={{ flex: 1 }}>
                <Text
                  style={{
                    fontSize: 18,
                    fontWeight: "600",
                    color: "#111827",
                    marginBottom: 4,
                  }}
                >
                  {tip.title}
                </Text>
                <View
                  style={{
                    backgroundColor: categoryColor + "15",
                    paddingHorizontal: 10,
                    paddingVertical: 4,
                    borderRadius: 12,
                    alignSelf: "flex-start",
                  }}
                >
                  <Text
                    style={{
                      fontSize: 14,
                      fontWeight: "700",
                      color: categoryColor,
                    }}
                  >
                    Save {tip.savings}
                  </Text>
                </View>
              </View>
              <ArrowRight size={20} color="#9CA3AF" />
            </View>
            <Text style={{ fontSize: 15, color: "#6B7280", lineHeight: 22 }}>
              {tip.description}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}
