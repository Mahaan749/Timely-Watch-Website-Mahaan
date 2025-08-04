import React from 'react';

const FeedbackModal = ({ show, onClose, onSubmit, rating, setRating, comment, setComment, productName, error }) => {
  if (!show) return null;
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>Leave Feedback</h2>
          <p style={{ fontWeight: 'bold', marginBottom: 8, fontSize: 22 }}>{productName}</p>
        </div>
        <form onSubmit={onSubmit}>
          {error && (
            <div style={{ 
              color: '#721c24', 
              backgroundColor: '#f8d7da', 
              border: '1px solid #f5c6cb', 
              borderRadius: '8px', 
              padding: '12px', 
              marginBottom: '16px', 
              textAlign: 'center' 
            }}>
              {error}
            </div>
          )}
          <div style={{ marginBottom: 24, textAlign: 'center' }}>
            <label style={{ fontWeight: 600, fontSize: 20, marginRight: 10, color: '#534B52' }}>Rating:</label>
            {[1,2,3,4,5].map(star => (
              <span
                key={star}
                style={{ cursor: 'pointer', color: rating >= star ? '#FFD700' : '#d1c7be', fontSize: 40, transition: 'color 0.2s' }}
                onClick={() => setRating(star)}
                data-testid={`star-${star}`}
              >★</span>
            ))}
          </div>
          <div style={{ marginBottom: 32 }}>
            <textarea
              value={comment}
              onChange={e => setComment(e.target.value)}
              placeholder="Write your feedback here..."
              required
              style={{ width: '100%', minHeight: 120, padding: 16, fontSize: 18, borderRadius: 10, border: '1.5px solid #b57651', background: '#FCF5EB', resize: 'vertical', boxSizing: 'border-box', color: '#534B52' }}
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 28 }}>
            <button type="submit" style={{ padding: '14px 38px', fontWeight: 'bold', fontSize: 20, borderRadius: 10, background: '#b57651', color: 'white', border: 'none', cursor: 'pointer', boxShadow: '0 2px 8px #0001', letterSpacing: 1, transition: 'background 0.2s' }}>Submit Feedback</button>
            <button type="button" onClick={onClose} style={{ padding: '14px 38px', fontWeight: 'bold', fontSize: 20, borderRadius: 10, background: '#534B52', color: 'white', border: 'none', cursor: 'pointer', boxShadow: '0 2px 8px #0001', letterSpacing: 1, transition: 'background 0.2s' }}>Close</button>
          </div>
        </form>
      </div>
      <style>{`
        .modal-overlay {
          position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
          background: rgba(0,0,0,0.32); display: flex; align-items: center; justify-content: center; z-index: 1000;
        }
        .modal-content {
          background: #FCF5EB; padding: 56px 64px 40px 64px; border-radius: 28px; min-width: 520px; max-width: 98vw;
          box-shadow: 0 12px 40px rgba(83,75,82,0.18), 0 2px 12px #b57651;
          border: 2.5px solid #b57651;
          position: relative;
          animation: popIn 0.22s cubic-bezier(.4,2,.6,1) 1;
        }
        .modal-header {
          background: #534B52;
          border-radius: 18px 18px 0 0;
          padding: 24px 0 16px 0;
          margin: -56px -64px 32px -64px;
          text-align: center;
          color: #fff;
        }
        @keyframes popIn {
          from { transform: scale(0.92); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        @media (max-width: 700px) {
          .modal-content { min-width: 96vw; padding: 18px 2vw 18px 2vw; }
          .modal-header { margin: -18px -2vw 24px -2vw; }
        }
      `}</style>
    </div>
  );
};

export default FeedbackModal; 