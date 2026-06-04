import { View, Text, Pressable, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Job } from '../types/job';
import { useState, useEffect } from 'react';
import { saveJob, unsaveJob } from '../utils/api';

interface JobCardProps {
  job: Job;
  onPress?: (job: Job) => void;
  isSavedInitial?: boolean;
  onSaveToggle?: (isSaved: boolean) => void;
}

export default function JobCard({ job, onPress, isSavedInitial = false, onSaveToggle }: JobCardProps) {
  const [isSaved, setIsSaved] = useState(isSavedInitial);
  const [loading, setLoading] = useState(false);

  // Sync internal state with prop changes (e.g. when parent re-fetches user data)
  useEffect(() => {
    setIsSaved(isSavedInitial);
  }, [isSavedInitial]);

  const handleToggleSave = async () => {
    setLoading(true);
    try {
      if (isSaved) {
        await unsaveJob(job._id || job.id);
        setIsSaved(false);
        onSaveToggle?.(false);
      } else {
        await saveJob(job._id || job.id);
        setIsSaved(true);
        onSaveToggle?.(true);
      }
    } catch (error) {
      console.error('Error toggling save:', error);
      Alert.alert('Error', 'Failed to update saved jobs');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Pressable
      className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-sm border border-gray-200 dark:border-slate-800 mb-4 w-full active:opacity-70"
      onPress={() => onPress?.(job)}
    >
      <View className="flex-row mb-3">
        <View className={`w-12 h-12 rounded-lg items-center justify-center mr-4 ${job.logoColor || 'bg-sky-700'}`}>
          <Text className="text-white text-lg font-bold">{job.logoLetter || (job.company ? job.company.charAt(0) : '')}</Text>
        </View>

        <View className="flex-1 justify-center">
          <Text className="text-lg font-bold text-gray-900 dark:text-white mb-0.5">{job.title}</Text>
          <Text className="text-sm text-gray-600 dark:text-gray-400">{job.company} - {job.location}</Text>
        </View>
      </View>

      {job.tags && job.tags.length > 0 && (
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

          <View className="flex-row gap-2">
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
        </View>

        <TouchableOpacity onPress={handleToggleSave} disabled={loading}>
          <Ionicons 
            name={isSaved ? "bookmark" : "bookmark-outline"} 
            size={24} 
            color={isSaved ? "#0369a1" : "#94a3b8"} 
          />
        </TouchableOpacity>
      </View>
    </Pressable>
  );
}
