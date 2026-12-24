import { createBrowserRouter, RouterProvider } from 'react-router'
import './App.css'
import { Layout } from '../components/layout/Layout'
import { ThemeProvider } from '../context/theme'
import { ExplorePage } from '../pages/Explore'
import { ReadingPage } from '../pages/Reading'

const routes = createBrowserRouter([
  {
    path: '/', element: <Layout></Layout>, children: [{ element: <ExplorePage></ExplorePage>, index: true }, { path: '/reading/:id', element: <ReadingPage></ReadingPage> }],

  }])

function App() {
  return (
    <ThemeProvider>

      <RouterProvider router={routes}>
      </RouterProvider>

    </ThemeProvider>

  )
}

export default App
