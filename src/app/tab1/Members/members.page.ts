import { Component, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { InfoService } from 'src/app/services/activehealth/info.service';
import { Validations } from 'src/app/services/validation';
import { QuoteService } from 'src/app/services/activehealth/quote.service';
import { StorageService } from 'src/app/services/storage.service';
import { ComponentService } from 'src/app/services/component.service';
import { StateService } from 'src/app/services/state.service';
import { IonInput, Platform } from '@ionic/angular';
import { ValueAccessor } from '@ionic/angular/directives/control-value-accessors/value-accessor';

@Component({
  selector: 'app-members',
  templateUrl: 'members.page.html',
  styleUrls: ['members.page.scss']
})
export class MembersComponent {

  show: boolean = false;
  public form: FormGroup;

  sons: any[] = [];
  daughters: any[] = [];
  soncounter: number = 0;
  daughtercounter: number = 0;

  selfselected: boolean = false;
  spouseselected: boolean = false;
  fatherselected: boolean = false;
  motherselected: boolean = false;
  fatherinlawselected: boolean = false;
  motherinlawselected: boolean = false;
  brotherselected: boolean = false;
  sisterselected: boolean = false;

  quoteobject: any = {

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
    ,'sync':false
}

  quotearray: any[] = [];
  test:any;
  mobilenolength=0;
  pincodelength=0;
pincodelengtherror:boolean=false;
firstnamelengtherror:boolean=false;
middlenamelengtherror:boolean=false;
lastnamelengtherror:boolean=false;

  inputModel = '';
  inputModel5='';
  inputModel6='';
  inputModel7='';


  platformarray=[];
  platformtype='';
  todaysdate:any;
  todayMonth: any;


  @ViewChild('ionInputEl', { static: true }) ionInputEl!: IonInput;
  @ViewChild('ionInputE2', { static: true }) ionInputE2!: IonInput;
  @ViewChild('ionInputE3', { static: true }) ionInputE3!: IonInput;
  @ViewChild('ionInputE4', { static: true }) ionInputE4!: IonInput;
  @ViewChild('ionInputE5', { static: true }) ionInputE5!: IonInput;
  @ViewChild('ionInputE6', { static: true }) ionInputE6!: IonInput;
  @ViewChild('ionInputE7', { static: true }) ionInputE7!: IonInput;
  middlename: string;
  email: string;


  constructor(private router: Router,private platform:Platform, private state:StateService,private componentService:ComponentService,
     private quoteService: QuoteService, private formBuilder: FormBuilder, private infoService: InfoService,
      private storageService: StorageService) {
   
    this.form = this.formBuilder.group({
      firstname: ['', [Validators.required]],
      lastname: ['', [Validators.required,  Validators.maxLength(20) ]],
      mobile: ['', [Validators.required, Validators.maxLength(10) ]],
      pincode: ['', [Validators.required,  Validators.maxLength(6)]],

    });
    this.platform.backButton.subscribeWithPriority(9999,()=>{
      this.platform.backButton.subscribeWithPriority(9999,()=>{
        this.router.navigateByUrl('tabs/tab1/quotes');
  
      })
            })
  
    this.componentService.clearform.subscribe((value)=>{
      if(value){
this.form.reset();
    this.inputModel = '';
    this.inputModel5='';
    this.inputModel6='';
this.inputModel7='';
      }
    })
    this.platformarray=this.platform.platforms();
    this.platformtype=this.platformarray[0];
  
  }

  onInput(ev) {
    const value = ev.target!.value;
    const filteredValue = value.replace(/[^a-zA-Z]+/g, '');
    this.ionInputEl.value = filteredValue;

  }
  onInput2(ev) {
    const value = ev.target!.value;
    const filteredValue = value.replace(/[^a-zA-Z]+/g, '');
    this.ionInputE2.value  = filteredValue;

  }
  onInput3(ev) {
    const value = ev.target!.value;
    const filteredValue = value.replace(/[^a-zA-Z]+/g, '');
    this.ionInputE3.value = filteredValue;
  }

  onInputemail(ev){
    const value = ev.target!.value;
    const filteredValue = value.replace(/[^a-zA-Z0-9@._-]+/g, '');
    this.ionInputE7.value = filteredValue;

  }


  onInputmobile(ev) {
  
      const value = ev.target!.value;
      const filteredValue = value.replace(/[^0-9]+/g, '');
      this.ionInputE5.value = filteredValue;
  
      this.state.customer.mobile=filteredValue;
      this.form.value.mobile=filteredValue;
    this.mobilenolength=this.form.value.mobile.length;
  }


  onInputpincode(ev) {
      const value = ev.target!.value;
      const filteredValue = value.replace(/[^0-9]+/g, '');
      this.ionInputE6.value = filteredValue;
  
      this.state.customer.pincode=filteredValue;
       this.form.value.pincode=filteredValue;
    this.pincodelength=this.form.value.pincode.length;
  }

slice(){
  if(this.inputModel6.length==undefined){
    this.inputModel6=this.inputModel6.split('').slice(0,5).toString()

  }
}

// 

scrollbottom(){
  setTimeout(()=>{
    window.scrollTo({ left: 0, top: document.body.scrollHeight, behavior: "smooth" })
    window.scrollTo(0,9999);
  },300)
}



  setFirstName(){
this.state.customer.firstname=this.form.value.firstname;
  }
  setMiddleName(){
    this.state.customer.middlename=this.middlename;
  }
  setLastName(){
    this.state.customer.lastname=this.form.value.lastname;
  }
  setMobile(){
    // this.state.customer.mobile=this.form.value.mobile;
    // this.mobilenolength=this.form.value.mobile.length;
  }
  setEmail(){
    this.state.customer.email=this.email;
  }


  prev() {
    this.router.navigateByUrl('tabs/tab1/quotes')
  }
  
  next() {
    if(this.state.customer.firstname.length>20){ this.firstnamelengtherror=true;}
    
    

    if (this.state.customer.firstname.length==0 || this.state.customer.firstname.length>20 || this.state.customer.pincode.length!==6 ) {
      this.form.markAllAsTouched();
      return
    }

    localStorage.setItem('pincode',this.form.value.pincode)
    this.quoteobject.name = this.form.value.firstname + ' ' + this.form.value.lastname;
    this.quoteobject.mobile = this.form.value.mobile;
this.quoteobject.mail=this.form.value.email;

var today = new Date();
    this.todayMonth = today.getMonth() + 1;
    if(this.todayMonth < 10){
      this.todayMonth = "0"+(today.getMonth() + 1);
    }
    this.todaysdate = today.getDate();
    if(this.todaysdate < 10){
      this.todaysdate = "0"+today.getDate();
    }
    this.todaysdate =    this.todaysdate+"-"+this.todayMonth+"-"+today.getFullYear();

    this.quoteobject.date = this.todaysdate;
    localStorage.setItem('date',this.todaysdate)
    this.quoteobject.id = Date.now();
    localStorage.setItem('quoteid',this.quoteobject.id)
    this.quoteService.quoteObject = this.quoteobject;

    this.router.navigateByUrl('tabs/tab1/products')
  }
  // todaysdate(arg0: string, todaysdate: any) {
  //   throw new Error('Method not implemented.');
  // }
}
