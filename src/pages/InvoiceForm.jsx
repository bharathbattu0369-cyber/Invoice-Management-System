import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api';
import Navbar from '../components/Navbar';

export default function InvoiceForm() {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEditMode = !!id;

    const [formData, setFormData] = useState({
        invoice_number: '',
        client_name: '',
        date: '',
        amount: '',
        status: 'Pending',
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (isEditMode) {
            fetchInvoice();
        }
    }, [id]);

    const fetchInvoice = async () => {
        try {
            const res = await api.get('/invoices'); // Fetch all and filter client side or ideally get by id API
            // Since we didn't make a get-by-id endpoint publicly exposed in the list (oops, I actually did `PUT /invoices/:id` but for getting data to prefill, I might need to fetch all and find one, or add GET /invoices/:id to backend. 
            // Checking backend... I implemented GET /invoices (all) and PUT/DELETE specific. 
            // I should add GET /invoices/:id or just filter from all. Filtering from all is easier for now given the code unless I fix backend.
            // Let's filter from all for simplicity as list is small.
            const invoice = res.data.find(inv => inv.id === parseInt(id));
            if (invoice) {
                setFormData({
                    invoice_number: invoice.invoice_number,
                    client_name: invoice.client_name,
                    date: invoice.date,
                    amount: invoice.amount,
                    status: invoice.status,
                });
            } else {
                setError('Invoice not found');
            }
        } catch (err) {
            setError('Failed to fetch invoice details');
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            if (isEditMode) {
                await api.put(`/invoices/${id}`, formData);
            } else {
                await api.post('/invoices', formData);
            }
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to save invoice');
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Navbar />
            <div className="container" style={{ maxWidth: '600px' }}>
                <div className="card">
                    <h2 style={{ marginBottom: '1.5rem' }}>{isEditMode ? 'Edit Invoice' : 'New Invoice'}</h2>
                    {error && <div className="error-msg" style={{ marginBottom: '1rem' }}>{error}</div>}
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label className="form-label">Invoice Number</label>
                            <input
                                type="text"
                                name="invoice_number"
                                className="form-input"
                                value={formData.invoice_number}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Client Name</label>
                            <input
                                type="text"
                                name="client_name"
                                className="form-input"
                                value={formData.client_name}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Date</label>
                            <input
                                type="date"
                                name="date"
                                className="form-input"
                                value={formData.date}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Amount</label>
                            <input
                                type="number"
                                name="amount"
                                className="form-input"
                                value={formData.amount}
                                onChange={handleChange}
                                required
                                step="0.01"
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Status</label>
                            <select
                                name="status"
                                className="form-select"
                                value={formData.status}
                                onChange={handleChange}
                            >
                                <option value="Pending">Pending</option>
                                <option value="Paid">Paid</option>
                                <option value="Unpaid">Unpaid</option>
                            </select>
                        </div>
                        <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                            <button type="submit" className="btn btn-primary" disabled={loading}>
                                {loading ? 'Saving...' : (isEditMode ? 'Update Invoice' : 'Create Invoice')}
                            </button>
                            <button type="button" className="btn btn-outline" onClick={() => navigate('/')}>
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}
