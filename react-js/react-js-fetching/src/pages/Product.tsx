import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../lib/axios";

export interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    stock: number;
    image_url: string;
    category: Category;
    created_at: string;
}

export interface Category {
    id: number;
    name: string;
    description: string;
}

// Fetching Data Manuan dengan JS
// const getDataWithFetch = async () => {
//     const response = await fetch("http://localhost:8000/api/products", {
//         headers: {
//             Authorization: Bearer 10|GXKCStsrUFEzsgOMxUgvjFKjN5b8vqeSBhwifAxe0c1636dd,
//         },
//     });
//     const data = await response.json();
//     return data.data;
// };

// Fetching dengan Library Axios
const getData = async () => {
    const response = await axiosInstance.get("/products", {
        headers: {
            Authorization: 'Bearer 2|AU4AEeqWnXa75ppjgrkjy0mv5StHgGeQdO8th3OLb6f5cae6'
        },
    });
    // console.log(response);
    return response.data.data;
}

const Product = () => {
    const query = useQuery({
        queryKey: ["products"],
        queryFn: getData,
    });

    console.log(query);

    if (query.isLoading) {
        return (
            <div>
                <h2>Loading...</h2>
            </div>
        );
    }

    if (query.isError) {
        return (
            <div>
                <h2 className="text-red-500">Something went wrong!</h2>
            </div>
        );
    }

    return (
        <main className="flex flex-col items-center justify-between min-h-screen p-24">
            <h1>Product</h1>
            <div className="grid grid-cols-2 gap-4 mt-4 lg:grid-cols-5">
                {query.data?.map((product: Product) => (
                    <div key={product.id} className="flex flex-col items-center p-4 pt-8 border rounded-lg">
                        <img src={product.image_url} alt={product.name} className="h-32" />
                        <p className="w-full mt-4 text-sm text-center truncate">{product.name}</p>
                        <hr className="w-full my-4 border-gray-200" />
                        <div className="flex items-center justify-between w-full">
                            <p className="text-sm text-gray-400">Rp. {product.price}</p>
                            <button className="px-6 py-1 rounded-lg bg-lime-400 ">Buy</button>
                        </div>
                    </div>
                ))}
            </div>
        </main>
    );
};

export default Product;