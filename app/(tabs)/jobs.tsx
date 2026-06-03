import { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import JobCard from '../../src/components/JobCard';
import JobDetailSheet from '../../src/components/JobDetailSheet';
import { MOCK_JOBS } from '../../src/utils/mockData';
import EmptyState from '../../src/components/EmptyState';
import { Job } from '../../src/types/job';

const FILTERS = ['Full-time', 'Remote', 'Fresher ok'];

export default function JobsScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<string | null>(null);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const relatedJobs = MOCK_JOBS.filter((job) => job.id !== selectedJob?.id);

  const toggleFilter = (filter: string) => {
    setSelectedFilter(selectedFilter === filter ? null : filter);
  };

  return (
    <View className="flex-1 bg-gray-50 dark:bg-slate-950 border-t border-gray-100 dark:border-slate-800">
      <View className="px-4 pt-4 pb-3 bg-white dark:bg-slate-950 border-b border-gray-100 dark:border-slate-800">
        <Text className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-3">Search jobs</Text>

        <View className="flex-row items-center bg-white dark:bg-slate-900 border border-gray-300 dark:border-slate-700 rounded-lg px-3 py-2.5 mb-3 shadow-sm">
          <Ionicons name="search" size={20} color="#6b7280" />
          <TextInput
            className="flex-1 ml-2 text-base text-gray-800 dark:text-gray-200"
            placeholder="Role, company, keyword..."
            placeholderTextColor="#9ca3af"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        <View className="flex-row gap-2 mb-2">
          {selectedFilter ? (
            <TouchableOpacity
              className="flex-row items-center border border-red-200 bg-red-50 dark:bg-red-950/40 px-3 py-1.5 rounded-lg"
              onPress={() => setSelectedFilter(null)}
            >
              <Ionicons name="close" size={16} color="#ef4444" />
              <Text className="ml-1 text-red-600 dark:text-red-400 font-semibold text-sm">Clear</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity className="flex-row items-center border border-gray-300 dark:border-slate-600 px-3 py-1.5 rounded-lg">
              <Ionicons name="options-outline" size={16} color="#4b5563" />
              <Text className="ml-1 text-gray-700 dark:text-gray-300 font-semibold text-sm">Filters</Text>
            </TouchableOpacity>
          )}

          {FILTERS.map((filter) => {
            const isSelected = selectedFilter === filter;

            return (
              <TouchableOpacity
                key={filter}
                onPress={() => toggleFilter(filter)}
                className={`px-3 py-1.5 rounded-lg ${
                  isSelected
                    ? 'bg-sky-700 dark:bg-sky-600 border border-sky-700 dark:border-sky-600'
                    : 'bg-gray-100 dark:bg-slate-900 border border-transparent dark:border-slate-700'
                }`}
              >
                <Text className={`font-semibold text-sm ${isSelected ? 'text-white' : 'text-gray-700 dark:text-gray-300'}`}>
                  {filter}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      <View className="flex-1 px-4">
        <Text className="text-gray-600 dark:text-gray-400 my-4 text-sm font-medium">
          248 results - Pune
        </Text>

        <FlatList
          data={MOCK_JOBS}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <JobCard job={item} onPress={setSelectedJob} />}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 24 }}
          ListEmptyComponent={<EmptyState title="No Jobs Available" message="Check back later for new opportunities." />}
        />
      </View>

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
