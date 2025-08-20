import { configureStore } from "@reduxjs/toolkit";
import NavReducer from './navbar/navslice';
import AuthReducer from './auth/auth';
import CompaniesReducer from './companies/companies'
import NewCompaniesReducer from './companies/newCompanies'
import UsersReducer from './users/userState';
import UIReducer from './ui/uistate';
import PostsReducer from './posts/posts';
import PostManagerReducer from './posts/postManager';
import UserManager from './users/userManager';
import LegalContent from './legal/legal';
const store = configureStore({
    reducer:{
        nav:NavReducer,
        auth:AuthReducer,
        companies: CompaniesReducer,
        newcompanies: NewCompaniesReducer,
        users:UsersReducer,
        ui:UIReducer,
        posts:PostsReducer,
        postview: PostManagerReducer,
        userManager: UserManager,
        legalContent:LegalContent

    }
});
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;