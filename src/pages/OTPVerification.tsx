import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card.tsx";
import { Button } from "@/components/ui/button.tsx";
import { Input } from "@/components/ui/input.tsx";
import { Progress } from "@/components/ui/progress.tsx";
import { 
  ArrowLeft, 
  Smartphone, 
  Clock, 
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  MessageSquare,
  Shield,
  Fingerprint
} from "lucide-react";

export default function OTPVerification() {
  const navigate = useNavigate();
  const [step, setStep] = useState<"phone" | "otp" | "biometric">("phone");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [timeLeft, setTimeLeft] = useState(30);
  const [isResending, setIsResending] = useState(false);
  const [biometricStep, setBiometricStep] = useState<"fingerprint" | "success">("fingerprint");
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Timer for OTP resend
  useEffect(() => {
    if (step === "otp" && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [timeLeft, step]);

  const handlePhoneSubmit = () => {
    if (phoneNumber.length === 10) {
      setStep("otp");
      setTimeLeft(30);
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length <= 1 && /^\d*$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      // Auto-focus next input
      if (value && index < 5) {
        inputRefs.current[index + 1]?.focus();
      }
      
      // Auto-submit when all digits entered
      if (newOtp.every(digit => digit !== "") && newOtp.join("") === "123456") {
        setTimeout(() => setStep("biometric"), 500);
      }
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const resendOtp = () => {
    setIsResending(true);
    setTimeout(() => {
      setOtp(["", "", "", "", "", ""]);
      setTimeLeft(30);
      setIsResending(false);
      inputRefs.current[0]?.focus();
    }, 1000);
  };

  const handleBiometricAuth = () => {
    setBiometricStep("success");
    setTimeout(() => navigate("/face-verification"), 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Mobile Status Bar */}
      <div className="bg-black text-white text-sm flex justify-between items-center px-6 py-2">
        <span>9:41</span>
        <div className="flex items-center gap-1">
          <div className="size-1 bg-white rounded-full"></div>
          <div className="size-1 bg-white rounded-full"></div>
          <div className="size-1 bg-white rounded-full"></div>
        </div>
        <div className="flex items-center gap-1">
          <span className="text-xs">79%</span>
          <div className="w-6 h-3 border border-white rounded-sm">
            <div className="w-4/5 h-full bg-orange-500 rounded-sm"></div>
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 px-6 py-4">
        <div className="flex items-center gap-4 mb-4">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => navigate("/document-capture")}
            className="text-white hover:bg-white/20 p-2"
          >
            <ArrowLeft className="size-5" />
          </Button>
          <div>
            <h1 className="text-xl font-bold text-white">
              {step === "phone" && "फोन नंबर सत्यापन"}
              {step === "otp" && "OTP सत्यापन"}
              {step === "biometric" && "बायोमेट्रिक सत्यापन"}
            </h1>
            <p className="text-blue-100 text-sm">
              {step === "phone" && "Phone Number Verification"}
              {step === "otp" && "OTP Verification"}  
              {step === "biometric" && "Biometric Verification"}
            </p>
          </div>
        </div>
        
        <div className="space-y-2">
          <div className="flex justify-between text-white text-sm">
            <span>प्रगति / Progress</span>
            <span>75%</span>
          </div>
          <Progress value={75} className="h-2 bg-white/20" />
        </div>
      </div>

      <div className="px-6 py-6 space-y-6">
        {step === "phone" && (
          <>
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6 text-center">
                <div className="w-20 h-20 mx-auto bg-gradient-to-br from-green-500 to-green-600 rounded-3xl flex items-center justify-center mb-4">
                  <Smartphone className="size-10 text-white" />
                </div>
                
                <h2 className="text-xl font-bold text-gray-900 mb-2">
                  आधार से जुड़ा मोबाइल नंबर
                </h2>
                <p className="text-gray-600 mb-6">
                  Enter your Aadhaar registered mobile number
                </p>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2 text-left">
                      मोबाइल नंबर / Mobile Number
                    </label>
                    <div className="flex">
                      <span className="inline-flex items-center px-3 rounded-l-xl border border-r-0 border-gray-300 bg-gray-50 text-gray-500 text-sm">
                        +91
                      </span>
                      <Input
                        type="tel"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, "").slice(0, 10))}
                        placeholder="9876543210"
                        className="rounded-l-none rounded-r-xl border-l-0 text-lg"
                        maxLength={10}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Button 
              onClick={handlePhoneSubmit}
              disabled={phoneNumber.length !== 10}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-700 disabled:from-gray-400 disabled:to-gray-500 py-6 rounded-2xl text-lg font-semibold"
            >
              <MessageSquare className="size-6 mr-3" />
              OTP भेजें / Send OTP
            </Button>

            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4">
              <div className="flex items-start gap-3">
                <Shield className="size-5 text-blue-600 mt-0.5" />
                <div>
                  <h3 className="font-medium text-blue-900 mb-1">सुरक्षा नोट</h3>
                  <p className="text-sm text-blue-800">
                    OTP केवल आधार में रजिस्टर्ड नंबर पर ही आएगा। यह UIDAI द्वारा सत्यापित है।
                  </p>
                </div>
              </div>
            </div>
          </>
        )}

        {step === "otp" && (
          <>
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6 text-center">
                <div className="w-20 h-20 mx-auto bg-gradient-to-br from-purple-500 to-purple-600 rounded-3xl flex items-center justify-center mb-4">
                  <MessageSquare className="size-10 text-white" />
                </div>
                
                <h2 className="text-xl font-bold text-gray-900 mb-2">
                  OTP दर्ज करें
                </h2>
                <p className="text-gray-600 mb-6">
                  6-digit code sent to +91-{phoneNumber?.slice(0,5)}***{phoneNumber?.slice(8)}
                </p>

                {/* OTP Input */}
                <div className="flex justify-center gap-3 mb-6">
                  {otp.map((digit, index) => (
                    <Input
                      key={index}
                      ref={(el) => {
                        inputRefs.current[index] = el;
                      }}
                      type="text"
                      inputMode="numeric"
                      value={digit}
                      onChange={(e) => handleOtpChange(index, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(index, e)}
                      className="w-12 h-12 text-center text-xl font-bold rounded-xl border-2"
                      maxLength={1}
                    />
                  ))}
                </div>

                {/* Timer */}
                <div className="flex items-center justify-center gap-2 mb-4">
                  <Clock className="size-4 text-gray-500" />
                  <span className="text-sm text-gray-600">
                    {timeLeft > 0 ? `${timeLeft} सेकंड में रीसेंड करें` : "अब रीसेंड कर सकते हैं"}
                  </span>
                </div>

                {timeLeft === 0 && (
                  <Button
                    variant="outline"
                    onClick={resendOtp}
                    disabled={isResending}
                    className="mb-4"
                  >
                    {isResending ? (
                      <>
                        <RefreshCw className="size-4 mr-2 animate-spin" />
                        भेजा जा रहा है...
                      </>
                    ) : (
                      "OTP दोबारा भेजें / Resend OTP"
                    )}
                  </Button>
                )}
              </CardContent>
            </Card>

            <div className="bg-orange-50 border border-orange-200 rounded-2xl p-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="size-5 text-orange-600 mt-0.5" />
                <div>
                  <h3 className="font-medium text-orange-900 mb-1">टेस्ट मोड</h3>
                  <p className="text-sm text-orange-800">
                    डेमो के लिए OTP: <span className="font-mono font-bold">123456</span> का उपयोग करें
                  </p>
                </div>
              </div>
            </div>
          </>
        )}

        {step === "biometric" && (
          <>
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6 text-center">
                <div className={`w-20 h-20 mx-auto rounded-3xl flex items-center justify-center mb-4 transition-colors ${
                  biometricStep === "success" 
                    ? "bg-gradient-to-br from-green-500 to-green-600" 
                    : "bg-gradient-to-br from-orange-500 to-orange-600"
                }`}>
                  {biometricStep === "success" ? (
                    <CheckCircle2 className="size-10 text-white" />
                  ) : (
                    <Fingerprint className="size-10 text-white" />
                  )}
                </div>
                
                <h2 className="text-xl font-bold text-gray-900 mb-2">
                  {biometricStep === "success" ? "सत्यापन सफल!" : "बायोमेट्रिक सत्यापन"}
                </h2>
                <p className="text-gray-600 mb-6">
                  {biometricStep === "success" 
                    ? "Biometric verification completed successfully" 
                    : "Place your finger on the sensor for verification"
                  }
                </p>

                {biometricStep === "fingerprint" && (
                  <div className="relative mb-6">
                    <div className="w-32 h-32 mx-auto border-4 border-dashed border-orange-300 rounded-full flex items-center justify-center">
                      <Fingerprint className="size-16 text-orange-500 animate-pulse" />
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-40 h-40 border-2 border-orange-200 rounded-full animate-ping opacity-20"></div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {biometricStep === "fingerprint" && (
              <Button 
                onClick={handleBiometricAuth}
                className="w-full bg-gradient-to-r from-orange-600 to-orange-700 py-6 rounded-2xl text-lg font-semibold"
              >
                <Fingerprint className="size-6 mr-3" />
                फिंगरप्रिंट स्कैन करें / Scan Fingerprint
              </Button>
            )}

            <div className="bg-green-50 border border-green-200 rounded-2xl p-4">
              <div className="flex items-start gap-3">
                <Shield className="size-5 text-green-600 mt-0.5" />
                <div>
                  <h3 className="font-medium text-green-900 mb-1">आधार बायोमेट्रिक</h3>
                  <p className="text-sm text-green-800">
                    यह आपकी फिंगरप्रिंट को UIDAI डेटाबेस से मैच करता है। पूरी तरह सुरक्षित।
                  </p>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}