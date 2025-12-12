package com.deskwallet.services;

import com.deskwallet.dto.requests.CategoryRequestDto;
import com.deskwallet.dto.reponses.ApiResponseDto;
import com.deskwallet.exceptions.CategoryAlreadyExistsException;
import com.deskwallet.exceptions.CategoryNotFoundException;
import com.deskwallet.exceptions.CategoryServiceLogicException;
import com.deskwallet.exceptions.TransactionTypeNotFoundException;
import com.deskwallet.models.Category;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

@Service
public interface CategoryService {

    ResponseEntity<ApiResponseDto<?>> getCategories();

    boolean existsCategory(int id);

    Category getCategoryById(int id) throws CategoryNotFoundException;

    ResponseEntity<ApiResponseDto<?>> addNewCategory(CategoryRequestDto categoryRequestDto)
            throws TransactionTypeNotFoundException, CategoryServiceLogicException, CategoryAlreadyExistsException;

    ResponseEntity<ApiResponseDto<?>> updateCategory(int categoryId, CategoryRequestDto categoryRequestDto)
            throws CategoryNotFoundException, TransactionTypeNotFoundException, CategoryServiceLogicException;

    ResponseEntity<ApiResponseDto<?>> enableOrDisableCategory(int categoryId) throws CategoryServiceLogicException, CategoryNotFoundException;
}
