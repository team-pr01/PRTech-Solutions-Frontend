import { useNavigate } from "react-router-dom";
import MaintenanceAndSupportHero from "../../../components/MaintenanceAndSupportPage/MaintenanceAndSupportHero/MaintenanceAndSupportHero";
import Packages from "../../../components/MaintenanceAndSupportPage/Packages/Packages";
import TrustBar from "../../../components/MaintenanceAndSupportPage/TrustBar/TrustBar";
import WhatWeMaintain from "../../../components/MaintenanceAndSupportPage/WhatWeMaintain/WhatWeMaintain";
import CTA from "../../../components/Reusable/CTA/CTA";
import { IMAGES } from "../../../assets";
import MaintenanceAndSupportFaq from "../../../components/MaintenanceAndSupportPage/MaintenanceAndSupportFaq/MaintenanceAndSupportFaq";

const MaintenanceAndSupport = () => {
  const navigate = useNavigate();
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
          onClick: () => navigate("/contact-us"),
          variant: "primary",
        }}
        backgroundImage={IMAGES.ctaBg9}
      />
      <MaintenanceAndSupportFaq/>
    </div>
  );
};

export default MaintenanceAndSupport;
