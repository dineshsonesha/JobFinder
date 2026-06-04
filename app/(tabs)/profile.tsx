import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator, Modal, TextInput, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useState, useEffect } from 'react';
import { getProfile, logout, updateProfile } from '../../src/utils/api';
import { router } from 'expo-router';

export default function ProfileScreen() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);
  const [inputValue, setInputValue] = useState('');
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const data = await getProfile();
      setUser(data);
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    router.replace('/login');
  };

  const openEditModal = (item: any) => {
    setEditingItem(item);
    setInputValue('');
    setModalVisible(true);
  };

  const handleUpdate = async () => {
    if (!inputValue.trim()) {
      Alert.alert('Error', 'Please enter a value');
      return;
    }

    setUpdating(true);
    try {
      let updatedData = { ...user };
      const field = editingItem.id;

      if (Array.isArray(user[field])) {
        updatedData[field] = [...user[field], inputValue];
      } else {
        updatedData[field] = inputValue;
      }

      const data = await updateProfile(updatedData);
      setUser(data);
      setModalVisible(false);
      Alert.alert('Success', `${editingItem.title} updated successfully`);
    } catch (error) {
      console.error('Error updating profile:', error);
      Alert.alert('Error', 'Failed to update profile');
    } finally {
      setUpdating(false);
    }
  };

  const calculateStrength = () => {
    if (!user) return 0;
    let strength = 20; // Base strength for name/email
    if (user.resume) strength += 20;
    if (user.experience?.length > 0) strength += 15;
    if (user.education?.length > 0) strength += 15;
    if (user.skills?.length > 0) strength += 10;
    if (user.certifications?.length > 0) strength += 10;
    if (user.languages?.length > 0) strength += 10;
    return strength;
  };

  const strength = calculateStrength();
  const getStrengthLabel = (val: number) => {
    if (val <= 30) return 'Beginner';
    if (val <= 70) return 'Intermediate';
    return 'Advanced';
  };

  const MENU_ITEMS = [
    { 
      id: 'resume', 
      title: 'Resume', 
      subtitle: user?.resume ? 'Resume uploaded' : 'Not uploaded', 
      icon: 'document-text-outline' as const 
    },
    { 
      id: 'experience', 
      title: 'Experience', 
      subtitle: user?.experience?.length > 0 ? `${user.experience.length} items added` : 'Add experience', 
      icon: 'briefcase-outline' as const 
    },
    { 
      id: 'education', 
      title: 'Education', 
      subtitle: user?.education?.length > 0 ? `${user.education.length} items added` : 'Add education', 
      icon: 'school-outline' as const 
    },
    { 
      id: 'skills', 
      title: 'Skills', 
      subtitle: user?.skills?.length > 0 ? `${user.skills.length} skills added` : 'Add skills', 
      icon: 'bulb-outline' as const 
    },
    { 
      id: 'certifications', 
      title: 'Certifications', 
      subtitle: user?.certifications?.length > 0 ? `${user.certifications.length} items added` : 'Add certifications', 
      icon: 'ribbon-outline' as const 
    },
    { 
      id: 'languages', 
      title: 'Languages', 
      subtitle: user?.languages?.length > 0 ? user.languages.join(', ') : 'Add languages', 
      icon: 'globe-outline' as const 
    },
  ];

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center bg-gray-50 dark:bg-slate-950">
        <ActivityIndicator size="large" color="#0369a1" />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-50 dark:bg-slate-950 border-t border-gray-100 dark:border-slate-800">
      <ScrollView className="flex-1 px-4 pt-4" showsVerticalScrollIndicator={false}>
        <View className="flex-row justify-between items-center mb-4">
          <Text className="text-xl font-bold text-gray-900 dark:text-slate-100">Profile</Text>
          <TouchableOpacity onPress={handleLogout}>
            <Ionicons name="log-out-outline" size={24} color="#ef4444" />
          </TouchableOpacity>
        </View>

        <View className="bg-white dark:bg-slate-900 rounded-xl mb-4 border border-gray-200 dark:border-slate-800 overflow-hidden shadow-sm">
          <View className="bg-sky-50 dark:bg-slate-800 h-24 w-full relative">
            <TouchableOpacity className="absolute top-4 right-4 bg-white dark:bg-slate-700 w-8 h-8 rounded-full items-center justify-center shadow-sm">
              <Ionicons name="pencil" size={16} color="#64748b" />
            </TouchableOpacity>
          </View>

          <View className="items-center px-4 pb-6 relative -mt-12">
            <View className="w-24 h-24 rounded-full bg-gray-200 dark:bg-slate-700 items-center justify-center border-4 border-white dark:border-slate-900 mb-3">
              <Text className="text-2xl font-bold text-sky-800 dark:text-slate-100">
                {user?.name?.charAt(0).toUpperCase() || 'U'}
              </Text>
            </View>

            <Text className="text-xl font-bold text-gray-900 dark:text-white mb-1">{user?.name || 'User'}</Text>
            <Text className="text-sm text-gray-600 dark:text-gray-400 mb-4">{user?.email || 'email@example.com'}</Text>

            <View className="bg-green-50 dark:bg-green-950/40 border border-green-200 dark:border-green-900 px-4 py-1.5 rounded-full flex-row items-center">
              <View className="w-2 h-2 rounded-full bg-green-600 mr-2" />
              <Text className="text-green-800 dark:text-green-400 text-xs font-bold">Open to work</Text>
            </View>
          </View>
        </View>

        <View className="bg-white dark:bg-slate-900 rounded-xl p-5 mb-4 border border-gray-200 dark:border-slate-800 shadow-sm">
          <View className="flex-row justify-between mb-3">
            <Text className="text-gray-900 dark:text-white font-bold text-base">Profile Strength</Text>
            <Text className="text-sky-700 dark:text-sky-400 font-bold text-sm">{getStrengthLabel(strength)}</Text>
          </View>

          <View className="h-2.5 w-full bg-gray-100 dark:bg-slate-800 rounded-full mb-4">
            <View className="h-full bg-sky-700 dark:bg-sky-500 rounded-full" style={{ width: `${strength}%` }} />
          </View>

          <Text className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
            {strength < 100 
              ? `Complete your profile to boost your strength and visibility to recruiters.` 
              : `Your profile is complete! You have maximum visibility to recruiters.`}
          </Text>
        </View>

        <View className="bg-white dark:bg-slate-900 rounded-xl mb-8 border border-gray-200 dark:border-slate-800 shadow-sm">
          {MENU_ITEMS.map((item, index) => (
            <TouchableOpacity
              key={item.id}
              onPress={() => openEditModal(item)}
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

      {/* Edit Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View className="flex-1 justify-end bg-black/50">
          <View className="bg-white dark:bg-slate-900 p-6 rounded-t-3xl">
            <View className="flex-row justify-between items-center mb-6">
              <Text className="text-xl font-bold text-gray-900 dark:text-white">
                Add {editingItem?.title}
              </Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Ionicons name="close" size={24} color="#64748b" />
              </TouchableOpacity>
            </View>

            <TextInput
              className="bg-gray-100 dark:bg-slate-800 p-4 rounded-xl text-gray-900 dark:text-white mb-6"
              placeholder={`Enter ${editingItem?.title?.toLowerCase()}`}
              placeholderTextColor="#94a3b8"
              value={inputValue}
              onChangeText={setInputValue}
              autoFocus
            />

            <TouchableOpacity
              className="bg-sky-700 dark:bg-sky-600 p-4 rounded-xl items-center"
              onPress={handleUpdate}
              disabled={updating}
            >
              {updating ? (
                <ActivityIndicator color="#white" />
              ) : (
                <Text className="text-white font-bold text-base">Save Details</Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}
