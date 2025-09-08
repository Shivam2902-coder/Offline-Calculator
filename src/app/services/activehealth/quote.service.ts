import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class QuoteService {
platinumPlan:any='platinumEnhanced';
  quoteObject:any = {

    'id': '',
    'name': '',
    'email': '',
    'pincode': '',
    'address': '',

    'plan': '',
    'policytype': '',
    'tenure': '',
    'date': '',
    'memberstring': '',
    'sum': '',

    'covers': '',
    'premium': '',
    'gst': '',
    'finalpremium': ''
};
  quoteArray:any=[];

  
}