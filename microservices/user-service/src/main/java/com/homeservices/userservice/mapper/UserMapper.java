package com.homeservices.userservice.mapper;

import com.homeservices.userservice.dto.UserDTO;
import com.homeservices.userservice.entity.User;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface UserMapper {
    UserDTO toDTO(User user);

    User toEntity(UserDTO userDTO);
}
