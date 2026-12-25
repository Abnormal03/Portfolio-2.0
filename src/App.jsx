import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Header from './components/Header'
import Footer from './components/Footer'
import Works from './pages/Works'
import Blog from './pages/Blog'
import HireMe from './pages/HireMe'
import ProjectDetail from './components/Work/ProjectDetail'
import Resume from './pages/Resume'

function App() {

  return (
    <BrowserRouter>
      <div className='flex min-h-screen flex-col bg-neutral-dark'>
        <Header />
        <div className='flex flex-1 flex-col'>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/works' element={<Works />} />
            <Route path='/works/:slug' element={<ProjectDetail />} />
            <Route path='/blog' element={<Blog />} />
            <Route path='/hireme' element={<HireMe />} />
            <Route path='/resume' element={<Resume />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
