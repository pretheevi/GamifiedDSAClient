import { useNavigate, Link } from "react-router-dom";
import API from "../../api/axios";
import ResponseHandler from "../../utils/responseHandler";
import { useState } from "react";
import './auth.css';
import { notificationManager } from "../../utils/notification/notification";

function Register() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState({
    email: '',
    otp: '',
    username: '',
    password: '',
    confirmPassword: '',
  });

  function handleChange({ name, value }) {
    setData(prev => ({ ...prev, [name]: value }));
  }

  async function registerStart(e) {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const res = await API.post("api/auth/registerStart", {
        email: data.email,
      });
      console.log(res);
      ResponseHandler.success(res);
      notificationManager.success(res.data.message)
      setStep(2);
    } catch (err) {
      ResponseHandler.error(err);
      notificationManager.error(err.response.data.message)
    } finally {
      setIsLoading(false);
    }
  }

  async function otpVerify(e) {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const res = await API.post("api/auth/otpVerify", {
        email: data.email,
        otp: data.otp,
      })
      ResponseHandler.success(res);
      notificationManager.success(res.data.message);
      setStep(3);
    } catch (err) {
      ResponseHandler.error(err);
      notificationManager.error(err.response.data.message);
    } finally {
      setIsLoading(false);
    }
  }

  async function registerComplete(e) {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const res = await API.post("/api/auth/registerComplete", {
        email: data.email,
        username: data.username.trim(),
        password: data.password.trim(),
        confirmPassword: data.confirmPassword.trim(),
      });
      ResponseHandler.success(res);
      navigate('/login');
    } catch (err) {
      ResponseHandler.error(err);
      notificationManager.error(err.response.data.message)
    } finally {
      setIsLoading(false);
      console.log({
        email: data.email,
        username: data.username,
        password: data.password,
        confirmPassword: data.confirmPassword,
      });
    }
  }

  return (
    <div className="auth-background">
      <div className="">
        <div className="login_form_container">
          <div className="logo-container">
            <h1 className="">Create Account</h1>
            <p className="text-muted">Join us to get started</p>
            {step === 1 && <h3>Enter Email</h3>}
            {step === 2 && <h3>Enter OTP</h3>}
            {step === 3 && <h3>Enter Details</h3>}
          </div>

          {/* Step 1: Email */}
          {step === 1 && (
            <form id='registerStart' onSubmit={registerStart}>
              <div className="input-group">
                <label htmlFor='email' className="input-label">Email Address</label>
                <input
                  className="input"
                  type='email'
                  id='email'
                  name='email'
                  placeholder=" "
                  value={data.email}
                  onChange={(e) => handleChange(e.target)}
                  required
                />
              </div>

              <div className="mt-4">
                <button
                  type='submit'
                  className={`button ${isLoading ? 'loading' : ''}`}
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <span className="spinner"></span>
                      Sending OTP...
                    </>
                  ) : (
                    'Send Verification Code'
                  )}
                </button>
              </div>

              <div className="signup-link mt-3">
                <p>
                  Already have an account? <Link to="/login" className="signup-link-text">Sign in</Link>
                </p>
              </div>
            </form>
          )}

          {/* Step 2: OTP Verification */}
          {step === 2 && (
            <form id='otpVerify' onSubmit={otpVerify}>
              <div className="text-center mb-3">
                <p className="text-muted">We've sent a verification code to</p>
                <p className="text-white fw-bold">{data.email}</p>
              </div>

              <div className="input-group">
                <label htmlFor='otp' className="input-label">Verification Code</label>
                <input
                  className="input text-center"
                  type='text'
                  id='otp'
                  name='otp'
                  placeholder=" "
                  value={data.otp}
                  onChange={(e) => handleChange(e.target)}
                  required
                  maxLength={6}
                />
              </div>

              <div className="d-flex justify-content-between mt-4">
                <button
                  type="button"
                  className="button-outline me-2"
                  onClick={() => setStep(1)}
                >
                  Back
                </button>
                <button
                  type='submit'
                  className={`button m-0 ${isLoading ? 'loading' : ''}`}
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>+
                      <span className="spinner"></span>
                      Verifying...
                    </>
                  ) : (
                    'Verify Code'
                  )}
                </button>
              </div>

              <div className="text-center mt-3">
                <button type="button" className="resend-link" onClick={registerStart}>
                  Didn't receive the code? Resend
                </button>
              </div>
            </form>
          )}

          {/* Step 3: User Details */}
          {step === 3 && (
            <form id='registerComplete' onSubmit={registerComplete}>
              <div className="input-group">
                <label htmlFor='username' className="input-label">Full Name</label>
                <input
                  className="input"
                  type='text'
                  id='username'
                  name='username'
                  placeholder=" "
                  value={data.username}
                  onChange={(e) => handleChange(e.target)}
                  required
                />
              </div>

              <div className="input-group">
                <label htmlFor='password' className="input-label">Password</label>
                <input
                  className="input"
                  type='password'
                  id='password'
                  name='password'
                  placeholder=" "
                  value={data.password}
                  onChange={(e) => handleChange(e.target)}
                  required
                />
              </div>

              <div className="input-group">
                <label htmlFor='confirmPassword' className="input-label">Confirm Password</label>
                <input
                  className="input"
                  type='password'
                  id='confirmPassword'
                  name='confirmPassword'
                  placeholder=" "
                  value={data.confirmPassword}
                  onChange={(e) => handleChange(e.target)}
                  required
                />
              </div>

              <div className="d-flex justify-content-between mt-4">
                <button
                  type="button"
                  className="button-outline me-2"
                  onClick={() => setStep(2)}
                >
                  Back
                </button>
                <button
                  type='submit'
                  className={`button m-0 ${isLoading ? 'loading' : ''}`}
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <span className="spinner"></span>
                      Creating Account...
                    </>
                  ) : (
                    'Complete Registration'
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

export default Register;