import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class StateService {

callback:boolean=false;
uri:any;
sellerdetail:any;
appversion:any;
customer={
  firstname:'',
  middlename:'',
  lastname:'',
  email:'',
  mobile:'',
  pincode:''
}
loginurl='null';
sliderimgarr=[];

agentname:any;
agentmobile:any;
agentid:any;
agentemail:any;
infofetched:boolean=false;
loginfailed:boolean=false;

appopenloading:boolean=false;
  
  constructor() {
   }


  
}