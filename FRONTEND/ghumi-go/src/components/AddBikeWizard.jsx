import {
  Check,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  FileCheck2,
  ImagePlus,
  Upload,
  X
} from "lucide-react";

import {
  useEffect,
  useMemo,
  useState
} from "react";

import { useAuth } from "../context/AuthContext";
import { useBikes } from "../context/BikeContext";
import { BIKE_STATUS } from "../types";

const steps = [
  ["Documents", FileCheck2],
  ["Owner ID", CreditCard],
  ["Bike Photos", ImagePlus],
  ["Service Fee", CreditCard]
];

function UploadField({
  title,
  description,
  file,
  onChange,
  multiple = false,
  max = 1
}) {
  return (
    <label className="block cursor-pointer rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 p-5 hover:border-blue-400">

      <input
        type="file"
        accept="image/*"
        multiple={multiple}
        className="hidden"
        onChange={(e) => {
          const files = Array.from(
            e.target.files || []
          ).slice(0, max);

          onChange(
            multiple
              ? files
              : files[0] || null
          );
        }}
      />

      <div className="flex items-center gap-4">

        <span className="grid h-12 w-12 place-items-center rounded-xl bg-white text-blue-600 shadow-sm">
          <Upload size={20} />
        </span>

        <div className="min-w-0 flex-1">

          <p className="font-black text-slate-800">
            {title}
          </p>

          <p className="mt-1 text-xs text-slate-400">
            {description}
          </p>

          {file && (
            <p className="mt-2 text-xs font-bold text-emerald-600">
              {Array.isArray(file)
                ? `${file.length} file(s) selected`
                : file.name}
            </p>
          )}

        </div>

      </div>
    </label>
  );
}

export default function AddBikeWizard({
  open,
  onClose
}) {
  const { currentUser } = useAuth();
  const { addBike } = useBikes();

  const [step, setStep] = useState(0);

  const [rc, setRc] = useState(null);
  const [noc, setNoc] = useState(null);
  const [aadhaar, setAadhaar] = useState(null);
  const [photos, setPhotos] = useState([]);
  const [receipt, setReceipt] = useState(null);

  const [form, setForm] = useState({
    makeModel: "",
    licensePlate: "",
    pickupLocation: "",
    hourlyRate: "",
    dailyRate: "",
    fuel: "Petrol",
    transmission: "Manual",
    helmet: true
  });

  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!open) {
      setStep(0);
      setDone(false);

      setRc(null);
      setNoc(null);
      setAadhaar(null);
      setPhotos([]);
      setReceipt(null);
    }
  }, [open]);

  const valid = useMemo(() => {
    if (step === 0) {
      return Boolean(
        rc &&
        noc &&
        form.makeModel &&
        form.licensePlate &&
        form.pickupLocation &&
        form.hourlyRate &&
        form.dailyRate
      );
    }

    if (step === 1) {
      return Boolean(aadhaar);
    }

    if (step === 2) {
      return (
        photos.length >= 1 &&
        photos.length <= 4
      );
    }

    return Boolean(receipt);
  }, [
    step,
    rc,
    noc,
    aadhaar,
    photos,
    receipt,
    form
  ]);

  if (!open) {
    return null;
  }

  const submit = () => {
    const imageUrls = photos.map(
      (file) => URL.createObjectURL(file)
    );

    addBike({
      id: `b-${Date.now()}`,
      ownerId: currentUser.id,

      makeModel: form.makeModel,

      licensePlate:
        form.licensePlate.toUpperCase(),

      pickupLocation:
        form.pickupLocation,

      hourlyRate:
        Number(form.hourlyRate),

      dailyRate:
        Number(form.dailyRate),

      fuel: form.fuel,

      transmission:
        form.transmission,

      helmet: form.helmet,

      imageUrls,

      rcUrl: URL.createObjectURL(rc),

      nocUrl: URL.createObjectURL(noc),

      aadhaarUrl:
        URL.createObjectURL(aadhaar),

      paymentReceiptUrl:
        URL.createObjectURL(receipt),

      platformFeePaid: true,

      isApproved: false,

      status: BIKE_STATUS.PENDING
    });

    setDone(true);
  };

  const next = () => {
    if (step < 3) {
      setStep((s) => s + 1);
    } else {
      submit();
    }
  };

  return (
    <div className="fixed inset-0 z-[70] overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm">

      <div className="mx-auto my-4 max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl">

        <div className="flex items-center justify-between border-b border-slate-100 p-5">

          <div>

            <p className="text-xs font-black uppercase tracking-widest text-blue-600">
              Host onboarding
            </p>

            <h2 className="mt-1 text-xl font-black text-slate-950">
              List your bike
            </h2>

          </div>

          <button
            onClick={onClose}
            className="rounded-xl p-2 text-slate-400 hover:bg-slate-100"
          >
            <X size={20} />
          </button>

        </div>

        <div className="flex gap-2 overflow-x-auto border-b border-slate-100 px-5 py-4">

          {steps.map(
            ([label, Icon], index) => (
              <div
                key={label}
                className={`flex min-w-fit items-center gap-2 rounded-full px-3 py-2 text-xs font-black ${
                  index === step
                    ? "bg-blue-600 text-white"
                    : index < step
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-slate-100 text-slate-400"
                }`}
              >
                {index < step ? (
                  <Check size={14} />
                ) : (
                  <Icon size={14} />
                )}

                {label}
              </div>
            )
          )}

        </div>

        {done ? (

          <div className="p-10 text-center">

            <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full bg-emerald-50 text-emerald-600">
              <Check size={32} />
            </div>

            <h3 className="text-2xl font-black text-slate-950">
              Listing submitted!
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
              Your bike is pending admin approval.
              Once approved, students will be able to see
              and request it.
            </p>

            <button
              onClick={onClose}
              className="mt-6 rounded-xl bg-slate-950 px-5 py-3 text-sm font-black text-white"
            >
              Back to dashboard
            </button>

          </div>

        ) : (

          <>
            <div className="space-y-5 p-5 sm:p-7">

              {step === 0 && (
                <>
                  <div>
                    <h3 className="text-lg font-black text-slate-950">
                      Vehicle documents & details
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      Upload your RC and NOC, then add the
                      basic listing details.
                    </p>
                  </div>

                  <UploadField
                    title="Registration Certificate (RC)"
                    description="Clear image of the RC"
                    file={rc}
                    onChange={setRc}
                  />

                  <UploadField
                    title="No Objection Certificate (NOC)"
                    description="Clear image of the NOC"
                    file={noc}
                    onChange={setNoc}
                  />

                  <div className="grid gap-4 sm:grid-cols-2">

                    <input
                      value={form.makeModel}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          makeModel: e.target.value
                        })
                      }
                      placeholder="Make & model"
                      className="rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                    />

                    <input
                      value={form.licensePlate}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          licensePlate: e.target.value
                        })
                      }
                      placeholder="License plate"
                      className="rounded-xl border border-slate-200 px-4 py-3 text-sm uppercase outline-none focus:border-blue-500"
                    />

                    <input
                      value={form.pickupLocation}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          pickupLocation: e.target.value
                        })
                      }
                      placeholder="Pickup location"
                      className="rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                    />

                    <select
                      value={form.fuel}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          fuel: e.target.value
                        })
                      }
                      className="rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                    >
                      <option>Petrol</option>
                      <option>Electric</option>
                    </select>

                    <input
                      type="number"
                      value={form.hourlyRate}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          hourlyRate: e.target.value
                        })
                      }
                      placeholder="Hourly rate ₹"
                      className="rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                    />

                    <input
                      type="number"
                      value={form.dailyRate}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          dailyRate: e.target.value
                        })
                      }
                      placeholder="Daily rate ₹"
                      className="rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                    />

                  </div>
                </>
              )}

              {step === 1 && (
                <>
                  <div>
                    <h3 className="text-lg font-black text-slate-950">
                      Verify vehicle owner
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      Upload the owner's Aadhaar card for verification.
                    </p>
                  </div>

                  <UploadField
                    title="Owner Aadhaar Card"
                    description="Clear photo; accepted for admin verification"
                    file={aadhaar}
                    onChange={setAadhaar}
                  />
                </>
              )}

              {step === 2 && (
                <>
                  <div>
                    <h3 className="text-lg font-black text-slate-950">
                      Add bike photos
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      Upload 1–4 clear photos.
                      Front, side and rear angles work best.
                    </p>
                  </div>

                  <UploadField
                    title="Vehicle photos"
                    description="Select up to 4 high-quality images"
                    file={photos}
                    onChange={setPhotos}
                    multiple
                    max={4}
                  />

                  {photos.length > 0 && (
                    <div className="grid grid-cols-2 gap-3">
                      {photos.map(
                        (file, index) => (
                          <img
                            key={index}
                            src={URL.createObjectURL(file)}
                            alt={`Bike preview ${index + 1}`}
                            className="h-36 w-full rounded-xl object-cover"
                          />
                        )
                      )}
                    </div>
                  )}
                </>
              )}

              {step === 3 && (
                <>
                  <div>
                    <h3 className="text-lg font-black text-slate-950">
                      Pay platform service fee
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      Pay the one-time listing fee and upload
                      the transaction screenshot.
                    </p>
                  </div>

                  <div className="grid items-center gap-6 rounded-2xl bg-slate-50 p-5 sm:grid-cols-2">

                    <img
                      src="/upi-qr.svg"
                      alt="UPI QR code"
                      className="mx-auto w-52 rounded-2xl border border-slate-200 bg-white p-2"
                    />

                    <div>

                      <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
                        Platform fee
                      </p>

                      <p className="mt-1 text-4xl font-black text-slate-950">
                        ₹50
                      </p>

                      <p className="mt-2 text-xs leading-5 text-slate-500">
                        Scan the QR with any UPI app.
                        Then upload your payment screenshot below.
                      </p>

                    </div>

                  </div>

                  <UploadField
                    title="UPI payment receipt"
                    description="Upload screenshot after successful payment"
                    file={receipt}
                    onChange={setReceipt}
                  />

                </>
              )}

            </div>

            <div className="flex items-center justify-between border-t border-slate-100 p-5">

              <button
                onClick={() =>
                  step > 0 &&
                  setStep((s) => s - 1)
                }
                disabled={step === 0}
                className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-black text-slate-500 disabled:invisible"
              >
                <ChevronLeft size={17} />
                Back
              </button>

              <button
                onClick={next}
                disabled={!valid}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-black text-white shadow-lg shadow-blue-600/20 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400 disabled:shadow-none"
              >
                {step === 3
                  ? "Submit listing"
                  : "Continue"}

                <ChevronRight size={17} />
              </button>

            </div>
          </>
        )}

      </div>
    </div>
  );
}