import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { Blog } from '../types/blogType';

export const mainApi = createApi({
    reducerPath: 'mainApi',
    baseQuery: fetchBaseQuery({ baseUrl: 'https://react-rtk-2ea17-default-rtdb.firebaseio.com' }),
    endpoints: (build) => ({
        blogAdd: build.mutation<any, Blog>({
            query(body) {
                return {
                    url: `/blog.json`,
                    method: 'POST',
                    body,
                }
            },
        }),
        blogGet: build.query<Record<string, Blog>, void>({
            query: () => `/blog.json`,
        }),
    }),
})

export const { useBlogAddMutation, useBlogGetQuery } = mainApi;