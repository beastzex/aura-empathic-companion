import React from 'react';
import { 
  User, 
  Info, 
  Settings, 
  Brain,
  Activity,
  Shield,
  Bell,
  Moon,
  LogOut,
  HelpCircle
} from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
  useSidebar,
} from '@/components/ui/sidebar';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

export function AppSidebar() {
  const { state } = useSidebar();
  const isCollapsed = state === 'collapsed';

  const profileItems = [
    { title: "My Profile", icon: User, content: "profile" },
    { title: "Activity", icon: Activity, content: "activity" },
    { title: "Privacy", icon: Shield, content: "privacy" },
  ];

  const infoItems = [
    { title: "About Aura", icon: Info, content: "about" },
    { title: "Wellness Tips", icon: Brain, content: "tips" },
    { title: "Support", icon: HelpCircle, content: "support" },
  ];

  const settingsItems = [
    { title: "Notifications", icon: Bell, content: "notifications" },
    { title: "Appearance", icon: Moon, content: "appearance" },
    { title: "General", icon: Settings, content: "general" },
  ];

  return (
    <Sidebar
      className={`${isCollapsed ? "w-16" : "w-72"} bg-sidebar-background border-r border-sidebar-border`}
      collapsible="icon"
    >
      <SidebarContent className="p-4">
        {/* Profile Section - Compact */}
        {!isCollapsed && (
          <Card className="glass-card p-4 mb-6">
            <div className="flex items-center gap-3">
              <Avatar className="w-10 h-10">
                <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white font-bold text-sm">
                  AU
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-white text-sm truncate">Anonymous User</h3>
                <p className="text-xs text-gray-400 truncate">Your wellness journey</p>
              </div>
            </div>
            <div className="mt-3 flex gap-2">
              <Badge variant="outline" className="text-xs bg-blue-500/20 text-blue-300 border-blue-400/30 px-2 py-0.5">
                Day 1
              </Badge>
              <Badge variant="outline" className="text-xs bg-green-500/20 text-green-300 border-green-400/30 px-2 py-0.5">
                Active
              </Badge>
            </div>
          </Card>
        )}

        {/* Profile Group */}
        <SidebarGroup className="mb-4">
          <SidebarGroupLabel className="text-blue-400 font-bold text-xs mb-2 uppercase tracking-wide">
            {isCollapsed ? "👤" : "Profile"}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-1">
              {profileItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    className="sidebar-item"
                    title={isCollapsed ? item.title : undefined}
                  >
                    <item.icon className="w-4 h-4 text-blue-400 flex-shrink-0" />
                    {!isCollapsed && <span className="ml-2 text-sm">{item.title}</span>}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Information Group */}
        <SidebarGroup className="mb-4">
          <SidebarGroupLabel className="text-purple-400 font-bold text-xs mb-2 uppercase tracking-wide">
            {isCollapsed ? "ℹ️" : "Information"}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-1">
              {infoItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    className="sidebar-item"
                    title={isCollapsed ? item.title : undefined}
                  >
                    <item.icon className="w-4 h-4 text-purple-400 flex-shrink-0" />
                    {!isCollapsed && <span className="ml-2 text-sm">{item.title}</span>}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Settings Group */}
        <SidebarGroup className="mb-4">
          <SidebarGroupLabel className="text-green-400 font-bold text-xs mb-2 uppercase tracking-wide">
            {isCollapsed ? "⚙️" : "Settings"}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-1">
              {settingsItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    className="sidebar-item"
                    title={isCollapsed ? item.title : undefined}
                  >
                    <item.icon className="w-4 h-4 text-green-400 flex-shrink-0" />
                    {!isCollapsed && <span className="ml-2 text-sm">{item.title}</span>}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Privacy Notice - Compact */}
        {!isCollapsed && (
          <Card className="glass-card p-3 mt-6 border border-green-400/30">
            <div className="flex items-start gap-2">
              <Shield className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-xs text-gray-300">
                  <strong className="text-green-400">Private:</strong> Conversations stay on device.
                </p>
              </div>
            </div>
          </Card>
        )}

        {/* Logout Button */}
        <div className="mt-auto pt-4">
          <Button
            variant="outline"
            className={`w-full border-red-400/30 hover:bg-red-500/20 transition-all duration-200 rounded-lg ${isCollapsed ? 'p-2' : 'p-2'}`}
            title={isCollapsed ? "Sign Out" : undefined}
          >
            <LogOut className="w-4 h-4 text-red-400" />
            {!isCollapsed && <span className="ml-2 text-red-400 text-sm">Sign Out</span>}
          </Button>
        </div>
      </SidebarContent>
    </Sidebar>
  );
}
