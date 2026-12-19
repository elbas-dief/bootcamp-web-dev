import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { api } from "../lib/axiosinstance";
import { useNavigate } from "react-router";

// Validasi login form
const loginSchema = z.object({
    email: z.email(),
    password: z.string().min(8, "Password min 8 character"),
});

// Validasi tipe data login form
type loginType = z.infer<typeof loginSchema>;
// type loginType = {
//     email: string;
//     password: string;
// };

export default function LoginPage() {
    const navigate = useNavigate();

    // Setup form & validasi
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<loginType>({
        resolver: zodResolver(loginSchema)
    });

    // Handle Backend
    const handleLogin = async (data: loginType) => {
        const response = await api.post("/login", data);
        return response.data;        
    }

    const { mutate } = useMutation({
        mutationFn: handleLogin,

        onSuccess: (data) => {
            console.log(data);
            localStorage.setItem("access_token", data.token);
            navigate("/products");
        },
        onError: () => {
            alert("Email or password invalid");
        },
    });

    const onSubmit = (data: loginType) => {
        mutate(data);
    }

    return (
        <>
            <div className="hero bg-base-200 min-h-screen">
                <div className="hero-content flex-col lg:flex-row-reverse">
                    <div className="text-center lg:text-left">
                        <h1 className="text-5xl font-bold">Login now!</h1>
                        <p className="py-6">
                            Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem
                            quasi. In deleniti eaque aut repudiandae et a id nisi.
                        </p>
                    </div>
                    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                        <div className="card-body">
                            <form onSubmit={handleSubmit(onSubmit)}>
                                <fieldset className="fieldset">
                                    <label className="label">Email</label>
                                    <input {...register("email")} type="email" className="input" placeholder="Email" />

                                    {errors.email && <p className="text-sm text-red-500">{errors.email.message}</p>}

                                    <label className="label">Password</label>
                                    <input
                                        {...register("password")}
                                        type="password"
                                        className="input"
                                        placeholder="Password"
                                    />

                                    {errors.password && <p className="text-sm text-red-500">{errors.password.message}</p>}

                                    <div><a className="link link-hover">Forgot password?</a></div>
                                    <button className="btn btn-neutral mt-4">Login</button>
                                </fieldset>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}