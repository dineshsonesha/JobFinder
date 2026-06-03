import { View, Text, ScrollView } from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';
import { MOCK_JOBS } from '../../src/utils/mockData';
import Button from '../../src/components/Button';
import EmptyState from '../../src/components/EmptyState';

export default function JobDetailsScreen() {
  const { id } = useLocalSearchParams();
  const job = MOCK_JOBS.find(j => j.id === id);

  if (!job) {
    return <EmptyState title="Job Not Found" message="The job you are looking for does not exist." />;
  }
  
  return (
    <View className="flex-1 bg-white dark:bg-slate-950">
      <Stack.Screen options={{ title: 'Job Details' }} />
      <ScrollView className="flex-1 p-5" showsVerticalScrollIndicator={false}>
        <Text className="text-3xl font-extrabold text-gray-900 dark:text-white mb-2">{job.title}</Text>
        <Text className="text-xl font-medium text-sky-700 dark:text-sky-400 mb-6">{job.company}</Text>

        <View className="flex-row flex-wrap gap-2 mb-6">
          <View className="bg-gray-100 dark:bg-slate-900 px-3 py-1.5 rounded-lg border border-transparent dark:border-slate-800">
            <Text className="text-gray-700 dark:text-slate-300 font-medium">{job.location}</Text>
          </View>
          <View className="bg-gray-100 dark:bg-slate-900 px-3 py-1.5 rounded-lg border border-transparent dark:border-slate-800">
            <Text className="text-gray-700 dark:text-slate-300 font-medium">{job.type}</Text>
          </View>
          <View className="bg-green-100 dark:bg-green-950/40 px-3 py-1.5 rounded-lg border border-transparent dark:border-green-900">
            <Text className="text-green-700 dark:text-green-400 font-medium">{job.salary}</Text>
          </View>
        </View>

        <Text className="text-lg font-bold text-gray-900 dark:text-white mb-3">Job Description</Text>
        <Text className="text-gray-600 dark:text-slate-400 text-base leading-relaxed mb-8">
          {job.description}
        </Text>

      </ScrollView>

      {/* Fixed bottom action buttons */}
      <View className="p-4 border-t border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-950 flex-row gap-4 pb-8">
        <Button title="Save Job" variant="outline" className="flex-1 inline-flex p-0 m-0 w-[45%]" />
        <Button title="Apply Now" className="flex-1 inline-flex p-0 m-0 w-[45%]"  />
      </View>
    </View>
  );
}
