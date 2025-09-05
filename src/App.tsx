import { BrowserRouter, Route, Routes } from "react-router-dom";

import { DefaultProviders } from "./components/providers/default.tsx";
import Index from "./pages/Index.tsx";
import KYCMethods from "./pages/KYCMethods.tsx";
import DocumentCapture from "./pages/DocumentCapture.tsx";
import FaceVerification from "./pages/FaceVerification.tsx";
import OTPVerification from "./pages/OTPVerification.tsx";
import DigilockerAuth from "./pages/DigilockerAuth.tsx";
import SuccessPage from "./pages/SuccessPage.tsx";
import NotFound from "./pages/NotFound.tsx";

export default function App() {
  return (
    <DefaultProviders>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/kyc-methods" element={<KYCMethods />} />
          <Route path="/document-capture" element={<DocumentCapture />} />
          <Route path="/face-verification" element={<FaceVerification />} />
          <Route path="/otp-verification" element={<OTPVerification />} />
          <Route path="/digilocker-auth" element={<DigilockerAuth />} />
          <Route path="/success" element={<SuccessPage />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </DefaultProviders>
  );
}