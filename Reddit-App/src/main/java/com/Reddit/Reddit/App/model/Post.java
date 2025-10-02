package com.Reddit.Reddit.App.model;

public class Post {
    private String id;
    private String title;
    private String content;
    private String category;
    private String media;
    private String mediaType;
    private int votes;

    public Post() {}

    public Post(String id, String title, String content, String category, String media, String mediaType) {
        this.id = id;
        this.title = title;
        this.content = content;
        this.category = category;
        this.media = media;
        this.mediaType = mediaType;
        this.votes = 0;
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getMedia() { return media; }
    public void setMedia(String media) { this.media = media; }

    public String getMediaType() { return mediaType; }
    public void setMediaType(String mediaType) { this.mediaType = mediaType; }

    public int getVotes() { return votes; }
    public void setVotes(int votes) { this.votes = votes; }
}
