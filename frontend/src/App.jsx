import { useState } from "react";
import Navbar from "./components/Navbar"
import { Routes, Route, useLocation } from "react-router"
import Home from "./pages/Home"
import CreateNote from "./pages/CreateNote"
import ViewNote from "./pages/ViewNote"
import EditNote from "./pages/EditNote"
import NotFound from "./pages/NotFound"

const App = () => {
  const [search, setSearch] = useState("");
  const location = useLocation();

  return (
    <>
    {
      location.pathname === "/" && (
        <Navbar search={search} setSearch={setSearch} />
      )
    }
      <Routes>
        <Route path="/" element={<Home search={search} />}></Route>
        <Route path="/notes/create" element={<CreateNote />}></Route>
        <Route path="/notes/:id" element={<ViewNote />}></Route>
        <Route path="/notes/:id/edit" element={<EditNote />}></Route>
        <Route path="*" element={<NotFound />}></Route>

      </Routes>
    </>
  )
}

export default App