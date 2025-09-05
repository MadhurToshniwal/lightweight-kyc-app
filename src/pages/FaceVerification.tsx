import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card.tsx";
import { Button } from "@/components/ui/button.tsx";
import { Progress } from "@/components/ui/progress.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import { 
  ArrowLeft, 
  Camera, 
  Eye,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  User,
  Zap,
  Target,
  Smile,
  RefreshCw
} from "lucide-react";

type MatchResult = {
  similarity: number;
  confidence: number;
  livenessScore: number;
  matched: boolean;
};

export default function FaceVerification() {
  const navigate = useNavigate();
  const [step, setStep] = useState<"guide" | "liveness" | "capture" | "match" | "success">("guide");
  const [livenessStep, setLivenessStep] = useState<"blink" | "smile" | "turn">("blink");
  const [capturedFace, setCapturedFace] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [matchResult, setMatchResult] = useState<MatchResult | null>(null);
  const [currentInstruction, setCurrentInstruction] = useState("");
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const livenessInstructions = {
    blink: {
      text: "आंखें झपकाएं",
      subtitle: "Blink your eyes naturally",
      icon: <Eye className="size-8" />,
      color: "blue"
    },
    smile: {
      text: "मुस्कराएं",  
      subtitle: "Give a natural smile",
      icon: <Smile className="size-8" />,
      color: "green"
    },
    turn: {
      text: "सिर हल्का घुमाएं",
      subtitle: "Turn your head slightly left, then right", 
      icon: <RotateCcw className="size-8" />,
      color: "purple"
    }
  };

  useEffect(() => {
    if (step === "liveness") {
      const instructions = [
        "कैमरे की तरफ सीधे देखें",
        "स्थिर रहें",
        "अच्छी रोशनी में रहें",
        "चश्मा हटा दें यदि संभव हो"
      ];
      
      const timer = setInterval(() => {
        setCurrentInstruction(instructions[Math.floor(Math.random() * instructions.length)]);
      }, 3000);

      return () => clearInterval(timer);
    }
  }, [step]);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          width: 640, 
          height: 480,
          facingMode: "user" 
        } 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (error) {
      console.error("Camera access denied:", error);
    }
  };

  const performLivenessCheck = () => {
    setStep("liveness");
    startCamera();
    
    // Simulate liveness detection steps
    setTimeout(() => setLivenessStep("smile"), 3000);
    setTimeout(() => setLivenessStep("turn"), 6000);
    setTimeout(() => {
      captureFace();
    }, 9000);
  };

  const captureFace = () => {
    if (!videoRef.current || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    
    if (context) {
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      context.drawImage(videoRef.current, 0, 0);
      
      const imageData = canvas.toDataURL("image/jpeg");
      setCapturedFace(imageData);
      setStep("match");
      
      // Simulate AI face matching
      setIsProcessing(true);
      setTimeout(() => {
        setMatchResult({
          similarity: 94.6,
          confidence: 98.2,
          livenessScore: 96.8,
          matched: true
        });
        setIsProcessing(false);
        setStep("success");
      }, 3000);
    }
  };

  const retryVerification = () => {
    setCapturedFace(null);
    setMatchResult(null);
    setLivenessStep("blink");
    setStep("guide");
  };

  const proceedToSuccess = () => {
    navigate("/success");
  };

  const currentLivenessInstruction = livenessInstructions[livenessStep];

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
          <span className="text-xs">76%</span>
          <div className="w-6 h-3 border border-white rounded-sm">
            <div className="w-3/4 h-full bg-orange-500 rounded-sm"></div>
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 px-6 py-4">
        <div className="flex items-center gap-4 mb-4">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => navigate(-1)}
            className="text-white hover:bg-white/20 p-2"
          >
            <ArrowLeft className="size-5" />
          </Button>
          <div>
            <h1 className="text-xl font-bold text-white">चेहरा सत्यापन</h1>
            <p className="text-blue-100 text-sm">Face Verification</p>
          </div>
        </div>
        
        <div className="space-y-2">
          <div className="flex justify-between text-white text-sm">
            <span>प्रगति / Progress</span>
            <span>90%</span>
          </div>
          <Progress value={90} className="h-2 bg-white/20" />
        </div>
      </div>

      <div className="px-6 py-6 space-y-6">
        {step === "guide" && (
          <>
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6 text-center">
                <div className="w-20 h-20 mx-auto bg-gradient-to-br from-purple-500 to-purple-600 rounded-3xl flex items-center justify-center mb-4">
                  <User className="size-10 text-white" />
                </div>
                
                <h2 className="text-xl font-bold text-gray-900 mb-2">
                  लाइव फेस वेरिफिकेशन
                </h2>
                <p className="text-gray-600 mb-6">
                  We'll verify your live presence and match with document photo
                </p>

                <div className="space-y-4 text-left">
                  <h3 className="font-semibold text-gray-900">निर्देश / Instructions:</h3>
                  
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Eye className="size-4 text-blue-600" />
                      </div>
                      <span className="text-sm text-gray-700">कैमरे में सीधे देखें</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                        <Smile className="size-4 text-green-600" />
                      </div>
                      <span className="text-sm text-gray-700">प्राकृतिक अभिव्यक्ति रखें</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                        <Target className="size-4 text-orange-600" />
                      </div>
                      <span className="text-sm text-gray-700">चेहरा फ्रेम के अंदर रखें</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Button 
              onClick={performLivenessCheck}
              className="w-full bg-gradient-to-r from-purple-600 to-purple-700 py-6 rounded-2xl text-lg font-semibold"
            >
              <Camera className="size-6 mr-3" />
              लाइवनेस चेक शुरू करें / Start Liveness Check
            </Button>
          </>
        )}

        {step === "liveness" && (
          <>
            {/* Camera Feed */}
            <div className="relative bg-black rounded-3xl overflow-hidden shadow-2xl">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                className="w-full h-80 object-cover transform scale-x-[-1]"
              />
              
              {/* Face Overlay */}
              <div className="absolute inset-0">
                {/* Face Frame */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-48 h-56 border-4 border-white/60 rounded-full relative">
                    {/* Corner indicators */}
                    <div className="absolute -top-2 -left-2 w-8 h-8 border-l-4 border-t-4 border-white rounded-tl-full"></div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 border-r-4 border-t-4 border-white rounded-tr-full"></div>
                    <div className="absolute -bottom-2 -left-2 w-8 h-8 border-l-4 border-b-4 border-white rounded-bl-full"></div>
                    <div className="absolute -bottom-2 -right-2 w-8 h-8 border-r-4 border-b-4 border-white rounded-br-full"></div>
                  </div>
                </div>

                {/* Current Instruction */}
                <div className="absolute top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-black/70 text-white px-4 py-2 rounded-full text-sm backdrop-blur-sm flex items-center gap-2">
                    {currentLivenessInstruction?.icon}
                    {currentInstruction || currentLivenessInstruction?.text}
                  </div>
                </div>

                {/* Progress Indicator */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
                  <div className="flex gap-2">
                    {Object.keys(livenessInstructions).map((stepName, index) => (
                      <div
                        key={stepName}
                        className={`w-3 h-3 rounded-full transition-colors ${
                          Object.keys(livenessInstructions).indexOf(livenessStep) > index
                            ? "bg-green-500"
                            : Object.keys(livenessInstructions).indexOf(livenessStep) === index
                            ? "bg-white animate-pulse" 
                            : "bg-white/40"
                        }`}
                      ></div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Current Step Display */}
            <Card className="border-0 shadow-lg">
              <CardContent className="p-4 text-center">
                <div className={`w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-3 bg-gradient-to-br ${
                  livenessStep === "blink" ? "from-blue-500 to-blue-600" :
                  livenessStep === "smile" ? "from-green-500 to-green-600" :
                  "from-purple-500 to-purple-600"
                }`}>
                  <div className="text-white">
                    {currentLivenessInstruction?.icon}
                  </div>
                </div>
                <h3 className="font-bold text-gray-900 text-lg">
                  {currentLivenessInstruction?.text}
                </h3>
                <p className="text-gray-600 text-sm">
                  {currentLivenessInstruction?.subtitle}
                </p>
              </CardContent>
            </Card>
          </>
        )}

        {step === "match" && (
          <>
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6 text-center">
                <div className="w-20 h-20 mx-auto bg-gradient-to-br from-orange-500 to-orange-600 rounded-3xl flex items-center justify-center mb-4">
                  {isProcessing ? (
                    <RefreshCw className="size-10 text-white animate-spin" />
                  ) : (
                    <Zap className="size-10 text-white" />
                  )}
                </div>
                
                <h2 className="text-xl font-bold text-gray-900 mb-2">
                  AI फेस मैचिंग
                </h2>
                <p className="text-gray-600 mb-6">
                  {isProcessing 
                    ? "Comparing with document photo..." 
                    : "Face matching completed"
                  }
                </p>

                {capturedFace && (
                  <div className="flex justify-center mb-4">
                    <img 
                      src={capturedFace} 
                      alt="Captured face" 
                      className="w-32 h-32 rounded-full object-cover border-4 border-gray-200"
                    />
                  </div>
                )}

                {isProcessing && (
                  <div className="space-y-2">
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-orange-500 to-orange-600 animate-pulse"></div>
                    </div>
                    <p className="text-sm text-gray-600">Processing biometric data...</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </>
        )}

        {step === "success" && matchResult && (
          <>
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6 text-center">
                <div className="w-20 h-20 mx-auto bg-gradient-to-br from-green-500 to-green-600 rounded-3xl flex items-center justify-center mb-4">
                  <CheckCircle2 className="size-10 text-white" />
                </div>
                
                <h2 className="text-xl font-bold text-gray-900 mb-2">
                  फेस वेरिफिकेशन सफल!
                </h2>
                <p className="text-gray-600 mb-6">
                  Face verification completed successfully
                </p>

                {/* Match Results */}
                <div className="space-y-4 text-left">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">चेहरा समानता</span>
                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                      {matchResult.similarity}%
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">लाइवनेस स्कोर</span>
                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                      {matchResult.livenessScore}%
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">सत्यापन स्तर</span>
                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                      {matchResult.confidence}%
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex gap-3">
              <Button 
                variant="outline"
                onClick={retryVerification}
                className="flex-1 py-6 rounded-2xl"
              >
                <RotateCcw className="size-5 mr-2" />
                दोबारा करें / Retry
              </Button>
              
              <Button 
                onClick={proceedToSuccess}
                className="flex-1 bg-gradient-to-r from-green-600 to-green-700 py-6 rounded-2xl font-semibold"
              >
                <CheckCircle2 className="size-5 mr-2" />
                पूरा करें / Complete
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