import React, { useState, useEffect } from 'react';
import { getAllLocations, createLocation, updateLocation, deleteLocation } from '../../services/locationService';
import './LocationManager.css';

const LocationManager = () => {
    const [locations, setLocations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isEditing, setIsEditing] = useState(false);
    const [editId, setEditId] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        address: '',
        contactNumber: '',
        status: 'active'
    });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        fetchLocations();
    }, []);

    const fetchLocations = async () => {
        try {
            const data = await getAllLocations();
            setLocations(data);
            setLoading(false);
        } catch (err) {
            setError('Failed to fetch locations');
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        try {
            if (isEditing) {
                const updated = await updateLocation(editId, formData);
                setLocations(locations.map(loc => loc._id === editId ? updated : loc));
                setSuccess('Location updated successfully');
            } else {
                const newLocation = await createLocation(formData);
                setLocations([newLocation, ...locations]);
                setSuccess('Location added successfully');
            }
            resetForm();
            setTimeout(() => setSuccess(''), 3000);
        } catch (err) {
            setError(err.response?.data?.message || 'Operation failed');
            setTimeout(() => setError(''), 3000);
        }
    };

    const handleEdit = (location) => {
        setFormData({
            name: location.name,
            address: location.address,
            contactNumber: location.contactNumber,
            status: location.status
        });
        setIsEditing(true);
        setEditId(location._id);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this location?')) {
            try {
                await deleteLocation(id);
                setLocations(locations.filter(loc => loc._id !== id));
                setSuccess('Location deleted successfully');
                setTimeout(() => setSuccess(''), 3000);
            } catch (err) {
                setError('Failed to delete location');
            }
        }
    };

    const resetForm = () => {
        setFormData({
            name: '',
            address: '',
            contactNumber: '',
            status: 'active'
        });
        setIsEditing(false);
        setEditId(null);
    };

    if (loading) return <div className="loading-spinner">Loading Locations...</div>;

    return (
        <div className="location-manager-container">
            <h2 className="location-manager-title">Manage Rental Branches</h2>

            {error && <div className="alert alert-error">{error}</div>}
            {success && <div className="alert alert-success">{success}</div>}

            <div className="location-content-wrapper">
                {/* Form Section */}
                <div className="location-form-card">
                    <h3>{isEditing ? 'Edit Branch' : 'Add New Branch'}</h3>
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Branch Name</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="e.g. Colombo Fort"
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Address</label>
                            <input
                                type="text"
                                name="address"
                                value={formData.address}
                                onChange={handleChange}
                                placeholder="Full Address"
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Contact Number</label>
                            <input
                                type="text"
                                name="contactNumber"
                                value={formData.contactNumber}
                                onChange={handleChange}
                                placeholder="+94 77..."
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Status</label>
                            <select name="status" value={formData.status} onChange={handleChange}>
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                            </select>
                        </div>
                        <div className="form-actions">
                            <button type="submit" className="btn-submit">
                                {isEditing ? 'Update Branch' : 'Add Branch'}
                            </button>
                            {isEditing && (
                                <button type="button" className="btn-cancel" onClick={resetForm}>
                                    Cancel
                                </button>
                            )}
                        </div>
                    </form>
                </div>

                {/* List Section */}
                <div className="location-list-card">
                    <h3>Current Branches ({locations.length})</h3>
                    <div className="locations-grid">
                        {locations.map(loc => (
                            <div key={loc._id} className="location-item">
                                <div className="location-info">
                                    <div className="location-header">
                                        <h4>{loc.name}</h4>
                                    </div>
                                    <p className="location-address">{loc.address}</p>
                                    <p className="location-contact">{loc.contactNumber}</p>
                                </div>
                                <div className="location-actions">
                                    <button onClick={() => handleEdit(loc)} className="btn-icon edit" title="Edit">
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path></svg>
                                    </button>
                                    <button onClick={() => handleDelete(loc._id)} className="btn-icon delete" title="Delete">
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                                    </button>
                                </div>
                            </div>
                        ))}
                        {locations.length === 0 && <p className="no-data">No branches added yet.</p>}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LocationManager;
