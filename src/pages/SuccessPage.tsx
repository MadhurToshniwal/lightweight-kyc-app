import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card.tsx";
import { Button } from "@/components/ui/button.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import { 
  CheckCircle2, 
  Download,
  Share2,
  Home,
  Shield,
  Clock,
  Star,
  Trophy,
  Sparkles,
  Copy,
  QrCode,
  ExternalLink
} from "lucide-react";

export default function SuccessPage() {
  const navigate = useNavigate();
  const [showCelebration, setShowCelebration] = useState(true);
  const [kycId] = useState("KYC" + Date.now().toString().slice(-8));
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowCelebration(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  const handleCopyId = () => {
    navigator.clipboard.writeText(kycId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const kycDetails = {
    completedAt: new Date().toLocaleDateString('hi-IN'),
    timeElapsed: "2 मिनट 35 सेकंड",
    verificationLevel: "Level 3 (Highest)",
    documentsVerified: 3,
    biometricMatch: "98.7%"
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 relative overflow-hidden">
      {/* Celebration Animation */}
      {showCelebration && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-bounce"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${1 + Math.random()}s`
              }}
            >
              <Sparkles className="size-4 text-yellow-500" />
            </div>
          ))}
        </div>
      )}

      {/* Mobile Status Bar */}
      <div className="bg-black text-white text-sm flex justify-between items-center px-6 py-2 relative z-10">
        <span>9:41</span>
        <div className="flex items-center gap-1">
          <div className="size-1 bg-white rounded-full"></div>
          <div className="size-1 bg-white rounded-full"></div>
          <div className="size-1 bg-white rounded-full"></div>
        </div>
        <div className="flex items-center gap-1">
          <span className="text-xs">92%</span>
          <div className="w-6 h-3 border border-white rounded-sm">
            <div className="w-11/12 h-full bg-green-500 rounded-sm"></div>
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-700 px-6 py-6 relative z-10">
        <div className="text-center">
          <div className="w-24 h-24 mx-auto bg-white rounded-full flex items-center justify-center mb-4 shadow-lg">
            <Trophy className="size-12 text-yellow-500" />
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">बधाई हो! 🎉</h1>
          <p className="text-green-100">KYC Verification Completed Successfully!</p>
        </div>
      </div>

      <div className="px-6 py-6 space-y-6 relative z-10">
        {/* Success Card */}
        <Card className="border-0 shadow-xl bg-gradient-to-br from-white to-green-50">
          <CardContent className="p-6 text-center">
            <div className="relative mb-6">
              <div className="w-20 h-20 mx-auto bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center">
                <CheckCircle2 className="size-12 text-white" />
              </div>
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
                <Star className="size-5 text-white" />
              </div>
            </div>
            
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              सत्यापन पूरा!
            </h2>
            <p className="text-gray-600 mb-4">
              Your digital identity has been successfully verified
            </p>

            <div className="bg-green-100 border border-green-200 rounded-2xl p-4 mb-6">
              <div className="flex items-center justify-center gap-2">
                <QrCode className="size-5 text-green-700" />
                <span className="font-mono font-bold text-green-900">{kycId}</span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleCopyId}
                  className="p-1 h-auto"
                >
                  {copied ? (
                    <CheckCircle2 className="size-4 text-green-600" />
                  ) : (
                    <Copy className="size-4 text-gray-500" />
                  )}
                </Button>
              </div>
              <p className="text-xs text-green-700 mt-1">
                आपका KYC ID / Your KYC Reference ID
              </p>
            </div>

            {/* Verification Details */}
            <div className="space-y-3 text-left">
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-sm text-gray-600">सत्यापन स्तर</span>
                <Badge variant="secondary" className="bg-green-100 text-green-800">
                  {kycDetails.verificationLevel}
                </Badge>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-sm text-gray-600">समय लगा</span>
                <span className="text-sm font-medium text-gray-900">{kycDetails.timeElapsed}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-sm text-gray-600">दस्तावेज़ सत्यापित</span>
                <span className="text-sm font-medium text-gray-900">{kycDetails.documentsVerified}</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-sm text-gray-600">बायोमेट्रिक मैच</span>
                <span className="text-sm font-medium text-green-600">{kycDetails.biometricMatch}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Features Unlocked */}
        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Shield className="size-5 text-blue-600" />
              अब आप कर सकते हैं / Now You Can
            </h3>
            
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-xl">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <ExternalLink className="size-4 text-blue-600" />
                </div>
                <span className="text-sm text-gray-700">बैंक खाता खोलें / Open bank accounts</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-xl">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                  <Shield className="size-4 text-green-600" />
                </div>
                <span className="text-sm text-gray-700">डिजिटल सेवाएं एक्सेस करें / Access digital services</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-xl">
                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Star className="size-4 text-purple-600" />
                </div>
                <span className="text-sm text-gray-700">प्रीमियम फीचर्स / Premium features</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button 
            onClick={() => window.open('#', '_blank')}
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-700 py-6 rounded-2xl text-lg font-semibold"
          >
            <Download className="size-6 mr-3" />
            सर्टिफिकेट डाउनलोड करें / Download Certificate
          </Button>

          <Button 
            variant="outline"
            onClick={() => {
              const text = `मैंने अभी-अभी भारत KYC से अपना डिजिटल पहचान सत्यापन पूरा किया! 🎉 Reference: ${kycId}`;
              if (navigator.share) {
                navigator.share({ text });
              }
            }}
            className="w-full py-6 rounded-2xl text-lg border-2"
          >
            <Share2 className="size-6 mr-3" />
            शेयर करें / Share Achievement
          </Button>

          <Button 
            variant="ghost"
            onClick={() => navigate("/")}
            className="w-full py-6 rounded-2xl text-lg"
          >
            <Home className="size-6 mr-3" />
            होम पर वापस जाएं / Return to Home
          </Button>
        </div>

        {/* Rating Prompt */}
        <Card className="border-0 shadow-lg bg-gradient-to-r from-yellow-50 to-orange-50">
          <CardContent className="p-6 text-center">
            <h3 className="font-bold text-gray-900 mb-2">अनुभव कैसा रहा?</h3>
            <p className="text-sm text-gray-600 mb-4">How was your KYC experience?</p>
            
            <div className="flex justify-center gap-2 mb-4">
              {[1,2,3,4,5].map((star) => (
                <button key={star} className="p-1">
                  <Star className="size-8 text-yellow-400 hover:text-yellow-500 cursor-pointer hover:scale-110 transition-transform fill-current" />
                </button>
              ))}
            </div>
            
            <Button variant="outline" size="sm" className="text-sm">
              फीडबैक दें / Give Feedback
            </Button>
          </CardContent>
        </Card>

        {/* Security Note */}
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4">
          <div className="flex items-start gap-3">
            <Shield className="size-5 text-blue-600 mt-0.5" />
            <div>
              <h3 className="font-medium text-blue-900 mb-1">सुरक्षा सूचना</h3>
              <p className="text-sm text-blue-800">
                आपका KYC डेटा एन्क्रिप्टेड है और केवल आवश्यक सत्यापन के लिए उपयोग किया जाता है। 
                हमारे <span className="underline cursor-pointer">प्राइवेसी पॉलिसी</span> में और जानें।
              </p>
            </div>
          </div>
        </div>

        {/* Completion Stats */}
        <div className="text-center text-sm text-gray-500">
          <p className="flex items-center justify-center gap-2">
            <Clock className="size-4" />
            पूरा किया गया: {kycDetails.completedAt} में {kycDetails.timeElapsed}
          </p>
        </div>
      </div>
    </div>
  );
}