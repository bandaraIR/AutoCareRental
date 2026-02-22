import React from 'react';

const BlockedUserModal = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            backdropFilter: 'blur(5px)'
        }}>
            <div style={{
                background: 'white',
                borderRadius: '16px',
                padding: '30px',
                width: '90%',
                maxWidth: '400px',
                textAlign: 'center',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
                position: 'relative',
                animation: 'slideUp 0.3s ease-out'
            }}>
                <div style={{
                    width: '60px',
                    height: '60px',
                    background: '#fee2e2',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 20px',
                    color: '#dc2626'
                }}>
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10"></circle>
                        <line x1="4.93" y1="4.93" x2="19.07" y2="19.07"></line>
                    </svg>
                </div>

                <h3 style={{
                    fontSize: '22px',
                    fontWeight: '700',
                    color: '#1f2937',
                    marginBottom: '10px'
                }}>Account Blocked</h3>

                <p style={{
                    color: '#4b5563',
                    fontSize: '15px',
                    lineHeight: '1.5',
                    marginBottom: '25px'
                }}>
                    Your account has been suspended due to policy violations or security concerns. You cannot access the system at this time.
                </p>

                <p style={{
                    color: '#6b7280',
                    fontSize: '14px',
                    marginBottom: '25px',
                    fontStyle: 'italic'
                }}>
                    Please contact support for further assistance.
                </p>

                <button
                    onClick={onClose}
                    style={{
                        background: '#dc2626',
                        color: 'white',
                        border: 'none',
                        padding: '12px 24px',
                        borderRadius: '8px',
                        fontSize: '16px',
                        fontWeight: '600',
                        cursor: 'pointer',
                        width: '100%',
                        transition: 'background 0.2s'
                    }}
                    onMouseOver={(e) => e.target.style.background = '#b91c1c'}
                    onMouseOut={(e) => e.target.style.background = '#dc2626'}
                >
                    Close
                </button>
            </div>
        </div>
    );
};

export default BlockedUserModal;
