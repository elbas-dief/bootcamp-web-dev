import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useForm, type SubmitHandler } from "react-hook-form";
import z from "zod";
import axiosInstance from "../lib/axios";
import type { LoginResponse } from "../types/login-types";

// Buat validasi dengan ZOD
const loginZodSchema = z.object({
    email: z.string("Email is required").email({
        message: "Invalid email address",
    }),
    password: z.string("Password is required").min(6, {
        message: "Password must be at least 6 characters long",
    }),
});

type LoginRequest = {
    email: string;
    password: string;
};

// type LoginSchema = z.infer<typeof loginZodSchema>;

const Login = () => {
    // 1. Tangkap email dan password dari form
    //  SETUP REACT HOOK FORM
    //  const { register, handleSubmit } = useForm<LoginSchema>({
    const loginForm = useForm<LoginRequest>({
        resolver: zodResolver(loginZodSchema),
    });

    //  Jika input tidak sesuai dengan zod , dia akan memunculkan error
    const {
        formState: { errors },
    } = loginForm;

    //  console.log(errors);

    //  console.log(loginForm);
    // register -> tangkap value input
    // handleSubmit
    // formState

    //   console.log(loginForm.watch("email"));
    //   console.log(loginForm.watch("password"));

    // 2. Kita combine dengan Mutation dari Tanstack Query
    const { mutate } = useMutation({
        mutationKey: ["login"],
        mutationFn: async (data: LoginRequest): Promise<LoginResponse> => {
            const response = await axiosInstance.post("/login", data);
            // console.log(response);

            return response.data;
        },

        onSuccess: (data) => {
            console.log(data);
        },
        onError: () => {
            alert("Username or Password invalid");
        },
    });

    // RUN KETIKA DI SUBMIT
    const handleLogin: SubmitHandler<LoginRequest> = (data) => {
        console.log(data, "data");
        mutate(data);
    };

    return (
        <main>
            <div className="flex flex-col items-center justify-between min-h-screen p-24">
                <form onSubmit={loginForm.handleSubmit(handleLogin)} className="p-8 border shadow-lg rounded-2xl">
                    <h1 className="mb-4 text-2xl font-bold">Login</h1>
                    <div className="flex flex-col mb-4">
                        <label htmlFor="email">Email</label>
                        <input
                            {...loginForm.register("email")}
                            type="email"
                            name="email"
                            id="email"
                            className="p-2 border rounded-md"
                        />
                        {errors?.email && <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>}
                    </div>

                    <div className="flex flex-col mb-4">
                        <label htmlFor="password">Password</label>
                        <input
                            {...loginForm.register("password")}
                            type="password"
                            name="password"
                            id="password"
                            className="p-2 border rounded-md"
                        />
                        {errors?.password && <p className="mt-1 text-sm text-red-500">{errors.password.message}</p>}
                    </div>

                    <button type="submit" className="w-full px-6 py-1 rounded-lg bg-lime-400 ">
                        Login
                    </button>
                </form>
            </div>
        </main>
    );
};
export default Login;