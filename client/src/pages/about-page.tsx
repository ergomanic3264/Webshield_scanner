import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield } from "lucide-react";
import { MatrixBackground } from "@/components/matrix-background";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background relative">
      <MatrixBackground />
      <main className="max-w-screen-xl mx-auto px-4 py-8 lg:pl-72">
        <Card className="bg-card/50 backdrop-blur">
          <CardHeader>
            <div className="flex items-center gap-2 mb-4">
              <Shield className="h-8 w-8 text-primary" />
              <CardTitle className="text-2xl">About WebShield Scanner</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="prose prose-invert">
            <p>
              WebShield Scanner is a comprehensive web vulnerability scanning tool
              designed to help identify security risks in web applications. Our
              platform integrates multiple scanning engines to provide thorough
              security assessments.
            </p>
            <h3>Key Features</h3>
            <ul>
              <li>Multiple scanning engines (Nmap, ZAP, OpenVAS)</li>
              <li>Detailed vulnerability reports</li>
              <li>Risk severity classification</li>
              <li>User-friendly interface</li>
            </ul>
            <h3>Our Mission</h3>
            <p>
              We aim to make web security accessible to everyone by providing
              powerful scanning tools with an intuitive interface. Our goal is to
              help organizations identify and address security vulnerabilities
              before they can be exploited.
            </p>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
