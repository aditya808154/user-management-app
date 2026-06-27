import { useParams, Link } from 'react-router-dom';

export default function UserDetail({ users }) {
  const { id } = useParams();
  const user = users.find(u => u.id.toString() === id);

  if (!user) {
    return (
      <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
        <div className="error-banner">User profile data index out of range.</div>
      </div>
    );
  }

  return (
    /* Flexbox setup context to handle strict alignment mapping */
    <div className="container" style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      minHeight: '85vh', /* Takes maximum viewport window height layout */
      padding: '1rem'
    }}>
      <div className="form-container" style={{
        maxWidth: '600px', 
        width: '100%', /* Ensures responsive compression on mobile screens */
        background: 'white', 
        padding: '2rem', 
        borderRadius: '0.5rem',
        boxShadow: '0 10px 25px -5px rgba(0,0,0,0.05)', /* Soft corporate depth shadow */
        margin: '0' /* Overriding native form margins */
      }}>
        <h2 style={{ borderBottom: '2px solid #f1f5f9', paddingBottom: '0.75rem', marginTop: '0' }}>
          Security Node Dossier: {user.name}
        </h2>
        
        <div style={{ marginTop: '1.5rem', lineHeight: '1.8' }}>
          <p><strong>System ID Reference:</strong> #{user.id}</p>
          <p><strong>Corporate Username:</strong> {user.username}</p>
          <p><strong>Primary Electronic Mail:</strong> {user.email}</p>
          <p><strong>Secure Telephony Node:</strong> {user.phone}</p>
          <p><strong>Corporate Web Domain:</strong> {user.website || 'N/A'}</p>
          <p><strong>Affiliated Legal Entity:</strong> {user.company?.name || 'N/A'}</p>
          <p><strong>Geographic Operations Sector (City):</strong> {user.address?.city || 'N/A'}</p>
        </div>

        <div style={{ marginTop: '2rem', borderTop: '1px solid #e2e8f0', paddingTop: '1rem' }}>
          <Link to="/users" className="btn-sm btn-view" style={{ 
            padding: '0.6rem 1.2rem', 
            textDecoration: 'none', 
            display: 'inline-block',
            borderRadius: '4px'
          }}>
            ← Return to Index Registry
          </Link>
        </div>
      </div>
    </div>
  );
}