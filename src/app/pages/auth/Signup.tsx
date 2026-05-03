import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Badge } from '../../components/ui/badge';
import { GraduationCap, UserPlus, Upload, AlertCircle } from 'lucide-react';

export function Signup() {
  const navigate = useNavigate();
  const [role, setRole] = useState<'student' | 'teacher'>('student');
  const [studentData, setStudentData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    dateOfBirth: '',
    phone: '',
  });

  const [teacherData, setTeacherData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    qualification: '',
    specialization: '',
    experience: '',
    bio: '',
    linkedIn: '',
    resume: null as File | null,
    certificates: null as File | null,
  });

  const handleStudentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setStudentData({ ...studentData, [e.target.name]: e.target.value });
  };

  const handleTeacherChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setTeacherData({ ...teacherData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, field: 'resume' | 'certificates') => {
    const file = e.target.files?.[0] || null;
    setTeacherData({ ...teacherData, [field]: file });
  };

  const handleStudentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (studentData.password !== studentData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    // Mock signup - in production, send to backend
    console.log('Student signup:', studentData);
    alert('Account created successfully! Please login.');
    navigate('/login');
  };

  const handleTeacherSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (teacherData.password !== teacherData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    // Mock signup - in production, send to backend for admin approval
    console.log('Teacher signup:', teacherData);
    alert('Application submitted successfully! An admin will review your application and approve your account.');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-green-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-4 rounded-2xl">
              <GraduationCap className="w-12 h-12 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Create Your Account</h1>
          <p className="text-gray-600">Join our learning platform and start your journey</p>
        </div>

        <Card className="p-8">
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              I want to join as
            </label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setRole('student')}
                className={`p-4 rounded-lg border-2 transition-all ${
                  role === 'student'
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <Badge className="w-full mb-2 bg-blue-500">Student</Badge>
                <p className="text-sm text-gray-600">Learn from expert instructors</p>
              </button>
              <button
                type="button"
                onClick={() => setRole('teacher')}
                className={`p-4 rounded-lg border-2 transition-all ${
                  role === 'teacher'
                    ? 'border-green-500 bg-green-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <Badge className="w-full mb-2 bg-green-500">Teacher</Badge>
                <p className="text-sm text-gray-600">Share your knowledge</p>
              </button>
            </div>
          </div>

          {role === 'student' ? (
            <form onSubmit={handleStudentSubmit} className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                    First Name *
                  </label>
                  <Input
                    id="firstName"
                    name="firstName"
                    required
                    value={studentData.firstName}
                    onChange={handleStudentChange}
                    placeholder="John"
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                    Last Name *
                  </label>
                  <Input
                    id="lastName"
                    name="lastName"
                    required
                    value={studentData.lastName}
                    onChange={handleStudentChange}
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address *
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={studentData.email}
                  onChange={handleStudentChange}
                  placeholder="john.doe@example.com"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number *
                </label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  value={studentData.phone}
                  onChange={handleStudentChange}
                  placeholder="+1 (555) 123-4567"
                />
              </div>

              <div>
                <label htmlFor="dateOfBirth" className="block text-sm font-medium text-gray-700 mb-2">
                  Date of Birth *
                </label>
                <Input
                  id="dateOfBirth"
                  name="dateOfBirth"
                  type="date"
                  required
                  value={studentData.dateOfBirth}
                  onChange={handleStudentChange}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                    Password *
                  </label>
                  <Input
                    id="password"
                    name="password"
                    type="password"
                    required
                    value={studentData.password}
                    onChange={handleStudentChange}
                    placeholder="Min. 8 characters"
                  />
                </div>
                <div>
                  <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">
                    Confirm Password *
                  </label>
                  <Input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    required
                    value={studentData.confirmPassword}
                    onChange={handleStudentChange}
                    placeholder="Re-enter password"
                  />
                </div>
              </div>

              <div className="flex items-start pt-2">
                <input type="checkbox" required className="mt-1 mr-3 rounded" />
                <span className="text-sm text-gray-600">
                  I agree to the Terms of Service and Privacy Policy
                </span>
              </div>

              <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
                <UserPlus className="w-4 h-4 mr-2" />
                Create Student Account
              </Button>
            </form>
          ) : (
            <form onSubmit={handleTeacherSubmit} className="space-y-5">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-green-800">
                  <p className="font-medium mb-1">Application Review Process</p>
                  <p>Your application will be reviewed by our admin team. We'll notify you via email once your account is approved.</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="teacher-firstName" className="block text-sm font-medium text-gray-700 mb-2">
                    First Name *
                  </label>
                  <Input
                    id="teacher-firstName"
                    name="firstName"
                    required
                    value={teacherData.firstName}
                    onChange={handleTeacherChange}
                    placeholder="Jane"
                  />
                </div>
                <div>
                  <label htmlFor="teacher-lastName" className="block text-sm font-medium text-gray-700 mb-2">
                    Last Name *
                  </label>
                  <Input
                    id="teacher-lastName"
                    name="lastName"
                    required
                    value={teacherData.lastName}
                    onChange={handleTeacherChange}
                    placeholder="Smith"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="teacher-email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address *
                </label>
                <Input
                  id="teacher-email"
                  name="email"
                  type="email"
                  required
                  value={teacherData.email}
                  onChange={handleTeacherChange}
                  placeholder="jane.smith@example.com"
                />
              </div>

              <div>
                <label htmlFor="teacher-phone" className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number *
                </label>
                <Input
                  id="teacher-phone"
                  name="phone"
                  type="tel"
                  required
                  value={teacherData.phone}
                  onChange={handleTeacherChange}
                  placeholder="+1 (555) 123-4567"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="qualification" className="block text-sm font-medium text-gray-700 mb-2">
                    Highest Qualification *
                  </label>
                  <Input
                    id="qualification"
                    name="qualification"
                    required
                    value={teacherData.qualification}
                    onChange={handleTeacherChange}
                    placeholder="e.g., Ph.D. in Computer Science"
                  />
                </div>
                <div>
                  <label htmlFor="experience" className="block text-sm font-medium text-gray-700 mb-2">
                    Years of Experience *
                  </label>
                  <Input
                    id="experience"
                    name="experience"
                    type="number"
                    required
                    value={teacherData.experience}
                    onChange={handleTeacherChange}
                    placeholder="5"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="specialization" className="block text-sm font-medium text-gray-700 mb-2">
                  Subject Specialization *
                </label>
                <Input
                  id="specialization"
                  name="specialization"
                  required
                  value={teacherData.specialization}
                  onChange={handleTeacherChange}
                  placeholder="e.g., Web Development, Data Science, UI/UX Design"
                />
              </div>

              <div>
                <label htmlFor="bio" className="block text-sm font-medium text-gray-700 mb-2">
                  Professional Bio *
                </label>
                <textarea
                  id="bio"
                  name="bio"
                  required
                  value={teacherData.bio}
                  onChange={handleTeacherChange}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  placeholder="Tell us about your teaching experience and expertise..."
                />
              </div>

              <div>
                <label htmlFor="linkedIn" className="block text-sm font-medium text-gray-700 mb-2">
                  LinkedIn Profile URL
                </label>
                <Input
                  id="linkedIn"
                  name="linkedIn"
                  type="url"
                  value={teacherData.linkedIn}
                  onChange={handleTeacherChange}
                  placeholder="https://linkedin.com/in/yourprofile"
                />
              </div>

              <div>
                <label htmlFor="resume" className="block text-sm font-medium text-gray-700 mb-2">
                  Upload Resume/CV *
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 hover:border-green-400 transition-colors">
                  <input
                    id="resume"
                    type="file"
                    required
                    accept=".pdf,.doc,.docx"
                    onChange={(e) => handleFileChange(e, 'resume')}
                    className="w-full"
                  />
                  {teacherData.resume && (
                    <p className="text-sm text-green-600 mt-2">✓ {teacherData.resume.name}</p>
                  )}
                  <p className="text-xs text-gray-500 mt-2">PDF, DOC, or DOCX (Max 5MB)</p>
                </div>
              </div>

              <div>
                <label htmlFor="certificates" className="block text-sm font-medium text-gray-700 mb-2">
                  Teaching Certificates (Optional)
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 hover:border-green-400 transition-colors">
                  <input
                    id="certificates"
                    type="file"
                    accept=".pdf,.doc,.docx,.zip"
                    onChange={(e) => handleFileChange(e, 'certificates')}
                    className="w-full"
                  />
                  {teacherData.certificates && (
                    <p className="text-sm text-green-600 mt-2">✓ {teacherData.certificates.name}</p>
                  )}
                  <p className="text-xs text-gray-500 mt-2">PDF, DOC, DOCX, or ZIP (Max 10MB)</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="teacher-password" className="block text-sm font-medium text-gray-700 mb-2">
                    Password *
                  </label>
                  <Input
                    id="teacher-password"
                    name="password"
                    type="password"
                    required
                    value={teacherData.password}
                    onChange={handleTeacherChange}
                    placeholder="Min. 8 characters"
                  />
                </div>
                <div>
                  <label htmlFor="teacher-confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">
                    Confirm Password *
                  </label>
                  <Input
                    id="teacher-confirmPassword"
                    name="confirmPassword"
                    type="password"
                    required
                    value={teacherData.confirmPassword}
                    onChange={handleTeacherChange}
                    placeholder="Re-enter password"
                  />
                </div>
              </div>

              <div className="flex items-start pt-2">
                <input type="checkbox" required className="mt-1 mr-3 rounded" />
                <span className="text-sm text-gray-600">
                  I agree to the Terms of Service and confirm that all information provided is accurate
                </span>
              </div>

              <Button type="submit" className="w-full bg-green-600 hover:bg-green-700">
                <Upload className="w-4 h-4 mr-2" />
                Submit Application
              </Button>
            </form>
          )}

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Already have an account?{' '}
              <button
                onClick={() => navigate('/login')}
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                Sign in
              </button>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
