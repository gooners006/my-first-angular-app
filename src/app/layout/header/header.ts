import { ChangeDetectionStrategy, Component, output } from '@angular/core';

@Component({
  selector: 'app-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './header.scss',
  template: `
    <header class="header">
      <div class="header__left">
        <button
          class="header__menu-btn"
          aria-label="Toggle navigation menu"
          (click)="menuToggle.emit()"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M3 12h18M3 6h18M3 18h18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </button>
        <span class="header__logo" aria-label="RightShip home">RIGHTSHIP</span>
      </div>

      <div class="header__center">
        <div class="header__search">
          <svg class="header__search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="11" cy="11" r="8" stroke="currentColor" stroke-width="2"/>
            <path d="M21 21l-4.35-4.35" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
          <input
            type="search"
            class="header__search-input"
            placeholder="Search..."
            aria-label="Search"
          />
        </div>
      </div>

      <div class="header__right">
        <button class="header__avatar" aria-label="User menu">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="12" cy="8" r="4" stroke="currentColor" stroke-width="2"/>
            <path d="M4 21c0-4.418 3.582-7 8-7s8 2.582 8 7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </button>
      </div>
    </header>
  `,
})
export class HeaderComponent {
  menuToggle = output();
}
