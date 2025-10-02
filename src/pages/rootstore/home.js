import Link from "next/link";
import Layout from "../../components/Layout";
import Footer from "../../components/Footer";

export default function Home() {
  return (
    <>
      <Layout>
        <main className="flex flex-col items-center justify-center flex-grow pt-32 text-center py-20 bg-white text-root-red">
          <h1 className="text-4xl font-bold mb-7">Welcome to ROOT STORE!</h1>
          <h2 className="text-3xl font-semibold mb-8">Are you here to</h2>
            <h3 className="text-sm font-semibold mb-6">
              <span className="font-bold text-[#500024]">BORROW ITEMS</span>
              <span className="mx-1 text-gray-500">&gt;</span>
              <span className="text-black">SELECT DATE & TIME</span>
              <span className="mx-1 text-gray-500">&gt;</span>
              <span className="italic text-black">CONFIRM AND SUBMIT</span>
            </h3>
          <div className="flex gap-6">
            {/* Borrow Button */}
            <Link href="/rootstore/borrow">
              <button className="bg-root-red text-white px-6 py-3 rounded-full text-lg font-semibold hover:opacity-90">
                Borrow items
              </button>
            </Link>

            {/* Return Button (not functional yet) */}
            <button className="bg-root-red text-white px-6 py-3 rounded-full text-lg font-semibold opacity-50 cursor-not-allowed">
              Return items
            </button>
          </div>
        </main>
      </Layout>
      <Footer />
    </>
  );
}