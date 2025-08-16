import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Contact } from '../../models/interfaces/contact.interface';

@Component({
  selector: 'app-card',
  imports: [],
  templateUrl: './card.html',
  styleUrl: './card.scss'
})
export class Card {


   @Input() contact!: Contact;
   @Output() delete = new EventEmitter<number>();
    @Output() edit = new EventEmitter<Contact>();
    @Output() favourite = new EventEmitter<number>();


  onDelete() {
    this.delete.emit(this.contact.id);
  }

  onEdit() {
    this.edit.emit(this.contact);
  }

  onFavourite() {
    this.favourite.emit(this.contact.id);
  }
}
