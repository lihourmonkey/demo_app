import axios from "axios"
import { useState } from "react"
import { useEffect } from "react"
import Create from "./Create"
import Update from "./Update"
import Remove from "../Remove"
const Home = () => {

    const [selectedProduct, setSelectedProduct] = useState(null)
    const [product, setProduct] = useState([])

    const fetchData = async () => {
        try {
            const res = await axios.get('http://localhost:8000/api/product')
            setProduct(res.data.result)
        } catch (error) {
            console.log("Error : ", error.message)
        }
    }
    useEffect(() => {
        fetchData()
    }, [])

    const openModal = () => {
        document.getElementById("my_modal_5")?.showModal()
    }

    return (
        <>
            <h1 className="text-4xl text-center mt-8 font-bold">CRUD Operation testing Full-Stack Development</h1>

            <div className="max-w-[95%] md:max-w-[90%] lg:max-w-[80%] mx-auto my-6 md:my-12 min-h-screen font-nunito">
                <div className="flex justify-end my-4">
                    {/* <button className="btn btn-success text-white">
                        <Link to={"/create"}>Add New Product +</Link>                        
                    </button> */}
                    <button className="btn btn-success btn-sm lg:btn-md text-white" onClick={openModal}>Add New Product + </button>
                </div>

                <Create onCreated={fetchData} />
                <Update
                    selectedProduct={selectedProduct}
                    onUpdated={fetchData}
                />

                <Remove
                    selectedProduct={selectedProduct}
                    onDeleted={fetchData}
                />

                {/* MOBILE VIEW */}
                <div className="grid gap-4 md:hidden">
                    {product.map((item) => (
                        <div
                            key={item._id}
                            className="bg-white rounded-xl shadow-md p-4 border border-gray-200"
                        >
                            <div className="flex justify-between items-start">
                                <h2 className="font-bold text-lg">{item.title}</h2>
                                <span className="badge badge-primary">${item.price}</span>
                            </div>

                            <p className="text-sm text-gray-600 mt-2 line-clamp-2">
                                {item.description}
                            </p>

                            <div className="flex gap-3 mt-4">
                                <button
                                    onClick={() => {
                                        setSelectedProduct(item)
                                        document.getElementById("my_modal_update")?.showModal()
                                    }}
                                    className="btn btn-sm btn-success flex-1 text-white"
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={() => {
                                        setSelectedProduct(item)
                                        document.getElementById("my_modal_remove")?.showModal()
                                    }}
                                    className="btn btn-sm btn-error flex-1 text-white"
                                >
                                    Remove
                                </button>
                            </div>
                        </div>
                    ))}
                </div>


                <div className="hidden md:block overflow-x-auto">
                    <table className="table table-zebra w-full border-2 border-primary rounded-lg overflow-hidden">
                        {/* head */}
                        <thead>
                            <tr className="bg-primary text-white">
                                <th>No</th>
                                <th>Product</th>
                                <th>($) Price</th>
                                <th>Description</th>
                                <th className="w-20 lg:w-36">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                product.map((item, index) => (
                                    <tr className="odd:bg-gray-200 even:bg-gray-100" key={item._id}>
                                        <td className="font-bold">{index + 1}</td>
                                        <td>{item.title}</td>
                                        <td>{item.price}</td>
                                        <td className="max-w-xs truncate">{item.description}</td>
                                        <td className="flex flex-col sm:flex-row gap-2">
                                            <button
                                                onClick={() => {
                                                    setSelectedProduct(item)
                                                    document.getElementById("my_modal_update")?.showModal()
                                                }}
                                                className="btn btn-xs sm:btn-sm btn-success text-white flex items-center">
                                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-5">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
                                                </svg>
                                                Edit
                                            </button>

                                            <button
                                                onClick={() => {
                                                    setSelectedProduct(item)
                                                    document.getElementById("my_modal_remove")?.showModal()
                                                }}
                                                className="btn btn-xs sm:btn-sm btn-error text-white flex items-center">
                                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-5">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                                                </svg>
                                                Remove
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            }
                        </tbody>
                    </table>
                </div>

            </div>
        </>
    )
}

export default Home