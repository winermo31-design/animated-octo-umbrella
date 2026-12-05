import { Link, useRouterState } from "@tanstack/react-router";
import { CalendarDays, Home, LogOut, Settings, Users } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { avatarUrl, displayName, initials } from "@/lib/profile";
import { cn } from "@/lib/utils";

const NAV = [
  { label: "Home", to: "/", icon: Home },
  { label: "Plan", to: "/schedule", icon: CalendarDays },
  { label: "Rooms", to: "/teams", icon: Users },
];

function Mark() {
  return (
    <span className="grid h-9 w-9 place-items-center rounded-2xl bg-primary text-primary-foreground">
      <span className="flex items-end gap-[3px]">
        <span className="h-2 w-[3px] rounded-full bg-current" />
        <span className="h-4 w-[3px] rounded-full bg-current" />
        <span className="h-3 w-[3px] rounded-full bg-current" />
      </span>
    </span>
  );
}

function PersonAvatar({ name, picture, className }) {
  return (
    <Avatar className={cn("h-8 w-8", className)}>
      {picture ? <AvatarImage src={picture} alt={name} /> : null}
      <AvatarFallback className="bg-primary text-[11px] font-semibold text-primary-foreground">
        {initials(name)}
      </AvatarFallback>
    </Avatar>
  );
}

export function AppShell({ children }) {
  const { user, logout } = useAuth();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const name = displayName(user);
  const picture = avatarUrl(user);
  const active = (to) => (to === "/" ? pathname === "/" : pathname.startsWith(to));

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <aside className="hidden w-60 shrink-0 flex-col border-r border-border bg-[#f4f7f5] sm:flex">
        <Link to="/" className="flex h-14 items-center gap-2.5 px-4">
          <Mark />
          <span className="font-display text-[1.3rem] font-semibold leading-none">Syncora</span>
        </Link>

        <nav className="space-y-0.5 px-2 pt-2">
          {NAV.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-2.5 py-2 text-[15px] transition-colors",
                  active(item.to)
                    ? "bg-[#e2f2e9] font-medium text-[#1a7a49]"
                    : "text-muted-foreground hover:bg-black/5 hover:text-foreground"
                )}
              >
                <Icon className="h-[18px] w-[18px]" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto p-2">
          <div className="flex items-center gap-2 rounded-lg border border-border bg-white px-2 py-1.5">
            <PersonAvatar name={name} picture={picture} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{name}</p>
              <p className="truncate text-[11px] text-muted-foreground">{user?.email}</p>
            </div>
            <Link
              to="/profile"
              aria-label="Edit profile"
              className="grid h-8 w-8 place-items-center rounded-md text-muted-foreground hover:bg-secondary hover:text-foreground"
            >
              <Settings className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={() => logout()}
              aria-label="Sign out"
              className="grid h-8 w-8 place-items-center rounded-md text-muted-foreground hover:bg-secondary hover:text-foreground"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        <header className="flex h-14 shrink-0 items-center gap-2 border-b border-border bg-white px-3 sm:hidden">
          <Link to="/" className="flex items-center gap-2">
            <Mark />
            <span className="font-display text-[1.15rem] font-semibold leading-none">Syncora</span>
          </Link>
          <nav className="ml-auto flex items-center gap-0.5">
            {NAV.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-label={item.label}
                  className={cn(
                    "grid h-9 w-9 place-items-center rounded-lg",
                    active(item.to)
                      ? "bg-[#e2f2e9] text-[#1a7a49]"
                      : "text-muted-foreground hover:bg-secondary"
                  )}
                >
                  <Icon className="h-[18px] w-[18px]" />
                </Link>
              );
            })}
          </nav>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-9 w-9 rounded-full p-0">
                <PersonAvatar name={name} picture={picture} />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel className="truncate text-xs font-normal text-muted-foreground">
                {user?.email}
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild className="gap-2">
                <Link to="/profile">
                  <Settings className="h-4 w-4" /> Edit profile
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => logout()} className="gap-2">
                <LogOut className="h-4 w-4" /> Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>

        <main className="min-h-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
