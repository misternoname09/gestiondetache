package com.unchk.gestiondetache.dto;

import lombok.Data;
import com.unchk.gestiondetache.model.TaskStatus;

@Data
public class TaskResponseDTO {
    private Long id;
    private String title;
    private String description;
    private TaskStatus status;
}