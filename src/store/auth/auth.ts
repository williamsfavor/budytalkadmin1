import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import { apiRequests } from "@/utils/http"

// This slice/state is used to handle authentication within the application

interface AuthState {
    isloggedIn: boolean,
    email: string,
    password: string,
    refreshToken: string,
    user: any | null,
    loading: boolean,
    permissions:[],
    error: string | null
}



// Async thunk for login
export const login = createAsyncThunk(
    'auth/login',
    async (credentials: { email: string; password: string }, { rejectWithValue }) => {
        
        try {
            const response = await apiRequests.login(credentials)
      
            const { token, user } = response.data.data
            
            // Store token in localStorage
            localStorage.setItem('authToken', token)
            localStorage.setItem('user', JSON.stringify(user))
            return { token, user }
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || 'Login failed')
        }
    }
)

// Async thunk for logout
export const logout = createAsyncThunk(
    'auth/logout',
    async (_, { rejectWithValue }) => {
        try {
            await apiRequests.logout()
            return true
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || 'Logout failed')
        }
    }
)

// Check if user is already logged in on app start
export const checkAuthStatus = createAsyncThunk(
    'auth/checkStatus',
    async (_, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem('authToken');
            const user = localStorage.getItem('user');
            if (!token || !user) {
                throw new Error('No token or user found');
            }
            // Optionally: validate token with backend here
            return { token, user: JSON.parse(user) };
        } catch (error: any) {
            localStorage.removeItem('authToken');
            localStorage.removeItem('user');
            return rejectWithValue('Not authenticated');
        }
    }
)

//auth initial state
const initialState: AuthState = {
    isloggedIn: false,
    email: '',
    password: '',
    refreshToken: '',
    user: null,
    loading: false,
    permissions:[],
    error: null
}

//initiate the authSlice
const authSlice = createSlice({
    name: 'authState',
    initialState,
    reducers: {
        clearError: (state) => {
            state.error = null
        },
        setCredentials: (state, action) => {
            state.email = action.payload.email
            state.password = action.payload.password
        }
    },
    extraReducers: (builder) => {
        builder
            // Login cases
            .addCase(login.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(login.fulfilled, (state, action) => {
                state.loading = false
                state.isloggedIn = true
                state.refreshToken = action.payload.token
                state.user = action.payload.user
                state.permissions = action.payload.user.permissions;
                state.error = null
            })
            .addCase(login.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload as string
            })
            
            // Logout cases
            .addCase(logout.pending, (state) => {
                state.loading = true
            })
            .addCase(logout.fulfilled, (state) => {
                state.loading = false
                state.isloggedIn = false
                state.user = null
                state.refreshToken = ''
                state.email = ''
                state.password = ''
                localStorage.removeItem('authToken')
            })
            .addCase(logout.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload as string
            })
            
            // Check auth status cases
            .addCase(checkAuthStatus.pending, (state) => {
                state.loading = true
            })
            .addCase(checkAuthStatus.fulfilled, (state, action) => {
                state.loading = false
                state.isloggedIn = true
                state.refreshToken = action.payload.token
                state.user = action.payload.user
            })
            .addCase(checkAuthStatus.rejected, (state) => {
                state.loading = false
                state.isloggedIn = false
                state.user = null
                state.refreshToken = ''
            })
    }
});

export const { clearError, setCredentials } = authSlice.actions
export default authSlice.reducer;