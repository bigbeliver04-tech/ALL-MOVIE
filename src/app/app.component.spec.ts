import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';

import { IGX_NAVIGATION_DRAWER_DIRECTIVES, IgxIconComponent, IgxIconButtonDirective, IgxAvatarComponent, IGX_DROP_DOWN_DIRECTIVES, IgxDropDownItemComponent, IgxBadgeComponent } from 'igniteui-angular';
import { IgxCategoryChartModule } from 'igniteui-angular-charts';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  let component: AppComponent;
  let fixture: ComponentFixture<AppComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent, NoopAnimationsModule, FormsModule, ReactiveFormsModule, RouterTestingModule, HttpClientTestingModule, IGX_NAVIGATION_DRAWER_DIRECTIVES, IgxIconComponent, IgxIconButtonDirective, IgxAvatarComponent, IGX_DROP_DOWN_DIRECTIVES, IgxDropDownItemComponent, IgxBadgeComponent, IgxCategoryChartModule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AppComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
