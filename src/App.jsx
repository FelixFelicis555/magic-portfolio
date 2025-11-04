import React from 'react'
import { BrowserRouter } from 'react-router-dom';
import {ThemeProvider} from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import {Provider} from 'react-redux';
import { Toaster } from 'sonner';
import store from './store/store';
import theme from './theme/theme';
import AnimatedBackground from './components/AnimatedBackground';
import NavbarNew from './components/NavbarNew';
import HeroNew from './components/HeroNew';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import './App.css'

function App() {

  return (
     <Provider store={store}>
      <ThemeProvider theme={theme}>
        <CssBaseline/>
        <BrowserRouter>
        <div className="App">
          <AnimatedBackground/>
          <NavbarNew/>
          <HeroNew/>
          <About/>
          <Portfolio/>
          <Contact/>
          <Toaster position="top-right" theme="dark" richColors/>
        </div>
        </BrowserRouter>
      </ThemeProvider>
     </Provider>
  );
}

export default App
