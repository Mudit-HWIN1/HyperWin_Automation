import { expect, type Locator, type Page } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly loginButton: Locator;
  readonly registrationButton: Locator;
  readonly searchButton: Locator;
  readonly hotMatchesButton: Locator;
  readonly liveMatchesButton: Locator;
  readonly upcomingMatchesButton: Locator;
  readonly casinoButton: Locator;
  readonly sportsButton: Locator;
  readonly esportsButton: Locator;   
  readonly outrightsButton: Locator;


  constructor(page: Page) {
    this.page = page;
    this.loginButton = page.getByRole('button',{ name: 'Login', exact: true });
    this.registrationButton = page.getByRole('button',{ name: 'Registration', exact: true });
    this.searchButton = page.getByRole('button',{ name: 'Search', exact: true });
    this.hotMatchesButton = page.getByRole('button',{ name: 'Hot Matches', exact: true });
    this.liveMatchesButton = page.getByRole('button',{ name: 'Live Matches', exact: true });
    this.upcomingMatchesButton = page.getByRole('button',{ name: 'Upcoming', exact: true });
    this.sportsButton = page.getByRole('button',{ name: 'Sports', exact: true });
    this.sportsButton = page.getByRole('button',{ name: 'Sports', exact: true });
    this.esportsButton = page.getByRole('button',{ name: 'Esports', exact: true });
    this.outrightsButton = page.getByRole('button',{ name: 'Outrights', exact: true });
    this.casinoButton = page.getByRole('button',{ name: 'Casino', exact: true });
  
  }

  async goto(): Promise<void> {
    await this.page.goto('/', { waitUntil: 'commit' });
  }

  async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveTitle(/Hyperwin/i);
    await expect(this.loginButton).toBeVisible();
    await expect(this.registrationButton).toBeVisible();
    
  }
  async openLogin(): Promise<void> {
    await this.loginButton.click();
  }
  sport(name: string): Locator {
    return this.page.getByRole('button', { name, exact: true });
  }
}