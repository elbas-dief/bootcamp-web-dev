import { useQuery } from "@tanstack/react-query";
import { api } from "../lib/axiosinstance";
import type { productType } from "../types/product";
import { useSearchParams } from "react-router";
import { useState } from "react";

const getProducts = async (page: number, search: string) => {
    const response = await api.get("/products", { params: { page, search } });

    return response.data;
}

export default function ProductPage() {

    // Product view & pagination

    const [searchParams, setSearchParams] = useSearchParams();
    // searchParams -> untuk baca URL. setSearchParams -> untuk mengganti URL

    // Tangkap halaman dari URL
    const page = Math.max(1, Number(searchParams.get("page")) || 1); // Pagination -> Output 1 atau angka lain
    const search = String(searchParams.get("search") || ""); // Search -> Output string search

    const [keyword, setKeyword] = useState(search);

    // Fetching data dari API
    // Arahnya request dari browser send ke API balik ke browser
    const { data } = useQuery({ // data ambil dari hasil useQuery. reponse.data -> useQuery -> data
        queryKey: ["products", page, search], // Penamaan "products bebas". products adalah variable diatas
        queryFn: () => getProducts(page, search) // page adalah variable diatas
    });

    // Ubah URL ke angka page lain
    const goToPage = (newPage: number) => {
        setSearchParams({ page: String(newPage) });
    };

    const goToSearch = (newSearch: string) => {
        setSearchParams({ search: String(newSearch) });
    };

    const totalPage = data?.pagination?.total_pages ?? 1; // baca balasan/response data dari API. Cek pagination. Cek total_pages

    // Looping for page number button
    const pageNumbers = [];
    for (let i = 1; i <= totalPage; i++) {
        pageNumbers.push(i);
    }

    // console.log(data);

    return (
        <>
            <h1>Product Page</h1>

            <form action="">
                <input type="text" name="search" placeholder="Cari produk..."
                value={ keyword }
                onChange={(e) => setKeyword(e.target.value)}
                    className="inset-shadow-sm inset-shadow-indigo-500/50" />
                <button type="submit" onClick={ () => goToSearch }>Search</button>
            </form>

            <div className="grid grid-cols-6">
                {data?.data?.map((product: productType) => ( // map itu buat looping juga tapi ada return
                    <div key={product.id}>
                        <div>
                            <img className="w-30" src={product.image_url} alt={product.name} />
                            <p>{product.name}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="flex space-x-1">
                <button className="rounded-md border border-slate-300 py-2 px-3 text-center text-sm transition-all shadow-sm hover:shadow-lg text-slate-600 hover:text-white hover:bg-slate-800 hover:border-slate-800 focus:text-white focus:bg-slate-800 focus:border-slate-800 active:border-slate-800 active:text-white active:bg-slate-800 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none ml-2"
                    onClick={() => goToPage(page - 1)}
                    disabled={page === 1}
                >
                    Prev
                </button>

                {pageNumbers.map((n) => (
                    <button
                        key={n}
                        onClick={() => goToPage(n)}
                        className=
                        {n === page ? "min-w-9 rounded-md bg-slate-800 text-white py-2 px-3 text-sm ml-2" :
                            "min-w-9 rounded-md border border-slate-300 text-slate-600 py-2 px-3 text-sm ml-2  hover:text-white hover:bg-slate-800 hover:border-slate-800"}
                    >
                        {n}
                    </button>
                ))}

                <button className="min-w-9 rounded-md border border-slate-300 py-2 px-3 text-center text-sm transition-all shadow-sm hover:shadow-lg text-slate-600 hover:text-white hover:bg-slate-800 hover:border-slate-800 focus:text-white focus:bg-slate-800 focus:border-slate-800 active:border-slate-800 active:text-white active:bg-slate-800 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none ml-2"
                    onClick={() => goToPage(page + 1)}
                    disabled={page === totalPage}
                >
                    Next
                </button>
            </div>
        </>
    )
}