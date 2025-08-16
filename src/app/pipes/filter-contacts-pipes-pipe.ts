import { Pipe, PipeTransform } from '@angular/core';
import { Contact } from '../shared/models/interfaces/contact.interface';

@Pipe({
  name: 'filterContactsPipes',
  standalone: true
})
export class FilterContactsPipesPipe implements PipeTransform {

  transform(contactList: Contact[], searchTerm: string): Contact[] {
   if (!contactList || !searchTerm) {
      return contactList;
    }
    
    searchTerm = searchTerm.toLowerCase();

    return contactList.filter(contact =>
      contact.name.toLowerCase().includes(searchTerm) ||
      contact.email.toLowerCase().includes(searchTerm)
    );
  }


}
