import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, XCircle, AlertCircle, TrendingUp, TrendingDown, Target } from 'lucide-react';
import { SmartMatchResult } from '@/hooks/smart-match/analysis/types';
interface EnhancedAnalysisResultsProps {
  result: SmartMatchResult;
}
const EnhancedAnalysisResults: React.FC<EnhancedAnalysisResultsProps> = ({
  result
}) => {
  const {
    matchDetails
  } = result;

  // Get directive icon and color
  const getDirectiveDisplay = () => {
    switch (matchDetails.directive) {
      case 'PURSUE':
        return {
          icon: CheckCircle,
          color: 'text-green-600',
          bgColor: 'bg-green-50',
          borderColor: 'border-green-200'
        };
      case 'DO NOT PURSUE':
        return {
          icon: XCircle,
          color: 'text-red-600',
          bgColor: 'bg-red-50',
          borderColor: 'border-red-200'
        };
      case 'PURSUE WITH MODIFICATIONS':
        return {
          icon: AlertCircle,
          color: 'text-yellow-600',
          bgColor: 'bg-yellow-50',
          borderColor: 'border-yellow-200'
        };
      default:
        return {
          icon: Target,
          color: 'text-blue-600',
          bgColor: 'bg-blue-50',
          borderColor: 'border-blue-200'
        };
    }
  };
  const {
    icon: DirectiveIcon,
    color,
    bgColor,
    borderColor
  } = getDirectiveDisplay();

  // Get match type styling
  const getMatchTypeStyle = (matchType: string) => {
    switch (matchType) {
      case 'direct':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'partial':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'missing':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };
  const rfpServicesIdentified = matchDetails.rfpServicesIdentified || [];
  const vendorServicesOffered = matchDetails.vendorServicesOffered || [];
  const serviceAlignment = matchDetails.serviceAlignment || [];
  return <div className="space-y-6">
      {/* Directive Header */}
      <Card className={`${bgColor} ${borderColor} border-2`}>
        <CardHeader>
          <div className="flex items-center space-x-3">
            <DirectiveIcon className={`h-8 w-8 ${color}`} />
            <div>
              <CardTitle className={`text-xl ${color}`}>
                {matchDetails.directive || 'ANALYSIS COMPLETE'}
              </CardTitle>
              <CardDescription className="mt-1 text-base">
                {matchDetails.overview}
              </CardDescription>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* SmartMatch Score */}
      {matchDetails.smartMatchScore && <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Target className="h-5 w-5 text-blue-600" />
              <span>SmartMatch Score</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-4 mb-3">
              <div className="text-3xl font-bold text-blue-600">
                {matchDetails.smartMatchScore.score}/100
              </div>
              <div className="flex-1">
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div className="bg-blue-600 h-3 rounded-full transition-all duration-300" style={{
                width: `${matchDetails.smartMatchScore.score}%`
              }}></div>
                </div>
              </div>
            </div>
            <p className="text-gray-700">{matchDetails.smartMatchScore.explanation}</p>
          </CardContent>
        </Card>}

      {/* RFP Summary */}
      {matchDetails.rfpSummary && <Card>
          <CardHeader>
            <CardTitle>RFP Summary</CardTitle>
            <CardDescription>What this opportunity is requesting</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700 leading-relaxed">{matchDetails.rfpSummary}</p>
          </CardContent>
        </Card>}

      {/* Service Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* RFP Services Required */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5 text-green-600" />
              <span>RFP Services Required</span>
            </CardTitle>
            <CardDescription>Services identified in the RFP</CardDescription>
          </CardHeader>
          <CardContent>
            {rfpServicesIdentified.length > 0 ? <ul className="space-y-2">
                {rfpServicesIdentified.map((service, index) => <li key={index} className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-gray-700">{service}</span>
                  </li>)}
              </ul> : <p className="text-gray-500 italic">No specific services identified</p>}
          </CardContent>
        </Card>

        {/* Your Services Offered */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingDown className="h-5 w-5 text-blue-600" />
              <span>Your Services Offered</span>
            </CardTitle>
            <CardDescription>Services you provide</CardDescription>
          </CardHeader>
          <CardContent>
            {vendorServicesOffered.length > 0 ? <ul className="space-y-2">
                {vendorServicesOffered.map((service, index) => <li key={index} className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-gray-700">{service}</span>
                  </li>)}
              </ul> : <p className="text-gray-500 italic">No services specified in profile</p>}
          </CardContent>
        </Card>
      </div>

      {/* Service Alignment Analysis */}
      {serviceAlignment.length > 0 && <Card>
          <CardHeader>
            <CardTitle>Service Alignment Analysis</CardTitle>
            <CardDescription>How your services align with RFP requirements</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {serviceAlignment.map((alignment, index) => <div key={index} className="border rounded-lg p-4 bg-gray-50">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-medium text-gray-900">{alignment.category}</h4>
                    <Badge className={`${getMatchTypeStyle(alignment.matchType)} border`}>
                      {alignment.matchType.charAt(0).toUpperCase() + alignment.matchType.slice(1)} Match
                    </Badge>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                    <div>
                      <p className="text-sm font-medium text-gray-600 mb-1">RFP Requires:</p>
                      <p className="text-sm text-gray-800">{alignment.rfpService}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-600 mb-1">You Offer:</p>
                      <p className="text-sm text-gray-800">{alignment.vendorService}</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-700 italic">{alignment.explanation}</p>
                </div>)}
            </div>
          </CardContent>
        </Card>}

      {/* Strengths and Weaknesses */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-green-700">Key Strengths</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {matchDetails.strengths.map((strength, index) => <li key={index} className="flex items-start space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-left text-zinc-950">{strength}</span>
                </li>)}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-red-700">Areas of Concern</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {matchDetails.weaknesses.map((weakness, index) => <li key={index} className="flex items-start space-x-2">
                  <XCircle className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
                  <span className="text-left text-zinc-950">{weakness}</span>
                </li>)}
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle>Recommendations</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {matchDetails.recommendations.map((recommendation, index) => <li key={index} className="flex items-start space-x-2">
                <AlertCircle className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
                <span className="text-left text-zinc-950">{recommendation}</span>
              </li>)}
          </ul>
        </CardContent>
      </Card>
    </div>;
};
export default EnhancedAnalysisResults;