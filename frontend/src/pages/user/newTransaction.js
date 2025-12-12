import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthService from '../../services/auth.service';
import UserService from '../../services/userService';
import useCategories from '../../hooks/useCategories';
import Info from '../../components/utils/Info';
import Container from '../../components/utils/Container';
import toast, { Toaster } from 'react-hot-toast';

const transactionTypes = [
  { id: 1, name: 'Expense' },
  { id: 2, name: 'Income' }
];

function NewTransaction() {
  const [categories] = useCategories();
  const [filteredCategories, setFilteredCategories] = useState([]);
  const [activeTransactionType, setTransactionType] = useState(1);
  const [rows, setRows] = useState([]);
  const [isSaving, setIsSaving] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const filtered = categories.filter(
      cat => cat.transactionType.transactionTypeId === activeTransactionType && cat.enabled
    );
    setFilteredCategories(filtered);

    if (filtered.length > 0 && rows.length === 0) {
      setRows([{
        category: String(filtered[0].categoryId),
        description: '',
        amount: '',
        date: new Date().toISOString().split('T')[0]
      }]);
    }
  }, [categories, activeTransactionType]);

  const handleRowChange = (index, field, value) => {
    const updatedRows = [...rows];
    updatedRows[index][field] = value;
    setRows(updatedRows);
  };

  const addRow = () => {
    if (filteredCategories.length === 0) return;
    setRows([...rows, {
      category: String(filteredCategories[0].categoryId),
      description: '',
      amount: '',
      date: new Date().toISOString().split('T')[0]
    }]);
  };

  const removeRow = (index) => {
    setRows(rows.filter((_, i) => i !== index));
  };

  const saveTransactions = async () => {
    for (let i = 0; i < rows.length; i++) {
      const row = rows[i];
      if (!row.category || !row.amount) {
        toast.error(`Please fill category and amount for row ${i + 1}`);
        return;
      }
    }

    setIsSaving(true);
    try {
      for (const row of rows) {
        const response = await UserService.add_transaction(
          AuthService.getCurrentUser().email,
          Number(row.category),
          row.description,
          row.amount,
          row.date
        );
        if (response.data.status !== "SUCCESS") {
          toast.error(response.data.response || "Failed to add transaction!");
        }
      }
      toast.success("All transactions saved successfully!");
      navigate("/user/transactions");
    } catch (error) {
      toast.error("Failed to save transactions: Try again later!");
    } finally {
      setIsSaving(false);
    }
  };

  if (categories.length === 0) return <Container activeNavId={2}><Info text="No data found!" /></Container>;

  return (
    <Container activeNavId={2}>
      <Toaster />
      <div style={{ overflowX: 'auto', marginTop: '20px' }}>
        <table style={{
          width: '100%',
          borderCollapse: 'collapse',
          boxShadow: '0 8px 20px rgba(0,0,0,0.05)',
          borderRadius: '12px',
          overflow: 'hidden'
        }}>
          <thead style={{ backgroundColor: '#f8f9fa' }}>
            <tr>
              <th style={thStyle}>Type</th>
              <th style={thStyle}>Category</th>
              <th style={thStyle}>Description</th>
              <th style={thStyle}>Amount</th>
              <th style={thStyle}>Date</th>
              <th style={thStyle}>Action</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr key={index} style={{ transition: 'background 0.2s' }} className="hover-row">
                <td style={tdStyle}>
                  <select
                    value={activeTransactionType}
                    onChange={(e) => setTransactionType(Number(e.target.value))}
                    style={selectStyle}
                  >
                    {transactionTypes.map(type => (
                      <option key={type.id} value={type.id}>{type.name}</option>
                    ))}
                  </select>
                </td>
                <td style={tdStyle}>
                  <select
                    value={row.category}
                    onChange={(e) => handleRowChange(index, 'category', e.target.value)}
                    style={selectStyle}
                  >
                    {filteredCategories.map(cat => (
                      <option key={cat.categoryId} value={String(cat.categoryId)}>{cat.categoryName}</option>
                    ))}
                  </select>
                </td>
                <td style={tdStyle}>
                  <input
                    type="text"
                    value={row.description}
                    onChange={(e) => handleRowChange(index, 'description', e.target.value)}
                    style={inputStyle}
                    placeholder="Enter description"
                  />
                </td>
                <td style={tdStyle}>
                  <input
                    type="number"
                    value={row.amount}
                    onChange={(e) => handleRowChange(index, 'amount', e.target.value)}
                    style={inputStyle}
                    placeholder="0.00"
                  />
                </td>
                <td style={tdStyle}>
                  <input
                    type="date"
                    value={row.date}
                    onChange={(e) => handleRowChange(index, 'date', e.target.value)}
                    style={inputStyle}
                  />
                </td>
                <td style={tdStyle}>
                  <button
                    onClick={() => removeRow(index)}
                    style={removeBtnStyle}
                    onMouseEnter={e => e.target.style.backgroundColor = '#e04343'}
                    onMouseLeave={e => e.target.style.backgroundColor = '#FF4C4C'}
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div style={{ marginTop: '20px', display: 'flex', gap: '10px' }}>
          <button
            onClick={addRow}
            style={addButtonStyle}
            onMouseEnter={e => e.target.style.backgroundColor = '#333'}
            onMouseLeave={e => e.target.style.backgroundColor = 'black'}
          >
            + Add Row
          </button>
          <button
            onClick={saveTransactions}
            disabled={isSaving}
            style={saveButtonStyle}
            onMouseEnter={e => e.target.style.backgroundColor = '#333'}
            onMouseLeave={e => e.target.style.backgroundColor = 'black'}
          >
            {isSaving ? "Saving..." : "Save All"}
          </button>
        </div>
      </div>
    </Container>
  );
}

export default NewTransaction;

const thStyle = {
  padding: '12px 16px',
  textAlign: 'left',
  fontWeight: '600',
  fontSize: '14px',
  color: '#555',
  borderBottom: '1px solid #eee'
};

const tdStyle = {
  padding: '12px 16px',
  fontSize: '14px',
  color: '#333',
  borderBottom: '1px solid #eee',
  verticalAlign: 'middle'
};

const selectStyle = {
  padding: '6px 8px',
  borderRadius: '6px',
  border: '1px solid #ccc',
  outline: 'none',
  fontSize: '14px'
};

const inputStyle = {
  width: '100%',
  padding: '6px 8px',
  borderRadius: '6px',
  border: '1px solid #ccc',
  outline: 'none',
  fontSize: '14px'
};

const addButtonStyle = {
  padding: '10px 20px',
  backgroundColor: 'black',
  color: 'white',
  border: 'none',
  borderRadius: '8px',
  cursor: 'pointer'
};

const saveButtonStyle = { ...addButtonStyle };
const removeBtnStyle = {
  padding: '6px 12px',
  backgroundColor: '#FF4C4C',
  color: 'white',
  border: 'none',
  borderRadius: '6px',
  cursor: 'pointer'
};
