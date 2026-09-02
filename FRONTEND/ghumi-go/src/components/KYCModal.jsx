import {
  CheckCircle2,
  FileImage,
  IdCard,
  ShieldCheck,
  X
} from "lucide-react";

import {
  useEffect,
  useState
} from "react";

import { useAuth } from "../context/AuthContext";

function FileBox({
  label,
  hint,
  file,
  onChange,
  icon
}) {
  return (
    <label className="group block cursor-pointer rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 p-4 transition hover:border-blue-400 hover:bg-blue-50/40">

      <input
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) =>
          onChange(e.target.files?.[0] || null)
        }
      />

      <div className="flex items-center gap-3">

        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white text-blue-600 shadow-sm">
          {icon}
        </span>

        <span className="min-w-0 flex-1">

          <span className="block text-sm font-black text-slate-800">
            {label}
          </span>

          <span className="block truncate text-xs text-slate-400">
            {file ? file.name : hint}
          </span>

        </span>

        {file && (
          <CheckCircle2
            className="text-emerald-500"
            size={20}
          />
        )}

      </div>
    </label>
  );
}

export default function KYCModal({
  open,
  onClose
}) {
  const {
    currentUser,
    updateUser
  } = useAuth();

  const [aadhaar, setAadhaar] = useState(null);
  const [license, setLicense] = useState(null);
  const [accepted, setAccepted] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) {
      setAadhaar(null);
      setLicense(null);
      setAccepted(false);
      setSubmitted(false);
    }
  }, [open]);

  if (!open) {
    return null;
  }

  const canSubmit =
    Boolean(aadhaar) &&
    Boolean(license) &&
    accepted;

  const submit = () => {
    if (!canSubmit) return;

    updateUser(currentUser.id, {
      aadhaarUrl: URL.createObjectURL(aadhaar),
      drivingLicenseUrl: URL.createObjectURL(license),
      isVerified: false
    });

    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-[80] overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm">

      <div className="mx-auto my-6 max-w-xl overflow-hidden rounded-3xl bg-white shadow-2xl">

        <div className="flex items-start justify-between border-b border-slate-100 p-5">

          <div>

            <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
              <ShieldCheck size={14} />
              One-time verification
            </div>

            <h2 className="text-xl font-black text-slate-950">
              Complete your KYC
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Required before you can request a bike.
            </p>

          </div>

          <button
            onClick={onClose}
            className="rounded-xl p-2 text-slate-400 hover:bg-slate-100"
          >
            <X size={20} />
          </button>

        </div>

        {submitted ? (

          <div className="p-8 text-center">

            <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full bg-emerald-50 text-emerald-600">
              <CheckCircle2 size={32} />
            </div>

            <h3 className="text-xl font-black text-slate-950">
              Documents submitted
            </h3>

            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
              Your documents are now pending admin verification.
              You can continue browsing bikes.
            </p>

            <button
              onClick={onClose}
              className="mt-6 rounded-xl bg-slate-950 px-5 py-3 text-sm font-black text-white"
            >
              Continue
            </button>

          </div>

        ) : (

          <div className="space-y-4 p-5">

            <FileBox
              label="Aadhaar Card"
              hint="Upload a clear photo"
              file={aadhaar}
              onChange={setAadhaar}
              icon={<IdCard size={20} />}
            />

            <FileBox
              label="Driving License"
              hint="Upload front side photo"
              file={license}
              onChange={setLicense}
              icon={<FileImage size={20} />}
            />

            <label className="flex cursor-pointer gap-3 rounded-2xl border border-slate-200 p-4">

              <input
                type="checkbox"
                checked={accepted}
                onChange={(e) =>
                  setAccepted(e.target.checked)
                }
                className="mt-1 h-4 w-4 accent-blue-600"
              />

              <span className="text-xs leading-5 text-slate-600">
                I accept the{" "}
                <b className="text-slate-900">
                  Terms & Conditions
                </b>
                , including responsibility for vehicle damage,
                fuel replacement, traffic fines, and late-return fees.
              </span>

            </label>

            <div className="rounded-2xl bg-amber-50 p-4 text-xs leading-5 text-amber-800">
              Your documents are shown only to authorized platform
              administrators for verification.
            </div>

            <button
              disabled={!canSubmit}
              onClick={submit}
              className="w-full rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-black text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400 disabled:shadow-none"
            >
              Submit for verification
            </button>

          </div>
        )}

      </div>
    </div>
  );
}