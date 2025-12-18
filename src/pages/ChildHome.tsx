import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useTherapyStore } from '@/stores/therapyStore';
import { LogOut, Star } from 'lucide-react';

const activityTypeIcons: Record<string, string> = {
  aac: '🗣️',
  matching: '🧩',
  'visual-schedule': '📋',
  speech: '🎤',
};

const activityColors: Record<string, string> = {
  aac: 'bg-therapy-teal-light border-therapy-teal',
  matching: 'bg-therapy-coral-light border-therapy-coral',
  'visual-schedule': 'bg-therapy-amber-light border-therapy-amber',
  speech: 'bg-therapy-lavender-light border-therapy-lavender',
};

const ChildHome = () => {
  const navigate = useNavigate();
  const { currentChildId, learners, activities, assignments, logout } = useTherapyStore();

  const learner = learners.find((l) => l.id === currentChildId);
  const myAssignments = assignments.filter((a) => a.learnerId === currentChildId);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleStartActivity = (activityId: string) => {
    navigate(`/child/activity/${activityId}`);
  };

  if (!learner) {
    return (
      <div className="min-h-screen bg-therapy-coral-light flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-foreground mb-4">Learner not found</p>
          <Button variant="child" onClick={() => navigate('/login')}>
            Go Back
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: 'var(--gradient-hero)' }}>
      {/* Header */}
      <header className="bg-card/90 backdrop-blur-sm border-b border-border p-6">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-therapy-amber flex items-center justify-center text-3xl">
              {learner.name.charAt(0)}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Hi, {learner.name.split(' ')[0]}!</h1>
              <p className="text-muted-foreground">Let's learn something fun today</p>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={handleLogout}>
            <LogOut className="w-6 h-6" />
          </Button>
        </div>
      </header>

      {/* Activities */}
      <main className="p-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
            <Star className="w-6 h-6 text-therapy-amber" />
            My Activities
          </h2>

          {myAssignments.length === 0 ? (
            <div className="bg-card rounded-3xl p-12 text-center therapy-shadow">
              <div className="text-6xl mb-4">🎉</div>
              <p className="text-xl text-foreground font-medium mb-2">No activities yet!</p>
              <p className="text-muted-foreground">Check back soon for new activities.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-6">
              {myAssignments.map((assignment, index) => {
                const activity = activities.find((a) => a.id === assignment.activityId);
                if (!activity) return null;

                return (
                  <button
                    key={assignment.id}
                    onClick={() => handleStartActivity(activity.id)}
                    className={`${activityColors[activity.type]} border-4 rounded-3xl p-8 text-left transition-all duration-300 hover:scale-[1.03] active:scale-[0.97] therapy-shadow animate-slide-up`}
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="text-6xl mb-4">
                      {activityTypeIcons[activity.type]}
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2">
                      {activity.name}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      Tap to start!
                    </p>
                    {assignment.status === 'completed' && (
                      <div className="mt-4 inline-flex items-center gap-2 bg-therapy-sage-light text-therapy-sage px-3 py-1 rounded-full text-sm font-medium">
                        ✓ Completed
                      </div>
                    )}
                    {assignment.status === 'in-progress' && (
                      <div className="mt-4 inline-flex items-center gap-2 bg-therapy-amber-light text-therapy-amber px-3 py-1 rounded-full text-sm font-medium">
                        ⏳ In Progress
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default ChildHome;
