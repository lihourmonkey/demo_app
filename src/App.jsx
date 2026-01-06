import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./Home"
import Create from "./Create"


const App = () => {

  return (
    <>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
          </Routes>
        </BrowserRouter>
    </>
  )
}

export default App