import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Grid3X3, Puzzle, ListOrdered, Mic } from 'lucide-react';

const activityTypes = [
  {
    id: 'aac',
    name: 'AAC Board',
    description: 'Create a grid of images and labels for augmentative communication',
    icon: Grid3X3,
    color: 'bg-therapy-teal',
    lightColor: 'bg-therapy-teal-light',
    textColor: 'text-therapy-teal',
  },
  {
    id: 'matching',
    name: 'Matching Activity',
    description: 'Create matching exercises with options and correct answers',
    icon: Puzzle,
    color: 'bg-therapy-coral',
    lightColor: 'bg-therapy-coral-light',
    textColor: 'text-therapy-coral',
  },
  {
    id: 'visual-schedule',
    name: 'Visual Schedule',
    description: 'Create step-by-step visual schedules for routines',
    icon: ListOrdered,
    color: 'bg-therapy-amber',
    lightColor: 'bg-therapy-amber-light',
    textColor: 'text-therapy-amber',
  },
  {
    id: 'speech',
    name: 'Speech Prompt Activity',
    description: 'Create prompts for speech practice with audio recording',
    icon: Mic,
    color: 'bg-therapy-lavender',
    lightColor: 'bg-therapy-lavender-light',
    textColor: 'text-therapy-lavender',
  },
];

const CreateActivitySelect = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background" style={{ background: 'var(--gradient-hero)' }}>
      {/* Header */}
      <header className="bg-card/80 backdrop-blur-sm border-b border-border sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4">
          <Button
            variant="ghost"
            onClick={() => navigate('/therapist/dashboard')}
            className="mb-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Button>
          <h1 className="text-2xl font-bold text-foreground">Create New Activity</h1>
          <p className="text-muted-foreground">Select the type of activity you want to create</p>
        </div>
      </header>

      {/* Activity Type Selection */}
      <main className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-2 gap-6 max-w-4xl mx-auto">
          {activityTypes.map((type, index) => (
            <Card
              key={type.id}
              className="therapy-shadow border-2 border-transparent hover:border-primary/30 cursor-pointer transition-all duration-300 hover:scale-[1.02] animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
              onClick={() => navigate(`/therapist/create/${type.id}`)}
            >
              <CardHeader className="pb-4">
                <div className={`w-14 h-14 rounded-2xl ${type.color} flex items-center justify-center mb-4`}>
                  <type.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <CardTitle className="text-xl">{type.name}</CardTitle>
                <CardDescription>{type.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className={`w-full h-2 rounded-full ${type.lightColor}`}>
                  <div className={`h-full w-0 rounded-full ${type.color} transition-all duration-500 group-hover:w-full`} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
};

export default CreateActivitySelect;
