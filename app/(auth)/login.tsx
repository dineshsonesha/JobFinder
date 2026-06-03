import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

export default function LoginScreen() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <SafeAreaView className="flex-1 bg-gray-50 dark:bg-slate-950">
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          className="flex-1"
          contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 20, paddingTop: 40, paddingBottom: 28 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View className="items-center">
            <View className="h-12 w-12 items-center justify-center rounded-2xl bg-sky-700 dark:bg-sky-600">
              <Ionicons name="briefcase" size={24} color="#ffffff" />
            </View>
            <Text className="mt-3 text-2xl font-black text-sky-700 dark:text-sky-400">JobConnect</Text>
            <Text className="mt-2 text-center text-sm text-slate-600 dark:text-slate-400">
              Welcome back. Sign in to continue managing your career search.
            </Text>
          </View>

          <View
            className="mt-8 rounded-2xl border border-gray-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
            style={{
              shadowColor: '#0f172a',
              shadowOpacity: 0.06,
              shadowRadius: 14,
              shadowOffset: { width: 0, height: 8 },
              elevation: 2,
            }}
          >
            <Text className="text-xl font-black text-gray-950 dark:text-white">Log In</Text>
            <Text className="mt-2 mb-6 text-xs leading-5 text-slate-600 dark:text-slate-400">
              Access your saved jobs, alerts, applications, and profile updates.
            </Text>

            <AuthInput icon="mail-outline" label="Email Address" placeholder="john@example.com" keyboardType="email-address" />
            <AuthInput
              icon="lock-closed-outline"
              label="Password"
              placeholder="Enter your password"
              secureTextEntry={!showPassword}
              rightIcon={showPassword ? 'eye-outline' : 'eye-off-outline'}
              onRightPress={() => setShowPassword((value) => !value)}
            />

            <TouchableOpacity className="-mt-1 mb-4 self-end">
              <Text className="text-xs font-bold text-sky-700 dark:text-sky-400">Forgot password?</Text>
            </TouchableOpacity>

            <TouchableOpacity
              className="flex-row items-center justify-center rounded-xl bg-sky-700 dark:bg-sky-600"
              style={{ height: 48 }}
              onPress={() => router.replace('/home')}
            >
              <Text className="mr-2 text-sm font-black text-white">Log In</Text>
              <Ionicons name="arrow-forward" size={16} color="#ffffff" />
            </TouchableOpacity>

            <View className="my-6 flex-row items-center">
              <View className="h-px flex-1 bg-gray-200 dark:bg-slate-700" />
              <Text className="px-4 text-[10px] font-semibold text-slate-500 dark:text-slate-400">OR</Text>
              <View className="h-px flex-1 bg-gray-200 dark:bg-slate-700" />
            </View>

            <TouchableOpacity
              className="flex-row items-center justify-center rounded-xl border border-gray-300 bg-white dark:border-slate-700 dark:bg-slate-950"
              style={{ height: 48 }}
              onPress={() => router.replace('/home')}
            >
              <Ionicons name="logo-google" size={18} color="#4285F4" />
              <Text className="ml-3 text-xs font-bold text-gray-950 dark:text-white">Continue with Google</Text>
            </TouchableOpacity>
          </View>

          <View className="mt-6 flex-row justify-center">
            <Text className="text-xs text-slate-600 dark:text-slate-400">New to JobConnect? </Text>
            <TouchableOpacity onPress={() => router.push('/signup')}>
              <Text className="text-xs font-black text-sky-700 dark:text-sky-400">Create account</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

interface AuthInputProps {
  label: string;
  placeholder: string;
  icon: keyof typeof Ionicons.glyphMap;
  rightIcon?: keyof typeof Ionicons.glyphMap;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address';
  onRightPress?: () => void;
}

function AuthInput({
  label,
  placeholder,
  icon,
  rightIcon,
  secureTextEntry,
  keyboardType = 'default',
  onRightPress,
}: AuthInputProps) {
  return (
    <View className="mb-4">
      <Text className="mb-2 text-xs font-bold text-slate-800 dark:text-slate-200">{label}</Text>
      <View className="flex-row items-center rounded-xl border border-gray-300 bg-white px-4 dark:border-slate-700 dark:bg-slate-950" style={{ height: 48 }}>
        <Ionicons name={icon} size={18} color="#64748b" />
        <TextInput
          className="ml-3 flex-1 p-0 text-sm text-slate-950 dark:text-white"
          placeholder={placeholder}
          placeholderTextColor="#94a3b8"
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          autoCapitalize="none"
        />
        {rightIcon && (
          <TouchableOpacity onPress={onRightPress}>
            <Ionicons name={rightIcon} size={20} color="#64748b" />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}
