import Splash from "./Pages/Splash"
import AppLayout from "./components/AppLayout"
import Bientot from "./Pages/Bientot"
import Home from "./Pages/Home"
import Register from "./Pages/Register"
import { Route, Routes } from "react-router-dom"
import Onboarding from "./Pages/Onboarding"
import Login from "./Pages/Login"
import SearchPage from "./Pages/SearchPage"
import PlaceDetail from "./Pages/PlaceDetail"

export default function App() {

  return (
    <Routes>
      <Route path="/" element={<Splash />} />
      <Route path="/onboarding" element={<Onboarding />} />
      <Route path="/login" element={<Login />} />
      <Route path="/place/:id" element={<PlaceDetail />} />
      <Route path="/register" element={<Register />} />
      <Route element={<AppLayout />}>
        <Route path="/home" element={<Home />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/favorites" element={<Bientot titre="Favoris" />} />
        <Route path="/messages" element={<Bientot titre="Messages" />} />
        <Route path="/profile" element={<Bientot titre="Profil" />} />
       </Route>
    </Routes>
  )
}
