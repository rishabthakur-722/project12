import { Link } from 'react-router-dom';

function CourseCard({ course, enrollment, isInstructor }) {
  const { _id, title, description, instructor, price, thumbnail, category } = course;
  const progress = enrollment?.progress || 0;

  return (
    <div className="task-card course-card animate-fade-in">
      {thumbnail ? (
        <div className="course-thumbnail">
          <img src={thumbnail} alt={title} style={{ width: '100%', height: '160px', objectFit: 'cover', borderRadius: 'var(--radius-md)' }} />
        </div>
      ) : (

        <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500&auto=format&fit=crop&q=60" alt="placeholder" style={{ width: '100%', height: '160px', objectFit: 'cover', borderRadius: 'var(--radius-md)' }} />
      )}
      
      <div className="course-content" style={{ marginTop: '1rem' }}>
        <span className="badge" style={{ backgroundColor: 'var(--primary-light)', color: 'var(--primary)', padding: '0.25rem 0.5rem', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 'bold' }}>{category}</span>
        <h3 className="task-title" style={{ marginTop: '0.5rem' }}>{title}</h3>
        <p className="task-desc" style={{ fontSize: '0.85rem', marginBottom: '1rem' }}>{description.substring(0, 80)}...</p>
        
        {instructor && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <div style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem' }}>
              {instructor.name[0].toUpperCase()}
            </div>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>By {instructor.name}</span>
          </div>
        )}

        {enrollment ? (
          <div className="progress-container" style={{ margin: '1rem 0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '0.25rem' }}>
              <span>Progress</span>
              <span>{progress}%</span>
            </div>
            <div style={{ background: '#E5E7EB', borderRadius: '10px', height: '8px', overflow: 'hidden' }}>
              <div style={{ width: `${progress}%`, background: 'var(--secondary)', height: '100%', transition: 'width 0.3s ease' }}></div>
            </div>
          </div>
        ) : (
          <div style={{ fontWeight: 'bold', color: 'var(--text-main)', marginBottom: '1rem' }}>
            {price === 0 ? 'Free' : `$${price}`}
          </div>
        )}

        <div className="task-actions" style={{ borderTop: 'none', paddingTop: 0 }}>
          <Link to={`/courses/${_id}`} className="btn-primary" style={{ width: '100%', textDecoration: 'none', textAlign: 'center' }}>
            {isInstructor ? 'Manage Course' : enrollment ? 'Continue' : 'View Course'}
          </Link>
        </div>
      </div>
    </div>
  );
}

export default CourseCard;
