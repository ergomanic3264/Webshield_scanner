import { useState } from "react";
import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertScanSchema } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent } from "@/components/ui/card";
import { Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const scanEngines = [
  { 
    id: "nmap",
    name: "Nmap Scan",
    description: "Network exploration and security scanning",
    options: [
      { id: "os", label: "OS Version Detection" },
      { id: "ports", label: "Open Ports Scan" },
      { id: "version", label: "Service Version Detection" }
    ]
  },
  { 
    id: "zap",
    name: "ZAP Scan",
    description: "Web application security scanner",
    options: [
      { id: "active", label: "Active Scan" },
      { id: "ajax", label: "Ajax Spider" },
      { id: "spider", label: "Traditional Spider" }
    ]
  },
  { 
    id: "openvas",
    name: "OpenVAS Scan",
    description: "Comprehensive vulnerability assessment",
    options: [
      { id: "full", label: "Full System Scan" }
    ]
  }
];

type ScanFormProps = {
  onScanStart: () => void;
  onScanComplete: () => void;
};

export function ScanForm({ onScanStart, onScanComplete }: ScanFormProps) {
  const [progress, setProgress] = useState(0);
  const [scanning, setScanning] = useState(false);
  const [selectedEngine, setSelectedEngine] = useState("");
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const { toast } = useToast();
  const [_, setLocation] = useLocation();

  const form = useForm({
    resolver: zodResolver(insertScanSchema),
    defaultValues: {
      target: "",
      scanType: "",
    },
  });

  const handleEngineChange = (engineId: string) => {
    setSelectedEngine(engineId);
    setSelectedOptions([]);
    form.setValue("scanType", engineId);
  };

  const toggleOption = (optionId: string) => {
    setSelectedOptions(prev => {
      if (prev.includes(optionId)) {
        return prev.filter(id => id !== optionId);
      }
      return [...prev, optionId];
    });
  };

  const mockScan = async () => {
    if (selectedOptions.length === 0) {
      toast({
        title: "Error",
        description: "Please select at least one scan option",
        variant: "destructive"
      });
      return;
    }

    setScanning(true);
    onScanStart();

    for (let i = 0; i <= 100; i += 10) {
      setProgress(i);
      await new Promise((resolve) => setTimeout(resolve, 500));
    }

    setScanning(false);
    onScanComplete();
    toast({
      title: "Scan Complete",
      description: "Vulnerability scan has finished successfully.",
    });
    setLocation("/results");
  };

  const onSubmit = form.handleSubmit(async (data) => {
    await mockScan();
  });

  return (
    <Card className="bg-card/50 backdrop-blur">
      <CardContent className="pt-6">
        <Form {...form}>
          <form onSubmit={onSubmit} className="space-y-6">
            <FormField
              control={form.control}
              name="target"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Target URL or IP Address</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="https://example.com or 192.168.1.1"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="scanType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Scan Engine</FormLabel>
                  <Select
                    onValueChange={(value) => handleEngineChange(value)}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a scan engine" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {scanEngines.map((engine) => (
                        <SelectItem key={engine.id} value={engine.id}>
                          {engine.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            {selectedEngine && (
              <div className="space-y-4">
                <FormLabel>Scan Options</FormLabel>
                <div className="grid gap-4">
                  {scanEngines
                    .find(engine => engine.id === selectedEngine)
                    ?.options.map(option => (
                      <div key={option.id} className="flex items-center space-x-2">
                        <Checkbox
                          id={option.id}
                          checked={selectedOptions.includes(option.id)}
                          onCheckedChange={() => toggleOption(option.id)}
                        />
                        <label
                          htmlFor={option.id}
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                          {option.label}
                        </label>
                      </div>
                    ))}
                </div>
              </div>
            )}

            {scanning ? (
              <div className="space-y-4">
                <Progress value={progress} />
                <div className="flex items-center justify-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Scanning in progress...</span>
                </div>
              </div>
            ) : (
              <Button type="submit" className="w-full">
                Start Scan
              </Button>
            )}
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}