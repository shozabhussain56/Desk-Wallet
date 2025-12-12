package com.deskwallet.services.impls;

import com.deskwallet.services.TransactionTypeService;
import com.deskwallet.exceptions.TransactionTypeNotFoundException;
import com.deskwallet.models.TransactionType;
import com.deskwallet.repository.TransactionTypeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class TransactionTypeServiceImpl implements TransactionTypeService {
    @Autowired
    private TransactionTypeRepository transactionTypeRepository;

    @Override
    public List<TransactionType> getAllTransactions() {
        return transactionTypeRepository.findAll();
    }

    @Override
    public boolean existsByTransactionTypeId(int transactionTypeId) {
        return transactionTypeRepository.existsById(transactionTypeId);
    }

    @Override
    public TransactionType getTransactionById(int transactionTypeId) throws TransactionTypeNotFoundException {
        return transactionTypeRepository.findById(transactionTypeId).orElseThrow(
                () -> new TransactionTypeNotFoundException("Transaction type not found with id " + transactionTypeId)
        );
    }


}
