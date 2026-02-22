import { useState, useEffect } from 'react';
import { getAllCars, addCar, deleteCar, updateCar } from '../../services/carService';
import CarList from '../../components/admin/CarList';
import AddCarForm from '../../components/admin/AddCarForm';
import ConfirmationModal from '../../components/admin/ConfirmationModal';
import { generateCarReport } from '../../services/reportService';
import './ManageCars.css';

const ManageCars = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterCategory, setFilterCategory] = useState('All');
  const [editingCar, setEditingCar] = useState(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [carToDelete, setCarToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    fetchCars();
  }, []);

  const fetchCars = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await getAllCars();
      setCars(data);
    } catch (err) {
      setError('Failed to load cars. Please try again.');
      console.error('Fetch cars error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddCar = async (carData) => {
    try {
      setSubmitting(true);
      setError('');

      if (editingCar) {
        // Update existing car
        const updatedCar = await updateCar(editingCar._id || editingCar.id, carData);
        setCars(prev => prev.map(c => {
          const cId = c._id || c.id;
          const uId = updatedCar._id || updatedCar.id;
          return cId === uId ? updatedCar : c;
        }));
        setSuccess(`${carData.brand} ${carData.model} updated successfully!`);
      } else {
        // Add new car
        const newCar = await addCar(carData);
        setCars(prev => [newCar, ...prev]);
        setSuccess(`${carData.brand} ${carData.model} added successfully!`);
      }

      setShowAddForm(false);
      setEditingCar(null);
    } catch (err) {
      setError(err.message || `Failed to ${editingCar ? 'update' : 'add'} car. Please try again.`);
      console.error('Save car error:', err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleEditCar = (car) => {
    console.log('Editing car:', car);
    setEditingCar(car);
    setShowAddForm(true);
  };

  const handleDeleteCar = (car) => {
    setCarToDelete(car);
    setDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (!carToDelete) return;

    try {
      setDeleting(true);
      setError('');
      const carId = carToDelete._id || carToDelete.id;
      await deleteCar(carId);
      setCars(prev => prev.filter(c => (c._id || c.id) !== carId));
      setSuccess(`${carToDelete.brand} ${carToDelete.model} deleted successfully!`);
      setDeleteModalOpen(false);
      setCarToDelete(null);
    } catch (err) {
      setError(err.message || 'Failed to delete car. Please try again.');
      console.error('Delete car error:', err);
    } finally {
      setDeleting(false);
    }
  };

  const filteredCars = cars.filter(car => {
    const matchesSearch =
      car.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
      car.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
      car.licensePlate.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (car.category && car.category.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesStatus = filterStatus === 'All' || car.status === filterStatus;
    const matchesCategory = filterCategory === 'All' || car.category === filterCategory;

    return matchesSearch && matchesStatus && matchesCategory;
  });

  const stats = {
    total: cars.length,
    available: cars.filter(c => c.status === 'Available').length,
    rented: cars.filter(c => c.status === 'Rented').length,
    maintenance: cars.filter(c => c.status === 'Maintenance').length,
  };

  const handleCloseModal = () => {
    if (submitting) return;
    setShowAddForm(false);
    setEditingCar(null);
  };

  return (
    <div className="manage-cars-container dark">
      <div className="manage-cars-header">
        <div className="header-content">
          <h1>Manage Cars</h1>
          <p>Add, edit, and manage your car inventory</p>
        </div>
        <div className="header-actions">
          <button className="btn-add-car" onClick={() => setShowAddForm(true)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
            Add New Car
          </button>
          <button className="btn-download-report" onClick={() => generateCarReport(filteredCars)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="7 10 12 15 17 10"></polyline>
              <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
            Download Vehicle List
          </button>
        </div>
      </div>

      {error && (
        <div className="alert alert-error">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="12" y1="8" x2="12" y2="12"></line>
            <line x1="12" y1="16" x2="12.01" y2="16"></line>
          </svg>
          <span>{error}</span>
          <button className="alert-close" onClick={() => setError('')}>×</button>
        </div>
      )}

      {success && (
        <div className="alert alert-success">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
            <polyline points="22 4 12 14.01 9 11.01"></polyline>
          </svg>
          <span>{success}</span>
          <button className="alert-close" onClick={() => setSuccess('')}>×</button>
        </div>
      )}


      <div className="filters-section">
        <div className="search-box">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.35-4.35"></path>
          </svg>
          <input
            type="text"
            placeholder="Search by brand, model, license plate, or category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <button
              className="search-clear"
              onClick={() => setSearchTerm('')}
              aria-label="Clear search"
            >
              ×
            </button>
          )}
        </div>

        <div className="filters-row">
          <div className="filter-group">
            <span className="filter-label">Status:</span>
            <div className="filter-buttons">
              {['All', 'Available', 'Rented', 'Maintenance', 'Unavailable'].map(status => (
                <button
                  key={status}
                  className={`filter-btn ${filterStatus === status ? 'active' : ''}`}
                  onClick={() => setFilterStatus(status)}
                >
                  {status}
                  {status === 'All' && <span className="filter-count">{stats.total}</span>}
                  {status === 'Available' && <span className="filter-count">{stats.available}</span>}
                  {status === 'Rented' && <span className="filter-count">{stats.rented}</span>}
                  {status === 'Maintenance' && <span className="filter-count">{stats.maintenance}</span>}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <span className="filter-label">Category:</span>
            <div className="filter-buttons">
              {['All', 'SUV', 'Sedan', 'Van', 'Hatchback', 'Luxury'].map(category => {
                const count = category === 'All'
                  ? cars.length
                  : cars.filter(c => c.category === category).length;

                return (
                  <button
                    key={category}
                    className={`filter-btn ${filterCategory === category ? 'active' : ''}`}
                    onClick={() => setFilterCategory(category)}
                  >
                    {category}
                    <span className="filter-count">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {searchTerm && (
        <div className="results-info">
          <p>
            Found <strong>{filteredCars.length}</strong> {filteredCars.length === 1 ? 'car' : 'cars'}
            {searchTerm && ` matching "${searchTerm}"`}
          </p>
        </div>
      )}

      {showAddForm && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <AddCarForm
              onSubmit={handleAddCar}
              onCancel={handleCloseModal}
              loading={submitting}
              initialData={editingCar}
            />
          </div>
        </div>
      )}

      <CarList
        cars={filteredCars}
        onEdit={handleEditCar}
        onDelete={handleDeleteCar}
        loading={loading}
      />

      <ConfirmationModal
        isOpen={deleteModalOpen}
        onClose={() => {
          setDeleteModalOpen(false);
          setCarToDelete(null);
        }}
        onConfirm={confirmDelete}
        title="Delete Car"
        message={`Are you sure you want to delete ${carToDelete?.brand} ${carToDelete?.model} (${carToDelete?.licensePlate})? This action cannot be undone.`}
        confirmText="Yes, Delete"
        cancelText="Cancel"
        isDeleting={deleting}
      />
    </div>
  );
};

export default ManageCars;