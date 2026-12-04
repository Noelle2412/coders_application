import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ErrorMessage } from "../../../components/ErrorMessage.jsx";
import { useAuth } from "../../../hooks/hooks";
import { apiRequest } from "../../../api/client";

const signUpSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  email: z.email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

const SignUp = () => {
  const navigate = useNavigate();
  const { isAuthenticated, signup } = useAuth();
  const [authError, setAuthError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(signUpSchema),
  });

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate("/", { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const onSubmit = async (data) => {
    setAuthError("");
    try {
      const response = await apiRequest("/coders/registration", {
        method: "POST",
        body: JSON.stringify({
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          password: data.password,
        }),
      });

      const createdUser = response.data;
      const userWithToken = response.token
        ? { ...createdUser, token: response.token }
        : createdUser;

      signup(userWithToken);
      navigate("/", { replace: true });
    } catch (err) {
      setAuthError(err.message || "Registration failed. Please try again.");
    }
  };

  return (
    <>
      <h1 className="text-plum text-3xl py-8"> Join Coders Now!</h1>

      {authError && (
        <div className="w-full px-8">
          <p className="bg-red-100 border border-red-300 text-red-700 px-4 py-2 rounded text-sm text-center">
            {authError}
          </p>
        </div>
      )}

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="flex flex-col gap-4 w-full px-8">
        <input
          className="bg-coding text-white px-4 py-6 w-full border-0 rounded-md focus:outline-none focus:ring-2 focus:ring-plum"
          type="text"
          placeholder="First Name"
          {...register("firstName")}
        />
        <ErrorMessage message={errors.firstName?.message} />

        <input
          className="bg-coding text-white px-4 py-6 w-full border-0 rounded-md focus:outline-none focus:ring-2 focus:ring-plum"
          type="text"
          placeholder="Last Name"
          {...register("lastName")}
        />
        <ErrorMessage message={errors.lastName?.message} />

        <input
          className="bg-coding text-white px-4 py-6 w-full border-0 rounded-md focus:outline-none focus:ring-2 focus:ring-plum"
          type="email"
          placeholder="Email"
          {...register("email")}
        />
        <ErrorMessage message={errors.email?.message} />

        <input
          className="bg-coding text-white px-4 py-6 w-full border-0 rounded-md focus:outline-none focus:ring-2 focus:ring-plum"
          type="password"
          placeholder="Password"
          {...register("password")}
        />
        <ErrorMessage message={errors.password?.message} />

        <button
          type="submit"
          className="bg-[#3B82F7] hover:bg-blue-600 text-white rounded-lg px-4 py-6 w-full border-0 font-medium transition cursor-pointer">
          Sign up
        </button>
      </form>
      <p className="text-sm text-black">
        Already have an account?{" "}
        <Link to="/auth/sign_in" className="text-[#3B82F7] hover:underline">
          Login
        </Link>
      </p>
    </>
  );
};

export default SignUp;
