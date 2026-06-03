import { View, Text, TouchableOpacity, ScrollView } from 'react-native';

const notifications = [
  {
    id: 'shortlisted',
    unread: true,
    title: 'Wipro shortlisted you',
    body: 'Please select an interview slot to proceed with the next technical round.',
    time: '2h ago',
    action: 'Select Slot',
  },
  {
    id: 'jobs',
    unread: false,
    title: '12 new jobs match your profile',
    body: 'Check out the latest recommendations tailored to your skills in software engineering.',
    time: '1d ago',
  },
  {
    id: 'profile',
    unread: false,
    title: 'Profile viewed 4 times',
    body: 'Recruiters from top tech firms have viewed your profile this week. Keep your skills updated!',
    time: '3d ago',
  },
];

export default function AlertsScreen() {
  return (
    <ScrollView
      className="flex-1 bg-gray-50 dark:bg-slate-950 border-t border-gray-100 dark:border-slate-800"
      contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 18, paddingBottom: 24 }}
      showsVerticalScrollIndicator={false}
    >
      <View className="mb-4 flex-row items-center justify-between">
        <Text className="text-xl font-bold text-gray-900 dark:text-slate-100">
          Notifications
        </Text>
        <TouchableOpacity>
          <Text className="text-sm font-semibold text-sky-700 dark:text-sky-400">Mark all as read</Text>
        </TouchableOpacity>
      </View>

      <View className="gap-3">
        {notifications.map((item) => (
          <View
            key={item.id}
            className={`relative rounded-lg border bg-white dark:bg-slate-900 ${
              item.unread ? 'border-slate-300' : 'border-gray-200'
            }`}
            style={{
              paddingLeft: 42,
              paddingRight: 14,
              paddingTop: 16,
              paddingBottom: 16,
              shadowColor: '#000',
              shadowOpacity: 0.03,
              shadowRadius: 2,
              shadowOffset: { width: 0, height: 1 },
              elevation: 1,
            }}
          >
            {item.unread && (
              <View className="absolute bottom-0 left-0 top-0 w-1.5 rounded-l-lg bg-sky-700 dark:bg-sky-500" />
            )}

            <View
              className={`absolute left-6 top-[25px] h-2.5 w-2.5 rounded-full ${
                item.unread ? 'bg-red-700' : 'bg-slate-300'
              }`}
            />

            <View className="mb-2 flex-row items-start justify-between gap-3">
              <Text
                className={`flex-1 text-base font-bold leading-5 ${
                  item.unread ? 'text-black dark:text-white' : 'text-zinc-800 dark:text-slate-100'
                }`}
              >
                {item.title}
              </Text>
              <Text
                className={`mt-0.5 text-sm font-medium ${
                  item.unread ? 'text-sky-700 dark:text-sky-400' : 'text-slate-500'
                }`}
              >
                {item.time}
              </Text>
            </View>

            <Text className="text-sm leading-5 text-gray-600 dark:text-slate-300">
              {item.body}
            </Text>

            {item.action && (
              <TouchableOpacity className="mt-4 h-11 w-32 items-center justify-center rounded-md bg-sky-700 dark:bg-sky-600">
                <Text className="text-base font-bold text-white">{item.action}</Text>
              </TouchableOpacity>
            )}
          </View>
        ))}
      </View>
    </ScrollView>
  );
}
