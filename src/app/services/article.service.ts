import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class ArticleService {
  private url = '/assets/sample-articles.json';
  constructor(private http: HttpClient) {}

  async getAll(): Promise<any[]> {
    try {
      const res = await firstValueFrom(this.http.get<any[]>(this.url));
      console.debug('ArticleService.getAll ->', res);
      return Array.isArray(res) ? res : [];
    } catch (err) {
      console.error('ArticleService.getAll error', err);
      return [];
    }
  }

  async getById(id: string) {
    const arr = await this.getAll();
    return arr.find((a: any) => a.id === id);
  }
}
