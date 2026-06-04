import { useState, useCallback } from 'react';
import { View, Text, TouchableOpacity, ScrollView, ActivityIndicator, RefreshControl } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { getNotifications, markAllAsRead, markAsRead } from '../../src/utils/api';
import EmptyState from '../../src/components/EmptyState';

export default function AlertsScreen() {
  const [notifications, setNotifications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useFocusEffect(
    useCallback(() => {
      fetchNotifications();
    }, [])
  );

  const fetchNotifications = async () => {
    try {
      const data = await getNotifications();
      setNotifications(data);
    } catch (error) {
      console.error('Error fetching notifications:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleMarkAllRead = async () => {
    try {
      await markAllAsRead();
      setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    } catch (error) {
      console.error(error);
    }
  };

  const handleMarkRead = async (id: string) => {
    try {
      await markAsRead(id);
      setNotifications(prev => prev.map(n => n._id === id ? { ...n, read: true } : n));
    } catch (error) {
      console.error(error);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchNotifications();
  };

  const getTimeAgo = (date: string) => {
    const now = new Date();
    const then = new Date(date);
    const diffInSeconds = Math.floor((now.getTime() - then.getTime()) / 1000);
    
    if (diffInSeconds < 60) return 'Just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    return `${Math.floor(diffInSeconds / 86400)}d ago`;
  };

  if (loading && !refreshing) {
    return (
      <View className="flex-1 justify-center items-center bg-gray-50 dark:bg-slate-950">
        <ActivityIndicator size="large" color="#0369a1" />
      </View>
    );
  }

  return (
    <ScrollView
      className="flex-1 bg-gray-50 dark:bg-slate-950 border-t border-gray-100 dark:border-slate-800"
      contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 18, paddingBottom: 24 }}
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#0369a1']} />
      }
    >
      <View className="mb-4 flex-row items-center justify-between">
        <Text className="text-xl font-bold text-gray-900 dark:text-slate-100">
          Notifications
        </Text>
        {notifications.some(n => !n.read) && (
          <TouchableOpacity onPress={handleMarkAllRead}>
            <Text className="text-sm font-semibold text-sky-700 dark:text-sky-400">Mark all as read</Text>
          </TouchableOpacity>
        )}
      </View>

      {notifications.length === 0 ? (
        <EmptyState title="No Notifications" message="You're all caught up! New alerts will appear here." />
      ) : (
        <View className="gap-3">
          {notifications.map((item) => (
            <TouchableOpacity
              key={item._id}
              onPress={() => !item.read && handleMarkRead(item._id)}
              className={`relative rounded-lg border bg-white dark:bg-slate-900 ${
                !item.read ? 'border-slate-300 shadow-md' : 'border-gray-200 opacity-80'
              }`}
              style={{
                paddingLeft: 42,
                paddingRight: 14,
                paddingTop: 16,
                paddingBottom: 16,
              }}
            >
              {!item.read && (
                <View className="absolute bottom-0 left-0 top-0 w-1.5 rounded-l-lg bg-sky-700 dark:bg-sky-500" />
              )}

              <View
                className={`absolute left-6 top-[25px] h-2.5 w-2.5 rounded-full ${
                  !item.read ? 'bg-sky-700' : 'bg-slate-300'
                }`}
              />

              <View className="mb-2 flex-row items-start justify-between gap-3">
                <Text
                  className={`flex-1 text-base font-bold leading-5 ${
                    !item.read ? 'text-black dark:text-white' : 'text-zinc-800 dark:text-slate-100'
                  }`}
                >
                  {item.title}
                </Text>
                <Text
                  className={`mt-0.5 text-sm font-medium ${
                    !item.read ? 'text-sky-700 dark:text-sky-400' : 'text-slate-500'
                  }`}
                >
                  {getTimeAgo(item.createdAt)}
                </Text>
              </View>

              <Text className="text-sm leading-5 text-gray-600 dark:text-slate-300">
                {item.body}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </ScrollView>
  );
}
