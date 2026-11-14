import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@/theme/ThemeProvider";
import { fonts } from "@/theme/tokens";
import { useCart } from "@/context/CartProvider";

type IconName = keyof typeof Ionicons.glyphMap;

const TABS: {
  name: string;
  title: string;
  icon: IconName;
  iconActive: IconName;
}[] = [
  { name: "index", title: "Home", icon: "home-outline", iconActive: "home" },
  { name: "shop", title: "Shop", icon: "grid-outline", iconActive: "grid" },
  { name: "cart", title: "Cart", icon: "cart-outline", iconActive: "cart" },
  {
    name: "orders",
    title: "Orders",
    icon: "receipt-outline",
    iconActive: "receipt",
  },
  {
    name: "account",
    title: "Account",
    icon: "person-outline",
    iconActive: "person",
  },
];

export default function TabsLayout() {
  const { colors } = useTheme();
  const { itemCount } = useCart();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.mutedForeground,
        tabBarLabelStyle: { fontFamily: fonts.medium, fontSize: 11 },
        tabBarStyle: {
          backgroundColor: colors.background,
          borderTopColor: colors.border,
        },
      }}
    >
      {TABS.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            title: tab.title,
            tabBarBadge:
              tab.name === "cart" && itemCount > 0 ? itemCount : undefined,
            tabBarBadgeStyle: {
              backgroundColor: colors.primary,
              color: colors.primaryForeground,
              fontFamily: fonts.semibold,
              fontSize: 11,
            },
            tabBarIcon: ({ color, size, focused }) => (
              <Ionicons
                name={focused ? tab.iconActive : tab.icon}
                size={size}
                color={String(color)}
              />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}
