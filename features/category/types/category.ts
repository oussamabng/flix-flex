export type CategoryItem = {
  _id: string;
  name: string;
  businessCat_id: number;
};

export type SkeletonItem = {
  id: string;
  isSkeleton: true;
};

export type EmptyItem = {
  id: string;
  empty: true;
};

export type Item = CategoryItem | SkeletonItem | EmptyItem;
