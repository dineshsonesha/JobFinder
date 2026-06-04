import { useState, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity, TextInput, ActivityIndicator, RefreshControl, ScrollView } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import JobCard from '../../src/components/JobCard';
import JobDetailSheet from '../../src/components/JobDetailSheet';
import { getJobs, getProfile } from '../../src/utils/api';
import EmptyState from '../../src/components/EmptyState';
import { Job } from '../../src/types/job';

const FILTERS = ['Full-time', 'Contract', 'Remote', 'Hybrid', 'On-site'];
const SORT_OPTIONS = [
  { label: 'Newest', value: 'newest' },
  { label: 'Salary (High-Low)', value: 'salary' },
];

export default function JobsScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState('newest');
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useFocusEffect(
    useCallback(() => {
      fetchData();
    }, [])
  );

  const fetchData = async () => {
    try {
      const [jobsData, profileData] = await Promise.all([getJobs(), getProfile()]);
      setJobs(jobsData);
      setUser(profileData);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchData();
  };

  const toggleFilter = (filter: string) => {
    setSelectedFilter(selectedFilter === filter ? null : filter);
  };

  const filteredJobs = jobs
    .filter((job) => {
      const matchesSearch = 
        job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesFilter = !selectedFilter || 
        job.type === selectedFilter || 
        job.workType === selectedFilter;
      
      return matchesSearch && matchesFilter;
    })
    .sort((a, b) => {
      if (sortBy === 'salary') {
        // Simple numeric extraction from salary string (e.g. "INR 18-25LPA")
        const getVal = (s: string) => {
          const match = s.match(/\d+/);
          return match ? parseInt(match[0]) : 0;
        };
        return getVal(b.salary) - getVal(a.salary);
      }
      // Default newest (based on postedAt or createdAt)
      return new Date(b.postedAt || 0).getTime() - new Date(a.postedAt || 0).getTime();
    });

  const relatedJobs = jobs.filter((job) => job._id !== selectedJob?._id);

  if (loading && !refreshing) {
    return (
      <View className="flex-1 justify-center items-center bg-gray-50 dark:bg-slate-950">
        <ActivityIndicator size="large" color="#0369a1" />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-50 dark:bg-slate-950 border-t border-gray-100 dark:border-slate-800">
      <View className="px-4 pt-4 pb-3 bg-white dark:bg-slate-950 border-b border-gray-100 dark:border-slate-800">
        <Text className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-3">Search jobs</Text>

        <View className="flex-row items-center bg-white dark:bg-slate-900 border border-gray-300 dark:border-slate-700 rounded-lg px-3 py-2.5 mb-3 shadow-sm">
          <Ionicons name="search" size={20} color="#6b7280" />
          <TextInput
            className="flex-1 ml-2 text-base text-gray-800 dark:text-gray-200"
            placeholder="Role, company, keyword..."
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        <View className="flex-row items-center justify-between mb-2">
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
            {FILTERS.map((filter) => {
              const isSelected = selectedFilter === filter;
              return (
                <TouchableOpacity
                  key={filter}
                  onPress={() => toggleFilter(filter)}
                  className={`px-4 py-1.5 rounded-full border ${
                    isSelected 
                      ? 'bg-sky-700 border-sky-700' 
                      : 'bg-white dark:bg-slate-900 border-gray-200 dark:border-slate-800'
                  }`}
                >
                  <Text className={`font-semibold text-xs ${isSelected ? 'text-white' : 'text-gray-700 dark:text-gray-300'}`}>
                    {filter}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        <View className="flex-row items-center mt-1">
          <Text className="text-[10px] font-bold text-slate-500 mr-2">SORT BY:</Text>
          {SORT_OPTIONS.map((opt) => (
            <TouchableOpacity 
              key={opt.value} 
              onPress={() => setSortBy(opt.value)}
              className="mr-4"
            >
              <Text className={`text-xs font-bold ${sortBy === opt.value ? 'text-sky-700 underline' : 'text-slate-400'}`}>
                {opt.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View className="flex-1 px-4">
        <Text className="text-gray-600 dark:text-gray-400 my-4 text-sm font-medium">
          {filteredJobs.length} results found
        </Text>

        <FlatList
          data={filteredJobs}
          keyExtractor={(item) => item._id || item.id}
          renderItem={({ item }) => (
            <JobCard 
              job={item} 
              onPress={setSelectedJob} 
              isSavedInitial={user?.savedJobs?.some((id: any) => (id._id || id) === (item._id || item.id))}
            />
          )}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 24 }}
          ListEmptyComponent={<EmptyState title="No Jobs Found" message="Try adjusting your search or filters." />}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#0369a1']} />
          }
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
