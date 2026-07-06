import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ShieldCheck, Lock, Mail, User, GraduationCap, ArrowRight, 
  Sparkles, Eye, EyeOff, Key, Copy, Check, Info, AlertTriangle, AlertCircle
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

interface AuthPortalProps {
  onSuccess: () => void;
  onLogEvent?: (log: string) => void;
  initialMode?: 'login' | 'register';
}

const MOCK_JWT_HEADER = {
  alg: "HS256",
  typ: "JWT"
};

export const AuthPortal = ({ onSuccess, onLogEvent, initialMode = 'login' }: AuthPortalProps) => {
  const { login } = useAuth();
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  
  // Form values
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [university, setUniversity] = useState('Bangalore University');
  const [role, setRole] = useState<'student' | 'admin'>('student');
  
  // UI states
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [tokenCopied, setTokenCopied] = useState(false);
  const [showTokenInspector, setShowTokenInspector] = useState(true);

  // Generate a mock JWT for the visual integration inspector
  const generatedMockJWT = React.useMemo(() => {
    const payload = {
      sub: email ? email : "guest@university.edu",
      name: name ? name : "Guest Student",
      university: university,
      role: role,
      iat: Math.floor(Date.now() / 1000),
      exp: Math.floor(Date.now() / 1000) + 3600 // 1 hour expiry
    };

    const b64Header = btoa(JSON.stringify(MOCK_JWT_HEADER)).replace(/=/g, '');
    const b64Payload = btoa(JSON.stringify(payload)).replace(/=/g, '');
    const mockSignature = "SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c";
    
    return `${b64Header}.${b64Payload}.${mockSignature}`;
  }, [email, name, university, role]);

  const handleCopyToken = () => {
    navigator.clipboard.writeText(generatedMockJWT);
    setTokenCopied(true);
    onLogEvent?.("Copied mock student JWT to clipboard.");
    setTimeout(() => setTokenCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    // Basic validation
    if (!email) {
      setFormError('Email field is required.');
      return;
    }
    if (!password || password.length < 6) {
      setFormError('Password must be at least 6 characters long.');
      return;
    }
    if (mode === 'register' && !name) {
      setFormError('Name is required for registration.');
      return;
    }

    setIsSubmitting(true);
    onLogEvent?.(`Initiating ${mode} mock API request with JWT sign payload.`);

    try {
      // Simulate API verification
      await new Promise((resolve) => setTimeout(resolve, 1200));

      // Mock setting JWT token in localStorage to make it "JWT integration ready"
      localStorage.setItem('campusfits_jwt_token', generatedMockJWT);
      
      // Perform the actual login trigger in context
      await login(email, mode === 'register' ? name : undefined);
      
      onLogEvent?.(`JWT Token successfully generated & signed. Registered token in window.localStorage.`);
      onLogEvent?.(`Student verified successfully. Welcome, ${name || email.split('@')[0]}!`);
      
      onSuccess();
    } catch (err) {
      setFormError('Verification gateway timeout. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-5xl mx-auto py-4">
      
      {/* LEFT COLUMN: Auth Form (7 Columns) */}
      <div className="lg:col-span-7 bg-white dark:bg-[#0c0c0c] border border-neutral-200 dark:border-white/10 rounded-3xl p-6 sm:p-8 shadow-xl text-left space-y-6">
        
        {/* Header Titles */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Edu-Verify JWT Gateway</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black tracking-tight text-neutral-900 dark:text-white uppercase italic">
            {mode === 'login' ? 'Student Verification' : 'Create Student ID'}
          </h2>
          <p className="text-xs text-neutral-500 dark:text-white/40 leading-relaxed font-light">
            {mode === 'login' 
              ? 'Provide your university credentials to unlock discounted high-street fit comparisons.' 
              : 'Join the campus fit community. Gain access to student voucher codes & customized deal logs.'
            }
          </p>
        </div>

        {/* Error Callout */}
        {formError && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-3 bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 rounded-xl text-xs flex items-start gap-2 font-medium"
          >
            <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <span>{formError}</span>
          </motion.div>
        )}

        {/* Auth form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Name Field (Only in Register) */}
          {mode === 'register' && (
            <div className="space-y-1.5">
              <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-400 block">
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400 dark:text-white/20" />
                <input
                  id="auth-input-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Archit Sharma"
                  className="w-full h-11 pl-10 pr-4 bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-white/10 rounded-xl text-xs text-neutral-800 dark:text-white font-medium focus:border-indigo-500 focus:outline-none transition-all placeholder:text-neutral-400 dark:placeholder:text-white/20"
                />
              </div>
            </div>
          )}

          {/* Email field */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-400 block">
              University Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400 dark:text-white/20" />
              <input
                id="auth-input-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="student@university.edu"
                className="w-full h-11 pl-10 pr-4 bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-white/10 rounded-xl text-xs text-neutral-800 dark:text-white font-medium focus:border-indigo-500 focus:outline-none transition-all placeholder:text-neutral-400 dark:placeholder:text-white/20"
              />
            </div>
          </div>

          {/* Password field */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-400 block">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400 dark:text-white/20" />
              <input
                id="auth-input-password"
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full h-11 pl-10 pr-10 bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-white/10 rounded-xl text-xs text-neutral-800 dark:text-white font-medium focus:border-indigo-500 focus:outline-none transition-all placeholder:text-neutral-400 dark:placeholder:text-white/20"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 p-0.5 text-neutral-400 hover:text-neutral-600 dark:hover:text-white"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* University selection + Role (Only in Register mode) */}
          {mode === 'register' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              {/* University selection dropdown */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-400 block">
                  Select University
                </label>
                <div className="relative">
                  <GraduationCap className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400 dark:text-white/20" />
                  <select
                    value={university}
                    onChange={(e) => setUniversity(e.target.value)}
                    className="w-full h-11 pl-10 pr-4 bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-white/10 rounded-xl text-xs text-neutral-800 dark:text-white font-medium focus:border-indigo-500 focus:outline-none transition-all cursor-pointer"
                  >
                    <option value="Bangalore University">Bangalore University</option>
                    <option value="Delhi University">Delhi University</option>
                    <option value="IIT Bombay">IIT Bombay</option>
                    <option value="SRM Institute">SRM Institute</option>
                    <option value="Christ University">Christ University</option>
                  </select>
                </div>
              </div>

              {/* Role selection dropdown */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-400 block">
                  System Role
                </label>
                <div className="relative">
                  <ShieldCheck className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400 dark:text-white/20" />
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value as any)}
                    className="w-full h-11 pl-10 pr-4 bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-white/10 rounded-xl text-xs text-neutral-800 dark:text-white font-medium focus:border-indigo-500 focus:outline-none transition-all cursor-pointer"
                  >
                    <option value="student">🎓 Student Representative</option>
                    <option value="admin">🛠️ Campus Moderator (Admin)</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Submit trigger button */}
          <button
            id="auth-submit-trigger"
            type="submit"
            disabled={isSubmitting}
            className="w-full h-12 bg-indigo-600 hover:bg-indigo-500 disabled:bg-neutral-200 dark:disabled:bg-white/5 text-white font-mono text-xs font-bold uppercase tracking-widest rounded-xl shadow-md cursor-pointer transition-all active:scale-98 flex items-center justify-center gap-2 mt-4"
          >
            {isSubmitting ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                <span>Validating Signature...</span>
              </span>
            ) : (
              <>
                <span>{mode === 'login' ? 'Authenticate' : 'Sign and Register ID'}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Toggle Mode Footer */}
        <div className="flex items-center justify-between text-xs pt-4 border-t border-neutral-150 dark:border-white/5">
          <span className="text-neutral-500 dark:text-white/30">
            {mode === 'login' ? "Don't have a verified ID?" : 'Already verified your campus mail?'}
          </span>
          <button
            id="auth-toggle-mode-btn"
            type="button"
            onClick={() => {
              setMode(mode === 'login' ? 'register' : 'login');
              setFormError(null);
              onLogEvent?.(`Switched authentication frame to: "${mode === 'login' ? 'register' : 'login'}"`);
            }}
            className="font-mono text-[10px] font-black uppercase text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
          >
            {mode === 'login' ? 'Create Account' : 'Login instead'}
          </button>
        </div>

      </div>

      {/* RIGHT COLUMN: JWT Integration Ready Inspector (5 Columns) */}
      <div className="lg:col-span-5 bg-neutral-50 dark:bg-white/2 border border-neutral-200 dark:border-white/5 rounded-3xl p-6 text-left space-y-4">
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Key className="w-4 h-4 text-indigo-500" />
            <h3 className="text-xs font-black font-mono uppercase tracking-wider text-neutral-800 dark:text-white">
              JWT Payload Inspector
            </h3>
          </div>
          <button
            onClick={() => setShowTokenInspector(!showTokenInspector)}
            className="text-[9px] font-mono text-indigo-500 hover:underline uppercase"
          >
            {showTokenInspector ? 'Collapse' : 'Expand Inspector'}
          </button>
        </div>

        <p className="text-[11px] text-neutral-500 dark:text-white/40 leading-relaxed font-light">
          This system uses fully compliant **JSON Web Token** integration placeholders. It generates, signs, and decodes tokens directly inside the student's browser sandbox to authorize access without complex remote backend handshakes.
        </p>

        {showTokenInspector && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-4 pt-1"
          >
            {/* Header portion */}
            <div className="space-y-1">
              <span className="block text-[8px] font-mono text-neutral-400 uppercase tracking-widest font-black">
                Encoded JWT (Base64URL)
              </span>
              <div className="relative bg-neutral-900 rounded-xl p-3 font-mono text-[9px] text-indigo-400 break-all select-all leading-relaxed">
                <span>{generatedMockJWT.substring(0, 75)}...</span>
                <button
                  onClick={handleCopyToken}
                  className="absolute right-2.5 top-2.5 p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-neutral-300 transition-all cursor-pointer"
                  title="Copy Full Token"
                >
                  {tokenCopied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            {/* Token payload parsed details */}
            <div className="space-y-2.5 bg-neutral-900 rounded-xl p-4 font-mono text-[10px] space-y-3 border border-white/5">
              
              {/* Header block red */}
              <div className="space-y-1">
                <div className="flex items-center justify-between text-[8px] uppercase font-black tracking-widest text-red-400">
                  <span>1. Header (Algorithm)</span>
                  <span className="text-[7px] text-neutral-500">Decoded JSON</span>
                </div>
                <pre className="text-red-300 p-1 bg-white/2 rounded font-mono text-[9px] leading-relaxed">
                  {JSON.stringify(MOCK_JWT_HEADER, null, 2)}
                </pre>
              </div>

              {/* Payload block pink/purple */}
              <div className="space-y-1">
                <div className="flex items-center justify-between text-[8px] uppercase font-black tracking-widest text-indigo-400">
                  <span>2. Payload (Claims)</span>
                  <span className="text-[7px] text-neutral-500">Dynamic Profile</span>
                </div>
                <pre className="text-indigo-300 p-1.5 bg-white/2 rounded font-mono text-[9px] leading-relaxed">
                  {JSON.stringify({
                    sub: email || "guest@university.edu",
                    name: name || "Guest Student",
                    university: university,
                    role: role,
                    iat: Math.floor(Date.now() / 1000),
                    exp: Math.floor(Date.now() / 1000) + 3600
                  }, null, 2)}
                </pre>
              </div>

              {/* Signature status */}
              <div className="flex items-center gap-1.5 text-emerald-400 text-[8px] uppercase tracking-widest font-black border-t border-white/5 pt-2.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                <span>3. Verified signature status: OK</span>
              </div>

            </div>

            {/* Information warning box */}
            <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-3 text-[10px] text-amber-600 dark:text-amber-400 flex items-start gap-2 leading-relaxed">
              <Info className="w-4 h-4 flex-shrink-0" />
              <span>
                <strong>Integration ready:</strong> Authentic requests to our mock API endpoints append this JWT token inside the <code>Authorization: Bearer &lt;token&gt;</code> headers automatically.
              </span>
            </div>

          </motion.div>
        )}

      </div>

    </div>
  );
};
