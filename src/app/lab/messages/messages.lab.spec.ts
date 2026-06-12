import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MessagesForLab } from './messages.lab';
import { MessageService } from '../../services/message/message.service';
import { By } from '@angular/platform-browser';

describe('2-message component testing:', () => {

  let component: MessagesForLab;
  let fixture: ComponentFixture<MessagesForLab>;
  let service: MessageService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [MessagesForLab],
      providers: [MessageService]
    });

    fixture = TestBed.createComponent(MessagesForLab);
    component = fixture.componentInstance;
    service = TestBed.inject(MessageService);
  });

  it('expect component template to be empty', () => {

    service.messages = [];

    fixture.detectChanges();

    const container = fixture.debugElement.query(By.css('#container'));
    const msg = fixture.debugElement.query(By.css('.msg'));

    expect(container).toBeNull();
    expect(msg).toBeNull();
  });

  it('then expect div.msg to have the messages after setting it', () => {

    service.messages = [
      { id: 1, message: 'Hello' },
      { id: 2, message: 'World' }
    ];

    fixture.detectChanges();

    const container = fixture.debugElement.query(By.css('#container'));
    const msgs = fixture.debugElement.queryAll(By.css('.msg'));

    expect(container).not.toBeNull();
    expect(msgs.length).toBe(2);
    expect(msgs[0].nativeElement.textContent).toContain('Hello');
    expect(msgs[1].nativeElement.textContent).toContain('World');
  });

});