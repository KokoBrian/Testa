import React, { useState, useEffect } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Calendar as CalendarIcon,
  Clock,
  MapPin,
  Users,
  FileText,
  Award,
  AlertCircle,
  Plus,
  Filter,
  Download,
  Eye
} from 'lucide-react';
import { ActivityDetailsModal } from './ActivityDetailsModal';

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

interface TermCalendarProps {
  userRole?: 'student' | 'teacher' | 'principal' | 'parent';
  userId?: string;
}

export function TermCalendar({ userRole = 'student', userId }: TermCalendarProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [filteredActivities, setFilteredActivities] = useState<Activity[]>([]);
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null);
  const [showActivityModal, setShowActivityModal] = useState(false);
  const [filters, setFilters] = useState({
    type: 'all',
    subject: 'all',
    class: 'all',
    priority: 'all'
  });
  const [viewMode, setViewMode] = useState<'month' | 'week' | 'agenda'>('month');

  // Mock data for term activities
  useEffect(() => {
    const mockActivities: Activity[] = [
      {
        id: '1',
        title: 'Mathematics End Term Exam',
        type: 'exam',
        date: '2024-01-20',
        startTime: '08:00',
        endTime: '11:00',
        location: 'Main Hall',
        description: 'Final examination covering all topics from Term 1',
        subjects: ['Mathematics'],
        classes: ['Form 4A', 'Form 4B'],
        priority: 'high',
        status: 'scheduled',
        createdBy: 'Jane Wanjiku',
        attachments: ['exam_timetable.pdf']
      },
      {
        id: '2',
        title: 'English Essay Assignment Due',
        type: 'assignment',
        date: '2024-01-18',
        startTime: '23:59',
        description: 'Submit your 500-word essay on "The Role of Technology in Education"',
        subjects: ['English'],
        classes: ['Form 3A'],
        priority: 'medium',
        status: 'scheduled',
        createdBy: 'David Mwangi'
      },
      {
        id: '3',
        title: 'Inter-House Sports Day',
        type: 'sports',
        date: '2024-01-25',
        startTime: '09:00',
        endTime: '16:00',
        location: 'School Grounds',
        description: 'Annual inter-house sports competition featuring athletics, football, and netball',
        participants: ['All Students'],
        priority: 'medium',
        status: 'scheduled',
        createdBy: 'Sports Department'
      },
      {
        id: '4',
        title: 'Parent-Teacher Conference',
        type: 'meeting',
        date: '2024-01-22',
        startTime: '14:00',
        endTime: '17:00',
        location: 'Various Classrooms',
        description: 'Individual meetings between parents and subject teachers',
        participants: ['Parents', 'Teachers'],
        priority: 'high',
        status: 'scheduled',
        createdBy: 'Administration'
      },
      {
        id: '5',
        title: 'Science Fair',
        type: 'event',
        date: '2024-01-30',
        startTime: '10:00',
        endTime: '15:00',
        location: 'Science Laboratory',
        description: 'Students showcase their science projects and experiments',
        subjects: ['Physics', 'Chemistry', 'Biology'],
        classes: ['Form 2A', 'Form 2B', 'Form 3A', 'Form 3B'],
        priority: 'medium',
        status: 'scheduled',
        createdBy: 'Science Department'
      },
      {
        id: '6',
        title: 'Cultural Week',
        type: 'cultural',
        date: '2024-01-15',
        startTime: '08:00',
        endTime: '17:00',
        location: 'School Compound',
        description: 'Celebration of Kenyan culture with traditional dances, food, and exhibitions',
        participants: ['All Students', 'Staff'],
        priority: 'medium',
        status: 'completed',
        createdBy: 'Cultural Committee'
      },
      {
        id: '7',
        title: 'Mid-Term Break',
        type: 'holiday',
        date: '2024-01-28',
        description: 'School closed for mid-term break',
        priority: 'low',
        status: 'scheduled',
        createdBy: 'Administration'
      }
    ];

    setActivities(mockActivities);
    setFilteredActivities(mockActivities);
  }, []);

  // Filter activities based on selected filters
  useEffect(() => {
    let filtered = activities;

    if (filters.type !== 'all') {
      filtered = filtered.filter(activity => activity.type === filters.type);
    }

    if (filters.subject !== 'all') {
      filtered = filtered.filter(activity => 
        activity.subjects?.includes(filters.subject) || !activity.subjects
      );
    }

    if (filters.class !== 'all') {
      filtered = filtered.filter(activity => 
        activity.classes?.includes(filters.class) || !activity.classes
      );
    }

    if (filters.priority !== 'all') {
      filtered = filtered.filter(activity => activity.priority === filters.priority);
    }

    setFilteredActivities(filtered);
  }, [activities, filters]);

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day));
    }
    
    return days;
  };

  const getActivitiesForDate = (date: Date) => {
    const dateString = date.toISOString().split('T')[0];
    return filteredActivities.filter(activity => activity.date === dateString);
  };

  const getActivityTypeColor = (type: string) => {
    switch (type) {
      case 'exam': return 'bg-red-100 text-red-700 border-red-200';
      case 'assignment': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'event': return 'bg-green-100 text-green-700 border-green-200';
      case 'holiday': return 'bg-gray-100 text-gray-700 border-gray-200';
      case 'meeting': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'sports': return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'cultural': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'exam': return <FileText className="h-3 w-3" />;
      case 'assignment': return <FileText className="h-3 w-3" />;
      case 'event': return <CalendarIcon className="h-3 w-3" />;
      case 'holiday': return <CalendarIcon className="h-3 w-3" />;
      case 'meeting': return <Users className="h-3 w-3" />;
      case 'sports': return <Award className="h-3 w-3" />;
      case 'cultural': return <Award className="h-3 w-3" />;
      default: return <CalendarIcon className="h-3 w-3" />;
    }
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      if (direction === 'prev') {
        newDate.setMonth(prev.getMonth() - 1);
      } else {
        newDate.setMonth(prev.getMonth() + 1);
      }
      return newDate;
    });
  };

  const handleDateClick = (date: Date) => {
    setSelectedDate(date);
    const dayActivities = getActivitiesForDate(date);
    if (dayActivities.length === 1) {
      setSelectedActivity(dayActivities[0]);
      setShowActivityModal(true);
    }
  };

  const handleActivityClick = (activity: Activity) => {
    setSelectedActivity(activity);
    setShowActivityModal(true);
  };

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const days = getDaysInMonth(currentDate);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">Term Calendar</h1>
        <p className="text-blue-100">Track all term activities, exams, and important dates</p>
      </div>

      {/* Controls */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          {/* Calendar Navigation */}
          <div className="flex items-center space-x-4">
            <button
              onClick={() => navigateMonth('prev')}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ChevronLeft className="h-5 w-5 text-gray-600" />
            </button>
            <h2 className="text-xl font-semibold text-gray-900 min-w-[200px] text-center">
              {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
            </h2>
            <button
              onClick={() => navigateMonth('next')}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ChevronRight className="h-5 w-5 text-gray-600" />
            </button>
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center space-x-2">
            <div className="flex bg-gray-100 rounded-lg p-1">
              {['month', 'week', 'agenda'].map((mode) => (
                <button
                  key={mode}
                  onClick={() => setViewMode(mode as any)}
                  className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                    viewMode === mode
                      ? 'bg-white text-blue-600 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {mode.charAt(0).toUpperCase() + mode.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="mt-4 flex flex-wrap gap-4">
          <select
            value={filters.type}
            onChange={(e) => setFilters(prev => ({ ...prev, type: e.target.value }))}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Types</option>
            <option value="exam">Exams</option>
            <option value="assignment">Assignments</option>
            <option value="event">Events</option>
            <option value="meeting">Meetings</option>
            <option value="sports">Sports</option>
            <option value="cultural">Cultural</option>
            <option value="holiday">Holidays</option>
          </select>

          <select
            value={filters.priority}
            onChange={(e) => setFilters(prev => ({ ...prev, priority: e.target.value }))}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Priorities</option>
            <option value="high">High Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="low">Low Priority</option>
          </select>

          <button className="flex items-center space-x-2 px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
            <Download className="h-4 w-4" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Calendar Grid */}
      {viewMode === 'month' && (
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          {/* Day Headers */}
          <div className="grid grid-cols-7 bg-gray-50 border-b border-gray-200">
            {dayNames.map(day => (
              <div key={day} className="p-3 text-center text-sm font-medium text-gray-700">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Days */}
          <div className="grid grid-cols-7">
            {days.map((day, index) => {
              if (!day) {
                return <div key={index} className="h-32 border-b border-r border-gray-200"></div>;
              }

              const dayActivities = getActivitiesForDate(day);
              const isToday = day.toDateString() === new Date().toDateString();
              const isSelected = selectedDate?.toDateString() === day.toDateString();

              return (
                <div
                  key={index}
                  onClick={() => handleDateClick(day)}
                  className={`h-32 border-b border-r border-gray-200 p-2 cursor-pointer hover:bg-gray-50 transition-colors ${
                    isToday ? 'bg-blue-50' : ''
                  } ${isSelected ? 'bg-blue-100' : ''}`}
                >
                  <div className={`text-sm font-medium mb-2 ${
                    isToday ? 'text-blue-600' : 'text-gray-900'
                  }`}>
                    {day.getDate()}
                  </div>
                  
                  <div className="space-y-1">
                    {dayActivities.slice(0, 3).map(activity => (
                      <div
                        key={activity.id}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleActivityClick(activity);
                        }}
                        className={`text-xs p-1 rounded border cursor-pointer hover:shadow-sm transition-shadow ${getActivityTypeColor(activity.type)}`}
                      >
                        <div className="flex items-center space-x-1">
                          {getActivityIcon(activity.type)}
                          <span className="truncate">{activity.title}</span>
                        </div>
                      </div>
                    ))}
                    {dayActivities.length > 3 && (
                      <div className="text-xs text-gray-500 text-center">
                        +{dayActivities.length - 3} more
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Agenda View */}
      {viewMode === 'agenda' && (
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Upcoming Activities</h3>
          </div>
          <div className="divide-y divide-gray-200">
            {filteredActivities
              .filter(activity => new Date(activity.date) >= new Date())
              .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
              .map(activity => (
                <div
                  key={activity.id}
                  onClick={() => handleActivityClick(activity)}
                  className="p-6 hover:bg-gray-50 cursor-pointer transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <span className={`px-2 py-1 text-xs rounded-full font-medium ${getActivityTypeColor(activity.type)}`}>
                          {activity.type}
                        </span>
                        {activity.priority === 'high' && (
                          <AlertCircle className="h-4 w-4 text-red-500" />
                        )}
                      </div>
                      <h4 className="font-semibold text-gray-900 mb-1">{activity.title}</h4>
                      <p className="text-sm text-gray-600 mb-2">{activity.description}</p>
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <div className="flex items-center space-x-1">
                          <CalendarIcon className="h-4 w-4" />
                          <span>{new Date(activity.date).toLocaleDateString()}</span>
                        </div>
                        {activity.startTime && (
                          <div className="flex items-center space-x-1">
                            <Clock className="h-4 w-4" />
                            <span>{activity.startTime}</span>
                          </div>
                        )}
                        {activity.location && (
                          <div className="flex items-center space-x-1">
                            <MapPin className="h-4 w-4" />
                            <span>{activity.location}</span>
                          </div>
                        )}
                      </div>
                    </div>
                    <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg">
                      <Eye className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* Activity Details Modal */}
      {showActivityModal && selectedActivity && (
        <ActivityDetailsModal
          activity={selectedActivity}
          onClose={() => {
            setShowActivityModal(false);
            setSelectedActivity(null);
          }}
          userRole={userRole}
        />
      )}
    </div>
  );
}