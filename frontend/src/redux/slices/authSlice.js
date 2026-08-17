import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const storedUser = localStorage.getItem("user");

const API_URL = "http://localhost/employee-management-api";

export const loginUser = createAsyncThunk(
    "auth/loginUser",
    async (loginData, { rejectWithValue }) => {
        try {
            const response = await axios.post(
                `${API_URL}/api/login`,
                loginData,
                {
                    withCredentials: true,
                }

            );

            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                "Something went wrong"
            );
        }
    }
);


export const logoutUser = createAsyncThunk(
    "auth/logoutUser",
    async (_, { rejectWithValue }) => {
        try {
            const response = await axios.post(
                `${API_URL}/api/logout`,
                {},
                {
                    withCredentials: true,
                }
            );

            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                "Logout failed"
            );
        }
    }
);

const initialState = {
    user: storedUser
        ? JSON.parse(storedUser)
        : null,

    isAuthenticated: !!storedUser,

    loading: false,
    error: null,
};

const authSlice = createSlice({
    name: "auth",

    initialState,

    reducers: {
        logout: (state) => {
            state.user = null;
            state.isAuthenticated = false;
            state.error = null;
        },
    },

    extraReducers: (builder) => {
        builder

            .addCase(loginUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(loginUser.fulfilled, (state, action) => {
                state.loading = false;

                if (action.payload.success) {
                    state.user = action.payload.user;
                    state.isAuthenticated = true;

                    localStorage.setItem(
                        "user",
                        JSON.stringify(action.payload.user)
                    );
                }
            })

            .addCase(logoutUser.fulfilled, (state) => {
                state.user = null;
                state.isAuthenticated = false;
                state.error = null;

                localStorage.removeItem("user");
            })
    },
});

export const { logout } = authSlice.actions;

export default authSlice.reducer;