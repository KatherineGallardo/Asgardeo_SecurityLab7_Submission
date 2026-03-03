// src/pages/EmployeeMgmt.jsx
import { SignedIn, User, UserProfile } from "@asgardeo/react";

const EmployeeMgmt = () => {
  return (
    <>
      <h1>Employee Management Page</h1>
      <h3>Challenge 2</h3>
      <p>Update the code so that the Home page is visible without auth but
      require people to log in to see EmployeeMgmt page.</p>
      <img
        src="https://plus.unsplash.com/premium_photo-1763556883533-fa27d070fc7d?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        alt="secret"
        className="secret-img"
      />
      {/* only show these when signed in */}
      {/* NOTE TO SELF: carefully check the case of userName, had problems because username was used instead  */}
      <SignedIn>
          <User>
          {/* Given the user, return their user name (their email) */}
            {(user) => (
              <p> Welcome back, {user?.userName}! </p>  
            )}
          </User>
          {/* display their profile box  */}
          <UserProfile />
      </SignedIn>
    </>
  );
};

export default EmployeeMgmt;