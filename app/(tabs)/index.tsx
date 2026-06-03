import { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import JobCard from '../../src/components/JobCard';
import JobDetailSheet from '../../src/components/JobDetailSheet';
import { MOCK_JOBS } from '../../src/utils/mockData';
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
  const relatedJobs = MOCK_JOBS.filter((job) => job.id !== selectedJob?.id);

  return (
    <View className="flex-1 bg-gray-50 dark:bg-slate-950">
      <ScrollView className="flex-1" contentContainerStyle={{ padding: 16 }}>
        {/* User Greeting */}
        <Text className="text-xl font-bold text-gray-900 dark:text-white mb-4">Hello, Vikram</Text>

        {/* Profile Strength */}
        <ProfileStrengthCard />

        {/* Recommended Jobs Header */}
        <View className="flex-row justify-between items-center mb-4">
          <Text className="text-lg font-bold text-gray-900 dark:text-white">Recommended for you</Text>
          <TouchableOpacity>
            <Text className="text-sky-700 dark:text-sky-400 font-semibold text-sm">See all</Text>
          </TouchableOpacity>
        </View>

        {/* Job List */}
        <View>
          {MOCK_JOBS.map((job) => (
            <JobCard key={job.id} job={job} onPress={setSelectedJob} />
          ))}
        </View>

        {/* Companies Hiring */}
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
