import { useState, useEffect } from 'react';
import { getAllUsers, deleteUser, updateUserStatus, createUser } from '../../services/userService';
import ConfirmationModal from '../../components/admin/ConfirmationModal';
import CreateAdminModal from '../../components/admin/CreateAdminModal';
import './ManageUsers.css';

const ManageUsers = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('user'); // 'user' or 'admin'
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    // Modal State
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [createAdminModalOpen, setCreateAdminModalOpen] = useState(false);
    const [userToDelete, setUserToDelete] = useState(null);
    const [deleting, setDeleting] = useState(false);

    console.log('ManageUsers RENDERING');

    useEffect(() => {
        console.log('ManageUsers MOUNTED');
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            setLoading(true);
            const data = await getAllUsers();
            setUsers(data);
        } catch (err) {
            setError('Failed to load users');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleToggleBlock = async (user) => {
        try {
            const newStatus = user.status === 'blocked' ? 'active' : 'blocked';
            await updateUserStatus(user._id, newStatus);

            setUsers(prev => prev.map(u =>
                u._id === user._id ? { ...u, status: newStatus } : u
            ));

            setSuccess(`User ${user.username} has been ${newStatus === 'blocked' ? 'blocked' : 'unblocked'}.`);
            setTimeout(() => setSuccess(''), 3000);
        } catch (err) {
            setError('Failed to update user status');
            setTimeout(() => setError(''), 3000);
        }
    };

    const handleDeleteClick = (user) => {
        setUserToDelete(user);
        setDeleteModalOpen(true);
    };

    const confirmDelete = async () => {
        if (!userToDelete) return;
        try {
            setDeleting(true);
            await deleteUser(userToDelete._id);
            setUsers(prev => prev.filter(u => u._id !== userToDelete._id));
            setSuccess(`User ${userToDelete.username} deleted successfully.`);
            setDeleteModalOpen(false);
            setUserToDelete(null);
            setTimeout(() => setSuccess(''), 3000);
        } catch (err) {
            setError('Failed to delete user');
        } finally {
            setDeleting(false);
        }
    };

    const handleCreateAdmin = async (newAdminData) => {
        try {
            const newUser = await createUser(newAdminData);
            setUsers(prev => [newUser, ...prev]);
            setSuccess(`Admin ${newUser.username} created successfully.`);
            setTimeout(() => setSuccess(''), 3000);
        } catch (err) {
            throw err; // Pass error back to modal
        }
    };

    const filteredUsers = users.filter(user => user.role === activeTab);

    if (loading) return <div className="loading-spinner">Loading...</div>;

    return (
        <div className="manage-users-container dark">
            <div className="manage-users-header">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h1>Manage Users</h1>
                        <p>Control user access and view registered accounts</p>
                    </div>
                </div>
            </div>

            {success && <div className="alert alert-success">{success}</div>}
            {error && <div className="alert alert-error">{error}</div>}

            <div className="users-tabs" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                <div>
                    <button
                        className={`tab-btn ${activeTab === 'user' ? 'active' : ''}`}
                        onClick={() => setActiveTab('user')}
                    >
                        Customers ({users.filter(u => u.role === 'user').length})
                    </button>
                    <button
                        className={`tab-btn ${activeTab === 'admin' ? 'active' : ''}`}
                        onClick={() => setActiveTab('admin')}
                    >
                        Admins ({users.filter(u => u.role === 'admin').length})
                    </button>
                </div>

                {activeTab === 'admin' && (
                    <button
                        className="create-admin-btn"
                        onClick={() => setCreateAdminModalOpen(true)}
                    >
                        + Create New Admin
                    </button>
                )}
            </div>

            <div className="users-table-container">
                <table className="users-table">
                    <thead>
                        <tr>
                            <th>User</th>
                            <th>Contact Info</th>
                            <th>Age</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredUsers.length > 0 ? (
                            filteredUsers.map(user => (
                                <tr key={user._id}>
                                    <td>
                                        <div className="user-cell">
                                            <div className="user-avatar-small">
                                                {(user.username && user.username.charAt(0).toUpperCase()) || '?'}
                                            </div>
                                            <div className="user-info-small">
                                                <span className="user-name">{user.username || 'Unknown'}</span>
                                                <span className={`role-badge ${user.role}`}>{user.role}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td>
                                        <div className="contact-info">
                                            <div>{user.email}</div>
                                            <div className="phone-text">{user.phone}</div>
                                        </div>
                                    </td>
                                    <td>{user.age}</td>
                                    <td>
                                        <span className={`status-badge-list ${user.status || 'active'}`}>
                                            {user.status ? user.status.charAt(0).toUpperCase() + user.status.slice(1) : 'Active'}
                                        </span>
                                    </td>
                                    <td>
                                        <div className="table-actions">
                                            <button
                                                className={`action-btn-icon ${user.status === 'blocked' ? 'unblock' : 'block'}`}
                                                onClick={() => handleToggleBlock(user)}
                                                title={user.status === 'blocked' ? "Unblock User" : "Block User"}
                                            >
                                                {user.status === 'blocked' ? (
                                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                                                ) : (
                                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"></line></svg>
                                                )}
                                            </button>
                                            <button
                                                className="action-btn-icon delete"
                                                onClick={() => handleDeleteClick(user)}
                                                title="Terminate User"
                                            >
                                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5" className="no-data">No {activeTab}s found.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <ConfirmationModal
                isOpen={deleteModalOpen}
                onClose={() => setDeleteModalOpen(false)}
                onConfirm={confirmDelete}
                title="Terminate User"
                message={`Are you sure you want to permanently delete ${userToDelete?.username}? This action cannot be undone.`}
                confirmText="Terminate"
                cancelText="Cancel"
                isDeleting={deleting}
            />

            <CreateAdminModal
                isOpen={createAdminModalOpen}
                onClose={() => setCreateAdminModalOpen(false)}
                onCreate={handleCreateAdmin}
            />
        </div>
    );
};

export default ManageUsers;

