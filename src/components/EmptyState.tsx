import { View, Text } from 'react-native';

interface EmptyStateProps {
  title?: string;
  message?: string;
}

export default function EmptyState({ 
  title = 'No Data Found', 
  message = 'We could not find anything here at the moment.' 
}: EmptyStateProps) {
  return (
    <View className="flex-1 items-center justify-center py-12 px-4">
      <Text className="text-2xl font-bold text-gray-800 dark:text-slate-100 mb-2 text-center">{title}</Text>
      <Text className="text-gray-500 dark:text-slate-400 text-center text-base">{message}</Text>
    </View>
  );
}
