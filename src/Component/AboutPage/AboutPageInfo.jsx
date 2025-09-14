import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Sparkles } from "lucide-react";
import about_img_1 from "../../assets/product-15.png";
import about_img_2 from "../../assets/product-40.png";

export default function AboutPageInfo() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-rose-50 via-white to-rose-50">
      {/* decorative background */}
      <div className="absolute -top-20 -left-20 w-96 h-96 bg-rose-200 rounded-full opacity-30 animate-pulse"></div>
      <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-rose-300 rounded-full opacity-20 animate-pulse"></div>

      <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-14">
          {/* Images side */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* floating badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="absolute -left-3 -top-3 z-10 hidden items-center gap-2 rounded-full border border-rose-200 bg-white/70 px-3 py-1.5 text-sm font-medium text-rose-700 backdrop-blur md:flex"
            >
              <Sparkles className="h-4 w-4" /> Handpicked Products
            </motion.div>

            {/* collage container */}
            <div className="relative h-[420px] w-full md:h-[520px]">
              {/* card 1 */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="group absolute left-0 top-8 w-3/4 rotate-[-4deg] rounded-2xl border border-rose-100 bg-white p-4 shadow-xl shadow-rose-100/60 backdrop-blur transition-transform duration-300 hover:-rotate-1 hover:scale-[1.02] md:w-[68%]"
              >
                <div className="overflow-hidden rounded-xl">
                  <img
                    src={about_img_1}
                    alt="Featured product 1"
                    className="h-64 w-full object-contain md:h-80"
                    loading="lazy"        // ✅ lazy loading
                    decoding="async"      // ✅ async decoding
                  />
                </div>
                <div className="mt-3 flex items-center justify-between text-xs text-rose-700/80">
                  <span className="font-semibold">New Arrival</span>
                  <span className="rounded-full bg-rose-100 px-2 py-0.5">2025</span>
                </div>
              </motion.div>

              {/* card 2 */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="group absolute right-0 bottom-0 w-3/4 rotate-3 rounded-2xl border border-rose-100 bg-white p-4 shadow-xl shadow-rose-100/60 backdrop-blur transition-transform duration-300 hover:rotate-1 hover:scale-[1.02] md:w-[68%]"
              >
                <div className="overflow-hidden rounded-xl">
                  <img
                    src={about_img_2}
                    alt="Featured product 2"
                    className="h-64 w-full object-contain md:h-80"
                    loading="lazy"        // ✅ lazy loading
                    decoding="async"      // ✅ async decoding
                  />
                </div>
                <div className="mt-3 flex items-center justify-between text-xs text-rose-700/80">
                  <span className="font-semibold">Bestseller</span>
                  <span className="rounded-full bg-rose-100 px-2 py-0.5">Top Rated</span>
                </div>
              </motion.div>

              {/* decorative ring */}
              <div className="absolute left-1/2 top-1/2 -z-10 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-dashed border-rose-200" />
            </div>
          </motion.div>

          {/* Content side */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="relative"
          >
            <p className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white/70 px-3 py-1 text-sm font-medium text-rose-700 backdrop-blur">
              <span className="inline-block h-2 w-2 rounded-full bg-rose-500" /> Our Information
            </p>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-gray-900 md:text-4xl">
              About Our Company
            </h1>
            <p className="mt-4 text-gray-600">
              We curate modern essentials with a focus on quality, comfort, and design. From daily basics to statement pieces, our catalog is built to elevate your lifestyle without the luxury markup.
            </p>
            <p className="mt-3 text-gray-600">
              Every product is vetted by our in‑house team for materials, craftsmanship, and sustainability, ensuring you get reliable value with every order—delivered fast and supported by friendly service.
            </p>

            {/* highlights */}
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                "Fast delivery & easy returns",
                "Secure checkout and payment",
                "Quality assured by experts",
                "Responsive 7‑day support",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 rounded-xl bg-white/70 p-3 ring-1 ring-rose-100 backdrop-blur">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 text-rose-600" />
                  <span className="text-sm font-medium text-gray-800">{item}</span>
                </li>
              ))}
            </ul>

            {/* actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="rounded-lg bg-gradient-to-b from-rose-500 to-rose-600 px-5 py-2.5 text-base font-semibold text-white shadow-lg shadow-rose-200 transition-transform duration-300 hover:scale-[1.02] focus:outline-none focus:ring-4 focus:ring-rose-300"
              >
                Contact Us
              </a>
              <a
                href="#learn-more"
                className="rounded-lg border border-rose-200 bg-white/70 px-5 py-2.5 text-base font-semibold text-rose-700 backdrop-blur transition-colors hover:bg-rose-50"
              >
                Learn More
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
