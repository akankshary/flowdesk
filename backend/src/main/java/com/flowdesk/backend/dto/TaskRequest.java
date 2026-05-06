package com.flowdesk.backend.dto;

import com.flowdesk.backend.model.Task;
import lombok.Data;

@Data
public class TaskRequest {
    private String title;
    private String description;
    private Task.Status status;
    private Long assignedToId;
}
