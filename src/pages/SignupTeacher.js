import React from "react";
import { useNavigate } from "react-router-dom";
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Navbarsign from "../components/Navbarsign";
//import TutorHomePage from "../TutorHomePage";
function SignupTeacher() {
  const navigate = useNavigate();
  const handleSubmit = (event) => {
    event.preventDefault();
    // Add your sign-in logic here

    // After successful sign-in, navigate to the home page
    navigate('/TutorHomePage');
  };
  return (
    <>
     <style>
        {`
          .login-container {
            display: flex;
            align-items: center;
            justify-content: center;
            height: 100vh;
          }

          .screen2 {
            max-width: 400px;
            width: 100%;
            box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
          }

          .screen__content2 {
            padding: 20px;
            background-color: #fff;
          }

          .signup-heading {
            font-weight: 600;
            text-align: center;
          }

          .login__field {
            margin-bottom: 15px;
          }

          .signup {
            cursor: pointer;
            text-align: center;
            text-decoration: underline;
            font-size: 17px;
          }

          .social-login {
            margin-top: 20px;
            text-align: center;
          }

          .social-login__icon {
            margin-right: 10px;
            font-size: 20px;
            color: #333;
          }

          .screen__background {
            position: relative;
            height: 100%;
            background-color: #4caf50;
            color: #fff;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 24px;
          }

          .screen__background__shape {
            position: absolute;
            bottom: 0;
            left: 50%;
            transform: translateX(-50%);
            font-size: 18px;
          }
          .login__input2 {
            width: 100%;
            padding: 10px;
            border: 1px solid #ccc;
            border-radius: 5px;
            margin-top: 5px;
          }
        `}
      </style>
      <Navbarsign/>
      <Box component="form" noValidate onSubmit={handleSubmit} sx={{ mt: 1 }}>
      <div className="login-container">
        <div className="screen2">
          <div className="screen__content2">
            <h3 className="singupheading" style={{ fontWeight: "600" }}>
              Signup as a teacher
            </h3>
            <form className="login2">
              <div className="login__field">
                <i className="login__icon fas fa-user"></i>
                <input
                  type="text"
                  className="login__input2"
                  placeholder="Full Name"
                />
              </div>
              <div className="login__field">
                <i className="login__icon fas fa-user"></i>
                <input
                  type="text"
                  className="login__input2"
                  placeholder="Email Address"
                />
              </div>
              <div className="login__field">
                <i className="login__icon fas fa-user"></i>
                <input
                  type="password"
                  className="login__input2"
                  placeholder="Password"
                />
              </div>
              <div className="login__field">
                <select name="pets" id="pet-select" className="login__input2">
                  <option value="">Specialization</option>
                  <option value="dog">Tamil</option>
                  <option value="cat">English</option>
                  <option value="hamster">Kannada</option>
                  <option value="parrot">Malayalam</option>
                  <option value="parrot">Telugu</option>
                  <option value="audi">Hindi</option>
                </select>
              </div>

              <div className="login__field">
                <select name="pets" id="pet-select" className="login__input2">
                  <option value="">Qualifications</option>
                  <option value="dog">High School Diploma</option>
                  <option value="cat">Associate's Degree</option>
                  <option value="hamster">Bachelor's Degree</option>
                  <option value="parrot">Master's Degree</option>
                  <option value="parrot">PhD or Doctorate</option>
                  <option value="spider">Teaching Certification</option>
                  <option value="parrot">Other</option>
                </select>
              </div>

              <div className="login__field">
                <select name="pets" id="pet-select" className="login__input2">
                  <option value="">Teaching Experince</option>
                  <option value="volvo">More than 1 year</option>
                  <option value="saab">1-3 years</option>
                  <option value="opel">3-5 years</option>
                  <option value="audi">5-10 years</option>
                  <option value="audi">More Than 10 years</option>
                </select>
              </div>
              <h5
                className="signup"
                onClick={() => {
                  navigate("/TutorHomePage");
                }}
                style={{ textDecoration: "underline", fontSize: "17px" }}
              >
                Don't have account login
              </h5>
            </form>
            <Button
                type="submit"
                fullWidth
                variant="contained"
                sx={{ mt: 3, mb: 2 }}
              >
                Sign In
              </Button>
            <div className="social-login">
              <div className="social-icons">
                <a href="#" className="social-login__icon fab fa-instagram"></a>
                <a href="#" className="social-login__icon fab fa-facebook"></a>
                <a href="#" className="social-login__icon fab fa-twitter"></a>
              </div>
            </div>
          </div>
          <div className="screen__background">
            <span className="screen__background__shape screen__background__shape1">
             POLYGLOT CONNECT VIRTUAL LEARNING PLATFORM
            </span>
          </div>
        </div>
      </div>
      </Box>
    </>
  );
}

export default SignupTeacher;
