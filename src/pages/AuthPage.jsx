import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AuthPage() {
  const navigate = useNavigate();
  
  const [isLogin, setIsLogin] = useState(true);
  
  const [showPassword, setShowPassword] = useState(false);
  
  const [currentStep, setCurrentStep] = useState(1);
  const [email, setEmail] = useState("");
  const [otpCode, setOtpCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLoginSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");
    
    try {
      const response = await fetch('http://localhost:3000/api/v1/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          phone: event.target.elements[0].value,
          password: event.target.elements[1].value,
        }),
      });
      
      if (response.ok) {
        navigate('/');
      } else {
        setError('Logini yoki parolni tekshiring');
      }
    } catch {
      setError('Xato yuz berdi');
    } finally {
      setLoading(false);
    }
  }

  async function handleSendOtp(event) {
    event.preventDefault();
    setLoading(true);
    setError("");
    
    try {
      const response = await fetch('http://localhost:3000/api/v1/auth/send-otp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });
      
      if (response.ok) {
        setCurrentStep(2);
      } else {
        setError('OTP yuborishda xato yuz berdi');
      }
    } catch {
      setError('Xato yuz berdi');
    } finally {
      setLoading(false);
    }
  }

  async function handleVerifyOtp(event) {
    event.preventDefault();
    setLoading(true);
    setError("");
    
    try {
      const response = await fetch('http://localhost:3000/api/v1/auth/verify-otp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, otp: otpCode }),
      });
      
      if (response.ok) {
        setCurrentStep(3);
      } else {
        setError('OTP noto\'g\'ri');
      }
    } catch {
      setError('Xato yuz berdi');
    } finally {
      setLoading(false);
    }
  }

  async function handleFinalRegister(event) {
    event.preventDefault();
    setLoading(true);
    setError("");
    
    const fullName = event.target.elements[0].value;
    const password = event.target.elements[1].value;
    
    try {
      const response = await fetch('http://localhost:3000/api/v1/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, fullName, password }),
      });
      
      if (response.ok) {
        navigate('/');
      } else {
        setError('Ro\'yhatdan o\'tishda xato yuz berdi');
      }
    } catch {
      setError('Xato yuz berdi');
    } finally {
      setLoading(false);
    }
  }

  function toggleForm() {
    if (isLogin === true) {
      setIsLogin(false);
    } else {
      setIsLogin(true);
    }
  }

    
  function togglePasswordVisibility() {
    if (showPassword === true) {
      setShowPassword(false);
    } else {
      setShowPassword(true);
    }
  }

  return (
      <div className="min-h-screen flex bg-white font-sans">
        
        <div className="hidden md:block w-1/2 bg-[#252d4a]">
          <img 
            src="/image.png" 
            alt="Login Illustration" 
            className="w-full h-full object-cover object-left"
          />
        </div>

        <div className="w-full md:w-1/2 flex flex-col justify-between px-8 py-10 md:px-20 relative bg-white">
          
          <div className="flex-1 flex flex-col items-center justify-center w-full max-w-[340px] mx-auto mt-6">
            
            <div className="text-center text-[10px] sm:text-[11px] text-gray-800 font-bold mb-4 uppercase tracking-wide leading-tight">
              Muhammad al-Xorazmiy nomidagi<br />
              Toshkent Axborot Texnologiyalari<br />
              Universiteti
            </div>

            <div className="mb-6 flex justify-center">
              <div className="w-[60px] h-[60px] rounded-full border border-green-600 flex items-center justify-center p-[2px]">
                 <div className="w-full h-full rounded-full border-[1.5px] border-green-600 flex items-center justify-center overflow-hidden">
                   <div className="w-full h-full flex flex-col items-center justify-center bg-white">
                      <div className="w-8 h-1 bg-green-700 mb-[2px]"></div>
                      <div className="flex gap-1 h-5">
                         <div className="w-1.5 h-full bg-green-700"></div>
                         <div className="w-1.5 h-full bg-green-700"></div>
                         <div className="w-1.5 h-full bg-green-700"></div>
                      </div>
                      <div className="w-8 h-1 bg-green-700 mt-[2px]"></div>
                   </div>
                 </div>
              </div>
            </div>

            <h2 className="text-center text-sm md:text-sm font-bold text-gray-800 mb-8 uppercase tracking-wider">
              Learning Management System
            </h2>

            {isLogin === true && (
              <form onSubmit={handleLoginSubmit} className="space-y-4 w-full">
                
                {error && (
                  <div className="bg-red-50 border border-red-200 text-red-700 text-xs px-3 py-2 rounded-md">
                    {error}
                  </div>
                )}
                
                <div>
                  <label className="block text-[11px] font-semibold text-gray-600 mb-1">Login</label>
                  <input 
                    type="text" 
                    placeholder="Loginni kiriting" 
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:border-blue-500"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-[11px] font-semibold text-gray-600 mb-1">Parol</label>
                  <div className="relative flex">
                    <input 
                      type={showPassword === true ? "text" : "password"} 
                      placeholder="Parolni kiriting" 
                      className="w-full px-3 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:border-blue-500 border-r-0 rounded-r-none"
                      required
                    />
                    <button 
                      type="button"
                      className="px-3 text-xs text-gray-500 border border-t-[1px] border-r-[1px] border-b-[1px] border-gray-200 rounded-r-md bg-gray-50 hover:bg-gray-100 border-l-0"
                      onClick={togglePasswordVisibility}
                    >
                       {showPassword === true ? "Yashirish" : "Ko'rsatish"}
                    </button>
                  </div>
                </div>
                
                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full bg-[#1b2342] text-white py-2 text-sm rounded-md hover:bg-[#11162b] transition-colors mt-2 disabled:opacity-50"
                >
                  {loading ? "Yuborilmoqda..." : "Kirish"}
                </button>

                <div className="text-center mt-3">
                  <button type="button" onClick={toggleForm} className="text-[11px] text-blue-600 hover:underline">
                    Ro'yhatdan o'tish (Email OTP)
                  </button>
                </div>

              </form>
            )}


            {isLogin === false && (
              <div className="w-full">
                <div className="text-center mb-4">
                  <h3 className="text-xs font-semibold text-gray-700 uppercase">Ro'yhatdan o'tish</h3>
                </div>

                {error && (
                  <div className="bg-red-50 border border-red-200 text-red-700 text-xs px-3 py-2 rounded-md mb-4">
                    {error}
                  </div>
                )}

                {currentStep === 1 && (
                  <form onSubmit={handleSendOtp} className="space-y-4">
                    <div>
                      <label className="block text-[11px] font-semibold text-gray-600 mb-1">Email</label>
                      <input 
                        type="email" 
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        placeholder="Emailingizni kiriting" 
                        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:border-blue-500"
                        required
                      />
                    </div>
                    <button 
                      type="submit" 
                      disabled={loading}
                      className="w-full bg-[#1b2342] text-white py-2 text-sm rounded-md hover:bg-[#11162b] disabled:opacity-50"
                    >
                      {loading ? "Yuborilmoqda..." : "OTP Yuborish"}
                    </button>
                  </form>
                )}

                {currentStep === 2 && (
                  <form onSubmit={handleVerifyOtp} className="space-y-4">
                    <div>
                      <p className="text-[11px] text-gray-500 mb-2 text-center">
                        Kod yuborildi: {email}
                      </p>
                      <label className="block text-[11px] font-semibold text-gray-600 mb-1">OTP Kod</label>
                      <input 
                        type="text" 
                        value={otpCode}
                        onChange={(event) => setOtpCode(event.target.value)}
                        placeholder="123456" 
                        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:border-blue-500 text-center tracking-widest font-mono"
                        required
                        maxLength={6}
                      />
                    </div>
                    <button 
                      type="submit" 
                      disabled={loading}
                      className="w-full bg-[#1b2342] text-white py-2 text-sm rounded-md hover:bg-[#11162b] disabled:opacity-50"
                    >
                      {loading ? "Tasdiqlanmoqda..." : "Tasdiqlash"}
                    </button>

                    <div className="text-center mt-1">
                      <button type="button" onClick={() => setCurrentStep(1)} className="text-[11px] text-blue-600 hover:underline">
                        Emailni o'zgartirish
                      </button>
                    </div>
                  </form>
                )}

                {currentStep === 3 && (
                  <form onSubmit={handleFinalRegister} className="space-y-4">
                    <div>
                      <label className="block text-[11px] font-semibold text-gray-600 mb-1">F.I.SH</label>
                      <input 
                        type="text" 
                        placeholder="To'liq ismingiz" 
                        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:border-blue-500" 
                        required 
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-gray-600 mb-1">Parol yarating</label>
                      <input 
                        type="password" 
                        placeholder="Kamida 8 ta belgi" 
                        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:border-blue-500" 
                        required 
                      />
                    </div>
                    <button 
                      type="submit" 
                      disabled={loading}
                      className="w-full bg-[#1b2342] text-white py-2 text-sm rounded-md hover:bg-[#11162b] disabled:opacity-50"
                    >
                      {loading ? "Ro'yhatdan o'tilmoqda..." : "Ro'yhatdan o'tish"}
                    </button>
                  </form>
                )}

                <div className="text-center mt-4">
                  <button type="button" onClick={toggleForm} className="text-[11px] text-gray-500 hover:underline">
                    Kirish sahifasiga qaytish
                  </button>
                </div>
              </div>
            )}

          </div>

          <div className="text-center text-[10px] text-gray-500 mt-auto pt-8">
            Copyright &copy; 2021 TUIT
          </div>
          
        </div>
      </div>
  );
}

export default AuthPage;
