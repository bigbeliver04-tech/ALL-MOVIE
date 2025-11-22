import { html, css, LitElement, unsafeCSS } from 'lit';
import { customElement, state, query } from 'lit/decorators.js';
import { Router } from '@vaadin/router';
import { routes } from './app-routing.js';
import { defineComponents, IgcAvatarComponent, IgcBadgeComponent, IgcDropdownComponent, IgcDropdownItemComponent, IgcIconButtonComponent, IgcIconComponent, IgcNavDrawerComponent } from 'igniteui-webcomponents';
import { IgcCategoryChartModule } from 'igniteui-webcomponents-charts';
import { ModuleManager } from 'igniteui-webcomponents-core';
import baseStyles from '/src/app/base-view-styles.css?inline';
import { BoxOfficeRevenueType } from './models/Financial/box-office-revenue-type';
import { financialService } from './services/financial-service';

defineComponents(IgcNavDrawerComponent, IgcIconComponent, IgcIconButtonComponent, IgcAvatarComponent, IgcDropdownComponent, IgcDropdownItemComponent, IgcBadgeComponent);

ModuleManager.register(IgcCategoryChartModule);

@customElement('app-root')
export default class App extends LitElement {
  static styles = css`
    :host {
      height: 100%;
      display: flex;
      justify-content: flex-start;
      align-items: stretch;
      align-content: flex-start;
    }
    .nav-drawer {
      min-width: min-content;
      min-height: 0;
      flex-shrink: 0;
    }
    .view-container {
      overflow: auto;
      display: block;
      position: relative;
      min-width: 0;
      min-height: 0;
      flex-grow: 1;
    }
    .icon {
      --size: 24px;
      font-size: 24px;
      width: 24px;
      height: 24px;
    }
    .icon_1 {
      color: var(--ig-gray-900);
    }
    .content {
      height: max-content;
      min-width: min-content;
    }
    .avatar::part(base) {
      background-color: transparent;
    }
    .hyperlink {
      color: var(--ig-info-500);
      height: max-content;
      min-width: min-content;
    }
    .image {
      object-fit: cover;
      min-width: 0;
      min-height: 0;
      flex-shrink: 0;
    }
    .hyperlink_1 {
      color: var(--ig-info-500);
      cursor: pointer;
      height: max-content;
      min-width: min-content;
      flex-shrink: 0;
    }
    .column-layout {
      display: flex;
      flex-direction: column;
    }
    .group {
      justify-content: flex-start;
      align-items: stretch;
      align-content: flex-start;
      position: relative;
      min-width: 50px;
      min-height: 50px;
      flex-grow: 1;
      flex-basis: 0;
    }
    .row-layout {
      display: flex;
    }
    .header {
      background-color: #361439;
      justify-content: flex-start;
      align-items: center;
      align-content: flex-start;
      position: relative;
      padding: 12px 20px;
      height: 70px;
      min-height: 70px;
      max-height: 70px;
      flex-shrink: 0;
    }
    .group_1 {
      justify-content: flex-start;
      align-items: center;
      align-content: flex-start;
      position: relative;
      min-width: 50px;
      min-height: 50px;
      flex-grow: 1;
    }
    .group_2 {
      justify-content: flex-start;
      align-items: center;
      align-content: flex-start;
      gap: 24px;
      position: relative;
      min-width: 50px;
      min-height: 50px;
    }
    .icon-button {
      margin: 0 8px 0 0;
    }
    .icon-button::part(base) {
      color: var(--ig-gray-900);
    }
    .dropdown {
      left: 0;
      top: 0;
      position: absolute;
      min-width: min-content;
    }
    .icon-button_1::part(base) {
      color: var(--ig-gray-900);
    }
    .dropdown::part(base) {
      height: max-content;
    }
    .badge {
      width: max-content;
      height: max-content;
    }
    .category-chart {
      min-width: 400px;
      min-height: 300px;
      flex-grow: 1;
      flex-basis: 0;
    }
  `;

  constructor() {
    super();
    this.financialBoxOfficeRevenue = financialService.getBoxOfficeRevenue();
  }

  @query('#avatar')
  private avatar?: IgcAvatarComponent;

  @query('#nav-drawer')
  private navDrawer?: IgcNavDrawerComponent;

  @query('#dropdown')
  private dropdown?: IgcDropdownComponent;

  @state()
  private financialBoxOfficeRevenue: BoxOfficeRevenueType[] = [];

  render() {
    return html`
      <link href='https://fonts.googleapis.com/icon?family=Material+Icons' rel='stylesheet'>
      <style>${unsafeCSS(baseStyles)}</style>
      <igc-nav-drawer position="relative" id="nav-drawer" class="nav-drawer">
        <igc-nav-drawer-item @click=${() => Router.go(`/movies`)}>
          <span slot="icon">
            <span class="material-icons icon">
              movie
            </span>
          </span>
          <div slot="content">Movies</div>
        </igc-nav-drawer-item>
        <igc-nav-drawer-item @click=${() => Router.go(`/movie-complex`)}>
          <span slot="icon">
            <span class="material-icons icon">
              location_on
            </span>
          </span>
          <div slot="content">Theatres</div>
        </igc-nav-drawer-item>
        <igc-nav-drawer-item @click=${() => Router.go(`/my-purchases`)}>
          <span slot="icon">
            <span class="material-icons icon">
              shopping_cart
            </span>
          </span>
          <div slot="content">My Purchases</div>
        </igc-nav-drawer-item>
        <igc-nav-drawer-item>
          <span slot="icon">
            <span class="material-icons icon">
              local_offer
            </span>
          </span>
          <div slot="content">Promos</div>
        </igc-nav-drawer-item>
        <igc-nav-drawer-item>
          <span slot="icon">
            <span class="material-icons icon">
              help
            </span>
          </span>
          <div slot="content">Help &amp; Support</div>
        </igc-nav-drawer-item>
        <igc-nav-drawer-item>
          <span slot="icon">
            <span class="material-icons icon">
              chat_bubble
            </span>
          </span>
          <div slot="content">Contact Us</div>
        </igc-nav-drawer-item>
      </igc-nav-drawer>
      <div class="column-layout group">
        <div class="row-layout header">
          <div class="row-layout group_1">
            <igc-icon-button variant="flat" @click=${() => this.navDrawer?.toggle()} class="icon-button">
              <span class="material-icons icon_1">
                menu
              </span>
            </igc-icon-button>
            <p class="typography__subtitle-1 content">
              MOVIE APP
            </p>
          </div>
          <div class="row-layout group_2">
            <igc-icon-button variant="flat" class="icon-button_1">
              <span class="material-icons icon_1">
                search
              </span>
            </igc-icon-button>
            <igc-icon-button variant="flat" class="icon-button_1">
              <span class="material-icons icon_1">
                favorite
              </span>
            </igc-icon-button>
            <igc-avatar src="https://d3cg6cexo8t5ug.cloudfront.net/avatars/avatar8.png" shape="circle" @click=${() => this.dropdown?.toggle(this.avatar)} id="avatar" class="avatar"></igc-avatar>
            <igc-dropdown id="dropdown" class="dropdown">
              <igc-dropdown-item>
                My Profile
              </igc-dropdown-item>
              <igc-dropdown-item>
                Logout
              </igc-dropdown-item>
            </igc-dropdown>
          </div>
        </div>
        <router-outlet class="view-container"></router-outlet>
        <igc-badge class="badge">
          Badge
        </igc-badge>
        <h5 class="content">
          Heading
        </h5>
        <p class="typography__body-1 content">
          Body 1
        </p>
        <a class="typography__body-1 hyperlink">
          This is a link
        </a>
        <a class="typography__body-1 hyperlink">
          This is a link
        </a>
        <igc-category-chart .dataSource=${this.financialBoxOfficeRevenue} computed-plot-area-margin-mode="series" class="category-chart"></igc-category-chart>
      </div>
      <img alt="" class="image" />
      <img alt="" class="image" />
      <igc-badge class="badge">
        Badge
      </igc-badge>
      <a href="http://www.youtube.com/@BIGFLOW.228" class="typography__body-1 hyperlink_1">
        This is a link
      </a>
    `;
  }

  firstUpdated() {
    const outlet = this.shadowRoot?.querySelector('router-outlet');
    const router = new Router(outlet);
    router.setRoutes(routes);
  }
}
