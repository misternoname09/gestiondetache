package com.unchk.gestiondetache.service;

import com.unchk.gestiondetache.dto.TaskRequestDTO;
import com.unchk.gestiondetache.dto.TaskResponseDTO;
import java.util.List;

public interface TaskService {
    TaskResponseDTO createTask(TaskRequestDTO taskRequest);
    TaskResponseDTO updateTask(Long id, TaskRequestDTO taskRequest);
    void deleteTask(Long id);
    TaskResponseDTO getTaskById(Long id);
    List<TaskResponseDTO> getAllTasks();
    TaskResponseDTO markTaskAsCompleted(Long id);
}