import { useState } from 'react';
import { View, Text, FlatList } from 'react-native';
import JobCard from '../../src/components/JobCard';
import JobDetailSheet from '../../src/components/JobDetailSheet';
import { MOCK_JOBS } from '../../src/utils/mockData';
import EmptyState from '../../src/components/EmptyState';
import { Job } from '../../src/types/job';

export default function SavedScreen() {
  // Mocking saved jobs by picking 1 or 2 jobs
  const savedJobs = MOCK_JOBS.slice(1, 2);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const relatedJobs = MOCK_JOBS.filter((job) => job.id !== selectedJob?.id);

  return (
    <View className="flex-1 bg-gray-50 dark:bg-slate-950 px-4 pt-4 border-t border-gray-100 dark:border-slate-800">
      <Text className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-4">Saved Jobs</Text>
      
      <FlatList
        data={savedJobs}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <JobCard job={item} onPress={setSelectedJob} />}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 24 }}
        ListEmptyComponent={<EmptyState title="No Saved Jobs" message="You haven't saved any jobs yet." />}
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
