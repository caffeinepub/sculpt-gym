import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Time "mo:core/Time";

module {
  type OldContactSubmission = {
    name : Text;
    email : Text;
    phone : Text;
    destinationCountry : Text;
    message : Text;
  };

  type OldTestimonial = {
    studentName : Text;
    country : Text;
    rating : Nat;
    reviewText : Text;
    courseStudied : Text;
  };

  type OldActor = {
    submissions : Map.Map<Nat, OldContactSubmission>;
    nextSubmissionId : Nat;
    testimonials : [OldTestimonial];
    companyStats : {
      studentsPlaced : Nat;
      visaSuccessRate : Float;
      countries : Nat;
      yearsExperience : Nat;
    };
  };

  type NewContactSubmission = {
    name : Text;
    email : Text;
    phone : Text;
    destinationCountry : Text;
    message : Text;
    timestamp : Time.Time;
  };

  type NewActor = {
    submissions : Map.Map<Nat, NewContactSubmission>;
    reviews : Map.Map<Nat, {
      name : Text;
      rating : Nat;
      reviewText : Text;
      timestamp : Time.Time;
    }>;
    nextSubmissionId : Nat;
    nextReviewId : Nat;
    testimonials : [{
      studentName : Text;
      country : Text;
      rating : Nat;
      reviewText : Text;
      courseStudied : Text;
      timestamp : Time.Time;
    }];
    companyStats : {
      studentsPlaced : Nat;
      visaSuccessRate : Float;
      countries : Nat;
      yearsExperience : Nat;
    };
  };

  public func run(old : OldActor) : NewActor {
    let newSubmissions = old.submissions.map<Nat, OldContactSubmission, NewContactSubmission>(
      func(_id, oldSub) {
        {
          name = oldSub.name;
          email = oldSub.email;
          phone = oldSub.phone;
          destinationCountry = oldSub.destinationCountry;
          message = oldSub.message;
          timestamp = Time.now();
        };
      }
    );

    {
      submissions = newSubmissions;
      reviews = Map.empty<Nat, {
        name : Text;
        rating : Nat;
        reviewText : Text;
        timestamp : Time.Time;
      }>();
      nextSubmissionId = old.nextSubmissionId;
      nextReviewId = 0;
      testimonials = old.testimonials.map(
        func(testimonial) {
          {
            studentName = testimonial.studentName;
            country = testimonial.country;
            rating = testimonial.rating;
            reviewText = testimonial.reviewText;
            courseStudied = testimonial.courseStudied;
            timestamp = Time.now();
          };
        }
      );
      companyStats = old.companyStats;
    };
  };
};
