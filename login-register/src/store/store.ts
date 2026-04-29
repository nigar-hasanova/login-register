import { configureStore } from '@reduxjs/toolkit';
import LoginSlice from './slices/LoginSlice'
import { authApi } from './auth'
import { mainApi } from './api';


export const store = configureStore({
    reducer: {
        "login": LoginSlice,
        [authApi.reducerPath]: authApi.reducer,
        [mainApi.reducerPath]: mainApi.reducer
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(authApi.middleware, mainApi.middleware),

})

export type RootState = ReturnType<typeof store.getState>

export default store;
