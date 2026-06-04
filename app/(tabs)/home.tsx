import { useState, useCallback } from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator, RefreshControl } from 'react-native';
import { useFocusEffect } from 'expo-router';
import JobCard from '../../src/components/JobCard';
import JobDetailSheet from '../../src/components/JobDetailSheet';
import { getJobs, getProfile } from '../../src/utils/api';
import ProfileStrengthCard from '../../src/components/ProfileStrengthCard';
import { Job } from '../../src/types/job';

const COMPANIES = [
  { name: 'Apex', letter: 'A', color: 'text-sky-700 dark:text-sky-400' },
  { name: 'Global', letter: 'G', color: 'text-orange-500' },
  { name: 'Zenith', letter: 'Z', color: 'text-green-600' },
  { name: 'Nexus', letter: 'N', color: 'text-black dark:text-white' },
];

export default function HomeScreen() {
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

  const relatedJobs = jobs.filter((job) => job._id !== selectedJob?._id);

  if (loading && !refreshing) {
    return (
      <View className="flex-1 justify-center items-center bg-gray-50 dark:bg-slate-950">
        <ActivityIndicator size="large" color="#0369a1" />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-50 dark:bg-slate-950">
      <ScrollView 
        className="flex-1" 
        contentContainerStyle={{ padding: 16 }}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#0369a1']} />
        }
      >
        <Text className="text-xl font-bold text-gray-900 dark:text-white mb-4">
          Hello, {user?.name || 'User'}
        </Text>

        <ProfileStrengthCard user={user} />

        <View className="flex-row justify-between items-center mb-4">
          <Text className="text-lg font-bold text-gray-900 dark:text-white">Recommended for you</Text>
          <TouchableOpacity onPress={onRefresh}>
            <Text className="text-sky-700 dark:text-sky-400 font-semibold text-sm">Refresh</Text>
          </TouchableOpacity>
        </View>

        <View>
          {jobs.length > 0 ? (
            jobs.map((job) => (
              <JobCard 
                key={job._id || job.id} 
                job={job} 
                onPress={setSelectedJob} 
                isSavedInitial={user?.savedJobs?.some((id: any) => (id._id || id) === (job._id || job.id))}
              />
            ))
          ) : (
            <Text className="text-center text-gray-500 py-10">No jobs found.</Text>
          )}
        </View>

        <Text className="text-lg font-bold text-gray-900 dark:text-white mt-4 mb-5">Companies hiring near you</Text>

        <View className="flex-row justify-between pb-8 px-2">
          {COMPANIES.map((company) => (
            <View key={company.name} className="items-center">
              <View className="w-16 h-16 rounded-full border border-gray-200 dark:border-slate-800 items-center justify-center mb-2 bg-white dark:bg-slate-900 shadow-sm">
                <Text className={`text-2xl font-bold ${company.color}`}>{company.letter}</Text>
              </View>
              <Text className="text-xs font-medium text-gray-600 dark:text-gray-400">{company.name}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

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
