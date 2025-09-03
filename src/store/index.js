import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query/react';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import { combineReducers } from 'redux';
import authReducer from './slices/authSlice';
import courseReducer from './slices/courseSlice';
import taskReducer from './slices/taskSlice';
import testReducer from './slices/testSlice';
import userReducer from './slices/userSlice';
import settingsReducer from './slices/settingsSlice';
import subjectReducer from './slices/subjectSlice';
import topicReducer from './slices/topicSlice';
import subjectDetailReducer from './slices/subjectDetailSlice';
import { api } from './api';

// Persist configuration
const userPersistConfig = {
  key: 'user',
  storage,
  whitelist: ['currentUser'] // Only persist user data
};

const settingsPersistConfig = {
  key: 'settings',
  storage,
  whitelist: ['app'] // Only persist app settings
};

const rootReducer = combineReducers({
  auth: authReducer,
  courses: courseReducer,
  tasks: taskReducer,
  tests: testReducer,
  users: persistReducer(userPersistConfig, userReducer),
  settings: persistReducer(settingsPersistConfig, settingsReducer),
  subjects: subjectReducer,
  topics: topicReducer,
  subjectDetail: subjectDetailReducer,
  [api.reducerPath]: api.reducer,
});

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore redux-persist actions
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE', 'persist/REGISTER'],
      },
    }).concat(api.middleware),
});

// Enable refetchOnFocus and refetchOnReconnect behaviors
setupListeners(store.dispatch);

export const persistedStore = persistStore(store);