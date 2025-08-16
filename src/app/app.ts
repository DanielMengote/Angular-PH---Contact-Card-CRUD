import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Todo } from './shared/models/interfaces/todo.interface';
import { Contact } from './shared/models/interfaces/contact.interface';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup} from '@angular/forms';
import { FilterContactsPipesPipe } from './pipes/filter-contacts-pipes-pipe';
import { Card } from "./shared/components/card/card";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule, ReactiveFormsModule, FontAwesomeModule, FilterContactsPipesPipe, Card],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('todo-list');
  searchTerm = '';
  searchTermFavourites = '';


  todoList = [{
    id: 1,
    title: 'Learn Angular',
    completed: false,
    description: 'Learn Angular'
  }]; 
  contactList = [{
    id: 1,
    name: 'John Doe',
    phonenumber: 1234567890,
    email: 'YyTbG@example.com',
    picture: '',
    favourite: false
  }]; 

  todoForm: FormGroup;
  contactForm: FormGroup;
  editContactForm: FormGroup;
  editingContactId: number | null = null;
  deleteId: number | null = null;

  constructor(private formBuilder: FormBuilder) {
    const localStorageTodoList = localStorage.getItem('todoList');
    const localStoragecontactList = localStorage.getItem('contactList');
    if (localStorageTodoList) {
      this.todoList = JSON.parse(localStorageTodoList);
    }
    this.todoForm = this.formBuilder.group({
      title: [''],
      completed: [false],
      description: ['']
    });

    if(localStoragecontactList){
      this.contactList = JSON.parse(localStoragecontactList);
    }

    this.contactForm = this.formBuilder.group({
      name: [],
      phonenumber: [],
      email: [],
      picture: [],
      favourite: false,
    });

     this.editContactForm = this.formBuilder.group({
      name: [''],
      phonenumber: [''],
      email: [''],
      picture: [''],
      favourite: [false],
    });
  }

  public addTodo(){
    const newTodo: Todo = this.todoForm?.getRawValue();
    newTodo.id = this.todoList.length + 1;
    this.todoList.push(newTodo);
    localStorage.setItem('todoList', JSON.stringify(this.todoList));
    this.todoForm?.reset(); 
  }

  public deleteTodo(id: number) {
    this.todoList = this.todoList.filter(todo => todo.id !== id);
    localStorage.setItem('todoList', JSON.stringify(this.todoList));
  }

  public markAsFavouriteContact(id: number) {
    this.contactList = this.contactList.map(contact => {
      if (contact.id === id) {
        return { ...contact, favourite: !contact.favourite }; 
      }
      return contact;
    });
    localStorage.setItem('contactList', JSON.stringify(this.contactList));
  }

  public addContact(){
    const newContact: Contact = this.contactForm.getRawValue();
    newContact.id = this.contactList.length + 1;
    newContact.picture = "filename.jpg";

    this.contactList.push(newContact);
    localStorage.setItem('contactList', JSON.stringify(this.contactList));

    this.contactForm.reset();
    this.contactForm.markAsPristine();
    this.contactForm.markAsUntouched();

    const modal = document.getElementById('new_contact_modal') as HTMLDialogElement;
    modal?.close();
  }


  public openEditContact(contact: Contact) {
    this.editingContactId = contact.id;
    this.editContactForm.patchValue(contact); 
    const modal = document.getElementById('edit_contact_modal') as HTMLDialogElement;
    modal?.showModal();
  }

  public updateContact() {
     if (this.editingContactId !== null) {
    this.contactList = this.contactList.map(contact =>
      contact.id === this.editingContactId ? { ...contact, ...this.editContactForm.getRawValue() } : contact
    );

    localStorage.setItem('contactList', JSON.stringify(this.contactList));

    this.editingContactId = null;

    this.editContactForm.reset();

    const modal = document.getElementById('edit_contact_modal') as HTMLDialogElement;
    modal?.close();
  }
  }


  openDeleteModal(id: number) {
    this.deleteId = id;
    (document.getElementById('delete_modal') as HTMLDialogElement).showModal();
  }

  public deleteContactModal() {
  if (this.deleteId !== null) {
    this.contactList = this.contactList.filter(c => c.id !== this.deleteId);
    localStorage.setItem('contactList', JSON.stringify(this.contactList));
    this.deleteId = null;
  }
  (document.getElementById('delete_modal') as HTMLDialogElement).close();
}


}
