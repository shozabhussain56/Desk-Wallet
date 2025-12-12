package com.deskwallet.services;

import com.deskwallet.exceptions.TransactionTypeNotFoundException;
import com.deskwallet.models.TransactionType;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public interface TransactionTypeService {
    List<TransactionType> getAllTransactions();

    boolean existsByTransactionTypeId(int transactionTypeId);

    TransactionType getTransactionById(int transactionTypeId) throws TransactionTypeNotFoundException;

}
