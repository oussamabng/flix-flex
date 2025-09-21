import { SafeAreaView, View, Text } from 'react-native';
import { useState } from 'react';
import {
  type CategoryItem,
  type Item,
  CategoryList,
  useGetBusinessCategoriesQuery,
} from '@/features/category';

export default function Home() {
  const { data, isLoading, isError, refetch } = useGetBusinessCategoriesQuery();
  const [expanded, setExpanded] = useState(false);

  const categories: CategoryItem[] = data?.data?.apps?.Algeria?.sousApps ?? [];

  const moreCard: CategoryItem = {
    _id: 'more',
    name: 'Autres services',
    businessCat_id: -1,
    icon: null,
  } as any;

  const lessCard: CategoryItem = {
    _id: 'less',
    name: 'Moins de services',
    businessCat_id: -2,
    icon: null,
  } as any;

  let displayedCategories: Item[] = [];
  if (expanded) {
    displayedCategories = [...categories, lessCard];
  } else {
    displayedCategories = [...categories.slice(0, 5), moreCard];
  }

  const handleMorePress = () => setExpanded(true);
  const handleLessPress = () => setExpanded(false);

  if (isError) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-white">
        <Text className="text-lg font-medium text-red-500">Impossible de charger les services</Text>
        <Text className="mt-2 text-gray-500" onPress={() => refetch()}>
          Appuyez pour réessayer
        </Text>
      </SafeAreaView>
    );
  }

  if (!isLoading && categories.length === 0) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-white">
        <Text className="text-lg font-medium text-gray-600">Aucun service disponible</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="px-4 pt-4">
        <Text className="text-2xl font-semibold text-primary">
          Explorer les services temtem One
        </Text>
        <Text className="mt-1 text-lg text-gray-500">
          Livraison et services pour vous et vos proches
        </Text>
      </View>

      <View className="mt-4 px-2">
        <CategoryList
          data={displayedCategories}
          isLoading={isLoading}
          onMorePress={handleMorePress}
          onLessPress={handleLessPress}
        />
      </View>
    </SafeAreaView>
  );
}
