"use client";

export default function ConfirmModal({ open, title, text, confirm = "Remove", onConfirm, onClose, loading }: any) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-[2px] flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-7 text-center" onClick={(e) => e.stopPropagation()}>
        <div className="w-[56px] h-[56px] rounded-full bg-red-50 text-red-500 flex items-center justify-center mx-auto mb-4">
          <i className="fa-solid fa-trash-can text-xl"></i>
        </div>
        <h3 className="text-lg font-bold text-gray-800">{title}</h3>
        <p className="text-sm text-gray-500 mt-2 mb-6">{text}</p>
        <div className="flex justify-center gap-3">
          <button onClick={onClose} className="px-5 py-2 rounded-lg border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 cursor-pointer">
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={loading}
            className="px-5 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-semibold cursor-pointer disabled:opacity-60"
          >
            {loading ? <i className="fa-solid fa-spinner fa-spin"></i> : confirm}
          </button>
        </div>
      </div>
    </div>
  );
}
