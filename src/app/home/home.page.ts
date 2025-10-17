import { Component, OnInit, OnDestroy, ElementRef, ViewChild, Renderer2, ChangeDetectorRef } from '@angular/core';
import { trigger, style, animate, transition, query, stagger, animateChild, group } from '@angular/animations';
import { ArticleService } from '../services/article.service';

interface Article { id: string; title: string; excerpt: string; image?: string; category?: string; author?: string; readTime?: number; publishedAgo?: string }

@Component({
  selector: 'app-home',
  template: `
  <div class="container" [class.animations-ready]="animationsReady">

      <!-- stocks bar (moved to top) -->
      <div class="stocks-bar">
        <div class="stocks-inner">
          <div class="tick-wrapper">
            <span class="tick-chip">S&amp;P 500 <strong>6,629.07</strong> <span class="neg">▼0.63%</span></span>
            <span class="tick-chip">Nasdaq <strong>22,562.54</strong> <span class="neg">▼0.47%</span></span>
            <span class="tick-chip">Crude Oil <strong>56.86</strong> <span class="neg">▼1.04%</span></span>
            <span class="tick-chip">US 10 Yr <strong>3.96</strong> <span class="muted">▲0.00%</span></span>
            <span class="tick-chip">FTSE 100 <strong>7,456.32</strong> <span class="neg">▼0.28%</span></span>
            <span class="tick-chip">DAX <strong>15,234.11</strong> <span class="muted">▲0.12%</span></span>
            <span class="tick-chip">Nikkei <strong>27,890.22</strong> <span class="neg">▼0.10%</span></span>
            <span class="tick-chip">Gold <strong>1,942.10</strong> <span class="muted">▲0.30%</span></span>
            <span class="tick-chip">Oil WTI <strong>71.22</strong> <span class="neg">▼0.88%</span></span>
            <span class="tick-chip">Copper <strong>4.22</strong> <span class="muted">▲0.05%</span></span>
            <span class="tick-chip">Bitcoin <strong>68,321</strong> <span class="neg">▼1.14%</span></span>
            <span class="tick-chip">Ethereum <strong>3,540</strong> <span class="neg">▼0.72%</span></span>
            <span class="tick-chip">VIX <strong>18.2</strong> <span class="muted">▲0.40%</span></span>
            <span class="tick-chip">Hang Seng <strong>18,234</strong> <span class="neg">▼0.21%</span></span>
            <span class="tick-chip">MSCI World <strong>2,345</strong> <span class="muted">▲0.08%</span></span>
          </div>
        </div>
          </div>
      <!-- weather bar placed under stocks bar -->
      <div class="weather-bar">
        <div class="weather-inner">
          <span class="city">New York 72°F • Sunny</span>
          <span class="city">London 55°F • Cloudy</span>
          <span class="city">Hong Kong 83°F • Humid</span>
          <span class="city">Tokyo 67°F • Partly Cloudy</span>
          <span class="city">Sydney 61°F • Showers</span>
          <span class="city">Frankfurt 58°F • Rain</span>
          <span class="city">Singapore 88°F • Hot</span>
          <span class="city">Toronto 60°F • Windy</span>
          <span class="city">Los Angeles 75°F • Sunny</span>
          <span class="city">Mumbai 90°F • Humid</span>
          <span class="city">Seoul 63°F • Clear</span>
          <span class="city">Mexico City 68°F • Cloudy</span>
          <span class="city">São Paulo 65°F • Showers</span>
          <span class="city">Cairo 85°F • Hot</span>
          <span class="city">Moscow 49°F • Cold</span>
          <span class="city">Dubai 98°F • Hot</span>
        </div>
      </div>

      <!-- main masthead area (dark) -->
      <header class="site-header masthead dark">
        <div class="mast-left">
          <div class="logo">XKLSV.news</div>
        </div>

        <div class="mast-center auth-center">
          
          <button class="subscribe">Subscribe</button>
        </div>

        <div class="mast-right">
          <div class="utility">
            <input class="search" placeholder="Search" aria-label="Search site" />
            <button id="hamb-toggle" class="hamb" (click)="toggleMobile()" aria-label="Toggle menu" [attr.aria-expanded]="mobileOpen" aria-controls="main-nav">☰</button>
          </div>
        </div>

        <div *ngIf="mobileOpen" class="overlay" (click)="toggleMobile()" tabindex="-1" aria-hidden="true"></div>
      </header>

      <!-- thin navigation layer with weather scroller (below masthead) -->
  <nav #mainNav class="nav-thin" role="navigation" aria-label="Primary navigation" [class.open]="mobileOpen">
        <!-- mobile auth at top of menu -->
        <div class="mobile-auth" style="margin-bottom:24px" *ngIf="mobileOpen">
          <button class="subscribe">Subscribe</button>
          
          
        </div>
        <ul class="nav-items">
          <li *ngFor="let cat of categories" (click)="onCategorySelect(cat); closeMobile()" [class.selected]="selectedCategory===cat" tabindex="0"> 
            <span *ngIf="cat==='All News'" class="dot" aria-hidden="true"></span>
            {{cat}}
          </li>
        </ul>
        <!-- removed duplicate weather scroller here; primary weather bar is under stocks -->
      </nav>

      <!-- (stocks/ticker moved to top as stocks-bar) -->

      <div id="page-content" [attr.aria-hidden]="mobileOpen ? 'true' : null">

      <!-- three column main area: lead / side list / latest rail -->
      <main class="main-area three-col">
        <section class="lead">
          <div *ngIf="loading" class="lead-skeleton">
            <div class="s-img"></div>
            <div class="s-lines">
              <div class="s-line s-line-1"></div>
              <div class="s-line s-line-2"></div>
            </div>
          </div>

          <div class="lead-article" *ngIf="!loading && displayedArticles.length" (mouseenter)="stopLeadRotation()" (mouseleave)="startLeadRotation()">
            <div class="lead-feature">
              <!-- layered images for cross-fade -->
              <img class="lead-img prev" *ngIf="previousLeadIndex >= 0" [src]="displayedArticles[previousLeadIndex]?.image" alt="" loading="lazy" [style.opacity]="leadFadeIn ? 0 : 1" />
              <img class="lead-img curr" [src]="displayedArticles[currentLead]?.image" alt="" loading="lazy" [style.opacity]="leadFadeIn ? 1 : 0" [@leadSwap]="currentLead" />
              <div class="lead-overlay" [@leadSwap]="currentLead">
                <span class="featured-label">Watch</span>
                <div class="meta">
                  <span class="badge light">{{displayedArticles[currentLead]?.category}}</span>
                  <span class="by">By {{displayedArticles[currentLead]?.author}} • {{displayedArticles[currentLead]?.readTime}} min</span>
                </div>
                <h1 class="lead-title"><a [routerLink]="['/article', displayedArticles[currentLead]?.id]">{{displayedArticles[currentLead]?.title}}</a></h1>
                <p class="lead-excerpt">{{displayedArticles[currentLead]?.excerpt}}</p>
              </div>

              <!-- lead deck controls -->
              <button class="lead-ctrl prev" (click)="prevLead()" aria-label="Previous lead">◂</button>
              <button class="lead-ctrl next" (click)="nextLead()" aria-label="Next lead">▸</button>
            </div>
          </div>
          <div *ngIf="!loading && error" class="err">{{error}}</div>
        </section>

          <aside class="side-list">
          <h4>Top Stories</h4>
          <ul>
            <li *ngFor="let a of displayedArticles.slice(1,8)" class="topstory" tabindex="0">
              <img *ngIf="a.image" [src]="a.image" alt="" loading="lazy" class="thumb" />
              <div class="ts-body">
                <a [routerLink]="['/article', a.id]" class="ts-title">{{a.title}}</a>
                <div class="ts-meta"><span class="time">{{a.publishedAgo || '35 min'}}</span> • <span class="muted">By {{a.author}}</span></div>
              </div>
              <div class="ts-preview" aria-hidden="true">{{a.excerpt}}</div>
            </li>
          </ul>
        </aside>

        <aside class="latest-rail">
          <div class="latest-box">
            <div class="latest-head">Latest</div>
            <div class="latest-controls">
              <label class="cat-select">
                <select [(ngModel)]="selectedCategory" (change)="onCategorySelect(selectedCategory)">
                  <option *ngFor="let c of categories" [value]="c">{{c}}</option>
                </select>
              </label>
            </div>
            <ul class="latest-list" [@categorySwap]="selectedCategory">
              <li *ngFor="let a of latestList" [@categorySwap]="selectedCategory">
                <span class="time">{{a.publishedAgo || '35 min'}}</span>
                <a [routerLink]="['/article', a.id]">{{a.title}}</a>
              </li>
            </ul>
            <div class="see-all">See all latest ▸</div>
          </div>
        </aside>

      </main>

      <section class="grid" [@categorySwap]="selectedCategory">
        <article *ngFor="let a of displayedArticles.slice(1); let i = index" class="card" [attr.data-index]="i" [@cardAnim]>
          <img *ngIf="a.image" [src]="a.image" alt="" loading="lazy" />
          <div class="card-body">
            <div class="meta-row">
              <span class="badge small">{{a.category}}</span>
              <span class="muted">By {{a.author}} • {{a.readTime}} min</span>
            </div>
            <h4><a [routerLink]="['/article', a.id]">{{a.title}}</a></h4>
            <p class="muted">{{a.excerpt}}</p>
          </div>
        </article>
      </section>

      <footer>
        <p>©2025 XKLSV.news Demo — All rights reserved</p>
      </footer>
      </div>
  `,
  styles: [``],
  animations: [
    trigger('heroAnim', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(12px)' }),
        animate('480ms cubic-bezier(.2,.9,.2,1)', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ]),
    trigger('leadSwap', [
      transition('* <=> *', [
        style({ opacity: 0, transform: 'translateX(24px)' }),
        animate('520ms cubic-bezier(.2,.9,.2,1)', style({ opacity: 1, transform: 'translateX(0)' }))
      ])
    ]),
    trigger('cardAnim', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(10px)' }),
        animate('360ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ])
    ,
    // small animation for category switching (used on latest list and grid)
    trigger('categorySwap', [
      transition('* <=> *', [
        style({ opacity: 0, transform: 'translateY(6px)' }),
        animate('260ms cubic-bezier(.2,.9,.2,1)', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ])
  ]
})
export class HomePage implements OnInit, OnDestroy {
  articles: Article[] = [];
  displayedArticles: Article[] = [];
  categories: string[] = [];
  selectedCategory: string = 'All News';
  latestList: Article[] = [];
  @ViewChild('mainNav', { read: ElementRef }) mainNav!: ElementRef;
  @ViewChild('tickerInner', { read: ElementRef }) tickerInner!: ElementRef;
  private _unbindKey: (()=>void)|null = null;
  constructor(private svc: ArticleService, private renderer: Renderer2, private host: ElementRef, private cd: ChangeDetectorRef) {}
  loading = true;
  error = '';
  // lead deck state
  currentLead = 0;
  private _leadInterval: any = null;
  previousLeadIndex: number = -1;
  swapDuration = 520; // ms, keep in sync with CSS
  leadFadeIn = false;
  // prevent rapidly repeated ticker clicks
  private _tickerCooldown = false;
  async ngOnInit(){
    try{
      this.articles = await this.svc.getAll();
      // build categories from loaded articles
      const set = new Set<string>();
      this.articles.forEach(a=>{ if(a.category) set.add(a.category); });
      this.categories = ['All News', ...Array.from(set)];
      this.applyCategoryFilter();
    }catch(e:any){
      console.error(e);
      this.error = 'Failed to load articles.';
    }finally{
      this.loading = false;
      console.debug('HomePage: articles loaded', this.articles);
      // ensure bindings update
      try{ this.cd.detectChanges(); }catch(e){/* ignore in dev */}
    }
    // start demo ticker rotation for aria-live updates
    this.startTickerRotation();
    // start lead deck rotation and enable entrance animations after initial load
  this.currentLead = 0;
  this.startLeadRotation();
    setTimeout(()=> this.animationsReady = true, 80);
    // ensure the initial lead image fades in on first paint
    setTimeout(()=>{ this.leadFadeIn = true; try{ this.cd.detectChanges(); }catch(e){} }, 120);
  }
  mobileOpen = false;
  openDrop = '';
  liveTicker = '';
  private _tickerInterval: any = null;
  animationsReady = false;

  ngOnDestroy(): void {
    if(this._tickerInterval) clearInterval(this._tickerInterval);
    if(this._leadInterval) clearInterval(this._leadInterval);
  }

  // demo rotation for the aria-live region — replace with live feed later
  private startTickerRotation(){
    const items = [
      'S&P 500 6,629.07 -0.63% ',
      'Nasdaq 22,562.54 -0.47% ',
      'Crude Oil 57.49 +0.05% '
    ];
    let idx = 0;
    this.liveTicker = items[0];
    this._tickerInterval = setInterval(()=>{
      idx = (idx+1) % items.length;
      this.liveTicker = items[idx];
    }, 5000);
  }

  // lead deck rotation
  private startLeadRotation(){
    if(this._leadInterval) return;
    // only start rotation when there are multiple leads
    const count = this.displayedArticles?.length || 0;
    if(count <= 1) return;
    console.debug('startLeadRotation: starting with', count, 'items');
    this._leadInterval = setInterval(()=> this.swapTo((this.currentLead + 1) % count), 6000);
  }

  private stopLeadRotation(){
    if(this._leadInterval){ clearInterval(this._leadInterval); this._leadInterval = null; }
  }

  prevLead(){
    if(!this.displayedArticles || this.displayedArticles.length===0) return;
    const idx = (this.currentLead - 1 + this.displayedArticles.length) % this.displayedArticles.length;
    this.swapTo(idx);
  }

  nextLead(){
    if(!this.displayedArticles || this.displayedArticles.length===0) return;
    const idx = (this.currentLead + 1) % this.displayedArticles.length;
    this.swapTo(idx);
  }

  swapTo(index:number){
    if(!this.displayedArticles || this.displayedArticles.length===0) return;
    if(index === this.currentLead) return;
    // prepare layered swap: mark previous index and reset fade flag
    console.debug('swapTo: from', this.currentLead, 'to', index);
  this.previousLeadIndex = this.currentLead;
    this.leadFadeIn = false;
    // set new current
    this.currentLead = index;
    // ensure Angular updates DOM for layered imgs
    try{ this.cd.detectChanges(); }catch(e){/* ignore */}
    // let change detection render, then trigger fade-in on new image
    setTimeout(()=>{ this.leadFadeIn = true; }, 60);
  // clear previous layer after animation completes
  setTimeout(()=>{ this.previousLeadIndex = -1; try{ this.cd.detectChanges(); }catch(e){} }, this.swapDuration + 80);
  }

  applyCategoryFilter(){
    if(this.selectedCategory === 'All News'){
      this.displayedArticles = this.articles.slice();
    }else{
      this.displayedArticles = this.articles.filter(a=> a.category === this.selectedCategory);
    }
    // update latest list for sidebar
    if(this.selectedCategory === 'All News'){
      this.latestList = this.articles.slice(1,9);
    }else{
      this.latestList = this.articles.filter(a=> a.category === this.selectedCategory).slice(0,8);
    }
    // reset lead indices and restart rotation
    this.currentLead = 0;
    this.previousLeadIndex = -1;
    if(this._leadInterval){ clearInterval(this._leadInterval); this._leadInterval = null; }
    setTimeout(()=> this.startLeadRotation(), 120);
    try{ this.cd.detectChanges(); }catch(e){}
  }

  onCategorySelect(cat:string){
    if(this.selectedCategory === cat) return;
    this.selectedCategory = cat;
    this.applyCategoryFilter();
  }

  // ticker scroll controls — simple scroll by clientWidth
  scrollTicker(dir:number){
    if(this._tickerCooldown) return;
    this._tickerCooldown = true;
    setTimeout(()=> this._tickerCooldown = false, 800);
    try{
      const el = this.tickerInner?.nativeElement as HTMLElement;
      if(!el) return;
      const step = el.clientWidth * 0.6;
      el.scrollBy({ left: dir * step, behavior: 'smooth' });
    }catch(e){/* ignore */}
  }
  
  onNavKey(event: KeyboardEvent){
    const key = event.key;
    const el = event.target as HTMLElement;
    if(!el) return;
    // find the li parent (menuitem)
    const li = el.closest('li') as HTMLElement | null;
    if(!li) return;

    const menubar = li.parentElement as HTMLElement | null;
    const items = menubar ? Array.from(menubar.querySelectorAll(':scope > li')) as HTMLElement[] : [];
    const idx = items.indexOf(li);

    if(key === 'ArrowRight'){
      const next = items[(idx + 1) % items.length];
      (next as HTMLElement).focus();
      event.preventDefault();
      return;
    }
    if(key === 'ArrowLeft'){
      const prev = items[(idx - 1 + items.length) % items.length];
      (prev as HTMLElement).focus();
      event.preventDefault();
      return;
    }

    if(key === 'ArrowDown'){
      // if has submenu, open it and focus first item
      const submenu = li.querySelector('.dropdown') as HTMLElement | null;
      if(submenu){
        this.openDrop = 'markets';
        const first = submenu.querySelector('[role="menuitem"]') as HTMLElement | null;
        first?.focus();
        event.preventDefault();
      }
      return;
    }

    if(key === 'Enter' || key === ' '){
      // toggle dropdown if present
      const submenu = li.querySelector('.dropdown') as HTMLElement | null;
      if(submenu){
        this.openDrop = this.openDrop === 'markets' ? '' : 'markets';
        const first = submenu.querySelector('[role="menuitem"]') as HTMLElement | null;
        first?.focus();
        event.preventDefault();
      }
      return;
    }

    if(key === 'Escape'){
      this.openDrop = '';
      li.focus();
      event.preventDefault();
      return;
    }
  }

  onSubmenuKey(event: KeyboardEvent){
    const key = event.key;
    const el = event.target as HTMLElement;
    if(!el) return;
    const li = el.closest('li') as HTMLElement | null;
    if(!li) return;
    const menu = li.parentElement as HTMLElement | null;
    const items = menu ? Array.from(menu.querySelectorAll(':scope > li')) as HTMLElement[] : [];
    const idx = items.indexOf(li);

    if(key === 'ArrowDown'){
      const next = items[(idx + 1) % items.length];
      next.focus();
      event.preventDefault();
      return;
    }
    if(key === 'ArrowUp'){
      const prev = items[(idx - 1 + items.length) % items.length];
      prev.focus();
      event.preventDefault();
      return;
    }
    if(key === 'Escape'){
      this.openDrop = '';
      const parent = menu?.parentElement as HTMLElement | null;
      parent?.focus();
      event.preventDefault();
      return;
    }
  }

  // focus-trap helpers
  toggleMobile(){
    this.mobileOpen = !this.mobileOpen;
    if(this.mobileOpen){
      document.body.classList.add('menu-open');
      this.bindTrap();
    }else{
      document.body.classList.remove('menu-open');
      this.unbindTrap();
    }
  }

  closeMobile(){
    this.mobileOpen = false;
    document.body.classList.remove('menu-open');
    this.unbindTrap();
  }

  private bindTrap(){
    // set focus to first menu item
    setTimeout(()=>{
      const navEl = this.mainNav?.nativeElement as HTMLElement | null;
      if(!navEl) return;
      const first = navEl.querySelector('[role="menuitem"]') as HTMLElement | null;
      first?.focus();
    },50);

    // trap tab on document for simplicity
    this._unbindKey = this.renderer.listen('document','keydown',(e:KeyboardEvent)=>{
      if(e.key === 'Escape'){
        this.closeMobile();
      }
      if(e.key === 'Tab'){
        this.handleTab(e);
      }
    });
  }

  private unbindTrap(){
    if(this._unbindKey){ this._unbindKey(); this._unbindKey = null; }
    // return focus to hamburger
    const btn = this.host.nativeElement.querySelector('#hamb-toggle') as HTMLElement | null;
    btn?.focus();
  }

  private handleTab(e: KeyboardEvent){
    const navEl = this.mainNav?.nativeElement as HTMLElement | null;
    if(!navEl) return;
    const focusable = navEl.querySelectorAll('[role="menuitem"], [role="menuitem"] *');
    const nodes = Array.from(focusable).filter(n=> (n as HTMLElement).tabIndex !== -1) as HTMLElement[];
    if(nodes.length === 0) return;
    const first = nodes[0];
    const last = nodes[nodes.length-1];
    const active = document.activeElement as HTMLElement;
    if(!e.shiftKey && active === last){
      first.focus();
      e.preventDefault();
    }else if(e.shiftKey && active === first){
      last.focus();
      e.preventDefault();
    }
  }
}
