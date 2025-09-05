import { useState, useEffect, useRef } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card.tsx";
import { Button } from "@/components/ui/button.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import { Progress } from "@/components/ui/progress.tsx";
import { 
  ArrowLeft, 
  Camera, 
  RotateCcw, 
  CheckCircle2, 
  AlertCircle,
  Eye,
  EyeOff,
  Lightbulb,
  Target,
  RefreshCw,
  Zap
} from "lucide-react";

export default function DocumentCapture() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const documentType = searchParams.get("type") || "aadhaar";
  const [step, setStep] = useState<"guide" | "capture" | "verify" | "success">("guide");
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [isCapturing, setIsCapturing] = useState(false);
  const [aiCoaching, setAiCoaching] = useState<string[]>([]);
  const [detectionResults, setDetectionResults] = useState<{
    documentDetected: boolean;
    textReadability: number;
    photoQuality: number;
    hologramPresent: boolean;
    confidence: number;
  } | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const documentConfigs = {
    aadhaar: {
      title: "आधार कार्ड",
      subtitle: "Aadhaar Card",
      color: "blue",
      tips: [
        "कार्ड को सफेद बैकग्राउंड पर रखें",
        "सभी कोने दिखाई देने चाहिए", 
        "फ्लैश ऑफ रखें",
        "कार्ड साफ और पढ़ने योग्य हो"
      ]
    },
    pan: {
      title: "PAN कार्ड",
      subtitle: "PAN Card", 
      color: "green",
      tips: [
        "PAN नंबर स्पष्ट दिखाई दे",
        "होलोग्राम साफ हो",
        "कार्ड सीधा रखें",
        "धूप की रोशनी में न लें"
      ]
    },
    dl: {
      title: "ड्राइविंग लाइसेंस",
      subtitle: "Driving License",
      color: "orange", 
      tips: [
        "लाइसेंस नंबर दिखे",
        "फोटो साफ हो",
        "वैधता तारीख पढ़ी जा सके",
        "दोनों तरफ की फोटो लें"
      ]
    }
  };

  const config = documentConfigs[documentType as keyof typeof documentConfigs];

  // Simulate AI coaching based on camera feed
  useEffect(() => {
    if (step === "capture") {
      const coachingTimer = setInterval(() => {
        const messages = [
          "कार्ड को केंद्र में रखें",
          "थोड़ा और पास लाएं", 
          "बहुत बढ़िया! अब स्थिर रखें",
          "प्रकाश अच्छा है",
          "कार्ड के सभी कोने दिखें"
        ];
        setAiCoaching([messages[Math.floor(Math.random() * messages.length)]]);
      }, 2000);

      return () => clearInterval(coachingTimer);
    }
  }, [step]);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          width: 1280, 
          height: 720,
          facingMode: "environment" 
        } 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (error) {
      console.error("Camera access denied:", error);
    }
  };

  const capturePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return;

    setIsCapturing(true);
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    
    if (context) {
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      context.drawImage(videoRef.current, 0, 0);
      
      const imageData = canvas.toDataURL("image/jpeg");
      setCapturedImage(imageData);
      
      // Simulate AI verification
      setTimeout(() => {
        setDetectionResults({
          documentDetected: true,
          textReadability: 95,
          photoQuality: 88,
          hologramPresent: documentType === "pan",
          confidence: 92
        });
        setStep("verify");
        setIsCapturing(false);
      }, 2000);
    }
  };

  const retakePhoto = () => {
    setCapturedImage(null);
    setDetectionResults(null);
    setStep("capture");
  };

  const proceedToNext = () => {
    if (documentType === "aadhaar") {
      navigate("/otp-verification");
    } else {
      navigate("/face-verification");
    }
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
          <span className="text-xs">82%</span>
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
            onClick={() => navigate("/kyc-methods")}
            className="text-white hover:bg-white/20 p-2"
          >
            <ArrowLeft className="size-5" />
          </Button>
          <div>
            <h1 className="text-xl font-bold text-white">{config.title} स्कैन करें</h1>
            <p className="text-blue-100 text-sm">Scan {config.subtitle}</p>
          </div>
        </div>
        
        <div className="space-y-2">
          <div className="flex justify-between text-white text-sm">
            <span>प्रगति / Progress</span>
            <span>50%</span>
          </div>
          <Progress value={50} className="h-2 bg-white/20" />
        </div>
      </div>

      {/* Content */}
      <div className="px-6 py-6 space-y-6">
        {step === "guide" && (
          <>
            {/* Instructions */}
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="text-center mb-6">
                  <div className="w-20 h-20 mx-auto bg-gradient-to-br from-blue-500 to-indigo-600 rounded-3xl flex items-center justify-center mb-4">
                    <Camera className="size-10 text-white" />
                  </div>
                  <h2 className="text-xl font-bold text-gray-900 mb-2">
                    {config.title} की फोटो लें
                  </h2>
                  <p className="text-gray-600">Take photo of your {config.subtitle}</p>
                </div>

                <div className="space-y-3">
                  <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                    <Lightbulb className="size-4 text-yellow-500" />
                    बेहतर तस्वीर के लिए टिप्स / Tips for better photo
                  </h3>
                  {config.tips.map((tip, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="size-4 text-green-500 mt-0.5" />
                      <span className="text-sm text-gray-700">{tip}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Button 
              onClick={() => {
                setStep("capture");
                startCamera();
              }}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-700 py-6 rounded-2xl text-lg font-semibold"
            >
              <Camera className="size-6 mr-3" />
              कैमरा खोलें / Open Camera
            </Button>
          </>
        )}

        {step === "capture" && (
          <>
            {/* Camera Interface */}
            <div className="relative bg-black rounded-3xl overflow-hidden shadow-2xl">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                className="w-full h-80 object-cover"
              />
              
              {/* Camera Overlay */}
              <div className="absolute inset-0">
                {/* Corner Guides */}
                <div className="absolute top-4 left-4 w-8 h-8 border-l-4 border-t-4 border-white/80 rounded-tl-lg"></div>
                <div className="absolute top-4 right-4 w-8 h-8 border-r-4 border-t-4 border-white/80 rounded-tr-lg"></div>
                <div className="absolute bottom-4 left-4 w-8 h-8 border-l-4 border-b-4 border-white/80 rounded-bl-lg"></div>
                <div className="absolute bottom-4 right-4 w-8 h-8 border-r-4 border-b-4 border-white/80 rounded-br-lg"></div>
                
                {/* Center Target */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-64 h-40 border-2 border-dashed border-white/60 rounded-lg"></div>
                </div>

                {/* AI Coaching */}
                {aiCoaching.length > 0 && (
                  <div className="absolute top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-black/70 text-white px-4 py-2 rounded-full text-sm backdrop-blur-sm">
                      <Target className="size-4 inline mr-2" />
                      {aiCoaching[0]}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <Button 
              onClick={capturePhoto}
              disabled={isCapturing}
              className="w-full bg-white border-4 border-blue-500 text-blue-600 hover:bg-blue-50 py-6 rounded-2xl text-lg font-semibold"
            >
              {isCapturing ? (
                <>
                  <RefreshCw className="size-6 mr-3 animate-spin" />
                  प्रोसेसिंग... / Processing...
                </>
              ) : (
                <>
                  <Camera className="size-6 mr-3" />
                  फोटो लें / Capture Photo
                </>
              )}
            </Button>
          </>
        )}

        {step === "verify" && capturedImage && detectionResults && (
          <>
            {/* Captured Image */}
            <Card className="border-0 shadow-lg overflow-hidden">
              <CardContent className="p-0">
                <img 
                  src={capturedImage} 
                  alt="Captured document" 
                  className="w-full h-60 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <CheckCircle2 className="size-6 text-green-500" />
                    <h3 className="font-bold text-gray-900">AI वेरिफिकेशन पूरा</h3>
                    <Badge variant="secondary" className="bg-green-100 text-green-800 ml-auto">
                      {detectionResults.confidence}% मैच
                    </Badge>
                  </div>

                  {/* Verification Results */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">दस्तावेज़ पहचाना गया</span>
                      <CheckCircle2 className="size-4 text-green-500" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">टेक्स्ट स्पष्टता</span>
                      <span className="text-sm font-medium text-green-600">{detectionResults.textReadability}%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">फोटो क्वालिटी</span>
                      <span className="text-sm font-medium text-green-600">{detectionResults.photoQuality}%</span>
                    </div>
                    {detectionResults.hologramPresent && (
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">सिक्यूरिटी फीचर</span>
                        <CheckCircle2 className="size-4 text-green-500" />
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex gap-3">
              <Button 
                variant="outline"
                onClick={retakePhoto}
                className="flex-1 py-6 rounded-2xl"
              >
                <RotateCcw className="size-5 mr-2" />
                दोबारा लें / Retake
              </Button>
              
              <Button 
                onClick={proceedToNext}
                className="flex-1 bg-gradient-to-r from-green-600 to-green-700 py-6 rounded-2xl font-semibold"
              >
                <Zap className="size-5 mr-2" />
                आगे बढ़ें / Continue
              </Button>
            </div>
          </>
        )}

        {/* Hidden canvas for image processing */}
        <canvas ref={canvasRef} className="hidden" />
      </div>
    </div>
  );
}