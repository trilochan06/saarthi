import { useState, useRef, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useTherapyStore } from '@/stores/therapyStore';
import { ArrowLeft, Volume2, Mic, Square, Send, Check } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

const ChildActivityView = () => {
  const navigate = useNavigate();
  const { activityId } = useParams<{ activityId: string }>();
  const { currentChildId, activities, assignments, updateAssignmentStatus } = useTherapyStore();

  const activity = activities.find((a) => a.id === activityId);
  const assignment = assignments.find(
    (a) => a.activityId === activityId && a.learnerId === currentChildId
  );

  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [hasRecording, setHasRecording] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  useEffect(() => {
    // Mark as in-progress when opened
    if (assignment && assignment.status === 'assigned') {
      updateAssignmentStatus(assignment.id, 'in-progress', 'Opened activity');
    }
  }, [assignment, updateAssignmentStatus]);

  const speakText = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    speechSynthesis.speak(utterance);
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };

      mediaRecorderRef.current.onstop = () => {
        setHasRecording(true);
        stream.getTracks().forEach((track) => track.stop());
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
    } catch (error) {
      toast({
        title: "Microphone access denied",
        description: "Please allow microphone access to record audio.",
        variant: "destructive",
      });
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const handleSubmit = () => {
    if (assignment) {
      updateAssignmentStatus(assignment.id, 'completed', hasRecording ? 'Audio submitted' : 'Completed');
      toast({
        title: "Great job!",
        description: "Your response has been submitted.",
      });
      navigate('/child/home');
    }
  };

  if (!activity) {
    return (
      <div className="min-h-screen bg-therapy-coral-light flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-foreground mb-4">Activity not found</p>
          <Button variant="child" onClick={() => navigate('/child/home')}>
            Go Back
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-therapy-teal-light">
      {/* Header */}
      <header className="bg-card/90 backdrop-blur-sm border-b border-border p-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Button variant="ghost" size="lg" onClick={() => navigate('/child/home')}>
            <ArrowLeft className="w-6 h-6" />
            Back
          </Button>
          <h1 className="text-xl font-bold text-foreground">{activity.name}</h1>
          <div className="w-24" />
        </div>
      </header>

      {/* Content */}
      <main className="p-8">
        <div className="max-w-4xl mx-auto">
          {/* Instruction */}
          <div className="bg-card rounded-3xl p-8 mb-8 therapy-shadow">
            <p className="text-2xl font-medium text-foreground text-center">
              {activity.instruction}
            </p>
          </div>

          {/* AAC Board */}
          {activity.type === 'aac' && activity.aacItems && (
            <div className="grid grid-cols-3 gap-6">
              {activity.aacItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => speakText(item.label)}
                  className="bg-card rounded-3xl p-8 therapy-shadow hover:scale-105 active:scale-95 transition-transform"
                >
                  <div className="aspect-square rounded-2xl bg-therapy-amber-light mb-4 flex items-center justify-center text-6xl">
                    📷
                  </div>
                  <p className="text-xl font-bold text-foreground text-center mb-3">{item.label}</p>
                  <div className="flex justify-center">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <Volume2 className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* Matching Activity */}
          {activity.type === 'matching' && activity.matchingOptions && (
            <div className="space-y-4">
              {activity.matchingOptions.map((option) => (
                <button
                  key={option.id}
                  onClick={() => setSelectedOption(option.id)}
                  className={`w-full bg-card rounded-3xl p-8 therapy-shadow transition-all border-4 ${
                    selectedOption === option.id
                      ? 'border-primary scale-[1.02]'
                      : 'border-transparent hover:border-primary/30'
                  }`}
                >
                  <div className="flex items-center gap-6">
                    <div className={`w-10 h-10 rounded-full border-4 flex items-center justify-center ${
                      selectedOption === option.id ? 'border-primary bg-primary' : 'border-muted'
                    }`}>
                      {selectedOption === option.id && <Check className="w-6 h-6 text-primary-foreground" />}
                    </div>
                    <p className="text-2xl font-medium text-foreground">{option.text}</p>
                  </div>
                </button>
              ))}
              <Button
                variant="child"
                size="xl"
                className="w-full mt-6"
                disabled={!selectedOption}
                onClick={handleSubmit}
              >
                <Send className="w-6 h-6" />
                Submit Answer
              </Button>
            </div>
          )}

          {/* Visual Schedule */}
          {activity.type === 'visual-schedule' && activity.visualSteps && (
            <div className="space-y-4">
              {activity.visualSteps.sort((a, b) => a.order - b.order).map((step, index) => (
                <div
                  key={step.id}
                  className="flex items-center gap-6 bg-card rounded-3xl p-6 therapy-shadow"
                >
                  <span className="w-14 h-14 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold">
                    {index + 1}
                  </span>
                  <div className="w-24 h-24 rounded-2xl bg-therapy-amber-light flex items-center justify-center text-5xl">
                    📷
                  </div>
                  <p className="text-2xl font-medium text-foreground flex-1">{step.label}</p>
                </div>
              ))}
              <Button
                variant="child"
                size="xl"
                className="w-full mt-6"
                onClick={handleSubmit}
              >
                <Check className="w-6 h-6" />
                All Done!
              </Button>
            </div>
          )}

          {/* Speech Prompt */}
          {activity.type === 'speech' && activity.speechPrompt && (
            <div className="text-center">
              {activity.speechPrompt.imageUrl && (
                <div className="w-56 h-56 mx-auto rounded-3xl bg-therapy-amber-light mb-8 flex items-center justify-center text-8xl therapy-shadow">
                  📷
                </div>
              )}
              <div className="bg-card rounded-3xl p-10 therapy-shadow mb-8">
                <p className="text-3xl font-medium text-foreground mb-8">
                  {activity.speechPrompt.promptText}
                </p>
                <Button
                  variant="outline"
                  size="xl"
                  onClick={() => speakText(activity.speechPrompt!.promptText)}
                  className="mb-8"
                >
                  <Volume2 className="w-6 h-6" />
                  Listen
                </Button>
              </div>

              {/* Recording Section */}
              <div className="bg-card rounded-3xl p-10 therapy-shadow">
                <p className="text-xl text-muted-foreground mb-6">
                  {isRecording ? 'Recording... Tap to stop' : hasRecording ? 'Recording saved!' : 'Tap to record your voice'}
                </p>
                
                {!hasRecording ? (
                  <button
                    onClick={isRecording ? stopRecording : startRecording}
                    className={`w-24 h-24 rounded-full flex items-center justify-center transition-all ${
                      isRecording 
                        ? 'bg-destructive animate-pulse-soft' 
                        : 'bg-therapy-coral hover:scale-105'
                    }`}
                  >
                    {isRecording ? (
                      <Square className="w-10 h-10 text-primary-foreground" />
                    ) : (
                      <Mic className="w-10 h-10 text-primary-foreground" />
                    )}
                  </button>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-center justify-center gap-4">
                      <Check className="w-8 h-8 text-therapy-sage" />
                      <span className="text-xl font-medium text-therapy-sage">Recording Complete!</span>
                    </div>
                    <Button
                      variant="child"
                      size="xl"
                      className="w-full"
                      onClick={handleSubmit}
                    >
                      <Send className="w-6 h-6" />
                      Submit Recording
                    </Button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default ChildActivityView;
