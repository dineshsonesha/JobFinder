import { Tabs } from 'expo-router';
import { useColorScheme } from 'nativewind';
import { Ionicons } from '@expo/vector-icons';
import { View } from 'react-native';
import HeaderLogo from '../../src/components/HeaderLogo';
import HeaderSettings from '../../src/components/HeaderSettings';

export default function TabLayout() {
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <Tabs screenOptions={{ 
      headerShown: true,
      headerStyle: {
        backgroundColor: isDark ? '#0f172a' : '#ffffff',
      },
      headerTitle: '',
      headerShadowVisible: false, // For a cleaner look
      headerLeft: () => <HeaderLogo />,
      headerRight: () => <HeaderSettings />,
      tabBarStyle: {
        backgroundColor: isDark ? '#0f172a' : '#ffffff',
        borderTopColor: isDark ? '#1e293b' : '#e2e8f0',
      },
      tabBarActiveTintColor: isDark ? '#38bdf8' : '#0369a1',
      tabBarInactiveTintColor: isDark ? '#64748b' : '#64748b',
    }}>
      <Tabs.Screen name="index" options={{ 
        title: 'Home',
        tabBarIcon: ({ color, focused }) => <Ionicons name={focused ? "home" : "home-outline"} size={24} color={color} />
      }} />
      <Tabs.Screen name="jobs" options={{ 
        title: 'Search',
        tabBarIcon: ({ color, focused }) => <Ionicons name={focused ? "search" : "search-outline"} size={24} color={color} />
      }} />
      <Tabs.Screen name="saved" options={{ 
        title: 'Applications',
        tabBarIcon: ({ color, focused }) => <Ionicons name={focused ? "document-text" : "document-text-outline"} size={24} color={color} />
      }} />
      <Tabs.Screen name="alerts" options={{ 
        title: 'Alerts',
        tabBarIcon: ({ color, focused }) => (
          <View>
            <Ionicons name={focused ? "notifications" : "notifications-outline"} size={24} color={color} />
            {/* Red Badge Dot */}
            <View className="absolute top-0 right-0.5 w-2.5 h-2.5 bg-red-600 rounded-full border border-white dark:border-slate-800" />
          </View>
        )
      }} />
      <Tabs.Screen name="profile" options={{ 
        title: 'Profile',
        tabBarIcon: ({ color, focused }) => <Ionicons name={focused ? "person" : "person-outline"} size={24} color={color} />
      }} />
    </Tabs>
  );
}
