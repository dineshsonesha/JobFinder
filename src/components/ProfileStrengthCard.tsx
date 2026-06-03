import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileStrengthCard() {
  return (
    <View className="bg-sky-700 dark:bg-slate-900 rounded-xl p-5 mb-6 relative overflow-hidden border border-sky-700 dark:border-slate-800">
      {/* Background Graphic Mock */}
      <Ionicons 
        name="trending-up" 
        size={80} 
        color="rgba(255, 255, 255, 0.4)" 
        className="absolute -right-4 -top-2" 
      />
      
      <View className="flex-row justify-between mb-3 relative z-10">
        <Text className="text-white font-bold text-base drop-shadow-sm">Profile Strength</Text>
        <Text className="text-sky-100 dark:text-sky-400 font-bold text-base">70%</Text>
      </View>
      
      <View className="h-2.5 w-full bg-sky-50/50 dark:bg-slate-800 rounded-full mb-4 relative z-10">
        <View className="h-full bg-white dark:bg-sky-500 rounded-full" style={{ width: '70%' }} />
      </View>
      
      <View className="flex-row justify-between items-center relative z-10">
        <Text className="text-white dark:text-gray-300 text-sm font-semibold max-w-[80%] drop-shadow-sm">
          Add a certification to boost visibility
        </Text>
        <TouchableOpacity>
          <Text className="text-sky-100 dark:text-sky-400 font-bold text-sm">Update</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
