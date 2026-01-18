import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { ListCustomers } from './list-customers/list-customers';
import { ListCustomers2 } from './list-customers2/list-customers2';
import { Customerdetail } from './customerdetail/customerdetail';
import { Listcustomers3 } from './listcustomers3/listcustomers3';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { Ex14 } from './ex14/ex14';

@NgModule({
  declarations: [
    App,
    ListCustomers,
    ListCustomers2,
    Customerdetail,
    Listcustomers3,
    Ex14
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule,
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
