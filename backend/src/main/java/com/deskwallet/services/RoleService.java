package com.deskwallet.services;

import com.deskwallet.enums.ERole;
import com.deskwallet.models.Role;
import org.springframework.stereotype.Service;

@Service
public interface RoleService {
    Role findByName(ERole eRole);
}