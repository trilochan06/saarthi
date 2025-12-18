import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { useTherapyStore } from '@/stores/therapyStore';
import { Activity, Language, ProgressEntry } from '@/types/therapy';
import { Plus, Edit, Eye, Send, Users, LayoutGrid, TrendingUp, LogOut, Heart } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import AssignActivityModal from '@/components/AssignActivityModal';

const activityTypeLabels = {
  aac: 'AAC Board',
  matching: 'Matching',
  'visual-schedule': 'Visual Schedule',
  speech: 'Speech Prompt',
};

const activityTypeColors = {
  aac: 'bg-therapy-teal-light text-therapy-teal',
  matching: 'bg-therapy-coral-light text-therapy-coral',
  'visual-schedule': 'bg-therapy-amber-light text-therapy-amber',
  speech: 'bg-therapy-lavender-light text-therapy-lavender',
};

const statusColors = {
  assigned: 'bg-muted text-muted-foreground',
  'in-progress': 'bg-therapy-amber-light text-therapy-amber',
  completed: 'bg-therapy-sage-light text-therapy-sage',
};

const TherapistDashboard = () => {
  const navigate = useNavigate();
  const { learners, activities, assignments, addLearner, logout } = useTherapyStore();
  const [showAddLearner, setShowAddLearner] = useState(false);
  const [assigningActivity, setAssigningActivity] = useState<Activity | null>(null);
  const [newLearner, setNewLearner] = useState({
    name: '',
    age: '',
    preferredLanguage: 'english' as Language,
  });

  const handleAddLearner = () => {
    if (newLearner.name && newLearner.age) {
      addLearner({
        name: newLearner.name,
        age: parseInt(newLearner.age),
        preferredLanguage: newLearner.preferredLanguage,
      });
      setNewLearner({ name: '', age: '', preferredLanguage: 'english' });
      setShowAddLearner(false);
      toast({
        title: "Learner added",
        description: `${newLearner.name} has been added to your learners.`,
      });
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getProgressEntries = (): ProgressEntry[] => {
    return assignments.map((assignment) => {
      const learner = learners.find((l) => l.id === assignment.learnerId);
      const activity = activities.find((a) => a.id === assignment.activityId);
      return {
        childName: learner?.name || 'Unknown',
        activityName: activity?.name || 'Unknown',
        status: assignment.status,
        lastUpdate: assignment.lastUpdate,
        assignmentId: assignment.id,
        learnerId: assignment.learnerId,
        activityId: assignment.activityId,
      };
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl therapy-gradient flex items-center justify-center">
              <Heart className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">TherapyCanvas</h1>
              <p className="text-sm text-muted-foreground">Welcome, Therapist</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="therapy" onClick={() => navigate('/therapist/create')}>
              <Plus className="w-4 h-4" />
              Create New Activity
            </Button>
            <Button variant="ghost" size="icon" onClick={handleLogout}>
              <LogOut className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-12 gap-6">
          {/* Left Column - Learners */}
          <div className="col-span-3">
            <Card className="therapy-shadow">
              <CardHeader className="flex flex-row items-center justify-between pb-4">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Users className="w-5 h-5 text-primary" />
                  My Learners
                </CardTitle>
                <Dialog open={showAddLearner} onOpenChange={setShowAddLearner}>
                  <DialogTrigger asChild>
                    <Button variant="soft" size="sm">
                      <Plus className="w-4 h-4" />
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Add New Learner</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4 pt-4">
                      <div className="space-y-2">
                        <Label htmlFor="learnerName">Child Name</Label>
                        <Input
                          id="learnerName"
                          value={newLearner.name}
                          onChange={(e) => setNewLearner({ ...newLearner, name: e.target.value })}
                          placeholder="Enter child's name"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="learnerAge">Age</Label>
                        <Input
                          id="learnerAge"
                          type="number"
                          value={newLearner.age}
                          onChange={(e) => setNewLearner({ ...newLearner, age: e.target.value })}
                          placeholder="Enter age"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="learnerLanguage">Preferred Language</Label>
                        <Select
                          value={newLearner.preferredLanguage}
                          onValueChange={(value: Language) => 
                            setNewLearner({ ...newLearner, preferredLanguage: value })
                          }
                        >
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
                      <Button variant="therapy" className="w-full" onClick={handleAddLearner}>
                        Save Learner
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </CardHeader>
              <CardContent className="space-y-3">
                {learners.map((learner) => (
                  <div
                    key={learner.id}
                    className="p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-therapy-teal-light flex items-center justify-center text-therapy-teal font-bold text-sm">
                        {learner.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-medium text-foreground text-sm">{learner.name}</p>
                        <p className="text-xs text-muted-foreground">
                          Age {learner.age} • {learner.preferredLanguage.charAt(0).toUpperCase() + learner.preferredLanguage.slice(1)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
                {learners.length === 0 && (
                  <p className="text-sm text-muted-foreground text-center py-4">
                    No learners yet. Add your first learner!
                  </p>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Center Column - Activities */}
          <div className="col-span-5">
            <Card className="therapy-shadow">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg flex items-center gap-2">
                  <LayoutGrid className="w-5 h-5 text-primary" />
                  My Activities
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  {activities.map((activity) => (
                    <div
                      key={activity.id}
                      className="p-4 rounded-xl border border-border bg-card hover:border-primary/30 transition-all duration-200 group"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <Badge className={activityTypeColors[activity.type]}>
                          {activityTypeLabels[activity.type]}
                        </Badge>
                      </div>
                      <h3 className="font-semibold text-foreground mb-3">{activity.name}</h3>
                      <div className="flex gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="flex-1"
                          onClick={() => navigate(`/therapist/create/${activity.type}?edit=${activity.id}`)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="flex-1"
                          onClick={() => navigate(`/preview/${activity.id}`)}
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="flex-1"
                          onClick={() => setAssigningActivity(activity)}
                        >
                          <Send className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
                {activities.length === 0 && (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground mb-4">No activities yet</p>
                    <Button variant="therapy" onClick={() => navigate('/therapist/create')}>
                      Create Your First Activity
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Progress Overview */}
          <div className="col-span-4">
            <Card className="therapy-shadow">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  Learner Progress
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {getProgressEntries().map((entry) => (
                    <div
                      key={entry.assignmentId}
                      className="p-3 rounded-lg border border-border hover:border-primary/30 transition-colors cursor-pointer"
                      onClick={() => navigate(`/therapist/review/${entry.activityId}/${entry.learnerId}`)}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-sm text-foreground">{entry.childName}</span>
                        <Badge className={statusColors[entry.status]} variant="secondary">
                          {entry.status.replace('-', ' ')}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{entry.activityName}</p>
                      <p className="text-xs text-muted-foreground mt-1">{entry.lastUpdate}</p>
                    </div>
                  ))}
                  {getProgressEntries().length === 0 && (
                    <p className="text-sm text-muted-foreground text-center py-4">
                      No assignments yet. Assign activities to learners to track progress.
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      {/* Assign Activity Modal */}
      {assigningActivity && (
        <AssignActivityModal
          activity={assigningActivity}
          open={!!assigningActivity}
          onClose={() => setAssigningActivity(null)}
        />
      )}
    </div>
  );
};

export default TherapistDashboard;
