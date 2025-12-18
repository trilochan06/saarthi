import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { useTherapyStore } from '@/stores/therapyStore';
import { ArrowLeft, Save, Play, User, FileText } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

const statusColors = {
  assigned: 'bg-muted text-muted-foreground',
  'in-progress': 'bg-therapy-amber-light text-therapy-amber',
  completed: 'bg-therapy-sage-light text-therapy-sage',
};

const ReviewSubmission = () => {
  const navigate = useNavigate();
  const { activityId, childId } = useParams<{ activityId: string; childId: string }>();
  const { activities, learners, assignments, updateAssignment } = useTherapyStore();

  const activity = activities.find((a) => a.id === activityId);
  const learner = learners.find((l) => l.id === childId);
  const assignment = assignments.find(
    (a) => a.activityId === activityId && a.learnerId === childId
  );

  const [notes, setNotes] = useState(assignment?.therapistNotes || '');

  const handleSaveNotes = () => {
    if (assignment) {
      updateAssignment(assignment.id, { therapistNotes: notes });
      toast({
        title: "Notes saved",
        description: "Your notes have been saved successfully.",
      });
    }
  };

  if (!activity || !learner || !assignment) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">Submission not found</p>
          <Button variant="therapy" onClick={() => navigate('/therapist/dashboard')}>
            Go Back
          </Button>
        </div>
      </div>
    );
  }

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
          <h1 className="text-2xl font-bold text-foreground">Review Submission</h1>
        </div>
      </header>

      {/* Content */}
      <main className="container mx-auto px-6 py-8">
        <div className="max-w-4xl mx-auto grid grid-cols-2 gap-6">
          {/* Left Column - Submission Details */}
          <div className="space-y-6">
            {/* Learner Info */}
            <Card className="therapy-shadow">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <User className="w-5 h-5 text-primary" />
                  Learner
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-therapy-teal-light flex items-center justify-center text-2xl font-bold text-therapy-teal">
                    {learner.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-lg">{learner.name}</p>
                    <p className="text-muted-foreground">
                      Age {learner.age} • {learner.preferredLanguage.charAt(0).toUpperCase() + learner.preferredLanguage.slice(1)}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Activity Info */}
            <Card className="therapy-shadow">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <FileText className="w-5 h-5 text-primary" />
                  Activity
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="font-semibold text-foreground text-lg">{activity.name}</p>
                  <p className="text-muted-foreground capitalize">{activity.type.replace('-', ' ')}</p>
                </div>
                <div className="flex items-center gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Status</p>
                    <Badge className={statusColors[assignment.status]}>
                      {assignment.status.replace('-', ' ')}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Last Update</p>
                    <p className="font-medium text-foreground">{assignment.lastUpdate}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Audio Playback (if available) */}
            {assignment.audioSubmissionUrl && (
              <Card className="therapy-shadow">
                <CardHeader>
                  <CardTitle className="text-lg">Audio Submission</CardTitle>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" className="w-full">
                    <Play className="w-4 h-4" />
                    Play Recording
                  </Button>
                </CardContent>
              </Card>
            )}

            {assignment.lastUpdate === 'Audio submitted' && !assignment.audioSubmissionUrl && (
              <Card className="therapy-shadow border-therapy-sage/30">
                <CardContent className="py-6 text-center">
                  <div className="w-12 h-12 rounded-full bg-therapy-sage-light flex items-center justify-center mx-auto mb-3">
                    <Play className="w-6 h-6 text-therapy-sage" />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Audio recording was submitted. Full audio storage requires backend integration.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Right Column - Therapist Notes */}
          <Card className="therapy-shadow h-fit">
            <CardHeader>
              <CardTitle className="text-lg">Therapist Notes</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="notes">Qualitative Progress Notes</Label>
                <Textarea
                  id="notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Add your observations, progress notes, and recommendations..."
                  rows={12}
                  className="resize-none"
                />
              </div>
              <p className="text-xs text-muted-foreground">
                These notes help track qualitative progress and inform future therapy sessions.
              </p>
              <Button variant="therapy" className="w-full" onClick={handleSaveNotes}>
                <Save className="w-4 h-4" />
                Save Notes
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default ReviewSubmission;
