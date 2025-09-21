import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const categoryApi = createApi({
  reducerPath: 'categoryApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://api-dev.temtemone.xyz/api/v3/',
  }),
  // cache for 1 hour
  keepUnusedDataFor: 3600,
  endpoints: (builder) => ({
    getBusinessCategories: builder.query<any, void>({
      query: () => `businessCategories/v2?country=Algeria`,
    }),
  }),
});

export const { useGetBusinessCategoriesQuery } = categoryApi;
