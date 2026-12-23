import MaintenanceAndSupportHero from "../../../components/MaintenanceAndSupportPage/MaintenanceAndSupportHero/MaintenanceAndSupportHero";
import Packages from "../../../components/MaintenanceAndSupportPage/Packages/Packages";
import TrustBar from "../../../components/MaintenanceAndSupportPage/TrustBar/TrustBar";
import WhatWeMaintain from "../../../components/MaintenanceAndSupportPage/WhatWeMaintain/WhatWeMaintain";
import CTA from "../../../components/Reusable/CTA/CTA";
import { IMAGES } from "../../../assets";
import MaintenanceAndSupportFaq from "../../../components/MaintenanceAndSupportPage/MaintenanceAndSupportFaq/MaintenanceAndSupportFaq";
import StrategicConsultModal from "../../../components/Shared/StrategicConsultModal/StrategicConsultModal";
import { useState } from "react";

const MaintenanceAndSupport = () => {
   const [isStrategicConsultModalOpen, setIsStrategicConsultModalOpen] =
      useState<boolean>(false);
  return (
    <div>
      <MaintenanceAndSupportHero />
      <TrustBar />
      <Packages />
      <WhatWeMaintain />
      <CTA
        title="Keep Your Systems Running Without the Downtime"
        description="Whether it's a custom-coded website, iOS/Android app, or production server — we handle the bug fixes, security patches, backups, and 24/7 monitoring so your team can focus on shipping."
        primaryButton={{
          label: "Request a Free Maintenance Audit",
          onClick: () => setIsStrategicConsultModalOpen(true),
          variant: "primary",
        }}
        backgroundImage={IMAGES.ctaBg9}
      />
      <MaintenanceAndSupportFaq/>



       <StrategicConsultModal
        isModalOpen={isStrategicConsultModalOpen}
        setIsModalOpen={setIsStrategicConsultModalOpen}
        showServiceContext={false}
      />
    </div>
  );
};

export default MaintenanceAndSupport;
