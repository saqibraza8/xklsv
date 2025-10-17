import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ArticleService } from '../services/article.service';
import { CommentsService, CommentItem } from '../services/comments.service';

@Component({
  selector: 'app-article',
  templateUrl: './article.page.html',
  styleUrls: ['./article.page.css']
})
export class ArticlePage implements OnInit {
  mobileOpen = false;
  article: any = null;
  comments: CommentItem[] = [];
  rootComments: CommentItem[] = [];
  childComments: { [k:string]: CommentItem[] } = {};
  replyOpen: { [k:string]: boolean } = {};
  showReplies: { [k:string]: boolean } = {};
  liked: { [k:string]: boolean } = {};
  likes: { [k:string]: number } = {};
  newCommentAuthor = '';
  newCommentText = '';
  replyText: { [k:string]: string } = {};

  constructor(private route: ActivatedRoute, private router: Router, private svc: ArticleService, private commentsSvc: CommentsService) {}

  toggleMobile(){ this.mobileOpen = !this.mobileOpen; }

  async ngOnInit(){
    const id = this.route.snapshot.paramMap.get('id') || '1';
    this.article = await this.svc.getById(id);
    this.loadComments(id);
  }

  loadComments(articleId: string){
    this.comments = this.commentsSvc.listForArticle(articleId) || [];
    // CommentsService stores createdAt (ISO string). sort newest first for root comments
    this.rootComments = this.comments.filter(c=>!c.parentId).sort((a,b)=> new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    this.childComments = {};
    for(const c of this.comments){
      if(c.parentId){
        this.childComments[c.parentId] = this.childComments[c.parentId] || [];
        this.childComments[c.parentId].push(c);
      }
    }
    // sort child threads oldest-first
    for(const k of Object.keys(this.childComments)){
      this.childComments[k].sort((a,b)=> new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
    }
  }

  postComment(){
    if(!this.newCommentText || !this.newCommentText.trim()) return;
    const id = this.article?.id || '1';
    if (this.commentsSvc && this.commentsSvc.add) {
      this.commentsSvc.add(id, this.newCommentAuthor || 'Guest', this.newCommentText.trim(), null);
    }
    this.newCommentAuthor=''; this.newCommentText=''; this.loadComments(id);
  }

  postReply(parentId: string){
    const text = (this.replyText[parentId] || '').trim(); if(!text) return;
    const id = this.article?.id || '1';
    if (this.commentsSvc && this.commentsSvc.add) {
      this.commentsSvc.add(id, this.newCommentAuthor || 'Guest', text, parentId);
    }
    this.replyText[parentId] = ''; this.replyOpen[parentId] = false; this.loadComments(id); this.showReplies[parentId]=true;
  }

  toggleReply(id: string){ this.replyOpen[id] = !this.replyOpen[id]; }
  toggleReplies(id: string){ this.showReplies[id] = !this.showReplies[id]; }

  toggleLike(id: string){
    const liked = this.liked[id];
    if(liked){ this.likes[id] = Math.max(0,(this.likes[id]||0)-1); this.liked[id]=false; }
    else { this.likes[id] = (this.likes[id]||0)+1; this.liked[id]=true; }
    // CommentsService doesn't track likes, keep likes in-memory only
    // (we still reload lists so UI shows updated counts)
    this.loadComments(this.article?.id || '1');
  }

  getInitials(name?: string){ if(!name) return 'G'; return (name||'').split(' ').map(s=>s[0]).join('').slice(0,2).toUpperCase(); }

  goBack(){
    try{ window.history.back(); }catch(e){ this.router.navigate(['/']); }
  }
}
