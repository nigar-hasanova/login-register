import { configureStore } from '@reduxjs/toolkit';
import LoginSlice from './slices/LoginSlice'
import { authApi } from './auth'


export const store = configureStore({
    reducer: {
        "login": LoginSlice,
        [authApi.reducerPath]: authApi.reducer
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(authApi.middleware),

})

export type RootState = ReturnType<typeof store.getState>

export default store;
