/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable @typescript-eslint/no-explicit-any */

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import Textarea from "../../Reusable/TextArea/TextArea";
import Button from "../../Reusable/Button/Button";
import TextInput from "../../Reusable/TextInput/TextInput";
import { ICONS } from "../../../assets";
import { useBookDiscoveryCallMutation } from "../../../redux/Features/DiscoveryCall/discoveryCallApi";
import toast from "react-hot-toast";

type TFormData = {
  name: string;
  email: string;
  phoneNumber: string;
  message: string;
};

const ContactUsForm = () => {
  const [bookDiscoveryCall, { isLoading }] = useBookDiscoveryCallMutation();

  const [sent, setSent] = useState<boolean>(false);
  const [countdown, setCountdown] = useState<number>(5);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TFormData>();

  // Auto-close success notification
  useEffect(() => {
    if (!sent) return;

    if (countdown <= 0) {
      setSent(false);
      setCountdown(5);
      return;
    }

    const timer = setTimeout(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [sent, countdown]);

  // Handle manual close
  const handleClose = () => {
    setSent(false);
    setCountdown(5);
  };

  // Submit form
  const onSubmit = async (data: TFormData) => {
    try {
      await bookDiscoveryCall({
        name: data.name.trim(),
        email: data.email.trim(),
        phoneNumber: data.phoneNumber.trim(),
        message: data.message.trim(),
      }).unwrap();

      reset();
      setCountdown(5);
      setSent(true);
    } catch (error: any) {
      toast.error(
        error?.data?.message || "Something went wrong. Please try again later.",
      );
    }
  };

  return (
    <div className="p-5 lg:p-10 bg-gradient-contact-us-form-bg backdrop-blur-xl border border-white rounded-[20px] lg:rounded-[40px] w-full lg:w-[60%]">
      <h2 className="text-white text-center font-Manrope text-[26px] md:text-[36px] font-semibold">
        Tell Us About Your{" "}
        <span className="font-Playfair-Display italic font-medium text-primary-10">
          Requirement
        </span>
      </h2>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="flex flex-col gap-4 mt-8"
      >
        <TextInput
          label="Name"
          placeholder="Enter your name"
          {...register("name", {
            required: "Name is required",
            minLength: {
              value: 2,
              message: "Name must be at least 2 characters",
            },
          })}
        />

        <TextInput
          label="Email Address"
          placeholder="Enter your email address"
          type="email"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: "Invalid email address",
            },
          })}
        />

        <TextInput
          label="Phone Number"
          placeholder="Enter your phone number"
          type="tel"
          {...register("phoneNumber", {
            required: "Phone number is required",
            minLength: {
              value: 7,
              message: "Please enter a valid phone number",
            },
          })}
        />

        <Textarea
          label="What are you looking to build?"
          placeholder="Describe your vision, goals, or technical challenges..."
          error={errors.message}
          {...register("message", {
            required: "Please describe your requirements",
            minLength: {
              value: 10,
              message: "Please provide at least 10 characters",
            },
          })}
        />

        <Button
          type="submit"
          label="Submit"
          variant="secondary"
          className="w-full flex items-center justify-center"
          isLoading={isLoading}
        />

        {/* Success Notification */}
        {sent && (
          <div className="p-4 bg-primary-10/40 rounded-lg text-white text-xs font-medium flex items-center justify-between gap-3 mt-3 animate-slideDown">
            <div className="flex items-center gap-2">
              <img src={ICONS.tick} alt="" className="size-6" />
              <span>
                Thanks for your interest. We will contact you shortly!
              </span>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <div className="size-6 rounded-full border border-white text-white flex items-center justify-center text-xs font-semibold">
                {countdown}
              </div>

              <button
                type="button"
                onClick={handleClose}
                className="text-white/70 hover:text-white transition-colors"
                aria-label="Close"
              >
                ✕
              </button>
            </div>
          </div>
        )}
      </form>

      <style>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-slideDown {
          animation: slideDown 0.4s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default ContactUsForm;
