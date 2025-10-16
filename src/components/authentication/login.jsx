import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../../api/axios";
import ResponseHandler from "../../utils/responseHandler";
import './auth.css';
import { notificationManager } from "../../utils/notification/notification";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function submitLogin(event) {
    event.preventDefault();
    setIsLoading(true);
    
    try{
      const data = {
        email: email,
        password: password,
      }
      const response = await API.post("/api/auth/login", data);
      const token = response.data.data.token;
      localStorage.setItem("token", token);
      console.log(response)
      ResponseHandler.success(response);
      navigate('/dashboard');
      notificationManager.success(response.data.message)
    } catch(err) {
      notificationManager.error(err.response.data.message);
      ResponseHandler.error(err);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      <div className="auth-background">
        <div>
          <div className="login_form_container">
            <div>
              <h3>Demo email and password</h3>
              <div className="d-flex gap-3">
                <p>Email: Demo123@gmail.com</p>
                <p>Password: 123456</p>
              </div>
            </div>
            <div className="logo-container">
              <div className="logo">
                <h1>Login</h1>
              </div>
              <h1 className="">Welcome Back</h1>
              <p className="text-muted">Sign in to continue to your account</p>
            </div>
            
            <form id="loginForm" onSubmit={submitLogin}>
              <div className="input-group">
                <label htmlFor="email" className="input-label">Email</label>
                <input
                  className="input"
                  type="text"
                  id="email"
                  name="email"
                  placeholder=" "
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                />
              </div>
              
              <div className="input-group">
                <label htmlFor="password" className="input-label">Password</label>
                <input
                  className="input"
                  type="password"
                  id="password"
                  name="password"
                  placeholder=" "
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                />
              </div>
              
              <div className="d-flex justify-content-start mb-3">
                <Link to="/forgot-password" className="forgot-link">Forgot Password?</Link>
              </div>
              
              <div>
                <button 
                  type="submit" 
                  className={`button ${isLoading ? 'loading' : ''}`}
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <span className="spinner"></span>
                      Signing in...
                    </>
                  ) : (
                    'Sign In'
                  )}
                </button>
              </div>
              
              <div className="signup-link">
                <p>
                  Don't have an account? <Link to="/register" className="signup-link-text">Sign up</Link>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}

export default Login;