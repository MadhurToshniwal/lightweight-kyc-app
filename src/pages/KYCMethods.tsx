import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card.tsx";
import { Button } from "@/components/ui/button.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import { Progress } from "@/components/ui/progress.tsx";
import { 
  ArrowLeft, 
  CreditCard, 
  FileText, 
  Smartphone, 
  Camera,
  Clock,
  Shield,
  Zap,
  ChevronRight,
  Wifi,
  WifiOff
} from "lucide-react";

type KYCMethod = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: React.ReactNode;
  time: string;
  accuracy: string;
  recommended: boolean;
  offline: boolean;
  route: string;
};

export default function KYCMethods() {
  const navigate = useNavigate();
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null);
  const [isOffline, setIsOffline] = useState(false);

  const kycMethods: KYCMethod[] = [
    {
      id: "aadhaar",
      title: "आधार कार्ड",
      subtitle: "Aadhaar Card",
      description: "OTP + बायोमेट्रिक वेरिफिकेशन",
      icon: <CreditCard className="size-8 text-blue-600" />,
      time: "2 मिनट",
      accuracy: "99.8%",
      recommended: true,
      offline: true,
      route: "/document-capture?type=aadhaar"
    },
    {
      id: "pan",
      title: "PAN कार्ड", 
      subtitle: "PAN Card",
      description: "तस्वीर + डेटा वेरिफिकेशन",
      icon: <FileText className="size-8 text-green-600" />,
      time: "3 मिनट",
      accuracy: "95.2%",
      recommended: false,
      offline: true,
      route: "/document-capture?type=pan"
    },
    {
      id: "digilocker",
      title: "डिजीलॉकर",
      subtitle: "DigiLocker",
      description: "सरकारी डिजिटल दस्तावेज़",
      icon: <Smartphone className="size-8 text-purple-600" />,
      time: "1 मिनट",
      accuracy: "100%",
      recommended: true,
      offline: false,
      route: "/digilocker-auth"
    },
    {
      id: "driving",
      title: "ड्राइविंग लाइसेंस",
      subtitle: "Driving License",
      description: "DL नंबर + फोटो वेरिफिकेशन",
      icon: <Camera className="size-8 text-orange-600" />,
      time: "4 मिनट",
      accuracy: "92.5%",
      recommended: false,
      offline: true,
      route: "/document-capture?type=dl"
    }
  ];

  const handleMethodSelect = (method: KYCMethod) => {
    if (isOffline && !method.offline) {
      return;
    }
    setSelectedMethod(method.id);
    setTimeout(() => navigate(method.route), 300);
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
          {isOffline ? <WifiOff className="size-4 text-red-400" /> : <Wifi className="size-4 text-white" />}
          <span className="text-xs">85%</span>
          <div className="w-6 h-3 border border-white rounded-sm">
            <div className="w-4/5 h-full bg-yellow-500 rounded-sm"></div>
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 px-6 py-4">
        <div className="flex items-center gap-4 mb-4">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => navigate("/")}
            className="text-white hover:bg-white/20 p-2"
          >
            <ArrowLeft className="size-5" />
          </Button>
          <div>
            <h1 className="text-xl font-bold text-white">वेरिफिकेशन मेथड चुनें</h1>
            <p className="text-blue-100 text-sm">Choose Verification Method</p>
          </div>
        </div>
        
        {/* Progress */}
        <div className="space-y-2">
          <div className="flex justify-between text-white text-sm">
            <span>प्रगति / Progress</span>
            <span>25%</span>
          </div>
          <Progress value={25} className="h-2 bg-white/20" />
        </div>
      </div>

      {/* Connection Status */}
      <div className="px-6 py-3">
        <div className={`flex items-center gap-3 p-3 rounded-xl ${
          isOffline ? "bg-orange-50 border border-orange-200" : "bg-green-50 border border-green-200"
        }`}>
          <div className={`w-3 h-3 rounded-full ${
            isOffline ? "bg-orange-500" : "bg-green-500 animate-pulse"
          }`}></div>
          <div>
            <p className={`text-sm font-medium ${
              isOffline ? "text-orange-800" : "text-green-800"
            }`}>
              {isOffline ? "ऑफलाइन मोड / Offline Mode" : "ऑनलाइन / Online"}
            </p>
            <p className={`text-xs ${
              isOffline ? "text-orange-600" : "text-green-600"  
            }`}>
              {isOffline ? "कुछ सेवाएं सीमित हैं" : "सभी सेवाएं उपलब्ध हैं"}
            </p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsOffline(!isOffline)}
            className="ml-auto text-xs"
          >
            {isOffline ? "Retry" : "Test Offline"}
          </Button>
        </div>
      </div>

      {/* KYC Methods */}
      <div className="px-6 space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">
            पहचान दस्तावेज़ / Identity Documents
          </h2>
          <p className="text-sm text-gray-600">
            कोई भी एक मेथड चुनें / Choose any one method
          </p>
        </div>

        <div className="space-y-3">
          {kycMethods.map((method) => {
            const isDisabled = isOffline && !method.offline;
            const isSelected = selectedMethod === method.id;
            
            return (
              <Card 
                key={method.id} 
                className={`border-2 transition-all duration-300 cursor-pointer ${
                  isSelected 
                    ? "border-blue-500 shadow-lg scale-[1.02]" 
                    : isDisabled
                    ? "border-gray-200 opacity-50"
                    : "border-gray-200 hover:border-blue-300 hover:shadow-md"
                }`}
                onClick={() => !isDisabled && handleMethodSelect(method)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    {/* Icon */}
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${
                      isDisabled ? "bg-gray-100" : "bg-gradient-to-br from-gray-50 to-gray-100"
                    }`}>
                      {method.icon}
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold text-gray-900">{method.title}</h3>
                            {method.recommended && (
                              <Badge variant="secondary" className="bg-green-100 text-green-800 text-xs">
                                सुझाया गया
                              </Badge>
                            )}
                            {isOffline && !method.offline && (
                              <Badge variant="secondary" className="bg-red-100 text-red-800 text-xs">
                                Online Only
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-gray-500 mb-1">{method.subtitle}</p>
                          <p className="text-xs text-gray-600">{method.description}</p>
                        </div>
                        
                        {!isDisabled && (
                          <ChevronRight className={`size-5 text-gray-400 transition-transform ${
                            isSelected ? "rotate-90" : ""
                          }`} />
                        )}
                      </div>

                      {/* Metrics */}
                      <div className="flex items-center gap-4 mt-3 pt-3 border-t border-gray-100">
                        <div className="flex items-center gap-1">
                          <Clock className="size-4 text-gray-400" />
                          <span className="text-xs text-gray-600">{method.time}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Shield className="size-4 text-gray-400" />
                          <span className="text-xs text-gray-600">{method.accuracy}</span>
                        </div>
                        {method.offline && (
                          <div className="flex items-center gap-1">
                            <Zap className="size-4 text-green-500" />
                            <span className="text-xs text-green-600">Offline Ready</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Help Section */}
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 mt-6">
          <h3 className="font-semibold text-blue-900 mb-2">
            मदद चाहिए? / Need Help?
          </h3>
          <p className="text-sm text-blue-800 mb-3">
            कोई भी दस्तावेज़ नहीं है? आवाज़ सहायता के लिए माइक दबाएं
          </p>
          <Button 
            variant="outline" 
            className="w-full"
          >
            🎤 आवाज़ सहायता शुरू करें / Start Voice Help
          </Button>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-lg border-t px-6 py-4">
        <div className="flex justify-center mb-2">
          <div className="w-32 h-1 bg-gray-300 rounded-full"></div>
        </div>
      </div>
    </div>
  );
}