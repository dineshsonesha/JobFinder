import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { register } from '../../src/utils/api';

export default function SignupScreen() {
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    if (!name || !email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    try {
      await register({ name, email, password });
      router.replace('/home');
    } catch (error: any) {
      Alert.alert('Signup Failed', error.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50 dark:bg-slate-950">
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          className="flex-1"
          contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 20, paddingTop: 28, paddingBottom: 28 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View className="items-center">
            <View className="h-12 w-12 items-center justify-center rounded-2xl bg-sky-700 dark:bg-sky-600">
              <Ionicons name="briefcase" size={24} color="#ffffff" />
            </View>
            <Text className="mt-3 text-2xl font-black text-sky-700 dark:text-sky-400">JobConnect</Text>
            <Text className="mt-2 text-center text-sm text-slate-600 dark:text-slate-400">
              Build your profile and start applying to roles that fit your career.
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
            <Text className="text-xl font-black text-gray-950 dark:text-white">Create Account</Text>
            <Text className="mt-2 mb-6 text-xs leading-5 text-slate-600 dark:text-slate-400">
              Join JobConnect to discover curated jobs, save opportunities, and track applications.
            </Text>

            <AuthInput 
              icon="person-outline" 
              label="Full Name" 
              placeholder="John Doe" 
              value={name}
              onChangeText={setName}
            />
            <AuthInput 
              icon="mail-outline" 
              label="Email Address" 
              placeholder="john@example.com" 
              keyboardType="email-address" 
              value={email}
              onChangeText={setEmail}
            />
            <AuthInput
              icon="lock-closed-outline"
              label="Password"
              placeholder="Create a secure password"
              secureTextEntry={!showPassword}
              rightIcon={showPassword ? 'eye-outline' : 'eye-off-outline'}
              onRightPress={() => setShowPassword((value) => !value)}
              value={password}
              onChangeText={setPassword}
            />

            <TouchableOpacity
              className="mt-3 flex-row items-center justify-center rounded-xl bg-sky-700 dark:bg-sky-600"
              style={{ height: 48 }}
              onPress={handleSignup}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#ffffff" />
              ) : (
                <>
                  <Text className="mr-2 text-sm font-black text-white">Create Account</Text>
                  <Ionicons name="arrow-forward" size={16} color="#ffffff" />
                </>
              )}
            </TouchableOpacity>
          </View>

          <View className="mt-6 flex-row justify-center">
            <Text className="text-xs text-slate-600 dark:text-slate-400">Already have an account? </Text>
            <TouchableOpacity onPress={() => router.push('/login')}>
              <Text className="text-xs font-black text-sky-700 dark:text-sky-400">Log in</Text>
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
  value: string;
  onChangeText: (text: string) => void;
}

function AuthInput({
  label,
  placeholder,
  icon,
  rightIcon,
  secureTextEntry,
  keyboardType = 'default',
  onRightPress,
  value,
  onChangeText,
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
          value={value}
          onChangeText={onChangeText}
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
