package pl.biuroszyfrow.account;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import pl.biuroszyfrow.account.AccountDtos.UserResponse;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final AppUserRepository users;

    public AdminController(AppUserRepository users) {
        this.users = users;
    }

    @GetMapping("/users")
    public List<UserResponse> users() {
        return users.findAllByOrderByCreatedAtAsc().stream().map(UserResponse::from).toList();
    }
}
