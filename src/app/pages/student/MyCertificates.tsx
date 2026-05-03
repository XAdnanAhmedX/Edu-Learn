import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { mockCertificates } from '../../data/mockData';
import { Award, Download, Share2, Calendar } from 'lucide-react';

export function MyCertificates() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl mb-2">My Certificates</h1>
        <p className="text-gray-600">View and download your earned certificates</p>
      </div>

      {mockCertificates.length > 0 ? (
        <div className="grid md:grid-cols-2 gap-6">
          {mockCertificates.map((certificate) => (
            <Card key={certificate.id} className="overflow-hidden">
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-8 text-white">
                <Award className="w-12 h-12 mb-4" />
                <h3 className="text-2xl mb-2">Certificate of Completion</h3>
                <p className="text-blue-100">LearnHub LMS</p>
              </div>
              <div className="p-6">
                <h4 className="text-lg mb-2">{certificate.courseName}</h4>
                <p className="text-sm text-gray-600 mb-4">
                  Awarded to {certificate.studentName}
                </p>
                
                <div className="flex items-center gap-2 text-sm text-gray-600 mb-6">
                  <Calendar className="w-4 h-4" />
                  <span>Completed on {new Date(certificate.completedAt).toLocaleDateString()}</span>
                </div>

                <div className="flex gap-2">
                  <Button className="flex-1">
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </Button>
                  <Button variant="outline">
                    <Share2 className="w-4 h-4 mr-2" />
                    Share
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="p-12 text-center">
          <Award className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl mb-2">No Certificates Yet</h3>
          <p className="text-gray-600 mb-6">
            Complete courses to earn certificates and showcase your achievements
          </p>
          <Button>Browse Courses</Button>
        </Card>
      )}

      {/* Certificate Requirements */}
      <Card className="p-6 bg-blue-50 border-blue-200">
        <h3 className="text-lg mb-3">How to Earn Certificates</h3>
        <ul className="space-y-2 text-sm text-gray-700">
          <li className="flex items-start gap-2">
            <span className="text-blue-600">•</span>
            <span>Complete all lessons in the course</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-600">•</span>
            <span>Pass all quizzes with a score of 70% or higher</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-600">•</span>
            <span>Submit and pass all assignments</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-600">•</span>
            <span>Certificates are generated automatically upon course completion</span>
          </li>
        </ul>
      </Card>
    </div>
  );
}
