import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import Migration "migration";

(with migration = Migration.run)
actor {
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

  // Quote Record
  type Quote = {
    id : Nat;
    quoteNo : Text;
    coverageDetails : [Coverage];
    addonCovers : [AddonCover];
    paCoverBenefits : [PACoverBenefit];
    taxComponentDetails : [TaxComponentDetail];
    motorPolicy : MotorPolicy;
    pricingResponses : [PricingResponse];
  };

  // Storage
  let quoteRecords = Map.empty<Nat, Quote>();
  var nextQuoteId = 0;

  // Create a new quote
  public shared ({ caller }) func createQuote(
    quoteNo : Text,
    coverageDetails : [Coverage],
    addonCovers : [AddonCover],
    paCoverBenefits : [PACoverBenefit],
    taxComponentDetails : [TaxComponentDetail],
    motorPolicy : MotorPolicy,
    pricingResponses : [PricingResponse],
  ) : async Nat {
    let quoteId = nextQuoteId;
    nextQuoteId += 1;

    let quoteRecord : Quote = {
      id = quoteId;
      quoteNo;
      coverageDetails;
      addonCovers;
      paCoverBenefits;
      taxComponentDetails;
      motorPolicy;
      pricingResponses;
    };

    quoteRecords.add(quoteId, quoteRecord);
    quoteId;
  };

  // Retrieve quote by ID
  public query ({ caller }) func getQuoteById(quoteId : Nat) : async ?Quote {
    quoteRecords.get(quoteId);
  };

  // Retrieve quote by Quote No
  public query ({ caller }) func getQuoteByQuoteNo(quoteNo : Text) : async Quote {
    for ((_, quote) in quoteRecords.entries()) {
      if (quote.quoteNo == quoteNo) {
        return quote;
      };
    };
    Runtime.trap("Quote not found");
  };

  // List all quotes
  public query ({ caller }) func listQuotes() : async [Quote] {
    quoteRecords.values().toArray();
  };

  // Reference Lists
  public query ({ caller }) func getReferenceLists() : async {
    coverages : [Coverage];
    addonCovers : [AddonCover];
    paCoverBenefits : [PACoverBenefit];
    taxComponentDetails : [TaxComponentDetail];
  } {
    // dummy data for demonstration purposes
    {
      coverages = [];
      addonCovers = [];
      paCoverBenefits = [];
      taxComponentDetails = [];
    };
  };
};
