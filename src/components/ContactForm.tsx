import React from "react";
import { useForm } from "react-hook-form";

type FormData = {
  name: string;
  email: string;
  message: string;
};

const ContactForm = () => {
  const { register, handleSubmit, reset } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    console.log("Form submitted:", data);
    reset();
  };

  return (
    <section id="contact" className="py-20 bg-gray-100">
      <h2 className="text-4xl font-bold text-center mb-8">Contact Me</h2>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow space-y-6"
      >
        <input
          {...register("name")}
          type="text"
          placeholder="Your Name"
          className="w-full p-3 border rounded"
        />

        <input
          {...register("email")}
          type="email"
          placeholder="Your Email"
          className="w-full p-3 border rounded"
        />

        <textarea
          {...register("message")}
          placeholder="Your Message"
          className="w-full p-3 h-32 border rounded"
        />

        <button
          type="submit"
          className="w-full p-3 bg-blue-600 text-white font-semibold rounded hover:bg-blue-700 transition"
        >
          Send Message
        </button>
      </form>
    </section>
  );
};

export default ContactForm;
