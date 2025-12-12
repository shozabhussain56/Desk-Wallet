package com.deskwallet.controllers;

import com.deskwallet.services.AuthService;
import com.deskwallet.dto.reponses.ApiResponseDto;
import com.deskwallet.dto.requests.SignUpRequestDto;
import com.deskwallet.exceptions.UserAlreadyExistsException;
import com.deskwallet.exceptions.UserNotFoundException;
import com.deskwallet.exceptions.UserServiceLogicException;
import com.deskwallet.exceptions.UserVerificationFailedException;
import jakarta.mail.MessagingException;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.repository.query.Param;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.UnsupportedEncodingException;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
@RequestMapping("/mywallet/auth")
public class SignUpController {

    @Autowired
    private AuthService authService;

    @PostMapping("/signup")
    public ResponseEntity<ApiResponseDto<?>> registerUser(@RequestBody @Valid SignUpRequestDto signUpRequestDto)
            throws MessagingException, UnsupportedEncodingException, UserAlreadyExistsException, UserServiceLogicException {
        return authService.save(signUpRequestDto);
    }

    @GetMapping("/signup/verify")
    public ResponseEntity<ApiResponseDto<?>> verifyUserRegistration(@Param("code") String code)
            throws UserVerificationFailedException {
        return authService.verifyRegistrationVerification(code);
    }

    @GetMapping("/signup/resend")
    public ResponseEntity<ApiResponseDto<?>> resendVerificationCode(@Param("email") String email)
            throws UserNotFoundException, MessagingException, UnsupportedEncodingException, UserServiceLogicException {
        return authService.resendVerificationCode(email);
    }

}
