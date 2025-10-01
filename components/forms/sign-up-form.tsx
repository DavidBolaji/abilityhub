"use client";

import React from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";

import { Label } from "@/components/ui/label";

import Link from "next/link";


import { motion } from "framer-motion";
import {
  ArrowRight,
  Eye,
  EyeOff,
  Lock,
  Mail,
} from "lucide-react";
import { toast } from "sonner";

import { Checkbox } from "../ui/checkbox";
import { SlideUp } from "../page-transition";
import { PasswordStrength } from "./password-strength";

export function SignupForm() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [load, setLoad] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
   
    setLoad(true);
    setError("");
    const res = await fetch(`/api/auth/register`, {
      method: "POST",
      body: JSON.stringify(form),
    });

    if (!res.ok) {
      let errorMessage = "Error signing up";
      const errorData = await res.json();
      errorMessage = errorData.message || errorMessage;
      setError(errorMessage);
    } else {
      toast("Success", {
        description: "User registered successfully",
      });
      window.location.href = "/";
    }
    setLoad(false);
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      onSubmit={handleSubmit}
      className="space-y-4"
    >
      {error && (
        <SlideUp>
          <p className="border-red-400 border text-red-400 text-center text-xs font-bold rounded-md py-2">
            {error}
          </p>
        </SlideUp>
      )}
     

      {/* Email Field */}
      <div className="space-y-2">
        <Label htmlFor="email" className="text-gray-700 font-medium">
          Email
        </Label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleInputChange}
            className="pl-9 h-11 border-gray-200 focus:border-orange-500 focus:ring-orange-500/20 rounded-xl"
            placeholder="john@company.com"
            required
          />
        </div>
      </div>

      {/* Password Field */}
      <div className="space-y-2">
        <Label htmlFor="password" className="text-gray-700 font-medium">
          Password
        </Label>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            value={form.password}
            onChange={handleInputChange}
            className="pl-9 pr-10 h-11 border-gray-200 focus:border-orange-500 focus:ring-orange-500/20 rounded-xl"
            placeholder="Create a strong password"
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            {showPassword ? (
              <EyeOff className="w-4 h-4" />
            ) : (
              <Eye className="w-4 h-4" />
            )}
          </button>
        </div>
        <PasswordStrength password={form.password} />
      </div>

      {/* Submit Button */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="pt-2"
      >
        <Button
          type="submit"
          disabled={load}
          className="w-full h-12 cursor-pointer text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group"
        >
          {load ? (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                duration: 1,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear",
              }}
              className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
            />
          ) : (
            <>
              Create Account
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </Button>
      </motion.div>
    </motion.form>
  );
}

