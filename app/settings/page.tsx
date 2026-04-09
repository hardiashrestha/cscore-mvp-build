'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { DashboardHeader } from '@/components/dashboard-header'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Field, FieldLabel, FieldGroup } from '@/components/ui/field'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { User, Building, Bell, Shield, CreditCard } from 'lucide-react'

export default function SettingsPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [profileData, setProfileData] = useState({
    name: '',
    email: '',
    company: '',
    phone: ''
  })
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    const authData = localStorage.getItem('cscore_auth')
    if (!authData) {
      router.push('/login')
      return
    }

    const auth = JSON.parse(authData)
    setUser(auth.user)
    setProfileData({
      name: auth.user.name || '',
      email: auth.user.email || '',
      company: auth.user.company || '',
      phone: ''
    })
  }, [router])

  const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setProfileData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const handleSaveProfile = async () => {
    setIsSaving(true)
    
    // Mock save - in production, send to backend
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Update localStorage
    const authData = JSON.parse(localStorage.getItem('cscore_auth') || '{}')
    authData.user = {
      ...authData.user,
      ...profileData
    }
    localStorage.setItem('cscore_auth', JSON.stringify(authData))
    setUser(authData.user)
    
    setIsSaving(false)
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader user={user} />

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold font-space-grotesk mb-2">Settings</h1>
            <p className="text-muted-foreground">
              Manage your account settings and preferences
            </p>
          </div>

          <Tabs defaultValue="profile" className="space-y-6">
            <TabsList className="grid w-full grid-cols-2 lg:grid-cols-5">
              <TabsTrigger value="profile">
                <User className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Profile</span>
              </TabsTrigger>
              <TabsTrigger value="company">
                <Building className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Company</span>
              </TabsTrigger>
              <TabsTrigger value="notifications">
                <Bell className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Notifications</span>
              </TabsTrigger>
              <TabsTrigger value="security">
                <Shield className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Security</span>
              </TabsTrigger>
              <TabsTrigger value="billing">
                <CreditCard className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Billing</span>
              </TabsTrigger>
            </TabsList>

            {/* Profile Tab */}
            <TabsContent value="profile">
              <Card>
                <CardHeader>
                  <CardTitle>Profile Information</CardTitle>
                  <CardDescription>
                    Update your personal information and contact details
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <FieldGroup>
                    <Field>
                      <FieldLabel>Full Name</FieldLabel>
                      <Input
                        type="text"
                        name="name"
                        value={profileData.name}
                        onChange={handleProfileChange}
                      />
                    </Field>
                  </FieldGroup>

                  <FieldGroup>
                    <Field>
                      <FieldLabel>Email</FieldLabel>
                      <Input
                        type="email"
                        name="email"
                        value={profileData.email}
                        onChange={handleProfileChange}
                      />
                    </Field>
                  </FieldGroup>

                  <FieldGroup>
                    <Field>
                      <FieldLabel>Phone Number</FieldLabel>
                      <Input
                        type="tel"
                        name="phone"
                        placeholder="+1 (555) 123-4567"
                        value={profileData.phone}
                        onChange={handleProfileChange}
                      />
                    </Field>
                  </FieldGroup>

                  <Button onClick={handleSaveProfile} disabled={isSaving}>
                    {isSaving ? 'Saving...' : 'Save Changes'}
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Company Tab */}
            <TabsContent value="company">
              <Card>
                <CardHeader>
                  <CardTitle>Company Information</CardTitle>
                  <CardDescription>
                    Manage your organization details
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <FieldGroup>
                    <Field>
                      <FieldLabel>Company Name</FieldLabel>
                      <Input
                        type="text"
                        name="company"
                        value={profileData.company}
                        onChange={handleProfileChange}
                      />
                    </Field>
                  </FieldGroup>

                  <FieldGroup>
                    <Field>
                      <FieldLabel>Industry</FieldLabel>
                      <Input
                        type="text"
                        placeholder="e.g., Carbon Markets, Sustainability"
                      />
                    </Field>
                  </FieldGroup>

                  <FieldGroup>
                    <Field>
                      <FieldLabel>Company Size</FieldLabel>
                      <Input
                        type="text"
                        placeholder="e.g., 10-50 employees"
                      />
                    </Field>
                  </FieldGroup>

                  <Button onClick={handleSaveProfile} disabled={isSaving}>
                    {isSaving ? 'Saving...' : 'Save Changes'}
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Notifications Tab */}
            <TabsContent value="notifications">
              <Card>
                <CardHeader>
                  <CardTitle>Notification Preferences</CardTitle>
                  <CardDescription>
                    Choose how you want to be notified
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between py-3 border-b border-border">
                    <div>
                      <h4 className="font-medium">Analysis Complete</h4>
                      <p className="text-sm text-muted-foreground">
                        Get notified when your document analysis is complete
                      </p>
                    </div>
                    <input type="checkbox" defaultChecked className="rounded" />
                  </div>

                  <div className="flex items-center justify-between py-3 border-b border-border">
                    <div>
                      <h4 className="font-medium">Risk Alerts</h4>
                      <p className="text-sm text-muted-foreground">
                        Receive alerts for high-risk findings
                      </p>
                    </div>
                    <input type="checkbox" defaultChecked className="rounded" />
                  </div>

                  <div className="flex items-center justify-between py-3 border-b border-border">
                    <div>
                      <h4 className="font-medium">Product Updates</h4>
                      <p className="text-sm text-muted-foreground">
                        Stay informed about new features and improvements
                      </p>
                    </div>
                    <input type="checkbox" className="rounded" />
                  </div>

                  <Button>Save Preferences</Button>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Security Tab */}
            <TabsContent value="security">
              <Card>
                <CardHeader>
                  <CardTitle>Security Settings</CardTitle>
                  <CardDescription>
                    Manage your password and security preferences
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <FieldGroup>
                    <Field>
                      <FieldLabel>Current Password</FieldLabel>
                      <Input type="password" placeholder="Enter current password" />
                    </Field>
                  </FieldGroup>

                  <FieldGroup>
                    <Field>
                      <FieldLabel>New Password</FieldLabel>
                      <Input type="password" placeholder="Enter new password" />
                    </Field>
                  </FieldGroup>

                  <FieldGroup>
                    <Field>
                      <FieldLabel>Confirm New Password</FieldLabel>
                      <Input type="password" placeholder="Confirm new password" />
                    </Field>
                  </FieldGroup>

                  <Button>Update Password</Button>

                  <div className="pt-6 mt-6 border-t border-border">
                    <h4 className="font-medium mb-2">Two-Factor Authentication</h4>
                    <p className="text-sm text-muted-foreground mb-4">
                      Add an extra layer of security to your account
                    </p>
                    <Button variant="outline">Enable 2FA</Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Billing Tab */}
            <TabsContent value="billing">
              <Card>
                <CardHeader>
                  <CardTitle>Billing & Subscription</CardTitle>
                  <CardDescription>
                    Manage your subscription and payment methods
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="p-4 rounded-lg border border-border bg-muted/30">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold">Current Plan</h4>
                      <span className="text-sm bg-primary/10 text-primary px-3 py-1 rounded-full">
                        Starter
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">
                      Free plan with 5 documents per month
                    </p>
                    <Button variant="outline">Upgrade Plan</Button>
                  </div>

                  <div>
                    <h4 className="font-medium mb-4">Payment Methods</h4>
                    <div className="p-4 rounded-lg border border-border flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-8 bg-muted rounded flex items-center justify-center">
                          <CreditCard className="w-5 h-5 text-muted-foreground" />
                        </div>
                        <div>
                          <p className="font-medium text-sm">No payment method</p>
                          <p className="text-xs text-muted-foreground">Add a card to upgrade</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">Add Card</Button>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium mb-4">Billing History</h4>
                    <div className="text-center py-8 text-muted-foreground text-sm">
                      No billing history available
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}
