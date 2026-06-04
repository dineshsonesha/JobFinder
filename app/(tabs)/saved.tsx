import { useState, useCallback } from 'react';
import { View, Text, FlatList, ActivityIndicator } from 'react-native';
import { useFocusEffect } from 'expo-router';
import JobCard from '../../src/components/JobCard';
import JobDetailSheet from '../../src/components/JobDetailSheet';
import { getSavedJobs, getJobs } from '../../src/utils/api';
import EmptyState from '../../src/components/EmptyState';
import { Job } from '../../src/types/job';

export default function SavedScreen() {
  const [savedJobs, setSavedJobs] = useState<Job[]>([]);
  const [allJobs, setAllJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  useFocusEffect(
    useCallback(() => {
      fetchData();
    }, [])
  );

  const fetchData = async () => {
    try {
      const [saved, all] = await Promise.all([getSavedJobs(), getJobs()]);
      setSavedJobs(saved);
      setAllJobs(all);
    } catch (error) {
      console.error('Error fetching saved jobs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveJob = (jobId: string) => {
    setSavedJobs(prev => prev.filter(job => (job._id || job.id) !== jobId));
  };

  const relatedJobs = allJobs.filter((job) => job._id !== selectedJob?._id);

  if (loading && savedJobs.length === 0) {
    return (
      <View className="flex-1 justify-center items-center bg-gray-50 dark:bg-slate-950">
        <ActivityIndicator size="large" color="#0369a1" />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-50 dark:bg-slate-950 px-4 pt-4 border-t border-gray-100 dark:border-slate-800">
      <View className="flex-row justify-between items-center mb-4">
        <Text className="text-xl font-bold text-gray-900 dark:text-slate-100">Saved Jobs</Text>
        <Text className="text-sm text-sky-700 dark:text-sky-400 font-bold">{savedJobs.length} Jobs</Text>
      </View>
      
      <FlatList
        data={savedJobs}
        keyExtractor={(item) => item._id || item.id}
        renderItem={({ item }) => (
          <JobCard 
            job={item} 
            onPress={setSelectedJob} 
            isSavedInitial={true}
            onSaveToggle={(isSaved) => {
              if (!isSaved) handleRemoveJob(item._id || item.id);
            }}
          />
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 24 }}
        ListEmptyComponent={<EmptyState title="No Saved Jobs" message="You haven't saved any jobs yet." />}
        onRefresh={fetchData}
        refreshing={loading}
      />

      <JobDetailSheet
        visible={!!selectedJob}
        job={selectedJob}
        relatedJobs={relatedJobs}
        onClose={() => setSelectedJob(null)}
        onSelectJob={setSelectedJob}
      />
    </View>
  );
}
