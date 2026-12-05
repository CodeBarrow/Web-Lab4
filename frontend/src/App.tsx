import HomePage from './Components/HomePage';
import LoginPage from './Components/LoginPage';
import RegisterPage from './Components/RegisterPage';
import NotAuthorizedPage from './Components/NotAuthourizedPage';
import PrivatePage from './Components/PrivatePage';
import PageNotFound from './Components/PageNotFound';
import PrivateRoute from './Components/PrivateRoute';
import './App.css'
import { BrowserRouter as Router, Route, Routes  } from 'react-router-dom';

function App() {
  
  return (
    <>
    <Router>
      <Routes>
        <Route element={<PrivateRoute/>}>
          <Route path = "/private" element = {<PrivatePage/>}/>
        </Route>

        <Route path = "/" element={<HomePage/>}/>
        <Route path = "/login" element = {<LoginPage/>}/>
        <Route path = "/register" element = {<RegisterPage/>}/>
        <Route path = "/not-authorized" element = {<NotAuthorizedPage/>}/>
        <Route path = "*" element = {<PageNotFound/>}/>
      </Routes>
    </Router>
    </>
  )
}

export default App
