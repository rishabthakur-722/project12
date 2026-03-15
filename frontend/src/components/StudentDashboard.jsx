import { useState, useEffect } from 'react';
import api from '../services/api';
import CourseCard from './CourseCard';

function StudentDashboard() {
  const [enrollments, setEnrollments] = useState([]);
  const [allCourses, setAllCourses] = useState([]);
  const [viewCatalog, setViewCatalog] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (viewCatalog) {
      fetchAllCourses();
    } else {
      fetchMyCourses();
    }
  }, [viewCatalog]);

  const fetchMyCourses = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/enrollments/my-courses');
      setEnrollments(data.data);
    } catch (err) {
      setError('Failed to fetch your courses');
    } finally {
      setLoading(false);
    }
  };

  const fetchAllCourses = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/courses');
      setAllCourses(data.data);
    } catch (err) {
      setError('Failed to fetch course catalog');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="student-dashboard">
      <div className="dashboard-header animate-fade-in" style={{ marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', color: 'var(--text-main)' }}>
            {viewCatalog ? 'Course Catalog' : 'My Learning'}
          </h1>
          <p className="text-muted" style={{ fontSize: '0.9rem' }}>
            {viewCatalog ? 'Discover new skills' : 'Continue where you left off'}
          </p>
        </div>
        <button 
          className={viewCatalog ? "btn-secondary" : "btn-primary"} 
          onClick={() => setViewCatalog(!viewCatalog)}
        >
          {viewCatalog ? 'Back to My Courses' : 'Browse Catalog'}
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div style={{ textAlign: 'center', padding: '3rem' }}>Loading...</div>
      ) : !viewCatalog ? (
        /* My Courses View */
        enrollments.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem', background: 'var(--surface)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)' }}>
            <h3 style={{ marginBottom: '0.5rem' }}>No enrolled courses</h3>
            <p className="text-muted" style={{ marginBottom: '1.5rem' }}>You haven't enrolled in any courses yet.</p>
            <button className="btn-primary" onClick={() => setViewCatalog(true)}>Explore Courses</button>
          </div>
        ) : (
          <div className="task-list">
            {enrollments.map((enrollment) => (
              <CourseCard 
                key={enrollment._id} 
                course={enrollment.course} 
                enrollment={enrollment} 
              />
            ))}
          </div>
        )
      ) : (
        /* Catalog View */
        allCourses.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem' }}>No courses available in the catalog yet.</div>
        ) : (
          <div className="task-list">
            {allCourses.map((course) => {
              // Check if enrolled to pass enrollment data if exists
              const enrollment = enrollments.find(e => e.course._id === course._id);
              return <CourseCard key={course._id} course={course} enrollment={enrollment} />;
            })}
          </div>
        )
      )}
    </div>
  );
}

export default StudentDashboard;

