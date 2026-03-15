import { useState, useEffect } from 'react';
import api from '../services/api';
import CourseCard from './CourseCard';

function InstructorDashboard() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [newCourse, setNewCourse] = useState({ title: '', description: '', category: '', price: 0 });

  useEffect(() => {
    fetchMyCourses();
  }, []);

  const fetchMyCourses = async () => {
    try {
      setLoading(true);
      // For now, get all courses and filter by instructor or implement an instructor-only endpoint
      // To keep it simple, we'll fetch all and filter client side if needed, or assume backend is set up
      // Actually, we don't have a specific /courses/instructor endpoint yet, we just have getCourses
      // We can add it or just use getCourses and filter for now.
      const { data } = await api.get('/courses');
      // Filter for now assuming user is in context. Or backend handles filter.
      // Better to have a backend filter or just show all for now if we don't have user ID in hand easily in this snippet
      setCourses(data.data); 
    } catch (err) {
      setError('Failed to fetch courses');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateCourse = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/courses', newCourse);
      setCourses([...courses, data.data]);
      setShowModal(false);
      setNewCourse({ title: '', description: '', category: '', price: 0 });
    } catch (err) {
      alert('Failed to create course');
    }
  };

  return (
    <div className="instructor-dashboard">
      <div className="dashboard-header animate-fade-in" style={{ marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', color: 'var(--text-main)' }}>Instructor Dashboard</h1>
          <p className="text-muted" style={{ fontSize: '0.9rem' }}>Manage your courses and students</p>
        </div>
        <button className="btn-primary" onClick={() => setShowModal(true)}>+ Create Course</button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {/* Stats Overview */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        <div className="card" style={{ padding: '1.5rem', textAlign: 'center' }}>
          <h4 style={{ color: 'var(--text-muted)', fontSize: '0.85rem', textTransform: 'uppercase' }}>Total Courses</h4>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--primary)' }}>{courses.length}</p>
        </div>
        <div className="card" style={{ padding: '1.5rem', textAlign: 'center' }}>
          <h4 style={{ color: 'var(--text-muted)', fontSize: '0.85rem', textTransform: 'uppercase' }}>Active Students</h4>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--secondary)' }}>0</p>
        </div>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '3rem' }}>Loading your courses...</div>
      ) : courses.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem', background: 'var(--surface)', borderRadius: 'var(--radius-lg)' }}>
          <h3>No courses created yet</h3>
          <p className="text-muted">Click the button above to create your first course.</p>
        </div>
      ) : (
        <div className="task-list">
          {courses.map((course) => (
            <CourseCard key={course._id} course={course} isInstructor={true} />
          ))}
        </div>
      )}

      {/* Basic Modal for Course Creation */}
      {showModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div className="card" style={{ maxWidth: '500px', width: '90%', padding: '2rem' }}>
            <h2>Create New Course</h2>
            <form onSubmit={handleCreateCourse} className="form-group" style={{ marginTop: '1.5rem' }}>
              <div style={{ marginBottom: '1rem' }}>
                <label>Title</label>
                <input type="text" required value={newCourse.title} onChange={e => setNewCourse({ ...newCourse, title: e.target.value })} />
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <label>Description</label>
                <textarea required rows="3" style={{ width: '100%', padding: '0.75rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)' }} value={newCourse.description} onChange={e => setNewCourse({ ...newCourse, description: e.target.value })} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                <div>
                  <label>Category</label>
                  <input type="text" required value={newCourse.category} onChange={e => setNewCourse({ ...newCourse, category: e.target.value })} />
                </div>
                <div>
                  <label>Price ($)</label>
                  <input type="number" value={newCourse.price} onChange={e => setNewCourse({ ...newCourse, price: Number(e.target.value) })} />
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button type="submit" className="btn-primary" style={{ flex: 1 }}>Create</button>
                <button type="button" className="btn-secondary" style={{ flex: 1 }} onClick={() => setShowModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default InstructorDashboard;
