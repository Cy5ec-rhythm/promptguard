import { BrowserRouter, Route, Routes } from 'react-router'
import Layout from './components/Layout'
import Demo from './pages/Demo'
import NotFound from './pages/NotFound'
import Overview from './pages/Overview'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Overview />} />
          <Route path="demo" element={<Demo />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
