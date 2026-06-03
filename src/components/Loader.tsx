import { View, ActivityIndicator, Text } from 'react-native';

interface LoaderProps {
  message?: string;
  fullScreen?: boolean;
}

export default function Loader({ message = 'Loading...', fullScreen = false }: LoaderProps) {
  return (
    <View className={`${fullScreen ? 'flex-1 bg-gray-50' : 'py-8'} items-center justify-center`}>
      <ActivityIndicator size="large" color="#2563EB" />
      {message && <Text className="mt-4 text-gray-500 font-medium">{message}</Text>}
    </View>
  );
}
