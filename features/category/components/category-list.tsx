import { FlatList, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CategoryCard } from '@/features/category/components/category-card';
import { SkeletonCard } from '@/features/category/components/skeleton-card';
import { type Item } from '@/features/category/types/category';
import { formatData } from '@/features/category/utils/format-data';
import { CATEGORY_ICONS } from '@/features/category/constants/category-icons';

interface Props {
  data: Item[];
  isLoading?: boolean;
  loadingMore?: boolean;
  onMorePress: () => void;
  onLessPress?: () => void;
}

export function CategoryList({ data, isLoading, loadingMore, onMorePress, onLessPress }: Props) {
  const skeletons: Item[] = Array.from({ length: 6 }, (_, i) => ({
    id: `skeleton-${i}`,
    isSkeleton: true as const,
  }));

  const finalData = isLoading || loadingMore ? skeletons : data;

  return (
    <FlatList
      data={formatData(finalData, 3)}
      keyExtractor={(item) => {
        if ('isSkeleton' in item) return item.id;
        if ('empty' in item) return item.id;
        return item._id;
      }}
      numColumns={3}
      scrollEnabled={false}
      showsVerticalScrollIndicator={false}
      columnWrapperStyle={{ gap: 12, justifyContent: 'flex-start' }}
      contentContainerStyle={{ paddingBottom: 24 }}
      renderItem={({ item }) => {
        if ('empty' in item) return <View className="flex-1 basis-1/3" />;

        if ('isSkeleton' in item) {
          return (
            <View className="flex-1 basis-1/3">
              <SkeletonCard />
            </View>
          );
        }

        let icon;
        if (item._id === 'more') {
          icon = <Ionicons name="ellipsis-horizontal-circle" size={32} color="orange" />;
        } else if (item._id === 'less') {
          icon = <Ionicons name="chevron-up-circle" size={32} color="orange" />;
        } else {
          icon = CATEGORY_ICONS[item.businessCat_id] ?? (
            <Ionicons name="apps" size={32} color="orange" />
          );
        }

        return (
          <TouchableOpacity
            className="flex-1 basis-1/3"
            onPress={() => {
              if (item._id === 'more') onMorePress();
              if (item._id === 'less' && onLessPress) onLessPress();
            }}
            activeOpacity={item._id === 'more' || item._id === 'less' ? 0.6 : 1}>
            <CategoryCard title={item.name} icon={icon} />
          </TouchableOpacity>
        );
      }}
    />
  );
}
