import React, { Children } from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import reportWebVitals from './reportWebVitals';
// import App from './App';
// import App1 from './App1';//Commented for router work
import 'bootstrap/dist/css/bootstrap.min.css';
import { createBrowserRouter} from 'react-router';
import { RouterProvider } from 'react-router';
// import Home from './Componenet/Home';//Lazy Loading
import About from './Componenet/About';
import Contactus from './Componenet/Contactus';
import Login from './Componenet/Login';
// import Reg from './Componenet/Reg';//Lazy Loading 
import Nav from './Componenet/Nav';
import ProductD from './Componenet/ProductD';
import Error from './Componenet/Error';
import About1 from './Componenet/About1';
import ThemeProvider, { ThemeContext } from './Context/ThemeContext';

const Home = React.lazy(()=>import('./Componenet/Home'));//Lazy Loading
const Reg = React.lazy(()=>import('./Componenet/Reg'));
const router = createBrowserRouter([
    {
        index:"/",
        element:<Nav/>,
        children:[
    {index:true,element:<Home/>},

    {path:'/home',element:<Home/>},

    {path:'/about',element:<About/>},

    {path:'/contactus',element:<Contactus/>},

    {path:'/Login',element:<Login/>},

    {path:'/Reg',element:<Reg/>},

    {path:"/product/:pid",element:<ProductD/>},

    {path:"*",element:<Home/>},//WildCard Path

     {path:'/About1',element:<About1/>},

    

        ],
        errorElement:<Error/>
        

    },
   
]);





const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
<ThemeProvider>
  <RouterProvider router = {router}/>
</ThemeProvider>


);


reportWebVitals();
