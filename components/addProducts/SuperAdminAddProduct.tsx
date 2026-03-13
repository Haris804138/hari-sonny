type Props = {
  setOpenModal: (v: boolean) => void;
};

export default function SuperAdminAddProduct({ setOpenModal }: Props) {
  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center">

      <div className="bg-white w-[900px] rounded-xl p-6">

        <h2 className="text-lg font-semibold mb-4">Add Product</h2>

        <div className="flex justify-end gap-3">
          <button className="border px-4 py-2 rounded">Preview</button>

          <button className="bg-blue-600 text-white px-4 py-2 rounded">
            Add Attribute
          </button>
        </div>
       

        <div className="flex justify-end mt-6 gap-3">
          <button
            onClick={() => setOpenModal(false)}
            className="border px-4 py-2 rounded"
          >
            Cancel
          </button>

          <button className="bg-blue-600 text-white px-4 py-2 rounded">
            Add Now
          </button>
        </div>

      </div>

    </div>
  );
}