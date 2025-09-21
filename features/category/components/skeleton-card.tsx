import { View } from 'react-native';

export function SkeletonCard() {
  return (
    <View className="mx-1 my-2 h-32 w-full items-center justify-start rounded-lg p-3">
      <View className="h-16 w-16 animate-pulse rounded-full bg-gray-300" />
      <View className="mt-4 h-4 w-20 animate-pulse rounded bg-gray-300" />
    </View>
  );
}
