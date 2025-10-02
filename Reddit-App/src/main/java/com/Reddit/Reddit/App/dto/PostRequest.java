package com.Reddit.Reddit.App.dto;

public class PostRequest {
    private String title;
    private String content;
    private String category;
    private String media;
    private String mediaType;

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
}
