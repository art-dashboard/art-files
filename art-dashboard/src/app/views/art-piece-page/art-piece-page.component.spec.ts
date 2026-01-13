import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ArtPiecePageComponent } from './art-piece-page.component';

describe('ArtPiecePageComponent', () => {
  let component: ArtPiecePageComponent;
  let fixture: ComponentFixture<ArtPiecePageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ArtPiecePageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ArtPiecePageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
