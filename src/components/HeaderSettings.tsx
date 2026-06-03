import { useState } from 'react';
import { Alert, Modal, Platform, Pressable, Switch, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useColorScheme } from 'nativewind';
import { router } from 'expo-router';

export default function HeaderSettings() {
  const [visible, setVisible] = useState(false);
  const { colorScheme, toggleColorScheme } = useColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <>
      <TouchableOpacity onPress={() => setVisible(true)} className="mr-4">
        <Ionicons name="settings-outline" size={24} color={isDark ? '#38bdf8' : '#0369a1'} />
      </TouchableOpacity>

      <Modal visible={visible} transparent animationType="fade">
        <Pressable className="flex-1" style={{ backgroundColor: 'rgba(0,0,0,0.3)' }} onPress={() => setVisible(false)}>
          <Pressable
            className="absolute top-16 right-4 bg-white dark:bg-slate-900 rounded-xl shadow-lg p-4 w-56 border border-gray-100 dark:border-slate-700"
            onPress={(event) => event.stopPropagation()}
          >
            <Text className="text-sm text-gray-500 dark:text-gray-400 mb-3 font-medium uppercase">
              Settings
            </Text>

            <View className="flex-row items-center justify-between py-3 border-b border-gray-100 dark:border-gray-700 mb-2">
              <View className="flex-row items-center">
                <Ionicons name={isDark ? 'moon' : 'sunny'} size={20} color={isDark ? '#cbd5e1' : '#4b5563'} />
                <Text className="ml-3 text-base text-gray-800 dark:text-gray-200 font-medium">Dark Mode</Text>
              </View>
              <Switch
                value={isDark}
                onValueChange={toggleColorScheme}
                trackColor={{ false: '#d1d5db', true: '#0284c7' }}
                thumbColor={Platform.OS === 'ios' ? '#fff' : isDark ? '#fff' : '#f8fafc'}
              />
            </View>

            <TouchableOpacity
              className="flex-row items-center py-3"
              onPress={() => {
                setVisible(false);
                Alert.alert('Logout', 'You have been logged out successfully.');
              }}
            >
              <Ionicons name="log-out-outline" size={20} color="#ef4444" />
              <Text className="ml-3 text-base text-red-500 font-medium">Logout</Text>
            </TouchableOpacity>
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}
