import React, { useEffect, useState } from "react";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import axios from "axios";

import Alert from "@mui/material/Alert";
import AlertTitle from "@mui/material/AlertTitle";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";

import Layout from "../components/Layout";
import Footer from "../components/Footer";

import { useUser } from "../utils/useUser";
import useAxiosPrivate from "../hooks/auth/useAxiosPrivate";
import { useAppContext } from "../context/state";

import lockerLayout from "../content/locker_layout.json";

export async function getServerSideProps(ctx) {
  const result = await axios({
    method: "get",
    url: process.env.NEXT_PUBLIC_API_URL + "/api/locker/",
  });

  const bookedLockers = result.data;

  const laidoutLockers = lockerLayout.map((col) =>
    col.map((locker) => {
      const bookedLocker = bookedLockers.find(
        (booked) => booked.lockerId === locker.id,
      );

      if (bookedLocker) {
        const map = {
          unpaid: "Reserved",
          active: "Occupied",
        };
        return {
          id: locker.id,
          colour: locker.colour,
          status: map[bookedLocker.status],
          userId: bookedLocker.user,
        };
      } else {
        return {
          id: locker.id,
          colour: locker.colour,
          status: "Vacant",
          userId: null,
        };
      }
    }),
  );

  return {
    props: JSON.parse(JSON.stringify({ lockers: laidoutLockers })),
  };
}

const LockerBooking = ({ lockers }) => {
  const user = useUser({});
  const axiosPrivate = useAxiosPrivate();
  const { setUser, setToken } = useAppContext();
  const router = useRouter();

  const [selectedLocker, setSelectedLocker] = useState(null);
  const [currentAndNextTerm, setCurrentAndNextTerm] = useState(null);
  const [terms, setTerms] = useState(0);
  const [startFrom, setStartFrom] = useState(0);
  const [endsAt, setEndsAt] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [confirm, setConfirm] = useState(false);
  const [success, setSuccess] = useState(false);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [cancelBookingOpen, setCancelBookingOpen] = useState(false);

  useEffect(() => {
    const termMonths = ["Jan-Apr", "May-Aug", "Sep-Dec"];

    const month = new Date().getMonth();

    const currentTerm = Math.floor(month / 4);
    const currentTermYear = new Date().getFullYear();
    let nextTerm = currentTerm + 1;
    // let nextTermYear = currentTermYear

    if (nextTerm === 4) {
      nextTerm = 1;
      nextTermYear += 1;
    }

    setCurrentAndNextTerm([
      {
        string: `This Term (${termMonths[currentTerm]} ${currentTermYear})`,
        start: "current",
        month: termMonths[currentTerm].substring(0, 3),
        year: currentTermYear,
      },
      // {
      //   string: `Next Term (${termMonths[nextTerm]} ${nextTermYear})`,
      //   start: 'next',
      //   month: termMonths[nextTerm].substring(0, 3),
      //   year: nextTermYear
      // }
    ]);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!selectedLocker) {
      setError("Please select a locker");
    } else if (!terms) {
      setError("Please select number of terms");
    } else {
      setConfirm(true);
    }
  };

  const handleConfirmedSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setConfirm(false);
    setLoading(true);

    try {
      const result = await axiosPrivate({
        method: "post",
        url: "/api/locker/reserve",
        data: {
          lockerId: selectedLocker,
          start_month: startFrom.month,
          start_year: startFrom.year,
          end_month: endsAt.month,
          end_year: endsAt.year,
          terms: terms,
        },
      });

      console.log(result.data);
      setSuccess(true);
      setTimeout(() => router.reload(), 3000);
    } catch (error) {
      if (error.response.data) {
        const errMsg = error.response.data;
        if (errMsg === "user doesn't exist")
          setError("Please try logging in again");
        if (errMsg === "locker is already booked")
          setError("Locker has already been booked");
        if (errMsg === "user already has a booking")
          setError("Sorry, each student can only book one locker.");
        else setError(errMsg);
      } else {
        console.log(error);
      }
    }

    setLoading(false);
  };

  const handleLogout = async (e) => {
    e.preventDefault();
    try {
      await axiosPrivate.get("api/user/jwt/logout");
      setUser(null);
      setToken("");

      // send user to login page
      router.push("/login");
    } catch (err) {
      console.log(err);
    }
  };

  const handleCancelBooking = async () => {
    try {
      await axiosPrivate({
        method: "patch",
        url: "/api/locker/cancel/booking/user",
      });

      router.reload();
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const endingMonths = ["Apr", "Aug", "Dec"];

    if (terms !== 0 && startFrom !== 0) {
      const startTerm = Math.floor(new Date().getMonth() / 4) + 1; // returns 1-3

      if (startFrom.start === "next") startTerm += 1;

      const endingTerm = endingMonths[(startTerm + parseInt(terms) + 1) % 3];

      let endingYear = new Date().getFullYear();
      if (startTerm + parseInt(terms) - 1 > 3) endingYear += 1;

      setEndsAt({ month: endingTerm, year: endingYear });
    }
  }, [terms, startFrom]);

  return (
    <>
      <Head>
        <title>ROOT | Locker Booking</title>
        <meta charSet="utf-8" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="canonical" href="https://root.sutd.edu.sg/" />
      </Head>
      <Layout>
        <section>
          <div className="first-section-container">
            <h2 className="gray-heading">Need Space?</h2>
            <h1 className="page-title">Locker Booking</h1>
            <div className="relative mt-10">
              {/* <h2 className='text-red-600 mb-10'>Please note that this page is hosted under a temporary domain, different from root.sutd.edu.sg, due to administrative delays. It is safe to use and the main rootsite will be updated soon. If you have any queries regarding locker rental feel free to reach out to @visshal_natarajan</h2> */}
              <h2>
                We provide two sizes of lockers for termly booking. Please read
                on for more details.
              </h2>
              <table className="border-collapse border border-gray-300 mt-4">
                <thead>
                  <tr>
                    <th className="border border-gray-400 bg-gray-200 py-1">
                      Size
                    </th>
                    <th className="border border-gray-400 bg-gray-200 py-1">
                      Dimensions (mm)
                    </th>
                    <th className="border border-gray-400 bg-gray-200 py-1">
                      <p className="mx-4">Price (per term)</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-400 px-4 py-1">
                      Medium(M)
                    </td>
                    <td className="border border-gray-400 px-4 py-1">
                      320(W) x 500(D) x 620(H)
                    </td>
                    <td className="border border-gray-400 px-4 py-1">$14</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-400 px-4 py-1">
                      Large(L)
                    </td>
                    <td className="border border-gray-400 px-4 py-1">
                      320(W) x 500(D) x 930(H)
                    </td>
                    <td className="border border-gray-400 px-4 py-1">$22</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
        <section className="mt-8 mx-2">
          {!user && (
            <section className="section-container mb-6">
              <div className="py-2 px-6 border-l-2 border-root-red">
                <h1 className="h2-title text-root-red">Before You Book!</h1>
                <h1 className="font-bold mt-4">
                  You need to be logged in to book a locker.
                </h1>
                <h2>
                  {"Please "}
                  <Link href="/login" passHref>
                    <span className="underline text-root-red hover:text-red-500 hover:cursor-pointer">
                      Login
                    </span>
                  </Link>
                  {" or "}
                  <Link href="/register" passHref>
                    <span className="underline text-root-red hover:text-red-500 hover:cursor-pointer">
                      Register
                    </span>
                  </Link>
                </h2>
              </div>
            </section>
          )}
          <section className="section-container mb-6">
            <div className="py-2 px-6 border-l-2 border-root-red">
              <h1 className="h2-title text-root-red">Any Questions?</h1>
              <h1 className="mt-4">
                Contact us at finance@studentgov.sutd.edu.sg on Outlook if you
                have any.
              </h1>
            </div>
          </section>
          <section className="section-container">
            <h2 className="mb-2">Click to choose a vacant locker below:</h2>
            <div className="grid grid-cols-locker-layout gap-0 h-96 border border-gray-400 overflow-x-scroll">
              {lockers ? (
                lockers.map((col, index) => (
                  <div
                    className="flex flex-col bg-black"
                    key={`locker-col-${index}`}
                  >
                    {col.map(({ id, colour, status, userId }) => (
                      <div
                        key={id}
                        onClick={() =>
                          status === "Vacant"
                            ? setSelectedLocker(id)
                            : user._id === userId &&
                              status === "Reserved" &&
                              setCancelBookingOpen(true)
                        }
                        className={`flex-1 border border-gray-600 m-0 px-2
                          ${status === "Vacant" && "hover:border-black cursor-pointer"}
                          ${user && user._id === userId && status === "Reserved" && "hover:opacity-90 cursor-pointer"}
                          ${
                            colour === "orange"
                              ? `${status === "Vacant" ? "hover:bg-orange-400" : "opacity-70"} bg-orange-300`
                              : `${status === "Vacant" ? "hover:bg-gray-400" : "opacity-60"} bg-gray-100`
                          }
                        `}
                      >
                        <div className="grid grid-rows-2 h-full">
                          <span className="">{id}</span>
                          <div
                            className={`
                            place-self-end text-sm italic mb-1
                            ${status === "Vacant" && "text-green-500"}
                            ${status === "Reserved" && "text-yellow-800"}
                            ${status === "Occupied" && "text-red-600"}
                          `}
                          >
                            {user && user._id === userId && (
                              <h1 className="text-right">(Yours)</h1>
                            )}
                            <h1>{status}</h1>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ))
              ) : (
                <span className="">Loading</span>
              )}
            </div>
          </section>

          <Dialog
            open={cancelBookingOpen}
            onClose={() => setCancelBookingOpen(false)}
            aria-labelledby="alert-dialog-title"
            aria-describedby="alert-dialog-description"
          >
            <DialogTitle id="alert-dialog-title">
              {"Cancel your booking?"}
            </DialogTitle>
            <DialogContent>
              <DialogContentText id="alert-dialog-description">
                This will open up the locker to other students.
              </DialogContentText>
            </DialogContent>
            <DialogActions>
              <Button onClick={handleCancelBooking}>Yes</Button>
              <Button onClick={() => setCancelBookingOpen(false)} autoFocus>
                No
              </Button>
            </DialogActions>
          </Dialog>

          {user && (
            <section className="flex justify-center mt-10 section-container">
              <div className="border-l-2 border-root-red px-8 py-2 w-full md:w-2/3">
                <form
                  onSubmit={(e) =>
                    confirm ? handleConfirmedSubmit(e) : handleSubmit(e)
                  }
                >
                  <h1 className="h2-title text-root-red">Booking Details</h1>
                  <div className="block mt-2">
                    <h1 className="w-full text-center">Selected Locker:</h1>
                    <h1 className="w-full text-center font-bold text-3xl">
                      {selectedLocker ? selectedLocker : "NA"}
                    </h1>
                  </div>
                  <div className="block mt-2">
                    <label className="block mr-1" htmlFor="name">
                      Name
                    </label>
                    <input
                      className="block p-1 pl-2 w-full border rounded border-gray-400 cursor-not-allowed"
                      value={user.name}
                      disabled
                    />
                  </div>

                  <div className="block mt-2">
                    <label className="block mr-1" htmlFor="email">
                      Email
                    </label>
                    <input
                      className="block p-1 pl-2 w-full border rounded border-gray-400 cursor-not-allowed"
                      value={user.email}
                      disabled
                    />
                  </div>

                  <div className="block mt-2">
                    <label className="block mr-1" htmlFor="studentID">
                      Student ID
                    </label>
                    <input
                      className="block p-1 pl-2 w-full border rounded border-gray-400 cursor-not-allowed"
                      value={user.studentId}
                      disabled
                    />
                  </div>

                  <div className="block mt-2">
                    <label
                      className="block mr-1 font-medium"
                      htmlFor="studentID"
                    >
                      Number of terms?*
                    </label>
                    <select
                      name="terms"
                      id="terms"
                      className="block p-1 pl-2 w-full border rounded border-gray-400"
                      required
                      disabled={confirm}
                      value={terms}
                      onChange={(e) => setTerms(e.target.value)}
                    >
                      <option hidden disabled value={0}>
                        {" "}
                        -- select an option --{" "}
                      </option>
                      <option value={1}>1</option>
                      <option value={2}>2</option>
                      <option value={3}>3</option>
                    </select>
                  </div>

                  <div className="block mt-2">
                    <label
                      className="block mr-1 font-medium"
                      htmlFor="studentID"
                    >
                      Starting from?*
                    </label>
                    <select
                      name="start"
                      id="start"
                      className="block p-1 pl-2 w-full border rounded border-gray-400"
                      required
                      disabled={confirm}
                      value={startFrom ? startFrom.toString : 0}
                      onChange={(e) =>
                        setStartFrom(
                          currentAndNextTerm.filter(
                            (term) => e.target.value === term.string,
                          )[0],
                        )
                      }
                    >
                      <option hidden disabled value={0}>
                        {" "}
                        -- select an option --{" "}
                      </option>
                      {currentAndNextTerm &&
                        currentAndNextTerm.map((term) => (
                          <option key={term.string} value={term.string}>
                            {term.string}
                          </option>
                        ))}
                    </select>
                  </div>

                  <div className="block mt-2">
                    <label
                      className="block mr-1 font-medium"
                      htmlFor="studentID"
                    >
                      Ends at:
                    </label>
                    <input
                      className="block p-1 pl-2 w-full border rounded border-gray-400 cursor-not-allowed"
                      value={endsAt ? `${endsAt.month} ${endsAt.year}` : ""}
                      disabled
                    />
                  </div>

                  <Alert severity="info" className="mt-4">
                    As we are in midst of system changes, please also submit an
                    application with the form below.
                    <br />
                    <br />
                    <a
                      href="https://forms.office.com/r/vx666VpL1n"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white cursor-pointer hover:bg-gray-200 border-2 rounded p-2 px-4"
                    >
                      Locker Booking Microsoft Form
                    </a>
                  </Alert>

                  {error && (
                    <Alert severity="warning" className="mt-4">
                      {error}
                    </Alert>
                  )}
                  {confirm && (
                    <Alert severity="warning" className="mt-4">
                      Confirm booking details?
                    </Alert>
                  )}
                  {success && (
                    <Alert severity="success" className="mt-4">
                      <AlertTitle>Successfully Reserved!</AlertTitle>
                      We have sent an email to you for payment.
                    </Alert>
                  )}

                  <div className="flex justify-between mt-6">
                    <h1
                      className="text-root-red hover:text-red-500 hover:underline cursor-pointer self-center"
                      onClick={() => setDialogOpen(true)}
                    >
                      Book with a different account?
                    </h1>
                    <Dialog
                      open={dialogOpen}
                      onClose={() => setDialogOpen(false)}
                      aria-labelledby="alert-dialog-title"
                      aria-describedby="alert-dialog-description"
                    >
                      <DialogTitle id="alert-dialog-title">
                        {"Book with a different account?"}
                      </DialogTitle>
                      <DialogContent>
                        <DialogContentText id="alert-dialog-description">
                          This will log you out of your current account and
                          redirect you to login.
                        </DialogContentText>
                      </DialogContent>
                      <DialogActions>
                        <Button onClick={handleLogout}>Yes</Button>
                        <Button onClick={() => setDialogOpen(false)} autoFocus>
                          No
                        </Button>
                      </DialogActions>
                    </Dialog>
                    {confirm ? (
                      <div>
                        <input
                          type="submit"
                          className="bg-root-red cursor-pointer hover:bg-red-800 text-white border rounded p-2 px-4"
                          value="Confirm"
                        />
                        <button
                          className="border border-gray-400 p-2 px-4 ml-2 rounded hover:bg-gray-200"
                          onClick={() => setConfirm(false)}
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <input
                        type="submit"
                        className="bg-root-red cursor-pointer hover:bg-red-800 text-white border rounded p-2 px-4"
                        value={loading ? "Loading..." : "Reserve Now"}
                      />
                    )}
                  </div>
                </form>
              </div>
            </section>
          )}
        </section>
      </Layout>
      <Footer />
    </>
  );
};

export default LockerBooking;
