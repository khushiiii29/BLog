

// App.jsx
import Navbar from "./Navbar";
import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./Home";
import Create from "./Create";
import PageNotFound from "./PageNotFound";
import BlogDetails from "./BlogDetails";
import UpdateBlog from "./UpdateBlog";
function App() {
return (
  <div className="app">
    <BrowserRouter>
      <Navbar />
      <div className="content">
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/create" element={<Create />}></Route>
          <Route path="/blogs/:id/edit" element={<UpdateBlog/>}></Route>
          <Route path="/blogs/:id" element={<BlogDetails/>}></Route>
          <Route path="*" element={<PageNotFound />}></Route>
        </Routes>
      </div>
    </BrowserRouter>
  </div>
  )
}
export default App
