"use client";

import React, { Suspense, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  KeyRound,
  ShieldCheck,
  Sparkles,
  Store,
  Truck,
  UserPlus,
  Zap,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { assetUrl } from "@/lib/catalog";
import { Navbar } from "@/components/Navbar";
import { CartDrawer } from "@/components/CartDrawer";
import { MobileBottomNav, ToastBanner } from "@/components/MobileBottomNav";

const ONBOARDING_SLIDES = [
  {
    badge: "Welcome to Dukan",
    title: "Curated everyday essentials, in one app.",
    subtitle:
      "Swipe or tap Next to explore studio audio, ceramics, fashion carry & organic pantry staples.",
    image: "/images/hero-banner.jpg",
    icon: Sparkles,
  },
  {
    badge: "Express Delivery",
    title: "Tap ADD, apply DUKAN10, track live.",
    subtitle:
      "Instant quantity steppers, saved addresses, and real-time order tracking from packed to doorstep.",
    image: "/images/electronics.jpg",
    icon: Truck,
  },
  {
    badge: "Shop or Sell",
    title: "Built for both shoppers & sellers.",
    subtitle:
      "Switch to the Seller panel anytime to add products, upload photos, and manage live orders.",
    image: "/images/home-decor.jpg",
    icon: ShieldCheck,
  },
];

export function AppGate({ children }: { children: React.ReactNode }) {
  const {
    hydrated,
    hasSeenOnboarding,
    completeOnboarding,
    user,
    authenticateUser,
    registerAccount,
    resetAccountPassword,
    loginUser,
  } = useStore();

  const [slideIdx, setSlideIdx] = useState(0);
  const [authMode, setAuthMode] = useState<"login" | "register" | "forgot">(
    "login"
  );

  // Login state
  const [loginId, setLoginId] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authSuccess, setAuthSuccess] = useState<string | null>(null);

  // Register state
  const [regName, setRegName] = useState("");
  const [regPhone, setRegPhone] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPass, setRegPass] = useState("");
  const [regConfirmPass, setRegConfirmPass] = useState("");
  const [regRole, setRegRole] = useState<"customer" | "seller">("customer");

  // Forgot password state
  const [forgotId, setForgotId] = useState("");
  const [forgotNewPass, setForgotNewPass] = useState("");
  const [forgotConfirmPass, setForgotConfirmPass] = useState("");

  // Splash while hydrating
  if (!hydrated) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center bg-[#FAF8F5] px-6">
        <motion.div
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ repeat: Infinity, duration: 1.4 }}
          className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E85D22] text-white shadow-lg"
        >
          <Store className="h-8 w-8" />
        </motion.div>
        <p className="mt-4 text-lg font-extrabold tracking-tight text-zinc-900">
          Dukan
        </p>
      </div>
    );
  }

  // 1. Swipeable Onboarding Screen
  if (!hasSeenOnboarding) {
    const slide = ONBOARDING_SLIDES[slideIdx];
    const Icon = slide.icon;
    const isLast = slideIdx === ONBOARDING_SLIDES.length - 1;

    return (
      <div className="flex flex-1 flex-col justify-between bg-[#FAF8F5] px-5 py-6 overflow-y-auto no-scrollbar">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#E85D22] text-white">
              <Store className="h-4 w-4" />
            </span>
            <span className="text-base font-extrabold text-zinc-900">
              Dukan
            </span>
          </div>
          <button
            type="button"
            onClick={completeOnboarding}
            className="rounded-full bg-white px-3 py-1 text-xs font-bold text-zinc-500 border border-[#EAE5DD] hover:text-zinc-900 cursor-pointer"
          >
            Skip
          </button>
        </div>

        {/* Swipeable Animated Slide Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={slideIdx}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.25}
            onDragEnd={(_, info) => {
              if (info.offset.x < -45 && slideIdx < ONBOARDING_SLIDES.length - 1) {
                setSlideIdx((s) => s + 1);
              } else if (info.offset.x > 45 && slideIdx > 0) {
                setSlideIdx((s) => s - 1);
              }
            }}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className="my-auto space-y-5 cursor-grab active:cursor-grabbing"
          >
            <div className="relative mx-auto aspect-square w-56 overflow-hidden rounded-3xl border border-[#EAE5DD] bg-white p-2 shadow-xl animate-float-slow">
              <img
                src={assetUrl(slide.image)}
                alt={slide.title}
                className="h-full w-full rounded-2xl object-cover pointer-events-none"
              />
              <span className="absolute bottom-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-zinc-900/90 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-xs">
                <Icon className="h-3.5 w-3.5 text-[#E85D22]" />
                {slide.badge}
              </span>
            </div>

            <div className="text-center space-y-2 px-1">
              <h1 className="text-xl font-extrabold tracking-tight text-zinc-900 leading-tight">
                {slide.title}
              </h1>
              <p className="text-xs text-zinc-500 leading-relaxed">
                {slide.subtitle}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Dots + Next / Get Started */}
        <div className="space-y-4">
          <div className="flex items-center justify-center gap-2">
            {ONBOARDING_SLIDES.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Slide ${i + 1}`}
                onClick={() => setSlideIdx(i)}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  i === slideIdx ? "w-7 bg-[#E85D22]" : "w-2 bg-zinc-300"
                }`}
              />
            ))}
          </div>

          <motion.button
            whileTap={{ scale: 0.97 }}
            type="button"
            onClick={() => {
              if (isLast) {
                completeOnboarding();
              } else {
                setSlideIdx((s) => s + 1);
              }
            }}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#E85D22] py-3.5 text-sm font-bold text-white shadow-md cursor-pointer"
          >
            <span>{isLast ? "Get Started" : "Next"}</span>
            <ArrowRight className="h-4 w-4" />
          </motion.button>
        </div>
      </div>
    );
  }

  // 2. Login / Create New Account / Forgot Password Screen
  if (!user) {
    const handleLogin = (e: React.FormEvent) => {
      e.preventDefault();
      setAuthSuccess(null);
      const res = authenticateUser(loginId, loginPass);
      if (!res.ok) setAuthError(res.message);
    };

    const handleRegister = (e: React.FormEvent) => {
      e.preventDefault();
      setAuthSuccess(null);
      if (regPass !== regConfirmPass) {
        setAuthError(
          "Passwords do not match. Please enter the same password twice."
        );
        return;
      }
      const res = registerAccount({
        name: regName,
        phone: regPhone,
        email: regEmail,
        password: regPass,
        role: regRole,
      });
      if (!res.ok) setAuthError(res.message);
    };

    const handleForgotReset = (e: React.FormEvent) => {
      e.preventDefault();
      if (forgotNewPass !== forgotConfirmPass) {
        setAuthError("New passwords do not match.");
        return;
      }
      const res = resetAccountPassword(forgotId, forgotNewPass);
      if (!res.ok) {
        setAuthError(res.message);
        return;
      }
      setAuthError(null);
      setAuthSuccess(res.message);
      setLoginId(forgotId);
      setLoginPass("");
      setForgotId("");
      setForgotNewPass("");
      setForgotConfirmPass("");
      setAuthMode("login");
    };

    const handleQuickDemo = () => {
      loginUser({
        name: "Aarav Sharma",
        phone: "+91 98765 43210",
        email: "aarav@dukan.in",
        role: "customer",
      });
    };

    return (
      <div className="flex flex-1 flex-col justify-between bg-[#FAF8F5] px-5 py-6 overflow-y-auto no-scrollbar">
        <div className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#E85D22] text-white shadow-sm">
            <Store className="h-5 w-5" />
          </span>
          <div>
            <h1 className="text-lg font-extrabold tracking-tight text-zinc-900">
              Dukan
            </h1>
            <p className="text-[11px] font-medium text-zinc-500">
              {authMode === "forgot"
                ? "Reset your account password"
                : "Sign in or create your account"}
            </p>
          </div>
        </div>

        <div className="my-auto py-4 space-y-3.5">
          {authMode !== "forgot" && (
            <div className="relative grid grid-cols-2 rounded-2xl border border-[#EAE5DD] bg-white p-1">
              {(["login", "register"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => {
                    setAuthMode(mode);
                    setAuthError(null);
                    if (mode === "register") setAuthSuccess(null);
                  }}
                  className={`relative z-10 rounded-xl py-2 text-xs font-bold transition-colors cursor-pointer ${
                    authMode === mode
                      ? "text-white"
                      : "text-zinc-500 hover:text-zinc-900"
                  }`}
                >
                  {authMode === mode && (
                    <motion.span
                      layoutId="auth-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-zinc-900 -z-10"
                    />
                  )}
                  {mode === "login" ? "Sign In" : "Create Account"}
                </button>
              ))}
            </div>
          )}

          {authError && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-medium text-red-700"
            >
              {authError}
            </motion.div>
          )}

          {authSuccess && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-medium text-emerald-800"
            >
              {authSuccess}
            </motion.div>
          )}

          <AnimatePresence mode="wait">
            {authMode === "login" && (
              <motion.form
                key="login-form"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                onSubmit={handleLogin}
                className="space-y-3 rounded-3xl border border-[#EAE5DD] bg-white p-4 shadow-xs"
              >
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">
                    Email or Phone
                  </label>
                  <input
                    required
                    type="text"
                    value={loginId}
                    onChange={(e) => {
                      setLoginId(e.target.value);
                      setAuthError(null);
                    }}
                    placeholder="you@example.com or +91..."
                    className="w-full rounded-xl border border-[#EAE5DD] bg-[#FAF8F5] px-3.5 py-2.5 text-sm focus:border-[#E85D22] focus:outline-none"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                      Password
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setAuthMode("forgot");
                        setAuthError(null);
                        setAuthSuccess(null);
                      }}
                      className="text-[11px] font-bold text-[#E85D22] hover:underline cursor-pointer"
                    >
                      Forgot Password?
                    </button>
                  </div>
                  <div className="relative">
                    <input
                      required
                      type={showPass ? "text" : "password"}
                      value={loginPass}
                      onChange={(e) => {
                        setLoginPass(e.target.value);
                        setAuthError(null);
                      }}
                      placeholder="Enter password"
                      className="w-full rounded-xl border border-[#EAE5DD] bg-[#FAF8F5] px-3.5 py-2.5 pr-10 text-sm focus:border-[#E85D22] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass((s) => !s)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400"
                    >
                      {showPass ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                <motion.button
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#E85D22] py-3 text-sm font-bold text-white shadow-sm cursor-pointer"
                >
                  <span>Sign In</span>
                  <ArrowRight className="h-4 w-4" />
                </motion.button>

                <div className="relative py-0.5 text-center">
                  <span className="bg-white px-2 text-[11px] font-medium text-zinc-400">
                    or
                  </span>
                </div>

                <motion.button
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  onClick={handleQuickDemo}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl border border-[#EAE5DD] bg-[#FAF8F5] py-2.5 text-xs font-bold text-zinc-800 cursor-pointer"
                >
                  <Zap className="h-4 w-4 text-[#E85D22]" />
                  <span>Quick Demo Sign In (Instant)</span>
                </motion.button>
              </motion.form>
            )}

            {authMode === "register" && (
              <motion.form
                key="register-form"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                onSubmit={handleRegister}
                className="space-y-2.5 rounded-3xl border border-[#EAE5DD] bg-white p-4 shadow-xs"
              >
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">
                    Full Name
                  </label>
                  <input
                    required
                    type="text"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    placeholder="Aarav Sharma"
                    className="w-full rounded-xl border border-[#EAE5DD] bg-[#FAF8F5] px-3 py-2 text-sm focus:border-[#E85D22] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">
                      Phone
                    </label>
                    <input
                      required
                      type="tel"
                      value={regPhone}
                      onChange={(e) => setRegPhone(e.target.value)}
                      placeholder="+91 98765..."
                      className="w-full rounded-xl border border-[#EAE5DD] bg-[#FAF8F5] px-3 py-2 text-sm focus:border-[#E85D22] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">
                      Role
                    </label>
                    <select
                      value={regRole}
                      onChange={(e) =>
                        setRegRole(e.target.value as "customer" | "seller")
                      }
                      className="w-full rounded-xl border border-[#EAE5DD] bg-[#FAF8F5] px-2.5 py-2 text-sm focus:border-[#E85D22] focus:outline-none"
                    >
                      <option value="customer">Customer</option>
                      <option value="seller">Seller</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">
                    Email Address
                  </label>
                  <input
                    required
                    type="email"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[#EAE5DD] bg-[#FAF8F5] px-3 py-2 text-sm focus:border-[#E85D22] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">
                      Password
                    </label>
                    <input
                      required
                      minLength={4}
                      type="password"
                      value={regPass}
                      onChange={(e) => {
                        setRegPass(e.target.value);
                        setAuthError(null);
                      }}
                      placeholder="Min 4 chars"
                      className="w-full rounded-xl border border-[#EAE5DD] bg-[#FAF8F5] px-3 py-2 text-sm focus:border-[#E85D22] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">
                      Confirm
                    </label>
                    <input
                      required
                      minLength={4}
                      type="password"
                      value={regConfirmPass}
                      onChange={(e) => {
                        setRegConfirmPass(e.target.value);
                        setAuthError(null);
                      }}
                      placeholder="Re-enter"
                      className="w-full rounded-xl border border-[#EAE5DD] bg-[#FAF8F5] px-3 py-2 text-sm focus:border-[#E85D22] focus:outline-none"
                    />
                  </div>
                </div>

                <motion.button
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#E85D22] py-3 text-sm font-bold text-white shadow-sm cursor-pointer"
                >
                  <UserPlus className="h-4 w-4" />
                  <span>Create Account</span>
                </motion.button>
              </motion.form>
            )}

            {authMode === "forgot" && (
              <motion.form
                key="forgot-form"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                onSubmit={handleForgotReset}
                className="space-y-3 rounded-3xl border border-[#EAE5DD] bg-white p-4 shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode("login");
                    setAuthError(null);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-500 hover:text-zinc-900 cursor-pointer"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Back to Sign In
                </button>

                <div className="flex items-center gap-2">
                  <KeyRound className="h-5 w-5 text-[#E85D22]" />
                  <h2 className="text-base font-extrabold text-zinc-900">
                    Reset Password
                  </h2>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">
                    Registered Email or Phone
                  </label>
                  <input
                    required
                    type="text"
                    value={forgotId}
                    onChange={(e) => {
                      setForgotId(e.target.value);
                      setAuthError(null);
                    }}
                    placeholder="you@example.com or +91..."
                    className="w-full rounded-xl border border-[#EAE5DD] bg-[#FAF8F5] px-3 py-2.5 text-sm focus:border-[#E85D22] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">
                    New Password
                  </label>
                  <input
                    required
                    minLength={4}
                    type="password"
                    value={forgotNewPass}
                    onChange={(e) => {
                      setForgotNewPass(e.target.value);
                      setAuthError(null);
                    }}
                    placeholder="Enter new password"
                    className="w-full rounded-xl border border-[#EAE5DD] bg-[#FAF8F5] px-3 py-2.5 text-sm focus:border-[#E85D22] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1">
                    Confirm New Password
                  </label>
                  <input
                    required
                    minLength={4}
                    type="password"
                    value={forgotConfirmPass}
                    onChange={(e) => {
                      setForgotConfirmPass(e.target.value);
                      setAuthError(null);
                    }}
                    placeholder="Re-enter new password"
                    className="w-full rounded-xl border border-[#EAE5DD] bg-[#FAF8F5] px-3 py-2.5 text-sm focus:border-[#E85D22] focus:outline-none"
                  />
                </div>

                <motion.button
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#E85D22] py-3 text-sm font-bold text-white shadow-sm cursor-pointer"
                >
                  <span>Update Password</span>
                  <ArrowRight className="h-4 w-4" />
                </motion.button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>

        <p className="text-center text-[10px] text-zinc-400">
          By continuing, you agree to Dukan&apos;s Terms &amp; Privacy Policy.
        </p>
      </div>
    );
  }

  // 3. Main Authenticated Mobile App Shell
  return (
    <div className="relative flex flex-1 flex-col overflow-hidden">
      <Suspense fallback={null}>
        <Navbar />
      </Suspense>
      <main className="flex-1 overflow-y-auto overflow-x-hidden no-scrollbar pb-4">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
        >
          {children}
        </motion.div>
      </main>
      <CartDrawer />
      <Suspense fallback={null}>
        <MobileBottomNav />
      </Suspense>
      <ToastBanner />
    </div>
  );
}
