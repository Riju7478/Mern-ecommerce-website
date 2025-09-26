import { Outlet, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";

function AuthLayout() {
  return (
    <div className="flex min-h-screen w-full">
      {/* Left Section */}
      <div className="hidden lg:flex items-center justify-center w-1/2 px-12 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white">
        <motion.div
          className="max-w-md space-y-6 text-center"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Icon */}
          <div className="flex justify-center">
            <div className="bg-white/20 p-6 rounded-full shadow-lg">
              <ShoppingBag className="h-14 w-14 text-white" />
            </div>
          </div>

          {/* Heading */}
          <h1 className="text-4xl font-extrabold tracking-tight">
            Welcome to <span className="text-yellow-300">E-Commerce</span>
          </h1>

          {/* Subtext */}
          <p className="text-lg text-white/90">
            Discover amazing products at unbeatable prices.  
            Start your shopping journey with us today!
          </p>
        </motion.div>
      </div>

      {/* Right Section (Form Outlet) */}
      <div className="flex flex-1 items-center justify-center bg-background px-4 py-12 sm:px-6 lg:px-8">
        <motion.div
          className="w-full max-w-md space-y-8"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Outlet />

          {/* Back to Home Link */}
          <div className="text-center">
            <p className="text-sm text-muted-foreground">
              <Link to="/" className="text-indigo-600 hover:underline">
                ← Back to Home
              </Link>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default AuthLayout;
