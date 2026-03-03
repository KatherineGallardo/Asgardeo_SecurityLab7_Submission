// while the App.jsx handles what you see when you are signed in or not when you click employee management 
//the header has to have some place to login and logout outside of just being prompted to login 

// import the ability to use the links 
import { NavLink } from "react-router-dom";
//import the asgardeo functionalities 
import { SignedIn, SignedOut, SignInButton, SignOutButton, UserDropdown, } from "@asgardeo/react";

const Header = () => {
  return (
    <header className="app-header">
      <nav className="app-nav">
        <div className="nav-left">
          <NavLink to="/" end className="nav-link">
            Home
          </NavLink>

          <NavLink to="/employee-mgmt" className="nav-link">
            EmployeeMgmt
          </NavLink>
        </div>
        {/* this was added to not only correctly place sign-in/sign-out button to the right, but add the user dropdown*/}
        <div className="nav-right">
        {/* if the user is signed out, show the sign in button */}
          <SignedOut>
            <SignInButton />
          </SignedOut>
          {/* if the user is signed in, show the user drop down and the signed out button  */}
          <SignedIn>
            {/* used this to add the little profile icone on the header, this is different than what is on employee page  */}
            <UserDropdown />
            <SignOutButton />
          </SignedIn>
        </div>
      </nav>
    </header>
  );
};

export default Header;