import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ThemeToggleComponent } from '@angular-dashboard/ui';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, ThemeToggleComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      .nav-link {
        font-size: 0.8125rem;
        color: #a1a1aa;
        text-decoration: none;
        transition: color 0.15s;
      }
      .nav-link:hover {
        color: #fff;
      }
      .nav-link.active-route {
        color: #e2e4ef;
        font-weight: 500;
      }
    `,
  ],
  template: `
    <nav
      style="position:fixed;top:0;left:0;right:0;z-index:40;border-bottom:1px solid rgba(255,255,255,0.06);background:rgba(15,15,19,0.9);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px)"
    >
      <div
        style="width:100%;padding:0 1.25rem;height:3.5rem;display:flex;align-items:center;position:relative"
      >
        <a
          href="https://bganguly.github.io/#angular_dashboard"
          (click)="goToPortfolio($event)"
          style="display:flex;align-items:center;gap:0.5rem;font-size:0.875rem;color:#a1a1aa;text-decoration:none;transition:color 0.15s;white-space:nowrap"
          onmouseenter="this.style.color='#fff'"
          onmouseleave="this.style.color='#a1a1aa'"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <path d="M19 12H5M5 12l7-7M5 12l7 7" />
          </svg>
          <span class="hidden sm:inline">Portfolio</span>
        </a>
        <span
          style="position:absolute;left:50%;transform:translateX(-50%);font-weight:600;font-size:0.9375rem;color:#e2e4ef;white-space:nowrap;pointer-events:none"
        >
          Angular Dashboard
        </span>
        <div style="display:flex;align-items:center;gap:0.75rem;margin-left:auto">
          <a
            routerLink="/dashboard"
            routerLinkActive="active-route"
            class="nav-link hidden sm:inline"
            [routerLinkActiveOptions]="{ exact: false }"
            >Dashboard</a
          >
          <a
            routerLink="/orders"
            routerLinkActive="active-route"
            class="nav-link hidden sm:inline"
            [routerLinkActiveOptions]="{ exact: false }"
            >Orders</a
          >
          <a
            routerLink="/customers"
            routerLinkActive="active-route"
            class="nav-link hidden sm:inline"
            [routerLinkActiveOptions]="{ exact: false }"
            >Customers</a
          >
          <button
            type="button"
            class="sm:hidden flex h-7 w-7 items-center justify-center rounded-md text-gray-400 hover:text-white"
            (click)="menuOpen.set(!menuOpen())"
            aria-label="Menu"
          >
            @if (menuOpen()) {
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            } @else {
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            }
          </button>
          <app-theme-toggle />
        </div>
      </div>
      @if (menuOpen()) {
        <div
          class="sm:hidden"
          style="border-top:1px solid rgba(255,255,255,0.06);background:rgba(15,15,19,0.97);padding:0.5rem 1.25rem 0.75rem"
          (click)="menuOpen.set(false)"
        >
          <a
            routerLink="/dashboard"
            routerLinkActive="active-route"
            class="nav-link"
            [routerLinkActiveOptions]="{ exact: false }"
            style="display:block;padding:0.5rem 0"
            >Dashboard</a
          >
          <a
            routerLink="/orders"
            routerLinkActive="active-route"
            class="nav-link"
            [routerLinkActiveOptions]="{ exact: false }"
            style="display:block;padding:0.5rem 0"
            >Orders</a
          >
          <a
            routerLink="/customers"
            routerLinkActive="active-route"
            class="nav-link"
            [routerLinkActiveOptions]="{ exact: false }"
            style="display:block;padding:0.5rem 0"
            >Customers</a
          >
        </div>
      }
    </nav>
  `,
})
export class NavComponent {
  menuOpen = signal(false);

  goToPortfolio(e: MouseEvent) {
    e.preventDefault();
    const url = 'https://bganguly.github.io/#angular_dashboard';
    try {
      if (window.opener && !window.opener.closed) {
        window.opener.location.href = url;
        window.close();
        return;
      }
    } catch (_) {}
    window.location.href = url;
  }
}
