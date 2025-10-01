"use client";

import { SignupForm } from "@/components/forms/sign-up-form";
import { motion } from "framer-motion";
import Link from "next/link";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Join Jelo Beta Program",
  description:
    "Sign up for free beta access to Jelo's AI-powered video recruitment platform.",
  url: "https://jelo.live/auth/signup",
  potentialAction: {
    "@type": "RegisterAction",
    target: "https://jelo.live/auth/signup",
    name: "Sign up for Jelo Beta",
  },
};

export default function SignUpClientPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md relative z-10"
        >
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-center mb-8"
          >
            <span
             
              className="inline-flex items-center gap-2 mb-6 group"
            >
              
              <span className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                AbilityHub
              </span>
            </span>

            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Create your account
            </h1>
          
          </motion.div>

          {/* Form Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className=" border-white/20 p-8"
          >
            {/* Form */}
            <SignupForm />

            {/* Sign In Link */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-6 text-center"
            >
              <p className="text-gray-600">
                Already have an account?{" "}
                <Link
                  href="/auth"
                  className=" font-semibold hover:underline"
                >
                  Sign in
                </Link>
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </>
  );
}
