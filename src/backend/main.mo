import Map "mo:core/Map";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Nat "mo:core/Nat";
import Migration "migration";

(with migration = Migration.run)
actor {
  type ContactSubmission = {
    name : Text;
    email : Text;
    phone : Text;
    destinationCountry : Text;
    message : Text;
    timestamp : Time.Time;
  };

  type Testimonial = {
    studentName : Text;
    country : Text;
    rating : Nat;
    reviewText : Text;
    courseStudied : Text;
    timestamp : Time.Time;
  };

  type CompanyStats = {
    studentsPlaced : Nat;
    visaSuccessRate : Float;
    countries : Nat;
    yearsExperience : Nat;
  };

  module ContactSubmission {
    public func compare(a : ContactSubmission, b : ContactSubmission) : Order.Order {
      Text.compare(a.name, b.name);
    };
  };

  type Review = {
    name : Text;
    rating : Nat;
    reviewText : Text;
    timestamp : Time.Time;
  };

  let submissions = Map.empty<Nat, ContactSubmission>();
  var nextSubmissionId = 0;

  let reviews = Map.empty<Nat, Review>();
  var nextReviewId = 0;

  let testimonials = [
    {
      studentName = "Akash Singh";
      country = "Canada";
      rating = 5;
      reviewText = "Excellent guidance and support throughout the process!";
      courseStudied = "Masters in Computer Science";
      timestamp = Time.now();
    },
    {
      studentName = "Priya Patel";
      country = "Australia";
      rating = 4;
      reviewText = "Very helpful consultants, made my dream come true.";
      courseStudied = "Bachelors in Business";
      timestamp = Time.now();
    },
    {
      studentName = "Samantha Jones";
      country = "UK";
      rating = 5;
      reviewText = "Highly recommend this consultancy for anyone looking to study abroad.";
      courseStudied = "PhD in Psychology";
      timestamp = Time.now();
    },
  ];

  let companyStats : CompanyStats = {
    studentsPlaced = 1500;
    visaSuccessRate = 98.0;
    countries = 50;
    yearsExperience = 12;
  };

  public shared ({ caller }) func submitContactForm(submission : ContactSubmission) : async Nat {
    let id = nextSubmissionId;
    nextSubmissionId += 1;
    submissions.add(id, submission);
    id;
  };

  public query ({ caller }) func getSubmission(id : Nat) : async ContactSubmission {
    switch (submissions.get(id)) {
      case (null) { Runtime.trap("Submission not found") };
      case (?submission) { submission };
    };
  };

  public query ({ caller }) func getAllSubmissions() : async [ContactSubmission] {
    submissions.values().toArray().sort();
  };

  public query ({ caller }) func getTestimonials() : async [Testimonial] {
    testimonials;
  };

  public query ({ caller }) func getCompanyStats() : async CompanyStats {
    companyStats;
  };

  public shared ({ caller }) func submitReview(name : Text, rating : Nat, reviewText : Text) : async Nat {
    if (rating < 1 or rating > 5) {
      Runtime.trap("Rating must be between 1 and 5");
    };

    let newReview : Review = {
      name;
      rating;
      reviewText;
      timestamp = Time.now();
    };

    let reviewId = nextReviewId;
    nextReviewId += 1;
    reviews.add(reviewId, newReview);
    reviewId;
  };

  public query ({ caller }) func getAllReviews() : async [Review] {
    reviews.values().toArray();
  };
};
