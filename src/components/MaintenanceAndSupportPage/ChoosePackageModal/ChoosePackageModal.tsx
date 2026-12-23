import TrustAndSocialProof from "../../Homepage/FeasibilityReviewFormModal/TrustAndSocialProof/TrustAndSocialProof";
import Modal from "../../Reusable/Modal/Modal";
import type { Currency, Package } from "../Packages/PackageCard";
import ChoosePackageForm from "./ChoosePackageForm";

type TChoosePackageModalProps = {
  isModalOpen: boolean;
  setIsModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  selectedPackage: Package | null;
  billing: "monthly" | "yearly";
  currency: Currency;
};

const ChoosePackageModal: React.FC<TChoosePackageModalProps> = ({
  isModalOpen,
  setIsModalOpen,
  selectedPackage,
  billing,
  currency,
}) => {
  if (!selectedPackage) return null;

  return (
    <Modal
      isModalOpen={isModalOpen}
      setIsModalOpen={setIsModalOpen}
      width="w-[100%] lg:w-[90%] 2xl:w-[60%]"
      classNames="p-0 bg-none"
      iconColor="text-neutral-30"
    >
      <div className="relative bg-gradient-start-project backdrop-blur-[45px] font-Manrope flex flex-col md:flex-row h-full max-h-full md:max-h-[95vh] overflow-y-auto">
        {/* Left Side */}
        <TrustAndSocialProof />

        {/* Right Side */}
        <ChoosePackageForm
          selectedPackage={selectedPackage}
          billing={billing}
          currency={currency}
        />
      </div>
    </Modal>
  );
};

export default ChoosePackageModal;