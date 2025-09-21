import { View, Text } from 'react-native';

interface Props {
  title: string;
  icon: React.ReactNode;
}

export function CategoryCard({ title, icon }: Props) {
  return (
    <View className="mx-1 my-2 h-32 w-full items-center justify-start rounded-lg p-3">
      <View className="h-16 w-16 items-center justify-center rounded-full bg-gray-100">{icon}</View>
      <View className="mt-2 h-12 items-center justify-center">
        <Text
          numberOfLines={2}
          className="text-md px-2 text-center font-medium leading-6 text-primary">
          {title}
        </Text>
      </View>
    </View>
  );
}
