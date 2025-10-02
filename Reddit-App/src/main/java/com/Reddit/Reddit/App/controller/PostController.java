package com.Reddit.Reddit.App.controller;

import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.ResponseBody;

import com.Reddit.Reddit.App.dto.PostRequest;
import com.Reddit.Reddit.App.model.Post;

@Controller
public class PostController {

    private List<Post> posts = new ArrayList<>();

    @GetMapping("/")
    public String home(Model model) {
        model.addAttribute("posts", posts);
        return "index";
    }

    @PostMapping("/posts")
    @ResponseBody
    public ResponseEntity<Post> createPost(@RequestBody PostRequest request) {
        String id = UUID.randomUUID().toString();
        Post newPost = new Post(
            id,
            request.getTitle(),
            request.getContent(),
            request.getCategory(),
            request.getMedia(),
            request.getMediaType()
        );
        posts.add(newPost);
        return ResponseEntity.ok(newPost);
    }

    @GetMapping("/posts")
    @ResponseBody
    public ResponseEntity<List<Post>> getPosts() {
        return ResponseEntity.ok(posts);
    }
}
