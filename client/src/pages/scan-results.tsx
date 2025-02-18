import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Shield, FileDown, ArrowLeft } from "lucide-react";
import { useLocation } from "wouter";
import { MatrixBackground } from "@/components/matrix-background";

export default function ScanResults() {
  const [_, setLocation] = useLocation();

  const mockResults = {
    high: 3,
    medium: 5,
    low: 8,
    vulnerabilities: [
      { severity: "high", title: "SQL Injection", description: "Possible SQL injection vulnerability detected" },
      { severity: "high", title: "XSS", description: "Cross-site scripting vulnerability found" },
      { severity: "medium", title: "Weak Password Policy", description: "Password policy does not meet security standards" },
    ]
  };

  const generatePDF = () => {
    // Create the report content
    const reportContent = `
      Scan Results Report
      Generated on: ${new Date().toLocaleString()}

      Summary:
      - High Risk Vulnerabilities: ${mockResults.high}
      - Medium Risk Vulnerabilities: ${mockResults.medium}
      - Low Risk Vulnerabilities: ${mockResults.low}

      Detailed Findings:
      ${mockResults.vulnerabilities.map(v => 
        `\n${v.severity.toUpperCase()} - ${v.title}\n${v.description}`
      ).join('\n')}
    `;

    // Create a blob and download it
    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `scan-report-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-background relative">
      <MatrixBackground />

      <main className="max-w-screen-xl mx-auto px-4 py-8 lg:pr-72">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-2">
            <Shield className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold">Scan Results</h1>
          </div>
          <div className="flex space-x-4">
            <Button variant="outline" onClick={() => setLocation("/")}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              New Scan
            </Button>
            <Button onClick={generatePDF}>
              <FileDown className="mr-2 h-4 w-4" />
              Download Report
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-card/50 backdrop-blur">
            <CardHeader>
              <CardTitle className="text-red-500">High Risk</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold">{mockResults.high}</div>
            </CardContent>
          </Card>
          <Card className="bg-card/50 backdrop-blur">
            <CardHeader>
              <CardTitle className="text-yellow-500">Medium Risk</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold">{mockResults.medium}</div>
            </CardContent>
          </Card>
          <Card className="bg-card/50 backdrop-blur">
            <CardHeader>
              <CardTitle className="text-green-500">Low Risk</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold">{mockResults.low}</div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          {mockResults.vulnerabilities.map((vuln, i) => (
            <Alert key={i} variant={vuln.severity === "high" ? "destructive" : "default"}>
              <h3 className="font-medium mb-1">{vuln.title}</h3>
              <AlertDescription>{vuln.description}</AlertDescription>
            </Alert>
          ))}
        </div>
      </main>
    </div>
  );
}