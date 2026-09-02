import { useState } from "react";
import { X } from "lucide-react";
import FileInput from "../components/FileInput";

function AddBikeModal({ onClose }) {
  const [step, setStep] = useState(1);

  const [bikeName, setBikeName] = useState("");
  const [plate, setPlate] = useState("");
  const [hourly, setHourly] = useState("");
  const [daily, setDaily] = useState("");

  const nextStep = () => {
    if (step === 1 && (!bikeName || !plate)) {
      alert("Please enter bike model and registration number.");
      return;
    }

    if (step < 4) {
      setStep(step + 1);
    } else {
      alert("Bike submitted for admin approval.");
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">

      <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl bg-white p-6">

        <div className="flex items-center justify-between">

          <div>
            <p className="text-xs font-bold uppercase text-indigo-600">
              Step {step} of 4
            </p>

            <h2 className="text-2xl font-black">
              Add Your Bike
            </h2>
          </div>

          <button
            onClick={onClose}
            className="rounded-full bg-gray-100 p-2"
          >
            <X size={18} />
          </button>

        </div>

        {/* PROGRESS */}
        <div className="mt-6 flex gap-2">

          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className={`h-1.5 flex-1 rounded-full ${
                item <= step
                  ? "bg-indigo-600"
                  : "bg-gray-200"
              }`}
            />
          ))}

        </div>

        {/* STEP 1 */}
        {step === 1 && (
          <div className="mt-7 space-y-5">

            <h3 className="font-bold">
              Vehicle Details & Documents
            </h3>

            <input
              value={bikeName}
              onChange={(e) =>
                setBikeName(e.target.value)
              }
              placeholder="Bike Model e.g. Honda Activa 6G"
              className="w-full rounded-xl border border-gray-200 p-3.5 outline-none focus:border-indigo-500"
            />

            <input
              value={plate}
              onChange={(e) =>
                setPlate(e.target.value)
              }
              placeholder="Registration Number"
              className="w-full rounded-xl border border-gray-200 p-3.5 outline-none focus:border-indigo-500"
            />

            <FileInput label="Upload RC" />

            <FileInput label="Upload NOC" />

          </div>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <div className="mt-7 space-y-5">

            <h3 className="font-bold">
              Owner Identity Verification
            </h3>

            <p className="text-sm text-gray-500">
              Upload your Aadhaar card for verification.
            </p>

            <FileInput label="Upload Aadhaar Card" />

          </div>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <div className="mt-7 space-y-5">

            <h3 className="font-bold">
              Vehicle Photos
            </h3>

            <p className="text-sm text-gray-500">
              Upload up to 4 clear photos of your bike.
            </p>

            <FileInput label="Vehicle Photo 1" />

            <FileInput label="Vehicle Photo 2" />

            <FileInput label="Vehicle Photo 3" />

            <FileInput label="Vehicle Photo 4" />

          </div>
        )}

        {/* STEP 4 */}
        {step === 4 && (
          <div className="mt-7 space-y-5">

            <h3 className="font-bold">
              Platform Service Fee
            </h3>

            <div className="rounded-3xl bg-indigo-50 p-6 text-center">

              <p className="text-sm text-gray-500">
                One-time listing fee
              </p>

              <p className="mt-2 text-4xl font-black text-indigo-700">
                ₹50
              </p>

              <div className="mx-auto mt-5 flex h-44 w-44 items-center justify-center rounded-2xl bg-white shadow-sm">

                <div className="text-center">

                  <div className="mx-auto grid h-24 w-24 grid-cols-6 gap-1 rounded-lg bg-gray-900 p-2">
                    {Array.from({ length: 36 }).map(
                      (_, index) => (
                        <span
                          key={index}
                          className={
                            index % 3 === 0 ||
                            index % 5 === 0
                              ? "bg-white"
                              : "bg-gray-900"
                          }
                        />
                      )
                    )}
                  </div>

                  <p className="mt-2 text-xs font-bold">
                    UPI QR
                  </p>

                </div>

              </div>

            </div>

            <FileInput label="Upload Payment Screenshot" />

          </div>
        )}

        {/* BUTTONS */}
        <div className="mt-7 flex gap-3">

          {step > 1 && (
            <button
              onClick={() => setStep(step - 1)}
              className="flex-1 rounded-xl border border-gray-200 py-3 font-semibold"
            >
              Back
            </button>
          )}

          <button
            onClick={nextStep}
            className="flex-1 rounded-xl bg-indigo-600 py-3 font-bold text-white"
          >
            {step === 4
              ? "Submit for Approval"
              : "Continue"}
          </button>

        </div>

      </div>
    </div>
  );
}

export default AddBikeModal;
