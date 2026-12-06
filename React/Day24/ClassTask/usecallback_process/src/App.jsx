import { Route, Routes } from "react-router-dom";
import Empty from "./component/Empty";
import Products from "./component/Products";

const App = () => {
  return (
    <>
      {/* <FetchProcess/> */}

 {/* <Route path="/card" element={<Empty />} />
    <Products/> */}

     <Routes>

                <Route path="/" element={<Products />} />

                <Route path="/card" element={<Empty />} />

     </Routes>
  
    </>
  );
};

export default App;