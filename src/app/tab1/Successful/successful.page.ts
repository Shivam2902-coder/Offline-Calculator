import { Component, Inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ProductsComponent } from '../Products/products.page';
import { QuoteService } from 'src/app/services/activehealth/quote.service';
import { StorageService } from 'src/app/services/storage.service';
import { Filesystem, Directory, Encoding } from '@capacitor/filesystem';
import { ComponentService } from 'src/app/services/component.service';
//  import { SocialSharing } from '@awesome-cordova-plugins/social-sharing';
import '@angular/compiler';

const pdfMake = require('pdfmake/build/pdfmake.js');
import * as pdfFonts from 'pdfmake/build/vfs_fonts';
(pdfMake as any).vfs = pdfFonts.pdfMake.vfs;
const html2canvas = require('html2canvas');
import { SocialSharing } from '@ionic-native/social-sharing';
import { Platform } from '@ionic/angular';
import { StateService } from 'src/app/services/state.service';
import { LocalService } from 'src/app/services/local.service';
import { CapacitorHttp, HttpResponse } from '@capacitor/core';
import { Browser } from '@capacitor/browser';
import { ConfigService } from 'src/app/services/config.service';

@Component({
  selector: 'app-successful',
  templateUrl: 'successful.page.html',
  styleUrls: ['successful.page.scss']
})
export class SuccessfulComponent implements OnInit {

  quote: any;
  quotedetail: any;
  test: any;

  content: any;
  order: any;
  coverarray: any;

  pdfpage: boolean = true;
  imagefile: any;
  sumarr: any;
  arraylength: number = 0;
  isdownloaded: boolean = false;
  loading: boolean = false;
  isloading: boolean = false;
  objtoshow={};

  request:any='';
  requeststring:any=''

  Response:any;

  constructor(private router: Router,
    private quoteService: QuoteService, private config:ConfigService, private state: StateService, private localService: LocalService, private componentService: ComponentService, private platform: Platform, private storageService: StorageService) {
    this.setquote();

    this.componentService.isquoteschanged.subscribe((change: boolean) => {
      if (change) {
        this.setquote()
      }
    })
    this.coverarray = this.quote.covers;
    
    this.arraylength = this.coverarray.length;

    this.quotedetail = localStorage.getItem('details');
    localStorage.setItem('details', '')
    this.test = this.storageService.get('array');

    this.platform.backButton.subscribeWithPriority(9999,()=>{
      this.router.navigateByUrl('tabs/tab1/quotes');

    })
      this.componentService.isquoteschanged.next(true);


    this.componentService.generatecanvas.subscribe((value) => {
      if (value) {
        this.isloading = true;
        setTimeout(() => {


          this.canvas2();

        }, 1000)
      }
      this.componentService.generatecanvas.next(false)
    })


  }

  ngOnInit(): void {

  }


  async canvas2() {

    setTimeout(() => {
    }, 3000)

   

    const captureElement = document.getElementById("PrintInvoice");
    html2canvas(captureElement, {
      scale: 1,
      useCORS: false,
      imageTimeout: 20000
    }).then(async (canvas: any) => {

      const imageData = canvas.toDataURL("application/pdf");
      this.imagefile = imageData;

      console.log(this.imagefile)

      let permission = Filesystem.checkPermissions()
      if ((await permission).publicStorage !== 'granted') {
        await Filesystem.requestPermissions;
      }

      const fileName = new Date().getTime() + '.png';
      // 
// 

    }
    );
    setTimeout(() => {
      this.isloading = false;
    }, 3000)
  }

  share() {
    if (!this.isloading) {
      SocialSharing.share(this.quote.plan + ' Invoice', '', this.imagefile, '').then(() => {
        this.loading = false;
      }).catch((error: any) => {
        console.log(error)

      });

    }

  }


  logoutbyapi(){
    
  }

  setquote() {
    if (localStorage.getItem('quoteid') == 'Empty') {
      this.quote = this.quoteService.quoteObject;
      this.sumarr = this.quote.sum;
    }
    else {
      
       // when redirected from dashboard

      let id = localStorage.getItem('quoteid');

      let arr = JSON.parse(this.localService.decrypt(localStorage.getItem('quotearray')));
      

      if (arr !== null) {
        this.quote = arr.filter((x: any) => {
          return x.id == id;
        })
      }

      this.quote = this.quote[0];
      this.sumarr = (this.quote.sum);
    }
  }

  home() {
    this.componentService.isquoteschanged.next(true);
    this.state.customer.firstname = '';
    this.state.customer.middlename = '';
    this.state.customer.lastname = '';
    this.state.customer.mobile = '';
    this.state.customer.email = '';

    this.router.navigateByUrl('tabs/tab1/quotes');
    this.componentService.quotecreated.next(true)
  }

  async buy() {
    const planNameParts = this.quote.plan.split(' ');
    console.log(planNameParts)
  
    if (planNameParts.length < 2) {
      console.error('Invalid plan name:', this.quote.plan);
      return;
    }
  
    const planIdentifier = `${planNameParts[0]} ${planNameParts[1]}`.toLowerCase();
  
    if (planIdentifier === 'activ health') {
      await this.buyForActivHealth();
    } else if (planIdentifier === 'activ one') {
      await this.buyForActivOne();
    } else {
      console.error('Unknown plan name:', this.quote.plan);
    }
  }
  
  async buyForActivHealth() {  

    // Split the plan name into productName and planName
    const planParts = this.quote.plan.split(' ');
    let productName, planName;

    if (planParts.includes('Plus')) {
        productName = planParts.slice(0, 3).join(' '); // "Activ Health Plus"
        planName = planParts.slice(4).join(' '); // "Essential" or "Enhanced"
    } else {
        productName = planParts.slice(0, 2).join(' '); // "Activ Health"
        planName = planParts.slice(3).join(' '); // "Essential" or "Enhanced"
    }

    // Remove +91 prefix from mobile if it exists
    const mobile = this.quote.mobile?.replace(/^\+91/, '');
    const agentMobile = this.quote.agentmobile?.replace(/^\+91/, '');
    
    let age = "";
    let gender = "";
    
       if (this.quote.policytype === 'FamilyFloater') {
      const membersList = this.quote.memberstring.split(',').map(member => member.trim());
      const selfIndex = membersList.findIndex(member => member.toLowerCase() === 'self');

      function convertSumInsured(sum) {
        const mapping = {
          'Thousand': 1000,
          'Lakhs': 1000000,
          'Lakh': 100000,
          'Million': 1000000,
          'Crore': 10000000,
        };
  
        const [value, unit] = sum?.split(' ');
        if (!value || !unit || !mapping[unit]) {
          console.error(`Invalid sum insured format: ${sum}`);
          return NaN; // Return NaN to indicate error
        }
        return parseInt(value) * mapping[unit];
      }
  
      }
      
    if (this.quote.policytype === 'Multi Individual') {
      const selfMember = this.quote.sum.find(member => member.relation.toLowerCase() === 'self');
      
      if (selfMember) {
        age = selfMember.age.toString();
        gender = selfMember.gender;
      }
    }

    // Common proposerDetails fields
    const proposerDetails = {
      "pincode": this.quote.pincode,
      "agentid": '5100003',
      "address": this.quote.address,
      "email": this.quote.email,
      "policytype": this.quote.policytype,
      "mobile": mobile,
      "gst": this.quote.gst,
      "premium": this.quote.premium,
      "finalpremium": this.quote.finalpremium,
      "agentmobile": agentMobile,
      "agentname": this.quote.agentname,
      "name": this.quote.name,
      "productName": productName,
      "planName": planName,
      "tenure": this.quote.tenure,
      "memberstring": this.quote.memberstring,
      "age": age,
      "gender": gender,
      'roomtype':this.quote.roomtype,    };

    let data;

    if (this.quote.policytype === 'FamilyFloater') {

      data = {
        proposerDetails: {
          ...proposerDetails,
          "sum": this.quote.sum  // Converted sum insured
        },
        Members: this.quote.floaterMember.map((member, index) => ({
          "age": member.age.toString(),
          "relation": member.relation,
          "gender": member.gender,
          "covers": member.covers.map(cover => ({
            "id": cover.id,
            "name": cover.name,
            "premium": cover.premium,
            "CoverCode": cover.CoverCode || ""
            ,"OptionalSI":cover.OptionalSI
          ,"riskClass":cover.riskClass || ""

          }))
        }))
      };
    } else if (this.quote.policytype === 'Multi Individual') {
      data = {
        proposerDetails,
        Members: this.quote.sum
        
      };
    }

    const options = {

      url: this.config.seller,

      headers: {
        'Content-Type': 'application/json',
        'Cookie': 'name=value; JSESSIONID=keyhz1TNosoHLqZMZGgdew77'
      },
      data
    };

    try {
      this.request=options;
      
      const response: HttpResponse = await CapacitorHttp.post(options);
      

      const redirectUrl = response.data['REDIRECT-URL'];
      if (redirectUrl) {
        // window.open(redirectUrl, '_blank');
        Browser.open({ url: redirectUrl })

      }
    } catch (error) {
      console.error('Error:', error);
    }
}

back(){
  history.back();
}

async buyForActivOne() {  

  console.log(this.quote,'<<<<<<<<<<<<<<<< quote')
  // Split the plan name into productName and planName
  const planParts = this.quote.plan.split(' ');
  let productName, planName;

  if (planParts.includes('Plus')) {
      productName = planParts.slice(0, 3).join(' '); // "Activ One"
      planName = planParts.slice(4).join(' '); // "Essential" or "Enhanced"
  } else {
      productName = planParts.slice(0, 2).join(' '); // "Activ One"
      planName = planParts.slice(2).join(' '); // "VIP"
  }

  // Remove +91 prefix from mobile if it exists
  const mobile = this.quote.mobile?.replace(/^\+91/, '');
  const agentMobile = this.quote.agentmobile?.replace(/^\+91/, '');
  
  let age = "";
  let gender = "";
  
  if (this.quote.policytype === 'FamilyFloater' || this.quote.policytype === 'Family Floater') {
    const membersList = this.quote.memberstring.split(',').map(member => member.trim());
    const selfIndex = membersList.findIndex(member => member.toLowerCase() === 'self');
    
    if (selfIndex !== -1) {
      age = this.quote.floaterMember[selfIndex].age.toString();
      gender = this.quote.floaterMember[selfIndex].gender;
    }
  }

  // Check for self relation in Multi Individual
  if (this.quote.policytype === 'Multi Individual' || this.quote.policytype === 'Multi-Individual') {
    const selfMember = this.quote.sum.find(member => member.relation.toLowerCase() === 'Self');
    
    if (selfMember) {
      age = selfMember.age.toString();
      gender = selfMember.gender;
    }
  }

  // Common proposerDetails fields
  let proposerDetails = {
    "pincode": this.quote.pincode,
    "agentid": '5100003',
    "address": this.quote.address,
    "email": this.quote.email,
    "policytype": this.quote.policytype,
    "mobile": mobile,
    "gst": this.quote.gst,
    "premium": this.quote.premium,
    "finalpremium": this.quote.finalpremium,
    "agentmobile": agentMobile,
    "agentname": this.quote.agentname,
    "name": this.quote.name,    
    "productName": productName,
    "planName": planName,
    'roomtype':this.quote.roomtype,
    "tenure": this.quote.tenure,
    "memberstring": this.quote.memberstring,
    "age": age,
    "gender": 'M'
  };

  let data;

  if (this.quote.policytype === 'FamilyFloater' || this.quote.policytype === 'Family Floater'  ) {
    // const membersList = this.quote.memberstring.split(',').map(member => member.trim());

    data = {
      proposerDetails: {
        ...proposerDetails,
        "sum": this.quote.sum // Converted sum insured
      },
      Members: this.quote.floaterMember
      .map((member, index) => ({
        "age": member.age.toString(),
        "relation": member.relation,
        "gender": 'M',
        ASTHMA:member.ASTHMA,
        HYPTN:member.HYPTN,
        HYPRLIP:member.HYPRLIP,
        DIABT:member.DIABT,
        PTCA:member.PTCA,
        COPD:member.COPD,
        HBMI:member.HBMI,

        "covers": member.covers.map(cover => ({
          "id": cover.id,
          "name": cover.name,
          "premium": cover.premium,
          "CoverCode": cover.CoverCode || ""
          ,"OptionalSI":cover.OptionalSI
          ,"riskClass":cover.riskClass || ""
        }))
      }))
    };
  } else if (this.quote.policytype === 'Multi Individual' || this.quote.policytype === 'Multi-Individual' ) {
    data = {
      proposerDetails,
      "Members":this.quote.sum,
    };
  }

  const options = {

    url: this.config.seller,

    headers: {
      'Content-Type': 'application/json',
      'Cookie': 'name=value; JSESSIONID=keyhz1TNosoHLqZMZGgdew77'
    },
    data
  };

  try {
    
    this.request=options;
    this.objtoshow=Object.values(options);

    
    const response: HttpResponse = await CapacitorHttp.post(options);
    

    const redirectUrl = response.data['REDIRECT-URL'];
    this.Response=redirectUrl;
    this.requeststring=JSON.stringify(this.request)
    if (redirectUrl) {
      // window.open(redirectUrl, '_blank');
      Browser.open({ url: redirectUrl })
    }
  } catch (error) {
    console.error('Error:', error);
  }
}

}
