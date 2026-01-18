import { Component } from '@angular/core';
import { CustomerService } from '../customer-service';

@Component({
  selector: 'app-list-customers2',
  standalone: false,
  templateUrl: './list-customers2.html',
  styleUrl: './list-customers2.css',
})
export class ListCustomers2 {
customers:any
constructor(private cs:CustomerService){
  this.customers=cs.get_all_customers();
}
}
