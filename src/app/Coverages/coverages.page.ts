import { Component, OnInit, OnDestroy } from '@angular/core';
  import { Router } from '@angular/router';
  import { SumService } from 'src/app/services/sum.service';
  import { InfoService } from 'src/app/services/activehealth/info.service';
  import { DataService } from 'src/app/services/activehealth/data.service';
  import { Platform, ToastController } from '@ionic/angular';
  import { FormControl, FormGroup, FormBuilder, Validators } from '@angular/forms';
  import { PincodeService } from 'src/app/services/pincode.service';
  import { HospitalcashService } from 'src/app/services/activehealth/hospitalcash.service';
  import { AbhiService } from 'src/app/services/activehealth/abhi.service';
  import { CancerDataService } from 'src/app/services/activehealth/cancer.service';
  import { QuoteService } from 'src/app/services/activehealth/quote.service';
  import { BehaviorSubject} from 'rxjs';
  import { ComponentService } from 'src/app/services/component.service';
  import { ModelService } from 'src/app/services/model.service';
  import { LocalizedString } from '@angular/compiler';
  import { LocalService } from 'src/app/services/local.service';
  import { StateService } from 'src/app/services/state.service';
  
  @Component({
    selector: 'app-coverages',
    templateUrl: 'coverages.page.html',
    styleUrls: ['coverages.page.scss']
  })
  export class CoveragesComponent implements OnInit {
  // 
    premiumshow: number = 0;              // this value is used to show on screen
    premiumvalue: number = 0;
    premiumaftermemberselection: any = '';
    premiumafterdiesease: any = '';
    masterpremium: number = 0;
    basicpremium: any;
    deleteselected: boolean = false;
    quotearray: any[] = [];
    quoteobject: any = {
      'agentid':'',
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
    }
  showmore:boolean=false;
  
    class:number=1;
  
    inputEnabled: boolean = true;
  
    gst: any;
    premiumbeforegst: any;
  
    showloader: boolean = false;
    emptyageerror: boolean = false;
    adultcount: number = 0;
    onlythreekidserror: boolean = false;
  
    subPlan: any;
    Detail: boolean = false;
    sum: any = 'sI_1000000';
    sumindigits = '1000000'
    sumtoshow: string = '10 Lakh';
    sumtoshowfloater='10 Lakh'
    tenure: any = '1 Year';
    tenureno: any = '';
    policyType: any = '';
    familyFloater: any = '';
    membersString: any = '';
    members: any = 'individual';
  
    sons: any[] = [];
    daughters: any[] = [];
    soncounter: number = 0;
    daughtercounter: number = 0;
    kidcounter: number = 0;
    multipremium = {
      'member': '',
      'premium': '',
    }
    multipremiumarray: any[] = [];
  
    showedit: boolean = false;
    tenurechange: boolean = false;
    tenurefactor: number = 1;
    isFloaterValid: boolean = true;
    onememberselected: boolean = false;
    nextpage: boolean = false;
    diffrence: any = undefined;
    premaster: number = 0;
  
    memberspage: boolean = true;
    dieseasepage: boolean = false;
    coverspage: boolean = false;
    memberspageempty: boolean = false;
    master: any;
    plan: any;
    plancode: number = 0;
    platinumEssentialSelected: boolean = false;
    platinumEnhancedSelected: boolean = false;
    platinumPremiereSelected: boolean = false;
    nextClicked: boolean = false;
    addClicked: boolean = false;
  
    dieseasepremium: number = 0;
  
    code: any = {
      'self':
      {
        'pE002': '0',
        'pE003': '0',
        'pE009': '0',
        'pE010': '0',
      },
      'spouse':
      {
        'pE002': '0',
        'pE003': '0',
        'pE009': '0',
        'pE010': '0',
      },
      'father':
      {
        'pE002': '0',
        'pE003': '0',
        'pE009': '0',
        'pE010': '0',
      },
      'mother':
      {
        'pE002': '0',
        'pE003': '0',
        'pE009': '0',
        'pE010': '0',
      },
      'fatherinlaw':
      {
        'pE002': '0',
        'pE003': '0',
        'pE009': '0',
        'pE010': '0',
      },
      'motherinlaw':
      {
        'pE002': '0',
        'pE003': '0',
        'pE009': '0',
        'pE010': '0',
      },
      'brother':
      {
        'pE002': '0',
        'pE003': '0',
        'pE009': '0',
        'pE010': '0',
      },
      'sister':
      {
        'pE002': '0',
        'pE003': '0',
        'pE009': '0',
        'pE010': '0',
      }
  
    }
  
    abhiprotectselected: boolean = false;
    abhiPremiumTotal: number = 0;
    personalaccidentselected: boolean = false;
    criticalillnessselected: boolean = false;
    internationalcoverageselected: boolean = false;
    hospitalcashselected: boolean = false;
    hCSI: number = 2000;
    hospitalCashPremium: number = 0;
    futuresecureselected: boolean = false;
    futureSecurePremium: number = 0;
    cancerhospitalizationselected: boolean = false;
    cancerHospitalizationPremium: number = 0;
  
    vaccinecoverselected: boolean = false;
    vaccineCoverPremium: number = 0;
    opdPremium:number=0;
  
    teleopdselected: boolean = false;
    teleopdPremium: number = 0;
  
    internationalCoveragePremium: number = 0;
  
    personalAccidentPremium: number = 0;
    criticalIllnessPremium: number = 0;
  
    noselectederror: boolean = false;
    pincode: any = '';
    pincodeerror: boolean = false;
    zone: any = 'ZONE 1';
    zonefactor: any;
    roomtype: any;
    roomfactor: number = 1;
    roomtypechange: boolean = false;
    roomtypestring: any = 'single';
    chornic: any = 'NCHR'
    dieseasecounter: number = 0;
    criticalillnessfactor: number = 1;
  
    isPAdefault:boolean=false;
    isPAmandatory:boolean=false;
    isPAdefaultcalled:boolean=false;
    isCHBmandatory:boolean=false;
    isAbhimandatory:boolean=false;
    modelarray: any;
    self: any;
    object: any = {
    }
    selectatleasttwomembers: boolean = false;
    isPlus:boolean=false;
    isPort:boolean=false;
  
    coverArray: any = [
      {
        'id': 1,
        'name': 'Room Type Cover',
        'selected': true
        , 'img': 'assets/images/compassion.png',
        'premium': ''
        ,'iterate':false,
        "CoverCode": 'RRTO',
      },
      {
        'id': 2,
        'name': 'ABHI Protect ADD-On',
        'selected': false
        , 'img': 'assets/images/compassion.png'
        , 'premium': ''
        ,'iterate':false,
        "CoverCode": 'ABPRO',
      },
      {
        'id': 3,
        'name': 'Personal Accident Cover',
        'selected': false
        , 'img': 'assets/images/personal-accident-cover.png'
        , 'premium': ''
        ,'iterate':false,
        "CoverCode": 'PA',
  
      },
      {
        'id': 4,
        'name': 'Critical Illness Cover',
        'selected': false
        , 'img': 'assets/images/critical-illness-cover.png'
        , 'premium': ''
        ,'iterate':false,
        "CoverCode": 'AHCI',
  
      },
      {
        'id': 5,
        'name': 'International Coverage for Major Illness ',
        'selected': false
        , 'img': 'assets/images/international_coverage.png'
        , 'premium': ''
        ,'iterate':false,
        "CoverCode": 'AHIC',
  
      },
      {
        'id': 6,
        'name': 'Hospital Daily Cash Benefit',
        'selected': false
        , 'img': 'assets/images/super-credit.png'
        , 'premium': ''
        ,'iterate':false,
        "CoverCode": 'AHHCB',
  
      },
      {
        'id': 7,
        'iterate':false
      },
      {
        'id': 8,
        'name': 'Future Secure',
        'selected': false
        , 'img': 'assets/images/future_secure.png'
        , 'premium': ''
        ,'iterate':false,
        "CoverCode": 'FTSE',
  
      },
      {
        'id': 9,
        'name': 'Cancer Hospitelization Booster',
        'selected': false
        , 'img': 'assets/images/cancer_hospital_booster.png'
        , 'premium': ''
        ,'iterate':false,
        "CoverCode": 'CHB',
  
      },
      {
        'id': 10,
        'name': 'Vaccine Cover',
        'selected': false
        , 'img': 'assets/images/vaccine_cover.png'
        , 'premium': ''
        ,'iterate':false,
        "CoverCode": 'RVCV',
  
      },
      {
        'id': 11,
        'name': 'Tele-OPD consultation',
        'selected': false
        , 'img': 'assets/images/tele_opd.png'
        , 'premium': ''
        ,'iterate':false,
        "CoverCode": 'TOPD',
  
      },
      {
        'id': 12,
        'name': 'Waiver of Copay',
        'selected': false
        , 'img': 'assets/images/tele_opd.png'
        , 'premium': ''
        ,'iterate':false,
        "CoverCode": 'COP',
  
      },
      {
        'id': 13,
        'name': 'OPD',
        'selected': false
        , 'img': 'assets/images/tele_opd.png'
        , 'premium': ''
        ,'iterate':false,
        "CoverCode": 'AHOPD',
  
      },
  
  
    ]
      ageArray: any[] = [
      { 'value': 18, 'string': '18 Year' },
      { 'value': 19, 'string': '19 Year' },
      { 'value': 20, 'string': '20 Year' },
      { 'value': 21, 'string': '21 Year' },
      { 'value': 22, 'string': '22 Year' },
      { 'value': 23, 'string': '23 Year' },
      { 'value': 24, 'string': '24 Year' },
      { 'value': 25, 'string': '25 Year' },
      { 'value': 26, 'string': '26 Year' },
      { 'value': 27, 'string': '27 Year' },
      { 'value': 28, 'string': '28  Year' },
      { 'value': 29, 'string': '29  Year' },
      { 'value': 30, 'string': '30  Year' },
      { 'value': 31, 'string': '31  Year' },
      { 'value': 32, 'string': '32  Year' },
      { 'value': 33, 'string': '33  Year' },
      { 'value': 34, 'string': '34  Year' },
      { 'value': 35, 'string': '35  Year' },
      { 'value': 36, 'string': '36  Year' },
      { 'value': 37, 'string': '37  Year' },
      { 'value': 38, 'string': '38  Year' },
      { 'value': 39, 'string': ' 39 Year' },
      { 'value': 40, 'string': '40  Year' },
      { 'value': 41, 'string': '41  Year' },
      { 'value': 42, 'string': '42  Year' },
      { 'value': 43, 'string': '43  Year' },
      { 'value': 44, 'string': '44  Year' },
      { 'value': 45, 'string': '45  Year' },
      { 'value': 46, 'string': '46  Year' },
      { 'value': 47, 'string': '47  Year' },
      { 'value': 48, 'string': '48  Year' },
      { 'value': 49, 'string': '49  Year' },
      { 'value': 50, 'string': '50  Year' },
      { 'value': 51, 'string': '51  Year' },
      { 'value': 52, 'string': '52  Year' },
      { 'value': 53, 'string': '53  Year' },
      { 'value': 54, 'string': '54  Year' },
      { 'value': 55, 'string': '55  Year' },
      { 'value': 56, 'string': '56  Year' },
      { 'value': 57, 'string': '57  Year' },
      { 'value': 58, 'string': '58  Year' },
      { 'value': 59, 'string': '59  Year' },
      { 'value': 60, 'string': '60  Year' },
      { 'value': 61, 'string': '61  Year' },
      { 'value': 62, 'string': '62  Year' },
      { 'value': 63, 'string': '63  Year' },
      { 'value': 64, 'string': '64  Year' },
      { 'value': 65, 'string': '65  Year' },
      { 'value': 66, 'string': '66  Year' },
      { 'value': 67, 'string': '67  Year' },
      { 'value': 68, 'string': '68  Year' },
      { 'value': 69, 'string': '69  Year' },
      { 'value': 70, 'string': '70  Year' },
      { 'value': 71, 'string': '71  Year' },
      { 'value': 72, 'string': '72  Year' },
      { 'value': 73, 'string': '73  Year' },
      { 'value': 74, 'string': '74  Year' },
      { 'value': 75, 'string': '75  Year' },
      { 'value': 76, 'string': '76  Year' },
      { 'value': 77, 'string': '77  Year' },
      { 'value': 78, 'string': '78  Year' },
      { 'value': 79, 'string': '79  Year' },
      { 'value': 80, 'string': '80  Year' },
      { 'value': 81, 'string': '81  Year' },
      { 'value': 82, 'string': '82  Year' },
      { 'value': 83, 'string': '83  Year' },
      { 'value': 84, 'string': '84  Year' },
      { 'value': 85, 'string': '85  Year' },
      { 'value': 86, 'string': '86  Year' },
      { 'value': 87, 'string': '87  Year' },
      { 'value': 88, 'string': '88  Year' },
      { 'value': 89, 'string': '89  Year' },
      { 'value': 90, 'string': '90  Year' },
      { 'value': 91, 'string': '91  Year' },
      { 'value': 92, 'string': '92  Year' },
      { 'value': 93, 'string': '93  Year' },
      { 'value': 94, 'string': '94  Year' },
      { 'value': 95, 'string': '95  Year' },
      { 'value': 96, 'string': '96  Year' },
      { 'value': 97, 'string': '97  Year' },
      { 'value': 98, 'string': '98  Year' },
      { 'value': 99, 'string': '99  Year' },
    ]
    ageArray2: any[] = [
      { 'value': 18, 'string': '18 Year' },
      { 'value': 19, 'string': '19 Year' },
      { 'value': 20, 'string': '20 Year' },
      { 'value': 21, 'string': '21 Year' },
      { 'value': 22, 'string': '22 Year' },
      { 'value': 23, 'string': '23 Year' },
      { 'value': 24, 'string': '24 Year' },
      { 'value': 25, 'string': '25 Year' },
      { 'value': 26, 'string': '26 Year' },
      { 'value': 27, 'string': '27 Year' },
      { 'value': 28, 'string': '28  Year' },
      { 'value': 29, 'string': '29  Year' },
      { 'value': 30, 'string': '30  Year' },
      { 'value': 31, 'string': '31  Year' },
      { 'value': 32, 'string': '32  Year' },
      { 'value': 33, 'string': '33  Year' },
      { 'value': 34, 'string': '34  Year' },
      { 'value': 35, 'string': '35  Year' },
      { 'value': 36, 'string': '36  Year' },
      { 'value': 37, 'string': '37  Year' },
      { 'value': 38, 'string': '38  Year' },
      { 'value': 39, 'string': '39 Year' },
      { 'value': 40, 'string': '40  Year' },
      { 'value': 41, 'string': '41  Year' },
      { 'value': 42, 'string': '42  Year' },
      { 'value': 43, 'string': '43  Year' },
      { 'value': 44, 'string': '44  Year' },
      { 'value': 45, 'string': '45  Year' },
      { 'value': 46, 'string': '46  Year' },
      { 'value': 47, 'string': '47  Year' },
      { 'value': 48, 'string': '48  Year' },
      { 'value': 49, 'string': '49  Year' },
      { 'value': 50, 'string': '50  Year' },
      { 'value': 51, 'string': '51  Year' },
      { 'value': 52, 'string': '52  Year' },
      { 'value': 53, 'string': '53  Year' },
      { 'value': 54, 'string': '54  Year' },
      { 'value': 55, 'string': '55  Year' },
      { 'value': 56, 'string': '56  Year' },
      { 'value': 57, 'string': '57  Year' },
      { 'value': 58, 'string': '58  Year' },
      { 'value': 59, 'string': '59  Year' },
      { 'value': 60, 'string': '60  Year' },
      { 'value': 61, 'string': '61  Year' },
      { 'value': 62, 'string': '62  Year' },
      { 'value': 63, 'string': '63  Year' },
      { 'value': 64, 'string': '64  Year' },
      { 'value': 65, 'string': '65  Year' },
      { 'value': 66, 'string': '66  Year' },
      { 'value': 67, 'string': '67  Year' },
      { 'value': 68, 'string': '68  Year' },
      { 'value': 69, 'string': '69  Year' },
      { 'value': 70, 'string': '70  Year' },
      { 'value': 71, 'string': '71  Year' },
      { 'value': 72, 'string': '72  Year' },
      { 'value': 73, 'string': '73  Year' },
      { 'value': 74, 'string': '74  Year' },
      { 'value': 75, 'string': '75  Year' },
      { 'value': 76, 'string': '76  Year' },
      { 'value': 77, 'string': '77  Year' },
      { 'value': 78, 'string': '78  Year' },
      { 'value': 79, 'string': '79  Year' },
      { 'value': 80, 'string': '80  Year' },
      { 'value': 81, 'string': '81  Year' },
      { 'value': 82, 'string': '82  Year' },
      { 'value': 83, 'string': '83  Year' },
      { 'value': 84, 'string': '84  Year' },
      { 'value': 85, 'string': '85  Year' },
      { 'value': 86, 'string': '86  Year' },
      { 'value': 87, 'string': '87  Year' },
      { 'value': 88, 'string': '88  Year' },
      { 'value': 89, 'string': '89  Year' },
      { 'value': 90, 'string': '90  Year' },
      { 'value': 91, 'string': '91  Year' },
      { 'value': 92, 'string': '92  Year' },
      { 'value': 93, 'string': '93  Year' },
      { 'value': 94, 'string': '94  Year' },
      { 'value': 95, 'string': '95  Year' },
      { 'value': 96, 'string': '96  Year' },
      { 'value': 97, 'string': '97  Year' },
      { 'value': 98, 'string': '98  Year' },
      { 'value': 99, 'string': '99  Year' },
    ]
    ageArray3: any[] = [
      { 'value': 1, 'string': 'Less than 1 year' },
      { 'value': 2, 'string': '2 Year' },
      { 'value': 3, 'string': '3 Year' },
      { 'value': 4, 'string': '4 Year' },
      { 'value': 5, 'string': '5 Year' },
      { 'value': 6, 'string': '6 Year' },
      { 'value': 7, 'string': '7 Year' },
      { 'value': 8, 'string': '8 Year' },
      { 'value': 9, 'string': '9 Year' },
      { 'value': 10, 'string': '10 Year' },
      { 'value': 11, 'string': '11 Year' },
      { 'value': 12, 'string': '12 Year' },
      { 'value': 13, 'string': '13 Year' },
      { 'value': 14, 'string': '14 Year' },
      { 'value': 15, 'string': '15 Year' },
      { 'value': 16, 'string': '16 Year' },
      { 'value': 17, 'string': '17 Year' },
      { 'value': 18, 'string': '18 Year' },
      { 'value': 19, 'string': '19 Year' },
      { 'value': 20, 'string': '20 Year' },
      { 'value': 21, 'string': '21 Year' },
      { 'value': 22, 'string': '22 Year' },
      { 'value': 23, 'string': '23 Year' },
      { 'value': 24, 'string': '24 Year' },
      { 'value': 25, 'string': '25 Year' },
      { 'value': 26, 'string': '26 Year' },
      { 'value': 27, 'string': '27 Year' },
      { 'value': 28, 'string': '28  Year' },
      { 'value': 29, 'string': '29  Year' },
      { 'value': 30, 'string': '30  Year' },
      { 'value': 31, 'string': '31  Year' },
      { 'value': 32, 'string': '32  Year' },
      { 'value': 33, 'string': '33  Year' },
      { 'value': 34, 'string': '34  Year' },
      { 'value': 35, 'string': '35  Year' },
      { 'value': 36, 'string': '36  Year' },
      { 'value': 37, 'string': '37  Year' },
      { 'value': 38, 'string': '38  Year' },
      { 'value': 39, 'string': '39 Year' },
      { 'value': 40, 'string': '40  Year' },
      { 'value': 41, 'string': '41  Year' },
      { 'value': 42, 'string': '42  Year' },
      { 'value': 43, 'string': '43  Year' },
      { 'value': 44, 'string': '44  Year' },
      { 'value': 45, 'string': '45  Year' },
      { 'value': 46, 'string': '46  Year' },
      { 'value': 47, 'string': '47  Year' },
      { 'value': 48, 'string': '48  Year' },
      { 'value': 49, 'string': '49  Year' },
      { 'value': 50, 'string': '50  Year' },
      { 'value': 51, 'string': '51  Year' },
      { 'value': 52, 'string': '52  Year' },
      { 'value': 53, 'string': '53  Year' },
      { 'value': 54, 'string': '54  Year' },
      { 'value': 55, 'string': '55  Year' },
      { 'value': 56, 'string': '56  Year' },
      { 'value': 57, 'string': '57  Year' },
      { 'value': 58, 'string': '58  Year' },
      { 'value': 59, 'string': '59  Year' },
      { 'value': 60, 'string': '60  Year' },
      { 'value': 61, 'string': '61  Year' },
      { 'value': 62, 'string': '62  Year' },
      { 'value': 63, 'string': '63  Year' },
      { 'value': 64, 'string': '64  Year' },
      { 'value': 65, 'string': '65  Year' },
      { 'value': 66, 'string': '66  Year' },
      { 'value': 67, 'string': '67  Year' },
      { 'value': 68, 'string': '68  Year' },
      { 'value': 69, 'string': '69  Year' },
      { 'value': 70, 'string': '70  Year' },
      { 'value': 71, 'string': '71  Year' },
      { 'value': 72, 'string': '72  Year' },
      { 'value': 73, 'string': '73  Year' },
      { 'value': 74, 'string': '74  Year' },
      { 'value': 75, 'string': '75  Year' },
      { 'value': 76, 'string': '76  Year' },
      { 'value': 77, 'string': '77  Year' },
      { 'value': 78, 'string': '78  Year' },
      { 'value': 79, 'string': '79  Year' },
      { 'value': 80, 'string': '80  Year' },
      { 'value': 81, 'string': '81  Year' },
      { 'value': 82, 'string': '82  Year' },
      { 'value': 83, 'string': '83  Year' },
      { 'value': 84, 'string': '84  Year' },
      { 'value': 85, 'string': '85  Year' },
      { 'value': 86, 'string': '86  Year' },
      { 'value': 87, 'string': '87  Year' },
      { 'value': 88, 'string': '88  Year' },
      { 'value': 89, 'string': '89  Year' },
      { 'value': 90, 'string': '90  Year' },
      { 'value': 91, 'string': '91  Year' },
      { 'value': 92, 'string': '92  Year' },
      { 'value': 93, 'string': '93  Year' },
      { 'value': 94, 'string': '94  Year' },
      { 'value': 95, 'string': '95  Year' },
      { 'value': 96, 'string': '96  Year' },
      { 'value': 97, 'string': '97  Year' },
      { 'value': 98, 'string': '98  Year' },
      { 'value': 99, 'string': '99  Year' },
    ]
    maxageinselfandspouse: number = 18;
    shownote: boolean = false;
    public dataObsevable: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(null);
    waiverPremiumTotal: number;
    data4: any;
    name: any;
    mobile: any;
    public form: FormGroup;
  
    platformarray=[];
    platformtype='';
    loading:boolean=false;
    coverArrayCopy: any;
  
    RiskArray:any[]=[
      {
        "ID": 1,
        "Nature_Of_Duty": "ACCOUNTANT",
        "Risk_class": 1
      },
      
      {
        "ID": 3,
        "Nature_Of_Duty": "ACTUARY",
        "Risk_class": 1
      },
      {
        "ID": 8,
        "Nature_Of_Duty": "ACUPUNCTURIST",
        "Risk_class": 1
      },
      {
        "ID": 9,
        "Nature_Of_Duty": "ADMINISTRATIVE WORKER",
        "Risk_class": 1
      },
     
      {
        "ID": 12,
        "Nature_Of_Duty": "ADVERTISING AGENT",
        "Risk_class": 1
      },
      {
        "ID": 13,
        "Nature_Of_Duty": "ADVOCATE/LAWYER",
        "Risk_class": 1
      },
      {
        "ID": 14,
        "Nature_Of_Duty": "AERONAUTICAL ENGINEER",
        "Risk_class": 1
      },
      {
        "ID": 15,
        "Nature_Of_Duty": "Agents-Others",
        "Risk_class": 1
      },
      {
        "ID": 16,
        "Nature_Of_Duty": "Agricultural Administration",
        "Risk_class": 1
      },
      {
        "ID": 17,
        "Nature_Of_Duty": "Agricultural and Horticultural Workers",
        "Risk_class": 3
      },
      {
        "ID": 18,
        "Nature_Of_Duty": "Agricultural Others",
        "Risk_class": 3
      },
      {
        "ID": 19,
        "Nature_Of_Duty": "AGRICULTURAL WORKER / LABOURER",
        "Risk_class": 3
      },
      {
        "ID": 20,
        "Nature_Of_Duty": "AGRICULTURIST/ LAND OWNER",
        "Risk_class": 1
      },
      
      {
        "ID": 22,
        "Nature_Of_Duty": "Air Traffic Control",
        "Risk_class": 1
      },
      {
        "ID": 23,
        "Nature_Of_Duty": "AIR TRAFFIC CONTROLLER",
        "Risk_class": 1
      },
      {
        "ID": 25,
        "Nature_Of_Duty": "AIRCRAFT GROUND CREW",
        "Risk_class": 1
      },
      {
        "ID": 26,
        "Nature_Of_Duty": "AIRCRAFT TECHNICIANS",
        "Risk_class": 2
      },
      {
        "ID": 27,
        "Nature_Of_Duty": "Aircraft-Others",
        "Risk_class": 1
      },
      {
        "ID": 28,
        "Nature_Of_Duty": "Aircraft-Worker",
        "Risk_class": 2
      },
      {
        "ID": 29,
        "Nature_Of_Duty": "AIRPORT SERVICE STAFF / MANAGEMENT",
        "Risk_class": 1
      },
      {
        "ID": 30,
        "Nature_Of_Duty": "Alcohol Production-Others",
        "Risk_class": 2
      },
      {
        "ID": 31,
        "Nature_Of_Duty": "Alcohol Production-Workers",
        "Risk_class": 3
      },
      {
        "ID": 32,
        "Nature_Of_Duty": "AMBULANCE ATTENDANT",
        "Risk_class": 2
      },
      {
        "ID": 33,
        "Nature_Of_Duty": "ANAESTHETIST",
        "Risk_class": 1
      },
      {
        "ID": 34,
        "Nature_Of_Duty": "Animal Handlers and Breeders",
        "Risk_class": 3
      },
      {
        "ID": 35,
        "Nature_Of_Duty": "Animal Trainers",
        "Risk_class": 3
      },
      {
        "ID": 37,
        "Nature_Of_Duty": "ANIMATOR / CARTOONIST",
        "Risk_class": 1
      },
      {
        "ID": 38,
        "Nature_Of_Duty": "ANNOUNCER - Radio / Television",
        "Risk_class": 1
      },
      {
        "ID": 39,
        "Nature_Of_Duty": "ARCHAEOLOGIST",
        "Risk_class": 1
      },
      {
        "ID": 40,
        "Nature_Of_Duty": "ARCHITECT",
        "Risk_class": 1
      },
      
      
      {
        "ID": 44,
        "Nature_Of_Duty": "ART TEACHER",
        "Risk_class": 1
      },
      {
        "ID": 45,
        "Nature_Of_Duty": "ARTIST",
        "Risk_class": 1
      },
      {
        "ID": 46,
        "Nature_Of_Duty": "Asbestos Worker",
        "Risk_class": 4
      },
      
      {
        "ID": 48,
        "Nature_Of_Duty": "ASSESSOR - Insurance",
        "Risk_class": 1
      },
      {
        "ID": 49,
        "Nature_Of_Duty": "Astrologer",
        "Risk_class": 1
      },
      {
        "ID": 50,
        "Nature_Of_Duty": "AUDITOR",
        "Risk_class": 1
      },
      {
        "ID": 51,
        "Nature_Of_Duty": "AUTHOR",
        "Risk_class": 1
      },
      
      {
        "ID": 55,
        "Nature_Of_Duty": "Aviation-Ground Personnel",
        "Risk_class": 2
      },
      
      {
        "ID": 58,
        "Nature_Of_Duty": "BAKER / BAKERY MANAGER",
        "Risk_class": 1
      },
      
      {
        "ID": 60,
        "Nature_Of_Duty": "BANKER",
        "Risk_class": 1
      },
      {
        "ID": 61,
        "Nature_Of_Duty": "BARBER / HAIRDRESSER",
        "Risk_class": 1
      },
      {
        "ID": 62,
        "Nature_Of_Duty": "BARMAN / BARMAID",
        "Risk_class": 1
      },
      {
        "ID": 63,
        "Nature_Of_Duty": "BEAUTICIAN",
        "Risk_class": 1
      },
      {
        "ID": 64,
        "Nature_Of_Duty": "Beauty Treatment",
        "Risk_class": 1
      },
      {
        "ID": 65,
        "Nature_Of_Duty": "Beauty Treatment-Others",
        "Risk_class": 1
      },
      {
        "ID": 66,
        "Nature_Of_Duty": "BEUROCRATS",
        "Risk_class": 1
      },
      {
        "ID": 67,
        "Nature_Of_Duty": "BIOCHEMIST",
        "Risk_class": 1
      },
      {
        "ID": 68,
        "Nature_Of_Duty": "BIOLOGIST",
        "Risk_class": 1
      },
      
      
      {
        "ID": 73,
        "Nature_Of_Duty": "BOTANIST",
        "Risk_class": 1
      },
      {
        "ID": 74,
        "Nature_Of_Duty": "Brick and Tile-Workers",
        "Risk_class": 3
      },
      {
        "ID": 75,
        "Nature_Of_Duty": "BRICKLAYER",
        "Risk_class": 3
      },
      {
        "ID": 76,
        "Nature_Of_Duty": "BROKER - Administrative",
        "Risk_class": 1
      },
      {
        "ID": 77,
        "Nature_Of_Duty": "Builders",
        "Risk_class": 2
      },
      {
        "ID": 78,
        "Nature_Of_Duty": "Building and Construction Workers",
        "Risk_class": 3
      },
      
      
     
      {
        "ID": 82,
        "Nature_Of_Duty": "Building-Technicians and Administrators",
        "Risk_class": 2
      },
      
      {
        "ID": 84,
        "Nature_Of_Duty": "Bureaucrats",
        "Risk_class": 1
      },
      {
        "ID": 85,
        "Nature_Of_Duty": "BUS CONDUCTORS",
        "Risk_class": 2
      },
      {
        "ID": 86,
        "Nature_Of_Duty": "Bus Drivers",
        "Risk_class": 3
      },
      {
        "ID": 87,
        "Nature_Of_Duty": "Bus Guards/cleaner",
        "Risk_class": 2
      },
      {
        "ID": 88,
        "Nature_Of_Duty": "BUSINESS OWNER / MANAGER - Clerical",
        "Risk_class": 1
      },
      {
        "ID": 89,
        "Nature_Of_Duty": "Butcher",
        "Risk_class": 3
      },
      {
        "ID": 90,
        "Nature_Of_Duty": "CAMERAMAN  (no hazardous work)",
        "Risk_class": 1
      },
      
      {
        "ID": 93,
        "Nature_Of_Duty": "Car Exhaust fitter",
        "Risk_class": 3
      },
      {
        "ID": 94,
        "Nature_Of_Duty": "CARDIOLOGIST",
        "Risk_class": 1
      },
      {
        "ID": 95,
        "Nature_Of_Duty": "Cargo Staff-Heavy Goods",
        "Risk_class": 3
      },
      {
        "ID": 96,
        "Nature_Of_Duty": "Cargo-Administration",
        "Risk_class": 1
      },
      {
        "ID": 97,
        "Nature_Of_Duty": "Cargo-Staff",
        "Risk_class": 2
      },
      {
        "ID": 98,
        "Nature_Of_Duty": "CARPENTER",
        "Risk_class": 3
      },
      {
        "ID": 99,
        "Nature_Of_Duty": "CASHIER",
        "Risk_class": 1
      },
      {
        "ID": 100,
        "Nature_Of_Duty": "Casino and Gambling Personnel",
        "Risk_class": 2
      },
      
      {
        "ID": 102,
        "Nature_Of_Duty": "Ceramics Industry-Workers",
        "Risk_class": 3
      },
      {
        "ID": 103,
        "Nature_Of_Duty": "CHAUFFEUR /TOURIST CAR/PRIVATE CAR/COMPANY CAR",
        "Risk_class": 2
      },
      {
        "ID": 104,
        "Nature_Of_Duty": "CHEF / COOK OTHERS",
        "Risk_class": 1
      },
      {
        "ID": 105,
        "Nature_Of_Duty": "CHEMICAL ENGINEER",
        "Risk_class": 2
      },
      {
        "ID": 106,
        "Nature_Of_Duty": "Chemical Industry-research",
        "Risk_class": 2
      },
      {
        "ID": 107,
        "Nature_Of_Duty": "CHEMIST / PHARMACIST",
        "Risk_class": 1
      },
      {
        "ID": 108,
        "Nature_Of_Duty": "CHILDCARE WORKER",
        "Risk_class": 1
      },
      {
        "ID": 109,
        "Nature_Of_Duty": "CHOREOGRAPHER",
        "Risk_class": 1
      },
      
      
      {
        "ID": 112,
        "Nature_Of_Duty": "CIVIL ENGINEER",
        "Risk_class": 1
      },
      {
        "ID": 113,
        "Nature_Of_Duty": "Clergy and Religion",
        "Risk_class": 2
      },
      {
        "ID": 114,
        "Nature_Of_Duty": "CLERK",
        "Risk_class": 1
      },
      
      
      {
        "ID": 117,
        "Nature_Of_Duty": "COASTGUARD",
        "Risk_class": 2
      },
      {
        "ID": 118,
        "Nature_Of_Duty": "Commercial Cleaning-Workers",
        "Risk_class": 2
      },
      {
        "ID": 120,
        "Nature_Of_Duty": "COMPUTER ANALYST / PROGRAMMER / OPERATOR",
        "Risk_class": 1
      },
      
      {
        "ID": 122,
        "Nature_Of_Duty": "CONSTRUCTION WORKER",
        "Risk_class": 3
      },
      {
        "ID": 124,
        "Nature_Of_Duty": "Consulting Engineers",
        "Risk_class": 1
      },
      {
        "ID": 125,
        "Nature_Of_Duty": "Contractors",
        "Risk_class": 2
      },
      {
        "ID": 126,
        "Nature_Of_Duty": "COURIER - Car / Truck",
        "Risk_class": 2
      },
      
      {
        "ID": 128,
        "Nature_Of_Duty": "Craftsmen-Creative Aspects",
        "Risk_class": 2
      },
      {
        "ID": 131,
        "Nature_Of_Duty": "CUSTOMS OFFICIAL",
        "Risk_class": 1
      },
      
      {
        "ID": 133,
        "Nature_Of_Duty": "DENTIST",
        "Risk_class": 1
      },
      {
        "ID": 134,
        "Nature_Of_Duty": "DERMATOLOGIST",
        "Risk_class": 1
      },
      {
        "ID": 135,
        "Nature_Of_Duty": "Designer",
        "Risk_class": 1
      },
      {
        "ID": 136,
        "Nature_Of_Duty": "DETECTIVE - Private",
        "Risk_class": 3
      },
      {
        "ID": 137,
        "Nature_Of_Duty": "DIAMOND CUTTER / POLISHER",
        "Risk_class": 1
      },
      {
        "ID": 138,
        "Nature_Of_Duty": "DIETICIAN",
        "Risk_class": 1
      },
      {
        "ID": 139,
        "Nature_Of_Duty": "DIPLOMAT",
        "Risk_class": 1
      },
      {
        "ID": 140,
        "Nature_Of_Duty": "DISC JOCKEY",
        "Risk_class": 1
      },
      
      {
        "ID": 142,
        "Nature_Of_Duty": "Dockyards-Miscellaneous",
        "Risk_class": 3
      },
      {
        "ID": 143,
        "Nature_Of_Duty": "DOCTOR",
        "Risk_class": 1
      },
      {
        "ID": 144,
        "Nature_Of_Duty": "DOMESTIC SERVANT",
        "Risk_class": 2
      },
      {
        "ID": 145,
        "Nature_Of_Duty": "DRAUGHTSMAN",
        "Risk_class": 1
      },
      
      {
        "ID": 147,
        "Nature_Of_Duty": "DRIVER -  Ambulance",
        "Risk_class": 3
      },
      {
        "ID": 148,
        "Nature_Of_Duty": "Driver-Commercial Vehicles/Taxi/Auto Rickshaw",
        "Risk_class": 2
      },
      {
        "ID": 149,
        "Nature_Of_Duty": "Driving-Instructors and Examiners",
        "Risk_class": 2
      },
      {
        "ID": 150,
        "Nature_Of_Duty": "Driving-Messenger (no motorcycle)",
        "Risk_class": 2
      },
      {
        "ID": 151,
        "Nature_Of_Duty": "Dustmen and Road Cleaners",
        "Risk_class": 2
      },
      {
        "ID": 152,
        "Nature_Of_Duty": "EDITOR",
        "Risk_class": 1
      },
      
      {
        "ID": 155,
        "Nature_Of_Duty": "Electrical-Others",
        "Risk_class": 1
      },
      {
        "ID": 157,
        "Nature_Of_Duty": "Electricians",
        "Risk_class": 3
      },
      
      {
        "ID": 159,
        "Nature_Of_Duty": "Energy Industry",
        "Risk_class": 3
      },
      {
        "ID": 160,
        "Nature_Of_Duty": "Energy Industry-Supervision",
        "Risk_class": 3
      },
      
      {
        "ID": 163,
        "Nature_Of_Duty": "Engineer-Others",
        "Risk_class": 2
      },
      {
        "ID": 164,
        "Nature_Of_Duty": "Entertainment Electronics-creative aspects",
        "Risk_class": 1
      },
      {
        "ID": 165,
        "Nature_Of_Duty": "Entertainment Electronics-No creative aspects",
        "Risk_class": 1
      },
      {
        "ID": 166,
        "Nature_Of_Duty": "Entertainment-Classical Musician",
        "Risk_class": 1
      },
      {
        "ID": 167,
        "Nature_Of_Duty": "Entertainment-Dancer",
        "Risk_class": 2
      },
      {
        "ID": 168,
        "Nature_Of_Duty": "Entertainment-Musician",
        "Risk_class": 1
      },
      {
        "ID": 169,
        "Nature_Of_Duty": "Entertainment-Performer",
        "Risk_class": 2
      },
      {
        "ID": 170,
        "Nature_Of_Duty": "Entertainment-Production and Administration",
        "Risk_class": 1
      },
      {
        "ID": 171,
        "Nature_Of_Duty": "Entertainment-Worker",
        "Risk_class": 3
      },
      {
        "ID": 172,
        "Nature_Of_Duty": "Entertainment-Writers and Composers",
        "Risk_class": 1
      },
      {
        "ID": 173,
        "Nature_Of_Duty": "ENTOMOLOGIST",
        "Risk_class": 1
      },
      
      
      {
        "ID": 176,
        "Nature_Of_Duty": "FACTORY MANAGER",
        "Risk_class": 1
      },
      {
        "ID": 177,
        "Nature_Of_Duty": "FACTORY WORKER",
        "Risk_class": 3
      },
      {
        "ID": 178,
        "Nature_Of_Duty": "Factory-Others",
        "Risk_class": 3
      },
      {
        "ID": 179,
        "Nature_Of_Duty": "FARM OWNER",
        "Risk_class": 1
      },
      {
        "ID": 180,
        "Nature_Of_Duty": "FARM WORKER",
        "Risk_class": 3
      },
      {
        "ID": 181,
        "Nature_Of_Duty": "Farmers",
        "Risk_class": 3
      },
      {
        "ID": 182,
        "Nature_Of_Duty": "Fibre or Textile Industry-Supervising Workers",
        "Risk_class": 2
      },
      {
        "ID": 183,
        "Nature_Of_Duty": "Fibre or Textile Industry-Workers",
        "Risk_class": 3
      },
      {
        "ID": 184,
        "Nature_Of_Duty": "Filing Station Attendants",
        "Risk_class": 3
      },
      {
        "ID": 185,
        "Nature_Of_Duty": "Fine Arts, Clock and Jewellery Industry-Workers",
        "Risk_class": 1
      },
      
      {
        "ID": 190,
        "Nature_Of_Duty": "FISHERMAN - Inshore",
        "Risk_class": 2
      },
      {
        "ID": 191,
        "Nature_Of_Duty": "Fishery-Administration",
        "Risk_class": 1
      },
      
      {
        "ID": 194,
        "Nature_Of_Duty": "Fishing Industry-Miscellaneous",
        "Risk_class": 3
      },
      {
        "ID": 195,
        "Nature_Of_Duty": "Fishing Industry-Worker",
        "Risk_class": 3
      },
      {
        "ID": 196,
        "Nature_Of_Duty": "Floor-Worker",
        "Risk_class": 2
      },
      {
        "ID": 197,
        "Nature_Of_Duty": "Food Industry-Direct Contact",
        "Risk_class": 3
      },
      {
        "ID": 198,
        "Nature_Of_Duty": "Food Industry-Others",
        "Risk_class": 3
      },
      {
        "ID": 199,
        "Nature_Of_Duty": "Food Processing-Worker",
        "Risk_class": 3
      },
      
      {
        "ID": 201,
        "Nature_Of_Duty": "FOREMAN - Non hazardous industry",
        "Risk_class": 1
      },
      {
        "ID": 202,
        "Nature_Of_Duty": "Forestry-Others",
        "Risk_class": 2
      },
      {
        "ID": 203,
        "Nature_Of_Duty": "Forestry-Worker",
        "Risk_class": 3
      },
      {
        "ID": 204,
        "Nature_Of_Duty": "Funeral Services - Administrative",
        "Risk_class": 1
      },
      {
        "ID": 205,
        "Nature_Of_Duty": "Funeral Services-Miscellaneous",
        "Risk_class": 2
      },
      {
        "ID": 206,
        "Nature_Of_Duty": "FURNACEMAN  Supervisory",
        "Risk_class": 2
      },
      
      {
        "ID": 208,
        "Nature_Of_Duty": "Furniture Industry-Workers",
        "Risk_class": 3
      },
      {
        "ID": 209,
        "Nature_Of_Duty": "GARDENER - Supervisory",
        "Risk_class": 1
      },
      {
        "ID": 210,
        "Nature_Of_Duty": "GARDENER - Worker",
        "Risk_class": 3
      },
      
      {
        "ID": 213,
        "Nature_Of_Duty": "GEOLOGIST - No explosives",
        "Risk_class": 1
      },
      {
        "ID": 214,
        "Nature_Of_Duty": "Glass - Industry-Workers",
        "Risk_class": 3
      },
      {
        "ID": 215,
        "Nature_Of_Duty": "Glass-Industry-Others",
        "Risk_class": 3
      },
      
      {
        "ID": 217,
        "Nature_Of_Duty": "GOLDSMITH",
        "Risk_class": 2
      },
      
      {
        "ID": 222,
        "Nature_Of_Duty": "Harbour-Others",
        "Risk_class": 3
      },
      {
        "ID": 223,
        "Nature_Of_Duty": "Harbour-Worker",
        "Risk_class": 3
      },
     
      {
        "ID": 225,
        "Nature_Of_Duty": "Heavy Vehicle Drivers",
        "Risk_class": 3
      },
      {
        "ID": 226,
        "Nature_Of_Duty": "HOMEOPATH",
        "Risk_class": 1
      },
      {
        "ID": 227,
        "Nature_Of_Duty": "Hotel and Catering-Administration",
        "Risk_class": 2
      },
      {
        "ID": 228,
        "Nature_Of_Duty": "Hotel and Catering-Others",
        "Risk_class": 2
      },
      {
        "ID": 229,
        "Nature_Of_Duty": "Hotel and Catering-Workers",
        "Risk_class": 2
      },
      {
        "ID": 230,
        "Nature_Of_Duty": "Househusband",
        "Risk_class": 1
      },
      {
        "ID": 231,
        "Nature_Of_Duty": "Housekeeping",
        "Risk_class": 2
      },
      {
        "ID": 232,
        "Nature_Of_Duty": "Housewife",
        "Risk_class": 1
      },
     
      {
        "ID": 236,
        "Nature_Of_Duty": "Industrial Workers",
        "Risk_class": 3
      },
      {
        "ID": 237,
        "Nature_Of_Duty": "Industry Others-Miscellaneous Workers",
        "Risk_class": 2
      },
      {
        "ID": 238,
        "Nature_Of_Duty": "INSURANCE BROKER",
        "Risk_class": 1
      },
      {
        "ID": 239,
        "Nature_Of_Duty": "Insurance-Agent",
        "Risk_class": 1
      },
      {
        "ID": 240,
        "Nature_Of_Duty": "Interpreter",
        "Risk_class": 1
      },
      {
        "ID": 241,
        "Nature_Of_Duty": "Investigator - On field",
        "Risk_class": 2
      },
      {
        "ID": 242,
        "Nature_Of_Duty": "Investigator - Other",
        "Risk_class": 1
      },
      {
        "ID": 243,
        "Nature_Of_Duty": "IT-Staff",
        "Risk_class": 1
      },
      
      {
        "ID": 245,
        "Nature_Of_Duty": "JOURNALIST - Other",
        "Risk_class": 2
      },
      
      {
        "ID": 247,
        "Nature_Of_Duty": "JUDGE",
        "Risk_class": 1
      },
      {
        "ID": 248,
        "Nature_Of_Duty": "LABORATORY - Assistant / Technician",
        "Risk_class": 1
      },
      {
        "ID": 249,
        "Nature_Of_Duty": "Labourer",
        "Risk_class": 3
      },
      {
        "ID": 250,
        "Nature_Of_Duty": "LATHE OPERATOR",
        "Risk_class": 1
      },
      {
        "ID": 251,
        "Nature_Of_Duty": "Laundry Service-Others",
        "Risk_class": 2
      },
      {
        "ID": 252,
        "Nature_Of_Duty": "Laundry Service-Worker",
        "Risk_class": 2
      },
      {
        "ID": 253,
        "Nature_Of_Duty": "Lawyers",
        "Risk_class": 1
      },
      {
        "ID": 254,
        "Nature_Of_Duty": "Leather-Workmanship-Workers",
        "Risk_class": 2
      },
      {
        "ID": 255,
        "Nature_Of_Duty": "LECTURER",
        "Risk_class": 1
      },
      {
        "ID": 256,
        "Nature_Of_Duty": "Legal Profession",
        "Risk_class": 1
      },
      {
        "ID": 257,
        "Nature_Of_Duty": "LIFT OPERATOR",
        "Risk_class": 2
      },
      
      {
        "ID": 259,
        "Nature_Of_Duty": "Lorry Driver",
        "Risk_class": 3
      },
      
      {
        "ID": 261,
        "Nature_Of_Duty": "MAGISTRATE",
        "Risk_class": 1
      },
      {
        "ID": 262,
        "Nature_Of_Duty": "Management-Others",
        "Risk_class": 1
      },
      {
        "ID": 263,
        "Nature_Of_Duty": "Marketing",
        "Risk_class": 1
      },
      {
        "ID": 264,
        "Nature_Of_Duty": "MARTIAL ARTS",
        "Risk_class": 1
      },
      {
        "ID": 265,
        "Nature_Of_Duty": "MASON / STONEMASON",
        "Risk_class": 3
      },
      {
        "ID": 266,
        "Nature_Of_Duty": "Matchmaker",
        "Risk_class": 1
      },
      {
        "ID": 267,
        "Nature_Of_Duty": "Mechanics",
        "Risk_class": 3
      },
      {
        "ID": 268,
        "Nature_Of_Duty": "Medical Administration",
        "Risk_class": 1
      },
      {
        "ID": 269,
        "Nature_Of_Duty": "Medical Assistance",
        "Risk_class": 1
      },
      {
        "ID": 270,
        "Nature_Of_Duty": "Medical Doctors",
        "Risk_class": 1
      },
      {
        "ID": 271,
        "Nature_Of_Duty": "Medical-Miscellaneous",
        "Risk_class": 1
      },
      {
        "ID": 272,
        "Nature_Of_Duty": "Medical-Others",
        "Risk_class": 1
      },
      {
        "ID": 273,
        "Nature_Of_Duty": "Metal Industry-Others",
        "Risk_class": 3
      },
      {
        "ID": 274,
        "Nature_Of_Duty": "Metal Industry-Workers",
        "Risk_class": 3
      },
      
      {
        "ID": 276,
        "Nature_Of_Duty": "METEOROLOGIST",
        "Risk_class": 1
      },
      {
        "ID": 277,
        "Nature_Of_Duty": "MIDWIFE",
        "Risk_class": 1
      },
      
      {
        "ID": 279,
        "Nature_Of_Duty": "MINER - Administration",
        "Risk_class": 1
      },
      {
        "ID": 280,
        "Nature_Of_Duty": "MODEL",
        "Risk_class": 1
      },
      
      
      {
        "ID": 283,
        "Nature_Of_Duty": "Musical Instrument Specialists",
        "Risk_class": 1
      },
      {
        "ID": 284,
        "Nature_Of_Duty": "MUSICIAN",
        "Risk_class": 1
      },
      {
        "ID": 285,
        "Nature_Of_Duty": "Navigation-Administration",
        "Risk_class": 3
      },
      
      {
        "ID": 289,
        "Nature_Of_Duty": "Navigation-Others",
        "Risk_class": 3
      },
      {
        "ID": 290,
        "Nature_Of_Duty": "Navigation-Pilots and Lighthousemen",
        "Risk_class": 4
      },
      
      {
        "ID": 292,
        "Nature_Of_Duty": "NURSE",
        "Risk_class": 1
      },
      {
        "ID": 293,
        "Nature_Of_Duty": "OBSTETRICIAN / GYNAECOLOGIST",
        "Risk_class": 1
      },
      {
        "ID": 294,
        "Nature_Of_Duty": "Office Executives",
        "Risk_class": 1
      },
      {
        "ID": 295,
        "Nature_Of_Duty": "Office Workers and Commercial Clerks",
        "Risk_class": 1
      },
      {
        "ID": 296,
        "Nature_Of_Duty": "Office Workers-Craftsmen",
        "Risk_class": 2
      },
      
      {
        "ID": 298,
        "Nature_Of_Duty": "OIL RIG WORKER - Non Manual e.g.. Engineer",
        "Risk_class": 3
      },
      
      
      {
        "ID": 304,
        "Nature_Of_Duty": "On-site engineers",
        "Risk_class": 3
      },
      {
        "ID": 305,
        "Nature_Of_Duty": "Optical Industry-Others",
        "Risk_class": 1
      },
      {
        "ID": 306,
        "Nature_Of_Duty": "Optical Industry-Workers",
        "Risk_class": 3
      },
      {
        "ID": 307,
        "Nature_Of_Duty": "OPTOMETRIST / OPTICIAN / TECHNICIAN",
        "Risk_class": 1
      },
      {
        "ID": 308,
        "Nature_Of_Duty": "ORTHODONTIST",
        "Risk_class": 1
      },
      {
        "ID": 309,
        "Nature_Of_Duty": "ORTHOPAEDIC SURGEON",
        "Risk_class": 1
      },
      {
        "ID": 311,
        "Nature_Of_Duty": "Paper Industry-Workers",
        "Risk_class": 3
      },
      {
        "ID": 312,
        "Nature_Of_Duty": "PATHOLOGIST",
        "Risk_class": 1
      },
      {
        "ID": 313,
        "Nature_Of_Duty": "Personal Car Drivers",
        "Risk_class": 2
      },
      {
        "ID": 314,
        "Nature_Of_Duty": "PETROL STATION PUMP ATTENDANT",
        "Risk_class": 3
      },
      {
        "ID": 315,
        "Nature_Of_Duty": "PHARMACIST/CHEMIST",
        "Risk_class": 1
      },
      {
        "ID": 316,
        "Nature_Of_Duty": "PHOTOGRAPHER",
        "Risk_class": 1
      },
      {
        "ID": 317,
        "Nature_Of_Duty": "Photography-Technical",
        "Risk_class": 2
      },
      {
        "ID": 318,
        "Nature_Of_Duty": "PHYSIOTHERAPIST",
        "Risk_class": 1
      },
      
      {
        "ID": 321,
        "Nature_Of_Duty": "PIPELINE WORKER",
        "Risk_class": 3
      },
      {
        "ID": 322,
        "Nature_Of_Duty": "Plastics Industry-Supervision",
        "Risk_class": 2
      },
      {
        "ID": 323,
        "Nature_Of_Duty": "Plastics Industry-Worker",
        "Risk_class": 3
      },
      {
        "ID": 324,
        "Nature_Of_Duty": "PLUMBER",
        "Risk_class": 1
      },
      
      {
        "ID": 327,
        "Nature_Of_Duty": "PORTER",
        "Risk_class": 2
      },
      {
        "ID": 328,
        "Nature_Of_Duty": "POST OFFICE  - Clerical Staff",
        "Risk_class": 1
      },
      {
        "ID": 329,
        "Nature_Of_Duty": "Postal Service-Others",
        "Risk_class": 1
      },
      {
        "ID": 330,
        "Nature_Of_Duty": "Postal Service-Workers",
        "Risk_class": 2
      },
      {
        "ID": 331,
        "Nature_Of_Duty": "POSTMAN",
        "Risk_class": 1
      },
      {
        "ID": 332,
        "Nature_Of_Duty": "Pottery Worker",
        "Risk_class": 3
      },
      {
        "ID": 333,
        "Nature_Of_Duty": "Pottery Worker with dangerous duties",
        "Risk_class": 3
      },
      {
        "ID": 334,
        "Nature_Of_Duty": "Press Coverage-No foreign assignments",
        "Risk_class": 1
      },
      {
        "ID": 335,
        "Nature_Of_Duty": "PRIEST",
        "Risk_class": 1
      },
      {
        "ID": 336,
        "Nature_Of_Duty": "Printing Industry-Others",
        "Risk_class": 1
      },
      {
        "ID": 337,
        "Nature_Of_Duty": "Printing Industry-Workers",
        "Risk_class": 2
      },
     
      {
        "ID": 340,
        "Nature_Of_Duty": "PROFESSIONAL SPORTSMAN",
        "Risk_class": 3
      },
      
      {
        "ID": 342,
        "Nature_Of_Duty": "Property - Landlord",
        "Risk_class": 1
      },
      {
        "ID": 343,
        "Nature_Of_Duty": "Property Owner",
        "Risk_class": 1
      },
      {
        "ID": 344,
        "Nature_Of_Duty": "PSYCHIATRIST",
        "Risk_class": 1
      },
      {
        "ID": 345,
        "Nature_Of_Duty": "PSYCHOLOGIST",
        "Risk_class": 1
      },
      {
        "ID": 346,
        "Nature_Of_Duty": "Public Health Service",
        "Risk_class": 1
      },
      {
        "ID": 347,
        "Nature_Of_Duty": "Public Health Service-Pest Control",
        "Risk_class": 3
      },
      {
        "ID": 348,
        "Nature_Of_Duty": "Public Services-Not Office",
        "Risk_class": 1
      },
      {
        "ID": 349,
        "Nature_Of_Duty": "Public Services-Others",
        "Risk_class": 1
      },
      {
        "ID": 350,
        "Nature_Of_Duty": "Public Services-Prison",
        "Risk_class": 2
      },
     
      {
        "ID": 355,
        "Nature_Of_Duty": "QUARRY WORKER - Non Blasting",
        "Risk_class": 3
      },
      {
        "ID": 357,
        "Nature_Of_Duty": "Radio and Television",
        "Risk_class": 1
      },
      {
        "ID": 358,
        "Nature_Of_Duty": "RADIOLOGIST / X-RAY TECHNICIAN",
        "Risk_class": 1
      },
      
      {
        "ID": 360,
        "Nature_Of_Duty": "RAILWAY PROFESSIONAL",
        "Risk_class": 1
      },
      {
        "ID": 361,
        "Nature_Of_Duty": "RAILWAY WORKER",
        "Risk_class": 3
      },
      {
        "ID": 362,
        "Nature_Of_Duty": "Railways-Drivers and Guards",
        "Risk_class": 3
      },
      {
        "ID": 363,
        "Nature_Of_Duty": "Railways-Others",
        "Risk_class": 1
      },
      {
        "ID": 364,
        "Nature_Of_Duty": "Railway-Supervising Workers",
        "Risk_class": 2
      },
      {
        "ID": 365,
        "Nature_Of_Duty": "Railway-Workers",
        "Risk_class": 3
      },
      {
        "ID": 366,
        "Nature_Of_Duty": "Railway-Workers with less dangerous duties",
        "Risk_class": 3
      },
      
      {
        "ID": 368,
        "Nature_Of_Duty": "REFINERY WORKER - sugarcane",
        "Risk_class": 2
      },
      {
        "ID": 369,
        "Nature_Of_Duty": "Retail and Sales - back office",
        "Risk_class": 1
      },
      {
        "ID": 370,
        "Nature_Of_Duty": "Retail and Sales-Others",
        "Risk_class": 2
      },
      {
        "ID": 371,
        "Nature_Of_Duty": "Retired",
        "Risk_class": 1
      },
      
      {
        "ID": 373,
        "Nature_Of_Duty": "Road Safety-Officer",
        "Risk_class": 3
      },
      {
        "ID": 374,
        "Nature_Of_Duty": "Road Transport-Others",
        "Risk_class": 3
      },
      {
        "ID": 375,
        "Nature_Of_Duty": "ROOF TILER",
        "Risk_class": 2
      },
      {
        "ID": 376,
        "Nature_Of_Duty": "Rubber Industry-Others",
        "Risk_class": 1
      },
      {
        "ID": 377,
        "Nature_Of_Duty": "Rubber Industry-Workers",
        "Risk_class": 2
      },
      {
        "ID": 378,
        "Nature_Of_Duty": "Rubber Industry-Workers with dangerous duties",
        "Risk_class": 3
      },
      {
        "ID": 379,
        "Nature_Of_Duty": "Salesmen",
        "Risk_class": 1
      },
     
      {
        "ID": 381,
        "Nature_Of_Duty": "Scientists-predominantly indoor",
        "Risk_class": 1
      },
      {
        "ID": 382,
        "Nature_Of_Duty": "Scientists-predominantly indoor and  humanistic",
        "Risk_class": 1
      },
      {
        "ID": 383,
        "Nature_Of_Duty": "SECRETARY / TYPIST",
        "Risk_class": 1
      },
     
     
     
      {
        "ID": 387,
        "Nature_Of_Duty": "SHEET METAL WORKER",
        "Risk_class": 3
      },
      {
        "ID": 388,
        "Nature_Of_Duty": "Ship Building-Others",
        "Risk_class": 3
      },
      {
        "ID": 389,
        "Nature_Of_Duty": "Ship Building-Workers",
        "Risk_class": 3
      },
     
      {
        "ID": 391,
        "Nature_Of_Duty": "Shopkeepers and Traders",
        "Risk_class": 1
      },
      {
        "ID": 392,
        "Nature_Of_Duty": "SINGER",
        "Risk_class": 1
      },
    
      {
        "ID": 395,
        "Nature_Of_Duty": "Sports-Coach",
        "Risk_class": 3
      },
      {
        "ID": 396,
        "Nature_Of_Duty": "Sports-Miscellaneous",
        "Risk_class": 3
      },
     
      {
        "ID": 398,
        "Nature_Of_Duty": "STUDENT",
        "Risk_class": 1
      },
     
      {
        "ID": 402,
        "Nature_Of_Duty": "SURGEON",
        "Risk_class": 1
      },
      {
        "ID": 403,
        "Nature_Of_Duty": "SURVEYOR",
        "Risk_class": 1
      },
      {
        "ID": 404,
        "Nature_Of_Duty": "Synthetic Material-Worker",
        "Risk_class": 2
      },
      {
        "ID": 405,
        "Nature_Of_Duty": "TAILOR",
        "Risk_class": 1
      },
      {
        "ID": 406,
        "Nature_Of_Duty": "TEACHER",
        "Risk_class": 1
      },
      {
        "ID": 407,
        "Nature_Of_Duty": "Teacher-normal career",
        "Risk_class": 1
      },
      {
        "ID": 408,
        "Nature_Of_Duty": "Teacher-Others [not predominantly artistic]",
        "Risk_class": 1
      },
      {
        "ID": 409,
        "Nature_Of_Duty": "Teacher-upscaled career",
        "Risk_class": 1
      },
      {
        "ID": 410,
        "Nature_Of_Duty": "Technicians",
        "Risk_class": 2
      },
      {
        "ID": 411,
        "Nature_Of_Duty": "Technicians-Others",
        "Risk_class": 1
      },
      {
        "ID": 412,
        "Nature_Of_Duty": "Telecommunication",
        "Risk_class": 1
      },
      {
        "ID": 413,
        "Nature_Of_Duty": "Telecommunication-Others",
        "Risk_class": 2
      },
      {
        "ID": 414,
        "Nature_Of_Duty": "Textile Industry-Creative Aspects",
        "Risk_class": 2
      },
      {
        "ID": 415,
        "Nature_Of_Duty": "Textile Industry-Others",
        "Risk_class": 1
      },
      {
        "ID": 416,
        "Nature_Of_Duty": "Textile Industry-Workers",
        "Risk_class": 2
      },
      {
        "ID": 417,
        "Nature_Of_Duty": "Tobacco Industry-Others",
        "Risk_class": 2
      },
      {
        "ID": 418,
        "Nature_Of_Duty": "Tobacco Industry-Workers",
        "Risk_class": 3
      },
      {
        "ID": 419,
        "Nature_Of_Duty": "Tourism",
        "Risk_class": 1
      },
      {
        "ID": 420,
        "Nature_Of_Duty": "Traders-Others",
        "Risk_class": 2
      },
      {
        "ID": 421,
        "Nature_Of_Duty": "TRAFFIC OFFICER / INSPECTOR / WARDEN",
        "Risk_class": 2
      },
      {
        "ID": 423,
        "Nature_Of_Duty": "TRAWLERMAN - Inshore",
        "Risk_class": 3
      },
      {
        "ID": 424,
        "Nature_Of_Duty": "TUTOR",
        "Risk_class": 1
      },
      {
        "ID": 425,
        "Nature_Of_Duty": "Typist",
        "Risk_class": 1
      },
      {
        "ID": 426,
        "Nature_Of_Duty": "Tyre Industry-Workers",
        "Risk_class": 3
      },
      {
        "ID": 427,
        "Nature_Of_Duty": "UNDERWRITER",
        "Risk_class": 1
      },
      {
        "ID": 428,
        "Nature_Of_Duty": "Unemployed",
        "Risk_class": 1
      },
      {
        "ID": 429,
        "Nature_Of_Duty": "Unskilled Labourers",
        "Risk_class": 3
      },
      {
        "ID": 430,
        "Nature_Of_Duty": "UROLOGIST",
        "Risk_class": 1
      },
      {
        "ID": 431,
        "Nature_Of_Duty": "Vehicle Industry-Assembly and Maintenance",
        "Risk_class": 3
      },
      {
        "ID": 432,
        "Nature_Of_Duty": "Vehicle-Tester",
        "Risk_class": 3
      },
      {
        "ID": 433,
        "Nature_Of_Duty": "VETERINARIAN",
        "Risk_class": 2
      },
      {
        "ID": 434,
        "Nature_Of_Duty": "Veterinary Doctors",
        "Risk_class": 2
      },
      {
        "ID": 435,
        "Nature_Of_Duty": "WAITER / WAITRESS",
        "Risk_class": 3
      },
      {
        "ID": 436,
        "Nature_Of_Duty": "Water Supply-Miscellaneous",
        "Risk_class": 1
      },
      {
        "ID": 437,
        "Nature_Of_Duty": "Water Supply-Workers",
        "Risk_class": 1
      },
      {
        "ID": 439,
        "Nature_Of_Duty": "WEAVER",
        "Risk_class": 1
      },
      {
        "ID": 440,
        "Nature_Of_Duty": "WELDER",
        "Risk_class": 3
      },
      {
        "ID": 442,
        "Nature_Of_Duty": "Wood Processing-Workers",
        "Risk_class": 3
      },
      {
        "ID": 443,
        "Nature_Of_Duty": "Wood Processing-Workers with dangerous duties",
        "Risk_class": 3
      },
      {
        "ID": 444,
        "Nature_Of_Duty": "Workers (bodily)-General",
        "Risk_class": 2
      },
      {
        "ID": 445,
        "Nature_Of_Duty": "Workers [With no special hazards]",
        "Risk_class": 3
      },
      {
        "ID": 447,
        "Nature_Of_Duty": "X-RAY TECHNICIAN / RADIOLOGIST",
        "Risk_class": 1
      },
      {
        "ID": 448,
        "Nature_Of_Duty": "ZOOLOGIST",
        "Risk_class": 1
      }
    ]
  
  
    constructor(private router: Router,private platform:Platform , private formBuilder: FormBuilder,private state:StateService,private localService:LocalService  ,private modelService:ModelService, private componentService: ComponentService, private quoteService: QuoteService, private sumService: SumService, private infoService: InfoService, private pincodeService: PincodeService,
      private dataService: DataService, private cancerdata: CancerDataService, private hospitalmaster: HospitalcashService, private abhimaster: AbhiService, private toastController: ToastController) {
      this.policyType = localStorage.getItem('policytype');
      this.tenure = localStorage.getItem('tenure');
      this.pincode = localStorage.getItem('pincode');
      this.setPincode();
      localStorage.setItem('plan', this.plan);
      if(localStorage.getItem('plus')=='true'){
        this.isPlus=true;
      }else this.isPlus=false;
      
      if(localStorage.getItem('isport')=='true'){
        this.isPort=true;
      }else this.isPort=false;
  
  
      this.modelarray=JSON.parse(JSON.stringify(this.modelService.modelArrayHealth));
      this.setInitial();
      this.daughters = this.modelarray.daughters;
      this.sons = this.modelarray.sons;
      this.zone = localStorage.getItem('zone');
      this.infoService.platinumPlan = localStorage.getItem('planname');
      this.quoteobject = this.quoteService.quoteObject;
  
  
      this.quoteobject.name =this.state.customer.firstname + ' ' + this.state.customer.lastname ;
      this.quoteobject.mobile =this.state.customer.mobile ;
      this.quoteobject.email = this.state.customer.email;
      this.quoteobject.date = localStorage.getItem('date');
      this.quoteobject.id = localStorage.getItem('quoteid');
  
    
      this.form = this.formBuilder.group({
        pincode: [localStorage.getItem('pincode'), [Validators.required, Validators.maxLength(6)]],
  
      });
  
      this.platformarray=this.platform.platforms();
      this.platformtype=this.platformarray[0];
  
      this.platform.backButton.subscribeWithPriority(9999,()=>{
        this.router.navigateByUrl('tabs/tab1/products');
  
      })
  
    }
  
  checkIfPADefault(){
    this.abhiPremiumTotal=0;
    this.personalAccidentPremium=0;
    this.cancerHospitalizationPremium=0;
  
    if(this.modelarray[0].selected && this.modelarray[0].age<='60'){
           this.modelarray[0].isPAdefault=false;
           this.modelarray[0].personalaccident=false;
           this.modelarray[0].isPAmandatory=false;
           this.modelarray[0].cancerhospitalization=false;
           this.modelarray[0].abhiprotect=false;
           this.isCHBmandatory=false;
           this.isAbhimandatory=false;
  
           this.coverArray[1].selected ? true:false;
           this.coverArray[2].selected ? true:false;
           this.coverArray[8].selected ? true:false ;
  
      if(this.zonefactor == 1 && this.modelarray[0].age<='60' && (parseInt(this.modelarray[0].sumtoshow)>=800000 )  && !this.isPlus ){
    
        this.modelarray[0].isPAdefault=true;
           this.modelarray[0].personalaccident=true;
           this.coverArray[2].selected=true;
  
           if(this.isPort){
            if(this.plancode!==3){}
            this.coverArray[8].selected=true;
            this.modelarray[0].cancerhospitalization=true;
            this.selectCancerHospitalization();
           }
      }
      if(this.zonefactor !== 1 && this.modelarray[0].age<='60' && (parseInt(this.modelarray[0].sumtoshow)>=800000 ) && !this.isPlus  ){
       
        this.modelarray[0].isPAmandatory=true;
        this.modelarray[0].personalaccident=true;
           this.coverArray[2].selected=true;
  
           if(this.isPort){
            if(this.plancode!==3){}
            this.coverArray[8].selected=true;
            this.modelarray[0].cancerhospitalization=true;
            this.selectCancerHospitalization();
  
           }
      }
        if(this.zonefactor == 1 && this.modelarray[0].age<='60' && (parseInt(this.modelarray[0].sumtoshow)<=700000 ) && !this.isPlus  ){
        
          this.modelarray[0].isPAdefault=true;
        this.modelarray[0].personalaccident=true;
           this.coverArray[2].selected=true;
  
           if(this.plancode!==3){
            this.isAbhimandatory=true;
            this.isCHBmandatory=true;
            this.coverArray[8].selected=true;
            this.coverArray[1].selected=true;
            this.modelarray[0].abhiprotect=true;
            this.selectAbhiProtect();
           
            this.modelarray[0].cancerhospitalization=true;
            this.selectCancerHospitalization();
   
           }
          }
  
      if(this.zonefactor !== 1 && this.modelarray[0].age <= '65' && (parseInt(this.modelarray[0].sumtoshow) <= 700000 ) && !this.isPlus ){
       
        this.modelarray[0].personalaccident=true;
        this.coverArray[2].selected=true;
        
        this.modelarray[0].isPAmandatory=true;
           if(this.plancode!==3){
            this.coverArray[1].selected=true;
            this.isAbhimandatory=true;
            this.isCHBmandatory=true;
            this.coverArray[8].selected=true;
            this.modelarray[0].abhiprotect=true;
            this.selectAbhiProtect();
            this.modelarray[0].cancerhospitalization=true;
            this.selectCancerHospitalization();
      
           }
  
          }
  
          if(this.isPlus ){
            
            console.log('plus is selected')
            this.coverArray[2].selected=true;
            this.modelarray[0].isPAmandatory=true;
            this.modelarray[0].personalaccident=true;
            if(this.plancode==2){
              this.coverArray[1].selected=true;
              this.isAbhimandatory=true;
              this.modelarray[0].abhiprotect=true;
              this.selectAbhiProtect();
            }
            if(this.isPort){
              this.coverArray[8].selected=true;
              this.modelarray[0].cancerhospitalization=true;
              this.selectCancerHospitalization();
             }
          }
  
          if(this.isPort){
            console.log('port is selected')
            if(this.plancode==2){
              this.coverArray[1].selected=true;
              this.isAbhimandatory=true;
              this.modelarray[0].abhiprotect=true;
              this.selectAbhiProtect();
            }
          }
  
       this.selectPA();
       this.selectMemberPersonalAccident();
    }
    setTimeout(()=>{
      //  this.findFinalPremium()
    },200)
  }
  
    setInitial() {
  
  
      if (localStorage.getItem('tenure') == null) {
        this.tenure = '1 Year'
      }
      if (localStorage.getItem('plan') == null) {
        this.router.navigateByUrl('tabs/tab1/products');
      }
      if (localStorage.getItem('policytype') == null) {
        this.policyType = 'multiIndividual';
        localStorage.setItem('policytype', 'multiIndividual');
        localStorage.setItem('policyType2', 'Multi Individual')
      }
      if (localStorage.getItem('policytype') == 'familyFloater') {
        this.policyType = 'familyFloater';
  
        localStorage.setItem('policyType2', 'FamilyFloater');
        this.shownote = true;
        setTimeout(() => {
          this.shownote = false;
        }, 1500)
      }
      if (localStorage.getItem('policytype') == 'multiIndividual') {
        this.policyType = 'multiIndividual';
        localStorage.setItem('policyType2', 'Multi Individual')
      }
  
      let p: any = localStorage.getItem('roomfactor');
      if (p == null) {
        this.roomfactor = 1
      }
      else {
        this.roomfactor = parseInt(p);
      }
      if (this.roomfactor == 0) {
        this.roomfactor = 1
      }
      this.roomtypestring = localStorage.getItem('roomtypestring');
      this.setMaster();
      setTimeout(() => {
        if (this.plancode == 3) {
          this.roomtypestring = 'any';
          for (let i = 0; i < this.modelarray.length; i++) {
            this.modelarray[i].roomfactor = 1;
          }
        }
        if (this.plancode !== 3) {
          this.roomtypestring = 'Single AC';
          for (let i = 0; i < this.modelarray.length; i++) {
            this.modelarray[i].roomfactor = 1;
          }
        }
      }, 200)
    }
  
    ngOnInit(): void {
      this.setMaster();
      this.componentService.isChanged.subscribe((change: boolean) => {
        if (change) {
          this.loading=true;
          setTimeout(()=>{
            this.loading=false
          },1000)
  
          this.setMaster();
          setTimeout(() => {
            if (this.plancode == 3) {
              this.roomtypestring = 'any';
              for (let i = 0; i < this.modelarray.length; i++) {
                this.modelarray[i].roomfactor = 1;
              }
            }
            if (this.plancode !== 3) {
              this.roomtypestring = 'Single AC';
              for (let i = 0; i < this.modelarray.length; i++) {
                this.modelarray[i].roomfactor = 1;
              }
            }
          }, 300);
          setTimeout(()=>{
            // location.reload();
          },300)
  }
      })
    }
  
  
    show() {
      console.log(this.modelarray)
    }
  
    async presentToast(message: any) {
      const toast = await this.toastController.create({
        message: message,
        duration: 1500,
        position: 'top',
        color: 'danger'
  
      });
  
      await toast.present();
    }
  
    preselect(id: any) {
      for (let i = 0; i < this.modelarray.length; i++) {
        this.modelarray[i].preselected = false;
      }
      this.modelarray[id].preselected = true;
    }
  
    focusInput(member: any) {
      document.getElementById(member.member).focus();
    }
  
    selectmember(id: any) {
    
      this.inputEnabled = false;
      setTimeout(() => {
        this.inputEnabled = true;
      }, 400)
    
      
      
  if((this.adultcount*1+this.kidcounter*1)>=9) return;
      if(this.adultcount>=6 && !this.modelarray[id].iskid && !this.deleteselected){
        return;
      }
      if(this.kidcounter>=6 && this.modelarray[id].iskid && !this.deleteselected){
        return;
      }
  
  
      if (this.pincode == undefined ) {
        this.pincodeerror = true;
        setTimeout(() => { this.pincodeerror = false }, 1500);
        return;
      }
  
      if (this.modelarray[id].age == '') {
        this.modelarray[id].ageerror = true;
        setTimeout(() => { this.modelarray[id].ageerror = false; }, 2000);
        this.modelarray[id].preselected = false;
        return;
      }
  
      if (this.policyType == 'multiIndividual') {
  
        if (this.modelarray[id].selected == false) {
  
          if (this.modelarray[id].age !== null) {
            this.modelarray[id].selected = true;
            if (this.modelarray[id].iskid == true) {
  
            }
            if (this.modelarray[id].iskid == false) {
              this.adultcount++;
              console.log('adultcount >> ' + this.adultcount)
            }
          }
        }
        else {
          if (this.deleteselected || this.modelarray[id].age == null) {
            this.modelarray[id].selected = false;
            if(parseInt(id)==0){
              this.checkIfPADefault();
              this.coverArray[1].selected=false;
              this.coverArray[2].selected=false;
              this.coverArray[8].selected=false;
            }
            this.modelarray[id].age = 'Age';
            if (this.modelarray[id].iskid == false) {
              this.adultcount--;
              console.log('adultcount >> ' + this.adultcount)
            }
            if (this.modelarray[id].iskid == true) {
              this.kidcounter--;
              
              this.modelarray[id].premium = 0;
              this.modelarray[id].age = '';
              if (this.modelarray[id].gender == 'Female' && this.daughtercounter >= 1) { this.daughtercounter-- }
              if (this.modelarray[id].gender == 'Male' && this.soncounter >= 1) { this.soncounter-- }
            }
          }
          this.deleteselected = false;
        }
        setTimeout(() => { this.addClicked = false; }, 1500)
  
        if (!this.modelarray[id].selected && this.modelarray[id].premium !== '') {
          
          this.modelarray[id].premium = '';
        }
      }
      if (this.policyType == 'familyFloater') {
        // this.checkFloater();
  
        if (this.modelarray[id].selected == false) {
  
          if (this.modelarray[id].age !== null) {
            this.modelarray[id].selected = true;
            if (this.modelarray[id].iskid == true) {
              let floater = '';
              if (this.kidcounter == 1) { floater = 'Kid1'; }
              if (this.kidcounter == 2) { floater = 'Kid2'; }
              if (this.kidcounter == 3) { floater = 'Kid3'; }
              this.modelarray[id].floater = floater
            }
  
            this.setFamilyFloater();
            if ((this.adultcount * 1 + this.kidcounter * 1) >= 2) {
              this.checkFloater()
              if (!this.isFloaterValid) {
                this.modelarray[id].selected = false;
                return;
              }
            }
  
            if (this.modelarray[id].iskid == false) {
              this.adultcount++;
              console.log('adultcount >> ' + this.adultcount)
            }
          }
        }
        else {
          if (this.deleteselected || this.modelarray[id].age == null) {
            this.modelarray[id].selected = false;
            this.premiumshow = 0;
            if (this.modelarray[id].iskid == true) {
              this.kidcounter--;
              
              this.modelarray[id].premium = 0;
              this.modelarray[id].age = '';
              if (this.modelarray[id].gender == 'Female' && this.daughtercounter >= 1) { this.daughtercounter-- }
              if (this.modelarray[id].gender == 'Male' && this.soncounter >= 1) { this.soncounter-- }
            }
  
            if (this.modelarray[id].iskid == false) {
              this.adultcount--;
              console.log('adultcount >> ' + this.adultcount)
            }
            this.deleteselected = false;
          }
        }
        setTimeout(() => { this.addClicked = false; }, 1500)
      }
  
      for (let i = 0; i < this.modelarray.length; i++) {
        this.modelarray[i].preselected = false;
      }
  
      if(this.plancode==3){
        this.modelarray[id].personalaccident=true;
        this.modelarray[id].criticalillness=true;
        this.modelarray[id].internationalcoverage=true;
        this.coverArray[2].selected=true;
        this.coverArray[3].selected=true;
        this.coverArray[4].selected=true;
        this.selectMemberCriticalIllness();
        this.selectMemberInternationalCoverage();
  
        for(let i=0;i<this.modelarray.length;i++){
          if(this.modelarray[i].selected){
            this.modelarray[i].internationalcoverage=true;
            this.modelarray[i].criticalillness=true;
          }
        }
        if(this.modelarray[0].selected){
          this.modelarray[0].personalaccident=true;
        }
  
  
      }
  
  
      this.setFamilyFloater();
      this.setMembersString()
      this.findSI(id);
    }
  
    findFinalPremium() {
      
      this.masterpremium = 0;
  
  
      this.coverArray[1].premium = this.abhiPremiumTotal;
      this.coverArray[2].premium = this.personalAccidentPremium;
      this.coverArray[3].premium = this.criticalIllnessPremium;
      this.coverArray[4].premium = this.internationalCoveragePremium;
      this.coverArray[5].premium = this.hospitalCashPremium.toFixed(2);
      this.coverArray[7].premium = this.futureSecurePremium;
      this.coverArray[8].premium = this.cancerHospitalizationPremium;
      this.coverArray[9].premium = this.vaccineCoverPremium;
      this.coverArray[10].premium = this.teleopdPremium;
  
      this.basicpremium = Math.round(this.premiumshow);
  
      this.masterpremium = this.premiumshow * 1 +
        this.personalAccidentPremium * 1 + this.criticalIllnessPremium * 1 +
        this.internationalCoveragePremium * 1 + this.hospitalCashPremium * 1 + this.abhiPremiumTotal * 1
        + this.futureSecurePremium * 1 + this.cancerHospitalizationPremium * 1 + this.vaccineCoverPremium * 1
        + this.teleopdPremium * 1 + this.opdPremium;
  
  
  
      this.premiumbeforegst = this.masterpremium;
      this.gst = Math.round(this.masterpremium * 0.18);
  
      this.masterpremium = this.masterpremium * 1.18;
      this.masterpremium = Math.round(this.masterpremium)
      let p: any = (this.masterpremium).toFixed(2);
      localStorage.setItem('premium', p)
      this.diffrence = 0;
      
      this.diffrence = this.masterpremium - this.premaster;
      setTimeout(()=>{
        this.premaster = this.masterpremium;
      },300)
  
  
    }
  
    setMaster() {
  
      if (this.infoService.platinumPlan == 'platinumEssential') {
        this.master = this.dataService.platinumEssential;
        this.plan = 'Activ Health Platinum Essential ';
        this.plancode = 1;
        console.log(this.plan)
      }
      if (this.infoService.platinumPlan == 'platinumEnhanced') {
        this.master = this.dataService.platinumEnhancedMaster;
        this.plan = 'Activ Health Platinum Enhanced ';
        this.plancode = 2;
  
        console.log(this.plan)
      }
      if (this.infoService.platinumPlan == 'platinumPremiere') {
        this.master = this.dataService.platinumPremiere;
        this.plan = 'Activ Health Platinum Premier ';
        this.plancode = 3;
  
        console.log(this.plan)
      }
      this.findSI(1)
    }
  
    findSI(id: any) {
  
  
  this.selectMemberPersonalAccident();
  this.selectMemberCriticalIllness();
  this.selectMemberInternationalCoverage();
  this.selectHospitalCash();
  
  
      if (this.policyType == 'multiIndividual') {
  
        
        let y: any;
        let premiumpre: number = 0;
        this.premiumshow = 0;
        for (let i = 0; i < this.modelarray.length; i++) {
          if (this.modelarray[i].dieseasecounter == 0) {
            this.modelarray[i].chronic = 'NCHR'
          }
  
          if (this.modelarray[i].selected) {
  
            this.modelarray[i].premium = 0;
  
            y = this.master.filter((x: any) => {
              if (x['familY_FLOATER'] == this.modelarray[i].gender && x["prE_EXISTING"] == this.modelarray[i].chronic
                && x['age'] == this.modelarray[i].age)
                return x;
            }
            );
  
            premiumpre = y[0][this.modelarray[i].sum] * 1 + this.modelarray[i].dieseasepremium * 1;
            let z = this.getZoneFactor(this.modelarray[i].sumtoshow);
            premiumpre = premiumpre * z;
            premiumpre = premiumpre * this.modelarray[i].roomfactor;
  
            if(this.modelarray[i].waiver)
            {
              premiumpre=premiumpre*1.2;
            }
            this.modelarray[i].premium = premiumpre;
            this.premiumshow = this.premiumshow * 1 + this.modelarray[i].premium * 1;
  
            if (this.tenure == '2 Year') {
              
              let a: number = parseInt(this.modelarray[i].age);
              a++;
              this.modelarray[i].age = a.toString();
              y = this.master.filter((x: any) => {
                if (x['familY_FLOATER'] == this.modelarray[i].gender && x["prE_EXISTING"] == this.modelarray[i].chronic
                  && x['age'] == this.modelarray[i].age)
                  return x;
              }
              );
              this.premiumshow = this.premiumshow * 1 - this.modelarray[i].premium * 1;
              premiumpre = y[0][this.modelarray[i].sum] * 1 + this.modelarray[i].dieseasepremium * 1;
              premiumpre = premiumpre * z;
              if(this.modelarray[i].waiver)
              {
                premiumpre=premiumpre*1.2;
              }
    
              premiumpre = premiumpre * this.modelarray[i].roomfactor;    //it will store base premium for every member;
              this.modelarray[i].premium = this.modelarray[i].premium * 1 + premiumpre * 1;
              this.premiumshow = this.premiumshow * 1 + this.modelarray[i].premium * 1;
              let d: number = parseInt(this.modelarray[i].age);
              d--;
              this.modelarray[i].age = d.toString();
            }
  
            if (this.tenure == '3 Year') {
              this.premiumshow = this.premiumshow * 1 - this.modelarray[i].premium * 1;
              let a: number = parseInt(this.modelarray[i].age);
              a++;
              this.modelarray[i].age = a.toString();
              y = this.master.filter((x: any) => {
                if (x['familY_FLOATER'] == this.modelarray[i].gender && x["prE_EXISTING"] == this.modelarray[i].chronic
                  && x['age'] == this.modelarray[i].age)
                  return x;
              }
              );
              
              premiumpre = y[0][this.modelarray[i].sum] * 1 + this.modelarray[i].dieseasepremium * 1;
              console.log(premiumpre)
              premiumpre = premiumpre * z;
              if(this.modelarray[i].waiver)
              {
                premiumpre=premiumpre*1.2;
              }
  
              premiumpre = premiumpre * this.modelarray[i].roomfactor;      //it will store base premium for every member;
              this.modelarray[i].premium = this.modelarray[i].premium * 1 + premiumpre * 1;
              let b: number = parseInt(this.modelarray[i].age);
              b++;
              this.modelarray[i].age = b.toString();
              y = this.master.filter((x: any) => {
                if (x['familY_FLOATER'] == this.modelarray[i].gender && x["prE_EXISTING"] == this.modelarray[i].chronic
                  && x['age'] == this.modelarray[i].age)
                  return x;
              }
              );
              premiumpre = y[0][this.modelarray[i].sum] * 1 + this.modelarray[i].dieseasepremium * 1;
              premiumpre = premiumpre * z;
    
              premiumpre = premiumpre * this.modelarray[i].roomfactor;
              if(this.modelarray[i].waiver)
              {
                premiumpre=premiumpre*1.2;
              }
    
              this.modelarray[i].premium = this.modelarray[i].premium * 1 + premiumpre * 1;
              this.premiumshow = this.premiumshow * 1 + this.modelarray[i].premium * 1;
  
              let c: number = parseInt(this.modelarray[i].age);
              c--;
              c--;
              this.modelarray[i].age = c.toString()
            }
          }
        }
        localStorage.setItem('sum', '')
      }
  
  
  
      if (this.policyType == 'familyFloater') {
  
        this.setFamilyFloater();
        this.setMembersString();
        this.premiumshow = 0;
        this.premiumvalue = 0;
        let y: any;
        if ((this.adultcount * 1 + this.kidcounter * 1) <= 1) {
  
          this.masterpremium = 0;
          return;
        }
        this.masterpremium = 0;
        y = 'Empty';
        let higherage: any;
        if (this.modelarray[0].selected && this.modelarray[1].selected) {
         if( this.modelarray[0].age >= this.modelarray[1].age)
         {
          higherage = this.modelarray[0].age ;
         }
         else{
          higherage=this.modelarray[1].age;
         }
        }
        else if(!this.modelarray[0].selected) { higherage = this.modelarray[1].age }
        else{
            higherage=this.modelarray[0].age;
        }
        y = this.master.filter((x: any) => {
          if (x['familY_FLOATER'] == this.familyFloater && x["prE_EXISTING"] == this.chornic
            && x['age'] == higherage)
            return x;
        }
        );
        this.premiumvalue = y[0][this.sum];
        if(this.modelarray[0].waiver)
        {
          this.premiumvalue=this.premiumvalue*1.2;
        }
        let z = this.getZoneFactor(this.sumindigits)
        this.premiumshow = this.premiumvalue * z * this.roomfactor;
  
        if (this.tenure == '2 Year') {
          let int: number = parseInt(higherage);
          int++;
          higherage = int.toString()
  
          y = this.master.filter((x: any) => {
            if (x['familY_FLOATER'] == this.familyFloater && x["prE_EXISTING"] == this.chornic
              && x['age'] == higherage)
              return x;
          }
          );
          this.premiumvalue = y[0][this.sum];
  
          if(this.modelarray[0].waiver)
          {
            this.premiumvalue=this.premiumvalue*1.2;
          }
    
  
          this.premiumvalue = this.premiumvalue * z * this.roomfactor
          this.premiumshow = this.premiumshow * 1 + this.premiumvalue * 1;
  
        }
  
        if (this.tenure == '3 Year') {
          let int: number = parseInt(higherage);
          int++;
          higherage = int.toString()
  
          y = this.master.filter((x: any) => {
            if (x['familY_FLOATER'] == this.familyFloater && x["prE_EXISTING"] == this.chornic
              && x['age'] == higherage)
              return x;
          }
          );
          this.premiumvalue = y[0][this.sum];
          if(this.modelarray[0].waiver)
          {
            this.premiumvalue=this.premiumvalue*1.2;
          }
    
  
          this.premiumvalue = this.premiumvalue * z * this.roomfactor;
          this.premiumshow = this.premiumshow * 1 + this.premiumvalue * 1;
  
          let int4: number = parseInt(higherage);
          int4++;
          higherage = int4.toString()
          y = this.master.filter((x: any) => {
            if (x['familY_FLOATER'] == this.familyFloater && x["prE_EXISTING"] == this.chornic
              && x['age'] == higherage)
              return x;
          }
          );
          this.premiumvalue = y[0][this.sum];
          if(this.modelarray[0].waiver)
          {
            this.premiumvalue=this.premiumvalue*1.2;
          }
          this.premiumvalue = this.premiumvalue * z * this.roomfactor;
          this.premiumshow = this.premiumshow * 1 + this.premiumvalue * 1;
        }
      }
  
      if (this.tenure == '2 Year') {
        this.premiumshow = this.premiumshow * 0.925;
        let a: any = (this.premiumshow).toFixed(4);
        this.premiumshow = parseInt(a);
      }
      if (this.tenure == '3 Year') {
        this.premiumshow = this.premiumshow * 0.9;
      }
      let counter: number = (this.adultcount * 1 + this.kidcounter * 1)
      if (this.policyType == 'multiIndividual' && counter == 2) {
        this.premiumshow = this.premiumshow * 0.95;
      }
      if (this.policyType == 'multiIndividual' && counter >= 3) {
        this.premiumshow = this.premiumshow * 0.9;
      }
  
  
      localStorage.setItem('sum', this.sumtoshow)
      setTimeout(()=>{
        this.findFinalPremium()
  
      },300)
    }
  
    setFamilyFloater() {
  
      this.familyFloater = '';
      let kidfloater='';
      if(this.kidcounter==1) kidfloater='Kid1';
      if(this.kidcounter==2) kidfloater='Kid1 + Kid2';
      if(this.kidcounter==3) kidfloater='Kid1 + Kid2 + Kid3';
  
      if (this.infoService.platinumPlan == 'platinumPremiere') {
        kidfloater='';
        if(this.kidcounter==1) kidfloater='Kid1';
        if(this.kidcounter==2) kidfloater='Kid1+Kid2';
        if(this.kidcounter==3) kidfloater='Kid1+Kid2+Kid3';
    
        for (let i = 0; i < this.modelarray.length; i++) {
          if (this.modelarray[i].selected == true && this.modelarray[i].age !== '') {
            if (i == 0) {
              this.familyFloater = this.familyFloater + this.modelarray[i].floater;
            }
            else if (i == 1 && this.modelarray[0].selected == false) {
              this.familyFloater = this.modelarray[0].floater;
            }
            else if(i==1 && this.modelarray[0].selected){
              this.familyFloater = this.familyFloater + '+' + this.modelarray[i].floater;
              }
          }
        };
        if(this.kidcounter>=1){
          this.familyFloater = this.familyFloater + '+' + kidfloater;
        }
  
      }
  
      else {
        for (let i = 0; i < this.modelarray.length; i++) {
          if (this.modelarray[i].selected == true && this.modelarray[i].age !== '') {
            if (i == 0) {
              this.familyFloater = this.modelarray[i].floater;
            }
            else if (i == 1 && this.modelarray[0].selected == false) {
              this.familyFloater = this.modelarray[0].floater;
            }
            else if(i==1 && this.modelarray[0].selected){
              this.familyFloater = this.familyFloater + ' + ' + this.modelarray[i].floater;
              }
          }
        }
        if(this.kidcounter>=1){
          this.familyFloater = this.familyFloater + ' + ' + kidfloater;
        }
      }
    }
  
    checkFloater() {
  
      if (this.infoService.platinumPlan == 'platinumPremiere') {
        if (
          this.familyFloater == 'Self' ||
          this.familyFloater == 'Self+Spouse+Kid1' ||
          this.familyFloater == 'Self+Spouse+Kid1+Kid2' ||
          this.familyFloater == 'Self+Spouse+Kid1+Kid2+Kid3' ||
          this.familyFloater == 'Self+Kid1' ||
          this.familyFloater == 'Self+Kid1+Kid2' ||
          this.familyFloater == 'Self+Kid1+Kid2+Kid3 ' ||
          this.familyFloater == 'Self+Spouse' 
        ) {
          this.isFloaterValid = true;
        }
        else {
          this.isFloaterValid = false;
        }
      }
      else {
        if (
          this.familyFloater == 'Self' ||
          this.familyFloater == 'Self + Spouse + Kid1' ||
          this.familyFloater == 'Self + Spouse + Kid1 + Kid2' ||
          this.familyFloater == 'Self + Spouse + Kid1 + Kid2 + Kid3' ||
          this.familyFloater == 'Self + Kid1' ||
          this.familyFloater == 'Self + Kid1 + Kid2' ||
          this.familyFloater == 'Self + Kid1 + Kid2 + Kid3' ||
          this.familyFloater == 'Self + Spouse'
        ) {
          this.isFloaterValid = true;
        }
        else {
          this.isFloaterValid = false;
        }
      }
  
      if (this.familyFloater == 'Self') {
        this.selectatleasttwomembers = true;
        setTimeout(() => { this.selectatleasttwomembers = false }, 1500)
      }
    }
  
    addson() {
      if (this.kidcounter ==3 && this.policyType=='familyFloater') {
        this.onlythreekidserror = true;
        setTimeout(() => {
          this.onlythreekidserror = false;
        }, 1500)
        return;
      }
  
      if (this.soncounter < 4 && this.soncounter >= 0) {
        let id = 6;
        id = id * 1 + this.soncounter;
        if (!this.modelarray[6].selected && id == 6) {
          this.soncounter++;
          this.modelarray[6].masterselected = true;
        }
        else {
          if (this.modelarray[--id].selected) {
            this.modelarray[++id].masterselected = true;
            this.soncounter++;
          }
        }
  
      }
      this.kidcounter = 0;
      this.kidcounter = this.daughtercounter * 1 + this.soncounter * 1;
    }
  
    removeson() {
      if (this.soncounter <= 4 && this.soncounter >= 1) {
        let id = 5;
        id = id * 1 + this.soncounter;
        this.modelarray[id].masterselected = false;
        this.modelarray[id].premium = 0;
  
        if (this.modelarray[id].age == '' || this.modelarray[id].age == null) {
          if (this.soncounter >= 1) {
            this.modelarray[id].masterselected = false;
            this.soncounter--;
          }
        }
        else {
          this.deleteselected = true;
          setTimeout(() => {
            this.selectmember(id);   
          }, 400);
  
        }
      }
      this.kidcounter = 0;
      this.kidcounter = this.daughtercounter * 1 + this.soncounter * 1;
    }
  
    adddaughter() {
      if (this.kidcounter ==3 && this.policyType=='familyFloater') {
        this.onlythreekidserror = true;
        setTimeout(() => {
          this.onlythreekidserror = false;
        }, 1500)
        return;
      }
  
      if (this.daughtercounter < 4 && this.daughtercounter >= 0) {
  
        let id = 2;
        id = id * 1 + this.daughtercounter;
  
        if (!this.modelarray[2].selected && id == 2) {
          this.daughtercounter++;
          this.modelarray[2].masterselected = true;
        }
        else {
          if (this.modelarray[--id].selected) {
            this.modelarray[++id].masterselected = true;
            this.daughtercounter++;
          }
        }
      }
      this.kidcounter = 0;
      this.kidcounter = this.daughtercounter * 1 + this.soncounter * 1;
    }
  
    removedaughter() {
      if (this.daughtercounter <= 4 && this.daughtercounter >= 1) {
  
        let id = 1;
        id = id * 1 + this.daughtercounter;
        this.modelarray[id].masterselected = false;
        this.modelarray[id].premium = 0;
  
        if (this.modelarray[id].age == '' || this.modelarray[id].age == null) {
          if (this.daughtercounter >= 1) {
            this.modelarray[id].masterselected = false;
            this.daughtercounter--;
          }
        }
        else {
          this.deleteselected = true;
          setTimeout(() => {
            this.selectmember(id);   // in this fn daughtercounter-- will take place
          }, 400);
        }
      }
      this.kidcounter = 0;
      this.kidcounter = this.daughtercounter * 1 + this.soncounter * 1;
    }
  
    setGender(event: any, id:any) {
      this.modelarray[id].gender=event.detail.value
      this.findSI(1)
    }
  
    setPolicyType(type: any) {
      if (localStorage.getItem('policytype') == 'multiIndividual') {
        localStorage.setItem('policytype', 'familyFloater');
        this.shownote = true;
        setTimeout(() => {
          this.shownote = false;
        }, 1500)
        localStorage.setItem('policyType2', 'FamilyFloater');
        this.policyType = 'familyFloater';
        this.resetdata();
      }
      else {
        this.policyType = 'multiIndividual'
        localStorage.setItem('policytype', 'multiIndividual');
        localStorage.setItem('policyType2', 'Multi Individual');
        this.resetdata();
  
      }
      this.findSI(1);
    }
  
    setEmpty() {
      this.familyFloater = '';
      this.membersString = '';
      this.premiumshow = 0;
      this.familyFloater = '';
      this.membersString = '';
    }
  
    setMembersString() {
      this.membersString = '';
      if (this.policyType == 'familyFloater' && this.isFloaterValid == false) {
        return;
      }
      let counter: number = 0;
      for (let i = 0; i < this.modelarray.length; i++) {
        if (this.modelarray[i].floater !== '' && !this.modelarray[i].iskid && this.modelarray[i].selected) {
          if (counter == 0) {
            this.membersString = this.modelarray[i].floater;
            counter = 1;
          } else
            this.membersString = this.membersString + " , " + this.modelarray[i].floater;
        }
      }
      if (this.kidcounter > 0) {
        this.membersString = this.membersString + ', ' + this.kidcounter + ' kids';
      }
    }
  
    setTenure(tenure: any) {
      this.tenurechange = true;
      setTimeout(() => {
        this.tenurechange = false;
      }, 700)
  
      this.tenureno = tenure.detail.value;
      if (this.tenureno == 1) {
        this.tenure = '1 Year';
        localStorage.setItem('tenure', '1 Year')
      }
      if (this.tenureno == 2) {
        this.tenure = '2 Year';
        localStorage.setItem('tenure', '2 Year')
  
      }
      if (this.tenureno == 3) {
        this.tenure = '3 Year';
        localStorage.setItem('tenure', '3 Year')
      }
  
      this.calDieseasePremium();
      this.addCovers()
    }
  
    addCovers() {
      if (this.coverArray[1].selected) this.selectAbhiProtect();
      if (this.coverArray[2].selected) this.selectMemberPersonalAccident();
      if (this.coverArray[3].selected) this.selectMemberCriticalIllness()
      if (this.coverArray[4].selected) this.selectMemberInternationalCoverage();
      if (this.coverArray[5].selected) this.selectHospitalCash();
      if (this.coverArray[7].selected) this.selectFutureSecure();
      if (this.coverArray[8].selected) this.selectCancerHospitalization();
      if (this.coverArray[9].selected) this.selectMemberTeleOpd();
      if (this.coverArray[10].selected) this.selectVaccineCover();
      if (this.coverArray[12].selected) this.selectopd();
  
    }
  
  
    
    resetCovers() {
  
    }
  
    setSI(sum: any, id: any) {
      if (this.policyType == 'multiIndividual') {
        this.modelarray[id].sum = sum.detail.value;
        this.modelarray[id].sumtoshow = this.sumService.set2(sum.detail.value);
        this.modelarray[id].suminlakhs=this.sumService.set(sum.detail.value)
      }
      if (this.policyType == 'familyFloater') {
        this.sum = sum.detail.value;
        this.modelarray[0].sum=sum.detail.value;
        this.modelarray[0].sumtoshow=this.sumService.set2(sum.detail.value)
        this.sumtoshow = this.sumService.set(this.sum);
        this.modelarray[0].suminlakhs=this.sumService.set(this.sum)
        this.sumtoshowfloater=this.sumService.set(this.sum);
      }
      this.tenurechange = true;
      setTimeout(() => {
        this.tenurechange = false;
      }, 700)
      if(id==0){
        this.checkIfPADefault();
      }
      this.findSI(1);
    }
  
    setAge(event: any, id: any) {
      if(this.plancode==1 && event.detail.value>=76){
        this.modelarray[id].age=76
      }else{
        this.modelarray[id].age = parseInt(event.detail.value);
      }
      this.selectmember(id);
    
      let maxage = 0;
      if (this.modelarray[0].age !== 'Age' && this.modelarray[1].age == 'Age') { maxage = this.modelarray[0].age }
      else if (this.modelarray[0].age == 'Age' && this.modelarray[1].age !== 'Age') { maxage = this.modelarray[1].age }
      else {
        if (this.modelarray[1].age > this.modelarray[0].age) { maxage = this.modelarray[1].age }
        else {
          maxage = this.modelarray[0].age;
        }
      };
        if(this.modelarray[0].selected || this.modelarray[1].selected){
    this.ageArray2 = [];
    this.ageArray2.push(this.ageArray.filter((x: any) => {
      if (x.value > maxage)
        return x;
    })
    )
    this.ageArray2 = this.ageArray2[0];
  }
    }
  
    setpin(){
      this.pincode=this.form.value.pincode;
  
    }
    setPincode() {
  
      let y: any = 0;
      y = this.pincodeService.pincodemaster.filter((x: any) => {
        if (x['pincode'] == this.pincode)
          return x;
      }
      );
  
      if (y == 0) {
        this.pincode = localStorage.getItem('pincode')
        return;
      }
  
      setTimeout(() => {
        if (y[0]['abhI_ZONE_MAP'] == 'Z001') {
          this.zone = 'Z001';
          localStorage.setItem('zone', 'Z001');
          localStorage.setItem('pincode', this.pincode);
  
        }
        if (y[0]['abhI_ZONE_MAP'] == 'Z002') {
          this.zone = 'Z002';
          localStorage.setItem('zone', 'Z002');
          localStorage.setItem('pincode', this.pincode)
  
        }
        if (y[0]['abhI_ZONE_MAP'] == 'Z003') {
          this.zone = 'Z003';
          localStorage.setItem('zone', 'Z003');
          localStorage.setItem('pincode', this.pincode)
        }
  
        this.checkIfPADefault();
  
        this.findSI(1);
        // this.findFinalPremium();
  
  
      }, 100)
    }
  
    getZoneFactor(sum: any) {
  
      //         when @SIval<=300000 and @zone='1'  THEN '0'          
      //    when @SIval<=300000 and @zone='2'  THEN '10'          
      //    when @SIval<=300000 and @zone='3'  THEN '23.5'          
      //    when @SIval>=400000 and @zone='1'  THEN '0'          
      //    when @SIval>=400000 and @zone='2'  THEN '9'          
      //    when @SIval>=400000 and @zone='3'  THEN '21.5'
  
      // for premiere
      // Zone	1	0	
      // Zone	2	9	
      // Zone	3	23	
  
      if (this.zone == 'Z001') {
        this.zonefactor = 1;
      }
      if (this.zone == 'Z002') {
        if (sum <= 300000) this.zonefactor = 0.9;
        if (sum >= 400000) this.zonefactor = 0.91;
      }
      if (this.zone == 'Z003') {
        if (sum <= 300000) this.zonefactor = 0.765;
        if (sum >= 400000) this.zonefactor = 0.785;
      }
  
      if (this.plancode == 3) {
        if (this.zone == 'Z001') { this.zonefactor = 1 }
        if (this.zone == 'Z002') { this.zonefactor = 0.91 }
        if (this.zone == 'Z003') { this.zonefactor = 0.77 }
  
      }
      return this.zonefactor;
    }
    setRoomTypeFloater(event: any) {
      this.roomfactor = event.detail.value;
      let p: any = this.roomfactor.toString()
      localStorage.setItem('roomfactor', p);
      if (this.roomfactor == 1) { localStorage.setItem('roomtypestring', 'single') }
      if (this.roomfactor == 1.1) { localStorage.setItem('roomtypestring', 'any') }
      if (this.roomfactor == 0.9) { localStorage.setItem('roomtypestring', 'shared') }
      this.findSI(1);
      this.findFinalPremium();
    }
  
    setRoomType(event: any, member: any) {
      this.modelarray[member.id].roomfactor = event.detail.value;
      let rf = event.detail.value;
      let p: any = this.roomfactor.toString()
      localStorage.setItem('roomfactor', p);
      if (rf == 1) { this.modelarray[member.id].roomtypestring = 'Single Ac' }
      if (rf == 1.1) { this.modelarray[member.id].roomtypestring = 'Any' }
      if (rf == 0.9) { this.modelarray[member.id].roomtypestring = 'Shared' }
      this.findSI(1);
      this.findFinalPremium();
    }
    
    iterate(id:any){
      
      for(let i=0;i<18;i++){
        if(id==i){
          if(this.coverArray[i].iterate!==true){
      this.coverArray[i].iterate=true;
          }
        }
         else{this.coverArray[i].iterate=false}
      }
    }
    selectAbhiProtect() {
      this.abhiPremiumTotal = 0;
  
  if(this.policyType.toLowerCase() =='multiindividual'){
  
    for (let i = 0; i < this.modelarray.length; i++) {
  
      if (this.modelarray[i].abhiprotect) {
        
        let y: any=null;
        y = this.abhimaster.abhimaster.filter((x: any) => {
          if (x['AdultCount'] == 1 && x['ChildCount'] == 0 && x['MinAge'] <= this.modelarray[i].age &&
            x['MaxAge'] >= this.modelarray[i].age && parseInt(x['MinSI']) <= parseInt(this.modelarray[i].sumtoshow) && parseInt(x['MaxSI']) >= parseInt(this.modelarray[i].sumtoshow)
          )
            return x;
        });
        let p;
        if(y!==null){
          p  = (y[0].Premium);
        }
        this.modelarray[i].abhiPremium = p;
        if (this.tenure == '2 Year') {
          let age: number = this.modelarray[i].age;
          age++;
          this.modelarray[i].age = age;
  
          let y: any;
          y = this.abhimaster.abhimaster.filter((x: any) => {
          if (x['AdultCount'] == 1 && x['ChildCount'] == 0 && x['MinAge'] <= this.modelarray[i].age &&
            x['MaxAge'] >= this.modelarray[i].age && parseInt(x['MinSI']) <= parseInt(this.modelarray[i].sumtoshow) && parseInt(x['MaxSI']) >= parseInt(this.modelarray[i].sumtoshow)
            )
              return x;
          });
          let p: any = (y[0].Premium);
          this.modelarray[i].abhiPremium = this.modelarray[i].abhiPremium * 1 + p * 1;
  
          age--;
          this.modelarray[i].age = age;
  
        }
        if (this.tenure == '3 Year') {
          let age: number = this.modelarray[i].age;
          age++;
          this.modelarray[i].age = age;
  
          let y: any;
          y = this.abhimaster.abhimaster.filter((x: any) => {
          if (x['AdultCount'] == 1 && x['ChildCount'] == 0 && x['MinAge'] <= this.modelarray[i].age &&
            x['MaxAge'] >= this.modelarray[i].age && parseInt(x['MinSI']) <= parseInt(this.modelarray[i].sumtoshow) && parseInt(x['MaxSI']) >= parseInt(this.modelarray[i].sumtoshow)
            )
              return x;
          });
          let t: any = (y[0].Premium);
          this.modelarray[i].abhiPremium = this.modelarray[i].abhiPremium * 1 + t * 1;
          age++;
          this.modelarray[i].age = age;
          let r: any;
          r = this.abhimaster.abhimaster.filter((x: any) => {
          if (x['AdultCount'] == 1 && x['ChildCount'] == 0 && x['MinAge'] <= this.modelarray[i].age &&
            x['MaxAge'] >= this.modelarray[i].age && parseInt(x['MinSI']) <= parseInt(this.modelarray[i].sumtoshow) && parseInt(x['MaxSI']) >= parseInt(this.modelarray[i].sumtoshow)
            )
              return x;
          });
          let k: any = (y[0].Premium);
          this.modelarray[i].abhiPremium = this.modelarray[i].abhiPremium * 1 + k * 1;
  
          age--;
          age--;
          this.modelarray[i].age = age;
        }
        if (this.modelarray[i].abhiPremium !== 0) {
          this.abhiPremiumTotal = this.abhiPremiumTotal * 1 + this.modelarray[i].abhiPremium * 1;
        }
        this.coverArray[1].premium = this.abhiPremiumTotal;
      }
    }
  
    if (this.tenure == '2 Year') {
      this.abhiPremiumTotal = this.abhiPremiumTotal * 0.925;
      this.abhiPremiumTotal = Math.round(this.abhiPremiumTotal);
    }
    if (this.tenure == '3 Year') {
      this.abhiPremiumTotal = this.abhiPremiumTotal * 0.9;
      this.abhiPremiumTotal = Math.round(this.abhiPremiumTotal);
  
    }
    if ((this.adultcount * 1 + this.kidcounter * 1) == 2) {
      this.abhiPremiumTotal = this.abhiPremiumTotal * 0.95
    }
    if ((this.adultcount * 1 + this.kidcounter * 1) >= 3) {
      this.abhiPremiumTotal = this.abhiPremiumTotal * 0.90
    }
  
  
    setTimeout(() => {
      this.findFinalPremium();
    }, 50)
  
  }
  else{
    this.modelarray[0].abhiprotect=true;
    this.modelarray[0].abhiPremium=0;
    this.coverArray[1].premium=0;
  
    for (let i = 0; i < this.modelarray.length; i++) {
      if (this.modelarray[i].abhiprotect) {
        console.log(this.modelarray[0].sumtoshow)
        let y: any=null;
        y = this.abhimaster.abhimaster.filter((x: any) => {
          if (x['AdultCount'] == this.adultcount && x['ChildCount'] == this.kidcounter && x['MinAge'] <= this.modelarray[i].age &&
            x['MaxAge'] >= this.modelarray[i].age && parseInt(x['MinSI']) <= this.modelarray[0].sumtoshow && parseInt(x['MaxSI']) >= this.modelarray[0].sumtoshow
          )
            return x;
        });
  
        let p;
        if(y!==null){
          p  = (y[0].Premium);
        }
        this.modelarray[i].abhiPremium = p;
  
        if (this.tenure == '2 Year') {
  
          let age: number = this.modelarray[i].age;
          age++;
          this.modelarray[i].age = age;
  
          let y: any;
          y = this.abhimaster.abhimaster.filter((x: any) => {
          if (x['AdultCount'] == this.adultcount && x['ChildCount'] == this.kidcounter && x['MinAge'] <= this.modelarray[i].age &&
            x['MaxAge'] >= this.modelarray[i].age && parseInt(x['MinSI']) <= this.modelarray[0].sumtoshow && parseInt(x['MaxSI']) >= this.modelarray[0].sumtoshow
            )
              return x;
          });
          let p: any = (y[0].Premium);
          this.modelarray[i].abhiPremium = this.modelarray[i].abhiPremium * 1 + p * 1;
          age--;
          this.modelarray[i].age = age;
        }
        if (this.tenure == '3 Year') {
          let age: number = this.modelarray[i].age;
          age++;
          this.modelarray[i].age = age;
          let y: any;
          y = this.abhimaster.abhimaster.filter((x: any) => {
          if (x['AdultCount'] == this.adultcount && x['ChildCount'] == this.kidcounter && x['MinAge'] <= this.modelarray[i].age &&
            x['MaxAge'] >= this.modelarray[i].age && parseInt(x['MinSI']) <= this.modelarray[0].sumtoshow && parseInt(x['MaxSI']) >= this.modelarray[0].sumtoshow
            )
              return x;
          });
          let t: any = (y[0].Premium);
          this.modelarray[i].abhiPremium = this.modelarray[i].abhiPremium * 1 + t * 1;
          age++;
          this.modelarray[i].age = age;
          let r: any;
          r = this.abhimaster.abhimaster.filter((x: any) => {
          if (x['AdultCount'] == this.adultcount && x['ChildCount'] == this.kidcounter && x['MinAge'] <= this.modelarray[i].age &&
            x['MaxAge'] >= this.modelarray[i].age && parseInt(x['MinSI']) <= parseInt(this.modelarray[i].sumtoshow) && parseInt(x['MaxSI']) >= parseInt(this.modelarray[i].sumtoshow)
            )
              return x;
          });
          let k: any = (y[0].Premium);
          this.modelarray[i].abhiPremium = this.modelarray[i].abhiPremium * 1 + k * 1;
          
          age--;
          age--;
          this.modelarray[i].age = age;
        }
        if (this.modelarray[i].abhiPremium !== 0) {
          this.abhiPremiumTotal = this.abhiPremiumTotal * 1 + this.modelarray[i].abhiPremium * 1;
        }
        
        if(this.tenurefactor)
        this.coverArray[1].premium = this.abhiPremiumTotal;
        if (this.tenure == '2 Year') {
          this.tenurefactor = 2;
        }
        if (this.tenure == '3 Year') {
          this.tenurefactor = 3
        }
        if(this.tenurefactor==2){
          this.abhiPremiumTotal=this.abhiPremiumTotal*0.925;
        }
        if(this.tenurefactor==3){
          this.abhiPremiumTotal=this.abhiPremiumTotal*0.9;
        }
      }
    }
  
    setTimeout(() => {
      this.findFinalPremium();
    }, 50)
  
  }
    }
  
    removeAbhiProtect() {
      for (let i = 0; i < this.modelarray.length; i++) {
        if (this.modelarray[i].selected) {
          this.modelarray[i].abhiprotect = false;
          this.modelarray[i].abhiPremium = ''
        }
        this.abhiPremiumTotal = 0;
      }
      this.coverArray[1].premium = '';
      this.findFinalPremium();
    }
  
    selectPA() {
      for (let i = 0; i < this.modelarray.length; i++) {
        if (this.plancode == 3 && this.modelarray[i].iskid) {
          this.modelarray[i].pASI = '1000000'
        }
        if (this.plancode !== 3 && this.modelarray[i].iskid) {
          this.modelarray[i].pASI = '500000'
        }
      }
    }
  
    setFactor(value: number) {
      let factor: any;
      switch (value) {
        case 1:
          factor = 0.47;
          break;
  
        case 2:
          factor = 0.75;
          break;
  
        case 3:
          factor = 0.890;
          break;
      }
      return factor;
    }
  
    removePersonalAccident() {
       this.class=1;
  
      for (let i = 0; i < this.modelarray.length; i++) {
        if (this.modelarray[i]) {
          this.modelarray[i].personalaccident = false;
          this.modelarray[i].pAPremium = 0;
          this.modelarray[i].riskfactor=1;
        };
      }
      this.personalAccidentPremium = 0;
      this.coverArray[2].premium = '';
  
    this.findSI(0)
      // this.findFinalPremium();
    }
  
    setEarningPersonalAccident(event: any, id: any) {
  
    }
  
    selectMemberPersonalAccident() {
      let factor: any;
      this.personalAccidentPremium = 0;
      this.showloader = true;
      setTimeout(() => {
        this.showloader = false;
      }, 800)
  
  
      for (let i = 0; i < this.modelarray.length; i++) {
        if (!this.modelarray[i].personalaccident) {
          if (this.personalAccidentPremium! <= 0) {
            this.modelarray[i].pAPremium = 0;
          }
          this.modelarray[i].pAPremium = 0;
        }
        else {
          factor = this.setFactor(this.modelarray[i].riskfactor);
          this.modelarray[i].pAPremium = (this.modelarray[i].pASI / 1000) * factor;
          this.modelarray[i].pAPremium = parseInt(this.modelarray[i].pAPremium).toFixed(4)
          if (this.modelarray[i].pAPremium !== 0) {
            this.personalAccidentPremium = this.personalAccidentPremium * 1 + this.modelarray[i].pAPremium * 1;
          }
        }
      }
  
      if (this.tenure == '2 Year') {
        this.personalAccidentPremium = this.personalAccidentPremium * 2;
        this.personalAccidentPremium = this.personalAccidentPremium * 0.925;
        this.personalAccidentPremium = Math.round(this.personalAccidentPremium);
      }
      if (this.tenure == '3 Year') {
        this.personalAccidentPremium = this.personalAccidentPremium * 3;
        this.personalAccidentPremium = this.personalAccidentPremium * 0.9;
        this.personalAccidentPremium = Math.round(this.personalAccidentPremium);
  
      }
      if ((this.adultcount * 1 + this.kidcounter * 1) == 2 && this.policyType == 'multiIndividual') {
        this.personalAccidentPremium = this.personalAccidentPremium * 0.95
      }
      if ((this.adultcount * 1 + this.kidcounter * 1) > 2 && this.policyType == 'multiIndividual') {
        this.personalAccidentPremium = this.personalAccidentPremium * 0.90
      }
  
      setTimeout(() => {
        console.log(' PA all premium >>>' + this.personalAccidentPremium)
        this.coverArray[2].premium = this.personalAccidentPremium;
  
  
        // this.findFinalPremium();
      }, 50)
    }
  
    setRFPersonalAccident(event: any, member: any) {
  
      let ids=event.detail.value;
      let obj=this.RiskArray.filter(x=>x.ID==ids)
      this.modelarray[member.id].riskfactor = obj[0].Risk_class;
        console.log(this.modelarray[member.id].member + ' riskfactor ' + this.modelarray[member.id].riskfactor)
      this.personalAccidentPremium = 0;
      this.modelarray[member.id].personalaccident=true;
      // this.selectMemberPersonalAccident();
      this.findSI(0);
    }
  
  
    setSIPersonalAccident(event: any, id: any) {
  
      this.modelarray[id].pASI = event.detail.value;
      if (event.detail.value == '1000000') { this.modelarray[id].pASIInLakhs = '10 Lakhs' }
      if (event.detail.value == '1500000') { this.modelarray[id].pASIInLakhs = '15 Lakhs' }
      if (event.detail.value == '2000000') { this.modelarray[id].pASIInLakhs = '20 Lakhs' }
      if (event.detail.value == '3000000') { this.modelarray[id].pASIInLakhs = '30 Lakhs' }
      if (event.detail.value == '5000000') { this.modelarray[id].pASIInLakhs = '50 Lakhs' }
      if (event.detail.value == '10000000') { this.modelarray[id].pASIInLakhs = '1 Cr' }
  
      this.personalAccidentPremium = 0;
      this.modelarray[id].personalaccident=true;
      // this.selectMemberPersonalAccident();
      this.findSI(0);
  
    }
  
  
    /// critical illnes functions
  
    setCriticalIllnessFactor(age: any) {
      if (this.infoService.platinumPlan == 'platinumEnhanced' || this.infoService.platinumPlan == 'platinumEssential') {
        if (age >=66 && age < 100) this.criticalillnessfactor = 61.325;
        if (age >= 61 && age < 66) this.criticalillnessfactor = 40.997;
        if (age >= 56 && age < 61) this.criticalillnessfactor = 26.400;
        if (age >= 51 && age <56) this.criticalillnessfactor = 15.620;
        if (age >=46 && age <51) this.criticalillnessfactor = 9.977;
        if (age >=41 && age < 46) this.criticalillnessfactor = 6.402;
        if (age >= 36 && age < 41) this.criticalillnessfactor = 3.905;
        if (age >= 26 && age < 36) this.criticalillnessfactor = 2.156;
        if (age >= 18 && age < 26) this.criticalillnessfactor = 1.364;
      }
      if (this.infoService.platinumPlan == 'platinumPrmiere') {
        if (age >= 66 && age <= 99) this.criticalillnessfactor = 55.7455;
        if (age >= 61 && age <= 65) this.criticalillnessfactor = 37.2727;
        if (age >= 56 && age <= 60) this.criticalillnessfactor = 24;
        if (age >= 51 && age <= 55) this.criticalillnessfactor = 14.2;
        if (age >= 46 && age <= 50) this.criticalillnessfactor = 9.07273;
        if (age >= 41 && age <= 45) this.criticalillnessfactor = 5.81818;
        if (age >= 36 && age <= 40) this.criticalillnessfactor = 3.54545;
        if (age >= 26 && age <= 35) this.criticalillnessfactor = 1.96364;
        if (age >= 18 && age <= 25) this.criticalillnessfactor = 1.23636;
      }
    }
  
    selectCriticalIllness() {
  
    }
    removeCriticalIllness() {
  
      for (let i = 0; i < this.modelarray.length; i++) {
        if (this.modelarray[i]) {
          this.modelarray[i].criticalillness = false;
          this.modelarray[i].cIPremium = 0;
        };
      }
      this.criticalIllnessPremium = 0;
      this.coverArray[3].premium = '';
  
      this.findSI(0);
  
    }
  
    selectMemberCriticalIllness() {
  
      this.criticalIllnessPremium = 0;
      for (let i = 0; i < this.modelarray.length; i++) {
        if (!this.modelarray[i].criticalillness) {
          this.modelarray[i].cIPremium = 0;
        }
        else {
          this.setCriticalIllnessFactor(this.modelarray[i].age)
          this.modelarray[i].cIPremium = (this.modelarray[i].cISI * this.criticalillnessfactor) / 1000;
  
          if (this.tenure == '2 Year') {
            let age: number = this.modelarray[i].age;
            age++;
            this.setCriticalIllnessFactor(age)
            let nextyearpremium: number = 0;
            nextyearpremium = (this.modelarray[i].cISI * this.criticalillnessfactor) / 1000;
            this.modelarray[i].cIPremium = this.modelarray[i].cIPremium * 1 + (nextyearpremium) * 1;
  
          }
          if (this.tenure == '3 Year') {
            let age: number = this.modelarray[i].age;
            age++;
            this.setCriticalIllnessFactor(age)
            let nextyearpremium: number = 0;
            nextyearpremium = (this.modelarray[i].cISI * this.criticalillnessfactor) / 1000;
            this.modelarray[i].cIPremium = this.modelarray[i].cIPremium * 1 + (nextyearpremium) * 1;
  
            age++;
            this.setCriticalIllnessFactor(age)
            let nextnextyearpremium: number = 0;
            nextnextyearpremium = (this.modelarray[i].cISI * this.criticalillnessfactor) / 1000;
            this.modelarray[i].cIPremium = this.modelarray[i].cIPremium * 1 + (nextnextyearpremium) * 1;
  
          }
          if (this.modelarray[i].cIPremium !== 0) {
            this.criticalIllnessPremium = this.criticalIllnessPremium * 1 + this.modelarray[i].cIPremium * 1;
          }
        }
  
      }
      setTimeout(() => {
        if (this.tenure == '2 Year') {
          this.criticalIllnessPremium = this.criticalIllnessPremium * 1;
          this.criticalIllnessPremium = this.criticalIllnessPremium * 0.925;
          this.criticalIllnessPremium = Math.round(this.criticalIllnessPremium);
        }
        if (this.tenure == '3 Year') {
          this.criticalIllnessPremium = this.criticalIllnessPremium * 1;
          this.criticalIllnessPremium = this.criticalIllnessPremium * 0.9;
          this.criticalIllnessPremium = Math.round(this.criticalIllnessPremium);
        }
  
        if ((this.adultcount * 1 + this.kidcounter * 1) == 2 && this.policyType == 'multiIndividual') {
          this.criticalIllnessPremium = this.criticalIllnessPremium * 0.95;
        }
        if ((this.adultcount * 1 + this.kidcounter * 1) >= 3 && this.policyType == 'multiIndividual') {
          this.criticalIllnessPremium = this.criticalIllnessPremium * 0.90;
        }
  
        this.criticalIllnessPremium=parseInt(this.criticalIllnessPremium.toFixed(2));
        console.log('CI premium' + this.criticalIllnessPremium)
        this.coverArray[3].premium = this.criticalIllnessPremium.toFixed(2);
  
      
      }, 10)
    }
  
    setSICriticalIllness(event: any, id: any) {
      this.criticalIllnessPremium = 0;
      this.modelarray[id].cISI = event.detail.value;
      this.modelarray[id].criticalillness=true;
      this.findSI(0);
    }
  
    // International Coverage
  
    setSIInternationalCoverage(event: any, id: any) {
      this.modelarray[id].iCSI = event.detail.value;
      this.internationalCoveragePremium = 0;
      this.modelarray[id].internationalcoverage=true;
      this.findSI(0); 
     }
  
    setICPremium(i: any) {
      let a: any = this.modelarray[i].age;
  
      if (this.modelarray[i].iCSI == '30000000') {
  
        if (a >= 0 && a <= 4) { this.modelarray[i].iCPremium = 9440 };
        if (a >= 5 && a <= 17) { this.modelarray[i].iCPremium = 9373 };
        if (a >= 18 && a <= 25) { this.modelarray[i].iCPremium = 9373 };
        if (a >= 26 && a <= 35) { this.modelarray[i].iCPremium = 10314 };
        if (a >= 36 && a <= 40) { this.modelarray[i].iCPremium = 17394 };
        if (a >= 41 && a <= 45) { this.modelarray[i].iCPremium = 18835 };
        if (a >= 46 && a <= 50) { this.modelarray[i].iCPremium = 30534 };
        if (a >= 51 && a <= 55) { this.modelarray[i].iCPremium = 34765 };
        if (a >= 56 && a <= 60) { this.modelarray[i].iCPremium = 51973 };
        if (a >= 61 && a <= 65) { this.modelarray[i].iCPremium = 80507 };
        if (a >= 66 && a <= 70) { this.modelarray[i].iCPremium = 120824 };
        if (a >= 71 && a <= 75) { this.modelarray[i].iCPremium = 178850 };
        if (a >= 76 && a <= 99) { this.modelarray[i].iCPremium = 261870 };
      }
      if (this.modelarray[i].iCSI == '60000000') {
        if (a >= 0 && a <= 4) { this.modelarray[i].iCPremium = 11800 };
        if (a >= 5 && a <= 17) { this.modelarray[i].iCPremium = 11717 };
        if (a >= 18 && a <= 25) { this.modelarray[i].iCPremium = 11717 };
        if (a >= 26 && a <= 35) { this.modelarray[i].iCPremium = 12890 };
        if (a >= 36 && a <= 40) { this.modelarray[i].iCPremium = 21744 };
        if (a >= 41 && a <= 45) { this.modelarray[i].iCPremium = 23546 };
        if (a >= 46 && a <= 50) { this.modelarray[i].iCPremium = 38168 };
        if (a >= 51 && a <= 55) { this.modelarray[i].iCPremium = 43456 };
        if (a >= 56 && a <= 60) { this.modelarray[i].iCPremium = 64968 };
        if (a >= 61 && a <= 65) { this.modelarray[i].iCPremium = 100634 };
        if (a >= 66 && a <= 70) { this.modelarray[i].iCPremium = 151030 };
        if (a >= 71 && a <= 75) { this.modelarray[i].iCPremium = 223565 };
        if (a >= 76 && a <= 99) { this.modelarray[i].iCPremium = 327336 };
      }
    }
  
    removeInternationalCoverage() {
      for (let i = 0; i < this.modelarray.length; i++) {
        if (this.modelarray[i]) {
          this.modelarray[i].internationalcoverage = false;
          this.modelarray[i].iCPremium = 0;
        };
      }
      this.internationalCoveragePremium = 0;
      this.coverArray[4].premium = '';
  
      this.findSI(0);
    }
  
    selectMemberInternationalCoverage() {
      this.internationalCoveragePremium = 0;
      for (let i = 0; i < this.modelarray.length; i++) {
        if (!this.modelarray[i].internationalcoverage) {
          this.modelarray[i].iCPremium = 0;
        }
        else {
          this.setICPremium(i);
          this.modelarray[i].iCPremium = parseInt(this.modelarray[i].iCPremium).toFixed(4)
          
          if (this.tenure == '2 Year') {
  
            let age: number = this.modelarray[i].age;
            age++;
            this.modelarray[i].age = age;
            let premiumpre: number = this.modelarray[i].iCPremium;
            this.setICPremium(i);
            this.modelarray[i].iCPremium = this.modelarray[i].iCPremium * 1 + (premiumpre) * 1;
            age--;
            this.modelarray[i].age = age;
          }
          if (this.tenure == '3 Year') {
            let age: number = this.modelarray[i].age;
            age++;
            this.modelarray[i].age = age;
            let premiumpre: number = this.modelarray[i].iCPremium;
            this.setICPremium(i);
            this.modelarray[i].iCPremium = this.modelarray[i].iCPremium * 1 + (premiumpre) * 1;
  
            age++;
            this.modelarray[i].age = age;
            let premiumprepre: number = this.modelarray[i].iCPremium;
            this.setICPremium(i);
            this.modelarray[i].iCPremium = this.modelarray[i].iCPremium * 1 + (premiumprepre) * 1;
            
            age--;
            age--;
            this.modelarray[i].age = age;
  
          }
  
          if (this.modelarray[i].iCPremium !== 0) {
            this.internationalCoveragePremium = this.internationalCoveragePremium * 1 + this.modelarray[i].iCPremium * 1;
          }
        }
      }
      setTimeout(() => {
        if (this.tenure == '2 Year') {
          this.internationalCoveragePremium = this.internationalCoveragePremium * 0.925;
          this.internationalCoveragePremium = Math.round(this.internationalCoveragePremium);
        }
        if (this.tenure == '3 Year') {
          this.internationalCoveragePremium = this.internationalCoveragePremium * 0.9;
          this.internationalCoveragePremium = Math.round(this.internationalCoveragePremium);
        }
  
        if ((this.adultcount * 1 + this.kidcounter * 1) == 2 && this.policyType == 'multiIndividual') {
          this.internationalCoveragePremium = this.internationalCoveragePremium * 0.95;
        }
        if ((this.adultcount * 1 + this.kidcounter * 1) >= 3 && this.policyType == 'multiIndividual') {
          this.internationalCoveragePremium = this.internationalCoveragePremium * 0.90;
        }
  
        this.coverArray[4].premium = this.internationalCoveragePremium;
  
        // this.findFinalPremium();
  
      }, 50)
    }
  
  // waiver of copay
  
  selectWaiver() {
    if(this.policyType=='familyFloater'){
      this.modelarray[0].waiver=true;
    }
    this.findSI(1);
  }
  
  removeWaiver() {
    for (let i = 0; i < this.modelarray.length; i++) {
      if (this.modelarray[i].selected) {
        this.modelarray[i].waiver = false;
      }
       this.waiverPremiumTotal = 0;
    }
    this.coverArray[11].premium = '';
    this.findSI(1);
    this.findFinalPremium();
  }
  
  // opd
  
  switchopd(sum:any){
  
  parseInt(sum);
  let value=1;
  sum==15000 ? value=4494:'';
  sum==16000 ? value=5344:'';
  sum==17000 ? value=6195:'';
  sum==18000 ? value=7045:'';
  
  sum==19000 ? value=7896:'';
  sum==20000 ? value=8764:'';
  sum==21000 ? value=9463:'';
  sum==22000 ? value=10301:'';
  sum==23000 ? value=11139:'';
  
  sum==24000 ? value=11977:'';
  sum==25000 ? value=12816:'';
  sum==26000 ? value=13460:'';
  sum==27000 ? value=14286:'';
  sum==28000 ? value=15112:'';
  
  sum==29000 ? value=15938:'';
  sum==30000 ? value=16764:'';
  
    return value;
  }
  
  selectopd(){
  
  this.opdPremium=0;
  let yearfactor=1;
  if(this.tenure=='2 Year') yearfactor=2;
  if(this.tenure=='3 Year') yearfactor=3;
  
  if(this.policyType=='multiIndividual'){
    for (let i = 0; i < this.modelarray.length; i++) {
      if(this.modelarray[i].opd ){
  
        let value=this.switchopd(this.modelarray[i].opdSI);
        this.modelarray[i].opdPremium = value*yearfactor;
        this.opdPremium=this.opdPremium+this.modelarray[i].opdPremium;
      }
      } 
  }
  else{
    this.opdPremium=this.switchopd(parseInt(this.modelarray[0].opdSI)) * yearfactor * (this.adultcount*1+this.kidcounter*1);
  }
  if (this.tenure == '2 Year') {
    this.opdPremium = this.opdPremium * 0.925;
    this.opdPremium = Math.round(this.opdPremium);
  }
  if (this.tenure == '3 Year') {
    this.opdPremium = this.opdPremium * 0.9;
    this.opdPremium = Math.round(this.opdPremium);
  }
  if ((this.adultcount * 1 + this.kidcounter * 1) == 2 && this.policyType == 'multiIndividual') {
    this.opdPremium = this.opdPremium * 0.95;
  }
  if ((this.adultcount * 1 + this.kidcounter * 1) >= 3 && this.policyType == 'multiIndividual') {
    this.opdPremium = this.opdPremium * 0.90;
  }
  
  
  this.coverArray[12].premium=this.opdPremium;
  
  this.findSI(1);
  
  }
  
  
  removeopd(){
    for (let i = 0; i < this.modelarray.length; i++) {
      if (this.modelarray[i]) {
        this.modelarray[i].opd = false;
        this.modelarray[i].opdPremium = 0;
      };
    }
     this.opdPremium = 0;
    this.coverArray[12].premium = '';
    this.findFinalPremium();
  }
  
  setSIopd(event:any,id:any){
    if(this.policyType=='multiIndividual'){
      this.modelarray[id].opdSI = event.detail.value;
    }
    else{
  this.modelarray[0].opdSI=event.detail.value;
    }
    this.opdPremium = 0;
    this.modelarray[id].opd=true;
    this.selectopd();
  }
  
  selectMemberopd(){
  this.selectopd()
  }
    /// hospital daily cash
  
    setSIHospitalCash(event: any) {
      this.hCSI = event.detail.value;
      this.hospitalCashPremium = 0;
      // this.selectHospitalCash();
      this.findSI(0);
    }
  
    selectHospitalCash() {
  
      this.hospitalCashPremium = 0;
  
      for (let i = 0; i < this.modelarray.length; i++) {
        
        let y: any;
        let gender: number;
  
        if (this.modelarray[i].selected && this.coverArray[5].selected) {
          this.modelarray[i].hcPremium=0;
          if (this.modelarray[i].gender == 'Female') { gender = 0 }
          if (this.modelarray[i].gender == 'Male') { gender = 1 }
  
          y = this.hospitalmaster.hospitalcash.filter((x: any) => {
            if (x['age'] == this.modelarray[i].age && x['gender'] == gender && x['sumInsured'] == this.hCSI)
              return x;
          });
          let p: any;
          p = y[0]['premium'];
  
          this.modelarray[i].hCPremium = p;
          this.modelarray[i].hCPremium = parseInt(this.modelarray[i].hCPremium).toFixed(4);
  
          if (this.tenure == '2 Year') {
  
            let age: number = this.modelarray[i].age;
            age++;
            this.modelarray[i].age = age;
  
              y = this.hospitalmaster.hospitalcash.filter((x: any) => {
                if (x['age'] == this.modelarray[i].age && x['gender'] == gender && x['sumInsured'] == this.hCSI)
                  return x;
              });
  
              let p: any;
              p = y[0]['premium'];
  
              this.modelarray[i].hCPremium = this.modelarray[i].hCPremium * 1 + p * 1;
              age--;
              this.modelarray[i].age = age;
            
          }
  
          if (this.tenure == '3 Year') {
            
            let age: number = this.modelarray[i].age;
            age++;
            this.modelarray[i].age = age;
  
              y = this.hospitalmaster.hospitalcash.filter((x: any) => {
                if (x['age'] == this.modelarray[i].age && x['gender'] == gender && x['sumInsured'] == this.hCSI)
                  return x;
              });
  
              let p: any;
              p = y[0]['premium'];
  
              this.modelarray[i].hCPremium = this.modelarray[i].hCPremium * 1 + p * 1;
            
  
            age++;
            this.modelarray[i].age = age;
      
  
              y = this.hospitalmaster.hospitalcash.filter((x: any) => {
                if (x['age'] == this.modelarray[i].age && x['gender'] == gender && x['sumInsured'] == this.hCSI)
                  return x;
              });
  
              let p2: any;
              p2 = y[0]['premium'];
  
              this.modelarray[i].hCPremium = this.modelarray[i].hCPremium * 1 + p2 * 1;
            
            age--;
            age--;
            this.modelarray[i].age = age;
          }
  
          if (this.modelarray[i].hCPremium !== 0) {
            this.hospitalCashPremium = this.hospitalCashPremium * 1 + this.modelarray[i].hCPremium * 1;
          }
    
        }
  
      }
      if(this.tenure == "2 Year"){
        this.hospitalCashPremium = this.hospitalCashPremium * 0.925;
      }
      else if(this.tenure == "3 Year"){
        this.hospitalCashPremium = this.hospitalCashPremium * 0.9;
      }
      if ((this.adultcount * 1 + this.kidcounter * 1) == 2 && this.policyType == 'multiIndividual') {
        this.hospitalCashPremium = this.hospitalCashPremium * 0.95;
      }
      if ((this.adultcount * 1 + this.kidcounter * 1) >= 3 && this.policyType == 'multiIndividual') {
        this.hospitalCashPremium = this.hospitalCashPremium * 0.90;
      }
      this.coverArray[5].premium = this.hospitalCashPremium;
  
  
    }
  
    removeHospitalCash() {
  
      for (let i = 0; i < this.modelarray.length; i++) {
        if (this.modelarray[i]) {
          this.modelarray[i].hospitalcashselected = false;
          this.modelarray[i].hCPremium = 0;
        };
      }
      this.hospitalCashPremium = 0;
      this.coverArray[5].premium = '';
  
      this.findSI(0);
    }
  
  
    selectMemberFutureSecure(id: any) {
      this.selectFutureSecure();
    }
    
    selectFutureSecure() {
  
      let costobject: any = 0;
      let cost: any = 0;
      this.futureSecurePremium = 0;
      if (this.policyType == 'multiIndividual') {
        for (let i = 0; i < this.modelarray.length; i++) {
  
          if (this.modelarray[i].selected) {
            if (this.modelarray[i].futuresecure) {
              cost = 0;
              costobject = 0;
              this.modelarray[i].fCPremium = 0;
              costobject = this.dataService.futureSecurePremium.filter((x: any) => {
                if (x['minAge'] <= this.modelarray[i].age && x['maxAge'] >= this.modelarray[i].age && x['adultCount'] == 1
                  && x['childCount'] == 0)
                  return x;
              });
              cost = costobject[0][this.modelarray[i].sum];
              this.modelarray[i].fCPremium = cost * 1;
  
              if (this.tenure == '2 Year') {
                cost = costobject[0][this.modelarray[i].sum];
                let costobject2 = this.dataService.futureSecurePremium.filter((x: any) => {
                  if (x['minAge'] < this.modelarray[i].age && x['maxAge'] > this.modelarray[i].age && x['adultCount'] == 1
                    && x['childCount'] == 0)
                    return x;
                });
  
                cost = cost * 1 + costobject2[0][this.modelarray[i].sum] * 1;
                this.modelarray[i].fCPremium = cost;
  
              }
  
              if (this.tenure == '3 Year') {
                cost = costobject[0][this.modelarray[i].sum];
                let tempselfage: any = this.modelarray[i].age;
                let b: number = parseInt(tempselfage);
                b++;
                this.modelarray[i].age = b.toString();
                let costobject3 = this.dataService.futureSecurePremium.filter((x: any) => {
                  if (x['minAge'] <= tempselfage && x['maxAge'] >= tempselfage && x['adultCount'] == 1
                    && x['childCount'] == 0)
                    return x;
                });
  
                cost = cost * 1 + costobject3[0][this.modelarray[i].sum] * 1;
  
                let q: number = parseInt(tempselfage);
                q++;
                this.modelarray[i].age = q.toString();
                let costobject4 = this.dataService.futureSecurePremium.filter((x: any) => {
                  if (x['minAge'] <= tempselfage && x['maxAge'] >= tempselfage && x['adultCount'] == 1
                    && x['childCount'] == 0)
                    return x;
                });
  
                cost = cost * 1 + costobject4[0][this.modelarray[i].sum] * 1;
                this.modelarray[i].fCPremium = cost;
  
              }
  
              if((this.adultcount+this.kidcounter)==2){
                cost=cost*0.95;
              }
              if((this.adultcount+this.kidcounter)>=3){
                cost=cost*0.9;
              }
              this.futureSecurePremium = this.futureSecurePremium * 1 + cost * 1;
          
            }
          }
        }
      }
  
      if (this.policyType == 'familyFloater') {
  
        this.futureSecurePremium = 0;
        costobject = this.dataService.futureSecurePremium.filter((x: any) => {
          if (x['minAge'] <= this.modelarray[0].age && x['maxAge'] >= this.modelarray[0].age && x['adultCount'] == this.adultcount
            && x['childCount'] == this.kidcounter)
  
            return x;
        });
        cost = costobject[0][this.sum]
        this.futureSecurePremium = cost;
  
        if (this.tenure == '2 Year') {
          let tempselfage: any = this.modelarray[0].age;
          let b: number = parseInt(tempselfage);
          b++;
          this.modelarray[0].age = b.toString();
  
          let costobject2 = this.dataService.futureSecurePremium.filter((x: any) => {
            if (x['minAge'] <= this.modelarray[0].age && x['maxAge'] >= this.modelarray[0].age && x['adultCount'] == this.adultcount
              && x['childCount'] == this.kidcounter)
              return x;
          });
  
          cost = cost * 1 + costobject2[0][this.sum] * 1;
          this.futureSecurePremium = cost;
          b--;
          this.modelarray[0].age = b;
        }
  
        if (this.tenure == '3 Year') {
  
          let tempselfage: any = this.modelarray[0].age;
          let b: number = parseInt(tempselfage);
          b++;
          this.modelarray[0].age = b.toString();
          let costobject3 = this.dataService.futureSecurePremium.filter((x: any) => {
            if (x['minAge'] <= this.modelarray[0].age  && x['maxAge'] >= this.modelarray[0].age  && x['adultCount'] == this.adultcount
              && x['childCount'] == this.kidcounter)
              return x;
          });
          cost = cost * 1 + costobject3[0][this.sum] * 1;
  
          let q: number = parseInt( this.modelarray[0].age);
          q++;
          this.modelarray[0].age = q.toString();
  
          let costobject4 = this.dataService.futureSecurePremium.filter((x: any) => {
            if (x['minAge'] <  this.modelarray[0].age && x['maxAge'] >  this.modelarray[0].age && x['adultCount'] == this.adultcount
              && x['childCount'] == this.kidcounter)
              return x;
          });
          cost = cost * 1 + costobject4[0][this.sum] * 1;
          this.futureSecurePremium = cost;
  
          q--;
          q--;
          this.modelarray[0].age = q;
        }
      }
    
      if (this.tenure == '2 Year') {
        this.futureSecurePremium = this.futureSecurePremium * 0.925;
      }
      if (this.tenure == '3 Year') {
        this.futureSecurePremium = this.futureSecurePremium * 0.9;
      }
      this.coverArray[7].premium = this.futureSecurePremium;
       setTimeout(() => {
        this.findFinalPremium();
        }, 50)
    }
  
    removeFutureSecure() {
      this.futuresecureselected = false;
      for (let i = 0; i < this.modelarray.length; i++) {
        if (this.modelarray[i]) {
          this.modelarray[i].futuresecure = false;
          this.modelarray[i].fCPremium = 0;
        };
      }
      this.futureSecurePremium = 0;
      this.coverArray[7].premium = 0;
      this.findFinalPremium();
    }
  
    /// cancer hospitalization
  
    selectMemberCancerHospitalization(id: any) {
      this.selectCancerHospitalization();
    }
  
    selectCancerHospitalization() {
      let costobject: any = 0;
      let cost: any = 0;
      console.log('in select cancer hospitalizatoin >> ' + this.policyType)
      this.cancerHospitalizationPremium = 0;
  
      if (this.policyType == 'multiIndividual') {
        for (let i = 0; i < this.modelarray.length; i++) {
          if (this.modelarray[i].selected) {
            if (this.modelarray[i].cancerhospitalization) {
            cost=0;
            costobject=0;
              costobject = this.cancerdata.cancerdata.filter((x: any) => {
                if (x['minAge'] <= parseInt(this.modelarray[i].age) && x['maxAge'] >= parseInt(this.modelarray[i].age) && x['adultCount'] == 1
                  && x['childCount'] == 0)
                  return x;
              });
              cost = costobject[0][this.modelarray[i].sum];
              this.modelarray[i].cHPremium = cost * 1;
  
              if (this.tenure == '2 Year') {
                this.modelarray[i].age++;
                cost = costobject[0][this.modelarray[i].sum];
                let costobject2 = this.cancerdata.cancerdata.filter((x: any) => {
                  if (x['minAge'] <= parseInt(this.modelarray[i].age) && x['maxAge'] >= parseInt(this.modelarray[i].age) && x['adultCount'] == 1
                    && x['childCount'] == 0)
                    return x;
                });
  
                cost = cost * 1 + costobject2[0][this.modelarray[i].sum] * 1;
                this.modelarray[i].cHPremium = cost;
              }
  
              if (this.tenure == '3 Year') {
                cost = costobject[0][this.modelarray[i].sum];
                let tempselfage: any = this.modelarray[i].age;
                let b: number = parseInt(tempselfage);
                b++;
                tempselfage = b.toString();
                let costobject3 = this.cancerdata.cancerdata.filter((x: any) => {
                  if (x['minAge'] <= tempselfage && x['maxAge'] >= tempselfage && x['adultCount'] == 1
                    && x['childCount'] == 0)
                    return x;
                });
  
                cost = cost * 1 + costobject3[0][this.modelarray[i].sum] * 1;
                let q: number = parseInt(tempselfage);
                q++;
                tempselfage = q.toString();
                let costobject4 = this.cancerdata.cancerdata.filter((x: any) => {
                  if (x['minAge'] <= tempselfage && x['maxAge'] >= tempselfage && x['adultCount'] == 1
                    && x['childCount'] == 0)
                    return x;
                });
                cost = cost * 1 + costobject4[0][this.modelarray[i].sum] * 1;
                
                this.modelarray[i].Premium = cost;
  
              }
                  
              this.cancerHospitalizationPremium = this.cancerHospitalizationPremium * 1 + cost * 1;
            }
          }
        }
  
        if ((this.adultcount * 1 + this.kidcounter * 1) == 2) {
          this.cancerHospitalizationPremium = this.cancerHospitalizationPremium * 0.95
        }
        if ((this.adultcount * 1 + this.kidcounter * 1) >= 3) {
          this.cancerHospitalizationPremium = this.cancerHospitalizationPremium * 0.90
        }
        
      }
  
      if (this.policyType == 'familyFloater') {
  
        let ids;
          if(this.modelarray.length>=0){
        ids = this.modelarray.map(function (item: { age: string; }) {
          return parseInt(item.age, 10);
        });
            
        ids.sort(
          function(a,b) {
            return b - a
          }
      );
        }
        this.cancerHospitalizationPremium=0;
        this.coverArray[8].premium=0;
        this.cancerHospitalizationPremium = 0;
  
        costobject = this.cancerdata.cancerdata.filter((x: any) => {
          if (x['minAge'] <= ids[0] && x['maxAge'] >= ids[0] && x['adultCount'] == this.adultcount
            && x['childCount'] == this.kidcounter)
  
            return x;
        });
        cost = costobject[0][this.sum];
        this.cancerHospitalizationPremium = cost;
        if (this.tenure == '2 Year') {
          let b: number = ids[0];
          b++;
          
          ids[0] = b;
          cost = costobject[0][this.modelarray[0].sum];
          let costobject2 = this.cancerdata.cancerdata.filter((x: any) => {
            if (x['minAge'] <= ids[0] && x['maxAge'] >= ids[0] && x['adultCount'] == this.adultcount
              && x['childCount'] == this.kidcounter)
              return x;
          });
          cost = cost * 1 + costobject2[0][this.sum] * 1;
          this.cancerHospitalizationPremium = cost;
        }
  
        if (this.tenure == '3 Year') {
          cost = costobject[0][this.sum];
          let tempselfage: any = ids[0];
          let b: number = tempselfage;
          b++;
          ids[0] = b;
          let costobject3 = this.cancerdata.cancerdata.filter((x: any) => {
            if (x['minAge'] <= ids[0] && x['maxAge'] >= ids[0] && x['adultCount'] == this.adultcount
              && x['childCount'] == this.kidcounter)
              return x;
          });
          cost = cost * 1 + costobject3[0][this.modelarray[0].sum] * 1;
  
          let q: number = tempselfage;
          q++;
          ids[0] = q;
          let costobject4 = this.cancerdata.cancerdata.filter((x: any) => {
            if (x['minAge'] <= ids[0] && x['maxAge'] >= ids[0] && x['adultCount'] == this.adultcount
              && x['childCount'] == this.kidcounter)
              return x;
          });
          cost = cost * 1 + costobject4[0][this.sum] * 1;
          this.cancerHospitalizationPremium = cost;
        }
      }
      if (this.tenure == '2 Year') {
        this.cancerHospitalizationPremium = this.cancerHospitalizationPremium * 0.925;
        this.cancerHospitalizationPremium = Math.round(this.cancerHospitalizationPremium);
      }
      if (this.tenure == '3 Year') {
        this.cancerHospitalizationPremium = this.cancerHospitalizationPremium * 0.9;
        this.cancerHospitalizationPremium = Math.round(this.cancerHospitalizationPremium);
      }
      
      this.coverArray[8].premium = this.cancerHospitalizationPremium;
      setTimeout(() => {
        this.findFinalPremium()
      }, 50)
    }
  
    removeCancerHospitalization() {
      this.cancerhospitalizationselected = false;
      for (let i = 0; i < this.modelarray.length; i++) {
        if (this.modelarray[i]) {
          this.modelarray[i].cancerhospitalization = false;
          this.modelarray[i].cHPremium = 0;
        };
      }
      this.cancerHospitalizationPremium = 0;
      this.coverArray[8].premium = '';
      this.findFinalPremium();
    }
  
    /// Vaccine Cover
    setSIVaccineCover(event: any, id: any) {
  
      this.modelarray[id].vCSI = event.detail.value;
      this.vaccineCoverPremium = 0;
      this.modelarray[id].vaccinecover=true;
      this.selectMemberVaccineCover(1);
    }
  
    setVCPremium(i: any) {
      
      if (this.modelarray[i].vCSI == '500') { this.modelarray[i].vCPremium = 369 }
      if (this.modelarray[i].vCSI == '750') { this.modelarray[i].vCPremium = 554 }
      if (this.modelarray[i].vCSI == '1000') { this.modelarray[i].vCPremium = 738 }
  
  
    }
    selectVaccineCover() {
      if(this.policyType=='familyFloater'){
  
      }
    }
  
    removeVaccineCover() {
      for (let i = 0; i < this.modelarray.length; i++) {
        if (this.modelarray[i].vaccinecover) {
          this.modelarray[i].vaccinecover = false;
          this.modelarray[i].vCPremium = 0;
        };
      }
      this.vaccineCoverPremium = 0;
      this.coverArray[9].premium = '';
  
      
      this.findFinalPremium();
    }
  
    selectMemberVaccineCover(id: any) {
      this.vaccineCoverPremium = 0;
      for (let i = 0; i < this.modelarray.length; i++) {
        if (!this.modelarray[i].vaccinecover) {
          this.modelarray[i].vCPremium = 0;
        }
        else {
          this.setVCPremium(i);
  
          setTimeout(() => {
  
            this.modelarray[i].vCPremium = parseInt(this.modelarray[i].vCPremium).toFixed(4);
            let premiumvalue=this.modelarray[i].vCPremium;
            
            if (this.tenure == '2 Year') {
              this.modelarray[i].vCPremium = premiumvalue * 2;
            }
            if (this.tenure == '3 Year') {
              this.modelarray[i].vCPremium = premiumvalue * 3;            
            }
        
            if (this.modelarray[i].vCPremium !== 0) {
              this.vaccineCoverPremium = this.vaccineCoverPremium * 1 + this.modelarray[i].vCPremium * 1;
            }
          }, 50)
        }
      }
      
      setTimeout(() => {
        this.coverArray[9].premium = this.vaccineCoverPremium;
  
  
        if (this.tenure == '2 Year') {
          this.vaccineCoverPremium = this.vaccineCoverPremium * 0.925;
          this.vaccineCoverPremium = Math.round(this.vaccineCoverPremium);
        }
        if (this.tenure == '3 Year') {
          this.vaccineCoverPremium = this.vaccineCoverPremium * 0.9;
          this.vaccineCoverPremium = Math.round(this.vaccineCoverPremium);
      
        }
  
        if ((this.adultcount * 1 + this.kidcounter * 1) == 2 && this.policyType == 'multiIndividual') {
          this.vaccineCoverPremium = this.vaccineCoverPremium * 0.95
        }
        if ((this.adultcount * 1 + this.kidcounter * 1) >= 3 && this.policyType == 'multiIndividual') {
          this.vaccineCoverPremium = this.vaccineCoverPremium * 0.90
        }
        this.findSI(1);
        
  
      }, 50)
  
    }
  
    // tele-opd
    selectTeleOpd() {
      for (let i = 0; i < this.modelarray.length; i++) {
        if (this.modelarray[i].selected) {
          this.modelarray[i].tOPremium = 0;
          this.selectMemberTeleOpd()
        };
      }
  
    }
  
    removeTeleOpd() {
      for (let i = 0; i < this.modelarray.length; i++) {
        if (this.modelarray[i].teleopd) {
          this.modelarray[i].teleopdselected = false;
          this.modelarray[i].tOPremium = 0;
        };
      }
      this.teleopdPremium = 0;
      this.coverArray[10].premium = '';
  
      this.findFinalPremium();
  
    }
  
    selectMemberTeleOpd() {
      this.teleopdPremium = 0;
      for (let i = 0; i < this.modelarray.length; i++) {
        if (!this.modelarray[i].teleopd) {
          this.modelarray[i].tOPremium = 0;
        }
        else {
        
            this.modelarray[i].tOPremium=0;
            this.modelarray[i].tOPremium = 376;
            if (this.tenure == '2 Year') {
              this.modelarray[i].tOPremium = this.modelarray[i].tOPremium * 2;
            }
            if (this.tenure == '3 Year') {
              this.modelarray[i].tOPremium = this.modelarray[i].tOPremium * 3;
            }
    
        
          
            if (this.modelarray[i].tOPremium !== 0) {
              this.teleopdPremium = this.teleopdPremium * 1 + this.modelarray[i].tOPremium * 1;
            }
          
      
        }
      }
  
      setTimeout(() => {
        if (this.tenure == '2 Year') {
          this.teleopdPremium = this.teleopdPremium * 0.925;
        }
        if (this.tenure == '3 Year') {
          this.teleopdPremium = this.teleopdPremium * 0.9;
      
        }
        if ((this.adultcount * 1 + this.kidcounter * 1) == 2 && this.policyType == 'multiIndividual') {
          this.teleopdPremium = this.teleopdPremium * 0.95
        }
        if ((this.adultcount * 1 + this.kidcounter * 1) >= 3 && this.policyType == 'multiIndividual') {
          this.teleopdPremium = this.teleopdPremium * 0.90
        }
        this.coverArray[10].premium = this.teleopdPremium;
        this.findFinalPremium();
      }, 50)
  
    }
  
    ///
    reset() {
  
  location.reload();
  
      setTimeout(()=>{
        if (this.quoteobject.name == '') {
          this.quoteobject.name = (localStorage.getItem('firstname') + ' ' + localStorage.getItem('lastname'));
          this.quoteobject.mobile = (localStorage.getItem('mobile'));
          this.quoteobject.email = (localStorage.getItem('email'));
        }
      },1000)
    }
  
    resetdata() {
      this.modelService.modelArrayHealth;
      this.modelarray=JSON.parse(JSON.stringify(this.modelService.modelArrayHealth));
  
      this.personalAccidentPremium=0;
      this.abhiPremiumTotal=0;
      this.criticalIllnessPremium=0;
      this.internationalCoveragePremium=0;
      this.vaccineCoverPremium=0;
      this.futureSecurePremium=0;
      this.teleopdPremium=0;
      this.cancerHospitalizationPremium=0;
      
      this.adultcount = 0;
      this.kidcounter = 0;
      this.daughtercounter=0;
      this.soncounter=0;
  
      for (let i = 0; i < this.coverArray.length; i++) {
        this.coverArray[i].selected = false;
        this.coverArray[i].premmium = 0;
      }
      this.modelarray;
      this.findSI(1);
    }
  
    prev() {
      this.router.navigateByUrl('tabs/tab1/products');
    }
  
    prevondieseasepage() {
      this.memberspage = true;
      this.dieseasepage = false;
    }
    prevoncoverspage() {
  
      if (this.policyType == 'familyFloater') {
        this.dieseasepage = false;
        this.memberspage = true;
        this.coverspage = false;
  
      } else {
        if(this.plancode!==3){
          this.dieseasepage = true;
          this.coverspage = false;
        }
        else{
          this.memberspage = true;
          this.coverspage = false;
    
        }
      }
  
    }
    inccounter(i: any, key: any) {
      if (this.policyType == 'familyFloater') {
        this.policyType = 'multiIndividual';
      }
      this.modelarray[i].dieseasecounter = this.modelarray[i].dieseasecounter * 1 + 1 * 1
      this.setchronic(i, key)
  
    }
    deccounter(i: any, key: any) {
      this.modelarray[i].dieseasecounter = this.modelarray[i].dieseasecounter * 1 - 1 * 1
      this.setchronic(i, key)
    }
  
  
    setchronic(id: any, key: any) {
      if (this.modelarray[id].chronic == 'NCHR') {
        if(this.modelarray[id].pE002=='1') this.modelarray[id].chronic='PE002';
        if(this.modelarray[id].pE003=='1') this.modelarray[id].chronic='PE003'
        if(this.modelarray[id].pE009=='1') this.modelarray[id].chronic='PE009'
        if(this.modelarray[id].pE010=='1') this.modelarray[id].chronic='PE010'
  
      }
      // if (this.modelarray[id].pE003 == '1' && this.modelarray[id].pE002 == '0') {
      //   this.modelarray[id].chronic = 'PE003';
      // }
      // if (this.modelarray[id].pE009 == '1' && this.modelarray[id].pE002 == '0' && this.modelarray[id].pE003 == '0') {
      //   this.modelarray[id].chronic = 'PE009';
      // }
      // if (this.modelarray[id].pE010 == '1' && this.modelarray[id].pE002 == '0' && this.modelarray[id].pE003 == '0' && this.modelarray[id].pE009 == '0') {
      //   this.modelarray[id].chronic = 'PE010';
      // }
      // if (this.modelarray[id].pE010 == '0' && this.modelarray[id].pE002 == '0' && this.modelarray[id].pE003 == '0' && this.modelarray[id].pE009 == '0') {
      //   this.modelarray[id].chronic = 'NCHR';
      // }
  
      if(this.modelarray[id].pE002 == '1'){
         this.modelarray[id].chronic = 'PE002';
      }
      if(this.modelarray[id].pE003 == '1' && this.modelarray[id].pE002 == '0'){
        this.modelarray[id].chronic = 'PE003';
     }
     if(this.modelarray[id].pE009 == '1' && this.modelarray[id].pE002 == '0' &&  this.modelarray[id].pE003 == '0' ){
      this.modelarray[id].chronic = 'PE009';
   }
   if(this.modelarray[id].pE010 == '1' && this.modelarray[id].pE002 == '0' &&  this.modelarray[id].pE003 == '0' &&  this.modelarray[id].pE009 == '0'  ){
    this.modelarray[id].chronic = 'PE010';
  }
  
      this.calDieseasePremium()
    }
  
    calDieseasePremium() {
      let y: any;
      this.dieseasepremium = 0;
      for (let i = 0; i < this.modelarray.length; i++) {
        if (this.modelarray[i].dieseasecounter == 0) {
          this.modelarray[i].chronic = 'NCHR'
        }
        y = this.infoService.DieseaseData.filter((x: any) => {
          if (x['pE002'] == this.modelarray[i].pE002 &&
            x['pE003'] == this.modelarray[i].pE003 &&
            x['pE009'] == this.modelarray[i].pE009 &&
            x['pE010'] == this.modelarray[i].pE010
          )
            return x;
        }
        );
  
        this.modelarray[i].dieseasepremium = 0;
        if (y.length !== 0) {
          this.modelarray[i].dieseasepremium = y[0]['premium'];
          console.log(this.modelarray[i].member + " dieseasepremium >> " + this.modelarray[i].dieseasepremium)
        }
      }
  
      setTimeout(() => {
        this.findSI(1);
      }, 400)
    }
  
    next() {
      if (this.premiumshow !== 0 && this.pincode !== undefined) {
        this.premiumaftermemberselection = this.premiumshow;
  
        if(this.policyType=='familyFloater'){
  this.coverspage=true;
  this.memberspage=false;
        }
        else{
          if(this.plancode!==3){
            this.dieseasepage = true;
            this.memberspage = false;
          }
          else{
            this.coverspage = true;
            this.memberspage = false;
          }
        }
  
      }
      else {
        this.noselectederror = true;
        setTimeout(() => { this.noselectederror = false }, 1500);
      }
      this.nextpage = true;
      this.nextClicked = true;
      setTimeout(() => { this.nextClicked = false }, 1500);
        this.checkIfPADefault();
    }
    nextondieseasepage() {
      this.coverspage = true;
      this.dieseasepage = false;
    }
  

  async nextoncoverspage() {
    
    this.coverspage = false;
    this.dieseasepage = false;
    this.memberspage = true;
    this.quoteobject.plan = this.plan;
    this.quoteobject.tenure = this.tenure;
    this.quoteobject.agentname = this.state.agentname;
    this.quoteobject.agentmobile = this.state.agentmobile;
    this.quoteobject.agentid = this.state.agentid;
    this.quoteobject.showbuy=false;



    if (this.policyType == 'multiIndividual' || this.policyType=='Multi-Individual') {

      let sumarr: any[] = [];

      for (let i = 0; i < this.modelarray.length; i++) {
        if (this.modelarray[i].selected) {
       
        this.coverArrayCopy=JSON.parse(JSON.stringify(this.coverArray));

        this.coverArrayCopy[0].room=this.modelarray[i].roomtypestring;
        this.coverArrayCopy[1].selected=this.modelarray[i].abhiprotect;

        this.coverArrayCopy[2].selected=this.modelarray[i].personalaccident;
        this.coverArrayCopy[2].OptionalSI=this.modelarray[i].pASI;

        this.coverArrayCopy[3].selected=this.modelarray[i].criticalillness;
        if(this.modelarray[i].cISI=='1000000') this.coverArrayCopy[3].OptionalSI=1000000;
        if(this.modelarray[i].cISI=='1500000') this.coverArrayCopy[3].OptionalSI=1500000;
        if(this.modelarray[i].cISI=='2000000') this.coverArrayCopy[3].OptionalSI=2000000;
        if(this.modelarray[i].cISI=='2500000') this.coverArrayCopy[3].OptionalSI=2500000;

        this.coverArrayCopy[4].selected=this.modelarray[i].internationalcoverage;
        this.coverArrayCopy[4].OptionalSI=this.modelarray[i].iCSI;

        this.coverArrayCopy[5].selected=this.modelarray[i].hospitalcashcover;
        this.coverArrayCopy[5].OptionalSI=this.hCSI;

        this.coverArrayCopy[7].selected=this.modelarray[i].futuresecure;
        this.coverArrayCopy[8].selected=this.modelarray[i].cancerhospitalization;

        if(this.modelarray[i].riskfactor==1) this.coverArrayCopy[2].riskClass='RC1';
        if(this.modelarray[i].riskfactor==2) this.coverArrayCopy[2].riskClass='RC2';
        if(this.modelarray[i].riskfactor==3) this.coverArrayCopy[2].riskClass='RC3';

        this.coverArrayCopy[10].selected=this.modelarray[i].teleopd;
        this.coverArrayCopy[11].selected=this.modelarray[i].waiver;
        this.coverArrayCopy[9].selected=this.modelarray[i].vaccinecover;
        this.coverArrayCopy[9].optionalSI=this.modelarray[i].vCSI;

        this.coverArrayCopy[12].selected=this.modelarray[i].opd;
        this.coverArrayCopy[12].OptionalSI=this.modelarray[i].opdSI;

        let filterArray='';
        
        filterArray = this.coverArrayCopy.filter(function (cover) {
          if (cover.selected  ) { return cover; }
        });
        

         filterArray;

         let obj={
          gender:'',
          age:'',
          relation:'',
          sum:'',
          covers:'',
          PE002:0,
          PE003:0,
          PE009:0,
          PE010:0
         };
         obj.age=this.modelarray[i].age;
         obj.relation=this.modelarray[i].member;
         obj.sum=this.modelarray[i].sumtoshow;
         obj.covers=filterArray;
         obj.PE002 = this.modelarray[i].pE002;
         obj.PE003 = this.modelarray[i].pE003;
         obj.PE009 = this.modelarray[i].pE009;
         obj.PE010 = this.modelarray[i].pE010;
   

         sumarr.push(obj);
        };
      }
      this.quoteobject.sum = sumarr;

      //  for pdf
      let arrpdf=[];
      for (let i = 0; i < this.coverArray.length; i++) {
        if (this.coverArray[i].selected && this.coverArray[i].premium !== '' && (this.coverArray[i].premium) >= 10) {
          arrpdf.push(this.coverArray[i])
        }
      }
      // this.quoteobject.covers = arrpdf;
      console.log(" --------",this.quoteobject)
    } 
    
    else {    // familyfloater

      let ageArr=[];

      await this.setForBuyFF(ageArr);    // will give ageArr for buy api

      let arr = [];
        for (let i = 0; i < this.coverArray.length; i++) {
      if (this.coverArray[i].selected && this.coverArray[i].premium !== '' && this.coverArray[i].premium >= 10 ) {

        arr.push(this.coverArray[i])
      }
      this.quoteobject.roomtype=this.roomtypestring;
    }
    console.log('covers >>> ', arr)
    this.quoteobject.covers = arr;

   

    setTimeout(()=>{
      this.quoteobject.floaterMember = ageArr;

    },100)

    console.log('obj >>>>',this.quoteobject)
    this.quoteobject.sum = this.sumindigits;
this.quoteobject.roomtype=this.roomtypestring;
  }

    
    this.quoteobject.policytype = localStorage.getItem('policyType2');
    this.quoteobject.memberstring = this.membersString;
    this.premiumbeforegst = Math.round(this.premiumbeforegst);
    this.quoteobject.premium = this.basicpremium;
    this.quoteobject.gst = this.gst;
    this.quoteobject.pincode = this.pincode;
    this.quoteobject.finalpremium = this.masterpremium;
    
    let arr: any[] = [];

    for (let i = 0; i < this.coverArray.length; i++) {
      // this.coverArray[i].premium= Math.abs(this.coverArray[i].premium);
 this.coverArray[i].premium= Math.abs(this.coverArray[i].premium);

      if (this.coverArray[i].selected && this.coverArray[i].premium !== '' && (this.coverArray[i].premium) >= 10) {
      // if (this.coverArray[i].selected && this.coverArray[i].premium !== '' && (this.coverArray[i].premium) >= 10) {
        arr.push(this.coverArray[i]);
      }
    }
  
    this.quoteobject.covers = arr;
    this.quoteService.quoteObject = this.quoteobject;

    let p: any = '';
    let array: any = localStorage.getItem('quotearray');
    if (array !== 'null' && array !== null && arr.length !== 0) {
      p = array;
      p = JSON.parse(this.localService.decrypt(p));
    }

    let length: any = null;
    if (p !== null && p !== '') {
      this.quotearray = p;
      length = this.quotearray.length;
    }
    
    let l: any = 0;
    if (length !== null) {
      l = length;
      
    }

    if (this.quotearray !== null && this.quotearray.length !== 0) {
      this.quotearray[l] = this.quoteobject;
    
    } else {
      this.quotearray[0] = this.quoteobject;
    }
    
    this.quoteService.quoteArray = this.quotearray;
    localStorage.setItem('quotearray', this.localService.encrypt(this.quotearray));
    localStorage.setItem('quoteid', 'Empty');

    this.componentService.generatecanvas.next(true);
    setTimeout(()=>{
      this.router.navigateByUrl('tabs/tab1/successful');
    },50)
    
}

setForBuyFF(ageArr:any){
  
  for (let i = 0; i < this.modelarray.length; i++) {

    if (this.modelarray[i].selected) {

      this.coverArrayCopy=JSON.parse(JSON.stringify(this.coverArray));

      this.coverArrayCopy[3].selected=this.modelarray[i].criticalillness;
      if(this.modelarray[i].cISI=='SI_1000000') this.coverArrayCopy[3].OptionalSI=1000000;
      if(this.modelarray[i].cISI=='SI_1500000') this.coverArrayCopy[3].OptionalSI=1500000;
      if(this.modelarray[i].cISI=='SI_2000000') this.coverArrayCopy[3].OptionalSI=2000000;
      if(this.modelarray[i].cISI=='SI_2500000') this.coverArrayCopy[3].OptionalSI=2500000;

      this.coverArrayCopy[2].selected=this.modelarray[i].personalaccident;
      this.coverArrayCopy[2].OptionalSI=this.modelarray[i].pASI;
      this.coverArrayCopy[2].riskClass=this.modelarray[i].riskfactor;
      if(this.modelarray[i].riskfactor==1) this.coverArrayCopy[2].riskClass='RC1';
    if(this.modelarray[i].riskfactor==2) this.coverArrayCopy[2].riskClass='RC2';
    if(this.modelarray[i].riskfactor==3) this.coverArrayCopy[2].riskClass='RC3';

    this.coverArrayCopy[9].OptionalSI=this.modelarray[i].vCSI;           ///   i is imp here
    this.coverArrayCopy[9].selected=this.modelarray[i].vaccinecover; 

    this.coverArrayCopy[4].OptionalSI=this.modelarray[i].iCSI; 
    this.coverArrayCopy[4].selected=this.modelarray[i].internationalcoverage; 


    this.coverArrayCopy[12].selected=this.modelarray[0].opd; 
    this.coverArrayCopy[12].OptionalSI=this.modelarray[0].opdSI;
    
    this.coverArrayCopy[5].selected=this.modelarray[0].hospitalcashcover; 
    this.coverArrayCopy[5].OptionalSI=this.hCSI;


      let filterArray='';
      filterArray = this.coverArrayCopy.filter(function (cover) {
        if (cover.selected  ) { return cover; }
      });
      
    
      let ageObject = {
        id: '',
        age: '',
        gender: '',
        relation: '',
        covers:'',
        PE002:0,
        PE003:0,
        PE009:0,
        PE010:0

      };
      ageObject.id = this.modelarray[i].id;
      ageObject.age = this.modelarray[i].age;
      ageObject.gender = this.modelarray[i].gender;
      ageObject.relation = this.modelarray[i].member;

      ageObject.covers = filterArray;


      ageArr.push(ageObject);
    }

  }
return ageArr;
}


}
