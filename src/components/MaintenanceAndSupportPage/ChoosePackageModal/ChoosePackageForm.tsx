/* eslint-disable @typescript-eslint/no-explicit-any */
import { FiPhoneCall } from "react-icons/fi";
import { useState } from "react";
import { useForm } from "react-hook-form";
import type { Currency, Package } from "../Packages/PackageCard";
import { useBookDiscoveryCallMutation } from "../../../redux/Features/DiscoveryCall/discoveryCallApi";
import { AnimatePresence } from "framer-motion";
import DiscoveryCallSuccessState from "../../Shared/DiscoveryCallSuccessState/DiscoveryCallSuccessState";
import { motion } from 'framer-motion';
import TextInput from "../../Reusable/TextInput/TextInput";
import Button from "../../Reusable/Button/Button";
import Textarea from "../../Reusable/TextArea/TextArea";

type TFormData = {
  name: string;
  email: string;
  phoneNumber: string;
  message?: string;
};

type TChoosePackageFormProps = {
  selectedPackage: Package;
  billing: "monthly" | "yearly";
  currency: Currency;
};

const CURRENCY_SYMBOL: Record<Currency, string> = {
  USD: "$",
  BDT: "৳",
  INR: "₹",
};

const formatPrice = (value: number) =>
  value.toLocaleString("en-US", { maximumFractionDigits: 0 });

const ChoosePackageForm: React.FC<TChoosePackageFormProps> = ({
  selectedPackage,
  billing,
  currency,
}) => {
  const [bookDiscoveryCall, { isLoading }] = useBookDiscoveryCallMutation();

  const [num1] = useState<number>(4);
  const [num2] = useState<number>(5);
  const [answer, setAnswer] = useState<string>("");

  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TFormData>();

  const isYearly = billing === "yearly";
  const monthlyAmount = selectedPackage.prices[currency];
  const displayAmount = isYearly ? monthlyAmount * 10 : monthlyAmount;
  const priceSuffix = isYearly ? "/year" : "/month";
  const symbol = CURRENCY_SYMBOL[currency];

  const handleChoosePackageSubmit = async (data: TFormData) => {
    setErrorMessage("");

    if (parseInt(answer) !== num1 + num2) {
      setErrorMessage("Incorrect verification answer. Please try again.");
      return;
    }

    try {
      const payload = {
        name: data.name,
        email: data.email,
        phoneNumber: data.phoneNumber,
        message: [
          data.message || "",
          `Selected package: ${selectedPackage.name} (${billing})`,
          `Price: ${symbol}${formatPrice(displayAmount)}${priceSuffix} (${currency})`,
        ]
          .filter(Boolean)
          .join("\n"),
        service: "maintenance-support",
        industry: "",
      };

      const response = await bookDiscoveryCall(payload).unwrap();
      if (response.success) {
        setIsSuccess(true);
        reset();
        setAnswer("");
      }
    } catch (error: any) {
      setErrorMessage(
        error?.data?.message || "Something went wrong. Please try again.",
      );
    }
  };

  return (
    <div className="w-full xl:w-[55%] flex flex-col bg-white px-5 lg:px-8 py-6 relative overflow-hidden h-full overflow-y-auto">
      <AnimatePresence mode="wait">
        {isSuccess ? (
          <DiscoveryCallSuccessState onClick={() => setIsSuccess(false)} />
        ) : (
          <motion.div
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <h2 className="text-neutral-30 font-Manrope text-xl sm:text-2xl font-bold mb-2 leading-none max-w-[95%]">
              Get started with {selectedPackage.name}
            </h2>

            <p className="text-sm text-neutral-50 leading-relaxed mb-5">
              Share your contact details and our team will reach out within one
              business day to confirm your plan and onboard your system.
            </p>

            {/* Selected Package Summary */}
            <div className="mb-6 rounded-2xl border border-primary-70 bg-neutral-78 p-4 sm:p-5">
              <div className="flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-[11px] font-bold tracking-wider uppercase text-primary-10">
                    Selected plan
                  </p>
                  <p className="mt-1 text-lg font-bold text-neutral-65 leading-tight">
                    {selectedPackage.name}
                  </p>
                  <p className="mt-0.5 text-xs text-neutral-73">
                    {isYearly ? "Yearly billing" : "Monthly billing"}
                    {isYearly && (
                      <span className="text-primary-10 font-semibold">
                        {" "}
                        · 2 months free
                      </span>
                    )}
                  </p>
                </div>

                <div className="text-right shrink-0">
                  <div className="flex items-end justify-end gap-0.5">
                    <span className="text-sm font-semibold text-neutral-73 mb-1">
                      {symbol}
                    </span>
                    <span className="text-2xl sm:text-3xl font-bold text-neutral-65 leading-none tracking-tight">
                      {formatPrice(displayAmount)}
                    </span>
                    <span className="text-xs font-medium text-neutral-73 mb-1">
                      {priceSuffix}
                    </span>
                  </div>
                  {isYearly && (
                    <p className="mt-1 text-[11px] font-medium text-primary-10">
                      {symbol}
                      {formatPrice(Math.round(displayAmount / 12))}/mo billed
                      annually
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Error Message */}
            {errorMessage && (
              <div className="mb-6 p-3 bg-red-50 border border-red-200 rounded-xl flex items-center gap-2 animate-in fade-in">
                <span className="w-2 h-2 rounded-full bg-red-500 shrink-0" />
                <p className="text-red-600 text-sm font-medium">
                  {errorMessage}
                </p>
              </div>
            )}

            <form
              onSubmit={handleSubmit(handleChoosePackageSubmit)}
              className="flex flex-col gap-5"
            >
              <TextInput
                label="Full Name"
                placeholder="Ex: John Doe"
                {...register("name", { required: "Name is required" })}
                error={errors.name}
                variant="light"
              />

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <TextInput
                  label="Email Address"
                  placeholder="john@example.com"
                  type="email"
                  {...register("email", { required: "Email is required" })}
                  error={errors.email}
                  variant="light"
                />
                <TextInput
                  label="Phone Number"
                  placeholder="+1 (555) 000-0000"
                  {...register("phoneNumber", {
                    required: "Phone is required",
                  })}
                  error={errors.phoneNumber}
                  variant="light"
                />
              </div>

              <Textarea
                label="Anything we should know? (Optional)"
                placeholder="Current stack, server setup, or urgent issues ..."
                error={errors.message}
                {...register("message")}
                isRequired={false}
                variant="light"
              />

              <div className="border-none md:border-t md:border-solid border-neutral-100 flex items-center gap-4 sm:gap-8 pt-2 md:pt-5 mt-0 xl:mt-2">
                <div className="flex items-center gap-3 shrink-0">
                  <label className="text-neutral-500 font-Manrope text-base font-semibold whitespace-nowrap">
                    {num1} + {num2} =
                  </label>
                  <input
                    value={answer}
                    onChange={(e) => setAnswer(e.target.value)}
                    className="w-12 md:w-16 h-10 px-2 text-center text-lg font-bold text-neutral-70 bg-white border border-neutral-300 rounded-lg focus:outline-none focus:border-primary-10 focus:ring-2 focus:ring-primary-10/20 transition-all duration-200 shadow-sm"
                    placeholder="?"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  isLoading={isLoading}
                  label={"Confirm This Package"}
                  className="w-full hidden lg:flex"
                />
                <Button
                  type="submit"
                  isLoading={isLoading}
                  label={"Confirm"}
                  className="w-full flex lg:hidden"
                />
              </div>

              <div className="flex items-center justify-center gap-2 text-sm text-neutral-500 font-Manrope mt-2">
                <span>Prefer to speak directly?</span>
                <a
                  href="tel:+919359963665"
                  className="flex items-center gap-1.5 font-semibold text-primary-10 hover:text-primary-25 transition-colors group"
                >
                  <FiPhoneCall className="text-base group-hover:animate-pulse" />
                  Call Now
                </a>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ChoosePackageForm;