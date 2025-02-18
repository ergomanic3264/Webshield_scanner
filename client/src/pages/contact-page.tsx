import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Mail, Phone, MapPin } from "lucide-react";
import { MatrixBackground } from "@/components/matrix-background";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background relative">
      <MatrixBackground />
      <main className="max-w-screen-xl mx-auto px-4 py-8 lg:pl-72">
        <Card className="bg-card/50 backdrop-blur">
          <CardHeader>
            <div className="flex items-center gap-2 mb-4">
              <Shield className="h-8 w-8 text-primary" />
              <CardTitle className="text-2xl">Contact Us</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6">
              <p className="text-lg text-muted-foreground">
                Have questions about WebShield Scanner? We're here to help.
                Contact us through any of the following channels:
              </p>
              
              <div className="grid gap-4">
                <div className="flex items-center gap-2">
                  <Mail className="h-5 w-5 text-primary" />
                  <span>support@webshield-scanner.com</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-5 w-5 text-primary" />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-primary" />
                  <span>123 Security Street, Cyber City, CC 12345</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
