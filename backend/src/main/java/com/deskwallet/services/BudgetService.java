package com.deskwallet.services;

import com.deskwallet.dto.reponses.ApiResponseDto;
import com.deskwallet.dto.requests.BudgetRequest;
import com.deskwallet.exceptions.UserNotFoundException;
import com.deskwallet.exceptions.UserServiceLogicException;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

@Service
public interface BudgetService {
    ResponseEntity<ApiResponseDto<?>> createBudget(BudgetRequest budgetRequest) throws UserNotFoundException, UserServiceLogicException;
    ResponseEntity<ApiResponseDto<?>> getBudgetByMonth(long userId, int month, long year) throws UserServiceLogicException;

}
