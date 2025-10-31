import React from 'react';
import { 
  X, 
  Calendar, 
  Clock, 
  MapPin, 
  Users, 
  FileText, 
  Download,
  Edit,
  Trash2,
  AlertCircle,
  CheckCircle,
  User
} from 'lucide-react';

interface Activity {
  id: string;
  title: string;
  type: 'exam' | 'assignment' | 'event' | 'holiday' | 'meeting' | 'sports' | 'cultural';
  date: string;
  startTime?: string;
  endTime?: string;
  location?: string;
  description: string;
  participants?: string[];
  subjects?: string[];
  classes?: string[];
  priority: 'low' | 'medium' | 'high';
  status: 'scheduled' | 'ongoing' | 'completed' | 'cancelled';
  createdBy: string;
  attachments?: string[];
}

interface ActivityDetailsModalProps {
  activity: Activity;
  onClose: () => void;
  userRole: 'student' | 'teacher' | 'principal' | 'parent';
}

export function ActivityDetailsModal({ activity, onClose, userRole }: ActivityDetailsModalProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled': return 'bg-blue-100 text-blue-700';
      case 'ongoing': return 'bg-green-100 text-green-700';
      case 'completed': return 'bg-gray-100 text-gray-700';
      case 'cancelled': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-700';
      case 'medium': return 'bg-yellow-100 text-yellow-700';
      case 'low': return 'bg-green-100 text-green-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'exam': return 'bg-red-100 text-red-700';
      case 'assignment': return 'bg-blue-100 text-blue-700';
      case 'event': return 'bg-green-100 text-green-700';
      case 'holiday': return 'bg-gray-100 text-gray-700';
      case 'meeting': return 'bg-purple-100 text-purple-700';
      case 'sports': return 'bg-orange-100 text-orange-700';
      case 'cultural': return 'bg-yellow-100 text-yellow-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const canEdit = userRole === 'teacher' || userRole === 'principal';

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-purple-50">
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-2">
              <span className={`px-3 py-1 text-sm rounded-full font-medium ${getTypeColor(activity.type)}`}>
                {activity.type.charAt(0).toUpperCase() + activity.type.slice(1)}
              </span>
              <span className={`px-3 py-1 text-sm rounded-full font-medium ${getPriorityColor(activity.priority)}`}>
                {activity.priority.charAt(0).toUpperCase() + activity.priority.slice(1)} Priority
              </span>
              <span className={`px-3 py-1 text-sm rounded-full font-medium ${getStatusColor(activity.status)}`}>
                {activity.status.charAt(0).toUpperCase() + activity.status.slice(1)}
              </span>
            </div>
            <h2 className="text-xl font-bold text-gray-900">{activity.title}</h2>
          </div>
          <div className="flex items-center space-x-2">
            {canEdit && (
              <>
                <button className="p-2 text-gray-400 hover:text-blue-600 rounded-lg transition-colors">
                  <Edit className="h-5 w-5" />
                </button>
                <button className="p-2 text-gray-400 hover:text-red-600 rounded-lg transition-colors">
                  <Trash2 className="h-5 w-5" />
                </button>
              </>
            )}
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-600 rounded-lg transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* Description */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Description</h3>
            <p className="text-gray-700 leading-relaxed">{activity.description}</p>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {/* Date & Time */}
            <div>
              <h4 className="font-medium text-gray-900 mb-3">Date & Time</h4>
              <div className="space-y-2">
                <div className="flex items-center space-x-3">
                  <Calendar className="h-4 w-4 text-gray-500" />
                  <span className="text-gray-700">
                    {new Date(activity.date).toLocaleDateString('en-US', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </span>
                </div>
                {activity.startTime && (
                  <div className="flex items-center space-x-3">
                    <Clock className="h-4 w-4 text-gray-500" />
                    <span className="text-gray-700">
                      {activity.startTime}
                      {activity.endTime && ` - ${activity.endTime}`}
                    </span>
                  </div>
                )}
                {activity.location && (
                  <div className="flex items-center space-x-3">
                    <MapPin className="h-4 w-4 text-gray-500" />
                    <span className="text-gray-700">{activity.location}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Created By */}
            <div>
              <h4 className="font-medium text-gray-900 mb-3">Created By</h4>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <User className="h-4 w-4 text-blue-600" />
                </div>
                <span className="text-gray-700">{activity.createdBy}</span>
              </div>
            </div>
          </div>

          {/* Subjects */}
          {activity.subjects && activity.subjects.length > 0 && (
            <div className="mb-6">
              <h4 className="font-medium text-gray-900 mb-3">Subjects</h4>
              <div className="flex flex-wrap gap-2">
                {activity.subjects.map((subject, index) => (
                  <span key={index} className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full">
                    {subject}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Classes */}
          {activity.classes && activity.classes.length > 0 && (
            <div className="mb-6">
              <h4 className="font-medium text-gray-900 mb-3">Classes</h4>
              <div className="flex flex-wrap gap-2">
                {activity.classes.map((className, index) => (
                  <span key={index} className="px-3 py-1 bg-green-100 text-green-700 text-sm rounded-full">
                    {className}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Participants */}
          {activity.participants && activity.participants.length > 0 && (
            <div className="mb-6">
              <h4 className="font-medium text-gray-900 mb-3">Participants</h4>
              <div className="flex items-center space-x-2">
                <Users className="h-4 w-4 text-gray-500" />
                <span className="text-gray-700">{activity.participants.join(', ')}</span>
              </div>
            </div>
          )}

          {/* Attachments */}
          {activity.attachments && activity.attachments.length > 0 && (
            <div className="mb-6">
              <h4 className="font-medium text-gray-900 mb-3">Attachments</h4>
              <div className="space-y-2">
                {activity.attachments.map((attachment, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <FileText className="h-4 w-4 text-gray-500" />
                      <span className="text-gray-700">{attachment}</span>
                    </div>
                    <button className="p-1 text-gray-400 hover:text-blue-600 rounded">
                      <Download className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Status Information */}
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              {activity.status === 'completed' ? (
                <CheckCircle className="h-5 w-5 text-green-500" />
              ) : activity.status === 'cancelled' ? (
                <AlertCircle className="h-5 w-5 text-red-500" />
              ) : (
                <Clock className="h-5 w-5 text-blue-500" />
              )}
              <span className="font-medium text-gray-900">
                Status: {activity.status.charAt(0).toUpperCase() + activity.status.slice(1)}
              </span>
            </div>
            {activity.status === 'scheduled' && (
              <p className="text-sm text-gray-600">
                This activity is scheduled and will begin as planned.
              </p>
            )}
            {activity.status === 'ongoing' && (
              <p className="text-sm text-gray-600">
                This activity is currently in progress.
              </p>
            )}
            {activity.status === 'completed' && (
              <p className="text-sm text-gray-600">
                This activity has been completed successfully.
              </p>
            )}
            {activity.status === 'cancelled' && (
              <p className="text-sm text-gray-600">
                This activity has been cancelled. Please check for updates.
              </p>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-gray-200 bg-gray-50">
          <div className="text-sm text-gray-500">
            Activity ID: {activity.id}
          </div>
          <div className="flex items-center space-x-3">
            {userRole === 'student' && activity.type === 'assignment' && (
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                Submit Assignment
              </button>
            )}
            {userRole === 'student' && activity.type === 'exam' && activity.status === 'scheduled' && (
              <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                Prepare for Exam
              </button>
            )}
            <button
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}