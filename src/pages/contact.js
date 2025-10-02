import React from "react";
import Link from "next/link";
import Image from "next/image";

import Layout from "../components/Layout";

import ig from "../../public/images/icons/social/instagram.svg";
import telegram from "../../public/images/icons/social/telegram.svg";
import { useFormik } from "formik";
import Footer from "../components/Footer";

const validate = (values) => {
  const errors = {};
  if (!values.name) {
    errors.name = "Required";
  } else if (values.name.length <= 0) {
    errors.name = "Please enter your name here";
  }

  if (!values.emailToContact) {
    errors.email = "Required";
  } else if (
    !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(values.emailToContact)
  ) {
    errors.email = "Invalid email address";
  }

  if (!values.subject) {
    errors.subject = "Required";
  } else if (values.subject.length <= 0) {
    errors.subject = "Please enter the subject here";
  }

  if (!values.message) {
    errors.message = "Required";
  } else if (values.message.length <= 0) {
    errors.message = "Please enter your message here";
  }
  return errors;
};

const Contact = () => {
  const axios = require("axios");
  const formik = useFormik({
    initialValues: {
      submissionId: "00000",
      recipientEmail: "",
      name: "",
      email: "",
      subject: "",
      message: "",
      time: Date(),
    },
    validate,
    onSubmit: (values) => {
      const submissionID = Math.floor(Math.random() * 90000) + 10000;

      const url = "api/email/contact";
      const data = {
        id: submissionID,
        recipientEmail: values.recipientEmail,
        emailToContact: values.emailToContact,
        name: values.name,
        subject: values.subject,
        message: values.message,
      };
      axios
        .post(url, data, { crossDomain: true, method: "POST" })
        .then(function (response) {
          // handle success
          alert(
            "Form submitted! Your submission ID is #" +
              `${submissionID}` +
              ". We will get back to you within 5 working days."
          );
          formik.resetForm();
        })
        .catch((error) => {
          alert(error.message);
        });
    },
  });
  return (
    <>
      <Layout>
        <section>
          <div className="first-section-container">
            <h2 className="gray-heading">Tell Us Anything</h2>
            <h1 className="page-title">Contact Us</h1>
            <div className="grid grid-cols-2 md:grid-rows-contact-layout md:grid-flow-col mt-4 w-full gap-x-8">
              <div className="border-l-2 border-root-red col-span-2 md:col-span-1 px-8 pb-2 mt-6">
                <h2 className="h2-title text-root-red">Get Involved</h2>
                <p className="mt-3">
                  Want to learn about what ROOT does? <br />
                  Interested in sharing an idea you have? <br />
                  <br />
                  We are looking for ways to engage and collaborate with
                  students on projects!
                  <br />
                  <br />
                  Subscribe to our{" "}
                  <Link
                    target="_blank"
                    href="https://t.me/+3GPfZ_dCscBiZWVl"
                    className="underline"
                  >
                    Telegram Channel
                  </Link>{" "}
                  or email us via the form here!
                </p>
              </div>
              <div className="border-l-2 border-root-red col-span-2 md:col-span-1 px-8 pb-2 mt-6">
                <h2 className="h2-title text-root-red">Collaborate</h2>
                <p className="mt-3">
                  If you are a business looking to tie up student offers and
                  promotions with our student government, feel free to contact{" "}
                  <b>Media & Marketing</b> using the form here!
                </p>
              </div>
              <div className="border-l-2 border-root-red col-span-2 md:col-span-1 px-8 pb-2 mt-6">
                <h2 className="h2-title text-root-red">Latest Happenings</h2>
                <p className="mt-3">
                  Check out our social media pages to be updated on our latest
                  events!
                  <br />
                  <br />
                  <div className="flex flex-row justify-around">
                    <Link
                      target="_blank"
                      href="https://t.me/+3GPfZ_dCscBiZWVl"
                      passHref
                    >
                      <div className="w-1/5 h-24 relative">
                        <Image
                          src="/images/icons/social/telegram.svg"
                          layout="fill"
                          objectFit="contain"
                          alt="Telegram Logo"
                        />
                      </div>
                    </Link>
                    <Link
                      target="_blank"
                      href="https://www.instagram.com/sutdlife/"
                      className="w-1/5"
                      passHref
                    >
                      <div className="w-1/5 h-24 relative">
                        <Image
                          src="/images/icons/social/instagram.svg"
                          layout="fill"
                          objectFit="contain"
                          alt="Instagram Logo"
                        />
                      </div>
                    </Link>
                  </div>
                </p>
              </div>

              {/* CONTACT FORM */}
              <div className="col-span-2 md:row-span-3 mt-4 sm:mx-20 md:mx-0 md:mt-0">
                <form
                  className="bg-white shadow-md rounded px-6 pt-6 pb-8 mb-4"
                  onSubmit={formik.handleSubmit}
                >
                  <div className="mb-4">
                    <div className="mb-4">
                      <label
                        className="block text-gray-700 text-md font-bold mb-2"
                        htmlFor="recipientEmail"
                      >
                        Recipient
                      </label>
                      <select
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                        id="recipientEmail"
                        name="recipientEmail"
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values.recipientEmail}
                        required
                      >
                        <option disabled value="">
                          -- Who would you like to talk to? --
                        </option>
                        <option value="events@studentgov.sutd.edu.sg">
                          Events & Welfare
                        </option>
                        <option value="finance@studentgov.sutd.edu.sg">
                          Finance
                        </option>
                        <option value="media_marketing@studentgov.sutd.edu.sg">
                          Media & Marketing
                        </option>
                        <option value="orientation@studentgov.sutd.edu.sg">
                          Orientation
                        </option>
                        <option value="studentrelations@studentgov.sutd.edu.sg">
                          Student Relations
                        </option>
                        <option value="rootech@studentgov.sutd.edu.sg">
                          ROOTech
                        </option>
                      </select>
                    </div>
                    <label
                      className="block text-gray-700 text-md font-bold mb-2"
                      htmlFor="name"
                    >
                      Name
                    </label>
                    <input
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Name"
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      value={formik.values.name}
                    />
                    {formik.touched.name && formik.errors.name ? (
                      <div className="text-red-500">{formik.errors.name}</div>
                    ) : null}
                  </div>

                  <div className="mb-4">
                    <label
                      className="block text-gray-700 text-md font-bold mb-2"
                      htmlFor="emailToContact"
                    >
                      Email Address
                    </label>
                    <input
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                      id="emailToContact"
                      name="emailToContact"
                      type="emailToContact"
                      placeholder="example@gmail.com"
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      value={formik.values.emailToContact}
                    />
                    {formik.touched.email && formik.errors.email ? (
                      <div className="text-red-500">{formik.errors.email}</div>
                    ) : null}
                  </div>
                  <div className="mb-4">
                    <label
                      className="block text-gray-700 text-md font-bold mb-2"
                      htmlFor="subject"
                    >
                      Subject
                    </label>
                    <input
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                      id="subject"
                      name="subject"
                      type="text"
                      placeholder="Subject"
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      value={formik.values.subject}
                    />
                    {formik.touched.subject && formik.errors.subject ? (
                      <div className="text-red-500">
                        {formik.errors.subject}
                      </div>
                    ) : null}
                  </div>
                  <div className="mb-4">
                    <label
                      className="block text-gray-700 text-md font-bold mb-2"
                      htmlFor="message"
                    >
                      Message
                    </label>
                    <textarea
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                      rows="5"
                      id="message"
                      name="message"
                      type="textarea"
                      placeholder="Type your message here..."
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      value={formik.values.message}
                    />
                    {formik.touched.message && formik.errors.message ? (
                      <div className="text-red-500">
                        {formik.errors.message}
                      </div>
                    ) : null}
                  </div>
                  <button
                    className={
                      "w-full mt-8 mb-4 border-root-red border-2 p-3 rounded-lg font-semibold text-lg " +
                      "transition ease-in-out duration-300 hover:text-white hover:bg-root-red transform hover:scale-105 hover:shadow-md"
                    }
                    type="submit"
                  >
                    Submit
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </Layout>
      <Footer />
    </>
  );
};

export default Contact;
