import Map "mo:core/Map";
import Nat "mo:core/Nat";

module {
  // Coverage Types
  type Coverage = {
    coverageName : Text;
    coverageID : Nat;
    isMandatory : Bool;
    listValue : Text;
    amount : Nat;
  };

  // Add-On Cover Types
  type AddonCover = {
    coverageName : Text;
    coverageID : Nat;
    typeofCover : Text;
    rate : Float;
  };

  // PA Cover Benefit Types
  type PACoverBenefit = {
    name : Text;
    derivedVehicleIDV : Nat;
    increasedIDV : Nat;
    decreasedIDV : Nat;
    coverageAmount : Nat;
  };

  // Tax Component Details
  type TaxComponentDetail = {
    taxName : Text;
    rate : Float;
    amount : Nat;
    twoYearRate : Float;
    threeYearRate : Float;
  };

  // Motor Policy Details
  type MotorPolicy = {
    policyType : Text;
    endorsementDetails : Text;
    premiumAmount : Nat;
    totalPremium : Nat;
    tax1_1 : Nat;
    tax1_2 : Nat;
    idvMin : Nat;
    idvMax : Nat;
    odPremiumMin : Nat;
    odPremiumMax : Nat;
    paPremiumMin : Nat;
    paPremiumMax : Nat;
    serviceBonus : Nat;
    servicePremium : Nat;
    traceID : Text;
    serviceRequestID : Text;
  };

  // Pricing Response
  type PricingResponse = {
    endorsementNo : Text;
    quoteNo : Text;
    requestTime : Text;
    responseTime : Text;
  };

  // Old Quote Record without id
  type OldQuote = {
    quoteNo : Text;
    coverageDetails : [Coverage];
    addonCovers : [AddonCover];
    paCoverBenefits : [PACoverBenefit];
    taxComponentDetails : [TaxComponentDetail];
    motorPolicy : MotorPolicy;
    pricingResponses : [PricingResponse];
  };

  // New Quote Record with id
  type NewQuote = {
    id : Nat;
    quoteNo : Text;
    coverageDetails : [Coverage];
    addonCovers : [AddonCover];
    paCoverBenefits : [PACoverBenefit];
    taxComponentDetails : [TaxComponentDetail];
    motorPolicy : MotorPolicy;
    pricingResponses : [PricingResponse];
  };

  // Old Actor state with OldQuote
  type OldActor = {
    quoteRecords : Map.Map<Nat, OldQuote>;
    nextQuoteId : Nat;
  };

  // New Actor state with NewQuote
  type NewActor = {
    quoteRecords : Map.Map<Nat, NewQuote>;
    nextQuoteId : Nat;
  };

  // Migration function to transform old state to new state
  public func run(old : OldActor) : NewActor {
    let newQuoteRecords = old.quoteRecords.map<Nat, OldQuote, NewQuote>(
      func(id, oldQuote) {
        { oldQuote with id };
      }
    );
    { old with quoteRecords = newQuoteRecords };
  };
};
