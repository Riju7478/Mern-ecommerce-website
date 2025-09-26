import CommonForm from "@/components/common/form";
import { registerFormControls } from "@/config";
import { registerUser } from "@/store/auth-slice";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { motion } from "framer-motion";

const initialState = {
  userName: "",
  email: "",
  password: "",
};

function AuthRegister() {
  const [formData, setFormData] = useState(initialState);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  async function onSubmit(event) {
    event.preventDefault();

    try {
      const data = await dispatch(registerUser(formData));

      if (data?.payload?.success) {
        toast.success(
          data?.payload?.message || "Account created successfully ✅"
        );
        navigate("/auth/login");
      } else {
        toast.error(data?.payload?.message || "Registration failed ❌");
      }
    } catch (error) {
      toast.error("Something went wrong. Please try again later.");
      console.error("Register error:", error);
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
          Create new account
        </h1>
        <p className="mt-2 text-muted-foreground">
          Already have an account?{" "}
          <Link
            className="font-medium ml-1 text-primary hover:underline"
            to="/auth/login"
          >
            Login
          </Link>
        </p>
      </div>

      {/* Form */}
      <CommonForm
        formControls={registerFormControls}
        buttonText={"Sign Up"}
        formData={formData}
        setFormData={setFormData}
        onSubmit={onSubmit}
      />

      {/* Extra section */}
      <div className="text-center text-sm text-muted-foreground">
        By signing up, you agree to our{" "}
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

export default AuthRegister;
