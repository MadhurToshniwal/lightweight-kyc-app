import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card.tsx";
import { Button } from "@/components/ui/button.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import { Progress } from "@/components/ui/progress.tsx";
import { 
  ArrowLeft, 
  Smartphone, 
  Shield, 
  CheckCircle2,
  ExternalLink,
  RefreshCw,
  FileText,
  Download,
  Lock,
  Zap,
  Globe
} from "lucide-react";

export default function DigilockerAuth() {
  const navigate = useNavigate();
  const [step, setStep] = useState<"auth" | "loading" | "documents" | "select" | "success">("auth");
  const [authProgress, setAuthProgress] = useState(0);
  const [selectedDocs, setSelectedDocs] = useState<string[]>([]);

  const availableDocuments = [
    {
      id: "aadhaar",
      name: "आधार कार्ड",
      subtitle: "Aadhaar Card",
      issuer: "UIDAI",
      status: "verified",
      icon: <FileText className="size-6 text-blue-600" />
    },
    {
      id: "pan", 
      name: "PAN कार्ड",
      subtitle: "PAN Card",
      issuer: "Income Tax Department",
      status: "verified", 
      icon: <FileText className="size-6 text-green-600" />
    },
    {
      id: "dl",
      name: "ड्राइविंग लाइसेंस", 
      subtitle: "Driving License",
      issuer: "RTO",
      status: "verified",
      icon: <FileText className="size-6 text-orange-600" />
    },
    {
      id: "passport",
      name: "पासपोर्ट",
      subtitle: "Passport", 
      issuer: "MEA",
      status: "verified",
      icon: <FileText className="size-6 text-purple-600" />
    }
  ];

  // Simulate authentication flow
  useEffect(() => {
    if (step === "loading") {
      const timer = setInterval(() => {
        setAuthProgress(prev => {
          if (prev >= 100) {
            clearInterval(timer);
            setStep("documents");
            return 100;
          }
          return prev + 10;
        });
      }, 300);

      return () => clearInterval(timer);
    }
  }, [step]);

  const handleDigilockerAuth = () => {
    setStep("loading");
    setAuthProgress(0);
  };

  const toggleDocumentSelection = (docId: string) => {
    setSelectedDocs(prev => 
      prev.includes(docId) 
        ? prev.filter(id => id !== docId)
        : [...prev, docId]
    );
  };

  const proceedWithSelectedDocs = () => {
    setStep("success");
    setTimeout(() => navigate("/success"), 2000);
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
          <span className="text-xs">88%</span>
          <div className="w-6 h-3 border border-white rounded-sm">
            <div className="w-5/6 h-full bg-green-500 rounded-sm"></div>
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 px-6 py-4">
        <div className="flex items-center gap-4 mb-4">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => navigate("/kyc-methods")}
            className="text-white hover:bg-white/20 p-2"
          >
            <ArrowLeft className="size-5" />
          </Button>
          <div>
            <h1 className="text-xl font-bold text-white">डिजीलॉकर सत्यापन</h1>
            <p className="text-blue-100 text-sm">DigiLocker Verification</p>
          </div>
        </div>
        
        <div className="space-y-2">
          <div className="flex justify-between text-white text-sm">
            <span>प्रगति / Progress</span>
            <span>60%</span>
          </div>
          <Progress value={60} className="h-2 bg-white/20" />
        </div>
      </div>

      <div className="px-6 py-6 space-y-6">
        {step === "auth" && (
          <>
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6 text-center">
                <div className="w-20 h-20 mx-auto bg-gradient-to-br from-blue-500 to-indigo-600 rounded-3xl flex items-center justify-center mb-4">
                  <Smartphone className="size-10 text-white" />
                </div>
                
                <h2 className="text-xl font-bold text-gray-900 mb-2">
                  डिजीलॉकर से कनेक्ट करें
                </h2>
                <p className="text-gray-600 mb-6">
                  Access your government-verified digital documents instantly
                </p>

                <div className="space-y-4 text-left">
                  <h3 className="font-semibold text-gray-900">फायदे / Benefits:</h3>
                  
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                        <Zap className="size-4 text-green-600" />
                      </div>
                      <span className="text-sm text-gray-700">तुरंत सत्यापन / Instant verification</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Shield className="size-4 text-blue-600" />
                      </div>
                      <span className="text-sm text-gray-700">100% सुरक्षित / 100% secure</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                        <Globe className="size-4 text-purple-600" />
                      </div>
                      <span className="text-sm text-gray-700">सरकारी प्रमाणित / Government verified</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Button 
              onClick={handleDigilockerAuth}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-700 py-6 rounded-2xl text-lg font-semibold"
            >
              <ExternalLink className="size-6 mr-3" />
              डिजीलॉकर से लॉगिन करें / Login with DigiLocker
            </Button>

            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4">
              <div className="flex items-start gap-3">
                <Lock className="size-5 text-blue-600 mt-0.5" />
                <div>
                  <h3 className="font-medium text-blue-900 mb-1">सुरक्षा गारंटी</h3>
                  <p className="text-sm text-blue-800">
                    आपका डेटा केवल सत्यापन के लिए उपयोग होगा। कोई स्टोरेज नहीं।
                  </p>
                </div>
              </div>
            </div>
          </>
        )}

        {step === "loading" && (
          <>
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6 text-center">
                <div className="w-20 h-20 mx-auto bg-gradient-to-br from-purple-500 to-purple-600 rounded-3xl flex items-center justify-center mb-4">
                  <RefreshCw className="size-10 text-white animate-spin" />
                </div>
                
                <h2 className="text-xl font-bold text-gray-900 mb-2">
                  डिजीलॉकर से कनेक्ट हो रहे हैं
                </h2>
                <p className="text-gray-600 mb-6">
                  Connecting to DigiLocker servers...
                </p>

                <div className="space-y-4">
                  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-blue-500 to-purple-600 transition-all duration-300"
                      style={{ width: `${authProgress}%` }}
                    ></div>
                  </div>
                  
                  <div className="text-sm text-gray-600">
                    {authProgress < 30 && "Authenticating with DigiLocker..."}
                    {authProgress >= 30 && authProgress < 60 && "Verifying credentials..."}
                    {authProgress >= 60 && authProgress < 90 && "Fetching documents..."}
                    {authProgress >= 90 && "Almost done..."}
                  </div>
                </div>
              </CardContent>
            </Card>
          </>
        )}

        {step === "documents" && (
          <>
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center">
                    <CheckCircle2 className="size-6 text-green-600" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-gray-900">कनेक्शन सफल!</h2>
                    <p className="text-sm text-gray-600">DigiLocker connected successfully</p>
                  </div>
                </div>
                
                <div className="bg-green-50 border border-green-200 rounded-xl p-3">
                  <p className="text-sm text-green-800">
                    आपके {availableDocuments.length} दस्तावेज़ मिले / Found {availableDocuments.length} documents
                  </p>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-3">
              <h3 className="font-semibold text-gray-900">
                उपलब्ध दस्तावेज़ / Available Documents
              </h3>
              
              {availableDocuments.map((doc) => (
                <Card 
                  key={doc.id}
                  className={`border-2 cursor-pointer transition-all duration-200 ${
                    selectedDocs.includes(doc.id) 
                      ? "border-blue-500 bg-blue-50" 
                      : "border-gray-200 hover:border-blue-300"
                  }`}
                  onClick={() => toggleDocumentSelection(doc.id)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center">
                        {doc.icon}
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-gray-900">{doc.name}</h3>
                          <Badge variant="secondary" className="bg-green-100 text-green-800 text-xs">
                            ✓ Verified
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-500">{doc.subtitle}</p>
                        <p className="text-xs text-gray-400">Issued by: {doc.issuer}</p>
                      </div>

                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        selectedDocs.includes(doc.id)
                          ? "border-blue-500 bg-blue-500"
                          : "border-gray-300"
                      }`}>
                        {selectedDocs.includes(doc.id) && (
                          <CheckCircle2 className="size-4 text-white" />
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Button 
              onClick={() => setStep("select")}
              disabled={selectedDocs.length === 0}
              className="w-full bg-gradient-to-r from-green-600 to-green-700 disabled:from-gray-400 disabled:to-gray-500 py-6 rounded-2xl text-lg font-semibold"
            >
              <Download className="size-6 mr-3" />
              चुने गए डॉक्यूमेंट्स उपयोग करें / Use Selected Documents
            </Button>
          </>
        )}

        {step === "select" && (
          <>
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6 text-center">
                <div className="w-20 h-20 mx-auto bg-gradient-to-br from-green-500 to-green-600 rounded-3xl flex items-center justify-center mb-4">
                  <CheckCircle2 className="size-10 text-white" />
                </div>
                
                <h2 className="text-xl font-bold text-gray-900 mb-2">
                  डॉक्यूमेंट्स प्राप्त किए गए
                </h2>
                <p className="text-gray-600 mb-6">
                  Documents retrieved and verified from DigiLocker
                </p>

                <div className="space-y-3 text-left">
                  {selectedDocs.map(docId => {
                    const doc = availableDocuments.find(d => d.id === docId);
                    return doc ? (
                      <div key={docId} className="flex items-center gap-3 p-3 bg-green-50 rounded-xl">
                        {doc.icon}
                        <span className="font-medium text-gray-900">{doc.name}</span>
                        <CheckCircle2 className="size-4 text-green-600 ml-auto" />
                      </div>
                    ) : null;
                  })}
                </div>
              </CardContent>
            </Card>

            <Button 
              onClick={proceedWithSelectedDocs}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-700 py-6 rounded-2xl text-lg font-semibold"
            >
              <Zap className="size-6 mr-3" />
              KYC पूरा करें / Complete KYC
            </Button>
          </>
        )}

        {step === "success" && (
          <>
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6 text-center">
                <div className="w-20 h-20 mx-auto bg-gradient-to-br from-green-500 to-green-600 rounded-3xl flex items-center justify-center mb-4">
                  <CheckCircle2 className="size-10 text-white" />
                </div>
                
                <h2 className="text-xl font-bold text-gray-900 mb-2">
                  डिजीलॉकर सत्यापन पूरा!
                </h2>
                <p className="text-gray-600 mb-6">
                  DigiLocker verification completed successfully
                </p>

                <div className="space-y-4">
                  <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                    <h3 className="font-semibold text-green-900 mb-2">सत्यापन पूरा</h3>
                    <p className="text-sm text-green-800">
                      सभी डॉक्यूमेंट्स सफलतापूर्वक वेरिफाई हो गए हैं। आप अब आगे बढ़ सकते हैं।
                    </p>
                  </div>

                  <div className="flex items-center justify-center gap-2">
                    <RefreshCw className="size-4 animate-spin text-blue-600" />
                    <span className="text-sm text-gray-600">Redirecting to success page...</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}