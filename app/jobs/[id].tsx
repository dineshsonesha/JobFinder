import { View, Text, ScrollView, ActivityIndicator, Alert } from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';
import { useState, useEffect } from 'react';
import { getJobById, applyToJob, saveJob } from '../../src/utils/api';
import Button from '../../src/components/Button';
import EmptyState from '../../src/components/EmptyState';
import { Job } from '../../src/types/job';

export default function JobDetailsScreen() {
  const { id } = useLocalSearchParams();
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    if (id) {
      fetchJobDetails();
    }
  }, [id]);

  const fetchJobDetails = async () => {
    try {
      const data = await getJobById(id as string);
      setJob(data);
    } catch (error) {
      console.error('Error fetching job details:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApply = async () => {
    if (!job) return;
    setActionLoading(true);
    try {
      await applyToJob(job._id || job.id);
      Alert.alert('Success', `You have successfully applied for the ${job.title} position.`);
    } catch (error) {
      Alert.alert('Error', 'Failed to apply for job.');
    } finally {
      setActionLoading(false);
    }
  };

  const handleSave = async () => {
    if (!job) return;
    setActionLoading(true);
    try {
      await saveJob(job._id || job.id);
      Alert.alert('Success', 'Job saved successfully.');
    } catch (error) {
      Alert.alert('Error', 'Failed to save job.');
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center bg-white dark:bg-slate-950">
        <ActivityIndicator size="large" color="#0369a1" />
      </View>
    );
  }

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
        <Button 
          title="Save Job" 
          variant="outline" 
          className="flex-1 inline-flex p-0 m-0 w-[45%]" 
          onPress={handleSave}
          disabled={actionLoading}
        />
        <Button 
          title="Apply Now" 
          className="flex-1 inline-flex p-0 m-0 w-[45%]"  
          onPress={handleApply}
          disabled={actionLoading}
        />
      </View>
    </View>
  );
}
