import React, { useEffect, useState } from 'react';
import {
  Box,
  TextField,
  Typography,
  Button,
  Checkbox,
  FormControlLabel,
  InputAdornment,
  IconButton,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
} from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import LockIcon from '@mui/icons-material/Lock';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import axios from 'axios';

export default function Auth() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSignup, setIsSignup] = useState(false);

  const [fname, setFname] = useState('');
  const [lname, setLname] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [termsChecked, setTermsChecked] = useState(false);
  const [openTermsDialog, setOpenTermsDialog] = useState(false);

  const handleClickShowPassword = () => setShowPassword((show) => !show);
  const handleClickShowConfirmPassword = () =>
    setShowConfirmPassword((show) => !show);

  const toggleForm = () => {
    setIsSignup(!isSignup);
    // Clear form values on toggle (optional)
    setFname('');
    setLname('');
    setEmail('');
    setMobile('');
    setPassword('');
    setConfirmPassword('');
    setTermsChecked(false);
  };

  const handleInputChange = (e) => {
    const { name, value, checked, type } = e.target;
    if (type === 'checkbox') {
      setTermsChecked(checked);
      return;
    }
    switch (name) {
      case 'fname':
        setFname(value);
        break;
      case 'lname':
        setLname(value);
        break;
      case 'email':
        setEmail(value);
        break;
      case 'mobile':
        setMobile(value);
        break;
      case 'password':
        setPassword(value);
        break;
      case 'confirmPassword':
        setConfirmPassword(value);
        break;
      default:
        break;
    }
  };

  const handleSubmit = () => {
    if (isSignup) {
      if (!termsChecked) {
        alert('Please accept the terms and conditions');
        return;
      }
      console.log('Sign Up Data:', {
        fname,
        lname,
        email,
        mobile,
        password,
        confirmPassword,
        termsChecked,
      });
    } else {
      console.log('Login Data:', {
        email,
        password,
      });
    }
  };

  const handleOpenTermsDialog = () => {
    setOpenTermsDialog(true);
  };

  const handleCloseTermsDialog = () => {
    setOpenTermsDialog(false);
  };

const createUserAccount = async () => {
  const payload = {
    user_first_name: fname,
    user_last_name: lname,
    user_email: email,
    user_mobile: mobile,
    user_password: password,
  };

  try {
    const response = await axios.post(
      'http://127.0.0.1:8000/user-register',
      payload
    );
    console.log('User account created successfully', response.data);

    // ✅ Show alert and switch to login form
    if (response.status === 200) {
      alert("User registered successfully!");
      toggleForm(); // Switch to login view
    }
  } catch (error) {
    console.error('Error in creating user account', error);
    alert("Failed to register. Please try again.");
  }
};


const userAuth = async () => {
  const payload = {
    username: email || mobile, // either field
    user_password: password,
  };

  try {
    const response = await axios.post("http://127.0.0.1:8000/user-auth", payload);

    if (response.status === 200 && response.data.status === "success") {
      alert("Login successful!");

      // ✅ Store credentials in sessionStorage
      sessionStorage.setItem("username", payload.username);
      sessionStorage.setItem("user_password", payload.user_password);

      // ✅ Store user object for later use
      sessionStorage.setItem("user", JSON.stringify(response.data.user));

      // ✅ Redirect to dashboard
      window.location.href = "/";
    }
  } catch (error) {
    if (error.response && error.response.status === 401) {
      alert("Invalid credentials");
    } else {
      alert("Server error");
    }
  }
};
useEffect(() => {
  let logoutTimer;

  const resetTimer = () => {
    clearTimeout(logoutTimer);
    logoutTimer = setTimeout(() => {
      // Auto logout after 5 minutes of inactivity
      alert("Session expired due to inactivity. Logging out...");
      sessionStorage.clear();
      window.location.href = "/";
    }, 5 * 60 * 1000); // 5 minutes = 300,000 ms
  };

  // Detect user activity
  const activityEvents = ["mousemove", "mousedown", "keypress", "scroll", "touchstart"];
  activityEvents.forEach((event) => {
    window.addEventListener(event, resetTimer);
  });

  // Start timer on mount
  resetTimer();

  return () => {
    activityEvents.forEach((event) => {
      window.removeEventListener(event, resetTimer);
    });
    clearTimeout(logoutTimer);
  };
}, []);


  return (
    <Box
      sx={{
        display: 'flex',
        minHeight: '100vh',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(to right, #dfe9f3 0%, #ffffff 100%)',
        padding: 2,
      }}
    >
      <Paper
        elevation={10}
        sx={{
          display: 'flex',
          borderRadius: 4,
          overflow: 'hidden',
          width: { xs: '100%', sm: '90%', md: '80%', lg: '70%' },
          maxWidth: '1000px',
          height: { xs: 'auto', md: '600px' },
        }}
      >
        {/* Left side - Form */}
        <Box
          sx={{
            flex: 1,
            backgroundColor: '#fff',
            padding: 5,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 2,
            overflowY: 'visible',
          }}
        >
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            {isSignup ? 'Create Account' : 'Hello!'}
          </Typography>
          <Typography variant="subtitle1" color="text.secondary" gutterBottom>
            {isSignup ? 'Sign up to get started' : 'Sign in to your account'}
          </Typography>

          {isSignup && (
            <>
              {/* First row: First Name, Last Name */}
              <Box sx={{ display: 'flex', gap: 2 }}>
                <TextField
                  name="fname"
                  value={fname}
                  onChange={handleInputChange}
                  fullWidth
                  placeholder="First Name"
                />
                <TextField
                  name="lname"
                  value={lname}
                  onChange={handleInputChange}
                  fullWidth
                  placeholder="Last Name"
                />
              </Box>

              {/* Second row: Email, Mobile Number */}
              <Box sx={{ display: 'flex', gap: 2 }}>
                <TextField
                  name="email"
                  value={email}
                  onChange={handleInputChange}
                  fullWidth
                  placeholder="E-mail"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <EmailIcon color="primary" />
                      </InputAdornment>
                    ),
                  }}
                />
                <TextField
                  name="mobile"
                  value={mobile}
                  onChange={handleInputChange}
                  fullWidth
                  placeholder="Mobile Number"
                />
              </Box>

              {/* Third row: Password, Confirm Password */}
              <Box sx={{ display: 'flex', gap: 2 }}>
                <TextField
                  name="password"
                  value={password}
                  onChange={handleInputChange}
                  fullWidth
                  placeholder="Password"
                  type={showPassword ? 'text' : 'password'}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <LockIcon color="primary" />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton onClick={handleClickShowPassword} edge="end">
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />
                <TextField
                  name="confirmPassword"
                  value={confirmPassword}
                  onChange={handleInputChange}
                  fullWidth
                  placeholder="Confirm Password"
                  type={showConfirmPassword ? 'text' : 'password'}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <LockIcon color="primary" />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={handleClickShowConfirmPassword}
                          edge="end"
                        >
                          {showConfirmPassword ? (
                            <VisibilityOff />
                          ) : (
                            <Visibility />
                          )}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />
              </Box>

              {/* Terms and Conditions */}
              <FormControlLabel
                control={
                  <Checkbox
                    checked={termsChecked}
                    onChange={handleInputChange}
                    name="termsChecked"
                  />
                }
                label={
                  <>
                    I accept the{' '}
                    <Box
                      component="span"
                      sx={{ color: 'primary.main', cursor: 'pointer' }}
                      onClick={handleOpenTermsDialog}
                    >
                      Terms and Conditions
                    </Box>
                  </>
                }
              />
            </>
          )}

          {!isSignup && (
            <>
              {/* Login form */}
              <TextField
                name="email"
                value={email}
                onChange={handleInputChange}
                fullWidth
                margin="normal"
                placeholder="E-mail"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailIcon color="primary" />
                    </InputAdornment>
                  ),
                }}
              />
              <TextField
                name="password"
                value={password}
                onChange={handleInputChange}
                fullWidth
                margin="normal"
                placeholder="Password"
                type={showPassword ? 'text' : 'password'}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockIcon color="primary" />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={handleClickShowPassword} edge="end">
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />

              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  mt: 1,
                  mb: 3,
                }}
              >
                <FormControlLabel
                  control={<Checkbox defaultChecked />}
                  label="Remember me"
                />
                <Typography
                  variant="body2"
                  sx={{ cursor: 'pointer', color: 'primary.main' }}
                >
                  Forgot password?
                </Typography>
              </Box>
            </>
          )}

          {/* Submit Button */}
          <Button
            // onClick={handleSubmit}
            // onClick={createUserAccount}
            onClick={isSignup ? createUserAccount : userAuth}  // ✅ conditionally call correct API
            variant="contained"
            fullWidth
            sx={{
              background: 'linear-gradient(to right, #7f00ff, #e100ff)',
              borderRadius: '30px',
              py: 1.5,
              fontWeight: 'bold',
              mt: 2,
            }}
          >
            {isSignup ? 'SIGN UP' : 'SIGN IN '}
          </Button>

          {/* Toggle */}
          <Typography variant="body2" align="center" mt={3}>
            {isSignup ? "Already have an account?" : "Don’t have an account?"}{' '}
            <Box
              component="span"
              sx={{ color: 'primary.main', cursor: 'pointer' }}
              onClick={toggleForm}
            >
              {isSignup ? 'Sign in ' : 'Create'}
            </Box>
          </Typography>
        </Box>

        {/* Right side - Welcome */}
        <Box
          sx={{
            flex: 1,
            background: 'linear-gradient(to right, #7f00ff, #e100ff)',
            color: '#fff',
            padding: 5,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            position: 'relative',
            clipPath:
              'polygon(10% 0, 100% 0%, 100% 100%, 10% 100%, 0 90%, 0 10%)',
          }}
        >
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            {isSignup ? 'Join Us!' : 'Welcome Back!'}
          </Typography>
          <Typography variant="body1" sx={{ maxWidth: '300px' }}>
            Empower your workflow with smart Data Entry tools, SAP integration,
            and AI-powered automation to streamline business operations and boost
            productivity.
          </Typography>
        </Box>

        {/* Terms and Conditions Dialog */}
        <Dialog open={openTermsDialog} onClose={handleCloseTermsDialog}>
          <DialogTitle>Terms and Conditions</DialogTitle>
          <DialogContent>
            <DialogContentText>
              {/* Add your terms and conditions text here */}
              By using this service, you agree to the following terms and conditions...
            </DialogContentText>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseTermsDialog} color="primary">
              Close
            </Button>
          </DialogActions>
        </Dialog>
      </Paper>
    </Box>
  );
}
