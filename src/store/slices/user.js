import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    user: null,
}

export const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        setUser: (state, action) => {
            // console.log(action,"action")
            state.user = action.payload.user
            return state
        },
        clearUser: (state) => {
            state.user = null
            return state
        },
    },
})

// console.log(userSlice,"user")
export const { setUser, clearUser } = userSlice.actions

export const currentUser = state => state.user

export const hasRole = role => state=> {
    return state.user?.role?.slug === role;
}
export const hasPermission = permission => state=> {
    return state.user?.permissions?.find(p=>p.code === permission);
}
export default userSlice.reducer