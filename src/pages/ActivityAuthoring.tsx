import { useState, useEffect } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useTherapyStore } from '@/stores/therapyStore';
import { ActivityType, Language, AACItem, MatchingOption, VisualStep, SpeechPromptData } from '@/types/therapy';
import { ArrowLeft, Sparkles, Plus, Trash2, Volume2, Save, Eye, GripVertical } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

const generateId = () => Math.random().toString(36).substr(2, 9);

const ActivityAuthoring = () => {
  const navigate = useNavigate();
  const { activityType } = useParams<{ activityType: string }>();
  const [searchParams] = useSearchParams();
  const editId = searchParams.get('edit');
  
  const { activities, addActivity, updateActivity } = useTherapyStore();
  
  const existingActivity = editId ? activities.find((a) => a.id === editId) : null;

  const [name, setName] = useState(existingActivity?.name || '');
  const [targetLanguage, setTargetLanguage] = useState<Language>(existingActivity?.targetLanguage || 'english');
  const [instruction, setInstruction] = useState(existingActivity?.instruction || '');
  const [instructionTranslations, setInstructionTranslations] = useState(
    existingActivity?.instructionTranslations || { english: '', hindi: '', tamil: '' }
  );

  // AAC specific state
  const [aacItems, setAacItems] = useState<AACItem[]>(existingActivity?.aacItems || []);

  // Matching specific state
  const [matchingOptions, setMatchingOptions] = useState<MatchingOption[]>(
    existingActivity?.matchingOptions || []
  );

  // Visual Schedule specific state
  const [visualSteps, setVisualSteps] = useState<VisualStep[]>(
    existingActivity?.visualSteps || []
  );

  // Speech Prompt specific state
  const [speechPrompt, setSpeechPrompt] = useState<SpeechPromptData>(
    existingActivity?.speechPrompt || { promptText: '', promptTranslations: { english: '', hindi: '', tamil: '' } }
  );

  const [aiGoal, setAiGoal] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    setInstructionTranslations((prev) => ({ ...prev, english: instruction }));
  }, [instruction]);

  const handleAIAssist = async () => {
    if (!aiGoal) {
      toast({
        title: "Please enter a goal",
        description: "Describe what you want this activity to achieve.",
        variant: "destructive",
      });
      return;
    }

    setIsGenerating(true);
    // Simulate AI generation
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Mock AI-generated content based on activity type
    if (activityType === 'aac') {
      const suggestedItems: AACItem[] = [
        { id: generateId(), label: 'Namaste', labelTranslations: { english: 'Hello', hindi: 'नमस्ते', tamil: 'வணக்கம்' } },
        { id: generateId(), label: 'Thank You', labelTranslations: { english: 'Thank You', hindi: 'धन्यवाद', tamil: 'நன்றி' } },
        { id: generateId(), label: 'Yes', labelTranslations: { english: 'Yes', hindi: 'हाँ', tamil: 'ஆம்' } },
        { id: generateId(), label: 'No', labelTranslations: { english: 'No', hindi: 'नहीं', tamil: 'இல்லை' } },
      ];
      setAacItems(suggestedItems);
      setInstruction('Tap on the pictures to communicate your thoughts');
    } else if (activityType === 'matching') {
      const suggestedOptions: MatchingOption[] = [
        { id: generateId(), text: 'Apple', textTranslations: { english: 'Apple', hindi: 'सेब', tamil: 'ஆப்பிள்' }, isCorrect: true },
        { id: generateId(), text: 'Banana', textTranslations: { english: 'Banana', hindi: 'केला', tamil: 'வாழைப்பழம்' }, isCorrect: false },
        { id: generateId(), text: 'Mango', textTranslations: { english: 'Mango', hindi: 'आम', tamil: 'மாம்பழம்' }, isCorrect: false },
      ];
      setMatchingOptions(suggestedOptions);
      setInstruction('Match the fruit with its correct name');
    } else if (activityType === 'visual-schedule') {
      const suggestedSteps: VisualStep[] = [
        { id: generateId(), label: 'Wake Up', labelTranslations: { english: 'Wake Up', hindi: 'उठना', tamil: 'எழுந்திருக்க' }, order: 1 },
        { id: generateId(), label: 'Brush Teeth', labelTranslations: { english: 'Brush Teeth', hindi: 'दांत साफ करना', tamil: 'பல் துலக்குதல்' }, order: 2 },
        { id: generateId(), label: 'Eat Breakfast', labelTranslations: { english: 'Eat Breakfast', hindi: 'नाश्ता करना', tamil: 'காலை உணவு சாப்பிடுங்கள்' }, order: 3 },
      ];
      setVisualSteps(suggestedSteps);
      setInstruction('Follow these steps in order');
    } else if (activityType === 'speech') {
      setSpeechPrompt({
        promptText: 'Say "Good Morning" clearly',
        promptTranslations: { 
          english: 'Say "Good Morning" clearly', 
          hindi: '"सुप्रभात" स्पष्ट रूप से कहें', 
          tamil: '"காலை வணக்கம்" தெளிவாகச் சொல்லுங்கள்' 
        },
      });
      setInstruction('Listen to the prompt and record your response');
    }

    setIsGenerating(false);
    toast({
      title: "AI Draft Generated",
      description: "Review and edit the generated content as needed.",
    });
  };

  const handleTranslate = async () => {
    // Simulate translation
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setInstructionTranslations({
      english: instruction,
      hindi: 'हिंदी में अनुवादित निर्देश', // Placeholder
      tamil: 'தமிழில் மொழிபெயர்க்கப்பட்ட அறிவுறுத்தல்கள்', // Placeholder
    });
    toast({
      title: "Translation generated",
      description: "Review and edit the translations as needed.",
    });
  };

  const handleSave = () => {
    if (!name) {
      toast({
        title: "Activity name required",
        description: "Please enter a name for this activity.",
        variant: "destructive",
      });
      return;
    }

    const activityData = {
      name,
      type: activityType as ActivityType,
      targetLanguage,
      instruction,
      instructionTranslations,
      aacItems: activityType === 'aac' ? aacItems : undefined,
      matchingOptions: activityType === 'matching' ? matchingOptions : undefined,
      visualSteps: activityType === 'visual-schedule' ? visualSteps : undefined,
      speechPrompt: activityType === 'speech' ? speechPrompt : undefined,
    };

    if (editId) {
      updateActivity(editId, activityData);
      toast({ title: "Activity updated" });
    } else {
      addActivity(activityData);
      toast({ title: "Activity created" });
    }

    navigate('/therapist/dashboard');
  };

  const speakText = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    speechSynthesis.speak(utterance);
  };

  const getTypeTitle = () => {
    const titles: Record<string, string> = {
      aac: 'AAC Board',
      matching: 'Matching Activity',
      'visual-schedule': 'Visual Schedule',
      speech: 'Speech Prompt',
    };
    return titles[activityType || ''] || 'Activity';
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <Button variant="ghost" size="sm" onClick={() => navigate('/therapist/create')} className="mb-2">
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
            <h1 className="text-xl font-bold text-foreground">
              {editId ? 'Edit' : 'Create'} {getTypeTitle()}
            </h1>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => navigate(`/preview/${editId || 'new'}`)}>
              <Eye className="w-4 h-4" />
              Preview
            </Button>
            <Button variant="therapy" onClick={handleSave}>
              <Save className="w-4 h-4" />
              Save Activity
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-12 gap-6">
          {/* Left Column - Metadata & AI Assist */}
          <div className="col-span-4 space-y-6">
            {/* Metadata */}
            <Card className="therapy-shadow">
              <CardHeader>
                <CardTitle className="text-lg">Activity Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="activityName">Activity Name</Label>
                  <Input
                    id="activityName"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter activity name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="targetLanguage">Target Content Language</Label>
                  <Select value={targetLanguage} onValueChange={(v: Language) => setTargetLanguage(v)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="english">English</SelectItem>
                      <SelectItem value="hindi">Hindi</SelectItem>
                      <SelectItem value="tamil">Tamil</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* AI Assist */}
            <Card className="therapy-shadow border-therapy-teal/20">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-therapy-teal" />
                  AI Assist
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="aiGoal">Activity Goal</Label>
                  <Textarea
                    id="aiGoal"
                    value={aiGoal}
                    onChange={(e) => setAiGoal(e.target.value)}
                    placeholder="Describe what this activity should help the child learn..."
                    rows={3}
                  />
                </div>
                <Button
                  variant="soft"
                  className="w-full"
                  onClick={handleAIAssist}
                  disabled={isGenerating}
                >
                  <Sparkles className="w-4 h-4" />
                  {isGenerating ? 'Generating...' : 'Generate Draft'}
                </Button>
              </CardContent>
            </Card>

            {/* Multilingual */}
            <Card className="therapy-shadow">
              <CardHeader>
                <CardTitle className="text-lg">Translations</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Instruction (English)</Label>
                  <Textarea
                    value={instruction}
                    onChange={(e) => setInstruction(e.target.value)}
                    placeholder="Enter instruction text..."
                    rows={2}
                  />
                </div>
                <Button variant="outline" size="sm" onClick={handleTranslate} className="w-full">
                  Generate Translations
                </Button>
                <div className="space-y-2">
                  <Label>Hindi</Label>
                  <Textarea
                    value={instructionTranslations.hindi}
                    onChange={(e) => setInstructionTranslations({ ...instructionTranslations, hindi: e.target.value })}
                    rows={2}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Tamil</Label>
                  <Textarea
                    value={instructionTranslations.tamil}
                    onChange={(e) => setInstructionTranslations({ ...instructionTranslations, tamil: e.target.value })}
                    rows={2}
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Content Builder */}
          <div className="col-span-8">
            <Card className="therapy-shadow h-full">
              <CardHeader>
                <CardTitle className="text-lg">Content Builder</CardTitle>
              </CardHeader>
              <CardContent>
                {/* AAC Board Builder */}
                {activityType === 'aac' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-4 gap-4">
                      {aacItems.map((item) => (
                        <div
                          key={item.id}
                          className="p-4 rounded-xl border-2 border-border bg-muted/30 relative group"
                        >
                          <div className="aspect-square rounded-lg bg-muted mb-3 flex items-center justify-center text-4xl">
                            📷
                          </div>
                          <Input
                            value={item.label}
                            onChange={(e) => {
                              setAacItems(aacItems.map((i) =>
                                i.id === item.id ? { ...i, label: e.target.value } : i
                              ));
                            }}
                            className="text-center font-medium"
                          />
                          <div className="flex gap-2 mt-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="flex-1 h-8"
                              onClick={() => speakText(item.label)}
                            >
                              <Volume2 className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="flex-1 h-8 text-destructive"
                              onClick={() => setAacItems(aacItems.filter((i) => i.id !== item.id))}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                      <button
                        onClick={() => setAacItems([...aacItems, {
                          id: generateId(),
                          label: 'New Item',
                          labelTranslations: { english: 'New Item', hindi: '', tamil: '' },
                        }])}
                        className="aspect-square rounded-xl border-2 border-dashed border-border hover:border-primary transition-colors flex flex-col items-center justify-center gap-2 text-muted-foreground hover:text-primary"
                      >
                        <Plus className="w-8 h-8" />
                        <span className="text-sm font-medium">Add Item</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* Matching Builder */}
                {activityType === 'matching' && (
                  <div className="space-y-4">
                    {matchingOptions.map((option) => (
                      <div
                        key={option.id}
                        className="flex items-center gap-4 p-4 rounded-xl border border-border"
                      >
                        <input
                          type="radio"
                          checked={option.isCorrect}
                          onChange={() => {
                            setMatchingOptions(matchingOptions.map((o) => ({
                              ...o,
                              isCorrect: o.id === option.id,
                            })));
                          }}
                          className="w-5 h-5 accent-primary"
                        />
                        <Input
                          value={option.text}
                          onChange={(e) => {
                            setMatchingOptions(matchingOptions.map((o) =>
                              o.id === option.id ? { ...o, text: e.target.value } : o
                            ));
                          }}
                          className="flex-1"
                        />
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-destructive"
                          onClick={() => setMatchingOptions(matchingOptions.filter((o) => o.id !== option.id))}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                    <Button
                      variant="outline"
                      onClick={() => setMatchingOptions([...matchingOptions, {
                        id: generateId(),
                        text: 'New Option',
                        textTranslations: { english: 'New Option', hindi: '', tamil: '' },
                        isCorrect: false,
                      }])}
                    >
                      <Plus className="w-4 h-4" />
                      Add Option
                    </Button>
                  </div>
                )}

                {/* Visual Schedule Builder */}
                {activityType === 'visual-schedule' && (
                  <div className="space-y-4">
                    {visualSteps.sort((a, b) => a.order - b.order).map((step, index) => (
                      <div
                        key={step.id}
                        className="flex items-center gap-4 p-4 rounded-xl border border-border"
                      >
                        <GripVertical className="w-5 h-5 text-muted-foreground" />
                        <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                          {index + 1}
                        </span>
                        <div className="w-16 h-16 rounded-lg bg-muted flex items-center justify-center text-2xl">
                          📷
                        </div>
                        <Input
                          value={step.label}
                          onChange={(e) => {
                            setVisualSteps(visualSteps.map((s) =>
                              s.id === step.id ? { ...s, label: e.target.value } : s
                            ));
                          }}
                          className="flex-1"
                        />
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-destructive"
                          onClick={() => setVisualSteps(visualSteps.filter((s) => s.id !== step.id))}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                    <Button
                      variant="outline"
                      onClick={() => setVisualSteps([...visualSteps, {
                        id: generateId(),
                        label: 'New Step',
                        labelTranslations: { english: 'New Step', hindi: '', tamil: '' },
                        order: visualSteps.length + 1,
                      }])}
                    >
                      <Plus className="w-4 h-4" />
                      Add Step
                    </Button>
                  </div>
                )}

                {/* Speech Prompt Builder */}
                {activityType === 'speech' && (
                  <div className="space-y-6">
                    <div className="p-6 rounded-xl bg-muted/30 border border-border">
                      <div className="w-32 h-32 mx-auto rounded-xl bg-muted flex items-center justify-center text-5xl mb-4">
                        📷
                      </div>
                      <p className="text-sm text-muted-foreground text-center">Optional image for the prompt</p>
                    </div>
                    <div className="space-y-2">
                      <Label>Prompt Text</Label>
                      <Textarea
                        value={speechPrompt.promptText}
                        onChange={(e) => setSpeechPrompt({ ...speechPrompt, promptText: e.target.value })}
                        placeholder="Enter the speech prompt..."
                        rows={3}
                        className="text-lg"
                      />
                    </div>
                    <Button variant="outline" onClick={() => speakText(speechPrompt.promptText)}>
                      <Volume2 className="w-4 h-4" />
                      Preview Audio
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ActivityAuthoring;
