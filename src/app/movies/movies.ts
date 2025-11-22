import { html, css, LitElement, unsafeCSS } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import { defineComponents, IgcAvatarComponent, IgcButtonComponent, IgcCardComponent, IgcCarouselComponent, IgcDatePickerComponent, IgcIconButtonComponent, IgcIconComponent, IgcListComponent, IgcListItemComponent, IgcSelectComponent, IgcTabsComponent, IgcTextareaComponent } from 'igniteui-webcomponents';
import baseStyles from '/src/app/base-view-styles.css?inline';
import { MovieListType } from '../models/MovieAppData/movie-list-type';
import { NowPlayingType } from '../models/MovieAppData/now-playing-type';
import { ShowtimesType } from '../models/MovieAppData/showtimes-type';
import { TheatresNearYouType } from '../models/MovieAppData/theatres-near-you-type';
import { TheatresType } from '../models/MovieAppData/theatres-type';
import { movieAppDataService } from '../services/movie-app-data-service';

defineComponents(IgcCarouselComponent, IgcButtonComponent, IgcTabsComponent, IgcCardComponent, IgcIconButtonComponent, IgcIconComponent, IgcSelectComponent, IgcDatePickerComponent, IgcListComponent, IgcListItemComponent, IgcAvatarComponent, IgcTextareaComponent);

@customElement('app-movies')
export default class Movies extends LitElement {
  static styles = css`
    :host {
      height: 100%;
      display: flex;
      flex-wrap: wrap;
      justify-content: flex-start;
      align-items: stretch;
      align-content: stretch;
    }
    .column-layout {
      display: flex;
      flex-direction: column;
    }
    .group {
      background-color: #110613;
      justify-content: flex-start;
      align-items: stretch;
      align-content: flex-start;
      gap: 24px;
      overflow: auto;
      position: relative;
      padding: 32px;
      min-width: 512px;
      min-height: 50px;
      flex-grow: 4;
      flex-basis: 0;
    }
    .row-layout {
      display: flex;
    }
    .group_1 {
      justify-content: flex-start;
      align-items: stretch;
      align-content: flex-start;
      position: relative;
      min-width: 50px;
      min-height: 320px;
      max-height: 320px;
    }
    .carousel {
      min-width: 300px;
      min-height: 240px;
      flex-grow: 1;
      flex-basis: 0;
    }
    .group_2 {
      justify-content: flex-start;
      align-items: stretch;
      align-content: flex-start;
      left: 50%;
      transform: translate(-50%, -50%);
      top: 50%;
      position: absolute;
    }
    .tabs {
      min-width: auto;
      flex-grow: 1;
      flex-shrink: 0;
    }
    .tab-item {
      min-width: 100%;
    }
    .card {
      height: max-content;
      min-width: 320px;
      flex-grow: 1;
      flex-basis: 0;
    }
    .demo-content {
      border-color: var(--ig-secondary-200);
      border-width: 2px;
      border-style: dashed;
      flex-wrap: wrap;
      justify-content: center;
      align-items: center;
      align-content: center;
      gap: 32px;
      padding: 48px;
      min-width: auto;
      min-height: 50px;
      flex-grow: 1;
      flex-basis: 0;
    }
    .group_3 {
      background-color: #110613;
      justify-content: flex-start;
      align-items: stretch;
      align-content: flex-start;
      overflow: auto;
      position: relative;
      padding: 32px;
      min-width: 400px;
      min-height: 50px;
      flex-grow: 1;
      flex-basis: 0;
    }
    .buy-tickets {
      background-color: #19091B;
      border-color: #361439;
      border-width: 4px 0px 0px;
      border-style: solid;
      justify-content: flex-start;
      align-items: stretch;
      align-content: flex-start;
      gap: 16px;
      margin: 0.0px 0.0px 32px;
      padding: 24px;
      flex-shrink: 0;
    }
    .theatres-near-you {
      background-color: #19091B;
      border-color: #361439;
      border-width: 4px 0px 0px;
      border-style: solid;
      justify-content: flex-start;
      align-items: stretch;
      align-content: flex-start;
      gap: 24px;
      margin: 0.0px;
      padding: 24.0px 0.0px;
      flex-shrink: 0;
    }
    .content {
      height: max-content;
      min-width: min-content;
    }
    .h5_1 {
      margin: 0 0 16px;
      height: max-content;
      min-width: min-content;
    }
    .h5_2 {
      color: var(--ig-secondary-900);
      margin: 0 0 16px;
      height: max-content;
      min-width: min-content;
    }
    .image {
      height: 100%;
      min-height: 100%;
      max-height: 100%;
    }
    .icon {
      color: var(--ig-primary-400);
    }
    .image_1 {
      object-fit: cover;
      min-width: 0;
      min-height: 0;
      max-width: 160px;
      flex-shrink: 0;
    }
    .text {
      text-align: center;
      color: var(--ig-gray-500);
      height: max-content;
      min-width: min-content;
      max-width: 320px;
    }
    .title {
      margin: 0.0px 0.0px 16px;
      padding: 0.0px;
      width: max-content;
      height: max-content;
    }
    .icon_1 {
      --size: 24px;
      font-size: 24px;
      width: 24px;
      height: 24px;
    }
    .text_1 {
      margin: 0 0 0 24px;
      height: max-content;
      min-width: min-content;
    }
    .avatar {
      --ig-size: var(--ig-size-small);
    }
    .avatar::part(base) {
      background-color: var(--ig-success-500);
    }
    .carousel-slide {
      background-image: url("https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1400&q=80");
      background-size: cover;
      background-repeat: no-repeat;
      justify-content: flex-start;
      align-items: stretch;
      align-content: flex-start;
      position: absolute;
    }
    .carousel-slide_1 {
      background-image: url("https://images.unsplash.com/photo-1613376023733-0a73315d9b06?q=80&w=3270&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D");
      background-size: cover;
      background-repeat: no-repeat;
      justify-content: flex-start;
      align-items: stretch;
      align-content: flex-start;
      position: absolute;
    }
    .carousel-slide_2 {
      background-image: url("https://images.unsplash.com/photo-1612036781697-175d3edab7ce?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D");
      background-size: cover;
      background-repeat: no-repeat;
      justify-content: flex-start;
      align-items: stretch;
      align-content: flex-start;
      position: absolute;
    }
    .carousel-slide_3 {
      background-image: url("https://images.unsplash.com/photo-1560529177-261a781ad3b3?q=80&w=3430&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D");
      background-size: cover;
      background-repeat: no-repeat;
      justify-content: flex-start;
      align-items: stretch;
      align-content: flex-start;
      position: absolute;
    }
    .carousel-slide_4 {
      background-image: url("https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=3870&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D");
      background-size: cover;
      background-repeat: no-repeat;
      justify-content: flex-start;
      align-items: stretch;
      align-content: flex-start;
      position: absolute;
    }
    .tab-item-content {
      flex-wrap: wrap;
      justify-content: flex-start;
      align-items: stretch;
      align-content: flex-start;
      gap: 24px;
      overflow: auto;
      padding: 24px 0 0;
      height: 100%;
      min-width: 100%;
      min-height: 50px;
      max-height: 100%;
    }
    .media-content {
      height: 180px;
      min-height: 180px;
      max-height: 180px;
    }
    .body-content {
      min-width: 50px;
      min-height: 50px;
    }
    .actions-content {
      min-width: 50px;
      min-height: 40px;
    }
    .tab-item-content_1 {
      justify-content: flex-start;
      align-items: stretch;
      align-content: flex-start;
      padding: 24px 0 0;
      height: 100%;
      min-width: 100%;
      min-height: 50px;
      max-height: 100%;
    }
    .button {
      --ig-size: var(--ig-size-medium);
      height: max-content;
    }
    .button_2::part(base) {
      background-color: var(--ig-primary-500);
    }
    .select {
      height: max-content;
      min-width: min-content;
    }
    .date-picker {
      height: max-content;
      min-width: 120px;
    }
    .select_1 {
      margin: 0 0 16px;
      height: max-content;
      min-width: min-content;
    }
    .button_1 {
      --ig-size: var(--ig-size-medium);
      margin: 0 24px;
      height: max-content;
    }
    .textarea {
      height: max-content;
      min-width: min-content;
      flex-shrink: 0;
    }
    .button_3::part(base) {
      background-color: var(--ig-primary-500);
    }
    .button_4::part(base) {
      background-color: var(--ig-primary-500);
    }
    .button_5::part(base) {
      background-color: var(--ig-primary-500);
    }
    .button_6::part(base) {
      background-color: var(--ig-primary-500);
    }
    .button_7::part(base) {
      color: var(--ig-primary-400);
    }
    .button_8::part(base) {
      color: white;
      background-color: var(--ig-primary-500);
    }
    .icon-button::part(base) {
      color: var(--ig-primary-400);
    }
    .button_1_1::part(base) {
      color: white;
      background-color: var(--ig-primary-500);
    }
    .list {
      height: max-content;
    }
  `;

  constructor() {
    super();
    movieAppDataService.getNowPlayingList().then(data => this.movieAppDataNowPlaying = data);
    movieAppDataService.getMovieListList().then(data => this.movieAppDataMovieList = data);
    movieAppDataService.getTheatresList().then(data => this.movieAppDataTheatres = data);
    movieAppDataService.getShowtimesList().then(data => this.movieAppDataShowtimes = data);
    movieAppDataService.getTheatresNearYouList().then(data => this.movieAppDataTheatresNearYou = data);
  }

  @state()
  private listSelectedItem?: TheatresNearYouType;

  @state()
  private value: string = 'YOUNG BIG FLOW';

  @state()
  private movieAppDataNowPlaying: NowPlayingType[] = [];

  @state()
  private movieAppDataMovieList: MovieListType[] = [];

  @state()
  private movieAppDataTheatres: TheatresType[] = [];

  @state()
  private movieAppDataShowtimes: ShowtimesType[] = [];

  @state()
  private movieAppDataTheatresNearYou: TheatresNearYouType[] = [];

  render() {
    return html`
      <link href='https://fonts.googleapis.com/icon?family=Material+Icons' rel='stylesheet'>
      <style>${unsafeCSS(baseStyles)}</style>
      <div class="column-layout group">
        <h5 class="content">
          Movie Premieres
        </h5>
        <div class="row-layout group_1">
          <igc-carousel ?vertical=${false} animation-type="slide" interval=${3000} indicators-orientation="end" class="carousel">
            <igc-carousel-slide class="row-layout carousel-slide">
              <div class="column-layout group_2">
                <h5 class="h5_1">
                  MoviePlex Metropolis
                </h5>
                <igc-button type="button" class="button button_2">
                  show schedule
                </igc-button>
              </div>
            </igc-carousel-slide>
            <igc-carousel-slide class="row-layout carousel-slide_1">
              <div class="column-layout group_2">
                <h5 class="h5_1">
                  MoviePlex Metropolis
                </h5>
                <igc-button type="button" class="button button_3">
                  show schedule
                </igc-button>
              </div>
            </igc-carousel-slide>
            <igc-carousel-slide class="row-layout carousel-slide_2">
              <div class="column-layout group_2">
                <h5 class="h5_1">
                  MoviePlex Metropolis
                </h5>
                <igc-button type="button" class="button button_4">
                  show schedule
                </igc-button>
              </div>
            </igc-carousel-slide>
            <igc-carousel-slide class="row-layout carousel-slide_3">
              <div class="column-layout group_2">
                <h5 class="h5_2">
                  MoviePlex Metropolis
                </h5>
                <igc-button type="button" class="button button_5">
                  show schedule
                </igc-button>
              </div>
            </igc-carousel-slide>
            <igc-carousel-slide class="row-layout carousel-slide_4">
              <div class="column-layout group_2">
                <h5 class="h5_1">
                  MoviePlex Metropolis
                </h5>
                <igc-button type="button" class="button button_6">
                  show schedule
                </igc-button>
              </div>
            </igc-carousel-slide>
          </igc-carousel>
        </div>
        <igc-tabs class="tabs">
          <igc-tab ?selected=${true} class="tab-item">
            <span slot="label">Now Playing</span>
            <div class="row-layout tab-item-content">
              ${this.movieAppDataNowPlaying?.map((item) => html`
                <igc-card ?elevated=${true} class="card">
                  <igc-card-media class="media-content">
                    <img src=${item.MoviePoster} alt="" class="image" />
                  </igc-card-media>
                  <igc-card-header>
                    <h3 slot="title">
                      ${item.Name}
                    </h3>
                    <h5 slot="subtitle">
                      ${item.Genre}
                    </h5>
                  </igc-card-header>
                  <igc-card-content class="body-content">
                    <p class="typography__body-1 content">
                      ${item.Description}
                    </p>
                  </igc-card-content>
                  <igc-card-actions class="actions-content">
                    <igc-button variant="flat" type="button" slot="start" class="button button_7">
                      More
                    </igc-button>
                    <igc-icon-button variant="flat" slot="end" class="icon-button">
                      <span class="material-icons icon">
                        favorite
                      </span>
                    </igc-icon-button>
                    <igc-icon-button variant="flat" slot="end" class="icon-button">
                      <span class="material-icons icon">
                        bookmark
                      </span>
                    </igc-icon-button>
                    <igc-icon-button variant="flat" slot="end" class="icon-button">
                      <span class="material-icons icon">
                        share
                      </span>
                    </igc-icon-button>
                  </igc-card-actions>
                </igc-card>
              `)}
            </div>
          </igc-tab>
          <igc-tab disabled=${true} class="tab-item">
            <span slot="label">Opening This Week</span>
            <div class="row-layout tab-item-content_1">
              <div class="row-layout demo-content">
                <img src="/src/assets/start-building-dark.svg" alt="" class="image_1" />
                <p class="typography__body-2 text">
                  Remove the "demo-content" container, and add your own content.
                </p>
              </div>
            </div>
          </igc-tab>
          <igc-tab disabled=${true} class="tab-item">
            <span slot="label">Coming Soon</span>
            <div class="row-layout tab-item-content_1">
              <div class="row-layout demo-content">
                <img src="/src/assets/start-building-dark.svg" alt="" class="image_1" />
                <p class="typography__body-2 text">
                  Remove the "demo-content" container, and add your own content.
                </p>
              </div>
            </div>
          </igc-tab>
        </igc-tabs>
      </div>
      <div class="column-layout group_3">
        <div class="column-layout buy-tickets">
          <p class="typography__subtitle-2 title">
            BUY TICKETS
          </p>
          <igc-select ?outlined=${false} label="Pick a Movie" placeholder="Select Movie Title" class="select">
            <span slot="prefix">
              <span class="material-icons icon_1">
                movie
              </span>
            </span>
            ${this.movieAppDataMovieList?.map((item) => html`
              <igc-select-item>
                ${item.Name}
              </igc-select-item>
            `)}
          </igc-select>
          <igc-select ?outlined=${false} label="Theatres" placeholder="Select a Movie Complex" class="select">
            <span slot="prefix">
              <span class="material-icons icon_1">
                location_on
              </span>
            </span>
            ${this.movieAppDataTheatres?.map((item) => html`
              <igc-select-item>
                ${item.Theatres}
              </igc-select-item>
            `)}
          </igc-select>
          <igc-date-picker label="Date" ?outlined=${false} class="date-picker"></igc-date-picker>
          <igc-select ?outlined=${false} label="Show Time" class="select_1">
            <span slot="prefix">
              <span class="material-icons icon_1">
                access_time
              </span>
            </span>
            ${this.movieAppDataShowtimes?.map((item) => html`
              <igc-select-item>
                ${item.Showtimes}
              </igc-select-item>
            `)}
          </igc-select>
          <igc-button type="button" class="button button_8">
            GET TICKETS NOW
          </igc-button>
        </div>
        <div class="column-layout theatres-near-you">
          <p class="typography__subtitle-2 text_1">
            THEATRES NEAR YOU
          </p>
          <igc-list class="list">
            ${this.movieAppDataTheatresNearYou?.map((item) => html`
              <igc-list-item ?selected=${this.listSelectedItem != null && this.listSelectedItem === item} @click=${() => this.listSelectedItem = item}>
                <igc-avatar initials=${item.Initials} slot="start" shape="circle" class="avatar"></igc-avatar>
                <div slot="title">${item.Theatre}</div>
                <div slot="subtitle">${item.Address}</div>
              </igc-list-item>
            `)}
          </igc-list>
          <igc-button type="button" class="button_1 button_1_1">
            Change Location
          </igc-button>
        </div>
      </div>
      <igc-textarea label="Label/Placeholder" .value=${this.value} ?outlined=${true} @igcChange=${(e: CustomEvent<string>) => this.value = e.detail} class="textarea"></igc-textarea>
    `;
  }
}
