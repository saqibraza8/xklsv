import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HomePage } from './home/home.page';
import { ArticlePage } from './article/article.page';
import { HttpClientModule } from '@angular/common/http';
import { ArticleService } from './services/article.service';
import { CommentsService } from './services/comments.service';
import { AppComponent } from './app.component';

@NgModule({
  declarations: [AppComponent, HomePage, ArticlePage],
  imports: [BrowserModule, BrowserAnimationsModule, HttpClientModule, FormsModule, IonicModule.forRoot(), RouterModule.forRoot([
    { path: '', component: HomePage },
    { path: 'article/:id', component: ArticlePage }
  ])],
  providers: [ArticleService, CommentsService],
  bootstrap: [AppComponent]
})
export class AppModule {}
