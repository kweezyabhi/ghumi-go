import { FileCheck } from "lucide-react";

function FileInput({ label }) {
  return (
    <label className="block cursor-pointer rounded-2xl border-2 border-dashed border-gray-200 p-5 text-center transition hover:border-indigo-400">

      <FileCheck
        className="mx-auto text-gray-400"
        size={26}
      />

      <p className="mt-2 text-sm font-semibold text-gray-700">
        {label}
      </p>

      <p className="mt-1 text-xs text-gray-400">
        Click to upload
      </p>

      <input
        type="file"
        className="hidden"
        accept="image/*,.pdf"
      />

    </label>
  );
}

export default FileInput;
