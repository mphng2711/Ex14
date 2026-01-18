import { Component } from '@angular/core';
import { CustomerService } from '../customer-service';

@Component({
  selector: 'app-listcustomers3',
  standalone: false,
  templateUrl: './listcustomers3.html',
  styleUrl: './listcustomers3.css',
})
export class Listcustomers3 {
customers:any
arr_age:number[]=[]
constructor(private cs:CustomerService)
{
 for (let i=20;i<=100;i++)
 {
  this.arr_age[i-20]=i;
 }
 this.do_filter(30,40)
}
do_filter(from_age:any, to_age:any)
{
  this.customers=this.cs.filter_customers_by_age(from_age, to_age)
}
}