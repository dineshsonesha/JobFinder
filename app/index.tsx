import { Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

const HERO_IMAGE =
  'https://source.unsplash.com/lNiKroJMyqQ/1200x1200';

const FEATURES = [
  {
    title: 'Personalized Job Feed',
    body: 'Curated roles based on your skills, experience, and career aspirations.',
    icon: 'newspaper-outline',
  },
  {
    title: 'LinkedIn-style Profile Depth',
    body: 'Showcase your complete professional story and build a strong network.',
    icon: 'id-card-outline',
  },
  {
    title: 'Naukri-style Search Efficiency',
    body: "Lightning-fast, powerful filters to find exactly what you're looking for.",
    icon: 'flash-outline',
  },
] as const;

export default function LandingScreen() {
  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-slate-950">
      <ScrollView
        className="flex-1"
        contentContainerStyle={{
          flexGrow: 1,
          paddingHorizontal: 16,
          paddingTop: 26,
          paddingBottom: 20,
        }}
        showsVerticalScrollIndicator={false}
      >
        <Image
          source={{ uri: HERO_IMAGE }}
          className="w-full rounded-[18px] bg-slate-100 dark:bg-slate-900"
          style={{ aspectRatio: 1 }}
          resizeMode="cover"
        />

        <View className="mt-8">
          <Text className="text-2xl font-black text-black dark:text-white">
            Find your dream job in India
          </Text>
          <Text className="mt-3 text-base text-slate-700 dark:text-slate-300">
            Discover opportunities tailored to your skills with the power of a professional network and
            the speed of an optimized search engine.
          </Text>
        </View>

        <View className="mt-8 gap-6">
          {FEATURES.map((feature) => (
            <View key={feature.title} className="flex-row items-start">
              <View className="h-12 w-12 items-center justify-center rounded-lg bg-[#0875c9]">
                <Ionicons name={feature.icon} size={24} color="#ffffff" />
              </View>
              <View className="ml-4 flex-1">
                <Text className="text-lg font-black text-black dark:text-white">
                  {feature.title}
                </Text>
                <Text className="mt-1 text-sm text-slate-700 dark:text-slate-300">
                  {feature.body}
                </Text>
              </View>
            </View>
          ))}
        </View>

        <View className="mt-auto pt-20">
          <TouchableOpacity
            className="h-12 items-center justify-center rounded-lg bg-[#0568ad]"
            onPress={() => router.push('/signup')}
          >
            <Text className="text-base font-black text-white">Get Started</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
