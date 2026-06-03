import { TouchableOpacity, Text, TouchableOpacityProps, ActivityIndicator } from 'react-native';

interface ButtonProps extends TouchableOpacityProps {
  title: string;
  isLoading?: boolean;
  variant?: 'primary' | 'secondary' | 'outline';
}

export default function Button({ 
  title, 
  isLoading = false, 
  variant = 'primary', 
  className = '', 
  ...props 
}: ButtonProps) {
  const getVariantClasses = () => {
    switch (variant) {
      case 'secondary':
        return 'bg-gray-200';
      case 'outline':
        return 'bg-transparent border-2 border-sky-700 dark:border-sky-500';
      case 'primary':
      default:
        return 'bg-sky-700 dark:bg-sky-600';
    }
  };

  const getTextClasses = () => {
    switch (variant) {
      case 'secondary':
        return 'text-gray-800';
      case 'outline':
        return 'text-sky-700 dark:text-sky-400';
      case 'primary':
      default:
        return 'text-white';
    }
  };

  return (
    <TouchableOpacity 
      className={`py-3 px-6 rounded-lg flex-row justify-center items-center ${getVariantClasses()} ${props.disabled ? 'opacity-50' : 'opacity-100'} ${className}`}
      disabled={isLoading || props.disabled}
      {...props}
    >
      {isLoading ? (
        <ActivityIndicator color={variant === 'outline' ? '#2563EB' : '#FFFFFF'} />
      ) : (
        <Text className={`font-semibold text-lg ${getTextClasses()}`}>{title}</Text>
      )}
    </TouchableOpacity>
  );
}
