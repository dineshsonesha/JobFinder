import { Modal, Pressable, ScrollView, Text, TouchableOpacity, useWindowDimensions, View, Alert, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useColorScheme } from 'nativewind';
import { Job } from '../types/job';
import { applyToJob, saveJob, unsaveJob } from '../utils/api';
import { useState } from 'react';

interface JobDetailSheetProps {
  visible: boolean;
  job: Job | null;
  relatedJobs: Job[];
  onClose: () => void;
  onSelectJob: (job: Job) => void;
}

export default function JobDetailSheet({
  visible,
  job,
  relatedJobs,
  onClose,
  onSelectJob,
}: JobDetailSheetProps) {
  const { height } = useWindowDimensions();
  const { colorScheme } = useColorScheme();
  const iconColor = colorScheme === 'dark' ? '#38bdf8' : '#0369a1';
  const mutedIconColor = colorScheme === 'dark' ? '#94a3b8' : '#475569';

  const [applying, setApplying] = useState(false);
  const [saving, setSaving] = useState(false);

  if (!job) {
    return null;
  }

  const handleApply = async () => {
    setApplying(true);
    try {
      await applyToJob(job._id || job.id);
      Alert.alert('Success', `You have successfully applied for the ${job.title} position at ${job.company}.`);
    } catch (error) {
      console.error('Error applying for job:', error);
      Alert.alert('Error', 'Failed to apply for job. Please try again.');
    } finally {
      setApplying(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await saveJob(job._id || job.id);
      Alert.alert('Success', 'Job saved to your profile.');
    } catch (error) {
      console.error('Error saving job:', error);
      Alert.alert('Error', 'Failed to save job.');
    } finally {
      setSaving(false);
    }
  };

  const requirements = job.requirements || [
    'Build responsive user interfaces with clean, reusable components.',
    'Collaborate with product and engineering teams to deliver features.',
    'Maintain quality, accessibility, and performance across devices.',
  ];

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View className="flex-1 justify-end bg-black/40">
        <Pressable className="flex-1" onPress={onClose} />

        <View
          className="overflow-hidden rounded-t-3xl bg-white dark:bg-slate-950 border border-gray-200 dark:border-slate-800"
          style={{ maxHeight: height * 0.92 }}
        >
          <View className="items-center pt-2 pb-1">
            <View className="h-1.5 w-12 rounded-full bg-gray-300 dark:bg-slate-700" />
          </View>

          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 96 }}>
            <View className="px-4 pt-3">
              <View className="flex-row items-start">
                <View className={`h-12 w-12 rounded-full items-center justify-center mr-3 ${job.logoColor || 'bg-sky-700'}`}>
                  <Text className="text-xl font-bold text-white">{job.logoLetter || job.company.charAt(0)}</Text>
                </View>

                <View className="flex-1 pr-2">
                  <Text className="text-xl font-black leading-6 text-gray-950 dark:text-white">{job.title}</Text>
                  <Text className="mt-1 text-xs font-bold text-sky-700 dark:text-sky-400">{job.company}</Text>
                </View>

                <TouchableOpacity className="h-9 w-9 items-center justify-center rounded-full" onPress={onClose}>
                  <Ionicons name="close" size={22} color={mutedIconColor} />
                </TouchableOpacity>
              </View>

              <View className="mt-4 flex-row flex-wrap items-center gap-x-3 gap-y-2">
                <View className="flex-row items-center">
                  <Ionicons name="location-outline" size={14} color={mutedIconColor} />
                  <Text className="ml-1 text-xs text-slate-600 dark:text-slate-400">{job.location}</Text>
                </View>
                <View className="flex-row items-center">
                  <Ionicons name="time-outline" size={14} color={mutedIconColor} />
                  <Text className="ml-1 text-xs text-slate-600 dark:text-slate-400">{job.type}</Text>
                </View>
              </View>

              <View className="mt-3 flex-row items-center">
                <View className="flex-row items-center rounded-md bg-green-100 dark:bg-green-950/40 px-2 py-1">
                  <Ionicons name="checkmark-circle-outline" size={13} color="#16a34a" />
                  <Text className="ml-1 text-xs font-bold text-green-700 dark:text-green-400">
                    {job.match || '90% Match'}
                  </Text>
                </View>
                <Text className="ml-3 text-xs text-slate-500 dark:text-slate-400">{job.postedAt}</Text>
              </View>
            </View>

            <View className="mt-4 border-y border-gray-200 bg-gray-50 px-2 py-3 dark:border-slate-800 dark:bg-slate-900">
              <View className="flex-row rounded-lg border border-gray-200 bg-white dark:border-slate-800 dark:bg-slate-950">
                <InfoCell icon="cash-outline" label="Salary" value={job.salary} />
                <InfoCell icon="briefcase-outline" label="Experience" value={job.experience || '2-4 Yrs'} showBorder />
                <InfoCell icon="laptop-outline" label="Work Type" value={job.workType || job.type} showBorder />
              </View>
            </View>

            <View className="px-4 pt-4">
              <Text className="text-lg font-black text-gray-900 dark:text-white">Job Description</Text>
              <Text className="mt-2 text-sm leading-5 text-gray-600 dark:text-slate-300">{job.description}</Text>

              <View className="mt-3">
                {requirements.map((item) => (
                  <View key={item} className="mb-2 flex-row">
                    <Text className="mr-2 text-gray-700 dark:text-slate-300">•</Text>
                    <Text className="flex-1 text-sm leading-5 text-gray-600 dark:text-slate-300">{item}</Text>
                  </View>
                ))}
              </View>

              {job.tags && (
                <>
                  <Text className="mt-3 text-lg font-black text-gray-900 dark:text-white">Requirements</Text>
                  <View className="mt-3 flex-row flex-wrap gap-2">
                    {job.tags.map((tag) => (
                      <View key={tag} className="rounded-md bg-gray-100 px-3 py-1.5 dark:bg-slate-800">
                        <Text className="text-xs font-bold text-gray-700 dark:text-slate-300">{tag}</Text>
                      </View>
                    ))}
                  </View>
                </>
              )}

              <Text className="mt-5 text-lg font-black text-gray-900 dark:text-white">Related Jobs</Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                className="mt-3"
                contentContainerStyle={{ gap: 12, paddingRight: 8 }}
              >
                {relatedJobs.map((item) => (
                  <TouchableOpacity
                    key={item._id || item.id}
                    className="w-56 rounded-xl border border-gray-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900"
                    onPress={() => onSelectJob(item)}
                  >
                    <View className="flex-row items-start">
                      <View className={`h-10 w-10 rounded-lg items-center justify-center mr-3 ${item.logoColor || 'bg-sky-700'}`}>
                        <Text className="font-bold text-white">{item.logoLetter || item.company.charAt(0)}</Text>
                      </View>
                      <View className="flex-1">
                        <Text className="text-sm font-bold text-gray-900 dark:text-white" numberOfLines={2}>
                          {item.title}
                        </Text>
                        <Text className="mt-1 text-xs text-gray-500 dark:text-slate-400" numberOfLines={1}>
                          {item.company}
                        </Text>
                      </View>
                    </View>
                    <Text className="mt-3 text-xs font-semibold text-sky-700 dark:text-sky-400">{item.salary}</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          </ScrollView>

          <View className="absolute bottom-0 left-0 right-0 flex-row gap-3 border-t border-gray-200 bg-white px-4 pt-3 pb-5 dark:border-slate-800 dark:bg-slate-950">
            <TouchableOpacity 
              className="h-12 flex-1 flex-row items-center justify-center rounded-md bg-sky-700 dark:bg-sky-600"
              onPress={handleApply}
              disabled={applying}
            >
              {applying ? (
                <ActivityIndicator color="#ffffff" />
              ) : (
                <>
                  <Text className="mr-2 text-sm font-black text-white">Easy Apply</Text>
                  <Ionicons name="send-outline" size={15} color="#ffffff" />
                </>
              )}
            </TouchableOpacity>
            <TouchableOpacity 
              className="h-12 w-12 items-center justify-center rounded-md border border-gray-200 dark:border-slate-700"
              onPress={handleSave}
              disabled={saving}
            >
              {saving ? (
                <ActivityIndicator color={iconColor} />
              ) : (
                <Ionicons name="bookmark-outline" size={22} color={iconColor} />
              )}
            </TouchableOpacity>
            <TouchableOpacity className="h-12 w-12 items-center justify-center rounded-md border border-gray-200 dark:border-slate-700">
              <Ionicons name="share-social-outline" size={22} color={iconColor} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

interface InfoCellProps {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
  showBorder?: boolean;
}

function InfoCell({ icon, label, value, showBorder }: InfoCellProps) {
  return (
    <View className={`flex-1 items-center px-2 py-3 ${showBorder ? 'border-l border-gray-200 dark:border-slate-800' : ''}`}>
      <Ionicons name={icon} size={18} color="#0369a1" />
      <Text className="mt-1 text-[11px] text-gray-500 dark:text-slate-400">{label}</Text>
      <Text className="mt-1 text-xs font-bold text-gray-900 dark:text-white">{value}</Text>
    </View>
  );
}
