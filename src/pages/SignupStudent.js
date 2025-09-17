import React from "react";
import {  useNavigate } from "react-router-dom";
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
//import { SignupApi } from "../redux/actions/signupStudentAction";
//import { useDispatch } from "react-redux";
//import TutorHomePage from "../components/TutorHomePage";
function SignupStudent() {
  const navigate = useNavigate();
  // const dispatch = useDispatch();
  // const [fullName, setFullName] = useState('');
  // const [email, setEmail] = useState('');
  // const [password, setPassword] = useState('');
  // const [gradLevel, setGradLevel] = useState('');
  // const [areaOfStudy, setAreaOfStudy] = useState('');
  // const [skills, setSkills] = useState('');
  // const [language, setLanguage] = useState('');


  // const signUpStudentApiCall = (e) => {
  //   e.preventDefault(); // Prevent default form submission behavior
  //   const sendData = {
  //     name: fullName,
  //     email: email,
  //     password: password,
  //     grade_level: gradLevel,
  //     area_of_study: areaOfStudy,
  //     skills: skills,
  //     language:language
  //   }
  //   console.log('sendData... ', sendData);
  //   dispatch(SignupApi(sendData));
  //   navigate("/TutorHomePage");
  // };
  const handleSubmit = (event) => {
    event.preventDefault();
    // Add your sign-in logic here

    // After successful sign-in, navigate to the home page
    navigate('/Home');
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
    <Box component="form" noValidate onSubmit={handleSubmit} sx={{ mt: 1 }}>
      <div className="login-container">
        <div className="screen2">
          <div className="screen__content2">
            <h3 className="singupheading" style={{ fontWeight: "600" }}>
              Signup as a Student
            </h3>
            <form className="login2">
              <div className="login__field">
                <i className="login__icon fas fa-user"></i>
                <input
                  type="text"
                  className="login__input2"
                  placeholder="Full Name"
                  //onChange={(e)=>setFullName(e.target.value)}
                />
              </div>
              <div className="login__field">
                <i className="login__icon fas fa-user"></i>
                <input
                  type="text"
                  className="login__input2"
                  placeholder="Email Address"
                  //onChange={(e)=>setEmail(e.target.value)}
                />
              </div>
              <div className="login__field">
                <i className="login__icon fas fa-user"></i>
                <input
                  type="password"
                  className="login__input2"
                  placeholder="Password"
                 // onChange={(e)=>setPassword(e.target.value)}
                />
                {/* </div>value={gradLevel} onChange={(e) => setGradLevel(e.target.value)}> */}
               
              </div>
              </form>
              <form>
              <div className="login__field">
                <select name="Level" className="login__input2" >
                  <option value="">Grade/Level</option>
                  <option value="First">First</option>
                  <option value="Second">Second</option>
                  <option value="Third">Third</option>
                  <option value="Fourth">Fourth</option>
                  <option value="Fifth">Fifth</option>
                  <option value="Sixth">Sixth</option>
                </select>
              </div>

              <div className="login__field">
                <select
                  name="Area of study"
                  id="pet-select"
                  className="login__input2"
                 // value={areaOfStudy} onChange={(e) => setAreaOfStudy(e.target.value)}
                >
                  <option value="">Area of study</option>
                  <option value="High School Diploma">High School Diploma</option>
                  <option value="Associate's Degree">Associate's Degree</option>
                  <option value="Bachelor's Degree">Bachelor's Degree</option>
                  <option value="Master's Degree">Master's Degree</option>
                  <option value="PhD or Doctorate">PhD or Doctorate</option>
                  <option value="Teaching Certification">Teaching Certification</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* <div className="login__field">
                <select
                  name="Learning Objective"
                  id="pet-select"
                  className="login__input2"
                >
                  <option value="">Learning Objective</option>
                  <option value="volvo">More than 1 year</option>
                  <option value="saab">1-3 years</option>
                  <option value="opel">3-5 years</option>
                  <option value="audi">5-10 years</option>
                  <option value="audi">More Than 10 years</option>
                </select>
              </div> */}
              <div className="login__field">
                <select name="Skills" id="pet-select" className="login__input2" >
                  <option value="">Skills</option>
                  <option value="Python">Tamil</option>
                  <option value="JavaScript">English</option>
                  <option value="Reactjs">Telugu</option>
                  <option value="Nodejs">Malayalam</option>
                  <option value="SQL">Hindi</option>
                  <option value="Mongo">Kannada</option>
                </select>
              </div>
              <div className="login__field">
                <select
                  name="Preferred language"
                  id="pet-select"
                  className="login__input2"
                  //value={language} onChange={(e) => setLanguage(e.target.value)}
                >
                  <option value="English(US)">English(US)</option>
                  <option value="Englist(UK)">Englist(UK)</option>
                  <option value="Hindi">Hindi</option>
                </select>
              </div>
              <h5
                className="signup"
                onClick={() => {
                  navigate("/Home");
                }}
                style={{ textDecoration: "underline", fontSize: "17px" }}
              >
                Don't have account login
              </h5>
            </form>

            {/* <Link to="/Home"  > */}
              {/* <button 
                className="signupbtn"   
                onClick={()=>{
                 // signUpStudentApiCall();
                    navigate("/HomePage");
                }}>Signup</button> */}
            {/* </Link> */}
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

export default SignupStudent;
