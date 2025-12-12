package com.deskwallet.dto.reponses;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class PageResponseDto<T> {
    private T data;
    private int totalNoOfPages;
    private Long totalNoOfRecords;
}
