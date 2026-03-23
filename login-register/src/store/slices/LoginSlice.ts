import { createSlice, type PayloadAction } from "@reduxjs/toolkit"
import Cookies from "js-cookie";

type User = {
    id?: string
    email?: string
}

type InitialState = {
    user: User,
    token: string
}

const initialState: InitialState = {
    user: {},
    token: (Cookies.get("token") ?? "") as string
}

const loginSlice = createSlice({
    name: 'login',
    initialState,
    reducers: {
        setUser(state, action: PayloadAction<any>) {
            state.user = action.payload;
        },
        setToken(state, action: PayloadAction<string>) {
            state.token = action.payload
            Cookies.set('token', action.payload, { sameSite: 'Lax' })
        }
    }
});

export const { setUser, setToken } = loginSlice.actions
export default loginSlice.reducer;