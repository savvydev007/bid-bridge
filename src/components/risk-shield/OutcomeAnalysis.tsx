
import React from 'react';
import { Check, ThumbsUp, Lightbulb, Download, BarChart3, FileDown, ArrowUp, ArrowDown, HelpCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';

interface OutcomeAnalysisProps {
  activeScenario: string | null;
}

const OutcomeAnalysis: React.FC<OutcomeAnalysisProps> = ({ activeScenario }) => {
  return (
    <div className="p-6">
      {!activeScenario ? (
        <div className="text-center py-12">
          <BarChart3 className="h-12 w-12 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-700">No Analysis Available</h3>
          <p className="text-gray-500 mb-6">Complete a scenario response to see the analysis</p>
          <Button className="bg-[#007bff] hover:bg-[#0056b3]">Go to Team Collaboration</Button>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <h2 className="text-xl font-semibold text-[#004aad]">Response Analysis</h2>
              <p className="text-gray-600 text-sm">AI-powered evaluation of your team's response to "Accelerated Timeline Response"</p>
            </div>
            <Button className="bg-[#007bff] hover:bg-[#0056b3]">
              <FileDown className="mr-2 h-4 w-4" /> Export Report
            </Button>
          </div>
          
          {/* Score overview cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <div className="inline-flex h-20 w-20 items-center justify-center rounded-full border-8 border-[#ffd700]/20 mb-3">
                    <span className="text-2xl font-bold text-[#004aad]">87</span>
                  </div>
                  <h3 className="font-medium">Overall Score</h3>
                  <p className="text-sm text-gray-500">Excellent response</p>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="pt-6 space-y-4">
                <h3 className="font-medium">Category Scores</h3>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between items-center mb-1 text-sm">
                      <span>Strategy</span>
                      <span className="font-medium">92%</span>
                    </div>
                    <Progress value={92} className="h-2" />
                  </div>
                  
                  <div>
                    <div className="flex justify-between items-center mb-1 text-sm">
                      <span>Innovation</span>
                      <span className="font-medium">78%</span>
                    </div>
                    <Progress value={78} className="h-2" />
                  </div>
                  
                  <div>
                    <div className="flex justify-between items-center mb-1 text-sm">
                      <span>Feasibility</span>
                      <span className="font-medium">85%</span>
                    </div>
                    <Progress value={85} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="pt-6 space-y-3">
                <h3 className="font-medium">Comparison</h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">vs. Team Average</span>
                    <div className="flex items-center text-green-600">
                      <ArrowUp className="h-4 w-4" />
                      <span className="text-sm font-medium">12%</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm">vs. Industry Benchmark</span>
                    <div className="flex items-center text-green-600">
                      <ArrowUp className="h-4 w-4" />
                      <span className="text-sm font-medium">8%</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm">vs. Previous Scenarios</span>
                    <div className="flex items-center text-green-600">
                      <ArrowUp className="h-4 w-4" />
                      <span className="text-sm font-medium">5%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          
          {/* Detailed analysis */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Strengths & Areas for Improvement</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h3 className="font-medium text-green-600 flex items-center gap-2 mb-3">
                      <ThumbsUp className="h-5 w-5" /> Key Strengths
                    </h3>
                    <ul className="space-y-2">
                      {[
                        "Excellent resource allocation strategy with clear roles and responsibilities",
                        "Innovative parallel review process that maintained quality controls",
                        "Comprehensive risk mitigation plan with contingencies"
                      ].map((strength, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Check className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                          <span>{strength}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <Separator />
                  
                  <div>
                    <h3 className="font-medium text-amber-600 flex items-center gap-2 mb-3">
                      <HelpCircle className="h-5 w-5" /> Improvement Opportunities
                    </h3>
                    <ul className="space-y-4">
                      {[
                        {
                          issue: "Communication protocol could be more structured",
                          recommendation: "Consider implementing a RACI matrix for clearer communication channels during compressed timelines."
                        },
                        {
                          issue: "Limited consideration of external dependencies",
                          recommendation: "Include a specific section addressing potential vendor or partner delays and how to mitigate them."
                        }
                      ].map((item, i) => (
                        <li key={i} className="space-y-1">
                          <div className="flex items-start gap-2">
                            <div className="h-5 w-5 rounded-full border-2 border-amber-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                              <span className="text-xs font-medium text-amber-600">{i+1}</span>
                            </div>
                            <span className="font-medium">{item.issue}</span>
                          </div>
                          <div className="ml-7 text-sm bg-amber-50 p-3 rounded-md border border-amber-100">
                            <span className="font-medium text-amber-700">Recommendation: </span>
                            {item.recommendation}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Strategic Recommendations</CardTitle>
                  <CardDescription>AI-generated insights to enhance your bid strategy</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-100 space-y-3">
                    <h3 className="font-medium flex items-center gap-2">
                      <Lightbulb className="h-5 w-5 text-[#ffd700]" /> Process Improvement
                    </h3>
                    <p className="text-sm">Based on your team's response pattern, implementing a pre-configured response template library would reduce response time by approximately 22% in future similar scenarios.</p>
                    <Button size="sm" variant="outline" className="text-[#004aad]">
                      View Implementation Guide
                    </Button>
                  </div>
                  
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-100 space-y-3">
                    <h3 className="font-medium flex items-center gap-2">
                      <Lightbulb className="h-5 w-5 text-[#ffd700]" /> Team Development
                    </h3>
                    <p className="text-sm">Cross-training team members on adjacent roles would further enhance your ability to quickly reallocate resources during compressed timelines. Consider our adaptive team structure workshop.</p>
                    <Button size="sm" variant="outline" className="text-[#004aad]">
                      Schedule Workshop
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <div className="space-y-6">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">Competitive Edge Analysis</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <h3 className="text-sm font-medium">Market Position</h3>
                      <div className="relative pt-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs">Behind</span>
                          <span className="text-xs">Ahead</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-[#004aad] h-2 rounded-full" style={{ width: '70%' }}></div>
                          <div className="absolute top-1/2 left-[70%] -translate-x-1/2 -translate-y-1/2 h-4 w-4 rounded-full border-2 border-white bg-[#004aad]"></div>
                        </div>
                        <p className="text-xs text-gray-500 mt-2">Your solution is more robust than 70% of competitors in this scenario</p>
                      </div>
                    </div>
                    
                    <Separator />
                    
                    <div>
                      <h3 className="text-sm font-medium mb-2">Competitive Insights</h3>
                      <ul className="space-y-3 text-sm">
                        <li className="flex items-start gap-2">
                          <div className="h-5 w-5 rounded-full bg-green-100 flex items-center justify-center text-green-700 flex-shrink-0 mt-0.5">
                            <Check className="h-3 w-3" />
                          </div>
                          <span>Your approach to quality control is superior to 85% of competitors</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <div className="h-5 w-5 rounded-full bg-amber-100 flex items-center justify-center text-amber-700 flex-shrink-0 mt-0.5">
                            <ArrowUp className="h-3 w-3" />
                          </div>
                          <span>Competitors typically have stronger pre-defined escalation protocols</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <div className="h-5 w-5 rounded-full bg-green-100 flex items-center justify-center text-green-700 flex-shrink-0 mt-0.5">
                            <Check className="h-3 w-3" />
                          </div>
                          <span>Your resource allocation strategy is more efficient than industry average</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">Available Resources</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-start gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                    <Download className="h-5 w-5 text-[#004aad] flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-medium">Accelerated Timeline Toolkit</h4>
                      <p className="text-sm text-gray-600">Templates, checklists, and tools for managing compressed deadlines</p>
                      <Button variant="link" className="p-0 h-auto text-[#007bff] text-xs">Download PDF</Button>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                    <Download className="h-5 w-5 text-[#004aad] flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-medium">Team Performance Report</h4>
                      <p className="text-sm text-gray-600">Detailed analysis of your team's performance in this scenario</p>
                      <Button variant="link" className="p-0 h-auto text-[#007bff] text-xs">Download Excel</Button>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                    <Download className="h-5 w-5 text-[#004aad] flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-medium">Leadership Presentation</h4>
                      <p className="text-sm text-gray-600">Slides summarizing key findings and recommendations</p>
                      <Button variant="link" className="p-0 h-auto text-[#007bff] text-xs">Download PowerPoint</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OutcomeAnalysis;
