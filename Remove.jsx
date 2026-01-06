import axios from "axios"

const Remove = ({ selectedProduct, onDeleted }) => {

    const handleDelete = async () => {
        try {
            await axios.delete(
                `http://localhost:8000/api/product/${selectedProduct._id}`
            )

            // refresh Home list
            onDeleted && onDeleted()

            // close modal
            document.getElementById("my_modal_remove")?.close()

        } catch (error) {
            console.log("Delete error:", error.message)
        }
    }

    return (
        <dialog id="my_modal_remove" className="modal modal-center sm:modal-middle">
            <div className="modal-box">
                <h3 className="font-bold text-lg text-error">Delete Product</h3>

                <p className="py-4">
                    Are you sure you want to delete
                    <span className="font-bold text-error">
                        {" "}{selectedProduct?.title}
                    </span>
                    ?
                </p>

                <div className="modal-action">
                    <button
                        className="btn btn-error btn-sm text-white"
                        onClick={handleDelete}
                    >
                        Yes, Delete
                    </button>

                    <button
                        className="btn btn-sm"
                        onClick={() => document.getElementById("my_modal_remove")?.close()}
                    >
                        Cancel
                    </button>
                </div>
            </div>
        </dialog>
    )
}

export default Remove
