import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useTherapyStore } from '@/stores/therapyStore';
import { Heart, Sparkles } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

const Login = () => {
  const navigate = useNavigate();
  const { login, learners } = useTherapyStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleTherapistLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate login delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    if (email && password) {
      login('therapist');
      toast({
        title: "Welcome back!",
        description: "You've successfully logged in.",
      });
      navigate('/therapist/dashboard');
    } else {
      toast({
        title: "Login failed",
        description: "Please enter your email and password.",
        variant: "destructive",
      });
    }
    setIsLoading(false);
  };

  const handleChildAccess = (learnerId: string) => {
    login('child', learnerId);
    navigate('/child/home');
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left Side - Therapist Login */}
      <div className="flex-1 flex items-center justify-center p-8" style={{ background: 'var(--gradient-hero)' }}>
        <div className="w-full max-w-md animate-slide-up">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl therapy-gradient mb-4 therapy-shadow">
              <Heart className="w-8 h-8 text-primary-foreground" />
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-2">TherapyCanvas</h1>
            <p className="text-muted-foreground">Interactive Therapy Authoring Platform</p>
          </div>

          <Card className="therapy-shadow border-0">
            <CardHeader className="text-center">
              <CardTitle className="text-xl">Therapist Login</CardTitle>
              <CardDescription>Sign in to manage your learners and activities</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleTherapistLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="therapist@clinic.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-11"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-11"
                  />
                </div>
                <Button 
                  type="submit" 
                  variant="therapy" 
                  className="w-full" 
                  size="lg"
                  disabled={isLoading}
                >
                  {isLoading ? 'Signing in...' : 'Login as Therapist'}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Right Side - Child Quick Access */}
      <div className="w-96 bg-therapy-coral-light border-l border-border p-8 flex flex-col">
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-therapy-coral mb-3">
            <Sparkles className="w-6 h-6 text-primary-foreground" />
          </div>
          <h2 className="text-xl font-bold text-foreground">Child Access</h2>
          <p className="text-sm text-muted-foreground mt-1">Quick access for learners</p>
        </div>

        <div className="flex-1 space-y-3 overflow-auto">
          {learners.map((learner, index) => (
            <button
              key={learner.id}
              onClick={() => handleChildAccess(learner.id)}
              className="w-full p-4 bg-card rounded-xl border-2 border-transparent hover:border-therapy-coral transition-all duration-200 text-left therapy-shadow hover:scale-[1.02]"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-therapy-amber-light flex items-center justify-center text-therapy-amber font-bold">
                  {learner.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-foreground">{learner.name}</p>
                  <p className="text-sm text-muted-foreground">Age {learner.age}</p>
                </div>
              </div>
            </button>
          ))}
        </div>

        <p className="text-xs text-center text-muted-foreground mt-4">
          Select a learner to view their assigned activities
        </p>
      </div>
    </div>
  );
};

export default Login;
