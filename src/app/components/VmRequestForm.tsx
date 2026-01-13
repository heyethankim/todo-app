import { useState } from 'react';
import { Sparkles, Server, Clock, Database, Cpu, HardDrive, ArrowRight, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';

interface OutcomeTemplate {
  id: string;
  title: string;
  description: string;
  examples: string[];
  estimatedSetup: string;
  suggestedConfig: {
    cpu: string;
    memory: string;
    storage: string;
    gpu?: string;
    preInstalledSoftware: string[];
  };
}

const outcomeTemplates: OutcomeTemplate[] = [
  {
    id: 'ml-training',
    title: 'Train Machine Learning Model',
    description: 'Build and train ML models for predictions, classifications, or forecasting',
    examples: [
      'Build a supply chain forecast model',
      'Create a customer churn prediction system',
      'Develop an image classification model'
    ],
    estimatedSetup: '15-20 minutes',
    suggestedConfig: {
      cpu: '16 vCPUs',
      memory: '64 GB RAM',
      storage: '500 GB NVMe SSD',
      gpu: '2x NVIDIA A100',
      preInstalledSoftware: ['Python 3.11', 'PyTorch', 'TensorFlow', 'scikit-learn', 'Jupyter', 'Pandas', 'NumPy']
    }
  },
  {
    id: 'data-analysis',
    title: 'Analyze Large Datasets',
    description: 'Process and analyze large volumes of data for insights and reporting',
    examples: [
      'Analyze customer behavior patterns across 10M records',
      'Process financial transaction data for anomaly detection',
      'Generate insights from IoT sensor data'
    ],
    estimatedSetup: '10-15 minutes',
    suggestedConfig: {
      cpu: '32 vCPUs',
      memory: '128 GB RAM',
      storage: '1 TB NVMe SSD',
      preInstalledSoftware: ['Python 3.11', 'Apache Spark', 'Pandas', 'Dask', 'Jupyter', 'PostgreSQL', 'R']
    }
  },
  {
    id: 'web-api',
    title: 'Deploy Web Application or API',
    description: 'Host a web application, REST API, or microservice',
    examples: [
      'Deploy a customer-facing dashboard',
      'Host a REST API for mobile apps',
      'Run a real-time data processing service'
    ],
    estimatedSetup: '5-10 minutes',
    suggestedConfig: {
      cpu: '8 vCPUs',
      memory: '32 GB RAM',
      storage: '250 GB SSD',
      preInstalledSoftware: ['Node.js', 'Python', 'Docker', 'Nginx', 'PostgreSQL', 'Redis', 'PM2']
    }
  },
  {
    id: 'inference',
    title: 'Run AI Model Inference',
    description: 'Deploy and serve trained models for real-time predictions',
    examples: [
      'Serve a recommendation engine API',
      'Deploy a real-time fraud detection model',
      'Host a natural language processing service'
    ],
    estimatedSetup: '10-15 minutes',
    suggestedConfig: {
      cpu: '12 vCPUs',
      memory: '48 GB RAM',
      storage: '300 GB SSD',
      gpu: '1x NVIDIA A100',
      preInstalledSoftware: ['Python 3.11', 'TensorFlow Serving', 'FastAPI', 'ONNX Runtime', 'Docker', 'Nginx']
    }
  },
  {
    id: 'custom',
    title: 'Custom Outcome',
    description: 'Describe your specific use case and we\'ll recommend the right setup',
    examples: [
      'Any custom workflow or requirement',
    ],
    estimatedSetup: 'Varies',
    suggestedConfig: {
      cpu: 'To be determined',
      memory: 'To be determined',
      storage: 'To be determined',
      preInstalledSoftware: []
    }
  }
];

interface VmRequestFormProps {
  onSubmit: (request: {
    template: string;
    description: string;
    config: OutcomeTemplate['suggestedConfig'];
  }) => void;
}

export function VmRequestForm({ onSubmit }: VmRequestFormProps) {
  const [selectedTemplate, setSelectedTemplate] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [step, setStep] = useState<'select' | 'describe' | 'review'>('select');

  const selectedTemplateData = outcomeTemplates.find(t => t.id === selectedTemplate);

  const handleTemplateSelect = (templateId: string) => {
    setSelectedTemplate(templateId);
    setStep('describe');
  };

  const handleBack = () => {
    if (step === 'describe') {
      setStep('select');
    } else if (step === 'review') {
      setStep('describe');
    }
  };

  const handleContinue = () => {
    if (step === 'describe' && description.trim()) {
      setStep('review');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedTemplateData && description.trim()) {
      onSubmit({
        template: selectedTemplate,
        description,
        config: selectedTemplateData.suggestedConfig
      });
      // Reset form
      setSelectedTemplate('');
      setDescription('');
      setStep('select');
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Sparkles className="size-5 text-primary" />
          <CardTitle>Request VM - Outcome Based</CardTitle>
        </div>
        <CardDescription>
          Tell us what you want to accomplish, we'll handle the infrastructure
        </CardDescription>
      </CardHeader>
      <CardContent>
        {/* Step Indicator */}
        <div className="flex items-center gap-2 mb-6">
          <div className={`flex items-center gap-2 ${step === 'select' ? 'text-primary' : 'text-muted-foreground'}`}>
            <div className={`flex size-8 items-center justify-center rounded-full border-2 ${
              step !== 'select' ? 'border-primary bg-primary text-primary-foreground' : 'border-current'
            }`}>
              {step !== 'select' ? <CheckCircle className="size-4" /> : '1'}
            </div>
            <span className="text-sm font-medium">Choose Outcome</span>
          </div>
          <ArrowRight className="size-4 text-muted-foreground" />
          <div className={`flex items-center gap-2 ${step === 'describe' ? 'text-primary' : 'text-muted-foreground'}`}>
            <div className={`flex size-8 items-center justify-center rounded-full border-2 ${
              step === 'review' ? 'border-primary bg-primary text-primary-foreground' : 'border-current'
            }`}>
              {step === 'review' ? <CheckCircle className="size-4" /> : '2'}
            </div>
            <span className="text-sm font-medium">Describe Goal</span>
          </div>
          <ArrowRight className="size-4 text-muted-foreground" />
          <div className={`flex items-center gap-2 ${step === 'review' ? 'text-primary' : 'text-muted-foreground'}`}>
            <div className="flex size-8 items-center justify-center rounded-full border-2 border-current">
              3
            </div>
            <span className="text-sm font-medium">Review & Launch</span>
          </div>
        </div>

        {/* Step 1: Select Template */}
        {step === 'select' && (
          <div className="space-y-4">
            <div>
              <Label className="text-base">What do you want to accomplish?</Label>
              <p className="text-sm text-muted-foreground mt-1">
                Select the outcome that best matches your goal
              </p>
            </div>
            
            <RadioGroup value={selectedTemplate} onValueChange={handleTemplateSelect}>
              <div className="space-y-3">
                {outcomeTemplates.map((template) => (
                  <label
                    key={template.id}
                    className={`flex cursor-pointer rounded-lg border-2 p-4 transition-all ${
                      selectedTemplate === template.id
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <RadioGroupItem value={template.id} className="mt-1" />
                    <div className="ml-3 flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-medium">{template.title}</p>
                        {template.gpu && (
                          <Badge variant="secondary" className="text-xs">GPU</Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">
                        {template.description}
                      </p>
                      <div className="mt-2">
                        <p className="text-xs font-medium text-muted-foreground mb-1">Examples:</p>
                        <ul className="text-xs text-muted-foreground space-y-0.5">
                          {template.examples.map((example, idx) => (
                            <li key={idx}>• {example}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            </RadioGroup>
          </div>
        )}

        {/* Step 2: Describe Goal */}
        {step === 'describe' && selectedTemplateData && (
          <div className="space-y-6">
            <div className="rounded-lg border bg-muted/50 p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="font-medium">{selectedTemplateData.title}</span>
              </div>
              <p className="text-sm text-muted-foreground">
                {selectedTemplateData.description}
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description" className="text-base">
                Describe what you want to build
              </Label>
              <p className="text-sm text-muted-foreground">
                Be specific about your goal. The more detail you provide, the better we can configure your environment.
              </p>
              <Textarea
                id="description"
                placeholder={`Example: ${selectedTemplateData.examples[0]}\n\nInclude details like:\n• What data you'll be working with\n• Expected scale or volume\n• Any specific frameworks or tools you prefer\n• Timeline and performance requirements`}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="min-h-[200px] resize-none"
              />
              <p className="text-xs text-muted-foreground">
                {description.length} characters
              </p>
            </div>

            <div className="flex gap-2">
              <Button type="button" variant="outline" onClick={handleBack}>
                Back
              </Button>
              <Button 
                type="button" 
                onClick={handleContinue} 
                disabled={!description.trim()}
                className="flex-1"
              >
                Continue to Review
                <ArrowRight className="ml-2 size-4" />
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Review */}
        {step === 'review' && selectedTemplateData && (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <div>
                <Label className="text-base">Your Goal</Label>
                <div className="mt-2 rounded-lg border bg-muted/50 p-4">
                  <p className="text-sm whitespace-pre-wrap">{description}</p>
                </div>
              </div>

              <div>
                <Label className="text-base">Recommended Configuration</Label>
                <p className="text-sm text-muted-foreground mt-1 mb-3">
                  Based on your goal, we've configured the optimal setup
                </p>
                
                <div className="space-y-3">
                  <div className="rounded-lg border p-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="flex items-center gap-3">
                        <div className="rounded-full bg-blue-100 p-2 text-blue-700">
                          <Cpu className="size-4" />
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">CPU</p>
                          <p className="text-sm font-medium">{selectedTemplateData.suggestedConfig.cpu}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <div className="rounded-full bg-purple-100 p-2 text-purple-700">
                          <Database className="size-4" />
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Memory</p>
                          <p className="text-sm font-medium">{selectedTemplateData.suggestedConfig.memory}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <div className="rounded-full bg-green-100 p-2 text-green-700">
                          <HardDrive className="size-4" />
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Storage</p>
                          <p className="text-sm font-medium">{selectedTemplateData.suggestedConfig.storage}</p>
                        </div>
                      </div>
                      
                      {selectedTemplateData.suggestedConfig.gpu && (
                        <div className="flex items-center gap-3">
                          <div className="rounded-full bg-orange-100 p-2 text-orange-700">
                            <Server className="size-4" />
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">GPU</p>
                            <p className="text-sm font-medium">{selectedTemplateData.suggestedConfig.gpu}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="rounded-lg border p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Clock className="size-4 text-muted-foreground" />
                      <p className="text-sm font-medium">Estimated Setup Time</p>
                    </div>
                    <p className="text-sm text-muted-foreground">{selectedTemplateData.estimatedSetup}</p>
                  </div>

                  {selectedTemplateData.suggestedConfig.preInstalledSoftware.length > 0 && (
                    <div className="rounded-lg border p-4">
                      <p className="text-sm font-medium mb-3">Pre-installed Software</p>
                      <div className="flex flex-wrap gap-2">
                        {selectedTemplateData.suggestedConfig.preInstalledSoftware.map((software) => (
                          <Badge key={software} variant="secondary">
                            {software}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="rounded-lg border-2 border-dashed bg-primary/5 p-4">
              <p className="text-sm">
                <span className="font-medium">Ready to launch:</span> Your VM will be provisioned in Canada with full sovereignty compliance. You'll receive access credentials via email once setup is complete.
              </p>
            </div>

            <div className="flex gap-2">
              <Button type="button" variant="outline" onClick={handleBack}>
                Back
              </Button>
              <Button type="submit" className="flex-1 gap-2">
                <Sparkles className="size-4" />
                Launch Virtual Machine
              </Button>
            </div>
          </form>
        )}
      </CardContent>
    </Card>
  );
}
