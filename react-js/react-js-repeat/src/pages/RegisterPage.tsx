import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import z from 'zod'
import { api } from '../lib/axiosinstance';
import { useMutation } from '@tanstack/react-query';
import { Link, useNavigate } from 'react-router';

const registerSchema = z
    .object({
        name: z.string().min(3, "Name min 3 characters"),
        email: z.email(),
        password: z.string().min(8, "Password min 8 characters"),
        confirmPassword: z.string().min(8, "Confirm password min 8 characters")
    })

    .refine((data) => data.password === data.confirmPassword, {
        message: "Password tidak cocok",
        path: ["confirmPassword"], // pesan error diletakan di confirmPassword
    });

type registerType = z.infer<typeof registerSchema>;

// const Register = () => {
//   return (
//     <div>Register</div>
//   )
// }

export default function RegisterPage() {
    const navigate = useNavigate();
    
    // Setup form & validasi
    const {
        register, // mengontrol field yang diisi pada form
        handleSubmit, // Proses submit dan validasi
        formState: { errors }, // pesan error yang diproses jika gagal
    } = useForm<registerType>({
        resolver: zodResolver(registerSchema)
    });

    // Setup Handle Backend
    const handleRegister = async (data: registerType) => {
        const response = await api.post("/register", data);
        return response.data;
    };

    const { mutate } = useMutation({
        mutationFn: handleRegister, // Proses mutation yang dijalankan

        onSuccess: () => {
            navigate("/login");
        },
        onError: () => {
            alert("Register gagal, coba lagi!")
        }
    })

    const onSubmit = (data: registerType) => {mutate(data)};

    //Setup proses data

    return (
        <div className="hero bg-base-200 min-h-screen">
            <div className="hero-content flex-col lg:flex-row-reverse">
                <div className="text-center lg:text-left max-w-md">
                    <h1 className="text-5xl font-bold">Create account</h1>
                    <p className="py-6 text-base-content/75">
                        Daftar akun baru untuk mulai mengakses layanan dan mengelola data kamu.
                    </p>
                </div>

                <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                    <form className="card-body" onSubmit={handleSubmit(onSubmit)}>
                        <fieldset className="fieldset">
                            <label className="label" htmlFor="name">
                                Full Name
                            </label>
                            <input
                                {...register("name")}
                                id="name"
                                type="text"
                                className="input input-bordered w-full"
                                placeholder="Full Name"
                            />

                            {errors.name && <p className="text-sm text-red-500">{errors.name.message}</p>}


                            <label className="label mt-2" htmlFor="email">
                                Email
                            </label>
                            <input
                                {...register("email")}
                                id="email"
                                type="email"
                                className="input input-bordered w-full"
                                placeholder="Email"
                            />

                            {errors.email && <p className="text-sm text-red-500">{errors.email.message}</p>}

                            <label className="label mt-2" htmlFor="password">
                                Password
                            </label>
                            <input
                                {...register("password")}
                                id="password"
                                type="password"
                                className="input input-bordered w-full"
                                placeholder="Password"
                            />

                            {errors.password && <p className="text-sm text-red-500">{errors.password.message}</p>}

                            <label className="label mt-2" htmlFor="confirmPassword">
                                Confirm Password
                            </label>
                            <input
                                {...register("confirmPassword")}
                                id="confirmPassword"
                                type="password"
                                className="input input-bordered w-full"
                                placeholder="Confirm Password"
                            />

                            {errors.confirmPassword && <p className="text-sm text-red-500">{errors.confirmPassword.message}</p>}

                            <button type="submit" className="btn btn-neutral mt-4 w-full">
                                Register
                            </button>
                        </fieldset>

                        <p className="text-center text-sm text-base-content/70 mt-2">
                            Sudah punya akun?{" "}
                            <Link to="/login" className="link link-hover font-medium">
                                Login
                            </Link>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
}