import { Injectable } from '@angular/core';

export interface CommentItem {
  id: string;
  articleId: string;
  parentId?: string | null;
  author: string;
  text: string;
  createdAt: string;
}

@Injectable({ providedIn: 'root' })
export class CommentsService {
  private storageKey = 'news_clone_comments_v1';

  private load(): CommentItem[] {
    const raw = localStorage.getItem(this.storageKey);
    if (!raw) return [];
    try {
      return JSON.parse(raw) as CommentItem[];
    } catch {
      return [];
    }
  }

  private save(list: CommentItem[]) {
    localStorage.setItem(this.storageKey, JSON.stringify(list));
  }

  listForArticle(articleId: string): CommentItem[] {
    const all = this.load();
    // return as threaded flat list; callers can nest by parentId
    return all.filter(c => c.articleId === articleId).sort((a,b)=> new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
  }

  add(articleId: string, author: string, text: string, parentId?: string|null) {
    const all = this.load();
    const id = 'c_' + Math.random().toString(36).slice(2,9);
    const item: CommentItem = { id, articleId, parentId: parentId || null, author: author || 'Anonymous', text, createdAt: new Date().toISOString() };
    all.push(item);
    this.save(all);
    return item;
  }

  clearAll(){
    localStorage.removeItem(this.storageKey);
  }
}
