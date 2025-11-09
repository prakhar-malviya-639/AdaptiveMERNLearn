import { useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { User, Mail, Shield, CalendarClock } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export function TeacherProfile() {
  const user = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "null");
    } catch {
      return null;
    }
  }, []);

  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState<string>(user?.name || "");

  const updateMutation = useMutation({
    mutationFn: async (data: { name: string }) => apiRequest("PUT", "/api/user", data),
    onSuccess: (data: any) => {
      localStorage.setItem("user", JSON.stringify(data.user));
      setIsEditing(false);
      toast({ title: "Profile updated" });
    },
    onError: (err: any) => {
      toast({ title: "Update failed", description: err.message || "", variant: "destructive" });
    },
  });

  return (
    <div className="p-4 md:p-8 space-y-8 max-w-4xl mx-auto">
      <div className="space-y-2">
        <h1 className="font-heading font-bold text-3xl md:text-4xl">Your Profile</h1>
        <p className="text-muted-foreground">Manage your teacher account details</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="w-5 h-5" />
            Account Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="secondary" className="capitalize" data-testid="badge-role">
              {user?.role || "teacher"}
            </Badge>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <div className="text-sm text-muted-foreground flex items-center gap-2">
                <User className="w-4 h-4" /> Name
              </div>
              {isEditing ? (
                <Input value={name} onChange={(e) => setName(e.target.value)} data-testid="input-name" />
              ) : (
                <div className="font-medium" data-testid="text-name">{user?.name || "Teacher"}</div>
              )}
            </div>
            <div className="space-y-1">
              <div className="text-sm text-muted-foreground flex items-center gap-2">
                <Mail className="w-4 h-4" /> Email
              </div>
              <div className="font-medium" data-testid="text-email">{user?.email || "-"}</div>
            </div>
            <div className="space-y-1">
              <div className="text-sm text-muted-foreground flex items-center gap-2">
                <Shield className="w-4 h-4" /> Role
              </div>
              <div className="font-medium" data-testid="text-role">Teacher</div>
            </div>
            <div className="space-y-1">
              <div className="text-sm text-muted-foreground flex items-center gap-2">
                <CalendarClock className="w-4 h-4" /> Member Since
              </div>
              <div className="font-medium" data-testid="text-since">{new Date().getFullYear()}</div>
            </div>
          </div>

          <div className="pt-2 flex gap-2">
            {!isEditing ? (
              <Button variant="outline" onClick={() => setIsEditing(true)} data-testid="button-edit">Edit</Button>
            ) : (
              <>
                <Button onClick={() => updateMutation.mutate({ name })} disabled={updateMutation.isPending || name.trim().length < 2} data-testid="button-save">
                  {updateMutation.isPending ? "Saving..." : "Save"}
                </Button>
                <Button variant="ghost" onClick={() => { setIsEditing(false); setName(user?.name || ""); }} data-testid="button-cancel">
                  Cancel
                </Button>
              </>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}


