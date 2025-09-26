import CommonForm from "@/components/common/form";
import { useState } from "react";
import { Link } from "react-router-dom";
import { loginFormControls } from "@/config";
import { useDispatch } from "react-redux";
import { loginUser } from "@/store/auth-slice";
import toast from "react-hot-toast";
import { motion } from "framer-motion"; // ✅ Animation

const initialState = {
  email: "",
  password: "",
};

function AuthLogin() {
  const [formData, setFormData] = useState(initialState);
  const dispatch = useDispatch();

  async function onSubmit(event) {
    event.preventDefault();

    try {
      const data = await dispatch(loginUser(formData));

      if (data?.payload?.success) {
        toast.success(data?.payload?.message || "Login successful ✅");
      } else {
        toast.error(data?.payload?.message || "Login failed ❌");
      }
    } catch (error) {
      toast.error("Something went wrong. Please try again later.");
      console.error("Login error:", error);
    }
  }

  return (
    <motion.div
      className="mx-auto w-full max-w-md space-y-6 bg-white rounded-2xl shadow-xl p-8"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Sign in to your account
        </h1>
        <p className="mt-2 text-muted-foreground">
          Don&apos;t have an account?{" "}
          <Link
            className="font-medium ml-1 text-primary hover:underline"
            to="/auth/register"
          >
            Register
          </Link>
        </p>
      </div>

      {/* Form */}
      <CommonForm
        formControls={loginFormControls}
        buttonText={"Sign In"}
        formData={formData}
        setFormData={setFormData}
        onSubmit={onSubmit}
      />

      {/* Extra section */}
      <div className="text-center text-sm text-muted-foreground">
        By signing in, you agree to our{" "}
        <Link to="/terms" className="text-primary hover:underline">
          Terms
        </Link>{" "}
        and{" "}
        <Link to="/privacy" className="text-primary hover:underline">
          Privacy Policy
        </Link>
        .
      </div>
    </motion.div>
  );
}

export default AuthLogin;
