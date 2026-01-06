
import { useState } from "react"
import axios from "axios"

const Create = ({ onCreated }) => {

  const [formData, setFormData] = useState({
    title: "",
    price: "",
    description: ""
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      await axios.post("http://localhost:8000/api/product", formData)

      // reset form
      setFormData({ title: "", price: "", description: "" })

      // close modal
      document.getElementById("my_modal_5")?.close()

      // refresh product list (optional)
      onCreated && onCreated()

    } catch (error) {
      console.log("Create error:", error.message)
    }
  }

  return (
    <>
      {/* Open the modal using document.getElementById('ID').showModal() method */}
      <dialog id="my_modal_5" className="modal modal-center sm:modal-middle">
        <div className="modal-box">
          <h3 className="font-bold text-lg mb-4">Create New Product</h3>

          <form onSubmit={handleSubmit} className="space-y-4">

            <div>
              <label className="label font-bold">Product Name</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="input w-full outline-0 focus:border-0 focus:ring-2 ring-success transition"
                placeholder="Product name"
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
                className="input outline-0 focus:border-0 focus:ring-2 ring-success transition w-full"
                placeholder="Price"
                required
              />
            </div>

            <div>
              <label className="label font-bold">Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="textarea outline-0 focus:border-0 focus:ring-2 ring-success transition w-full"
                placeholder="Product description"
                required
              />
            </div>

            <div className="modal-action">
              <button type="submit" className="btn btn-sm btn-success text-white">
                Add Product
              </button>

              <button
                type="button"
                className="btn btn-error btn-sm text-white"
                onClick={() => document.getElementById("my_modal_5")?.close()}
              >
                Close
              </button>
            </div>

          </form>
        </div>
      </dialog>
    </>
  )
}

export default Create