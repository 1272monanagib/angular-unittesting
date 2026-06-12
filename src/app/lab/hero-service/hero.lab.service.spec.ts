import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';

import { HeroServiceForLab } from './hero.lab.service';

describe('3-hero service (http) testing:', () => {

  let service: HeroServiceForLab;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        HeroServiceForLab,
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });

    service = TestBed.inject(HeroServiceForLab);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('getHeroes', () => {
    service.getHeroes().subscribe();

    const req = httpMock.expectOne('http://localhost:3000/heroes');

    expect(req.request.method).toBe('GET');

    req.flush([]);
  });

});