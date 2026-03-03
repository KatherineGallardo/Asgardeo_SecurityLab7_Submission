// App.jsx - changed to implement signed in and signed out 
import "./App.css";

//import components 
import Header from "./components/Header";

//import pages 
import Home from "./pages/Home";
import EmployeeMgmt from "./pages/EmployeeMgmt";

// import elements for router 
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

//import all the elements from Asgardeo 
import { SignedIn, SignedOut, SignInButton } from "@asgardeo/react";

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        {/* Any one can access this, so it is not wrapped by the sign in/sign out*/}
        <Route path="/" element={<Home />} />
        {/* This makes it so that only when you click on employee-mgmt, it makes you sign in */}
        <Route path="/employee-mgmt"
          element={
            <>
            {/* If you are signed out, then you will be called to sign in */}
            {/* All of this is wrapped in signed out */}
              <SignedOut>
                    <h2>Sign in required</h2>
                    <p>You need to sign in to access Employee Management.</p>
                    <SignInButton />
              </SignedOut>
            {/* If you are signed in, then you are able to see the emp-mgmt page */}
            {/* All of this is wrapped in signed in */}
              <SignedIn>
                <EmployeeMgmt />
              </SignedIn>
            </>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;