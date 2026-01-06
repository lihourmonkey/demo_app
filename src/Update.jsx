import { useState, useEffect } from "react"
import axios from "axios"

const Update = ({ selectedProduct, onUpdated }) => {

    const [formData, setFormData] = useState({
        title: "",
        price: "",
        description: ""
    })

    // 🔹 Fill form when product changes
    useEffect(() => {
        if (selectedProduct) {
            setFormData({
                title: selectedProduct.title,
                price: selectedProduct.price,
                description: selectedProduct.description
            })
        }
    }, [selectedProduct])

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData({ ...formData, [name]: value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            await axios.patch(
                `http://localhost:8000/api/product/${selectedProduct._id}`,
                formData
            )

            // refresh Home
            onUpdated && onUpdated()

            // close modal
            document.getElementById("my_modal_update")?.close()

        } catch (error) {
            console.log("Update error:", error.message)
        }
    }

    return (
        <dialog id="my_modal_update" className="modal modal-center sm:modal-middle">
            <div className="modal-box">
                <h3 className="font-bold text-lg mb-4">Update Product</h3>

                <form onSubmit={handleSubmit} className="space-y-4">

                    <div>
                        <label className="label font-bold">Product Name</label>
                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            className="input w-full outline-0 focus:border-0 focus:ring-2 ring-success transition"
                            required
                        />
                    </div>

                    <div>
                        <label className="label font-bold">Price ($)</label>
                        <input
                            type="number"
                            min={0}
                            name="price"
                            value={formData.price}
                            onChange={handleChange}
                            className="input w-full outline-0 focus:border-0 focus:ring-2 ring-success transition"
                            required
                        />
                    </div>

                    <div>
                        <label className="label font-bold">Description</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            className="textarea w-full outline-0 focus:border-0 focus:ring-2 ring-success transition"
                            required
                        />
                    </div>

                    <div className="modal-action">
                        <button type="submit" className="btn btn-sm btn-success text-white">
                            Update
                        </button>

                        <button
                            type="button"
                            className="btn btn-error btn-sm text-white"
                            onClick={() => document.getElementById("my_modal_update")?.close()}
                        >
                            Cancel
                        </button>
                    </div>

                </form>
            </div>
        </dialog>
    )
}

export default Update
