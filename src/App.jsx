import { createHashRouter, RouterProvider } from 'react-router-dom'
import "./i18n";
import './App.css'
import ColorModeContextProvider from './context/ColorModeContext'
import Layout from './components/Layout/Layout';
import Dashboard from './scenes/dashboard/Dashboard';
import AboutUs from './components/AboutUs/AboutUs';
import Profile from './components/Profile/Profile';
import Support from './components/Support/Support';
import BarCharts from './components/BarCharts/BarCharts'
import PieCharts from './components/PieCharts/PieCharts';
import LineCharts from './components/LineCharts/LineCharts';



function App() {


  const router = createHashRouter([
  {path:'' , element:<Layout/> , children:[
  {index: true , element:<Dashboard/>},
  {path: 'about-us' , element:<AboutUs/>},
  {path: 'reporting' , element:<PieCharts/>},
  {path: 'barCharts' , element:<BarCharts/>},
  {path: 'lineCharts' , element:<LineCharts/>},
  {path: 'profile' , element:<Profile/>},
  {path: 'support' , element:<Support/>},
 ]}
])

  return (
    <>
      <ColorModeContextProvider>
      <RouterProvider router={router}/>
 
      </ColorModeContextProvider>

    </>
  )
}

export default App
