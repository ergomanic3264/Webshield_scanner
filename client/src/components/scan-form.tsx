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
import { Card, CardContent } from "@/components/ui/card";
import { Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const scanTypes = [
  { id: "nmap", name: "Nmap Scan" },
  { id: "zap", name: "ZAP Scan" },
  { id: "openvas", name: "OpenVAS Scan" },
];

type ScanFormProps = {
  onScanStart: () => void;
  onScanComplete: () => void;
};

export function ScanForm({ onScanStart, onScanComplete }: ScanFormProps) {
  const [progress, setProgress] = useState(0);
  const [scanning, setScanning] = useState(false);
  const { toast } = useToast();
  const [_, setLocation] = useLocation();

  const form = useForm({
    resolver: zodResolver(insertScanSchema),
    defaultValues: {
      target: "",
      scanType: "",
    },
  });

  const mockScan = async () => {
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
                  <FormLabel>Scan Type</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a scan type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {scanTypes.map((type) => (
                        <SelectItem key={type.id} value={type.id}>
                          {type.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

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