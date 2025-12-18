import { useNavigate, useParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useTherapyStore } from '@/stores/therapyStore';
import { ArrowLeft, Volume2 } from 'lucide-react';

const PreviewActivity = () => {
  const navigate = useNavigate();
  const { activityId } = useParams<{ activityId: string }>();
  const { activities } = useTherapyStore();

  const activity = activities.find((a) => a.id === activityId);

  const speakText = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    speechSynthesis.speak(utterance);
  };

  if (!activity) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">Activity not found</p>
          <Button variant="therapy" onClick={() => navigate(-1)}>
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
        <Button variant="ghost" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-4 h-4" />
          Exit Preview
        </Button>
      </header>

      {/* Content */}
      <main className="p-8">
        <div className="max-w-4xl mx-auto">
          {/* Instruction */}
          <div className="bg-card rounded-2xl p-6 mb-8 therapy-shadow">
            <p className="text-xl font-medium text-foreground text-center">
              {activity.instruction}
            </p>
          </div>

          {/* AAC Board Preview */}
          {activity.type === 'aac' && activity.aacItems && (
            <div className="grid grid-cols-4 gap-6">
              {activity.aacItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => speakText(item.label)}
                  className="bg-card rounded-2xl p-6 therapy-shadow hover:scale-105 transition-transform active:scale-95"
                >
                  <div className="aspect-square rounded-xl bg-therapy-amber-light mb-4 flex items-center justify-center text-5xl">
                    📷
                  </div>
                  <p className="text-lg font-bold text-foreground text-center">{item.label}</p>
                  <Button variant="ghost" size="icon" className="w-full mt-2">
                    <Volume2 className="w-5 h-5 text-primary" />
                  </Button>
                </button>
              ))}
            </div>
          )}

          {/* Matching Preview */}
          {activity.type === 'matching' && activity.matchingOptions && (
            <div className="space-y-4">
              {activity.matchingOptions.map((option) => (
                <button
                  key={option.id}
                  className="w-full bg-card rounded-2xl p-6 therapy-shadow hover:border-primary border-2 border-transparent transition-all text-left"
                >
                  <p className="text-xl font-medium text-foreground">{option.text}</p>
                </button>
              ))}
            </div>
          )}

          {/* Visual Schedule Preview */}
          {activity.type === 'visual-schedule' && activity.visualSteps && (
            <div className="space-y-4">
              {activity.visualSteps.sort((a, b) => a.order - b.order).map((step, index) => (
                <div
                  key={step.id}
                  className="flex items-center gap-6 bg-card rounded-2xl p-6 therapy-shadow"
                >
                  <span className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xl font-bold">
                    {index + 1}
                  </span>
                  <div className="w-20 h-20 rounded-xl bg-therapy-amber-light flex items-center justify-center text-4xl">
                    📷
                  </div>
                  <p className="text-xl font-medium text-foreground flex-1">{step.label}</p>
                </div>
              ))}
            </div>
          )}

          {/* Speech Prompt Preview */}
          {activity.type === 'speech' && activity.speechPrompt && (
            <div className="text-center">
              {activity.speechPrompt.imageUrl && (
                <div className="w-48 h-48 mx-auto rounded-2xl bg-therapy-amber-light mb-6 flex items-center justify-center text-7xl">
                  📷
                </div>
              )}
              <div className="bg-card rounded-2xl p-8 therapy-shadow">
                <p className="text-2xl font-medium text-foreground mb-6">
                  {activity.speechPrompt.promptText}
                </p>
                <Button
                  variant="therapy"
                  size="xl"
                  onClick={() => speakText(activity.speechPrompt!.promptText)}
                >
                  <Volume2 className="w-6 h-6" />
                  Listen
                </Button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default PreviewActivity;
