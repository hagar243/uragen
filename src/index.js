import React from 'react';
import ReactDOM from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import './stayl.css';
import Navy from './nav';
import HomeHero from './home';
import Aboutty from './about';
import Progecty from './project';
import Services from './serves';
import Contacty from './contact';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Navy />
    <HomeHero />
    <Aboutty />
    <Services />
    <Progecty />
    <Contacty />
    

  </React.StrictMode>
);