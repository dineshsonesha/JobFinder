import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen() {
  const MENU_ITEMS = [
    { id: 'resume', title: 'Resume', subtitle: 'rahul_cv_2023.pdf', icon: 'document-text-outline' },
    { id: 'experience', title: 'Experience', subtitle: '2 companies added', icon: 'briefcase-outline' },
    { id: 'education', title: 'Education', subtitle: 'Master of Design', icon: 'school-outline' },
    { id: 'skills', title: 'Skills', subtitle: '12 skills added', icon: 'bulb-outline' },
    { id: 'certifications', title: 'Certifications', subtitle: 'Add certifications', icon: 'ribbon-outline' },
    { id: 'languages', title: 'Languages', subtitle: 'English, Hindi', icon: 'globe-outline' },
  ] as const;

  return (
    <View className="flex-1 bg-gray-50 dark:bg-slate-950 border-t border-gray-100 dark:border-slate-800">
      <ScrollView className="flex-1 px-4 pt-4" showsVerticalScrollIndicator={false}>
        <Text className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-4">Profile</Text>

        <View className="bg-white dark:bg-slate-900 rounded-xl mb-4 border border-gray-200 dark:border-slate-800 overflow-hidden shadow-sm">
          <View className="bg-sky-50 dark:bg-slate-800 h-24 w-full relative">
            <TouchableOpacity className="absolute top-4 right-4 bg-white dark:bg-slate-700 w-8 h-8 rounded-full items-center justify-center shadow-sm">
              <Ionicons name="pencil" size={16} color="#64748b" />
            </TouchableOpacity>
          </View>

          <View className="items-center px-4 pb-6 relative -mt-12">
            <View className="w-24 h-24 rounded-full bg-gray-200 dark:bg-slate-700 items-center justify-center border-4 border-white dark:border-slate-900 mb-3">
              <Text className="text-2xl font-bold text-sky-800 dark:text-slate-100">RS</Text>
            </View>

            <Text className="text-xl font-bold text-gray-900 dark:text-white mb-1">Rahul Sharma</Text>
            <Text className="text-sm text-gray-600 dark:text-gray-400 mb-4">UX Designer - Mumbai</Text>

            <View className="bg-green-50 dark:bg-green-950/40 border border-green-200 dark:border-green-900 px-4 py-1.5 rounded-full flex-row items-center">
              <View className="w-2 h-2 rounded-full bg-green-600 mr-2" />
              <Text className="text-green-800 dark:text-green-400 text-xs font-bold">Open to work</Text>
            </View>
          </View>
        </View>

        <View className="bg-white dark:bg-slate-900 rounded-xl p-5 mb-4 border border-gray-200 dark:border-slate-800 shadow-sm">
          <View className="flex-row justify-between mb-3">
            <Text className="text-gray-900 dark:text-white font-bold text-base">Profile Strength</Text>
            <Text className="text-sky-700 dark:text-sky-400 font-bold text-sm">Intermediate</Text>
          </View>

          <View className="h-2.5 w-full bg-gray-100 dark:bg-slate-800 rounded-full mb-4">
            <View className="h-full bg-sky-700 dark:bg-sky-500 rounded-full" style={{ width: '60%' }} />
          </View>

          <Text className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
            Add your education details to boost your profile strength by 20%.
          </Text>
        </View>

        <View className="bg-white dark:bg-slate-900 rounded-xl mb-8 border border-gray-200 dark:border-slate-800 shadow-sm">
          {MENU_ITEMS.map((item, index) => (
            <TouchableOpacity
              key={item.id}
              className={`flex-row items-center p-4 ${index !== MENU_ITEMS.length - 1 ? 'border-b border-gray-100 dark:border-slate-800' : ''}`}
            >
              <View className="w-12 h-12 rounded-full bg-gray-50 dark:bg-slate-800 items-center justify-center mr-4 border border-gray-100 dark:border-slate-700">
                <Ionicons name={item.icon} size={20} color="#64748b" />
              </View>

              <View className="flex-1">
                <Text className="text-base font-bold text-gray-900 dark:text-white mb-0.5">{item.title}</Text>
                <Text className="text-sm text-gray-500 dark:text-gray-400">{item.subtitle}</Text>
              </View>

              <Ionicons name="chevron-forward" size={20} color="#94a3b8" />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}
