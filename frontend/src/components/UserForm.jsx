import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getUserById, createUser, updateUser } from '../api';

const UserForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEdit = !!id;

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'patient'
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (isEdit) {
            const fetchUser = async () => {
                try {
                    const data = await getUserById(id);
                    setFormData({
                        name: data.name,
                        email: data.email,
                        password: '', // Don't populate password
                        role: data.role
                    });
                } catch (err) {
                    setError(err.response?.data?.message || 'Error fetching user');
                }
            };
            fetchUser();
        }
    }, [id, isEdit]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            if (isEdit) {
                const updateData = { ...formData };
                if (!updateData.password) delete updateData.password;
                await updateUser(id, updateData);
            } else {
                await createUser(formData);
            }
            navigate('/users');
        } catch (err) {
            setError(err.response?.data?.message || 'Error saving user');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="glass-panel" style={{ maxWidth: '500px', margin: '0 auto' }}>
            <h2>{isEdit ? 'Edit User' : 'Create New User'}</h2>
            {error && <div style={{ color: 'var(--danger)', marginBottom: '1rem' }}>{error}</div>}

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Name</label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="John Doe"
                    />
                </div>

                <div className="form-group">
                    <label>Email</label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="john@example.com"
                    />
                </div>

                <div className="form-group">
                    <label>Password {isEdit && '(Leave blank to keep current)'}</label>
                    <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        required={!isEdit}
                        placeholder="••••••••"
                    />
                </div>

                <div className="form-group">
                    <label>Role</label>
                    <select name="role" value={formData.role} onChange={handleChange}>
                        <option value="patient">Patient</option>
                        <option value="doctor">Doctor</option>
                        <option value="admin">Admin</option>
                    </select>
                </div>

                <div className="actions" style={{ marginTop: '2rem' }}>
                    <button type="button" className="btn btn-secondary" onClick={() => navigate('/users')} style={{ flex: 1 }}>
                        Cancel
                    </button>
                    <button type="submit" className="btn btn-primary" disabled={loading} style={{ flex: 1 }}>
                        {loading ? 'Saving...' : 'Save User'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default UserForm;
