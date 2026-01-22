import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import './App.css'
import './App.css'
import { Home } from './components/Home';


function App() {

  return (
    <div>
      <h1>DDDD</h1>
      <Router>
        <Routes>
          <Route path='/' element={<Home />}></Route>
        </Routes>
      </Router>
    </div>
  )
}

export default App
