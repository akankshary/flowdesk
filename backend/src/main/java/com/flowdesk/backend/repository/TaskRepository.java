package com.flowdesk.backend.repository;

import com.flowdesk.backend.model.Task;
import com.flowdesk.backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TaskRepository extends JpaRepository<Task, Long> {
    List<Task> findByAssignedTo(User user);
    List<Task> findByCreatedBy(User user);
}
