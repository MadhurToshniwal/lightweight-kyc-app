import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card.tsx";
import { Button } from "@/components/ui/button.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import { 
  Shield, 
  Smartphone, 
  Users, 
  Zap, 
  CheckCircle2, 
  Globe,
  Mic,
  Camera,
  FileText,
  ArrowRight
} from "lucide-react";

export default function Index() {
  const navigate = useNavigate();
  const [selectedLanguage, setSelectedLanguage] = useState("hi");

  const languages = [
    { code: "hi", name: "हिंदी", flag: "🇮🇳" },
    { code: "en", name: "English", flag: "🇬🇧" },
    { code: "mr", name: "मराठी", flag: "🇮🇳" },
    { code: "ta", name: "தமிழ்", flag: "🇮🇳" }
  ];

  const features = [
    {
      icon: <Shield className="size-6 text-blue-600" />,
      title: "सुरक्षित वेरिफिकेशन",
      subtitle: "Secure Verification",
      description: "बैंक-ग्रेड सिक्यूरिटी के साथ"
    },
    {
      icon: <Mic className="size-6 text-green-600" />,
      title: "आवाज़ सहायता",
      subtitle: "Voice Guidance", 
      description: "बोलकर KYC पूरा करें"
    },
    {
      icon: <Camera className="size-6 text-purple-600" />,
      title: "स्मार्ट कैमरा",
      subtitle: "Smart Camera",
      description: "AI के साथ डॉक्यूमेंट स्कैन"
    },
    {
      icon: <Zap className="size-6 text-orange-600" />,
      title: "तुरंत वेरिफाई",
      subtitle: "Instant Verify",
      description: "2 मिनट में KYC पूरा"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Mobile Status Bar Mockup */}
      <div className="bg-black text-white text-sm flex justify-between items-center px-6 py-2">
        <span>9:41</span>
        <div className="flex items-center gap-1">
          <div className="size-1 bg-white rounded-full"></div>
          <div className="size-1 bg-white rounded-full"></div>
          <div className="size-1 bg-white rounded-full"></div>
        </div>
        <div className="flex items-center gap-1">
          <span className="text-xs">100%</span>
          <div className="w-6 h-3 border border-white rounded-sm">
            <div className="w-full h-full bg-green-500 rounded-sm"></div>
          </div>
        </div>
      </div>

      {/* App Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 px-6 py-4 shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">भारत KYC</h1>
            <p className="text-blue-100 text-sm">Simplified Digital Identity</p>
          </div>
          <Badge variant="secondary" className="bg-white/20 text-white border-none">
            <Globe className="size-3 mr-1" />
            Bharat Ready
          </Badge>
        </div>
      </div>

      {/* Language Selection */}
      <div className="px-6 py-4 bg-white border-b">
        <p className="text-sm text-gray-600 mb-2">भाषा चुनें / Choose Language</p>
        <div className="flex gap-2 overflow-x-auto">
          {languages.map((lang) => (
            <Button
              key={lang.code}
              variant={selectedLanguage === lang.code ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedLanguage(lang.code)}
              className="whitespace-nowrap"
            >
              <span className="mr-1">{lang.flag}</span>
              {lang.name}
            </Button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="px-6 py-6 space-y-6">
        {/* Hero Section */}
        <div className="text-center space-y-4">
          <div className="relative mx-auto w-24 h-24 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-3xl flex items-center justify-center shadow-xl">
            <Shield className="size-12 text-white" />
            <div className="absolute -top-2 -right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
              <CheckCircle2 className="size-5 text-white" />
            </div>
          </div>
          
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              {selectedLanguage === "hi" ? "आसान KYC वेरिफिकेशन" : "Easy KYC Verification"}
            </h2>
            <p className="text-gray-600">
              {selectedLanguage === "hi" 
                ? "सिर्फ 2 मिनट में अपना डिजिटल आईडी बनाएं" 
                : "Create your digital identity in just 2 minutes"
              }
            </p>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-2 gap-4">
          {features.map((feature, index) => (
            <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-4 text-center space-y-3">
                <div className="mx-auto w-12 h-12 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl flex items-center justify-center">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 text-sm">{feature.title}</h3>
                  <p className="text-xs text-gray-500 mb-1">{feature.subtitle}</p>
                  <p className="text-xs text-gray-600">{feature.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Connection Status */}
        <div className="bg-green-50 border border-green-200 rounded-2xl p-4">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <div>
              <p className="text-sm font-medium text-green-800">
                {selectedLanguage === "hi" ? "इंटरनेट कनेक्शन अच्छा है" : "Good Internet Connection"}
              </p>
              <p className="text-xs text-green-600">
                {selectedLanguage === "hi" ? "ऑफलाइन मोड भी उपलब्ध" : "Offline mode also available"}
              </p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-3">
          <h3 className="font-semibold text-gray-900">
            {selectedLanguage === "hi" ? "KYC शुरू करें" : "Start KYC"}
          </h3>
          
          <Button 
            onClick={() => navigate("/kyc-methods")}
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white py-6 rounded-2xl text-lg font-semibold shadow-lg"
          >
            <div className="flex items-center justify-between w-full">
              <div className="flex items-center gap-3">
                <FileText className="size-6" />
                <div className="text-left">
                  <p>{selectedLanguage === "hi" ? "नया KYC शुरू करें" : "Start New KYC"}</p>
                  <p className="text-sm text-blue-100 font-normal">
                    {selectedLanguage === "hi" ? "आधार, PAN या डिजीलॉकर से" : "Aadhaar, PAN or DigiLocker"}
                  </p>
                </div>
              </div>
              <ArrowRight className="size-6" />
            </div>
          </Button>

          <Button 
            variant="outline"
            onClick={() => navigate("/resume-kyc")}
            className="w-full py-6 rounded-2xl text-lg border-2 border-gray-200 hover:border-blue-300"
          >
            <div className="flex items-center justify-center gap-3">
              <Smartphone className="size-5" />
              <span>{selectedLanguage === "hi" ? "रुका हुआ KYC जारी रखें" : "Resume Saved KYC"}</span>
            </div>
          </Button>
        </div>

        {/* Trust Indicators */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                <Users className="size-5 text-green-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-900">1.2 करोड़+ भारतीय</p>
                <p className="text-sm text-gray-500">पहले से ही वेरिफाई हैं</p>
              </div>
            </div>
            <Badge variant="secondary" className="bg-green-100 text-green-800 border-green-200">
              ✓ Trusted
            </Badge>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-lg border-t px-6 py-4">
        <div className="flex justify-center">
          <div className="w-32 h-1 bg-gray-300 rounded-full"></div>
        </div>
      </div>
    </div>
  );
}