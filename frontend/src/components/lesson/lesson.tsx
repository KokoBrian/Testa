import React, { useState } from 'react';
import { 
  Plus, 
  FileText, 
  BookOpen, 
  Calendar, 
  Sparkles, 
  Trash2 
} from 'lucide-react';

// Define a type for your TermActivity objects for better type safety
interface TermActivity {
    id: number;
    title: string;
    date: string;
}

// React.FC is a standard way to type a functional component
const LessonManager: React.FC = () => {
  const [lessonPlan, setLessonPlan] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [termActivities, setTermActivities] = useState<TermActivity[]>([
    { id: 1, title: 'Term 1 Exam', date: '2025-11-20' },
    { id: 2, title: 'Parent-Teacher Meeting', date: '2025-12-05' },
  ]);
  const [newActivity, setNewActivity] = useState<{ title: string; date: string }>({ title: '', date: '' });
  const [isGeneratingLessonPlan, setIsGeneratingLessonPlan] = useState<boolean>(false);
  const [isGeneratingNotes, setIsGeneratingNotes] = useState<boolean>(false);
  
  const handleGenerateLessonPlan = () => {
    setIsGeneratingLessonPlan(true);
    // Mock AI generation
    setTimeout(() => {
      setLessonPlan(`
        Lesson Plan for The Solar System
        Subject: Science
        Topic: The Solar System
        Grade: 7
        Duration: 60 minutes
        
        1. Introduction (10 mins):
           - Start with a video about space exploration.
           - Ask students what they already know about the planets.
           
        2. Main Activity (30 mins):
           - Present the eight planets using a slideshow.
           - Discuss key characteristics of each planet (size, rings, moons, etc.).
           - Interactive Q&A session.
           
        3. Group Work (15 mins):
           - Divide students into groups.
           - Each group creates a poster of a specific planet.
           
        4. Conclusion (5 mins):
           - Recap the main points.
           - Assign homework: "Research one interesting fact about a planet."
      `);
      setIsGeneratingLessonPlan(false);
    }, 2000);
  };
  
  const handleGenerateNotes = () => {
    setIsGeneratingNotes(true);
    // Mock AI generation
    setTimeout(() => {
      setNotes(`
        First-hand Notes on Photosynthesis
        
        - Photosynthesis is the process used by plants, algae, and certain bacteria to convert light energy into chemical energy.
        - This chemical energy is stored in carbohydrate molecules, such as sugars, which are synthesized from carbon dioxide and water.
        - The process is largely responsible for producing and maintaining the oxygen content of the Earth's atmosphere, and supplies most of the energy necessary for life on Earth.
        - The main inputs are: sunlight, water (H2O), and carbon dioxide (CO2).
        - The main outputs are: glucose (sugar) and oxygen (O2).
        - Chlorophyll, the green pigment in plants, plays a crucial role by absorbing light energy.
      `);
      setIsGeneratingNotes(false);
    }, 2000);
  };

  const handleAddActivity = () => {
    if (newActivity.title && newActivity.date) {
      setTermActivities([
        ...termActivities,
        { ...newActivity, id: Date.now() }
      ]);
      setNewActivity({ title: '', date: '' });
    }
  };

  // The 'id' parameter is now explicitly typed as a number
  const handleDeleteActivity = (id: number) => {
    setTermActivities(termActivities.filter(activity => activity.id !== id));
  };
  
  return (
    <div className="min-h-screen bg-gray-100 p-6 sm:p-10 font-sans">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Header */}
        <header className="bg-white shadow-sm rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Lesson Management Dashboard</h1>
              <p className="mt-2 text-gray-600">
                Create, manage, and organize your lesson plans and term activities with ease.
              </p>
            </div>
            <div className="flex space-x-3">
              <button 
                onClick={handleGenerateLessonPlan}
                className="inline-flex items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 transition-colors"
                disabled={isGeneratingLessonPlan}
              >
                <Sparkles className="h-4 w-4 mr-2" />
                {isGeneratingLessonPlan ? 'Generating...' : 'AI Lesson Plan'}
              </button>
              <button 
                onClick={handleGenerateNotes}
                className="inline-flex items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-purple-600 hover:bg-purple-700 transition-colors"
                disabled={isGeneratingNotes}
              >
                <BookOpen className="h-4 w-4 mr-2" />
                {isGeneratingNotes ? 'Generating...' : 'AI First Notes'}
              </button>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* Lesson Plan & Notes Section */}
          <div className="lg:col-span-2 space-y-10">
            {/* Lesson Plan Card */}
            <div className="bg-white shadow-sm rounded-xl p-6 border border-gray-200">
              <div className="flex items-center space-x-3 mb-4">
                <FileText className="h-6 w-6 text-gray-500" />
                <h2 className="text-xl font-semibold text-gray-900">Lesson Plan</h2>
              </div>
              <textarea
                className="w-full h-96 p-4 text-sm text-gray-800 bg-gray-50 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={lessonPlan}
                onChange={(e) => setLessonPlan(e.target.value)}
                placeholder="Your AI-generated or manually written lesson plan will appear here."
              ></textarea>
            </div>

            {/* Notes Card */}
            <div className="bg-white shadow-sm rounded-xl p-6 border border-gray-200">
              <div className="flex items-center space-x-3 mb-4">
                <BookOpen className="h-6 w-6 text-gray-500" />
                <h2 className="text-xl font-semibold text-gray-900">First-hand Notes</h2>
              </div>
              <textarea
                className="w-full h-64 p-4 text-sm text-gray-800 bg-gray-50 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-purple-500"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Your AI-generated or manually written notes will appear here."
              ></textarea>
            </div>
          </div>
          
          {/* Term Activities Section */}
          <div className="bg-white shadow-sm rounded-xl p-6 border border-gray-200 self-start">
            <div className="flex items-center space-x-3 mb-4">
              <Calendar className="h-6 w-6 text-gray-500" />
              <h2 className="text-xl font-semibold text-gray-900">Term Activities</h2>
            </div>
            
            {/* Add New Activity Form */}
            <div className="mb-6 space-y-4 p-4 bg-gray-50 rounded-lg border border-gray-300">
              <h3 className="text-lg font-medium text-gray-800">Add New</h3>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input
                  type="text"
                  value={newActivity.title}
                  onChange={(e) => setNewActivity({ ...newActivity, title: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  placeholder="e.g. Mid-term assessments"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                <input
                  type="date"
                  value={newActivity.date}
                  onChange={(e) => setNewActivity({ ...newActivity, date: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                />
              </div>
              <button
                onClick={handleAddActivity}
                className="w-full flex items-center justify-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 transition-colors"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Activity
              </button>
            </div>
            
            {/* Activity List */}
            <div className="space-y-4">
              {termActivities.length === 0 ? (
                <div className="text-center text-gray-500 py-4">No activities scheduled yet.</div>
              ) : (
                termActivities.map((activity) => (
                  <div key={activity.id} className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm flex items-center justify-between transition-transform transform hover:scale-[1.01]">
                    <div>
                      <h4 className="text-base font-medium text-gray-900">{activity.title}</h4>
                      <p className="text-sm text-gray-500 mt-1">
                        <time dateTime={activity.date}>{new Date(activity.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</time>
                      </p>
                    </div>
                    <button
                      onClick={() => handleDeleteActivity(activity.id)}
                      className="text-red-500 hover:text-red-700 transition-colors"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                ))
              )}  
            </div>
          </div>
        </div>
      </div>
    </div>
  ); 
};

export default LessonManager;