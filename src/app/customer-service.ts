import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CustomerService {
  customers=[
  {"id":1, "name":"John Doe", "age": 30, "picture":"https://i.pinimg.com/736x/89/c8/f3/89c8f3e73fdde082da61007cbc9a658b.jpg"},
  {"id":2, "name":"Jane Smith", "age": 25, "picture":"https://i.pinimg.com/736x/89/c8/f3/89c8f3e73fdde082da61007cbc9a658b.jpg"},
  {"id":3, "name":"Mike Johnson", "age": 40, "picture":"https://i.pinimg.com/736x/89/c8/f3/89c8f3e73fdde082da61007cbc9a658b.jpg"},
  {"id":4, "name":"Sarah Williams", "age": 35, "picture":"https://i.pinimg.com/736x/89/c8/f3/89c8f3e73fdde082da61007cbc9a658b.jpg"},
  {"id":5, "name":"David Brown", "age": 28, "picture":"https://i.pinimg.com/736x/89/c8/f3/89c8f3e73fdde082da61007cbc9a658b.jpg"}
  ]
  constructor() { }
  get_all_customers()
  {
    return this.customers;
  }
  get_customer_detail(id:number)
  {
    let c=this.customers.find(x=>x.id==id);
    return c;
  }
  filter_customers_by_age(a:number, b:number)
  {
    return this.customers.filter(c=>c.age>=a && c.age<=b);
  }
}

