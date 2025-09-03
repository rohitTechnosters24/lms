import React from 'react';
import { Provider as ReduxProvider } from 'react-redux';
import { store } from './index';
import ThemeProvider from '../components/ThemeProvider';

const Provider = ({ children }) => {
  return (
    <ReduxProvider store={store}>
      <ThemeProvider>
        {children}
      </ThemeProvider>
    </ReduxProvider>
  );
};

export default Provider;