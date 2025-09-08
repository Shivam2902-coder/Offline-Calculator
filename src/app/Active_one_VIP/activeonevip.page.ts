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
import { ActiveoneService } from 'src/app/services/Active_One/activeone.service';
import { ActiveonemasterService } from 'src/app/services/Active_One/activeonemaster.service';
import { QuoteService } from 'src/app/services/activehealth/quote.service';
import { ComponentService } from 'src/app/services/component.service';
import { ModelService } from 'src/app/services/model.service';
import { StateService } from 'src/app/services/state.service';
import { LocalService } from 'src/app/services/local.service';
import { ActiveonemastervipService } from 'src/app/services/Active_One/activeonevipmaster.service';
import { PincodeActiveOneService } from 'src/app/services/pincodeActiveOne.service';

@Component({
  selector: 'app-activeonevip',
  templateUrl: 'activeonevip.page.html',
  styleUrls: ['activeonevip.page.scss']
})
export class ActiveOneVipComponent implements OnInit {

  premiumshow: number = 0;              // this value is used to show on screen
  premiumvalue: number = 0;
  premiumaftermemberselection: any = '';
  premiumafterdiesease: any = '';
  masterpremium: number = 0;
  OpdAddOnPremium: number = 0;
  durableEquipmentPremium: number = 0;
  diffrence: number = 0;
  premaster: number = 0;
  deleteselected: boolean = false;
  selectadult1error: boolean = false;
  quotearray: any[] = [];
  loading: boolean = false;

  quoteobject: any = {
    'id': '',
    'name': '',
    'mobile': '',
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
    'finalpremium': '',
    'agentid': ''
  }

  showmore: boolean = false;
  gst: any;
  premiumbeforegst: any;

  emptyageerror: boolean = false;
  adultcount: number = 0;
  subPlan: any;
  Detail: boolean = false;

  sum: any = 'SI_5000000';
  sumindigits = '5000000'
  sumtoshow: string = '50 Lakhs';
  sumtoshowfloater = '50 Lakhs'

  perclaimfactorfloater = 0;
  perclaimdeductabelfloater = 15000;
  perclaimagefloater = 0;

  cancerfactorfloater = 0;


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
  Totalkids:number=0;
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
  dieseaseselected: boolean = false;

  code: any = {
    'self':
    {

    },
    'spouse':
    {

    },
    'father':
    {

    },
    'mother':
    {

    },
    'fatherinlaw':
    {

    },
    'motherinlaw':
    {

    },
    'brother':
    {

    },
    'sister':
    {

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

  teleopdselected: boolean = false;
  teleopdPremium: number = 0;

  internationalCoveragePremium: number = 0;

  personalAccidentPremium: number = 0;
  criticalIllnessPremium: number = 0;
  chronicManagementPremium: number = 0;

  noselectederror: boolean = false;
  pincode: any = '';
  pincodeerror: boolean = false;
  zone: any = 'Z001';
  zonefactor: any;
  roomtype: any;
  roomfactor: number = 1;
  roomtypechange: boolean = false;
  roomtypestring: any = 'Any';
  chornic: any = 'NCHR'
  dieseasecounter: number = 0;
  isdecreased: boolean = false;

  criticalillnessvalue: number = 1;
  maxChronicLoading: number = 0;

  modelarray: any;
  maxagecancerboostermaxfloater: 1;

  showPA: boolean = false;
  showCI: boolean = false;

  self: any;
  object: any = {

  }
  selectatleasttwomembers: boolean = false;

  coverArray: any = [
    {
      'id': 1,
      'name': 'Room Type Cover',
      'pincode': '',
      'zone': '',
      'selected': false
      , 'img': ''
      , 'premium': 0
      ,'OptionalSI':''
      , 'iterate': false,
      'CoverCode': '',

    },
    {//
      'id': 2,
      'name': 'Per Claim Deductible',
      'selected': false
      , 'img': 'assets/images/compassion.png'
      , 'premium': 0
      ,'OptionalSI':''
      , 'iterate': false,
      'CoverCode': 'PCDED',
    },
    {
      'id': 3,
      'name': 'Chronic Care Restriction'
      , 'selected': false
      , 'img': 'assets/images/personal-accident-cover.png'
      , 'premium': 0
      ,'OptionalSI':''
      , 'iterate': false,
      'CoverCode': 'CHRHSPT',

    },
    {
      'id': 4,
      'name': 'Reduction In Specific Disease Waiting Period',
      'selected': false
      , 'img': 'assets/images/personal-accident-cover.png'
      , 'premium': 0
      ,'OptionalSI':''
      , 'iterate': false,
      'CoverCode': 'RISW',

    },

    {
      'id': 5,
      'name': 'Reduction In PED Waiting Period',
      'selected': false
      , 'img': 'assets/images/personal-accident-cover.png'
      , 'premium': 0
      ,'OptionalSI':''
      , 'iterate': false,
      'CoverCode': 'RIPW',

    },
    {
      'id': 6,
      'name': 'Cancer Hospitalization Booster',
      'selected': false
      , 'img': 'assets/images/critical-illness-cover.png'
      , 'premium': 0
      ,'OptionalSI':''
      , 'iterate': false,
      'CoverCode': 'CANC',

    },
    {
      'id': 7,
      'name': 'Compassionate Visit',
      'selected': false
      , 'img': 'assets/images/international_coverage.png'
      , 'premium': 0
      ,'OptionalSI':''
      , 'iterate': false,
      'CoverCode': 'COMV',

    },
    {
      'id': 8,
      'name': 'Annual Screening Pkg for Cancer Patients',
      'selected': false
      , 'img': 'assets/images/super-credit.png'
      , 'premium': 0
      ,'OptionalSI':''
      , 'iterate': false,
      'CoverCode': 'ANCANC',

    },
    {
      'id': 9,
      'name': 'Critical Illness Cover',
      'selected': false
      , 'img': 'assets/images/accident_cover.png'
      , 'premium': 0
      ,'OptionalSI':''
      , 'iterate': false,
      'CoverCode': 'CIL',

    },
    {
      'id': 10,
      'name': 'Personal Accident Cover',
      'selected': false
      , 'img': 'assets/images/future_secure.png'
      , 'premium': 0
      ,'OptionalSI':''
      , 'iterate': false,
      'CoverCode': 'PA'
      ,'riskClass':''

    },
    {
      'id': 11,
      'name': 'Chronic Management Program (OPD)',
      'selected': false
      , 'img': 'assets/images/cancer_hospital_booster.png'
      , 'premium': 0
      ,'OptionalSI':''
      , 'iterate': false,
      'CoverCode': 'CHMP',

    },
    {
      'id': 12,
      'name': 'Second Medical Opinion for listed Major Illness',
      'selected': false
      , 'img': 'assets/images/cancer_hospital_booster.png'
      , 'premium': 0
      ,'OptionalSI':''
      , 'iterate': false,
      'CoverCode': 'SCOP',

    },
    {
    
    },

    {
      'id': 14,
      'name': 'Durable equipment cover',
      'selected': false
      , 'img': 'assets/images/cancer_hospital_booster.png'
      , 'premium': 0
      ,'OptionalSI':''
      , 'iterate': false,
      'CoverCode': 'DECOV',

    },

    // 

    {
      'id': 15,
      'name': 'Vaccine Cover',
      'selected': false
      , 'img': 'assets/images/vaccine_cover.png'
      , 'premium': 0
      ,'OptionalSI':''
      , 'iterate': false,
      'CoverCode': 'RVCV',
    },
    {
      'id': 16,
      'name': 'Tele-OPD consultation',
      'selected': false
      , 'img': 'assets/images/tele_opd.png'
      , 'premium': 0
      ,'OptionalSI':''
      , 'iterate': false,
      'CoverCode': 'TOPD',
    },
    {
      'id': 17,
      'name': 'OPD Add on',
      'selected': false
      , 'img': 'assets/images/tele_opd.png'
      , 'premium': ''
      , 'iterate': false,
      'CoverCode': '',

    },
    {
      'id': 18,
      'name': 'PPN',
      'selected': false
      , 'img': 'assets/images/tele_opd.png'
      , 'premium': 0
      ,'OptionalSI':''
      , 'iterate': false
      ,'optionalSI':''
      ,'CoverCode':''
    },
    {
      'id': 19,
      'name': 'GE to include US and Canada',
      'selected': false
      , 'img': 'assets/images/cancer_hospital_booster.png'
      , 'premium': 0
      ,'OptionalSI':''
      , 'iterate': false
      ,'CoverCode':'GCEE'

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
  ageArrayafter60: any[] = [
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
  ageArrayUpto60: any[] = [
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

  ]
  shownote: boolean = false;
  ageArray2: any[] = [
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
  ageArray4: any[] = [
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

  public form: FormGroup;

  platformarray = [];
  platformtype = '';

  pAMandatory: boolean = false;
  cancerBoosterMandatory: boolean = false;
  annualScreeningMandatory: boolean = false;

  isbanglore: boolean = true;
  disable: boolean = false;
  adddaughterselected: boolean=false;
  mandatorychecked: boolean=false;
  enterKidAge: boolean=false;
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

  constructor(private router: Router, private localService: LocalService, private platform: Platform,
    private formBuilder: FormBuilder, private state: StateService,
    private modelService: ModelService, private componentService: ComponentService, private sumService: SumService,
    private infoService: InfoService, private pincodeService: PincodeActiveOneService, private quoteService: QuoteService,
    private dataService: DataService, private cancerdata: CancerDataService, private hospitalmaster: HospitalcashService,
    private abhimaster: AbhiService, private toastController: ToastController,
    private activeoneService: ActiveoneService, private activeonemasterService: ActiveonemasterService,
    private activeonevipmasterService: ActiveonemastervipService) {
    this.policyType = localStorage.getItem('policytype');
    this.tenure = localStorage.getItem('tenure');
    this.pincode = localStorage.getItem('pincode');
    this.setPincode();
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
    this.roomfactor = parseInt(p);
    localStorage.setItem('plan', this.plan);

    if (this.policyType == 'multiIndividual') {
      this.modelarray = JSON.parse(JSON.stringify(this.modelService.modelArrayMIOneVip));
    } else {
      this.modelarray = JSON.parse(JSON.stringify(this.modelService.modelArrayFloaterOneVip));

    }
    this.platform.backButton.subscribeWithPriority(9999,()=>{
      this.router.navigateByUrl('tabs/tab1/products');

    })


    this.setInitial();
    this.daughters = this.modelarray.daughters;
    this.sons = this.modelarray.sons;
    this.zone = localStorage.getItem('zone')
    this.activeoneService.info.plan = localStorage.getItem('planname')
    this.setMaster();
    this.quoteobject = this.quoteService.quoteObject;
    this.quoteobject.name = this.state.customer.firstname + ' ' + this.state.customer.lastname;
    this.quoteobject.mobile = this.state.customer.mobile;
    this.quoteobject.email = this.state.customer.email;
    this.quoteobject.date = localStorage.getItem('date');
    this.quoteobject.id = localStorage.getItem('quoteid');

    this.form = this.formBuilder.group({
      pincode: [localStorage.getItem('pincode'), [Validators.required, Validators.maxLength(6)]],

    });
    this.platformarray = this.platform.platforms();
    this.platformtype = this.platformarray[0];

  }

  setInitial() {
    if (localStorage.getItem('tenure') == null) {
      this.tenure = '1 Year'
    }
    if (localStorage.getItem('plan') == null) {
      this.router.navigateByUrl('tabs/tab1/products');
    }
    if (localStorage.getItem('roomtypestirng') == null) {
      localStorage.setItem('roomtypestring', 'Base SI');
      this.roomtypestring = 'Base SI';
      this.roomfactor = 1;
    }
    if (this.roomfactor == 0) {
      this.roomfactor = 1;
    }
    if (localStorage.getItem('policytype') == null) {
      this.policyType = 'multiIndividual';
      localStorage.setItem('policyType2', 'Multi-Individual');
      this.modelarray = JSON.parse(JSON.stringify(this.modelService.modelArrayMIOne));

    }
    if (localStorage.getItem('policytype') == 'familyFloater') {
      this.policyType = 'familyFloater';
      this.modelarray = JSON.parse(JSON.stringify(this.modelService.modelArrayFloaterOne));
      this.shownote = true;
      setTimeout(() => {
        this.shownote = false;
      }, 1500)

      localStorage.setItem('policyType2', 'FamilyFloater')
    }
    if (localStorage.getItem('policytype') == 'multiIndividual') {
      this.policyType = 'multiIndividual';
      localStorage.setItem('policyType2', 'Multi-Individual')
    }

    this.roomtypestring = localStorage.getItem('roomtypestring');
    if (localStorage.getItem('policytype') == 'familyFloater') {
      localStorage.setItem('policyType2', 'FamilyFloater')
    } else {
      localStorage.setItem('policyType2', 'Multi-Individual')
    }
  }

  ngOnInit(): void {
    this.setMaster();

    console.log('shubham', this.tenurefactor)
    this.componentService.isChanged.subscribe((change: boolean) => {
      if (change) {
        this.loading = true;
        setTimeout(() => {
          this.loading = false
        }, 1000)

        this.setMaster();
        setTimeout(() => {
          // location.reload();
        }, 300)
      }
    })
  }

  setMaster() {

    if (this.activeoneService.info.plan == 'Vip') {
      this.master = this.activeonevipmasterService.vipmaster;
      this.plan = 'Activ One VIP';
      for (let i = 0; i < this.modelarray.length; i++) {
        // this.modelarray[i].pre_existing = 'NCHR';
      }
      this.plancode = 2;
    }
    if (this.activeoneService.info.plan == 'VipPlus') {
      this.master = this.activeonevipmasterService.vipplusmaster;
      this.plan = 'Activ One VIP+';
      this.plancode = 3;
      for (let i = 0; i < this.modelarray.length; i++) {
        // this.modelarray[i].chronic = 'NULL';
      }
  
    }
    if (this.activeoneService.info.plan == 'Maxplus') {
      this.master = this.activeonevipmasterService.maxplusmaster;
      this.plan = 'Activ One Max+';
      this.plancode = 4;
      for (let i = 0; i < this.modelarray.length; i++) {
        // this.modelarray[i].chronic = 'NULL';
      }
    }



    if (true) {
      for (let i = 0; i < this.modelarray.length; i++) {
        this.modelarray[i].chronic = null
      }
    }
    this.findSI(1)
  }

  setpin() {
    this.pincode = this.form.value.pincode;
  }

  setPincode() {
    let y: any;
    localStorage.setItem('zone', '');
    this.zone = ''
    y = this.pincodeService.pincodemaster.filter((x: any) => {
      if (x['PINCODE'] == this.pincode)
        return x;
    }
    );

    setTimeout(() => {

      if (y[0]['ABHI_ZONE_MAP'] == 'Z001') {
        this.zone = 'Z001';
        localStorage.setItem('zone', this.zone);
        localStorage.setItem('pincode', this.pincode)
      }
      if (y[0]['ABHI_ZONE_MAP'] == 'Z002') {
        this.zone = 'Z002';
        localStorage.setItem('zone', this.zone)
        localStorage.setItem('pincode', this.pincode)
      }
      if (y[0]['ABHI_ZONE_MAP'] == 'Z003') {
        this.zone = 'Z003';
        localStorage.setItem('zone', this.zone)
        localStorage.setItem('pincode', this.pincode)
      }

      if (y[0]['CITY'] == 'Bengaluru') {
        localStorage.setItem('city', 'Bengaluru');
        this.isbanglore = true;
      } else {
        localStorage.setItem('city', '')
        if (this.isbanglore) {
          this.pAMandatory = false;
          this.cancerBoosterMandatory = false;
          this.annualScreeningMandatory = false;
          this.coverArray[9].selected = false;
          this.coverArray[7].selected = false;
          this.coverArray[5].selected = false;
          this.removePersonalAccident();
          this.removeAnnualScreening();
          this.removeCancerBooster();
          this.isbanglore = false;
        }

      }
      this.findSI(1);
      // this.findFinalPremium();
    }, 400)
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

  removePreselect() {
    for (let i = 0; i < this.modelarray.length; i++) {
      this.modelarray[i].preselected = false;
    }
  }

  selectmember(id: any) {

    

    if(this.modelarray[id].iskid && (parseInt(id)==2 || parseInt(id)==3 ||parseInt(id)==4 ||parseInt(id)==5 ||parseInt(id)==6 ||parseInt(id)==7 || parseInt(id)==8 )){
      this.adddaughterselected=true;
      setTimeout(() => {
        this.adddaughterselected=false;
      }, 300);
  
    }

    if(this.modelarray[id].selected && !this.deleteselected && this.policyType=='multiIndividual' && !this.adddaughterselected ){
      if(this.modelarray[id].age>17  && this.modelarray[id].iskid ){
        this.modelarray[id].iskid=false;
this.kidcounter--;
this.adultcount++;
      }else if(this.modelarray[id].age>17  && !this.modelarray[id].iskid){
// this.adultcount++;
      }
      if(this.modelarray[id].age<18  && !this.modelarray[id].iskid ){
        this.modelarray[id].iskid=true;
this.kidcounter++;
this.adultcount--;
      }
      else if(this.modelarray[id].age<18  && this.modelarray[id].iskid ){
// this.kidcounter++;
      }

this.showCI=false;
this.showPA=false;
      for(let k=0;k<this.modelarray.length;k++){
        if(this.modelarray[k].selected){
          if (this.modelarray[k].selected && this.modelarray[k].age > 4 && this.modelarray[k].age < 66) {
            this.showPA = true
          }
          if (this.modelarray[k].selected && this.modelarray[k].age > 17 && this.modelarray[k].age < 66) {
            this.showCI = true
          }
        }
      }
        
      this.setMembersString();
      this.findSI(0);
      console.clear()
      
      
      let maxage = 0;
      for (let i = 0; i < 2; i++) {
        if (maxage <= this.modelarray[i].age && this.modelarray[i].age >= 18) maxage = this.modelarray[i].age;
      }
  
      if (this.modelarray[0].selected || this.modelarray[1].selected) {
        this.ageArray2 = [];
        this.ageArray2.push(this.ageArray.filter((x: any) => {
          if (x.value > maxage)
            return x;
        })
        )
        for (let i = 0; i < this.ageArrayafter60.length; i++) {
          this.ageArray2.push(this.ageArrayafter60[i])
        }
        this.ageArray2 = this.ageArray2[0];
      }

  return;
    }

    if(this.policyType=='multiIndividual'){

      if(this.modelarray[id].age>17  && !this.adddaughterselected){
        this.modelarray[id].iskid=false
      }else if(!this.adddaughterselected){
        this.modelarray[id].iskid=true;
      }
  
    }
    

    if (((this.adultcount * 1 + this.kidcounter * 1) >= 9) && !this.deleteselected) return;

    if (this.adultcount >= 6 && !this.modelarray[id].iskid && !this.deleteselected) {
      return;
    }

    if (this.kidcounter >= 8 && this.modelarray[id].iskid && !this.deleteselected) {
      return;
    }

    for (let i = 0; i < this.modelarray.length; i++) {
      this.modelarray[i].preselected = false;
    }
// 
    if (this.pincode == undefined) {
      this.pincodeerror = true;
      setTimeout(() => { this.pincodeerror = false }, 1500);
      return;
    }

    // 
    // 
    this.showPA=false;
    this.showCI=false;

    if (this.policyType == 'multiIndividual') {

      if (this.modelarray[id].selected == false) {
        if (this.modelarray[id].age !== '') {
          this.modelarray[id].selected = true;
          this.enterKidAge=false;

          if (parseInt(id) !== 0 && parseInt(id) !==1 && !this.adddaughterselected) {

            if (this.modelarray[id].age > 17) {
              this.modelarray[id].iskid = false;
            }
            else {
              this.modelarray[id].iskid = true;
              this.kidcounter++;
            }
            console.clear()
            
            console.log('kidcount >> ' + this.kidcounter)
          }

          if (this.modelarray[id].iskid == false) {
            this.adultcount++;
            console.clear()
            
            console.log('kidcount >> ' + this.kidcounter)

          }
        }
      }
      else {

        if (this.deleteselected) {
          // if(this.modelarray[0].selected)
          let maxage = 0;
          for (let i = 0; i < 2; i++) {
            if (maxage <= this.modelarray[i].age && this.modelarray[i].age >= 18) maxage = this.modelarray[i].age;
          }
          if(maxage==0){
            this.ageArray2=this.ageArray;
          }
      
          this.modelarray[id].selected = false;
          this.modelarray[id].age = '';

          if (this.modelarray[id].iskid == false) {
            this.adultcount--;
            console.log('adultcount >> ' + this.adultcount)
          }

          if (this.modelarray[id].iskid == true) {

            this.kidcounter--;
            if (this.modelarray[id].iskid == true && !(parseInt(id)>9)) {
              if (this.modelarray[id].gender == 'Female' && this.daughtercounter >= 1) { this.daughtercounter-- }
              if (this.modelarray[id].gender == 'Male' && this.soncounter >= 1) { this.soncounter-- }
            }

            if (this.kidcounter == -1) { this.kidcounter = 0 }
            
            this.modelarray[id].premium = 0;
            this.modelarray[id].age = '';
            if (this.modelarray[id].gender == 'Female') {
              // this.daughtercounter--;
              if (this.daughtercounter == -1) {
                this.daughtercounter = 0
              }
            }
            if (this.modelarray[id].gender == 'Male') {
              // this.soncounter--;
              if (this.soncounter == -1) {
                this.soncounter = 0
              }
            }
          }
// 
          if (!this.modelarray[0].selected && !this.modelarray[1].selected) {
            this.ageArray2 = this.ageArray;
          }

        }

        this.deleteselected = false;

      }
      setTimeout(() => { this.addClicked = false; }, 1500)
      if (!this.modelarray[id].selected && this.modelarray[id].premium !== '') {
        
        this.modelarray[id].premium = '';
      }

      this.setMembersString()
      this.findSI(1);

    }
    if (this.policyType == 'familyFloater') {
      if (id == 1 && this.modelarray[0].selected == false) {
        this.selectadult1error = true;
        setTimeout(() => {
          this.selectadult1error = false;
        }, 1500);

        // location.reload();
        return;
      }

      if (this.modelarray[id].selected == false) {
        if (this.modelarray[id].age !== '') {
          this.modelarray[id].selected = true;
          this.enterKidAge=false;
          if (this.modelarray[id].iskid == false)
           { this.adultcount++ }

          console.log('adultcount >> ' + this.adultcount)
          console.log('kidcount >> ' + this.kidcounter)
        }
      }
      else {
        if (this.deleteselected) {
          let maxage = 0;
          for (let i = 0; i < 2; i++) {
            if (maxage <= this.modelarray[i].age && this.modelarray[i].age >= 18) maxage = this.modelarray[i].age;
          }
          if(maxage==0){
            this.ageArray2=this.ageArray;
          }


          this.modelarray[id].selected = false;
          this.modelarray[id].age ='';
          if (this.modelarray[id].iskid == false) {
            this.adultcount--;
            console.log('adultcount >> ' + this.adultcount)
          }
          if (this.modelarray[id].iskid == true) {

            if (this.kidcounter >= 1) {
              this.kidcounter--;

            }
            
            this.modelarray[id].premium = 0;
            this.modelarray[id].age = '';
            if (this.modelarray[id].gender == 'Female') { if (this.daughtercounter >= 1) { this.daughtercounter-- } }
            if (this.modelarray[id].gender == 'Male') { if (this.soncounter >= 1) { this.soncounter-- } }

          }
        }
        this.deleteselected = false;

      }
      setTimeout(() => { this.addClicked = false; }, 1500)

      if ((this.adultcount * 1 + this.kidcounter * 1) <= 1) {
        this.premiumshow = 0;
        for (let i = 0; i < this.modelarray[i].length; i++) {
          this.modelarray[i].premium = 0;
        }
        this.findSI(1);
      }
      this.setMembersString()

      this.findSI(1);
    }
    this.showPA=false;
    this.showCI=false;
    for(let k=0;k<this.modelarray.length;k++){
      if(this.modelarray[k].selected){
        if (this.modelarray[k].selected && this.modelarray[k].age > 4 && this.modelarray[k].age < 66) {
          this.showPA = true
        }
        if (this.modelarray[k].selected && this.modelarray[k].age > 17 && this.modelarray[k].age < 66) {
          this.showCI = true
        }
      
      }
      }
      
      console.clear()
      
      console.log('kidcount >> ' + this.kidcounter)

      let maxage = 0;
      for (let i = 0; i < 2; i++) {
        if (maxage <= this.modelarray[i].age && this.modelarray[i].age >= 18) maxage = this.modelarray[i].age;
      }
  
      if (this.modelarray[0].selected || this.modelarray[1].selected) {
        this.ageArray2 = [];
        this.ageArray2.push(this.ageArray.filter((x: any) => {
          if (x.value > maxage)
            return x;
        })
        )
        for (let i = 0; i < this.ageArrayafter60.length; i++) {
          this.ageArray2.push(this.ageArrayafter60[i])
        }
        this.ageArray2 = this.ageArray2[0];
      }
  }

  addson() {
    console.log('son + daughter >> '+ (this.daughtercounter*1+this.soncounter*1))
    if(this.policyType!=='familyFloater'){
      if(this.soncounter==4 || (this.daughtercounter*1+this.soncounter*1 >=4)) return;
    }

    if(this.enterKidAge){
      return;
      }
  
    this.adddaughterselected=true;
    setTimeout(() => {
      this.adddaughterselected=false;
    }, 300);

    if (this.adultcount + this.kidcounter == 9) return;

    if (this.soncounter < 4 && this.soncounter >= 0 && this.kidcounter < 9) {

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
    this.kidcounter++;
    this.enterKidAge=true;

  }

  removeson() {

       if(this.enterKidAge){
      return;
    }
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
          this.selectmember(id);   // in this fn soncounter-- will take place
        }, 400);

      }
    }

    console.log('kidcounter >> ' + this.kidcounter)
  }

  adddaughter() {
    console.log('son + daughter >> '+ (this.daughtercounter*1+this.soncounter*1))

    if(this.policyType=='familyFloater'){
      if(this.kidcounter==4) return;
    }
    if(this.policyType!=='familyFloater' ){
      if(this.daughtercounter==4  || (this.daughtercounter*1+this.soncounter*1 >=4)) return;
    }


    if(this.enterKidAge){
    return;
    }
    this.adddaughterselected=true;
    setTimeout(() => {
      this.adddaughterselected=false;
    }, 300);
    if (this.adultcount + this.kidcounter == 9) return;
    if (this.daughtercounter < 4 && this.daughtercounter >= 0 && this.kidcounter < 9) {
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
    this.kidcounter++;
    if(this.policyType!=='familyFloater'){
      this.enterKidAge=true;
    }
    if(this.kidcounter<4 && this.policyType=='familyFloater'){
      this.enterKidAge=true;

    }
  }

  removedaughter() {

    if(this.enterKidAge){
      return;
    }
    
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
          this.selectmember(id);
        }, 400);

      }
    }

    console.log('kidcounter >> ' + this.kidcounter)
  }

  setGender(value: any) {
    this.modelarray[0]['gender'] = value.detail.value;
    if (value.detail.value == 'Female') {
      this.modelarray[1]['gender'] = 'Male'
    }
  }

  setPolicyType(type: any) {
    if (localStorage.getItem('policytype') == 'multiIndividual') {
      localStorage.setItem('policytype', 'familyFloater');
      this.modelarray = JSON.parse(JSON.stringify(this.modelService.modelArrayFloaterOneVip));
      localStorage.setItem('policyType2', 'FamilyFloater');
      this.policyType = 'familyFloater';
      if (this.quoteobject.name == '') {
        this.quoteobject.name = (localStorage.getItem('firstname') + ' ' + localStorage.getItem('lastname'));
        this.quoteobject.mobile = (localStorage.getItem('mobile'));
        this.quoteobject.email = (localStorage.getItem('email'));

      }

      // location.reload()
      this.resetdata();

      this.shownote = true;
      setTimeout(() => {
        this.shownote = false;
      }, 1500)

    }
    else {
      this.policyType = 'multiIndividual'
      localStorage.setItem('policytype', 'multiIndividual');
      this.modelarray = JSON.parse(JSON.stringify(this.modelService.modelArrayMIOneVip));
      localStorage.setItem('policyType2', 'Multi-Individual');
      if (this.quoteobject.name == '') {
        this.quoteobject.name = (localStorage.getItem('firstname') + ' ' + localStorage.getItem('lastname'));
        this.quoteobject.mobile = (localStorage.getItem('mobile'));
        this.quoteobject.email = (localStorage.getItem('email'));

      }
      this.setMaster();
      this.resetdata()

    }
    this.findSI(1);
    setTimeout(() => {
      this.findFinalPremium();
    }, 400)

  }

  setAge(event: any, id: any) {

    if (this.modelarray[id].selected) {
      if (parseInt(id) == 20 || parseInt(id) == 21 || parseInt(id) == 24 || parseInt(id) == 25 || parseInt(id) == 18 || parseInt(id) == 19) {
        if (parseInt(event.detail.value) > 25) {
          this.modelarray[id].iskid = false;
        } else {
          this.modelarray[id].iskid = true;
        }
      }

    }

    this.modelarray[id].age = event.detail.value;
    setTimeout(()=>{
      this.selectmember(id);

    },200)

   
  }


  setRoomTypeFloater(event: any) {
    this.roomfactor = event.detail.value;
    let p: any = this.roomfactor.toString()
    localStorage.setItem('roomfactor', p);
    if (this.roomfactor == 1) { localStorage.setItem('roomtypestring', 'Base SI') }
    if (this.roomfactor == 0.85) { localStorage.setItem('roomtypestring', 'Shared') }
    if (this.roomfactor == 0.925) { localStorage.setItem('roomtypestring', 'Single AC') }
    this.findSI(1);
    this.findFinalPremium();

  }

  setRoomType(event: any, member: any) {
    this.modelarray[member.id].roomfactor = event.detail.value;
    this.findSI(1);
    this.findFinalPremium();

  }

  checkMandatoryCovers() {

    if (this.modelarray[0].selected && !this.mandatorychecked ) {
      if (localStorage.getItem('city') == 'Bengaluru') {
        if(this.modelarray[0].selected){
          this.pAMandatory = true;
          this.cancerBoosterMandatory = true;
          this.annualScreeningMandatory = true;
          this.coverArray[9].selected = true;
          this.coverArray[5].selected = true;
          this.coverArray[7].selected = true;
  
  
          this.selectPersonalAccident();
          if (this.modelarray[0].age < 66 && this.modelarray[0].age > 4)
            {
              this.modelarray[0].personalaccident = true;
            }
          this.selectMemberPersonalAccident();
          
            this.selectCancerBooster();
          this.modelarray[0].cancerbooster = true;
          this.selectMemberCancerBooster(0);
  
          this.selectAnnualScreening();
          this.modelarray[0].annualscreening = true;
  
        }

      }

    }
this.mandatorychecked=true;
  }


  findSI(id: any) {

    this.selectMemberCriticalIllness();
    this.selectMemberPersonalAccident();
    this.selectMemberVaccineCover(0);
    this.selectMemberTeleOpd()


    if (true) {
      if (this.policyType == 'familyFloater' && (this.adultcount * 1 + this.kidcounter * 1) <= 1) {
        this.masterpremium = 0;
        return;
      }

      let y: any;
      let premiumpre: number = 0;
      this.premiumshow = 0;
      this.masterpremium = 0;

      for (let i = 0; i < this.coverArray.length; i++) {
        if (i !== 8 && i !== 9) {
          this.coverArray[i].premium = 0;

        }
      }

      if (this.policyType == 'multiIndividual') {

        for (let i = 0; i < this.modelarray.length; i++) {

          if (this.modelarray[i].selected) {

            let age = this.modelarray[i].age;

            for (let j = 1; j <= this.tenurefactor; j++) {

              y = this.master.filter((x: any) => {
                if (x['ADULTCOUNT'] == 1 && x['CHILDCOUNT'] == 0 && x['ZONE'] == this.zone &&
                  parseInt(x['MINAGE']) <= parseInt(age) && parseInt(x['MAXAGE']) >= parseInt(age) && (x['PRE_EXISTING'] == null || x['PRE_EXISTING']=='NULL')
                )
                  return x;
              }
              );
              premiumpre = y[0][this.modelarray[i].sum] * 1;
              premiumpre = premiumpre * 1 + this.modelarray[i].dieseasepremium;
              premiumpre = premiumpre * this.modelarray[i].roomfactor;

              if (this.modelarray[i].ppn) {
                this.coverArray[17].premium = this.coverArray[17].premium * 1 + premiumpre * 0.1;
                premiumpre = premiumpre * 0.9;
              }

              this.modelarray[i].premium = this.modelarray[i].premium + premiumpre;

              let basepdf = premiumpre;

              if (this.modelarray[i].specificdiesease) {
                // let pre = premiumpre;
                premiumpre = premiumpre * this.modelarray[i].specificdieseasefactor;
                this.coverArray[3].premium = this.coverArray[3].premium * 1 + parseInt((basepdf * this.modelarray[i].specificdieseasefactor - basepdf).toFixed(2)) * 1;
                // this.coverArray[3].premium.toFixed(2);

              }

              if (this.modelarray[i].perclaimdeductable) {
                // let pre = premiumpre;
                this.setPerClaimFactor(i,age)
                premiumpre = premiumpre * this.modelarray[i].perclaimfactor;
                this.coverArray[1].premium = this.coverArray[1].premium * 1 + parseInt((basepdf * this.modelarray[i].perclaimfactor - basepdf).toFixed(2)) * 1;
                // this.coverArray[1].premium.toFixed(2);

              }
              if (this.modelarray[i].chroniccare) {
                let pre = premiumpre;
                premiumpre = premiumpre * this.modelarray[i].chroniccarefactor;
                this.coverArray[2].premium = this.coverArray[2].premium * 1 + parseInt((basepdf * this.modelarray[i].chroniccarefactor - basepdf).toFixed(2)) * 1;
                // this.coverArray[2].premium.toFixed(2);

              }
              if (this.modelarray[i].pedwaiting) {
                this.setPedWaitingFactor(i, age);
                let pre = premiumpre;
                premiumpre = premiumpre * this.modelarray[i].pedwaitingfactor;
                this.coverArray[4].premium = this.coverArray[4].premium * 1 + parseInt((basepdf * this.modelarray[i].pedwaitingfactor - basepdf).toFixed(2)) * 1;
                // this.coverArray[4].premium.toFixed(2);

              }
              if (this.modelarray[i].cancerbooster) {
                let pre = premiumpre;
                this.setCancerFactor(i, 0, age);
                premiumpre = premiumpre * this.modelarray[i].cancerfactor;
                this.coverArray[5].premium = this.coverArray[5].premium * 1 + parseInt((basepdf * this.modelarray[i].cancerfactor - basepdf).toFixed(2)) * 1;
                // this.coverArray[5].premium.toFixed(2);

              }
              if (this.modelarray[i].durableequipment) {
                let pre = premiumpre;
                this.setDEfactor(i,age)
                premiumpre = premiumpre * this.modelarray[i].defactor;
                this.coverArray[13].premium = this.coverArray[13].premium * 1 + parseInt((basepdf * this.modelarray[i].defactor - basepdf).toFixed(2)) * 1;
                // this.coverArray[13].premium.toFixed(2);

              }
              if (this.modelarray[i].GE) {
                this.setFactorGE(i);
                let pre = premiumpre;
                premiumpre = premiumpre * this.modelarray[i].GEfactor;
                this.coverArray[18].premium = this.coverArray[18].premium * 1 + parseInt((basepdf * this.modelarray[i].GEfactor - basepdf).toFixed(2)) * 1;
                // this.coverArray[18].premium.toFixed(2);

              }

              if (this.modelarray[i].compassionatevisit) {
                let pre = premiumpre;
                premiumpre = premiumpre * 1 + 325 * 1;
                this.coverArray[6].premium = this.coverArray[6].premium * 1 + (premiumpre - pre) * 1;
                this.coverArray[6].premium.toFixed(2);

              }

              if (this.modelarray[i].annualscreening) {
                let pre = premiumpre;
                if (age <= 45)
                 { premiumpre = premiumpre * 1 + 225 * 1; }
                else
                 { premiumpre = premiumpre * 1 + 451 * 1; }
                this.coverArray[7].premium = this.coverArray[7].premium * 1 + (premiumpre - pre) * 1;
                this.coverArray[7].premium.toFixed(2);

              }

              if (this.modelarray[i].secondmedical) {
                let pre = premiumpre;
                premiumpre = premiumpre * 1 + 100 * 1;
                this.coverArray[11].premium = this.coverArray[11].premium * 1 + (premiumpre - pre) * 1;
              }
              this.modelarray[i].premium = premiumpre;
              this.premiumshow = this.premiumshow * 1 + this.modelarray[i].premium * 1;
              this.coverArray[11].premium.toFixed(2);


              age++;
            }

            // 1,2,3,4,5,6,7,11,13,18,

            if (this.policyType == 'familyFloater') {
              let counter = 0;
              this.premiumshow = 0;
              for (let i = 0; i < this.modelarray.length; i++) {
                if (this.modelarray[i].selected == true) {
                  if (counter == 0) {
                    this.premiumshow = this.premiumshow * 1 + this.modelarray[i].premium * 0.95;
                    console.log(this.modelarray[i].member + '  ' + this.modelarray[i].premium + ' 5% ff discount applied')
                  }
                  if (counter == 1) {
                    this.premiumshow = this.premiumshow * 1 + this.modelarray[i].premium * 0.85;
                    console.log(this.modelarray[i].member + '  ' + this.modelarray[i].premium + ' 15% ff discount applied')
                  }
                  if (counter >= 2) {
                    this.premiumshow = this.premiumshow * 1 + this.modelarray[i].premium * 0.60;
                    console.log(this.modelarray[i].member + '  ' + this.modelarray[i].premium + ' 40% ff discount applied')
                  }

                  counter++;
                }
              }
            }
            if (this.policyType == 'familyFloater') {
              if ((this.adultcount * 1 + this.kidcounter * 1) == 1) {
                this.premiumshow = 0;
                return;
              }
            }
          }
        }
      }

      if (this.policyType == 'familyFloater') {

        if ((this.adultcount * 1 + this.kidcounter * 1) >= 2) {

          this.setMembersString();
          this.premiumshow = 0;
          this.premiumvalue = 0;
          let y: any;

          let maxage = 0;
          for (let i = 0; i < this.modelarray.length; i++) {

            if (maxage <= this.modelarray[i].age && this.modelarray[i].age >= 18) maxage = this.modelarray[i].age;
          }


          y = 'Empty';
          y = this.master.filter((x: any) => {
            if (x['ADULTCOUNT'] == this.adultcount && x['CHILDCOUNT'] == this.kidcounter && x['ZONE'] == this.zone &&
              parseInt(x['MINAGE']) <= maxage && parseInt(x['MAXAGE']) >= maxage && (x['PRE_EXISTING'] == null || x['PRE_EXISTING']=='NULL')
            )
              return x;
          }
          );
          this.premiumvalue = y[0][this.sum];

          let adultbase = 0;
          let kidbase = 0;
          let parts: number = this.adultcount * 2 + this.kidcounter * 1;
          let baseperpart = (this.premiumvalue / parts);
          adultbase = 2 * baseperpart;
          kidbase = baseperpart;

          this.premiumvalue = 0;

          for (let i = 0; i < this.modelarray.length; i++) {

            if (this.modelarray[i].selected) {
              if (this.modelarray[i].iskid == true) {
                this.modelarray[i].weightbase = kidbase;
                if (this.modelarray[i].maxchronicloading !== 0) {
                  this.modelarray[i].weightbase = kidbase * this.modelarray[i].maxchronicloading;
                }
              } else {
                this.modelarray[i].weightbase = adultbase;
                if (this.modelarray[i].maxchronicloading !== 0) {
                  this.modelarray[i].weightbase = adultbase * this.modelarray[i].maxchronicloading;
                }
              }

              if (this.modelarray[i].chroniccare) {
                let pre = this.modelarray[i].weightbase;
                this.modelarray[i].weightbase = this.modelarray[i].weightbase * this.modelarray[i].chroniccarefactor;
                let diff: number = parseInt((this.modelarray[i].weightbase - pre).toFixed(2))
                this.coverArray[2].premium = this.coverArray[2].premium * 1 + diff;

              }

              this.premiumvalue = this.premiumvalue * 1 + this.modelarray[i].weightbase;
            }
          }

          this.premiumvalue = this.premiumvalue * this.roomfactor;

          if (this.modelarray[0].ppn) {
            this.coverArray[17].premium = this.coverArray[17] * 1 + this.premiumvalue * 0.1;
            this.premiumvalue = this.premiumvalue * 0.9;
          }


          let base = this.premiumvalue / (this.adultcount * 1 + this.kidcounter * 1);

          let basepdf = base;

          if (this.modelarray[0].specificdiesease) {
            let pre = base;
            base = base * this.modelarray[0].specificdieseasefactor
            this.coverArray[3].premium = this.coverArray[3].premium * 1 + parseInt((basepdf * this.modelarray[0].specificdieseasefactor - basepdf).toFixed(2))*1;
            // this.coverArray[3].premium.toFixed(2);

          }


          if (this.modelarray[0].perclaimdeductable) {
            let pre = base;
            this.perclaimagefloater;
            this.setPerClaimFactor(0,0);
            base = base * this.perclaimfactorfloater;
            this.coverArray[1].premium = this.coverArray[1] * 1 + parseInt((basepdf * this.perclaimagefloater - basepdf).toFixed(2))*1;
            // this.coverArray[1].premium.toFixed(2);

          }

          if (this.modelarray[0].pedwaiting) {
            this.setPedWaitingFactor(0, maxage);
            let pre = base;
            base = base * this.modelarray[0].pedwaitingfactor
            this.coverArray[4].premium = this.coverArray[4].premium * 1 + parseInt((basepdf * this.modelarray[0].pedwaitingfactor - basepdf).toFixed(2))*1;
            // this.coverArray[4].premium.toFixed(2);

          }
          if (this.modelarray[0].cancerbooster) {
            this.maxagecancerboostermaxfloater = 1;
            for (let i = 0; i < this.modelarray.length; i++) {
              if (this.maxagecancerboostermaxfloater <= this.modelarray[i].age && this.modelarray[i].age >= 18) this.maxagecancerboostermaxfloater = this.modelarray[i].age;
            }

            this.setCancerFactor(1, 1, 0)
            let pre = base;
            base = base * this.cancerfactorfloater;
            this.coverArray[5].premium = this.coverArray[5].premium * 1 + parseInt((basepdf * this.cancerfactorfloater - basepdf).toFixed(2)) * 1;
            // this.coverArray[5].premium.toFixed(2);

          }

          if (this.modelarray[0].durableequipment) {
            this.setDEfactor(0, maxage)
            let pre = base;
            base = base * this.modelarray[0].defactor;
            this.coverArray[13].premium = this.coverArray[13].premium * 1 +parseInt( (basepdf * this.modelarray[0].defactor - basepdf).toFixed(2))*1;
            // this.coverArray[13].premium.toFixed(2);

          }

          if (this.modelarray[0].GE) {
            this.setFactorGE(0);

            let pre = base;
            base = base * this.modelarray[0].GEfactor;
            this.coverArray[18].premium = this.coverArray[18].premium * 1 + parseInt((basepdf * this.modelarray[0].GEfactor - basepdf).toFixed(2))*1;
            // this.coverArray[18].premium.toFixed(2);

          }


          this.modelarray[0].premium = base;

          if (this.tenure == '2 Year') {

            let int: number = parseInt(this.modelarray[0].age);
            int++;
            this.modelarray[0].age = int.toString()
            maxage++;
            console.log(this.modelarray[0].age)
            y = this.master.filter((x: any) => {
              if (x['ADULTCOUNT'] == this.adultcount && x['CHILDCOUNT'] == this.kidcounter && x['ZONE'] == this.zone &&
                parseInt(x['MINAGE']) <= maxage && parseInt(x['MAXAGE']) >= maxage && (x['PRE_EXISTING'] == null || x['PRE_EXISTING']=='NULL')
              )
                return x;
            }
            );
            let int2: number = parseInt(this.modelarray[0].age);
            int2--;
            this.modelarray[0].age = int2.toString()
            this.premiumvalue = y[0][this.sum];

            let baseperpart = (this.premiumvalue / parts);
            adultbase = 2 * baseperpart;
            kidbase = baseperpart;

            this.premiumvalue = 0;

            for (let i = 0; i < this.modelarray.length; i++) {

              if (this.modelarray[i].selected) {

                if (this.modelarray[i].iskid == true) {
                  this.modelarray[i].weightbase = kidbase;
                  if (this.modelarray[i].maxchronicloading !== 0) {
                    this.modelarray[i].weightbase = kidbase * this.modelarray[i].maxchronicloading;
                  }
                } else {
                  this.modelarray[i].weightbase = adultbase;
                  if (this.modelarray[i].maxchronicloading !== 0) {
                    this.modelarray[i].weightbase = adultbase * this.modelarray[i].maxchronicloading;
                  }
                }

                if (this.modelarray[i].chroniccare) {
                  let pre = this.modelarray[i].weightbase;
                  this.modelarray[i].weightbase = this.modelarray[i].weightbase * this.modelarray[i].chroniccarefactor;
                  let diff: number = parseInt((this.modelarray[i].weightbase - pre).toFixed(2))
                  this.coverArray[2].premium = this.coverArray[2].premium * 1 + diff;

                }
                this.premiumvalue = this.premiumvalue * 1 + this.modelarray[i].weightbase;
              }
            }
            this.premiumvalue = this.premiumvalue * this.roomfactor;

            if (this.modelarray[0].ppn) {
              this.coverArray[17].premium = this.coverArray[17].premium * 1 + this.premiumvalue * 0.1;
              this.premiumvalue = this.premiumvalue * 0.9;
            }
            let base = this.premiumvalue / (this.adultcount * 1 + this.kidcounter * 1);

            let basepdf = base;

            if (this.modelarray[0].specificdiesease) {
              let pre = base;
              base = base * this.modelarray[0].specificdieseasefactor
              this.coverArray[3].premium = this.coverArray[3].premium * 1 + parseInt((basepdf * this.modelarray[0].specificdieseasefactor - basepdf).toFixed(2))*1;
              // this.coverArray[3].premium.toFixed(2);
            }


            if (this.modelarray[0].perclaimdeductable) {
              let pre = base;
              this.perclaimagefloater++;
              this.setPerClaimFactor(0,0);
              base = base * this.perclaimfactorfloater;
              this.coverArray[1].premium = this.coverArray[1] * 1 + parseInt((basepdf * this.perclaimagefloater - basepdf).toFixed(2))*1;
              // this.coverArray[1].premium.toFixed(2);

            }

            if (this.modelarray[0].pedwaiting) {
              this.setPedWaitingFactor(0, maxage++);
              let pre = base;
              base = base * this.modelarray[0].pedwaitingfactor
              this.coverArray[4].premium = this.coverArray[4].premium * 1 + parseInt((basepdf * this.modelarray[0].pedwaitingfactor - basepdf).toFixed(2))*1;
              // this.coverArray[4].premium.toFixed(2);

            }
            if (this.modelarray[0].cancerbooster) {
              this.maxagecancerboostermaxfloater++;
              this.setCancerFactor(1, 1, 0)
              let pre = base;
              base = base * this.cancerfactorfloater;
              this.coverArray[5].premium = this.coverArray[5].premium * 1 + parseInt((basepdf * this.cancerfactorfloater - basepdf).toFixed(2)) * 1;
              // this.coverArray[5].premium.toFixed(2);

            }

            if (this.modelarray[0].durableequipment) {
              this.setDEfactor(0, maxage++)

              let pre = base;
              base = base * this.modelarray[0].defactor;
              this.coverArray[13].premium = this.coverArray[13].premium * 1 + parseInt((basepdf * this.modelarray[0].defactor - basepdf).toFixed(2))*1;
              // this.coverArray[13].premium.toFixed(2);

            }

            if (this.modelarray[0].GE) {
              this.setFactorGE(0);

              let pre = base;
              base = base * this.modelarray[0].GEfactor;
              this.coverArray[18].premium = this.coverArray[18].premium * 1 +parseInt( (basepdf * this.modelarray[0].GEfactor - basepdf).toFixed(2))*1;
              // this.coverArray[18].premium.toFixed(2);

            }

            this.modelarray[0].premium = this.modelarray[0].premium * 1 + base * 1;
          }

          if (this.tenure == '3 Year') {

            let int3: number = parseInt(this.modelarray[0].age);
            int3++;
            this.modelarray[0].age = int3.toString()
            maxage++;
            console.log(this.modelarray[0].age)
            y = this.master.filter((x: any) => {
              if (x['ADULTCOUNT'] == this.adultcount && x['CHILDCOUNT'] == this.kidcounter && x['ZONE'] == this.zone &&
                parseInt(x['MINAGE']) <= maxage && parseInt(x['MAXAGE']) >= maxage && (x['PRE_EXISTING'] == null || x['PRE_EXISTING']=='NULL')
              )
                return x;
            }
            );
            this.premiumvalue = y[0][this.sum];
            let baseperpart = (this.premiumvalue / parts);
            adultbase = 2 * baseperpart;
            kidbase = baseperpart;
            this.premiumvalue = 0;

            for (let i = 0; i < this.modelarray.length; i++) {
              if (this.modelarray[i].selected) {
                if (this.modelarray[i].iskid == true) {
                  this.modelarray[i].weightbase = kidbase;
                  if (this.modelarray[i].maxchronicloading !== 0) {
                    this.modelarray[i].weightbase = kidbase * this.modelarray[i].maxchronicloading;
                  }
                } else {
                  this.modelarray[i].weightbase = adultbase;
                  if (this.modelarray[i].maxchronicloading !== 0) {
                    this.modelarray[i].weightbase = adultbase * this.modelarray[i].maxchronicloading;
                  }
                }

                if (this.modelarray[i].chroniccare) {
                  let pre = this.modelarray[i].weightbase;
                  this.modelarray[i].weightbase = this.modelarray[i].weightbase * this.modelarray[i].chroniccarefactor;
                  let diff: number = parseInt((this.modelarray[i].weightbase - pre).toFixed(2))
                  this.coverArray[2].premium = this.coverArray[2].premium * 1 + diff;
                }
                this.premiumvalue = this.premiumvalue * 1 + this.modelarray[i].weightbase;
              }
            }

            this.premiumvalue = this.premiumvalue * this.roomfactor;
            if (this.modelarray[0].ppn) {
              this.coverArray[17].premium = this.coverArray[17].premium * 1 + this.premiumvalue * 0.1;
              this.premiumvalue = this.premiumvalue * 0.9;
            }
            let base = this.premiumvalue / (this.adultcount * 1 + this.kidcounter * 1);

            let basepdf = base;

            if (this.modelarray[0].specificdiesease) {
              let pre = base;
              base = base * this.modelarray[0].specificdieseasefactor
              this.coverArray[3].premium = this.coverArray[3].premium * 1 + parseInt((basepdf * this.modelarray[0].specificdieseasefactor - basepdf).toFixed(2))*1;
              // this.coverArray[3].premium.toFixed(2);
            }


            if (this.modelarray[0].perclaimdeductable) {
              let pre = base;
              this.perclaimagefloater++;
              this.setPerClaimFactor(0,0);
              base = base * this.perclaimfactorfloater;
              this.coverArray[1].premium = this.coverArray[1] * 1 + parseInt((basepdf * this.perclaimagefloater - basepdf).toFixed(2))*1;
              // this.coverArray[1].premium.toFixed(2);

            }

            if (this.modelarray[0].pedwaiting) {
              this.setPedWaitingFactor(0, maxage++);
              let pre = base;
              base = base * this.modelarray[0].pedwaitingfactor
              this.coverArray[4].premium = this.coverArray[4].premium * 1 + parseInt((basepdf * this.modelarray[0].pedwaitingfactor - basepdf).toFixed(2))*1;
              // this.coverArray[4].premium.toFixed(2);

            }
            if (this.modelarray[0].cancerbooster) {
              this.maxagecancerboostermaxfloater++;

              this.setCancerFactor(1, 1, 0)
              let pre = base;
              base = base * this.cancerfactorfloater;
              this.coverArray[5].premium = this.coverArray[5].premium * 1 + parseInt((basepdf * this.cancerfactorfloater - basepdf).toFixed(2)) * 1;
              // this.coverArray[5].premium.toFixed(2);

            }

            if (this.modelarray[0].durableequipment) {
              this.setDEfactor(0, maxage++)

              let pre = base;
              base = base * this.modelarray[0].defactor;
              this.coverArray[13].premium = this.coverArray[13].premium * 1 + parseInt((basepdf * this.modelarray[0].defactor - basepdf).toFixed(2))*1;
              // this.coverArray[13].premium.toFixed(2);

            }

            if (this.modelarray[0].GE) {
              this.setFactorGE(0);

              let pre = base;
              base = base * this.modelarray[0].GEfactor;
              this.coverArray[18].premium = this.coverArray[18].premium * 1 +parseInt( (basepdf * this.modelarray[0].GEfactor - basepdf).toFixed(2))*1;
              // this.coverArray[18].premium.toFixed(2);

            }

            this.modelarray[0].premium = this.modelarray[0].premium * 1 + base * 1;
            let int4: number = parseInt(this.modelarray[0].age);


            int4++;
            this.modelarray[0].age = int4.toString()
            maxage++;
            console.log(this.modelarray[0].age)
            y = this.master.filter((x: any) => {
              if (x['ADULTCOUNT'] == this.adultcount && x['CHILDCOUNT'] == this.kidcounter && x['ZONE'] == this.zone &&
                parseInt(x['MINAGE']) <= maxage && parseInt(x['MAXAGE']) >= maxage && (x['PRE_EXISTING'] == null || x['PRE_EXISTING']=='NULL')
              )
                return x;
            }
            );
            this.premiumvalue = y[0][this.sum];

            let baseperpart2 = (this.premiumvalue / parts);
            adultbase = 2 * baseperpart2;
            kidbase = baseperpart2;
            this.premiumvalue = 0;
            for (let i = 0; i < this.modelarray.length; i++) {
              if (this.modelarray[i].selected) {
                if (this.modelarray[i].iskid == true) {
                  this.modelarray[i].weightbase = kidbase;
                  if (this.modelarray[i].maxchronicloading !== 0) {
                    this.modelarray[i].weightbase = kidbase * this.modelarray[i].maxchronicloading;
                  }
                } else {
                  this.modelarray[i].weightbase = adultbase;
                  if (this.modelarray[i].maxchronicloading !== 0) {
                    this.modelarray[i].weightbase = adultbase * this.modelarray[i].maxchronicloading;
                  }
                }

                this.premiumvalue = this.premiumvalue * 1 + this.modelarray[i].weightbase;
              }
            }

            this.premiumvalue = this.premiumvalue * this.roomfactor;
            if (this.modelarray[0].ppn) {
              this.coverArray[17].premium = this.coverArray[17].premium * 1 + this.premiumvalue * 0.1;
              this.premiumvalue = this.premiumvalue * 0.9;
            }
            let base2 = this.premiumvalue / (this.adultcount * 1 + this.kidcounter * 1);

            let basepdf2 = base2;

            if (this.modelarray[0].specificdiesease) {
              let pre = base2;
              base2 = base2 * this.modelarray[0].specificdieseasefactor
              this.coverArray[3].premium = this.coverArray[3].premium * 1 +parseInt((basepdf2 * this.modelarray[0].specificdieseasefactor - basepdf2).toFixed(2))*1;
              // this.coverArray[3].premium.toFixed(2);
            }


            if (this.modelarray[0].perclaimdeductable) {
              let pre = base2;
              this.perclaimagefloater++;
              this.setPerClaimFactor(0,0);
              base2 = base2 * this.perclaimfactorfloater;
              this.coverArray[1].premium = this.coverArray[1] * 1 + parseInt((basepdf2 * this.perclaimagefloater - basepdf2).toFixed(2))*1;
              // this.coverArray[1].premium.toFixed(2);

            }

            if (this.modelarray[0].pedwaiting) {
              this.setPedWaitingFactor(0, maxage++);
              let pre = base2;
              base2 = base2 * this.modelarray[0].pedwaitingfactor
              this.coverArray[4].premium = this.coverArray[4].premium * 1 +parseInt( (basepdf2 * this.modelarray[0].pedwaitingfactor - basepdf2).toFixed(2))*1;
              // this.coverArray[4].premium.toFixed(2);

            }
            if (this.modelarray[0].cancerbooster) {
              this.maxagecancerboostermaxfloater++;


              this.setCancerFactor(1, 1, 0)
              let pre = base2;
              base2 = base2 * this.cancerfactorfloater;
              this.coverArray[5].premium = this.coverArray[5].premium * 1 + parseInt((basepdf2 * this.cancerfactorfloater - basepdf2).toFixed(2)) * 1;
              // this.coverArray[5].premium.toFixed(2);

            }

            if (this.modelarray[0].durableequipment) {
              this.setDEfactor(0, maxage++)

              let pre = base2;
              base2 = base2 * this.modelarray[0].defactor;
              this.coverArray[13].premium = this.coverArray[13].premium * 1 + parseInt((basepdf2 * this.modelarray[0].defactor - basepdf2).toFixed(2))*1;
              // this.coverArray[13].premium.toFixed(2);

            }

            if (this.modelarray[0].GE) {
              this.setFactorGE(0);

              let pre = base;
              base2 = base2 * this.modelarray[0].GEfactor;
              this.coverArray[18].premium = this.coverArray[18].premium * 1 + parseInt((basepdf2 * this.modelarray[0].GEfactor - basepdf2).toFixed(2))*1;
              // this.coverArray[18].premium.toFixed(2);

            }
            this.modelarray[0].premium = this.modelarray[0].premium * 1 + base2 * 1;
            let int2: number = parseInt(this.modelarray[0].age);
            int2--;
            int2--;
            this.modelarray[0].age = int2.toString()
          }



          if (this.modelarray[0].annualscreening) {
            let pre = base;
            let maxage = 0;

            for (let i = 0; i < this.modelarray.length; i++) {
              if (maxage <= this.modelarray[i].age && this.modelarray[i].age >= 18) maxage = this.modelarray[i].age;
            }

            for(let p=0;p<this.tenurefactor;p++){
              if (maxage <= 45) {
                this.modelarray[0].premium = this.modelarray[0].premium * 1 + 225 * 1 ;
                this.coverArray[7].premium = this.coverArray[7].premium * 1 + 225 *  (this.adultcount * 1 + this.kidcounter * 1);
                this.coverArray[7].premium.toFixed(2);
  
              }
              else {
                this.modelarray[0].premium = this.modelarray[0].premium * 1 + 451 * 1 
                this.coverArray[7].premium = this.coverArray[7].premium * 1 + + 451 *  (this.adultcount * 1 + this.kidcounter * 1);
                this.coverArray[7].premium.toFixed(2);
  
              }
  
              maxage++;
            }
          }

          if (this.modelarray[0].secondmedical) {
            let pre = this.modelarray[0].premium;
            this.modelarray[0].premium = this.modelarray[0].premium * 1 + 100 * 1 * this.tenurefactor;
            this.coverArray[11].premium = this.coverArray[11].premium * 1 + (this.modelarray[0].premium - pre) * (this.adultcount * 1 + this.kidcounter * 1);
            this.coverArray[11].premium.toFixed(2);

          }


          this.premiumshow = this.modelarray[0].premium * (this.adultcount * 1 + this.kidcounter * 1);
          this.coverArray[3].premium = this.coverArray[3].premium * (this.adultcount * 1 + this.kidcounter * 1);
          this.coverArray[1].premium = this.coverArray[1].premium * (this.adultcount * 1 + this.kidcounter * 1);
          this.coverArray[4].premium = this.coverArray[4].premium * (this.adultcount * 1 + this.kidcounter * 1);
          this.coverArray[5].premium = this.coverArray[5].premium * (this.adultcount * 1 + this.kidcounter * 1);
          this.coverArray[13].premium = this.coverArray[13].premium * (this.adultcount * 1 + this.kidcounter * 1);
          this.coverArray[17].premium = this.coverArray[17].premium * (this.adultcount * 1 + this.kidcounter * 1);
          this.coverArray[18].premium = this.coverArray[18].premium * (this.adultcount * 1 + this.kidcounter * 1);


          if (this.modelarray[0].compassionatevisit) {
            let pre = this.premiumshow;
            this.premiumshow = this.premiumshow + (325 * this.tenurefactor);
            this.coverArray[6].premium = this.coverArray[6].premium * 1 + (this.premiumshow - pre) * 1;
          }


        }
        else {
          this.premiumshow = 0;
        }

        localStorage.setItem('sum', this.sumtoshow);

      }
      setTimeout(() => {
        this.findFinalPremium()
      }, 400)
      localStorage.setItem('sum', '')
    }
  }


  findFinalPremium() {
    this.masterpremium = 0;
    if (this.tenure == '2 Year') { this.tenurefactor = 2; }
    if (this.tenure == '3 Year') { this.tenurefactor = 3 }

    this.masterpremium = this.premiumshow * 1 + this.dieseasepremium * 1 +
      this.personalAccidentPremium * 1 + this.chronicManagementPremium * 1 * this.tenurefactor + this.criticalIllnessPremium * 1 +
      this.internationalCoveragePremium * 1 + this.hospitalCashPremium * 1 + this.abhiPremiumTotal * 1
      + this.futureSecurePremium * 1 + this.cancerHospitalizationPremium * 1
      ;
    ;

    if (this.tenure == '2 Year') {
      this.masterpremium = this.masterpremium * 0.925;
      for (let i = 0; i < this.coverArray.length; i++) {
        if (this.coverArray[i].selected) {
          this.coverArray[i].premium = (this.coverArray[i].premium * 0.925).toFixed(2)
        }
      }
      // 
    }
    if (this.tenure == '3 Year') {
      for (let i = 0; i < this.coverArray.length; i++) {
        if (this.coverArray[i].selected) {
          this.coverArray[i].premium = (this.coverArray[i].premium * 0.9).toFixed(2)
        }
      }
      this.masterpremium = this.masterpremium * 0.9;
      // 
    }
    console.log(this.masterpremium)

    if (this.policyType == 'multiIndividual' && ((this.kidcounter * 1 + this.adultcount * 1) == 2 || (this.kidcounter * 1 + this.adultcount * 1) == 3)) {
      for (let i = 0; i < this.coverArray.length; i++) {
        if (this.coverArray[i].selected) {
          this.coverArray[i].premium = (this.coverArray[i].premium * 0.95).toFixed(2)
        }
      }
      this.masterpremium = this.masterpremium * 0.95;
      // console.log('MI discount 5% applied')
    }

    if (this.policyType == 'multiIndividual' && (this.kidcounter * 1 + this.adultcount * 1) >= 4) {
      for (let i = 0; i < this.coverArray.length; i++) {
        if (this.coverArray[i].selected) {
          this.coverArray[i].premium = (this.coverArray[i].premium * 0.9).toFixed(2)
        }
      }
      this.masterpremium = this.masterpremium * 0.9;
      // console.log('MI discount 10% applied')
    }


    this.coverArray[14].premium = this.vaccineCoverPremium.toFixed(2);
    this.coverArray[15].premium = this.teleopdPremium.toFixed(2);;
    this.coverArray[16].premium = this.OpdAddOnPremium.toFixed(2);;

    if (true) {

      let discount = 1;
      if ((this.adultcount * 1 + this.kidcounter) == 2 && this.policyType == 'multiIndividual') { discount = 0.95; }
      if ((this.adultcount * 1 + this.kidcounter) >= 3 && this.policyType == 'multiIndividual') { discount = 0.9; }


      if (this.tenurefactor == 1) {
        this.masterpremium =
          this.masterpremium * 1 + ((this.OpdAddOnPremium/discount) + this.vaccineCoverPremium * 1 + this.teleopdPremium * 1) * discount;
          this.coverArray[14].premium = (this.coverArray[14].premium  * discount).toFixed(2);
          this.coverArray[15].premium = (this.coverArray[15].premium * discount).toFixed(2);
  
  
      }
      if (this.tenurefactor == 2) {

        this.masterpremium = (this.masterpremium * 1 + ((this.OpdAddOnPremium / discount) + this.vaccineCoverPremium * 1 + this.teleopdPremium * 1) * 0.925 * discount);

        this.coverArray[14].premium = (this.coverArray[14].premium * 0.925 * discount).toFixed(2);
        this.coverArray[15].premium = (this.coverArray[15].premium * 0.925 * discount).toFixed(2);

      }
      if (this.tenurefactor == 3) {
        this.masterpremium =
          (this.masterpremium * 1 + ((this.OpdAddOnPremium / discount) + this.vaccineCoverPremium * 1 + this.teleopdPremium * 1) * 0.9 * discount);
        this.coverArray[14].premium = (this.coverArray[14].premium * 0.9 * discount).toFixed(2);
        this.coverArray[15].premium = (this.coverArray[15].premium *0.9* discount).toFixed(2);
      }
    }


    this.premiumbeforegst = this.masterpremium;
    this.gst = Math.round(this.masterpremium * 0.18);
    this.masterpremium = this.masterpremium * 1.18;
    let p: any = Math.round(this.masterpremium);
    localStorage.setItem('premium', p);
    this.masterpremium = parseInt(p);
    this.diffrence = 0;
    this.diffrence = this.masterpremium - this.premaster;
    setTimeout(() => {
      this.premaster = this.masterpremium;
    }, 300)


    // console.log('gst applied  ' + this.masterpremium)
    // console.log('*************************')
    // console.log('')

  }

  // ------------------------------------------------------------------------------------------------------------------------

  setEmpty() {
    this.familyFloater = '';
    this.membersString = '';
    this.premiumshow = 0;
    this.familyFloater = '';
    this.membersString = '';
  }


  setMembersString() {
    this.membersString = '';
    let counter = 0;
    if (this.policyType == 'multiIndividual') {
      for (let i = 0; i < this.modelarray.length; i++) {
        if (this.modelarray[i].floater !== '' && !this.modelarray[i].iskid && this.modelarray[i].selected) {
          if (counter == 0) {
            this.membersString = this.modelarray[i].floater;
            counter = 1;
          } else
          if(!this.modelarray[i].iskid){
            this.membersString = this.membersString + " , " + this.modelarray[i].floater;

          }
        }
      }
      if(this.adultcount==0){
        if (this.kidcounter == 1) {
          this.membersString =   this.kidcounter + ' kid';
        }
        if (this.kidcounter >1) {
          this.membersString =   this.kidcounter + ' kids';
        }
  
      }
      if(this.adultcount>0){
        if (this.kidcounter == 1) {
          this.membersString = this.membersString + ', ' + this.kidcounter + ' kid';
        }
        if (this.kidcounter >1) {
          this.membersString = this.membersString + ', ' + this.kidcounter + ' kids';
        }
  
      }




    }
    else {

//  familyfloater

      if (this.kidcounter == 0) {
        if (this.adultcount == 1) {
          this.membersString = this.adultcount + ' Adult ';
        }
        if (this.adultcount > 1) {
          this.membersString = this.adultcount + ' Adults ';
        }

      } 
      else
       {
        if (this.adultcount == 1 && this.kidcounter==1) {
          this.membersString = this.adultcount + ' Adult' + ', ' + this.kidcounter + ' kid';
        }

        if (this.adultcount > 1 && this.kidcounter==1) {
          this.membersString = this.adultcount + ' Adults' + ', ' + this.kidcounter + ' kid';
        }
        if (this.adultcount == 1 && this.kidcounter>1) {
          this.membersString = this.adultcount + ' Adult' + ', ' + this.kidcounter + ' kids';
        }

        if (this.adultcount > 1 && this.kidcounter>1) {
          this.membersString = this.adultcount + ' Adults' + ', ' + this.kidcounter + ' kids';
        }

      }
    }

    console.log('In set memberstring>>>>' + this.membersString)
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
    if (this.tenure == '1 Year') {
      this.tenurefactor = 1;
    }
    if (this.tenure == '2 Year') {
      this.tenurefactor = 2;
    }
    if (this.tenure == '3 Year') {
      this.tenurefactor = 3
    }
// this.selectMemberPersonalAccident();
//     this.selectMemberCriticalIllness();
//     this.selectMemberVaccineCover(0);
//     this.selectMemberTeleOpd();
    this.findSI(1)
  }

  setSI(sum: any, id: any) {
    console.log('sI and id >> ' + sum.detail.value, id)
    if (this.policyType == 'multiIndividual') {
      this.modelarray[id].sum = sum.detail.value;
      this.modelarray[id].suminlakhs = this.sumService.set3(sum.detail.value);
      this.modelarray[id].sumtoshow = this.sumService.set2vytl(sum.detail.value);
      this.sum = sum.detail.value;


      if (this.modelarray[id].durableequipment) {
        this.setDEfactor(id, 0)
      }
      this.setFactorGE(id)
    }

    if (this.policyType == 'familyFloater') {

      this.sum = sum.detail.value;
      this.sumtoshowfloater = this.sumService.set3(this.sum);
      this.sumtoshow = this.sumtoshowfloater;
      this.sumindigits = this.sumService.set2vytl(this.sum);;
      this.modelarray[0].sumtoshow = this.sumindigits;

      this.setDEfactor(0, 0)
      this.setFactorGE(id)

    }
    this.tenurechange = true;
    setTimeout(() => {
      this.tenurechange = false;
    }, 700)


    this.findSI(1);
    // this.findFinalPremium();
  }


  //   perclaim deductable

  selectPerClaimDeductable() {
    if (this.policyType == 'familyFloater') {
      this.modelarray[0].perclaimdeductable = true;
      let maxage = 0;
      for (let i = 0; i < this.modelarray.length; i++) {
        if (maxage <= this.modelarray[i].age && this.modelarray[i].age >= 18) maxage = this.modelarray[i].age;
      }
      this.perclaimagefloater = maxage;
      this.setPerClaimFactor(0, this.sumindigits)
    }
    this.findSI(1);
  }

  removePerClaimDeductable() {
    this.modelarray[0].perclaimdeductable = false;
    for (let i = 0; i < this.modelarray.length; i++) {
      this.modelarray[i].perclaimdeductable = false;
    }
    this.findSI(1);
  }

  selectMemberPerClaim(id: any) {
    
    this.findSI(1);
  }

  setdisable() {
    this.disable = true;
    setTimeout(() => {
      this.disable = false;
    }, 400)
  }

  setSIPerClaimDeductable(event: any, id: any) {

    if (this.policyType == 'multiIndividual') {
      this.modelarray[id].perclaimSI = event.detail.value;
      this.modelarray[id].perclaimdeductable = true;

      
    }
    else {

      this.perclaimdeductabelfloater = event.detail.value;
      this.modelarray[0].perclaimdeductable = true;
      
    }

    setTimeout(() => {
      this.findSI(1);
    }, 300)
  }

  setPerClaimFactor(id: any, age: any) {

    if (this.policyType == 'multiIndividual') {
      let sumInsured = this.modelarray[id].sumtoshow;

      if (this.modelarray[id].perclaimSI == 25000) {
        if (sumInsured <= 1000000) {
          if (age <= 50) this.modelarray[id].perclaimfactor = 0.82;
          if (age >= 51) this.modelarray[id].perclaimfactor = 0.865;
        }
        if (sumInsured >= 1500000 && sumInsured <= 2000000) {
          if (age <= 50) this.modelarray[id].perclaimfactor = 0.91;
          if (this.modelarray[id].age >= 51) this.modelarray[id].perclaimfactor = 0.94;
        }
        if (sumInsured >= 2500000) {
          if (age <= 50) this.modelarray[id].perclaimfactor = 0.9325;
          if (age >= 51) this.modelarray[id].perclaimfactor = 0.955;
        }
      }
      else {
        if (sumInsured <= 1000000) {
          if (age <= 50) this.modelarray[id].perclaimfactor = 0.91;
          if (age >= 51) this.modelarray[id].perclaimfactor = 0.935;
        }
        if (sumInsured >= 1500000 && sumInsured <= 2000000) {
          if (age <= 50) this.modelarray[id].perclaimfactor = 0.95;
          if (age >= 51) this.modelarray[id].perclaimfactor = 0.965;
        }
        if (sumInsured >= 2500000) {
          if (age <= 50) this.modelarray[id].perclaimfactor = 0.965;
          if (age >= 51) this.modelarray[id].perclaimfactor = 0.975;
        }
      }
    }
    else {

      let sumInsured = parseInt(this.sumindigits);
      if (this.perclaimdeductabelfloater == 25000) {
        if (sumInsured <= 1000000) {
          if (this.perclaimagefloater <= 50) this.perclaimfactorfloater = 0.82;
          if (this.perclaimagefloater >= 51) this.perclaimfactorfloater = 0.865;
        }
        if (sumInsured >= 1500000 && sumInsured <= 2000000) {
          if (this.perclaimagefloater <= 50) this.perclaimfactorfloater = 0.91;
          if (this.perclaimagefloater >= 51) this.perclaimfactorfloater = 0.94;
        }
        if (sumInsured >= 2500000) {
          if (this.perclaimagefloater <= 50) this.perclaimfactorfloater = 0.9325;
          if (this.perclaimagefloater >= 51) this.perclaimfactorfloater = 0.955;
        }
      }
      else {
        if (sumInsured <= 1000000) {
          if (this.perclaimagefloater <= 50) this.perclaimfactorfloater = 0.91;
          if (this.perclaimagefloater >= 51) this.perclaimfactorfloater = 0.935;
        }
        if (sumInsured >= 1500000 && sumInsured <= 2000000) {
          if (this.perclaimagefloater <= 50) this.perclaimfactorfloater = 0.95;
          if (this.perclaimagefloater >= 51) this.perclaimfactorfloater = 0.965;
        }
        if (sumInsured >= 2500000) {
          if (this.perclaimagefloater <= 50) this.perclaimfactorfloater = 0.965;
          if (this.perclaimagefloater >= 51) this.perclaimfactorfloater = 0.975;
        }
      }
    }
  }

  /// Chronic Care

  selectChronicCare() {
    this.setChronicCareFactor();
    this.findSI(1);
  }

  removeChronicCare() {
    for (let i = 0; i < this.modelarray.length; i++) {
      this.modelarray[i].chroniccare = false;
    }
    this.findSI(1);
  }

  selectMemberChronicCare(id: any) {
    this.findSI(1);
  }

  setChronicCareFactor() {

    for (let i = 0; i < this.modelarray.length; i++) {
      if (this.plancode == 2) {
        this.modelarray[i].chroniccarefactor = 0.95
      }
      if (this.plancode == 4) {
        if (this.modelarray[i].dieseasecounter == 1) {
          this.modelarray[i].chroniccarefactor = 1.2
        }
        else if (this.modelarray[i].dieseasecounter == 2) {
          this.modelarray[i].chroniccarefactor = 1.25
        }
        else if (this.modelarray[i].dieseasecounter >= 3) {
          this.modelarray[i].chroniccarefactor = 1.3
        }
        else if (this.modelarray[i].dieseasecounter == 0) {
          this.modelarray[i].chroniccarefactor = 1
        }
      }

    }
  }

  /// specific diesease

  selectSpecificDiesease() {
    if (this.policyType == 'familyFloater') {
      this.modelarray[0].specificdiesease = true;
    }

    this.setSpecificDieseaseFactor();
    this.findSI(1);
  }

  removeSpecificDiesease() {
    for (let i = 0; i < this.modelarray.length; i++) {
      this.modelarray[i].specificdiesease = false;
    }
    this.findSI(1);
  }

  selectMemberSpecificDiesease(id: any) {
    // this.modelarray[id].specificdiesease=true;
    this.setSpecificDieseaseFactor();
    this.findSI(1);
  }

  setSpecificDieseaseFactor() {
    for (let i = 0; i < this.modelarray.length; i++) {
      this.modelarray[i].specificdieseasefactor = 1.3
    }
  }

  //  PED Waiting

  selectPedWaiting() {
    if (this.policyType == 'familyFloater') {
      this.modelarray[0].pedwaiting = true;
    }
    // this.setPedWaitingFactor();
    this.findSI(1);
  }

  removePedWaiting() {
    for (let i = 0; i < this.modelarray.length; i++) {
      this.modelarray[i].pedwaiting = false;
    }
    this.findSI(1);
  }

  selectMemberPedWaiting(id: any) {
    this.findSI(1);
  }

  setSIPedWaiting(event: any, id: any) {

    if (this.policyType == 'multiIndividual') {

      this.modelarray[id].pedSI = event.detail.value;
    }
    else {

      this.modelarray[0].pedSI = event.detail.value;

    }
    this.modelarray[id].pedwaiting = true;
    // this.setPedWaitingFactor();
    this.findSI(1);
  }

  setPedWaitingFactor(id: any, age: any) {
    if (this.policyType !== 'familyFloater') {

      if (this.modelarray[id].pedSI == '3to2') {
        if (age <= 60) this.modelarray[id].pedwaitingfactor = 1.09;
        if (age >= 61) this.modelarray[id].pedwaitingfactor = 1.15
      }
      else if (this.modelarray[id].pedSI == '3to1') {
        if (age <= 60) this.modelarray[id].pedwaitingfactor = 1.129;
        if (age >= 61) this.modelarray[id].pedwaitingfactor = 1.25
      }

    }
    else {
      //   for familyfloater

      if (this.modelarray[0].pedSI == '3to2') {
        if (age <= 60) this.modelarray[0].pedwaitingfactor = 1.09;
        if (age >= 61) this.modelarray[0].pedwaitingfactor = 1.15
      }
      else if (this.modelarray[0].pedSI == '3to1') {
        if (age <= 60) this.modelarray[0].pedwaitingfactor = 1.129;
        if (age >= 61) this.modelarray[0].pedwaitingfactor = 1.25
      }

    }
  }

  //   cancer booster


  selectCancerBooster() {
    if (this.policyType == 'familyFloater') {
      this.modelarray[0].cancerbooster = true;
      this.setCancerFactor(0, 0, 0);
      this.findSI(1);
    }

  }

  removeCancerBooster() {

    for (let i = 0; i < this.modelarray.length; i++) {
      if (this.modelarray[i].selected) {
        this.modelarray[i].cancerbooster = false;
      };
    }
    this.findSI(1)
  }

  selectMemberCancerBooster(id: any) {
    // this.setCancerFactor(id,0);
    this.findSI(1);
  }

  setCancerFactor(id: any, sum: any, age: any) {

    if (this.policyType == 'multiIndividual') {

      let sumInsured = this.modelarray[id].sumtoshow;

      if (sumInsured < 400001) {
        if (age <= 45) this.modelarray[id].cancerfactor = 1.035;
        if (age >= 46) this.modelarray[id].cancerfactor = 1.065;
      }

      if (sumInsured < 1000001 && sumInsured>=500000) {
        if (age <= 45) this.modelarray[id].cancerfactor = 1.03;
        if (age >= 46) this.modelarray[id].cancerfactor = 1.055;
      }

      if (sumInsured < 5000001 && sumInsured>=1500000) {
        if (age <= 45) this.modelarray[id].cancerfactor = 1.02;
        if (age >= 46) this.modelarray[id].cancerfactor = 1.045;
      }
      if (sumInsured >= 7500000) {
        if (age <= 45) this.modelarray[id].cancerfactor = 1.015;
        if (age >= 46) this.modelarray[id].cancerfactor = 1.03;
      }
    }
    else {

      let sumInsured = parseInt(this.sumindigits);

      if (sumInsured < 5000001) {
        if (this.maxagecancerboostermaxfloater <= 45) this.cancerfactorfloater = 1.02;
        if (this.maxagecancerboostermaxfloater >= 46) this.cancerfactorfloater = 1.045;
      }
      if (sumInsured >= 7500000) {
        if (this.maxagecancerboostermaxfloater <= 45) this.cancerfactorfloater = 1.015;
        if (this.maxagecancerboostermaxfloater >= 46) this.cancerfactorfloater = 1.03;
      }
    }
  }

  // annual screening

  selectAnnualScreening() {
    if (this.policyType == 'familyFloater') {
      this.modelarray[0].annualscreening = true;
    }
    this.findSI(1);
  }
  removeAnnualScreening() {

    for (let i = 0; i < this.modelarray.length; i++) {
      if (this.modelarray[i].selected) {
        this.modelarray[i].annualscreening = false;
      };
    }
    this.findSI(1)
  }

 

  selectMemberAnnualScreening(id: any) {
    this.findSI(1);
  }

  selectSecondMedical() {
    if (this.policyType == 'familyFloater') {
      this.modelarray[0].secondmedical = true;
    }
    this.findSI(1);
  }
  removeSecondMedical() {

    for (let i = 0; i < this.modelarray.length; i++) {
      if (this.modelarray[i].selected) {
        this.modelarray[i].secondmedical = false;
      };
    }
    this.findSI(1)
  }

  selectMemberSecondMedical(id: any) {
    this.findSI(1);
  }

  // Compassionate Visit

  selectCompassionateVisit() {
    if (this.policyType == 'familyFloater') {
      this.modelarray[0].compassionatevisit = true;
    }
    this.findSI(1);
  }
  removeCompassionateVisit() {

    for (let i = 0; i < this.modelarray.length; i++) {
      if (this.modelarray[i].selected) {
        this.modelarray[i].compassionatevisit = false;
      };
    }
    this.findSI(1)
  }

  selectMemberCompassionateVisit(id: any) {
    this.findSI(1);
  }

  // chronic Management Program OPD

  selectChronicManagement() {
  }

  removeChronicManagement() {

    for (let i = 0; i < this.modelarray.length; i++) {
      if (this.modelarray[i].selected) {
        this.modelarray[i].chronicmanagement = false;
      };
    }
    this.chronicManagementPremium=0;
    this.findSI(1)
  }

  selectMemberChronicManagement(id: any) {

    this.chronicManagementPremium = 0;
    for (let i = 0; i < this.modelarray.length; i++) {
      if (!this.modelarray[i].chronicmanagement) {
        if (this.chronicManagementPremium! <= 0) {
          this.modelarray[i].cMPremium = 0;
        }
        this.modelarray[i].cMPremium = 0;
      }
      else {
        let value = 0;
        if ((this.modelarray[i].dieseasecounter) == 1) value = 3650;
        if ((this.modelarray[i].dieseasecounter) == 2) value = 4650;
        if ((this.modelarray[i].dieseasecounter) >= 3) value = 5050;
        this.modelarray[i].cMPremium = value;
        this.modelarray[i].cMPremium = value;
        this.modelarray[i].cMPremium = parseInt(this.modelarray[i].cMPremium).toFixed(4)
        if (this.modelarray[i].cMPremium !== 0) {
          this.chronicManagementPremium = this.chronicManagementPremium * 1 + this.modelarray[i].cMPremium * 1;
          this.coverArray[10].premium = this.chronicManagementPremium;
        }
      }
    }
    setTimeout(() => {
      console.log(' chronic management all premium >>>' + this.chronicManagementPremium)
      this.coverArray[10].premiere = this.chronicManagementPremium;
      this.findFinalPremium();
    }, 400)

  }

  /// personsal accident 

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
        factor = 0.89;
        break;
    }
    return factor;
  }

  selectPersonalAccident() {
    if (this.plancode == 3) {
      for (let i = 0; i < this.modelarray.length; i++) {
        this.modelarray[i].pASIInLakhs = '50 Lakhs'
      }
    }
  }

  removePersonalAccident() {
    for (let i = 0; i < this.modelarray.length; i++) {
      if (this.modelarray[i]) {
        this.modelarray[i].personalaccident = false;
        this.modelarray[i].pAPremium = 0;
      };
    }

    this.personalAccidentPremium = 0;
    this.findFinalPremium();
  }

  selectMemberPersonalAccident() {


    let factor: any;
    this.personalAccidentPremium = 0;

    for (let i = 0; i < this.modelarray.length; i++) {
      if (!this.modelarray[i].personalaccident) {
        if (this.personalAccidentPremium! <= 0) {
          this.modelarray[i].pAPremium = 0;
        }
        this.modelarray[i].pAPremium = 0;
      }
      else {
        factor = this.setFactor(this.modelarray[i].riskfactor)
        this.modelarray[i].pAPremium = (this.modelarray[i].pASI / 1000) * factor;
        this.modelarray[i].pAPremium = parseInt(this.modelarray[i].pAPremium).toFixed(4);
        if (this.modelarray[i].pAPremium !== 0) {
          this.personalAccidentPremium = this.personalAccidentPremium * 1 + this.modelarray[i].pAPremium * 1;
        }
      }
    }
    if (this.tenure == '1 Year') {
      this.tenurefactor = 1;
    }
    if (this.tenure == '2 Year') {
      this.tenurefactor = 2;
    }
    if (this.tenure == '3 Year') {
      this.tenurefactor = 3
    }
    this.personalAccidentPremium = this.personalAccidentPremium * this.tenurefactor;

   
      this.coverArray[9].premium = this.personalAccidentPremium;
      // this.findFinalPremium();
  
  }

  setRFPersonalAccident(event: any, id: any) {
    let ids=event.detail.value;
    let obj=this.RiskArray.filter(x=>x.ID==ids)
    this.modelarray[id].riskfactor = obj[0].Risk_class;
    this.personalAccidentPremium = 0;
    this.modelarray[id].personalaccident = true;
    this.findSI(0);
  }

  setSIPersonalAccident(event: any, id: any) {
    this.modelarray[id].pASI = event.detail.value;
    this.personalAccidentPremium = 0;
    this.modelarray[id].personalaccident = true;

this.findSI(0);
  }

  /// critical illnes functions

  setCriticalIllnessvalue(age: any, sum: any) {

    if (parseInt(age) >= 66 && parseInt(age) <= 99) {
      if (sum == 'SI_1000000') { this.criticalillnessvalue = 61325; }
      if (sum == 'SI_1500000') { this.criticalillnessvalue = 91988; }
      if (sum == 'SI_2000000') { this.criticalillnessvalue = 122650; }
      if (sum == 'SI_2500000') { this.criticalillnessvalue = 153313; }
    }
    if (parseInt(age) >= 61 && parseInt(age) <= 65) {
      if (sum == 'SI_1000000') { this.criticalillnessvalue = 40997; }
      if (sum == 'SI_1500000') { this.criticalillnessvalue = 61496; }
      if (sum == 'SI_2000000') { this.criticalillnessvalue = 81994; }
      if (sum == 'SI_2500000') { this.criticalillnessvalue = 102493; }
    };
    if (parseInt(age) >= 56 && parseInt(age) <= 60) {
      if (sum == 'SI_1000000') { this.criticalillnessvalue = 26400; }
      if (sum == 'SI_1500000') { this.criticalillnessvalue = 39600; }
      if (sum == 'SI_2000000') { this.criticalillnessvalue = 52800; }
      if (sum == 'SI_2500000') { this.criticalillnessvalue = 66000; }
    };
    if (parseInt(age) >= 51 && parseInt(age) <= 55) {
      if (sum == 'SI_1000000') { this.criticalillnessvalue = 15620; }
      if (sum == 'SI_1500000') { this.criticalillnessvalue = 23430; }
      if (sum == 'SI_2000000') { this.criticalillnessvalue = 31240; }
      if (sum == 'SI_2500000') { this.criticalillnessvalue = 39050; }
    };
    if (parseInt(age) >= 46 && parseInt(age) <= 50) {
      if (sum == 'SI_1000000') { this.criticalillnessvalue = 9977; }
      if (sum == 'SI_1500000') { this.criticalillnessvalue = 14966; }
      if (sum == 'SI_2000000') { this.criticalillnessvalue = 19954; }
      if (sum == 'SI_2500000') { this.criticalillnessvalue = 24943; }
    };
    if (parseInt(age) >= 41 && parseInt(age) <= 45) {
      if (sum == 'SI_1000000') { this.criticalillnessvalue = 6402; }
      if (sum == 'SI_1500000') { this.criticalillnessvalue = 9603; }
      if (sum == 'SI_2000000') { this.criticalillnessvalue = 12804; }
      if (sum == 'SI_2500000') { this.criticalillnessvalue = 16005; }
    };
    if (parseInt(age) >= 36 && parseInt(age) <= 40) {
      if (sum == 'SI_1000000') { this.criticalillnessvalue = 3905; }
      if (sum == 'SI_1500000') { this.criticalillnessvalue = 5858; }
      if (sum == 'SI_2000000') { this.criticalillnessvalue = 7810; }
      if (sum == 'SI_2500000') { this.criticalillnessvalue = 9763; }
    };
    if (parseInt(age) >= 26 && parseInt(age) <= 35) {
      if (sum == 'SI_1000000') { this.criticalillnessvalue = 2156; }
      if (sum == 'SI_1500000') { this.criticalillnessvalue = 3234; }
      if (sum == 'SI_2000000') { this.criticalillnessvalue = 4312; }
      if (sum == 'SI_2500000') { this.criticalillnessvalue = 5390; }
    }
    if (parseInt(age) >= 18 && parseInt(age) <= 25) {
      if (sum == 'SI_1000000') { this.criticalillnessvalue = 1364; }
      if (sum == 'SI_1500000') { this.criticalillnessvalue = 2046; }
      if (sum == 'SI_2000000') { this.criticalillnessvalue = 2728; }
      if (sum == 'SI_2500000') { this.criticalillnessvalue = 3410; }
    };

    return this.criticalillnessvalue;
  }

  selectCriticalIllness() { }

  removeCriticalIllness() {

    for (let i = 0; i < this.modelarray.length; i++) {
      if (this.modelarray[i]) {
        this.modelarray[i].criticalillness = false;
        this.modelarray[i].cIPremium = 0;
      };
    }
    this.criticalIllnessPremium = 0;
    this.findFinalPremium();
  }

  selectMemberCriticalIllness() {

    this.criticalIllnessPremium = 0;
    for (let i = 0; i < this.modelarray.length; i++) {
      if (!this.modelarray[i].criticalillness) {
        this.modelarray[i].cIPremium = 0;
      }
      else {
        this.modelarray[i].criticalillnessvalue = this.setCriticalIllnessvalue(this.modelarray[i].age, this.modelarray[i].cISI)
        this.modelarray[i].cIPremium = this.modelarray[i].criticalillnessvalue;
        this.modelarray[i].cIPremium = parseInt(this.modelarray[i].cIPremium).toFixed(4);

        if (this.tenure == '2 Year') {
          let age: number = this.modelarray[i].age;
          age++;
          let value = this.setCriticalIllnessvalue(age, this.modelarray[i].cISI)
          this.modelarray[i].cIPremium = this.modelarray[i].cIPremium * 1 + value * 1;
          this.modelarray[i].cIPremium = parseInt(this.modelarray[i].cIPremium).toFixed(4);
        }
        if (this.tenure == '3 Year') {
          let age: number = this.modelarray[i].age;
          age++;
          let value = this.setCriticalIllnessvalue(age, this.modelarray[i].cISI)
          this.modelarray[i].cIPremium = this.modelarray[i].cIPremium * 1 + value * 1;
          age++;
          let value2 = this.setCriticalIllnessvalue(age, this.modelarray[i].cISI)
          this.modelarray[i].cIPremium = this.modelarray[i].cIPremium * 1 + value2 * 1;
        }
        if (this.modelarray[i].cIPremium !== 0) {
          this.criticalIllnessPremium = this.criticalIllnessPremium * 1 + this.modelarray[i].cIPremium * 1;
        }
      }
    }
 
      this.coverArray[8].premium = this.criticalIllnessPremium;

   
  }

  setSICriticalIllness(event: any, id: any) {
    this.criticalIllnessPremium = 0;
    this.modelarray[id].cISI = event.detail.value;
    this.modelarray[id].criticalillness = true;
    // this.selectMemberCriticalIllness();
    this.findSI(0);
  }

  // durable-Equipment cover---

  selectDurableEquipment() {
    if (this.policyType == 'familyFloater') {
      this.modelarray[0].durableequipment = true;
      this.selectMemberDurableEquipment(0);
    }
  }

  removeDurableEquipment() {
    for (let i = 0; i < this.modelarray.length; i++) {
      if (this.modelarray[i].selected) {
        this.modelarray[i].durableequipment = false;
      };
    }
    this.findSI(1)
  }

  selectMemberDurableEquipment(id: any) {
    this.setDEfactor(id, 0);
    setTimeout(() => {
      this.findSI(1)
    }, 300)
  }

  setDEfactor(id, maxage: any) {

    if (this.policyType == 'familyFloater') {

      // let maxage = 0;
      // for (let i = 0; i < this.modelarray.length; i++) {
      //   if (maxage<=this.modelarray[i].age && this.modelarray[i].age>=18) maxage = this.modelarray[i].age;
      // }

      if (maxage <= 45) {
        if (parseInt(this.sumindigits) <= 1000000) { this.modelarray[id].defactor = 1.1 };
        if (parseInt(this.sumindigits) <= 5000000 && parseInt(this.sumindigits) >= 1500000) { this.modelarray[id].defactor = 1.075 }
        if (parseInt(this.sumindigits) >= 7500000) { this.modelarray[id].defactor = 1.035 }
      }
      else {
        if (parseInt(this.sumindigits) <= 1000000) { this.modelarray[id].defactor = 1.15 };
        if (parseInt(this.sumindigits) <= 5000000 && parseInt(this.sumindigits) >= 1500000) { this.modelarray[id].defactor = 1.11 }
        if (parseInt(this.sumindigits) >= 7500000) { this.modelarray[id].defactor = 1.055 }
      }
    }
    else {
      if (maxage <= 45) {
        if (this.modelarray[id].sumtoshow <= 1000000) { this.modelarray[id].defactor = 1.1 };
        if (this.modelarray[id].sumtoshow <= 5000000 && this.modelarray[id].sumtoshow >= 1500000) { this.modelarray[id].defactor = 1.075 }
        if (this.modelarray[id].sumtoshow >= 7500000) { this.modelarray[id].defactor = 1.035 }
      }
      else {
        if (this.modelarray[id].sumtoshow <= 1000000) { this.modelarray[id].defactor = 1.15 };
        if (this.modelarray[id].sumtoshow <= 5000000 && this.modelarray[id].sumtoshow >= 1500000) { this.modelarray[id].defactor = 1.11 }
        if (this.modelarray[id].sumtoshow >= 7500000) { this.modelarray[id].defactor = 1.055 }
      }
    }

  }

  // Geographical extension to include US and Canada

  selectGE() {
    if (this.policyType == 'familyFloater') {
      this.modelarray[0].GE = true;
      // this.setFactorGE(0);
      this.findSI(0);
    }
  }

  removeGE() {
    for (let i = 0; i < this.modelarray.length; i++) {
      if (this.modelarray[i].selected) {
        this.modelarray[i].GE = false;
      };
    }
    this.findSI(1)
  }

  setFactorGE(id: any) {

    if (this.policyType == 'familyFloater') {

      if (parseInt(this.sumindigits) <= 7500000) {
        this.modelarray[0].GEfactor = 1.15;
      }
      else {
        this.modelarray[0].GEfactor = 1.20;

      }
    }
    else {
      if (this.modelarray[id].sumtoshow <= 7500000) {
        this.modelarray[id].GEfactor = 1.15;
      }
      else {
        this.modelarray[id].GEfactor = 1.20;

      }
    }

  }

  selectMemberGE(id: any) {

    setTimeout(() => {
      this.findSI(1)
    }, 100)
  }

  // PPN cover----

  selectppn() {
    if (this.policyType == 'familyFloater') {
      this.modelarray[0].ppn = true;
      this.findSI(1);
    }
  }
  removeppn() {
    for (let i = 0; i < this.modelarray.length; i++) {
      if (this.modelarray[i].selected) {
        this.modelarray[i].ppn = false;
      };
    }
    this.findSI(1)
  }
  selectMemberppn() {
    this.findSI(1)
  }

  /// Vaccine Cover
  setSIVaccineCover(event: any, id: any) {
    this.modelarray[id].vCSI = event.detail.value;
    this.vaccineCoverPremium = 0;
    this.modelarray[id].vaccinecover = true;
    this.selectMemberVaccineCover(1);
    setTimeout(()=>{
this.findSI(0);
    },300)
  }

  setVCPremium(i: any) {
    let a: any = this.modelarray[i].age;
    if (this.modelarray[i].vCSI == '500') { this.modelarray[i].vCPremium = 369 }
    if (this.modelarray[i].vCSI == '750') { this.modelarray[i].vCPremium = 554 }
    if (this.modelarray[i].vCSI == '1000') { this.modelarray[i].vCPremium = 738 }

  }
  selectVaccineCover() {
  }

  removeVaccineCover() {
    for (let i = 0; i < this.modelarray.length; i++) {
      if (this.modelarray[i].vaccinecover) {
        this.modelarray[i].vaccinecover = false;
        this.modelarray[i].vCPremium = 0;
      };
    }
    this.vaccineCoverPremium = 0;
    this.findSI(0);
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
          let premiumvalue = this.modelarray[i].vCPremium;
          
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
      console.log('total vaccine premium ' + this.vaccineCoverPremium)
      // this.findSI(0);

    }, 200)
  }

  selectTeleOpd() {
  }

  removeTeleOpd() {
    for (let i = 0; i < this.modelarray.length; i++) {
      if (this.modelarray[i].teleopd) {
        this.modelarray[i].teleopd = false;
        this.modelarray[i].tOPremium = 0;
      };
    }
    this.teleopdPremium = 0;
    this.findSI(0);

  }

  selectMemberTeleOpd() {
    this.teleopdPremium = 0;
    for (let i = 0; i < this.modelarray.length; i++) {
      if (!this.modelarray[i].teleopd) {
        this.modelarray[i].tOPremium = 0;
      }
      else {

        setTimeout(() => {
          this.modelarray[i].tOPremium = 376;
          if (this.tenure == '2 Year') {
            this.modelarray[i].tOPremium = this.modelarray[i].tOPremium * 2;
          }
          if (this.tenure == '3 Year') {
            this.modelarray[i].tOPremium = this.modelarray[i].tOPremium * 3;
          }

        }, 50)
        setTimeout(() => {
          if (this.modelarray[i].tOPremium !== 0) {
            this.teleopdPremium = this.teleopdPremium * 1 + this.modelarray[i].tOPremium * 1;
          }
        }, 400)
      }
    }
    setTimeout(() => {
      // this.findSI(0);
    }, 600)
  }

  setOptionAddon(event: any, id: any) {
    this.modelarray[id].oaOption = event.detail.value;
    this.OpdAddOnPremium = 0;
    this.modelarray[id].opdaddon = true;
    setTimeout(() => { this.selectMemberOpdAddOn(); }, 200)
  }

  selectOpdAddOn() { }

  removeOpdAddOn() {
    for (let i = 0; i < this.modelarray.length; i++) {
      this.modelarray[i].opdaddon = false;
    }
    this.OpdAddOnPremium = 0;
    this.findFinalPremium();
  }

  selectMemberOpdAddOn() {
    this.OpdAddOnPremium = 0;

    for (let i = 0; i < this.modelarray.length; i++) {
      if (this.modelarray[i].opdaddon) {

        let value: number = 0;
        if (this.modelarray[i].oaOption == 1) { value = 599 }
        if (this.modelarray[i].oaOption == 2) { value = 799 }
        if (this.modelarray[i].oaOption == 3) { value = 999 }

        setTimeout(() => {

          this.modelarray[i].oaPremium = value;

          if (this.tenure == '2 Year') {
            this.modelarray[i].oaPremium = value * 2;
          }
          if (this.tenure == '3 Year') {
            this.modelarray[i].oaPremium = value * 3;
          }

          this.OpdAddOnPremium = this.OpdAddOnPremium + this.modelarray[i].oaPremium;

        }, 50)
      }
    }

    setTimeout(() => {

      this.findFinalPremium();
    }, 200)

  }
  // ---------------------

  reset() {
    location.reload();

    setTimeout(() => {
      if (this.quoteobject.name == '') {
        this.quoteobject.name = (localStorage.getItem('firstname') + ' ' + localStorage.getItem('lastname'));
        this.quoteobject.mobile = (localStorage.getItem('mobile'));
        this.quoteobject.email = (localStorage.getItem('email'));
      }
    }, 1000)

  }

  resetdata() {

    this.masterpremium = 0;
    this.premiumvalue = 0;
    this.premiumshow = 0;
    this.enterKidAge=false;

    if (this.policyType == 'multiIndividual') {
      this.modelarray = JSON.parse(JSON.stringify(this.modelService.modelArrayMIOneVip));
    } else {
      this.modelarray = JSON.parse(JSON.stringify(this.modelService.modelArrayFloaterOneVip));

    }
    this.personalAccidentPremium = 0;
    this.abhiPremiumTotal = 0;
    this.criticalIllnessPremium = 0;
    this.internationalCoveragePremium = 0;
    this.vaccineCoverPremium = 0;
    this.futureSecurePremium = 0;
    this.teleopdPremium = 0;
    this.cancerHospitalizationPremium = 0;

    this.adultcount = 0;
    this.kidcounter = 0;
    this.daughtercounter = 0;
    this.soncounter = 0;


    for (let i = 0; i < this.coverArray.length; i++) {
      this.coverArray[i].selected = false;
      this.coverArray[i].premium = 0;
    }
    for (let i = 0; i < this.modelarray.length; i++) {
      this.modelarray[i].selected = false;
      this.modelarray[i].premium = 0;
    }

    let maxage = 0;
    for (let i = 0; i < 2; i++) {
      if (maxage <= this.modelarray[i].age && this.modelarray[i].age >= 18) maxage = this.modelarray[i].age;
    }
    if(maxage==0){
      this.ageArray2=this.ageArray4;
    }

    console.log('adultcount>> '+this.adultcount)
    console.log('kidcount>> '+this.kidcounter)

  }

  prev() {
    this.router.navigateByUrl('tabs/tab1/products');
  }

  prevondieseasepage() {
    this.memberspage = true;
    this.dieseasepage = false;
  }
  prevoncoverspage() {
    this.dieseasepage = true;
    this.coverspage = false;
  }

  inccounter(id: any, chronic: any) {

    if (this.modelarray[id].dieseasecounter >= 3) {
    }
    this.modelarray[id].dieseasecounter++;
    
    this.dieseaseselected = false;

    for (let i = 0; this.modelarray.length; i++) {
      if (this.modelarray[i].dieseasecounter >= 1) {
        this.dieseaseselected = true;
      }
    }

  }

  deccounter(id: any) {
    this.modelarray[id].dieseasecounter--;
    
    this.isdecreased = true;
    setTimeout(() => {
      this.isdecreased = false;
    }, 500);
    this.dieseaseselected = false;
    for (let i = 0; this.modelarray.length; i++) {
      if (this.modelarray[i].dieseasecounter >= 1) {
        this.dieseaseselected = true;
      }
    }
  }

  setChronic(id: any, chronic: any) {
    setTimeout(() => {
      if (this.plancode == 2) {
        // vytl
        setTimeout(() => {
          if (this.isdecreased) {
            this.modelarray[id].dieseasecounter = 0;
            this.modelarray[id].dieseasepremium = 0;
            this.modelarray[id].dieseasepremium = 0;
            this.modelarray[id].ASTHMA = false;
            this.modelarray[id].HYPTN = false;
            this.modelarray[id].HYPRLIP = false;
            this.modelarray[id].DIABT = false;
            this.modelarray[id].PTCA = false;
            this.modelarray[id].COPD = false;
            this.modelarray[id].HBMI = false;
          }

          if (this.modelarray[id].dieseasecounter == 0) {
            this.modelarray[id].chronic = 'NCHR';
            
            this.findSI(1)
          }

          if (this.modelarray[id].dieseasecounter == 1) {
            this.modelarray[id].dieseasepremium = 0;

            if (this.modelarray[id].chornic == 'NCHR') {
              this.setchroniccode(chronic, id)
            }
            
            this.modelarray[id].dieseasepremium = 0;
            this.findSI(1);
          }

          this.setChronic(chronic, id)

        }, 200)

        setTimeout(() => {
          this.findFinalPremium()

        }, 400)

      }
      if (this.plancode == 3) {
        if (this.policyType == 'multiIndividual') {
          this.modelarray[id].maxchronicloading = 1;
          if (this.modelarray[id].dieseasecounter >= 3) return;
          if (this.modelarray[id].ASTHMA) { this.modelarray[id].maxchronicloading += 0.15 };
          if (this.modelarray[id].HYPTN) { this.modelarray[id].maxchronicloading += 0.30 };
          if (this.modelarray[id].HYPRLIP) { this.modelarray[id].maxchronicloading += 0.25 };
          if (this.modelarray[id].DIABT) { this.modelarray[id].maxchronicloading += 0.30 };
          if (this.modelarray[id].PTCA) { this.modelarray[id].maxchronicloading += 0.50 };
          if (this.modelarray[id].COPD) { this.modelarray[id].maxchronicloading += 0.25 };
          if (this.modelarray[id].HBMI) { this.modelarray[id].maxchronicloading += 0.25 };
          console.log('max chronic loading ' + this.modelarray[id].member + ' >>> ' + this.modelarray[id].maxchronicloading)
          this.findSI('1');

        }
      }

    }, 300)


  }

  setchroniccode(chronic: any, id: any) {

    if (true) {
      if (this.modelarray[id].chronic == null) {
        this.modelarray[id].chronic = chronic;
      }

      if (this.modelarray[id].PTCA) {
        this.modelarray[id].chronic = 'PTCA';
      }
      if (this.modelarray[id].HYPTN && !this.modelarray[id].PTCA) {
        this.modelarray[id].chronic = 'HYPTN';
      }
      if (this.modelarray[id].DIABT && !this.modelarray[id].HYPTN && !this.modelarray[id].PTCA) {
        this.modelarray[id].chronic = 'DIABT';
      }
      if (this.modelarray[id].COPD && !this.modelarray[id].HYPTN && !this.modelarray[id].PTCA && !this.modelarray[id].DIABT) {
        this.modelarray[id].chronic = 'COPD';
      }
      if (this.modelarray[id].HYPRLIP && !this.modelarray[id].HYPTN && !this.modelarray[id].COPD && !this.modelarray[id].DIABT && !this.modelarray[id].ASTHMA && !this.modelarray[id].PTCA) {
        this.modelarray[id].chronic = 'HYPRLIP';
      }
      if (this.modelarray[id].HBMI && !this.modelarray[id].HYPTN && !this.modelarray[id].HYPRLIP && !this.modelarray[id].DIABT && !this.modelarray[id].PTCA && !this.modelarray[id].COPD && !this.modelarray[id].ASTHMA) {
        this.modelarray[id].chronic = 'HBMI';
      }
      if (this.modelarray[id].ASTHMA && !this.modelarray[id].HYPTN && !this.modelarray[id].DIABT && !this.modelarray[id].PTCA && !this.modelarray[id].COPD) {
        this.modelarray[id].chronic = 'ASTHMA';
      }
    }
  }

  iterate(id: any) {

    for (let i = 0; i < 19; i++) {
      if (id == i) {
        if (this.coverArray[i].iterate !== true) {
          this.coverArray[i].iterate = true;
        }
      }
      else { this.coverArray[i].iterate = false }
    }
  }

  next() {

    for (let i = 0; i < this.modelarray.length; i++) {
      if (this.plancode == 2) {
        this.modelarray[i].chornic = 'NCHR'
      }
    }
    if (this.premiumshow !== 0 && this.pincode !== undefined) {
      this.premiumaftermemberselection = this.premiumshow;
      this.dieseasepage = true;
      this.memberspage = false;
    }
    else {
      this.noselectederror = true;
      setTimeout(() => { this.noselectederror = false }, 1500);
    }
    this.nextClicked = true;
    setTimeout(() => { this.nextClicked = false }, 1500);

  }
  nextondieseasepage() {
    this.coverspage = true;
    this.dieseasepage = false;

  }

  
  nextoncoverspage() {

    this.coverspage = false;
    this.dieseasepage = false;
    this.memberspage = true;


    this.quoteobject.agentname = this.state.agentname;
    this.quoteobject.agentmobile = this.state.agentmobile;
    this.quoteobject.agentid = this.state.agentid;
    this.quoteobject.showbuy=true;
    if(this.plan='Activ One Max+'){
      this.quoteobject.showbuy=false;
    }

    this.quoteobject.plan = this.plan;
    this.quoteobject.tenure = this.tenure;
    this.quoteobject.policytype = localStorage.getItem('policyType2');
    if(this.quoteobject.policytype=='FamilyFloater') this.quoteobject.policytype='Family Floater';
    if(this.quoteobject.policytype=='Multi-Individual') this.quoteobject.policytype='Multi Individual';

    this.quoteobject.memberstring = this.membersString;
    // 
    this.coverArray;

    
    if (this.policyType == 'multiIndividual' || this.policyType=='Multi-Individual') {
      let sumarr: any[] = [];
      for (let i = 0; i < this.modelarray.length; i++) {
        if (this.modelarray[i].selected) {
       
        this.coverArrayCopy=JSON.parse(JSON.stringify(this.coverArray));

        this.coverArrayCopy[1].selected=this.modelarray[i].perclaimdeductable;
        this.coverArrayCopy[1].optionalSI=this.modelarray[i].perclaimSI;

        this.coverArrayCopy[2].selected=this.modelarray[i].chroniccare;
        this.coverArrayCopy[3].selected=this.modelarray[i].specificdiesease;
        this.coverArrayCopy[4].selected=this.modelarray[i].pedwaiting;
        this.coverArrayCopy[4].OptionalSI=this.modelarray[i].pedSI;

        this.coverArrayCopy[5].selected=this.modelarray[i].cancerbooster;
        this.coverArrayCopy[6].selected=this.modelarray[i].compassionatevisit;
        this.coverArrayCopy[7].selected=this.modelarray[i].annualscreening;

        this.coverArrayCopy[8].selected=this.modelarray[i].criticalillness;
        if(this.modelarray[i].cISI=='SI_1000000') this.coverArrayCopy[8].OptionalSI=1000000;
        if(this.modelarray[i].cISI=='SI_1500000') this.coverArrayCopy[8].OptionalSI=1500000;
        if(this.modelarray[i].cISI=='SI_2000000') this.coverArrayCopy[8].OptionalSI=2000000;
        if(this.modelarray[i].cISI=='SI_2500000') this.coverArrayCopy[8].OptionalSI=2500000;

        this.coverArrayCopy[9].selected=this.modelarray[i].personalaccident;
        this.coverArrayCopy[9].OptionalSI=this.modelarray[i].pASI;
        // this.coverArrayCopy[9].riskClass=this.modelarray[i].riskfactor;
        if(this.modelarray[i].riskfactor==1) this.coverArrayCopy[9].riskClass='RC1';
        if(this.modelarray[i].riskfactor==2) this.coverArrayCopy[9].riskClass='RC2';
        if(this.modelarray[i].riskfactor==3) this.coverArrayCopy[9].riskClass='RC3';

        this.coverArrayCopy[10].selected=this.modelarray[i].chronicmanagement;
        this.coverArrayCopy[11].selected=this.modelarray[i].secondmedical;
        this.coverArrayCopy[13].selected=this.modelarray[i].durableequipment;

        this.coverArrayCopy[14].selected=this.modelarray[i].vaccinecover;
        this.coverArrayCopy[14].OptionalSI=this.modelarray[i].vCSI;

        this.coverArrayCopy[15].selected=this.modelarray[i].teleopd;
        this.coverArrayCopy[16].selected=this.modelarray[i].oaOption;
        this.coverArrayCopy[17].selected=this.modelarray[i].ppn;
        this.coverArrayCopy[18].selected=this.modelarray[i].GE;
        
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
          ASTHMA:'',
          HYPTN:'',
          HYPRLIP:'',
          DIABT:'',
          PTCA:'',
          COPD:'',
          HBMI:''

         };
         obj.age=this.modelarray[i].age;
         obj.relation=this.modelarray[i].member;
         obj.sum=this.modelarray[i].sumtoshow;
         obj.covers=filterArray;
         obj.ASTHMA=this.modelarray[i].ASTHMA;
         obj.HYPTN=this.modelarray[i].HYPTN;
         obj.HYPRLIP=this.modelarray[i].HYPRLIP;
         obj.DIABT=this.modelarray[i].DIABT;
         obj.PTCA=this.modelarray[i].PTCA;
         obj.COPD=this.modelarray[i].COPD;
         obj.HBMI=this.modelarray[i].HBMI;


         sumarr.push(obj);
        };
      }
      this.quoteobject.sum = sumarr;

      //  for pdf
      let arrpdf=[];
      for (let i = 0; i < this.coverArray.length; i++) {
        this.coverArray[i].premium= Math.abs(this.coverArray[i].premium);

        if (this.coverArray[i].selected && this.coverArray[i].premium !== '' &&  (this.coverArray[i].premium) >= 10) {
          arrpdf.push(this.coverArray[i])
        }
      }
      // this.quoteobject.covers = arrpdf;
      console.log(" --------",this.quoteobject)
    } 
    
    else {    // familyfloater

      let ageArr=[];
      for (let i = 0; i < this.modelarray.length; i++) {

        if (this.modelarray[i].selected) {

          this.coverArrayCopy=JSON.parse(JSON.stringify(this.coverArray));

          this.coverArrayCopy[8].selected=this.modelarray[i].criticalillness;
          if(this.modelarray[i].cISI=='SI_1000000') this.coverArrayCopy[8].OptionalSI=1000000;
          if(this.modelarray[i].cISI=='SI_1500000') this.coverArrayCopy[8].OptionalSI=1500000;
          if(this.modelarray[i].cISI=='SI_2000000') this.coverArrayCopy[8].OptionalSI=2000000;
          if(this.modelarray[i].cISI=='SI_2500000') this.coverArrayCopy[8].OptionalSI=2500000;
  
          this.coverArrayCopy[9].selected=this.modelarray[i].personalaccident;
          this.coverArrayCopy[9].OptionalSI=this.modelarray[i].pASI;
          this.coverArrayCopy[9].riskClass=this.modelarray[i].riskfactor;
          if(this.modelarray[i].riskfactor==1) this.coverArrayCopy[9].riskClass='RC1';
        if(this.modelarray[i].riskfactor==2) this.coverArrayCopy[9].riskClass='RC2';
        if(this.modelarray[i].riskfactor==3) this.coverArrayCopy[9].riskClass='RC3';

        this.coverArrayCopy[4].OptionalSI=this.modelarray[0].pedSI;
        this.coverArrayCopy[1].OptionalSI=this.modelarray[0].perclaimSI;
        this.coverArrayCopy[14].OptionalSI=this.modelarray[i].vCSI;           ///   i is imp here

        this.coverArrayCopy[4].selected=this.modelarray[0].pedwaiting;
        this.coverArrayCopy[1].selected=this.modelarray[0].perclaim;
        this.coverArrayCopy[14].selected=this.modelarray[i].vaccinecover;           ///   i is imp here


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
            ASTHMA:'',
            HYPTN:'',
            HYPRLIP:'',
            DIABT:'',
            PTCA:'',
            COPD:'',
            HBMI:''


          };
          ageObject.id = this.modelarray[i].id;
          ageObject.age = this.modelarray[i].age;
          ageObject.gender = this.modelarray[i].gender;
          ageObject.relation = this.modelarray[i].member;
          ageObject.covers = filterArray;
          ageObject.ASTHMA=this.modelarray[i].ASTHMA;
          ageObject.HYPTN=this.modelarray[i].HYPTN;
          ageObject.HYPRLIP=this.modelarray[i].HYPRLIP;
          ageObject.DIABT=this.modelarray[i].DIABT;
          ageObject.PTCA=this.modelarray[i].PTCA;
          ageObject.COPD=this.modelarray[i].COPD;
          ageObject.HBMI=this.modelarray[i].HBMI;
 
 

          ageArr.push(ageObject);
        }

      }

      let arr = [];
        for (let i = 0; i < this.coverArray.length; i++) {
      if (this.coverArray[i].selected && this.coverArray[i].premium !== '' && this.coverArray[i].premium >= 10 ) {

        arr.push(this.coverArray[i])
      }
    }
         console.log('covers >>> ', arr)
    this.quoteobject.covers = arr;

    this.quoteobject.floaterMember = ageArr;
    console.log('obj >>>>',this.quoteobject)
    this.quoteobject.sum = this.sumindigits;

  }
    
    this.premiumbeforegst = Math.round(this.premiumbeforegst)
    this.quoteobject.premium = this.premiumbeforegst;
    this.quoteobject.pincode = this.pincode;
    this.quoteobject.gst = this.gst;
    this.quoteobject.finalpremium = this.masterpremium;
    let arr: any[] = [];



    for (let i = 0; i < this.coverArray.length; i++) {
      if (this.coverArray[i].selected && this.coverArray[i].premium !== '' && this.coverArray[i].premium >= 10) {
        arr.push(this.coverArray[i])
      }
    }
    console.log(arr)
    this.quoteobject.covers = arr;
    this.quoteService.quoteObject = this.quoteobject;
    localStorage.setItem('quote', this.quoteobject)
    localStorage.setItem('details', this.modelarray[0]);
    ;



    let p: any = '';
    let array: any = (localStorage.getItem('quotearray'));
    if (array !== 'null' && array !== null && array.length !== 0) {
      p = array;
      p = JSON.parse(this.localService.decrypt(p))

    };

    let length: any = null;
    if (p !== null && p !== '') {
      this.quotearray = p;
      length = this.quotearray.length
    }



    let l: any = 0;
    if (length !== null) {
      l = length;
      console.log('arraylength  >> ' + l)
    }

    if (this.quotearray !== null) {
      this.quotearray[l] = this.quoteobject;
      console.log(this.quotearray)
    } else {
      this.quotearray = this.quoteobject;
    }

    this.quoteService.quoteArray = this.quotearray;
    localStorage.setItem('quotearray', this.localService.encrypt((this.quotearray)))
    localStorage.setItem('quoteid', 'Empty');
    this.componentService.generatecanvas.next(true);
    this.mandatorychecked=false;

    this.router.navigateByUrl('tabs/tab1/successful')
  }

}
