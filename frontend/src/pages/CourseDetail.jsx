import { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import Navbar from '../components/Navbar';

function CourseDetail() {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const [courseData, setCourseData] = useState(null);
  const [enrollment, setEnrollment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [isEnrolling, setIsEnrolling] = useState(false);

  useEffect(() => {
    fetchCourseAndEnrollment();
  }, [id]);

  const fetchCourseAndEnrollment = async () => {
    try {
      setLoading(true);
      const courseRes = await api.get(`/courses/${id}`);
      setCourseData(courseRes.data.data);

      if (user) {
        const enrollRes = await api.get('/enrollments/my-courses');
        const found = enrollRes.data.data.find(e => e.course._id === id);
        if (found) {
          setEnrollment(found);
          // Auto-select first lesson if enrolled
          if (courseRes.data.data.modules.length > 0 && courseRes.data.data.modules[0].lessons.length > 0) {
             setSelectedLesson(courseRes.data.data.modules[0].lessons[0]);
          }
        }
      }
    } catch (err) {
      setError('Failed to fetch course details');
    } finally {
      setLoading(false);
    }
  };

  const handleEnroll = async () => {
    try {
      setIsEnrolling(true);
      const { data } = await api.post(`/enrollments/${id}`);
      setEnrollment(data.data);
      alert('Enrolled successfully!');
      fetchCourseAndEnrollment(); // Refresh to get full access
    } catch (err) {
      alert(err.response?.data?.error || 'Enrollment failed');
    } finally {
      setIsEnrolling(false);
    }
  };

  if (loading) return <div style={{ padding: '3rem', textAlign: 'center' }}>Loading course content...</div>;
  if (error) return <div className="error-message">{error}</div>;
  if (!courseData) return <div>Course not found</div>;

  const { course, modules } = courseData;
  const isOwner = course.instructor._id === user?.id;

  return (
    <>
      <Navbar />
      <div className="container" style={{ padding: '2rem 0' }}>
        
        {/* Course Overview Layout (Not Enrolled & Not Owner) */}
        {!enrollment && !isOwner ? (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '2rem' }}>
            <div className="course-main">
              <span className="badge" style={{ backgroundColor: 'var(--primary-light)', color: 'var(--primary)', padding: '0.25rem 0.5rem', borderRadius: '4px' }}>{course.category}</span>
              <h1 style={{ fontSize: '2.5rem', margin: '1rem 0' }}>{course.title}</h1>
              <p className="text-muted" style={{ fontSize: '1.1rem', marginBottom: '2rem' }}>{course.description}</p>

              <h3>Course Curriculum</h3>
              <div style={{ marginTop: '1.5rem' }}>
                {modules.map((mod, idx) => (
                  <div key={mod._id} className="card" style={{ marginBottom: '1rem', padding: '1.5rem' }}>
                    <h4>Module {idx + 1}: {mod.title}</h4>
                    <ul style={{ listStyle: 'none', marginTop: '0.5rem' }}>
                      {mod.lessons.map(lesson => (
                        <li key={lesson._id} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 0', color: 'var(--text-muted)' }}>
                          <span>📄</span> {lesson.title}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="course-sidebar">
              <div className="card" style={{ position: 'sticky', top: '100px', padding: '1.5rem', textAlign: 'center' }}>
                <img src={course.thumbnail} style={{ width: '100%', borderRadius: 'var(--radius-md)', marginBottom: '1rem' }} alt={course.title} />
                <h2 style={{ fontSize: '1.8rem', margin: '1rem 0' }}>{course.price === 0 ? 'Free' : `$${course.price}`}</h2>
                <button className="btn-primary" style={{ width: '100%', marginBottom: '1rem' }} onClick={handleEnroll} disabled={isEnrolling}>
                  {isEnrolling ? 'Enrolling...' : 'Enroll Now'}
                </button>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>30-Day Money Back Guarantee</p>
              </div>
            </div>
          </div>
        ) : (
          /* Course Player Layout (Enrolled or Owner) */
          <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: '2rem' }}>
            {/* Sidebar Navigation */}
            <div className="course-navigation card" style={{ padding: '1rem', height: 'fit-content' }}>
              <h4 style={{ marginBottom: '1rem' }}>Modules</h4>
              {modules.map((mod, idx) => (
                <div key={mod._id} style={{ marginBottom: '1rem' }}>
                  <div style={{ fontWeight: '600', fontSize: '0.9rem', color: 'var(--text-main)', marginBottom: '0.5rem' }}>
                    {idx + 1}. {mod.title}
                  </div>
                  {mod.lessons.map(lesson => (
                    <button 
                      key={lesson._id} 
                      onClick={() => setSelectedLesson(lesson)}
                      style={{ 
                        width: '100%', 
                        textAlign: 'left', 
                        padding: '0.5rem', 
                        border: 'none', 
                        background: selectedLesson?._id === lesson._id ? 'var(--primary-light)' : 'transparent',
                        color: selectedLesson?._id === lesson._id ? 'var(--primary)' : 'var(--text-muted)',
                        borderRadius: '4px',
                        fontSize: '0.85rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem'
                      }}
                    >
                      {selectedLesson?._id === lesson._id ? '▶️' : '📄'} {lesson.title}
                    </button>
                  ))}
                </div>
              ))}
              {isOwner && (
                <button className="btn-secondary" style={{ width: '100%', marginTop: '1rem', fontSize: '0.8rem' }}>
                  + Add content
                </button>
              )}
            </div>

            {/* Main Content Player */}
            <div className="course-player">
              {selectedLesson ? (
                <div className="card" style={{ padding: '2rem' }}>
                  <h1 style={{ marginBottom: '1rem' }}>{selectedLesson.title}</h1>
                  {selectedLesson.contentType === 'video' ? (
                    <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, background: '#000', borderRadius: '8px', overflow: 'hidden', marginBottom: '1.5rem' }}>
                      {/* Using iframe placeholder for video */}
                      <iframe 
                        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
                        src={selectedLesson.content.includes('embed') ? selectedLesson.content : `https://www.youtube.com/embed/dQw4w9WgXcQ`} // Fallback
                        title={selectedLesson.title}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  ) : (
                    <div className="lesson-text" style={{ lineHeight: '1.8', color: 'var(--text-main)', marginBottom: '2rem' }}>
                      {selectedLesson.content}
                    </div>
                  )}

                  {enrollment && (
                    <button className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      ✅ Mark as Complete
                    </button>
                  )}
                </div>
              ) : (
                <div className="card" style={{ padding: '3rem', textAlign: 'center' }}>
                  <h3>Welcome to the Course!</h3>
                  <p className="text-muted">Select a lesson from the sidebar to begin.</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default CourseDetail;
