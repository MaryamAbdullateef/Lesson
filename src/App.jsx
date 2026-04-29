import React, { Suspense } from "react";
 import Home from "./pages/Home";
// import Footer from "./component/Footer";
// import State from "./component/State";
// import Another from "./component/Another";
//import Auth from "./pages/Auth";
import { Route , Routes} from "react-router-dom";
import Error from "./pages/Error";
import Todo from  "./pages/Todo";
import  Effect from "./pages/Effect";
import Productpage from "./pages/Productpage";
import SingleProductPage from "./pages/SingleProductPage";
import GeneralUser from "./pages/GeneralUser"

import Singleuser from "./pages/SingleUser";
import AddProduct from "./pages/Post";
import UserPage from "./pages/UserPage";
import Text from "./pages/Text";
import Spinner from "./component/Spinner";
import State from "./pages/State";

const Auth = React.lazy(
  () =>
    new Promise((resolve) => {
      setTimeout(() => {
        resolve(import("./pages/Auth"));
      }, 10000);
    }),
);


const App = () => {
  
  return (
   
      
      <div>
         <Suspense fallback={<Spinner/>}>
        <Routes>
          <Route path ="/" element ={<Home />} />
          <Route path ="/auth" element ={<Auth />} />
            <Route path ="*" element ={<Error />} />
            <Route path ="todo" element ={<Todo />} />
            <Route path ="/effect" element ={<Effect />} />
               <Route path ="/product" element ={<Productpage />} />
               <Route path ="/product/:id" element ={<SingleProductPage />} />
                <Route path ="/generaluser" element ={<GeneralUser/>} />
                <Route path ="/singleuser/:id" element ={<Singleuser/>} />
                 <Route path ="/post" element ={<AddProduct/>} />
                  <Route path ="/user" element ={<UserPage />} />
                  <Route path ="/text" element ={<Text/>} />
                   <Route path ="/state" element ={<State/>} />

        </Routes>
        </Suspense>
      </div>
      
  );
};

export default App;