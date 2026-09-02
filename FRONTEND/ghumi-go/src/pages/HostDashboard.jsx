import {
  Check,
  Eye,
  FileText,
  Image as ImageIcon,
  ShieldCheck,
  Users,
  X
} from "lucide-react";

import { useState } from "react";

import { useAuth } from "../context/AuthContext";
import { useBikes } from "../context/BikeContext";

import {
  BIKE_STATUS,
  ROLES
} from "../types";

function Preview({
  src,
  label
}) {
  if (!src) {
    return (
      <div className="grid h-28 place-items-center rounded-xl bg-slate-100 text-center text-[10px] font-bold text-slate-400">
        {label}
        <br />
        Mock document
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={label}
      className="h-28 w-full rounded-xl object-cover"
    />
  );
}

export default function AdminDashboard() {
  const {
    users,
    updateUser
  } = useAuth();

  const {
    bikes,
    approveBike,
    rejectBike
  } = useBikes();

  const [tab, setTab] =
    useState("users");

  const [viewer, setViewer] =
    useState(null);

  const pendingUsers =
    users.filter(
      (user) =>
        user.role ===
          ROLES.RENTER &&
        !user.isVerified
    );

  const pendingBikes =
    bikes.filter(
      (bike) =>
        !bike.isApproved &&
        bike.status ===
          BIKE_STATUS.PENDING
    );

  const approveUser = (id) =>
    updateUser(id, {
      isVerified: true
    });

  const rejectUser = (id) =>
    updateUser(id, {
      isVerified: false,
      verificationRejected: true
    });

  return (
    <>
      <main className="min-h-[calc(100vh-129px)] bg-slate-50">

        <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-10">

          <div className="flex flex-col gap-2">

            <div className="inline-flex w-fit items-center gap-2 rounded-full bg-slate-950 px-3 py-1.5 text-xs font-black text-white">
              <ShieldCheck size={14} />
              Secret admin panel
            </div>

            <h1 className="text-3xl font-black tracking-tight text-slate-950">
              Verification center
            </h1>

            <p className="text-sm text-slate-500">
              Review KYC documents, vehicle documents
              and service-fee receipts.
            </p>

          </div>

          <div className="mt-7 grid gap-3 sm:grid-cols-2">

            <button
              onClick={() =>
                setTab("users")
              }
              className={`rounded-2xl border p-4 text-left ${
                tab === "users"
                  ? "border-blue-500 bg-blue-50"
                  : "border-slate-200 bg-white"
              }`}
            >

              <Users
                size={19}
                className="text-blue-600"
              />

              <p className="mt-3 text-xl font-black">
                {pendingUsers.length}
              </p>

              <p className="text-xs font-bold text-slate-500">
                Pending renter verification
              </p>

            </button>

            <button
              onClick={() =>
                setTab("bikes")
              }
              className={`rounded-2xl border p-4 text-left ${
                tab === "bikes"
                  ? "border-blue-500 bg-blue-50"
                  : "border-slate-200 bg-white"
              }`}
            >

              <FileText
                size={19}
                className="text-blue-600"
              />

              <p className="mt-3 text-xl font-black">
                {pendingBikes.length}
              </p>

              <p className="text-xs font-bold text-slate-500">
                Pending vehicle listings
              </p>

            </button>

          </div>

          <section className="mt-6 rounded-3xl border border-slate-200 bg-white p-5 sm:p-6">

            {tab === "users" ? (

              <div>

                <div className="flex items-center justify-between">

                  <div>

                    <h2 className="text-lg font-black">
                      User verification
                    </h2>

                    <p className="mt-1 text-xs text-slate-400">
                      Review Aadhaar and Driving License uploads.
                    </p>

                  </div>

                  <span className="rounded-full bg-amber-50 px-3 py-1.5 text-xs font-black text-amber-700">
                    {pendingUsers.length} pending
                  </span>

                </div>

                <div className="mt-5 space-y-4">

                  {pendingUsers.length ? (

                    pendingUsers.map(
                      (user) => (

                        <div
                          key={user.id}
                          className="rounded-2xl border border-slate-100 p-4"
                        >

                          <div className="flex flex-col gap-4 lg:flex-row lg:items-center">

                            <div className="flex-1">

                              <p className="font-black text-slate-900">
                                {user.fullName}
                              </p>

                              <p className="mt-1 text-xs text-slate-400">
                                {user.phone}
                              </p>

                            </div>

                            <div className="grid grid-cols-2 gap-2 sm:w-72">

                              <button
                                onClick={() =>
                                  setViewer({
                                    title: `${user.fullName} • Aadhaar`,
                                    src: user.aadhaarUrl
                                  })
                                }
                                className="rounded-xl border border-slate-200 bg-slate-50 p-2"
                              >
                                <Preview
                                  src={
                                    user.aadhaarUrl
                                  }
                                  label="Aadhaar"
                                />
                              </button>

                              <button
                                onClick={() =>
                                  setViewer({
                                    title: `${user.fullName} • Driving License`,
                                    src:
                                      user.drivingLicenseUrl
                                  })
                                }
                                className="rounded-xl border border-slate-200 bg-slate-50 p-2"
                              >
                                <Preview
                                  src={
                                    user.drivingLicenseUrl
                                  }
                                  label="Driving License"
                                />
                              </button>

                            </div>

                            <div className="flex gap-2">

                              <button
                                onClick={() =>
                                  approveUser(
                                    user.id
                                  )
                                }
                                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-3 text-xs font-black text-white"
                              >
                                <Check size={15} />
                                Approve
                              </button>

                              <button
                                onClick={() =>
                                  rejectUser(
                                    user.id
                                  )
                                }
                                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 px-4 py-3 text-xs font-black text-slate-600"
                              >
                                <X size={15} />
                                Reject
                              </button>

                            </div>

                          </div>

                        </div>
                      )
                    )

                  ) : (

                    <Empty title="No pending renter KYC" />

                  )}

                </div>

              </div>

            ) : (

              <div>

                <div className="flex items-center justify-between">

                  <div>

                    <h2 className="text-lg font-black">
                      Vehicle & listing approvals
                    </h2>

                    <p className="mt-1 text-xs text-slate-400">
                      Review RC, NOC, vehicle photos and UPI receipts.
                    </p>

                  </div>

                  <span className="rounded-full bg-amber-50 px-3 py-1.5 text-xs font-black text-amber-700">
                    {pendingBikes.length} pending
                  </span>

                </div>

                <div className="mt-5 space-y-4">

                  {pendingBikes.length ? (

                    pendingBikes.map(
                      (bike) => (

                        <div
                          key={bike.id}
                          className="rounded-2xl border border-slate-100 p-4"
                        >

                          <div className="flex flex-col gap-4">

                            <div className="flex items-center justify-between">

                              <div>

                                <p className="font-black text-slate-900">
                                  {bike.makeModel}
                                </p>

                                <p className="mt-1 text-xs text-slate-400">
                                  {bike.licensePlate} •{" "}
                                  {bike.pickupLocation}
                                </p>

                              </div>

                              <span className="rounded-full bg-amber-50 px-3 py-1 text-[10px] font-black text-amber-700">
                                Pending approval
                              </span>

                            </div>

                            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">

                              <button
                                onClick={() =>
                                  setViewer({
                                    title: `${bike.makeModel} • RC`,
                                    src: bike.rcUrl
                                  })
                                }
                              >
                                <Preview
                                  src={bike.rcUrl}
                                  label="RC"
                                />
                              </button>

                              <button
                                onClick={() =>
                                  setViewer({
                                    title: `${bike.makeModel} • NOC`,
                                    src: bike.nocUrl
                                  })
                                }
                              >
                                <Preview
                                  src={bike.nocUrl}
                                  label="NOC"
                                />
                              </button>

                              <button
                                onClick={() =>
                                  setViewer({
                                    title: `${bike.makeModel} • Bike photo`,
                                    src:
                                      bike.imageUrls?.[0]
                                  })
                                }
                              >
                                <Preview
                                  src={
                                    bike.imageUrls?.[0]
                                  }
                                  label="Bike photo"
                                />
                              </button>

                              <button
                                onClick={() =>
                                  setViewer({
                                    title: `${bike.makeModel} • UPI receipt`,
                                    src:
                                      bike.paymentReceiptUrl
                                  })
                                }
                              >
                                <Preview
                                  src={
                                    bike.paymentReceiptUrl
                                  }
                                  label="UPI receipt"
                                />
                              </button>

                            </div>

                            <div className="flex justify-end gap-2">

                              <button
                                onClick={() =>
                                  approveBike(
                                    bike.id
                                  )
                                }
                                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-3 text-xs font-black text-white"
                              >
                                <Check size={15} />
                                Approve Listing
                              </button>

                              <button
                                onClick={() =>
                                  rejectBike(
                                    bike.id
                                  )
                                }
                                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 px-4 py-3 text-xs font-black text-slate-600"
                              >
                                <X size={15} />
                                Reject
                              </button>

                            </div>

                          </div>

                        </div>
                      )
                    )

                  ) : (

                    <Empty title="No pending vehicle listings" />

                  )}

                </div>

              </div>

            )}

          </section>

        </div>

      </main>

      {viewer && (

        <div
          className="fixed inset-0 z-[100] grid place-items-center bg-slate-950/70 p-4"
          onClick={() =>
            setViewer(null)
          }
        >

          <div
            className="w-full max-w-3xl rounded-3xl bg-white p-4 shadow-2xl"
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            <div className="mb-3 flex items-center justify-between">

              <p className="font-black text-slate-950">
                {viewer.title}
              </p>

              <button
                onClick={() =>
                  setViewer(null)
                }
                className="rounded-xl p-2 hover:bg-slate-100"
              >
                <X size={19} />
              </button>

            </div>

            {viewer.src ? (

              <img
                src={viewer.src}
                alt={viewer.title}
                className="max-h-[75vh] w-full rounded-2xl object-contain"
              />

            ) : (

              <div className="grid h-64 place-items-center rounded-2xl bg-slate-100 text-sm font-bold text-slate-400">
                <ImageIcon size={30} />
              </div>

            )}

          </div>

        </div>
      )}

    </>
  );
}

function Empty({ title }) {
  return (
    <div className="rounded-2xl bg-slate-50 p-10 text-center">

      <Eye className="mx-auto text-slate-300" />

      <p className="mt-3 font-black text-slate-800">
        {title}
      </p>

      <p className="mt-1 text-xs text-slate-400">
        Everything is caught up.
      </p>

    </div>
  );
}