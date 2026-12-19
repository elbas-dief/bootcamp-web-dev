import { useQuery } from "@tanstack/react-query";
import { api } from "../lib/axiosinstance";
import type { productType } from "../types/product";

const getProducts = async () => {
    const response = await api.get("/products");

    return response.data;
}

export default function ProductPage() {
    const { data } = useQuery({ // data ambil dari hasil useQuery. reponse.data -> useQuery -> data
        queryKey: ["products"], // Penamaan "products bebas"
        queryFn: getProducts,
    });

    return (
        <>
            <h1>Product Page</h1>
            <div className="grid grid-cols-6">
                {data?.data?.map((product: productType) => ( // map itu buat looping juga yang ada return
                    <div key={product.id}>
                        <div>
                            <img className="w-30" src={product.image_url} alt={product.name} />
                            <p>{product.name}</p>
                        </div>
                    </div>
                ))};
            </div>
        </>
    )
}