import { View, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Job } from '../types/job';

interface JobCardProps {
  job: Job;
  onPress?: (job: Job) => void;
}

export default function JobCard({ job, onPress }: JobCardProps) {
  return (
    <Pressable
      className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-sm border border-gray-200 dark:border-slate-800 mb-4 w-full active:opacity-70"
      onPress={() => onPress?.(job)}
    >
      <View className="flex-row mb-3">
        <View className={`w-12 h-12 rounded-lg items-center justify-center mr-4 ${job.logoColor || 'bg-sky-700'}`}>
          <Text className="text-white text-lg font-bold">{job.logoLetter || ''}</Text>
        </View>

        <View className="flex-1 justify-center">
          <Text className="text-lg font-bold text-gray-900 dark:text-white mb-0.5">{job.title}</Text>
          <Text className="text-sm text-gray-600 dark:text-gray-400">{job.company} - {job.location}</Text>
        </View>
      </View>

      {job.tags && (
        <View className="flex-row flex-wrap gap-2 mb-4">
          {job.tags.map((tag) => (
            <View key={tag} className="bg-gray-100 dark:bg-slate-800 px-3 py-1 rounded-full">
              <Text className="text-gray-700 dark:text-gray-300 text-xs font-semibold">{tag}</Text>
            </View>
          ))}
        </View>
      )}

      <View className="flex-row justify-between items-end">
        <View>
          <Text className="text-xs text-gray-500 dark:text-gray-400 mb-2">{job.postedAt}</Text>

          {job.easyApply && (
            <View className="flex-row items-center bg-green-100/80 dark:bg-green-950/40 px-2 py-1 rounded-md self-start">
              <Ionicons name="flash" size={12} color="#15803d" />
              <Text className="text-green-700 dark:text-green-400 text-xs font-bold ml-1">Easy Apply</Text>
            </View>
          )}

          {job.urgent && (
            <View className="flex-row items-center bg-sky-100/80 dark:bg-sky-950/40 px-2 py-1 rounded-md self-start">
              <Ionicons name="flame" size={12} color="#0369a1" />
              <Text className="text-sky-700 dark:text-sky-400 text-xs font-bold ml-1">Urgent</Text>
            </View>
          )}
        </View>

        <Ionicons name="bookmark-outline" size={24} color="#94a3b8" />
      </View>
    </Pressable>
  );
}
