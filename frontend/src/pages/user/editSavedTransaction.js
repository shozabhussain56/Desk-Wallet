import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import UserService from '../../services/userService';
import TransactionTypeSelectWrapper from '../../components/userTransactions/transactionTypeSelectWrapper';
import useCategories from '../../hooks/useCategories';
import Info from '../../components/utils/Info';
import Container from '../../components/utils/Container';
import toast from 'react-hot-toast';
import SavedTransactionForm from '../../components/userTransactions/SavedTransactionForm';

const transactionTypes = [{ id: 1, name: 'Expense' }, { id: 2, name: 'Income' }];

function EditSavedTransaction() {
    const { transactionId } = useParams();
    const [transaction, setTransaction] = useState({});
    const [categories, isFetching] = useCategories();
    const [filteredCategories, setFilteredCategories] = useState([]);
    const [activeTransactionType, setTransactionType] = useState(2);
    const [isSaving, setIsSaving] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        setFilteredCategories(categories.filter(cat => cat.transactionType.transactionTypeId === activeTransactionType));
    }, [categories, activeTransactionType]);

    useEffect(() => {
        const fetchTransaction = async () => {
            try {
                const response = await UserService.getSavedTransactionById(transactionId);
                if (response.data.status === 'SUCCESS') {
                    setTransaction(response.data.response);
                } else {
                    toast.error(response.data.response || "Failed to fetch transaction.");
                }
            } catch {
                toast.error("Failed to fetch transaction information: Try again later!");
            }
        };
        fetchTransaction();
    }, [transactionId]);

    useEffect(() => {
        if (transaction.transactionTypeId) setTransactionType(transaction.transactionTypeId);
    }, [transaction]);

    const onSubmit = async (data) => {
        setIsSaving(true);
        try {
            const response = await UserService.updateSavedTransaction(
                transaction.planId, data.category, data.amount, data.description, data.frequency, data.date
            );
            if (response.data.status === "SUCCESS") {
                navigate("/user/savedTransactions", { state: { text: response.data.response } });
            } else {
                toast.error(response.data.response || "Failed to edit transaction.");
            }
        } catch {
            toast.error("Failed to edit transaction information: Try again later!");
        }
        setIsSaving(false);
    };

    const onDelete = async (id) => {
        setIsDeleting(true);
        try {
            const response = await UserService.deleteSavedTransaction(id);
            if (response.data.status === "SUCCESS") {
                navigate("/user/savedTransactions", { state: { text: response.data.response } });
            } else {
                toast.error(response.data.response || "Failed to delete transaction.");
            }
        } catch {
            toast.error("Failed to delete transaction: Try again later!");
        }
        setIsDeleting(false);
    };

    return (
        <Container activeNavId={11}>
            {(!isFetching && categories.length === 0) && <Info text="No data found!" />}
            {(!isFetching && categories.length !== 0) && (
                <div style={pageWrapper}>
                    <div style={cardStyle}>
                        <h2 style={cardHeader}>Edit Saved Transaction</h2>
                        <TransactionTypeSelectWrapper
                            transactionTypes={transactionTypes}
                            setTransactionType={setTransactionType}
                            activeTransactionType={activeTransactionType}
                        />
                        <SavedTransactionForm
                            categories={filteredCategories}
                            onSubmit={onSubmit}
                            isDeleting={isDeleting}
                            isSaving={isSaving}
                            transaction={transaction}
                            onDelete={onDelete}
                        />
                    </div>
                </div>
            )}
        </Container>
    );
}

export default EditSavedTransaction;

// --- Styles ---
const pageWrapper = {
    display: 'flex',
    justifyContent: 'center',
    padding: '30px 15px'
};

const cardStyle = {
    backgroundColor: '#fff',
    padding: '30px',
    borderRadius: '16px',
    boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
    width: '100%',
    maxWidth: '700px',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
};

const cardHeader = {
    fontSize: '24px',
    fontWeight: '700',
    color: '#333',
    textAlign: 'center'
};
